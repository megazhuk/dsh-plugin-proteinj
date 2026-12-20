import { createApi } from './api.js'
import { describeApiError } from './i18nCore.js'

function focusComposer() {
  const editable = [...document.querySelectorAll('[contenteditable="true"]')]
    .filter((el) => {
      const rect = el.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0
    })
    .sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)
  editable[0]?.focus()
}

const MESSAGE_NODE_KINDS = ['input-message', 'proteinj-injection-message']

function messageNodeKeys(messageId) {
  return new Set(MESSAGE_NODE_KINDS.map(kind => `${kind.length}:${kind}${messageId}`))
}

function findMessageElement(messageId) {
  const wanted = messageNodeKeys(messageId)
  for (const element of document.querySelectorAll('[data-chat-node-key]')) {
    if (wanted.has(element.dataset.chatNodeKey)) return element
  }
  return null
}

function waitForMessageElement(messageId, timeoutMs = 8000) {
  return new Promise((resolve) => {
    const started = Date.now()
    const check = () => {
      const element = findMessageElement(messageId)
      if (element) { resolve(element); return }
      if (Date.now() - started >= timeoutMs) { resolve(null); return }
      window.setTimeout(check, 80)
    }
    check()
  })
}

async function scrollToMessageElement(messageId, timeoutMs = 8000) {
  const element = await waitForMessageElement(messageId, timeoutMs)
  if (!element) return false
  await new Promise(resolve => window.requestAnimationFrame(() => resolve()))
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center', inline: 'nearest' })
  element.classList.remove('proteinj-jump-target')
  void element.offsetWidth
  element.classList.add('proteinj-jump-target')
  window.setTimeout(() => element.classList.remove('proteinj-jump-target'), 2200)
  return true
}

function findTurnMark(turn) {
  for (const button of document.querySelectorAll('nav button[data-index]')) {
    const numbers = (button.getAttribute('aria-label') ?? '').match(/\d+/g)
    if (numbers?.some(value => Number(value) === turn)) return button
  }
  return null
}

function waitForTurnMark(turn, timeoutMs = 6000) {
  return new Promise((resolve) => {
    const started = Date.now()
    const check = () => {
      const button = findTurnMark(turn)
      if (button) { resolve(button); return }
      if (Date.now() - started >= timeoutMs) { resolve(null); return }
      window.setTimeout(check, 80)
    }
    check()
  })
}

async function loadEarlierUntilFound(messageId, timeoutMs = 12000) {
  const started = Date.now()
  let lastClick = 0
  while (Date.now() - started < timeoutMs) {
    if (findMessageElement(messageId)) return true
    const older = document.querySelector('[data-chat-history] button')
    if (older && !older.disabled && Date.now() - lastClick >= 1200) {
      older.click()
      lastClick = Date.now()
    }
    await new Promise(resolve => window.setTimeout(resolve, 180))
  }
  return Boolean(findMessageElement(messageId))
}

