import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  CalendarIcon,
  CancelIcon,
  ChevronRight,
  ClockIcon,
  CopyIcon,
  EditIcon,
  FolderIcon,
  FolderOpenIcon,
  FolderPlusIcon,
  HistoryIcon,
  PlusIcon,
  SettingsIcon,
  StarIcon,
  TemplatesIcon,
} from './icons.jsx'
import { formatHistoryTime, SCOPE_LABELS, scopeStyle, sourceKindLabel } from './format.jsx'
import { RuleCard, RuleCountdown, RecurrenceMark } from './RuleBits.jsx'
import { styles } from './styles.js'
import { DialogHost, ModalHost } from './modals.jsx'
import { useI18n } from './i18n.jsx'

function useNow(active) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!active) return undefined
    setNow(Date.now())
    const handle = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(handle)
  }, [active])
  return now
}

function focusLaunchButton(sessionId) {
  window.requestAnimationFrame(() => {
    for (const element of document.querySelectorAll('[data-proteinj-launch]')) {
      if (element.dataset.sessionId === String(sessionId)) {
        element.focus({ preventScroll: true })
        break
      }
    }
  })
}

export function App({ controller }) {
  const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const now = useNow(s.open || (s.data?.rules?.length ?? 0) > 0)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (s.dialog) controller.closeDialog()
      else if (s.modal) {
        // Route Escape through the modal's own key handler. It owns the dirty
        // guard (notably for TemplateModal) even when focus is currently on body.
        const panel = document.querySelector('.proteinj-modal-backdrop:not(.is-confirm) .proteinj-modal')
        panel?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
      }
      else if (s.open) {
        if (s.submenu) controller.setSubmenu(null)
        else {
          controller.closeMenu()
          focusLaunchButton(s.activeSessionId)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [controller, s.activeSessionId, s.dialog, s.modal, s.open, s.submenu])

  useEffect(() => {
    if (s.data && s.scope === 'workspace' && !s.data.workspaceId) controller.setScope('global')
  }, [controller, s.data, s.scope])

  return (
    <>
      <style>{styles}</style>
      {s.open && <Menu controller={controller} state={s} now={now} />}
      {s.modal && <ModalHost controller={controller} state={s} />}
      {s.dialog && <DialogHost controller={controller} dialog={s.dialog} />}
      {s.notice && <div className={`proteinj-toast ${s.notice.kind === 'error' ? 'is-error' : ''}`} role="status">{s.notice.message}</div>}
    </>
  )
}

function Menu({ controller, state, now }) {
  const { anchor, data, submenu, scope } = state
  const { t } = useI18n()
  const menuRef = useRef(null)
  const hoverTimer = useRef(0)
  const leaveTimer = useRef(0)
  const viewportWidth = typeof window === 'undefined' ? 1366 : window.innerWidth
  const viewportHeight = typeof window === 'undefined' ? 900 : window.innerHeight
  const width = Math.min(390, viewportWidth - 20)
  const left = Math.max(10, Math.min(viewportWidth - width - 10, anchor.left + anchor.width / 2 - width / 2))
  const bottom = Math.max(10, viewportHeight - anchor.top + 10)

  const cancelLeave = () => {
    if (leaveTimer.current) {
      window.clearTimeout(leaveTimer.current)
      leaveTimer.current = 0
    }
  }
  const scheduleLeave = () => {
    if (leaveTimer.current) return
    leaveTimer.current = window.setTimeout(() => {
      leaveTimer.current = 0
      controller.setSubmenu(null)
    }, 260)
  }
  const hover = (item) => {
    cancelLeave()
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => controller.setSubmenu(item), 130)
  }
  const leaveItem = () => window.clearTimeout(hoverTimer.current)
  useEffect(() => {
    const active = menuRef.current?.querySelector('[data-autofocus]')
      ?? menuRef.current?.querySelector('button:not(:disabled)')
    active?.focus({ preventScroll: true })
    return () => {
      window.clearTimeout(hoverTimer.current)
      window.clearTimeout(leaveTimer.current)
    }
  }, [])

  const focusSubmenuTrigger = (item) => {
    const key = item?.kind === 'folder' ? `folder:${item.id}` : item?.kind
    window.setTimeout(() => {
      menuRef.current?.querySelector(`[data-proteinj-submenu-key="${key}"]`)?.focus({ preventScroll: true })
    }, 0)
  }
  const handleKeyDown = (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const panel = target.closest('.proteinj-menu, .proteinj-flyout')
    if (!panel) return
    if (event.key === 'Escape' && target.closest('.proteinj-flyout')) {
      event.preventDefault()
      event.stopPropagation()
      const item = state.submenu
      controller.setSubmenu(null)
      focusSubmenuTrigger(item)
      return
    }
    if (event.key === 'ArrowRight') {
      const trigger = target.closest('[data-proteinj-submenu-key]')
      if (trigger?.getAttribute('aria-haspopup') === 'true') {
        event.preventDefault()
        if (trigger.getAttribute('aria-expanded') !== 'true') trigger.click()
        window.setTimeout(() => {
          const flyout = document.querySelector('.proteinj-flyout')
          const first = flyout && [...flyout.querySelectorAll('button:not(:disabled)')].find(item => item.getClientRects().length > 0)
          first?.focus({ preventScroll: true })
        }, 80)
      }
      return
    }
    if (event.key === 'ArrowLeft' && target.closest('.proteinj-flyout')) {
      event.preventDefault()
      const item = state.submenu
      controller.setSubmenu(null)
      focusSubmenuTrigger(item)
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const focusable = [...panel.querySelectorAll('button:not(:disabled)')].filter(item => item.getClientRects().length > 0)
    if (focusable.length === 0) return
    event.preventDefault()
    const index = focusable.indexOf(document.activeElement)
    if (event.key === 'Home') focusable[0].focus()
    else if (event.key === 'End') focusable.at(-1).focus()
    else if (event.key === 'ArrowDown') focusable[(index + 1 + focusable.length) % focusable.length].focus()
    else focusable[(index - 1 + focusable.length) % focusable.length].focus()
  }

  const flyoutWidth = Math.min(370, viewportWidth - 20)
  let flyoutLeft = left + width + 8
  if (flyoutLeft + flyoutWidth > viewportWidth - 8) flyoutLeft = left - flyoutWidth - 8
  if (flyoutLeft < 8) flyoutLeft = 8
  const folderFor = (template) => data?.folders.find(folder => folder.id === template.folderId)
  const activeRuleFor = (templateId) => data?.rules.find(rule => rule.templateId === templateId)
  const selectedFolder = submenu?.kind === 'folder'
    ? data?.folders.find(folder => folder.id === submenu.id)
    : null

  return (
    <div
      className="proteinj-layer proteinj-click-layer"
      onMouseDown={(event) => { if (event.target === event.currentTarget) controller.closeMenu() }}
    >
      <div onMouseEnter={cancelLeave} onMouseLeave={scheduleLeave}>
        <div ref={menuRef} className="proteinj-menu" role="dialog" aria-label={t('menu.label')} onKeyDown={handleKeyDown} style={{ left, bottom, width, zIndex: 9000 }}>
          <div className="proteinj-menu-pad">
            <div className="proteinj-menu-head">
              <div className="proteinj-brandline">
                <span className="proteinj-brand-mark"><TemplatesIcon size={14} /></span>
                <span>PROTEINJ</span>
              </div>
              <button
                type="button"
                className="proteinj-icon-btn"
                title={t('common.settings')}
                aria-label={t('common.settings')}
                onClick={() => controller.openSettings()}
              >
                <SettingsIcon size={16} />
              </button>
            </div>

            {!data && !state.error && <div className="proteinj-loading"><span className="proteinj-spin" />{t('common.loading')}</div>}
            {!data && state.error && (
              <div className="proteinj-empty">
                <div>{t('menu.loadFailed')}</div>
                <div style={{ marginTop: 4 }}>{state.error}</div>
                <button type="button" className="proteinj-btn" style={{ marginTop: 8 }} onClick={() => { void controller.refresh() }}>{t('common.retry')}</button>
              </div>
            )}
            {data && state.error && (
              <div className="proteinj-empty" style={{ padding: '6px 8px' }}>
                {t('menu.stale', { error: state.error })}
                {' '}
                <button type="button" className="proteinj-small-btn" onClick={() => { void controller.refresh() }}>{t('common.retry')}</button>
              </div>
            )}
            {data && (
              <>
                <ScopeCards controller={controller} data={data} scope={scope} />
                <div className="proteinj-section-label">
                  <span>{t('menu.foldersHeading', { scope: SCOPE_LABELS[scope] })}</span>
                  <button
                    type="button"
                    className="proteinj-small-btn"
                    onClick={() => controller.openFolderEditor(null, scope)}
                  >
                    <FolderPlusIcon size={12} /> {t('common.newFolder')}
                  </button>
                </div>
                <div className="proteinj-folder-list">
                  {data.folders.filter(folder => folder.scope === scope).length === 0 && (
                    <div className="proteinj-empty" style={{ padding: '9px 8px' }}>
                      {t('menu.noFolders', { scope: SCOPE_LABELS[scope] })}
                      {' '}
                      <button type="button" className="proteinj-small-btn" onClick={() => controller.openFolderEditor(null, scope)}>{t('menu.createFolder')}</button>
                    </div>
                  )}
                  {data.folders.filter(folder => folder.scope === scope).map(folder => (
                    <FolderRow
                      key={folder.id}
                      folder={folder}
                      count={data.templates.filter(template => template.folderId === folder.id).length}
                      selected={submenu?.kind === 'folder' && submenu.id === folder.id}
                      onHover={() => hover({ kind: 'folder', id: folder.id })}
                      onLeave={leaveItem}
                      onOpen={() => controller.setSubmenu({ kind: 'folder', id: folder.id })}
                    />
                  ))}
                </div>

                <div className="proteinj-divider" />
                <div className="proteinj-section-label"><span>{t('menu.favorites')}</span></div>
                {data.templates.filter(template => template.favorite).length === 0 && (
                  <div className="proteinj-empty">{t('menu.favoritesEmpty')}</div>
                )}
                <div className="proteinj-favorites-list">
                  {data.templates.filter(template => template.favorite).map(template => (
                    <PromptRow
                      key={template.id}
                      template={template}
                      folder={folderFor(template)}
                      activeRule={activeRuleFor(template.id)}
                      controller={controller}
                    />
                  ))}
                </div>

                <div className="proteinj-divider" />
                <button
                  data-proteinj-submenu-key="active"
                  aria-haspopup="true"
                  aria-controls="proteinj-flyout"
                  aria-expanded={submenu?.kind === 'active'}
                  type="button"
                  className={`proteinj-footer-item ${submenu?.kind === 'active' ? 'is-selected' : ''}`}
                  onMouseEnter={() => hover({ kind: 'active' })}
                  onMouseLeave={leaveItem}
                  onClick={() => controller.setSubmenu({ kind: 'active' })}
                >
                  <CalendarIcon size={16} />
                  <span>{t('menu.active')}</span>
                  <span className="proteinj-spacer" />
                  {data.rules.length > 0 && <span className="proteinj-count-bubble">{data.rules.length}</span>}
                  <ChevronRight />
                </button>
                <button
                  data-proteinj-submenu-key="history"
                  aria-haspopup="true"
                  aria-controls="proteinj-flyout"
                  aria-expanded={submenu?.kind === 'history'}
                  type="button"
                  className={`proteinj-footer-item ${submenu?.kind === 'history' ? 'is-selected' : ''}`}
                  onMouseEnter={() => hover({ kind: 'history' })}
                  onMouseLeave={leaveItem}
                  onClick={() => controller.setSubmenu({ kind: 'history' })}
                >
                  <HistoryIcon size={16} />
                  <span>{t('common.history')}</span>
                  <span className="proteinj-spacer" />
                  <ChevronRight />
                </button>
                <button type="button" className="proteinj-footer-item" onClick={() => controller.openSettings()}>
                  <SettingsIcon size={16} />
                  <span>{t('common.settings')}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {data && submenu && (
          <div id="proteinj-flyout" className="proteinj-flyout" onKeyDown={handleKeyDown} style={{ left: flyoutLeft, bottom, zIndex: 9001 }} role="dialog" aria-label={t('menu.submenu')}>
            {submenu.kind === 'folder' && selectedFolder && (
              <FolderFlyout
                folder={selectedFolder}
                templates={data.templates.filter(template => template.folderId === selectedFolder.id)}
                controller={controller}
              />
            )}
            {submenu.kind === 'active' && (
              <ActiveFlyout controller={controller} rules={data.rules} now={now} />
            )}
            {submenu.kind === 'history' && (
              <HistoryFlyout controller={controller} history={data.history} now={now} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ScopeCards({ controller, data, scope }) {
  const { t, tp } = useI18n()
  const scopes = [
    { id: 'global', label: 'Global', hint: t('scope.global.hint') },
    { id: 'workspace', label: 'Workspace', hint: t('scope.workspace.hint') },
    { id: 'session', label: 'Session', hint: t('scope.session.hint') },
  ]
  return (
    <div className="proteinj-scopes">
      {scopes.map(item => {
        const unavailable = item.id === 'workspace' && !data.workspaceId
        const count = data.folders.filter(folder => folder.scope === item.id).length
        return (
          <button
            key={item.id}
            type="button"
            className={`proteinj-scope ${scope === item.id ? 'is-active' : ''}`}
            style={scopeStyle(item.id)}
            disabled={unavailable}
            data-autofocus={scope === item.id ? '' : undefined}
            title={unavailable ? t('scope.noWorkspace') : item.hint}
            aria-pressed={scope === item.id}
            onClick={() => controller.setScope(item.id)}
          >
            <span className="proteinj-scope-icon">
              {scope === item.id ? <FolderOpenIcon size={21} /> : <FolderIcon size={21} />}
            </span>
            <span className="proteinj-scope-text">
              <span className="proteinj-scope-name">{item.label}</span>
              <span className="proteinj-scope-count">{unavailable ? t('scope.noWorkspaceShort') : tp('count.folders', count)}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function FolderRow({ folder, count, selected, onHover, onLeave, onOpen }) {
  const { t } = useI18n()
  return (
    <div className={`proteinj-row ${selected ? 'is-selected' : ''}`} style={scopeStyle(folder.scope)} onMouseEnter={onHover} onMouseLeave={onLeave}>
      <button
        type="button"
        className="proteinj-row-main"
        data-proteinj-submenu-key={`folder:${folder.id}`}
        aria-haspopup="true"
        aria-controls="proteinj-flyout"
        aria-expanded={selected}
        onClick={onOpen}
        title={t('folder.open', { name: folder.name })}
      >
        <span className="proteinj-folder-glyph"><FolderIcon size={18} filled={selected} /></span>
        <span className="proteinj-folder-name">{folder.name}</span>
        <span className="proteinj-folder-count">{count}</span>
        <span className="proteinj-chevron"><ChevronRight /></span>
      </button>
    </div>
  )
}

export function PromptRow({ template, folder, activeRule, controller, hideFolder = false }) {
  const { t } = useI18n()
  const style = {
    ...scopeStyle(template.scope),
    '--proteinj-template-color': template.color ?? 'transparent',
  }
  const recurrenceTitle = activeRule?.recurrence === 'repeat' ? t('recurrence.repeat') : t('recurrence.oneoff')
  return (
    <div className="proteinj-row proteinj-prompt-row" style={style}>
      <button
        type="button"
        className="proteinj-row-main"
        title={t('prompt.sendTitle')}
        onClick={() => controller.sendManual(template)}
      >
        <span className="proteinj-template-mark" aria-hidden="true" />
        <span className="proteinj-prompt-copy">
          <span className={`proteinj-prompt-title proteinj-font-${template.font ?? 'default'}`}>
            <span className="proteinj-scope-pill">{SCOPE_LABELS[template.scope]}</span>
            <span className="proteinj-template-title-text">{template.short}</span>
          </span>
          {!hideFolder && <span className="proteinj-prompt-meta">{folder?.name ?? t('common.noFolder')}</span>}
        </span>
      </button>
      <div className="proteinj-icons">
        <button
          type="button"
          className="proteinj-icon-btn"
          title={t('prompt.copyTitle')}
          aria-label={t('prompt.copyAria')}
          onClick={() => controller.copyTemplate(template)}
        >
          <CopyIcon />
        </button>
        {activeRule ? (
          <button
            type="button"
            className="proteinj-icon-btn is-danger"
            title={t('prompt.cancelTitle', { recurrence: recurrenceTitle })}
            aria-label={t('prompt.cancelAria', { recurrence: recurrenceTitle })}
            onClick={() => { void controller.ruleAction(activeRule, 'cancel') }}
          >
            <CancelIcon />
            <span className="proteinj-recurrence-badge" aria-hidden="true">{activeRule.recurrence === 'repeat' ? '↻' : '1'}</span>
          </button>
        ) : (
          <button
            type="button"
            className="proteinj-icon-btn"
            title={t('prompt.scheduleTitle')}
            aria-label={t('prompt.scheduleAria')}
            onClick={() => controller.openSchedule(template.id)}
          >
            <CalendarIcon />
          </button>
        )}
        <button
          type="button"
          className="proteinj-icon-btn"
          title={t('prompt.edit')}
          aria-label={t('prompt.edit')}
          onClick={() => controller.openTemplateEditor(template.folderId, template.id)}
        >
          <EditIcon />
        </button>
        <button
          type="button"
          className={`proteinj-icon-btn proteinj-star-btn ${template.favorite ? '' : 'is-off'}`}
          title={template.favorite ? t('prompt.unfavorite') : t('prompt.favorite')}
          aria-label={template.favorite ? t('prompt.unfavorite') : t('prompt.favorite')}
          aria-pressed={template.favorite}
          onClick={() => { void controller.toggleFavorite(template) }}
        >
          <StarIcon filled={template.favorite} />
        </button>
      </div>
    </div>
  )
}

function FolderFlyout({ folder, templates, controller }) {
  const { t } = useI18n()
  return (
    <>
      <div className="proteinj-flyout-head" style={scopeStyle(folder.scope)}>
        <span className="proteinj-folder-glyph"><FolderIcon size={19} filled /></span>
        <span>{folder.name}</span>
        <span className="proteinj-scope-pill">{SCOPE_LABELS[folder.scope]}</span>
        <span style={{ flex: 1 }} />
        <span className="proteinj-folder-count">{templates.length}</span>
      </div>
      <div className="proteinj-flyout-body">
        {templates.length === 0 && <div className="proteinj-empty">{t('folder.empty')}</div>}
        {templates.map(template => (
          <PromptRow
            key={template.id}
            template={template}
            folder={folder}
            activeRule={controller.getSnapshot().data?.rules.find(rule => rule.templateId === template.id)}
            controller={controller}
            hideFolder
          />
        ))}
      </div>
      <div className="proteinj-flyout-foot">
        <button
          type="button"
          className="proteinj-btn"
          onClick={() => controller.openTemplateEditor(folder.id, null)}
        >
          <PlusIcon size={14} /> {t('common.newTemplate')}
        </button>
      </div>
    </>
  )
}

function ActiveFlyout({ controller, rules, now }) {
  const { t } = useI18n()
  return (
    <>
      <div className="proteinj-flyout-head">
        <CalendarIcon size={17} />
        <span>{t('menu.active')}</span>
        <span style={{ flex: 1 }} />
        <span className="proteinj-count-bubble">{rules.length}</span>
      </div>
      <div className="proteinj-flyout-body">
        {rules.length === 0 && <div className="proteinj-empty">{t('active.empty')}</div>}
        {rules.map(rule => <RuleCard key={rule.id} rule={rule} now={now} controller={controller} />)}
      </div>
      <div className="proteinj-flyout-foot proteinj-field-hint">
        {t('active.note')}
      </div>
    </>
  )
}

function HistoryFlyout({ controller, history, now }) {
  const { t, locale } = useI18n()
  return (
    <>
      <div className="proteinj-flyout-head">
        <HistoryIcon size={17} />
        <span>{t('common.history')}</span>
        <span style={{ flex: 1 }} />
        <span className="proteinj-folder-count">{t('history.count', { n: history.length })}</span>
      </div>
      <div className="proteinj-flyout-body">
        {history.length === 0 && <div className="proteinj-empty">{t('history.empty')}</div>}
        {history.map(entry => (
          <button
            type="button"
            className="proteinj-history-item"
            key={entry.id}
            style={scopeStyle(entry.templateScope)}
            title={t('history.jumpTitle')}
            onClick={() => { void controller.goToHistoryEntry(entry) }}
          >
            <span className="proteinj-history-dot" />
            <span className="proteinj-history-main">
              <span className="proteinj-history-title">{entry.templateShort}</span>
              <span className="proteinj-history-sub">{formatHistoryTime(entry.at, now, t, locale)} · {sourceKindLabel(entry, t)}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="proteinj-flyout-foot">
        <button type="button" className="proteinj-btn" onClick={() => controller.openHistory()}>{t('history.more')}</button>
      </div>
    </>
  )
}
