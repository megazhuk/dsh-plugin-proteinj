import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CalendarIcon,
  ChevronDown,
  ChevronUp,
  CloseIcon,
  EditIcon,
  FolderIcon,
  HistoryIcon,
  OnceIcon,
  PlusIcon,
  RepeatIcon,
  StarIcon,
} from './icons.jsx'
import {
  formatHistoryTime,
  reasonLabel,
  SCOPE_LABELS,
  scopeStyle,
  sourceKindLabel,
  statusLabel,
} from './format.jsx'
import { useI18n } from './i18n.jsx'
import { describeApiError } from './i18nCore.js'

// DSH design-platform colors (amber, violet, green, red, blue, DeepSeek blue).
// Keeping the palette in this family makes template labels feel at home in the
// host theme; label text is additionally mixed with the theme's primary label.
const COLORS = ['#f59e0b', '#a78bfa', '#22c55e', '#f25a5a', '#3b82f6', '#5686fe', '#dd8629', '#7aaaff']

function localInputValue(ms) {
  const date = new Date(ms)
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function ModalShell({ title, subtitle, onClose, children, footer, small = false, className = '', dismissOnBackdrop = true }) {
  const { t } = useI18n()
  const panelRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const previous = document.activeElement
    const panel = panelRef.current
    const preferred = panel?.querySelector('[autofocus]')
      ?? panel?.querySelector('.proteinj-modal-body input:not([type="hidden"]), .proteinj-modal-body select, .proteinj-modal-body textarea, .proteinj-modal-body button:not(:disabled)')
      ?? panel?.querySelector('button:not(:disabled)')
    preferred?.focus({ preventScroll: true })
    return () => {
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
      else document.querySelector('[data-proteinj-launch]')?.focus({ preventScroll: true })
    }
  }, [])

  const onPanelKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      event.nativeEvent.stopImmediatePropagation()
      closeRef.current?.()
      return
    }
    if (event.key !== 'Tab') return
    const panel = panelRef.current
    if (!panel) return
    const focusable = [...panel.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')]
      .filter(element => element.getClientRects().length > 0)
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable.at(-1)
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
  return (
    <div
      className="proteinj-modal-backdrop"
      onMouseDown={(event) => {
        if (dismissOnBackdrop && event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onKeyDown={onPanelKeyDown}
        className={`proteinj-modal ${small ? 'is-small' : ''} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="proteinj-modal-head">
          <div>
            <h2 className="proteinj-modal-title">{title}</h2>
            {subtitle && <div className="proteinj-modal-subtitle">{subtitle}</div>}
          </div>
          <button type="button" className="proteinj-icon-btn" aria-label={t('common.close')} title={t('common.close')} onClick={onClose}>
            <CloseIcon size={17} />
          </button>
        </div>
        <div className="proteinj-modal-body">{children}</div>
        {footer && <div className="proteinj-modal-foot">{footer}</div>}
      </div>
    </div>
  )
}

export function DialogHost({ controller, dialog }) {
  const { t } = useI18n()
  const panelRef = useRef(null)
  const cancelRef = useRef(null)
  const previousFocusRef = useRef(null)
  useEffect(() => {
    previousFocusRef.current = document.activeElement
    cancelRef.current?.focus({ preventScroll: true })
    return () => {
      const previous = previousFocusRef.current
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
      else document.querySelector('[data-proteinj-launch]')?.focus({ preventScroll: true })
    }
  }, [])
  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      event.nativeEvent.stopImmediatePropagation()
      controller.closeDialog()
      return
    }
    if (event.key !== 'Tab') return
    const panel = panelRef.current
    if (!panel) return
    const focusable = [...panel.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])')]
      .filter(element => element.getClientRects().length > 0)
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable.at(-1)
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
  return (
    <div
      className="proteinj-modal-backdrop is-confirm"
      onMouseDown={(event) => { if (event.target === event.currentTarget) controller.closeDialog() }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="proteinj-modal is-small"
        role="alertdialog"
        aria-modal="true"
        aria-label={dialog.title}
      >
        <div className="proteinj-modal-head">
          <div>
            <h2 className="proteinj-modal-title">{dialog.title}</h2>
          </div>
          <button type="button" className="proteinj-icon-btn" aria-label={t('common.close')} onClick={() => controller.closeDialog()}>
            <CloseIcon size={17} />
          </button>
        </div>
        <div className="proteinj-modal-body">
          <div className="proteinj-dialog-message">{dialog.message}</div>
        </div>
        <div className="proteinj-modal-foot">
          <button ref={cancelRef} type="button" className="proteinj-btn" onClick={() => controller.closeDialog()}>{dialog.cancelLabel}</button>
          <button
            type="button"
            className={`proteinj-btn ${dialog.danger ? 'is-danger' : 'is-primary'}`}
            onClick={() => { void controller.confirmDialog() }}
          >
            {dialog.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export function ModalHost({ controller, state }) {
  const modal = state.modal
  if (!modal) return null
  if (modal.type === 'folder') return <FolderModal controller={controller} state={state} modal={modal} />
  if (modal.type === 'template') return <TemplateModal controller={controller} state={state} modal={modal} />
  if (modal.type === 'schedule') return <ScheduleModal controller={controller} state={state} modal={modal} />
  if (modal.type === 'history') return <HistoryModal controller={controller} state={state} />
  if (modal.type === 'settings') return <SettingsModal controller={controller} state={state} />
  return null
}

function FolderModal({ controller, state, modal }) {
  const { t, locale } = useI18n()
  const folder = modal.folderId ? state.data?.folders.find(item => item.id === modal.folderId) : null
  const scope = folder?.scope ?? modal.scope ?? 'global'
  const [name, setName] = useState(folder?.name ?? '')
  const [saving, setSaving] = useState(false)
  const submit = async () => {
    if (!name.trim() || saving) return
    setSaving(true)
    try {
      const modalAtStart = controller.getSnapshot().modal
      await controller.rpc('folder.save', { id: folder?.id, scope, name })
      if (controller.getSnapshot().modal === modalAtStart) controller.closeModal()
      controller.notice(folder ? t('notice.folder.renamed') : t('notice.folder.created'))
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), 'error')
    } finally {
      setSaving(false)
    }
  }
  return (
    <ModalShell
      title={folder ? t('modal.folder.rename') : t('common.newFolder')}
      subtitle={folder ? t('modal.folder.subtitle', { scope: SCOPE_LABELS[scope] }) : t('modal.folder.newSubtitle')}
      onClose={() => controller.closeModal()}
      small
      footer={(
        <>
          <button type="button" className="proteinj-btn" onClick={() => controller.closeModal()}>{t('common.cancel')}</button>
          <button type="button" className="proteinj-btn is-primary" disabled={!name.trim() || saving} onClick={() => { void submit() }}>
            {saving ? t('common.saving') : t('common.save')}
          </button>
        </>
      )}
    >
      {!folder && (
        <div className="proteinj-tabs">
          {['global', 'workspace', 'session'].map(value => (
            <button key={value} type="button" className={`proteinj-tab ${value === scope ? 'is-active' : ''}`} disabled={value === 'workspace' && !state.data?.workspaceId} onClick={() => {
              controller.closeModal()
              controller.openFolderEditor(null, value)
            }}>{SCOPE_LABELS[value]}</button>
          ))}
        </div>
      )}
      <div className="proteinj-field">
        <label htmlFor="proteinj-folder-name">{t('modal.folder.name')}</label>
        <input
          id="proteinj-folder-name"
          className="proteinj-input"
          autoFocus
          maxLength={80}
          value={name}
          placeholder={t('modal.folder.placeholder')}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') void submit() }}
        />
      </div>
      <div className="proteinj-field-hint">{t('modal.folder.hint', { scope: SCOPE_LABELS[scope] })}</div>
    </ModalShell>
  )
}

function TemplateModal({ controller, state, modal }) {
  const { t, locale } = useI18n()
  const template = modal.templateId ? state.data?.templates.find(item => item.id === modal.templateId) : null
  const seed = modal.seed ?? template ?? null
  const originalFolder = seed ? state.data?.folders.find(item => item.id === seed.folderId) : null
  const availableFolders = (state.data?.folders ?? []).filter(folder => {
    if (!template) return true
    return folder.scope === originalFolder?.scope && folder.scopeId === originalFolder?.scopeId
  })
  const initialFolderId = modal.folderId && availableFolders.some(folder => folder.id === modal.folderId)
    ? modal.folderId
    : availableFolders[0]?.id ?? ''
  const [full, setFull] = useState(seed?.full ?? '')
  const [short, setShort] = useState(seed?.short ?? '')
  const [folderId, setFolderId] = useState(initialFolderId)
  const [color, setColor] = useState(seed?.color ?? null)
  const [font, setFont] = useState(seed?.font ?? 'default')
  const [favorite, setFavorite] = useState(Boolean(seed?.favorite))
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const generationRef = useRef(0)
  const selectedFolder = availableFolders.find(folder => folder.id === folderId)
  useEffect(() => () => { generationRef.current += 1 }, [])

  const requestClose = () => {
    if (!dirty) {
      controller.closeModal()
      return
    }
    controller.ask({
      title: t('modal.dirty.title'),
      message: t('modal.dirty.message'),
      confirmLabel: t('modal.dirty.confirm'),
      cancelLabel: t('modal.dirty.cancel'),
      danger: true,
      onConfirm: () => controller.closeModal(),
    })
  }

  const generate = async () => {
    if (!full.trim() || generating) return
    const ticket = ++generationRef.current
    setGenerating(true)
    try {
      const result = await controller.rpc('template.generateTitle', { full })
      if (ticket === generationRef.current && typeof result?.title === 'string') {
        setShort(result.title)
        setDirty(true)
      }
    } catch (error) {
      if (ticket === generationRef.current) controller.notice(describeApiError(error, locale, t), 'error')
    } finally {
      if (ticket === generationRef.current) setGenerating(false)
    }
  }

  const save = async (asCopy = false) => {
    if (saving) return
    if (!full.trim()) { controller.notice(t('notice.template.fullRequired'), 'error'); return }
    if (!short.trim()) { controller.notice(t('notice.template.shortRequired'), 'error'); return }
    if (!folderId) { controller.notice(t('notice.template.folderRequired'), 'error'); return }
    setSaving(true)
    try {
      const modalAtStart = controller.getSnapshot().modal
      const copySuffix = t('modal.template.copySuffix')
      const copyShort = `${short.trim().slice(0, 120 - copySuffix.length).trimEnd()}${copySuffix}`
      await controller.rpc('template.save', {
        id: asCopy ? undefined : template?.id,
        folderId,
        full,
        short: asCopy ? copyShort : short.trim(),
        color,
        font,
        favorite: asCopy ? false : favorite,
      })
      if (controller.getSnapshot().modal === modalAtStart) controller.closeModal()
      controller.notice(asCopy ? t('notice.template.copyCreated') : template ? t('notice.template.saved') : t('notice.template.created'))
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <ModalShell
      title={template ? t('modal.template.editTitle') : t('modal.template.newTitle')}
      subtitle={template
        ? t('modal.template.editSubtitle', { scope: SCOPE_LABELS[template.scope] })
        : t('modal.template.newSubtitle')}
      onClose={requestClose}
      dismissOnBackdrop={false}
      footer={(
        <>
          {template && (
            <button type="button" className="proteinj-btn is-danger" onClick={() => { void controller.deleteTemplate(template) }}>{t('common.delete')}</button>
          )}
          {template && (
            <button type="button" className="proteinj-btn" onClick={() => { void save(true) }}>{t('modal.template.copy')}</button>
          )}
          <span className="proteinj-spacer" />
          <button type="button" className="proteinj-btn" onClick={requestClose}>{t('common.cancel')}</button>
          <button type="button" className="proteinj-btn is-primary" disabled={saving} onClick={() => { void save(false) }}>
            {saving ? t('common.saving') : t('common.save')}
          </button>
        </>
      )}
    >
      <div className="proteinj-field">
        <label htmlFor="proteinj-template-full">{t('modal.template.full')}</label>
        <textarea
          id="proteinj-template-full"
          className="proteinj-textarea"
          autoFocus
          readOnly={generating}
          value={full}
          placeholder={t('modal.template.fullPlaceholder')}
          onChange={(event) => { setFull(event.target.value); setDirty(true) }}
        />
        <div className="proteinj-field-hint">{t('modal.template.fullHint')}</div>
      </div>

      <div className="proteinj-field">
        <label htmlFor="proteinj-template-short">{t('modal.template.short')}</label>
        <div className="proteinj-inline">
          <input
            id="proteinj-template-short"
            className="proteinj-input"
            maxLength={120}
            readOnly={generating}
            value={short}
            placeholder={t('modal.template.shortPlaceholder')}
            onChange={(event) => { setShort(event.target.value); setDirty(true) }}
          />
          <button
            type="button"
            className="proteinj-btn"
            disabled={generating || !full.trim()}
            title={t('modal.template.generateTitle')}
            onClick={() => { void generate() }}
          >
            {generating ? <><span className="proteinj-spin" />{t('modal.template.generating')}</> : t('modal.template.generate')}
          </button>
        </div>
        <div className="proteinj-field-hint">{t('modal.template.generateHint')}</div>
      </div>

      <div className="proteinj-grid-2">
        <div className="proteinj-field">
          <label htmlFor="proteinj-template-folder">{t('modal.template.folder')}</label>
          <select
            id="proteinj-template-folder"
            className="proteinj-select"
            value={folderId}
            onChange={(event) => { setFolderId(event.target.value); setDirty(true) }}
            disabled={!availableFolders.length}
          >
            {availableFolders.length === 0 && <option value="">{t('modal.template.noFolders')}</option>}
            {['global', 'workspace', 'session'].map(scope => {
              const group = availableFolders.filter(folder => folder.scope === scope)
              if (!group.length) return null
              return (
                <optgroup key={scope} label={SCOPE_LABELS[scope]}>
                  {group.map(folder => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
                </optgroup>
              )
            })}
          </select>
          {!availableFolders.length && <div className="proteinj-field-hint">{t('modal.template.createFolderHint')}</div>}
        </div>
        <div className="proteinj-field">
          <label htmlFor="proteinj-template-font">{t('modal.template.appearance')}</label>
          <select id="proteinj-template-font" className="proteinj-select" value={font} onChange={(event) => { setFont(event.target.value); setDirty(true) }}>
            <option value="default">{t('modal.template.font.default')}</option>
            <option value="bold">{t('modal.template.font.bold')}</option>
            <option value="italic">{t('modal.template.font.italic')}</option>
            <option value="serif">{t('modal.template.font.serif')}</option>
            <option value="mono">{t('modal.template.font.mono')}</option>
          </select>
        </div>
      </div>

      <div className="proteinj-field">
        <label>{t('modal.template.colorLabel')}</label>
        <div className="proteinj-swatches">
          <button
            type="button"
            className={`proteinj-swatch is-none ${color === null ? 'is-active' : ''}`}
            title={t('modal.template.noColor')}
            aria-label={t('modal.template.noColor')}
            onClick={() => { setColor(null); setDirty(true) }}
          />
          {COLORS.map(value => (
            <button
              key={value}
              type="button"
              className={`proteinj-swatch ${color === value ? 'is-active' : ''}`}
              style={{ background: value }}
              title={value}
              aria-label={t('modal.template.colorAria', { value })}
              onClick={() => { setColor(value); setDirty(true) }}
            />
          ))}
          <input
            type="color"
            className="proteinj-color-custom"
            aria-label={t('modal.template.customColor')}
            title={t('modal.template.customColor')}
            value={color ?? '#5686fe'}
            onChange={(event) => { setColor(event.target.value); setDirty(true) }}
          />
        </div>
      </div>

      <label className="proteinj-check-row">
        <input type="checkbox" checked={favorite} onChange={(event) => { setFavorite(event.target.checked); setDirty(true) }} />
        <span><strong>{t('modal.template.favorite')}</strong><br /><span className="proteinj-field-hint">{t('modal.template.favoriteHint')}</span></span>
      </label>

      {selectedFolder && (
        <div className="proteinj-scheduled-preview" style={scopeStyle(selectedFolder.scope)}>
          {t('modal.template.preview', { scope: SCOPE_LABELS[selectedFolder.scope] })}
          {' '}
          <span className={`proteinj-prompt-title proteinj-template-title-text proteinj-font-${font}`} style={{ display: 'inline-flex', '--proteinj-template-color': color ?? 'transparent' }}>
            <StarIcon size={13} filled={favorite} /> {short.trim() || t('modal.template.shortFallback')}
          </span>
        </div>
      )}
    </ModalShell>
  )
}

function ScheduleModal({ controller, state, modal }) {
  const { t } = useI18n()
  const template = state.data?.templates.find(item => item.id === modal.templateId)
  const timezone = useMemo(() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Moscow' } catch { return 'Europe/Moscow' }
  }, [])
  const [mode, setMode] = useState('after')
  const [minutes, setMinutes] = useState('20')
  const [atValue, setAtValue] = useState(() => localInputValue(Date.now() + 60 * 60_000))
  const [dailyTime, setDailyTime] = useState('08:00')
  const [tz, setTz] = useState(timezone)
  const [rounds, setRounds] = useState('5')
  const [saving, setSaving] = useState(false)
  if (!template) return null

  const save = async () => {
    if (saving) return
    const payload = { mode }
    if (mode === 'after' || mode === 'interval') payload.minutes = Number(minutes)
    if (mode === 'at') payload.at = new Date(atValue).getTime()
    if (mode === 'daily') { payload.time = dailyTime; payload.timezone = tz.trim() }
    if (mode === 'afterRounds' || mode === 'everyRounds') payload.rounds = Number(rounds)
    if (mode === 'at' && !Number.isFinite(payload.at)) { controller.notice(t('notice.schedule.invalidAt'), 'error'); return }
    if ((mode === 'after' || mode === 'interval') && (!Number.isInteger(payload.minutes) || payload.minutes < 1)) {
      controller.notice(t('notice.schedule.invalidMinutes'), 'error')
      return
    }
    if ((mode === 'afterRounds' || mode === 'everyRounds') && (!Number.isInteger(payload.rounds) || payload.rounds <= 0)) {
      controller.notice(t('notice.schedule.invalidRounds'), 'error')
      return
    }
    setSaving(true)
    await controller.saveRule(template.id, payload)
    setSaving(false)
  }

  const hint = t(`schedule.hint.${mode}`)

  return (
    <ModalShell
      title={t('schedule.title')}
      subtitle={t('schedule.subtitle', { name: template.short })}
      onClose={() => controller.closeModal()}
      small
      footer={(
        <>
          <button type="button" className="proteinj-btn" onClick={() => controller.closeModal()}>{t('common.cancel')}</button>
          <button type="button" className="proteinj-btn is-primary" disabled={saving} onClick={() => { void save() }}>
            {saving ? t('schedule.saving') : t('schedule.save')}
          </button>
        </>
      )}
    >
      <div className="proteinj-field">
        <label htmlFor="proteinj-schedule-mode">{t('schedule.modeLabel')}</label>
        <select id="proteinj-schedule-mode" className="proteinj-select" value={mode} onChange={(event) => setMode(event.target.value)}>
          <option value="after">{t('schedule.mode.after')}</option>
          <option value="interval">{t('schedule.mode.interval')}</option>
          <option value="at">{t('schedule.mode.at')}</option>
          <option value="daily">{t('schedule.mode.daily')}</option>
          <option value="afterRounds">{t('schedule.mode.afterRounds')}</option>
          <option value="everyRounds">{t('schedule.mode.everyRounds')}</option>
        </select>
      </div>

      {(mode === 'after' || mode === 'interval') && (
        <div className="proteinj-field">
          <label htmlFor="proteinj-schedule-minutes">{mode === 'after' ? t('schedule.minutesAfter') : t('schedule.intervalLabel')}</label>
          <input id="proteinj-schedule-minutes" className="proteinj-input" type="number" min="1" step="1" value={minutes} onChange={(event) => setMinutes(event.target.value)} />
        </div>
      )}
      {mode === 'at' && (
        <div className="proteinj-field">
          <label htmlFor="proteinj-schedule-at">{t('schedule.atLabel')}</label>
          <input id="proteinj-schedule-at" className="proteinj-input" type="datetime-local" value={atValue} onChange={(event) => setAtValue(event.target.value)} />
          <div className="proteinj-field-hint">{t('schedule.localTimezone', { timezone })}</div>
        </div>
      )}
      {mode === 'daily' && (
        <>
          <div className="proteinj-field">
            <label htmlFor="proteinj-schedule-daily-time">{t('schedule.timeLabel')}</label>
            <input id="proteinj-schedule-daily-time" className="proteinj-input" type="time" value={dailyTime} onChange={(event) => setDailyTime(event.target.value)} />
          </div>
          <div className="proteinj-field">
            <label htmlFor="proteinj-schedule-timezone">{t('schedule.tzLabel')}</label>
            <input id="proteinj-schedule-timezone" className="proteinj-input" value={tz} onChange={(event) => setTz(event.target.value)} />
            <div className="proteinj-field-hint">{t('schedule.tzHint')}</div>
          </div>
        </>
      )}
      {(mode === 'afterRounds' || mode === 'everyRounds') && (
        <div className="proteinj-field">
          <label htmlFor="proteinj-schedule-rounds">{t('schedule.roundsLabel')}</label>
          <input id="proteinj-schedule-rounds" className="proteinj-input" type="number" min="1" step="1" value={rounds} onChange={(event) => setRounds(event.target.value)} />
          <div className="proteinj-field-hint">{t('schedule.roundsHint')}</div>
        </div>
      )}

      <div className="proteinj-scheduled-preview">
        <span className="proteinj-inline" style={{ marginBottom: 4 }}>
          {mode === 'after' || mode === 'at' || mode === 'afterRounds'
            ? <><OnceIcon size={14} /> {t('recurrence.oneoffChip')}</>
            : <><RepeatIcon size={14} /> {t('recurrence.repeatChip')}</>}
        </span>
        <div>{hint}</div>
        <div style={{ marginTop: 4 }}>{t('schedule.scopeNote')}</div>
      </div>
    </ModalShell>
  )
}

function HistoryModal({ controller, state }) {
  const { t, locale } = useI18n()
  const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const sessionId = s.activeSessionId
  const [view, setView] = useState('sends')
  const [scope, setScope] = useState('current')
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [offset, setOffset] = useState(0)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expanded, setExpanded] = useState(null)
  const limit = 30

  useEffect(() => {
    const handle = window.setTimeout(() => { setDebouncedQuery(query); setOffset(0) }, 240)
    return () => window.clearTimeout(handle)
  }, [query])
  useEffect(() => { setOffset(0); setExpanded(null) }, [view, scope])

  useEffect(() => {
    if (!sessionId) return undefined
    const abort = new AbortController()
    setLoading(true)
    setError(null)
    controller.api.history(sessionId, { view, scope, q: debouncedQuery, offset, limit }, abort.signal)
      .then((value) => { setResult(value); setLoading(false) })
      .catch((err) => {
        if (err?.name === 'AbortError') return
        setError(describeApiError(err, locale, t))
        setLoading(false)
      })
    return () => abort.abort()
  }, [controller, sessionId, view, scope, debouncedQuery, offset])

  const views = [
    ['sends', t('history.view.sends')],
    ['auto', t('history.view.auto')],
    ['manual', t('history.view.manual')],
    ['other', t('history.view.other')],
    ['all', t('history.view.all')],
  ]
  return (
    <ModalShell
      title={t('history.title')}
      subtitle={t('history.subtitle')}
      onClose={() => controller.closeModal()}
      footer={<button type="button" className="proteinj-btn" onClick={() => controller.closeModal()}>{t('common.close')}</button>}
    >
      <div className="proteinj-history-toolbar">
        <div className="proteinj-tabs">
          {views.map(([value, label]) => (
            <button key={value} type="button" className={`proteinj-tab ${view === value ? 'is-active' : ''}`} onClick={() => setView(value)}>{label}</button>
          ))}
        </div>
        <select className="proteinj-select" style={{ width: 'auto' }} value={scope} onChange={(event) => setScope(event.target.value)} aria-label={t('history.scopeAria')}>
          <option value="current">{t('history.scope.current')}</option>
          <option value="all">{t('history.scope.all')}</option>
        </select>
        <input className="proteinj-input" value={query} placeholder={t('history.search')} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {loading && <div className="proteinj-loading"><span className="proteinj-spin" />{t('history.loading')}</div>}
      {error && <div className="proteinj-empty">{error}</div>}
      {!loading && !error && result && (
        <>
          <div className="proteinj-history-list">
            {result.items.length === 0 && <div className="proteinj-empty">{t('history.noMatches')}</div>}
            {result.items.map(entry => {
              const open = expanded === entry.id
              const canJump = entry.status === 'sent'
              return (
                <div key={entry.id}>
                  <div className="proteinj-history-row">
                    <button
                      type="button"
                      className="proteinj-history-expand"
                      aria-expanded={canJump ? undefined : open}
                      title={canJump ? t('history.jumpTitle') : undefined}
                      onClick={() => {
                        if (canJump) void controller.goToHistoryEntry(entry)
                        else setExpanded(open ? null : entry.id)
                      }}
                      style={scopeStyle(entry.templateScope)}
                    >
                      <span className="proteinj-history-title">
                        <span className="proteinj-history-dot" style={{ marginTop: 0 }} />
                        <span>{entry.templateShort}</span>
                        <span className="proteinj-scope-pill">{SCOPE_LABELS[entry.templateScope] ?? entry.templateScope}</span>
                        <span className="proteinj-history-pill">{sourceKindLabel(entry, t)}</span>
                        <span className={`proteinj-history-pill is-${entry.status}`}>{statusLabel(entry.status, t)}</span>
                      </span>
                      <span className="proteinj-history-sub">
                        {formatHistoryTime(entry.at, Date.now(), t, locale)} · {entry.kind === 'injection' ? t('history.injection') : t('history.manualSend')}
                        {scope === 'all' ? ` · ${t('history.chat', { id: String(entry.sessionId).slice(0, 8) })}` : ''}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="proteinj-history-more"
                      aria-label={t('history.details')}
                      aria-expanded={open}
                      title={t('history.details')}
                      onClick={() => setExpanded(open ? null : entry.id)}
                    >
                      {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                  {open && (
                    <div className="proteinj-history-detail">
                      <div><strong>{t('history.when')}</strong> {new Date(entry.at).toLocaleString(locale)}</div>
                      <div><strong>{t('history.reason')}</strong> {reasonLabel(entry.reasonKind, t)}</div>
                      <div><strong>{t('history.result')}</strong> {statusLabel(entry.status, t)}{entry.detail ? ` — ${entry.detail}` : ''}</div>
                      {scope === 'all' && <div><strong>{t('history.chatLabel')}</strong> {entry.sessionId}</div>}
                      <pre>{entry.templateText || t('history.textUnavailable')}</pre>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <div className="proteinj-pager">
            <span>{result.total === 0
              ? t('history.zero')
              : t('history.range', {
                  from: result.offset + 1,
                  to: Math.min(result.offset + result.items.length, result.total),
                  total: result.total,
                })}</span>
            <span style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="proteinj-btn" disabled={offset === 0 || loading} onClick={() => setOffset(Math.max(0, offset - limit))}>{t('history.prev')}</button>
              <button type="button" className="proteinj-btn" disabled={!result.hasMore || loading} onClick={() => setOffset(offset + limit)}>{t('history.next')}</button>
            </span>
          </div>
        </>
      )}
    </ModalShell>
  )
}

function SettingsModal({ controller, state }) {
  const { t, tp, locale } = useI18n()
  const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const data = s.data
  const [scope, setScope] = useState(s.scope === 'workspace' && !data?.workspaceId ? 'global' : (s.scope || 'global'))
  const folders = (data?.folders ?? []).filter(folder => folder.scope === scope)
  const move = async (folder, direction) => {
    try {
      await controller.rpc('folder.move', { id: folder.id, direction })
    } catch (error) {
      controller.notice(describeApiError(error, locale, t), 'error')
    }
  }
  return (
    <ModalShell
      title={t('settings.title')}
      subtitle={t('settings.subtitle')}
      onClose={() => controller.closeModal()}
      footer={<button type="button" className="proteinj-btn" onClick={() => controller.closeModal()}>{t('common.done')}</button>}
    >
      <div className="proteinj-field">
        <span className="proteinj-field-label">{t('settings.scopeSection')}</span>
        <div className="proteinj-tabs">
          {['global', 'workspace', 'session'].map(value => (
            <button
              key={value}
              type="button"
              className={`proteinj-tab ${scope === value ? 'is-active' : ''}`}
              disabled={value === 'workspace' && !data?.workspaceId}
              onClick={() => setScope(value)}
            >
              {SCOPE_LABELS[value]}
            </button>
          ))}
        </div>
        <div className="proteinj-field-hint">
          {scope === 'global' ? t('settings.scope.globalHint') : scope === 'workspace' ? t('settings.scope.workspaceHint') : t('settings.scope.sessionHint')}
        </div>
      </div>
      <div className="proteinj-inline" style={{ justifyContent: 'space-between' }}>
        <strong>{t('menu.foldersHeading', { scope: SCOPE_LABELS[scope] })}</strong>
        <button type="button" className="proteinj-btn" onClick={() => controller.openFolderEditor(null, scope)}><PlusIcon size={13} /> {t('common.newFolder')}</button>
      </div>
      <div>
        {folders.length === 0 && <div className="proteinj-empty">{t('settings.foldersEmpty')}</div>}
        {folders.map((folder, index) => {
          const count = data.templates.filter(template => template.folderId === folder.id).length
          return (
            <div key={folder.id} className="proteinj-settings-folder" style={scopeStyle(folder.scope)}>
              <span className="proteinj-folder-glyph"><FolderIcon size={17} filled /></span>
              <span className="proteinj-settings-folder-name">{folder.name}</span>
              <span className="proteinj-folder-count" style={{ marginLeft: 0 }}>{tp('count.templates', count)}</span>
              <button type="button" className="proteinj-icon-btn" title={t('settings.moveUp')} aria-label={t('settings.moveUpAria')} disabled={index === 0} onClick={() => { void move(folder, -1) }}><ArrowUpIcon /></button>
              <button type="button" className="proteinj-icon-btn" title={t('settings.moveDown')} aria-label={t('settings.moveDownAria')} disabled={index === folders.length - 1} onClick={() => { void move(folder, 1) }}><ArrowDownIcon /></button>
              <button type="button" className="proteinj-icon-btn" title={t('settings.renameFolder')} aria-label={t('settings.renameFolder')} onClick={() => controller.openFolderEditor(folder.id, scope)}><EditIcon /></button>
              <button type="button" className="proteinj-icon-btn is-danger" title={t('settings.deleteFolder')} aria-label={t('settings.deleteFolder')} onClick={() => { void controller.deleteFolder(folder) }}><CloseIcon /></button>
            </div>
          )
        })}
      </div>
      <div className="proteinj-settings-note">
        {t('settings.note')}
      </div>

      <div className="proteinj-field">
        <span className="proteinj-field-label">{t('settings.behavior')}</span>
        <label className="proteinj-check-row">
          <input
            type="checkbox"
            checked={Boolean(data?.settings?.confirmSend)}
            onChange={(event) => { void controller.saveSettings({ confirmSend: event.target.checked }) }}
          />
          <span>
            <strong>{t('settings.confirmSend')}</strong>
            <br />
            <span className="proteinj-field-hint">{t('settings.confirmSendHint')}</span>
          </span>
        </label>
        <label className="proteinj-check-row">
          <input
            type="checkbox"
            checked={data?.settings?.showCountdown !== false}
            onChange={(event) => { void controller.saveSettings({ showCountdown: event.target.checked }) }}
          />
          <span>
            <strong>{t('settings.showCountdown')}</strong>
            <br />
            <span className="proteinj-field-hint">{t('settings.showCountdownHint')}</span>
          </span>
        </label>
        <label className="proteinj-check-row">
          <input
            type="checkbox"
            checked={data?.settings?.showSourceBadge !== false}
            onChange={(event) => { void controller.saveSettings({ showSourceBadge: event.target.checked }) }}
          />
          <span>
            <strong>{t('settings.showSourceBadge')}</strong>
            <br />
            <span className="proteinj-field-hint">{t('settings.showSourceBadgeHint')}</span>
          </span>
        </label>
      </div>

      <div className="proteinj-field">
        <span className="proteinj-field-label">{t('settings.historySection')}</span>
        <div className="proteinj-inline">
          <button type="button" className="proteinj-btn is-danger" onClick={() => controller.clearHistory()}>{t('settings.clearHistory')}</button>
          <span className="proteinj-field-hint">{t('settings.clearHistoryHint')}</span>
        </div>
      </div>
    </ModalShell>
  )
}