export function createController(i18n, runtime = {}) {
  const api = createApi(i18n)
  const t = i18n?.t ?? ((key) => key)
  const errorText = (error) => describeApiError(error, i18n?.getLocale?.() ?? 'ru', t)
  const listeners = new Set()
  let refreshSeq = 0
  let pollHandle = 0
  let noticeSeq = 0
  let noticeTimer = 0
  let inputBridge = null
  const pendingActions = new Set()
  let snapshot = {
    activeSessionId: null,
    open: false,
    anchor: null,
    scope: 'global',
    submenu: null,
    data: null,
    loading: false,
    error: null,
    modal: null,
    dialog: null,
    notice: null,
  }

  const getSnapshot = () => snapshot
  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  const publish = (patch) => {
    snapshot = typeof patch === 'function' ? patch(snapshot) : { ...snapshot, ...patch }
    for (const listener of [...listeners]) listener()
  }

  const notice = (message, kind = 'info') => {
    const seq = ++noticeSeq
    if (noticeTimer) window.clearTimeout(noticeTimer)
    publish({ notice: { message, kind, seq } })
    noticeTimer = window.setTimeout(() => {
      if (snapshot.notice?.seq === seq) publish({ notice: null })
    }, 4500)
  }

  const withPending = async (key, operation) => {
    if (pendingActions.has(key)) return undefined
    pendingActions.add(key)
    try {
      return await operation()
    } finally {
      pendingActions.delete(key)
    }
  }

  const refresh = async () => {
    const sessionId = snapshot.activeSessionId
    if (!sessionId) return
    const seq = ++refreshSeq
    try {
      const data = await api.state(sessionId)
      if (seq === refreshSeq && snapshot.activeSessionId === sessionId) {
        publish({ data, error: null, loading: false })
      }
    } catch (error) {
      if (seq === refreshSeq && snapshot.activeSessionId === sessionId) {
        publish({ error: errorText(error), loading: false })
      }
    }
  }

  const setSession = (sessionId) => {
    if (!sessionId) return
    if (snapshot.activeSessionId === sessionId) return
    refreshSeq += 1
    inputBridge = null
    publish({
      activeSessionId: sessionId,
      open: false,
      anchor: null,
      submenu: null,
      data: null,
      loading: true,
      error: null,
      modal: null,
      dialog: null,
    })
    void refresh()
  }

  const setInput = (sessionId, inputActions) => {
    if (snapshot.activeSessionId === sessionId) inputBridge = { sessionId, inputActions }
  }

  const openMenu = (sessionId, anchor) => {
    if (snapshot.activeSessionId !== sessionId) {
      refreshSeq += 1
      inputBridge = null
      publish({
        activeSessionId: sessionId,
        data: null,
        loading: true,
        error: null,
        modal: null,
        dialog: null,
      })
    }
    publish({ open: true, anchor, submenu: null })
    void refresh()
  }

  const closeMenu = () => publish({ open: false, submenu: null, anchor: null })
  const setScope = (scope) => publish({ scope, submenu: null })
  const setSubmenu = (submenu) => publish(snapshot.submenu === submenu ? snapshot : { submenu })

  const rpc = async (method, payload = {}) => {
    const sessionId = snapshot.activeSessionId
    if (!sessionId) throw new Error(t('controller.noChat'))
    const result = await api.rpc(sessionId, method, payload)
    await refresh()
    return result
  }

  const closeModal = () => publish({ modal: null })
  const openSettings = () => publish({ open: false, submenu: null, anchor: null, modal: { type: 'settings' } })
  const openHistory = () => publish({ open: false, submenu: null, anchor: null, modal: { type: 'history' } })
  const openFolderEditor = (folderId, scope) => publish({
    open: false, submenu: null, anchor: null, modal: { type: 'folder', folderId: folderId ?? null, scope: scope ?? snapshot.scope },
  })
  const openTemplateEditor = (folderId, templateId = null, seed = null) => publish({
    open: false, submenu: null, anchor: null, modal: { type: 'template', folderId, templateId, seed },
  })
  const openSchedule = (templateId) => publish({
    open: false, submenu: null, anchor: null, modal: { type: 'schedule', templateId },
  })

  const ask = ({ title, message, confirmLabel = t('controller.confirm'), cancelLabel = t('common.cancel'), danger = false, onConfirm }) => {
    publish({ dialog: { title, message, confirmLabel, cancelLabel, danger, onConfirm } })
  }
  const closeDialog = () => publish({ dialog: null })
  const confirmDialog = async () => {
    const dialog = snapshot.dialog
    if (!dialog) return
    publish({ dialog: null })
    try {
      await dialog.onConfirm?.()
    } catch (error) {
      notice(errorText(error), 'error')
    }
  }

  const toggleFavorite = async (template) => {
    await withPending(`favorite:${template.id}`, async () => {
      try {
        await rpc('template.favorite', { id: template.id, favorite: !template.favorite })
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }

  const deleteTemplate = async (template) => {
    const modalAtStart = snapshot.modal
    try {
      await rpc('template.delete', { id: template.id })
      if (snapshot.modal === modalAtStart) publish({ modal: null })
      notice(t('notice.template.deleted'))
    } catch (error) {
      if (error?.code === 'template-in-use') {
        ask({
        title: t('ask.deleteTemplate.title'),
        message: t('ask.deleteTemplate.message', {
          name: template.short,
          rules: error.details?.rules ?? 0,
          sessions: error.details?.sessions ?? 0,
        }),
        confirmLabel: t('ask.deleteTemplate.confirm'),
          danger: true,
          onConfirm: async () => {
            await rpc('template.delete', { id: template.id, force: true })
            if (snapshot.modal === modalAtStart) publish({ modal: null })
            notice(t('notice.template.deletedCancelled'))
          },
        })
      } else {
        notice(errorText(error), 'error')
      }
    }
  }

  const deleteFolder = async (folder) => {
    try {
      await rpc('folder.delete', { id: folder.id })
      notice(t('notice.folder.deleted'))
    } catch (error) {
      if (error?.code === 'folder-not-empty') {
        ask({
        title: t('ask.deleteFolder.title'),
        message: t('ask.deleteFolder.message', {
          name: folder.name,
          templates: error.details?.templates ?? 0,
          rules: error.details?.rules ?? 0,
        }),
        confirmLabel: t('ask.deleteFolder.confirm'),
          danger: true,
          onConfirm: async () => {
            await rpc('folder.delete', { id: folder.id, force: true })
            notice(t('notice.folder.deletedWithTemplates'))
          },
        })
      } else {
        notice(errorText(error), 'error')
      }
    }
  }

  const ruleAction = async (rule, action) => {
    if (action === 'cancel') {
      ask({
        title: t('ask.cancelRule.title'),
        message: t('ask.cancelRule.message', { name: rule.templateShort }),
        confirmLabel: t('ask.cancelRule.confirm'),
        cancelLabel: t('ask.cancelRule.cancel'),
        danger: true,
        onConfirm: async () => {
          await withPending(`rule:${rule.id}:cancel`, async () => {
            await rpc('rule.action', { id: rule.id, action: 'cancel' })
            notice(t('notice.injection.cancelled'))
          })
        },
      })
      return
    }
    await withPending(`rule:${rule.id}:${action}`, async () => {
      try {
        const result = await rpc('rule.action', { id: rule.id, action })
        if (action === 'sendNow') {
          if (result?.ok === false) notice(result.error ?? t('notice.injection.sendFailed'), 'error')
          else notice(t('notice.injection.sentNow'))
        } else if (action === 'skip') {
          notice(t('notice.injection.skipped'))
        } else if (action === 'pause') {
          notice(t('notice.injection.paused'))
        } else if (action === 'resume') {
          notice(t('notice.injection.resumed'))
        } else if (action === 'reset') {
          notice(t('notice.injection.reset'))
        }
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }

  const sendManualNow = (template) => {
    return withPending(`manual:${template.id}`, async () => {
      closeMenu()
      try {
        await rpc('manual.send', { templateId: template.id })
        notice(t('notice.template.sent', { name: template.short }))
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }
  const sendManual = (template) => {
    if (!template) return
    if (snapshot.data?.settings?.confirmSend) {
      ask({
        title: t('ask.sendTemplate.title'),
        message: t('ask.sendTemplate.message', { name: template.short }),
        confirmLabel: t('ask.sendTemplate.confirm'),
        onConfirm: () => sendManualNow(template),
      })
      return
    }
    void sendManualNow(template)
  }

  const copyTemplate = (template) => {
    const bridge = inputBridge
    if (!bridge || bridge.sessionId !== snapshot.activeSessionId) {
      notice(t('notice.input.unavailable'), 'error')
      return
    }
    try {
      const span = bridge.inputActions.captureInsertion()
      const ok = bridge.inputActions.insertText(template.full, span)
      if (!ok) {
        notice(t('notice.copy.failed'), 'error')
        return
      }
      closeMenu()
      notice(t('notice.copy.done'))
      window.requestAnimationFrame(() => window.requestAnimationFrame(focusComposer))
    } catch (error) {
      notice(errorText(error), 'error')
    }
  }

  const saveRule = async (templateId, payload) => {
    await withPending(`rule.create:${templateId}`, async () => {
      try {
        const modalAtStart = snapshot.modal
        await rpc('rule.create', { templateId, ...payload })
        if (snapshot.modal === modalAtStart) publish({ modal: null })
        notice(t('notice.rule.scheduled'))
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }

  const saveSettings = async (next) => {
    await withPending('settings', async () => {
      try {
        await rpc('settings.save', next)
        notice(t('notice.settings.saved'))
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }

  const goToHistoryEntry = (entry) => {
    if (!entry) return Promise.resolve()
    return withPending(`history:jump:${entry.id}`, async () => {
      const menuBefore = snapshot.open
      const modalBefore = snapshot.modal
      try {
        let messageId = entry.messageId
        let turn = null
        if (!messageId) {
          const resolved = await rpc('history.resolveAnchor', { id: entry.id })
          messageId = resolved?.messageId
          turn = resolved?.turn ?? null
        }
        if (snapshot.open !== menuBefore || snapshot.modal !== modalBefore) return
        if (!messageId) {
          notice(t('notice.history.anchorNotFound'), 'error')
          return
        }
        if (menuBefore) closeMenu()
        if (modalBefore) closeModal()
        if (entry.sessionId && entry.sessionId !== snapshot.activeSessionId) {
          if (typeof runtime.openSession !== 'function') {
            notice(t('notice.history.sessionUnavailable'), 'error')
            return
          }
          runtime.openSession(entry.sessionId)
        }
        let found = await scrollToMessageElement(messageId, 1200)
        if (!found) {
          // The chat window may hold only the latest turns. Ask the host for
          // the containing turn and let DSH's own turn navigator load it.
          if (turn === null) {
            const resolved = await rpc('history.resolveAnchor', { id: entry.id })
            turn = resolved?.turn ?? null
          }
          if (turn !== null) {
            const mark = await waitForTurnMark(turn, 900)
            if (mark) {
              mark.click()
              await new Promise(resolve => window.setTimeout(resolve, 250))
              found = await scrollToMessageElement(messageId, 8000)
            }
          }
          if (!found && await loadEarlierUntilFound(messageId, 12000)) {
            found = await scrollToMessageElement(messageId, 1000)
          }
        }
        if (!found) notice(t('notice.history.messageNotLoaded'), 'error')
      } catch (error) {
        notice(errorText(error), 'error')
      }
    })
  }

  const clearHistory = () => {
    ask({
      title: t('ask.clearHistory.title'),
      message: t('ask.clearHistory.message'),
      confirmLabel: t('ask.clearHistory.confirm'),
      danger: true,
      onConfirm: async () => {
        await rpc('history.clear')
        notice(t('notice.history.cleared'))
      },
    })
  }

  const start = () => {
    if (pollHandle) return () => {}
    pollHandle = window.setInterval(() => {
      if (document.visibilityState !== 'hidden' && snapshot.activeSessionId) void refresh()
    }, 1500)
    const onVisible = () => {
      if (document.visibilityState === 'visible' && snapshot.activeSessionId) void refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(pollHandle)
      pollHandle = 0
      document.removeEventListener('visibilitychange', onVisible)
      window.clearTimeout(noticeTimer)
    }
  }

  return {
    api,
    getSnapshot,
    subscribe,
    start,
    setSession,
    setInput,
    refresh,
    openMenu,
    closeMenu,
    setScope,
    setSubmenu,
    rpc,
    closeModal,
    closeDialog,
    confirmDialog,
    openSettings,
    openHistory,
    openFolderEditor,
    openTemplateEditor,
    openSchedule,
    ask,
    notice,
    toggleFavorite,
    deleteTemplate,
    deleteFolder,
    ruleAction,
    sendManual,
    copyTemplate,
    saveRule,
    saveSettings,
    goToHistoryEntry,
    clearHistory,
  }
}
