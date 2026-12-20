export const SCOPE_LABELS = { global: 'Global', workspace: 'Workspace', session: 'Session' }

export function scopeStyle(scope) {
  return { '--proteinj-scope-color': `var(--proteinj-${scope})` }
}

export function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const pad = value => String(value).padStart(2, '0')
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}

export function roundCountdown(rule, tp) {
  const n = rule.roundsRemaining ?? 0
  return tp('rounds.left', n)
}

export function urgency(rule, now) {
  if (rule.triggerKind === 'time') {
    const left = (rule.dueAt ?? 0) - now
    if (left <= 30_000) return 'is-imminent'
    if (left <= 5 * 60_000) return 'is-soon'
    return ''
  }
  if ((rule.roundsRemaining ?? 99) <= 1) return 'is-soon'
  return ''
}

export function formatHistoryTime(at, now = Date.now(), t, locale = 'en') {
  const date = new Date(at)
  const today = new Date(now)
  const sameDay = date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth() && date.getDate() === today.getDate()
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
  if (sameDay) return t('time.today', { time })
  if (String(locale).toLowerCase().startsWith('ru')) {
    return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}, ${time}`
  }
  const datePart = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(date)
  return `${datePart}, ${time}`
}

export function reasonLabel(reasonKind, t) {
  switch (reasonKind) {
    case 'manual': return t('reason.manual')
    case 'delay': return t('reason.delay')
    case 'interval': return t('reason.interval')
    case 'at': return t('reason.at')
    case 'daily': return t('reason.daily')
    case 'afterRounds': return t('reason.afterRounds')
    case 'everyRounds': return t('reason.everyRounds')
    case 'early': return t('reason.early')
    default: return reasonKind ?? t('reason.injection')
  }
}

export function statusLabel(status, t) {
  switch (status) {
    case 'sent': return t('status.sent')
    case 'skipped': return t('status.skipped')
    case 'cancelled': return t('status.cancelled')
    case 'missed': return t('status.missed')
    case 'failed': return t('status.failed')
    default: return status ?? ''
  }
}

export function sourceKindLabel(entry, t) {
  if (entry.kind === 'manual') return t('source.manual')
  return reasonLabel(entry.reasonKind, t)
}
