import React from 'react'
import { CancelIcon, ClockIcon, OnceIcon, PauseIcon, PlayIcon, RepeatIcon, ResumeIcon, RewindIcon, SkipIcon, StepsIcon } from './icons.jsx'
import { formatDuration, roundCountdown, urgency } from './format.jsx'
import { useI18n } from './i18n.jsx'
import { roundStepState } from './progress.js'

export function RecurrenceMark({ rule, iconOnly = false }) {
  const { t } = useI18n()
  const cyclic = rule.recurrence === 'repeat'
  const title = cyclic ? t('recurrence.repeatTitle') : t('recurrence.oneoffTitle')
  if (iconOnly) {
    return (
      <span className="proteinj-recurrence-marker" title={title} aria-label={title}>
        {cyclic ? <RepeatIcon size={14} /> : <OnceIcon size={14} />}
      </span>
    )
  }
  return (
    <span className="proteinj-recurrence-chip" title={title}>
      {cyclic ? <RepeatIcon size={12} /> : <OnceIcon size={12} />}
      {cyclic ? t('recurrence.repeatChip') : t('recurrence.oneoffChip')}
    </span>
  )
}

export function countdownText(rule, now, t, tp) {
  return rule.triggerKind === 'time' ? formatDuration((rule.dueAt ?? 0) - now) : roundCountdown(rule, tp)
}

function TimeUrgencyProgress({ rule, now }) {
  const { t } = useI18n()
  const total = 60_000
  const remaining = Math.max(0, Math.min(total, (rule.dueAt ?? 0) - now))
  const percent = Math.round((1 - remaining / total) * 100)
  const label = t('progress.untilSend', { time: formatDuration(remaining) })
  return (
    <span
      className={`proteinj-rule-countdown proteinj-time-progress ${urgency(rule, now)}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={label}
      title={label}
    >
      <span className="proteinj-time-progress-fill" style={{ width: `${percent}%` }} />
    </span>
  )
}

function RoundStepProgress({ rule }) {
  const { t, tp } = useI18n()
  const { total, remaining, filled } = roundStepState(rule)
  const label = `${t('progress.steps')}: ${tp('rounds.left', remaining)}`
  return (
    <span
      className="proteinj-rule-countdown proteinj-step-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={filled}
      title={label}
    >
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`proteinj-step-dot ${index < filled ? 'is-filled' : ''}`} />
      ))}
    </span>
  )
}

export function RuleCountdown({ rule, now, timeVisible = true, onToggleTime = null }) {
  const { t, tp } = useI18n()
  if (rule.paused) {
    return (
      <span className="proteinj-rule-countdown is-paused">
        <PauseIcon size={13} />
        <span>{t('rule.paused')}</span>
      </span>
    )
  }
  if (rule.triggerKind === 'time') {
    if ((rule.dueAt ?? 0) - now <= 60_000) return <TimeUrgencyProgress rule={rule} now={now} />
  } else if ((rule.roundsRemaining ?? 0) > 0 && (rule.roundsRemaining ?? 0) <= 5) {
    return <RoundStepProgress rule={rule} />
  }
  const timeText = countdownText(rule, now, t, tp)
  const content = (
    <>
      {rule.triggerKind === 'time' ? <ClockIcon size={13} /> : <StepsIcon size={13} />}
      {timeVisible && <span>{timeText}</span>}
    </>
  )
  if (!onToggleTime) {
    return <span className={`proteinj-rule-countdown ${urgency(rule, now)}`}>{content}</span>
  }
  const label = timeVisible ? t('banner.hideTime') : t('banner.showTime')
  return (
    <button
      type="button"
      className={`proteinj-rule-countdown proteinj-countdown-toggle ${urgency(rule, now)}`}
      title={label}
      aria-label={timeVisible ? `${label}: ${timeText}` : label}
      onClick={onToggleTime}
    >
      {content}
    </button>
  )
}

export function RuleActions({ rule, controller, iconOnly = false }) {
  const { t } = useI18n()
  const buttonClass = iconOnly ? 'proteinj-action-btn' : 'proteinj-small-btn'
  return (
    <div className="proteinj-rule-actions">
      <button
        type="button"
        className={`${buttonClass} is-primary`}
        onClick={() => { void controller.ruleAction(rule, 'sendNow') }}
        title={t('rule.sendNowTitle')}
        aria-label={t('rule.sendNow')}
      >
        <PlayIcon size={12} />{!iconOnly && <> {t('rule.sendNow')}</>}
      </button>
      <button
        type="button"
        className={buttonClass}
        onClick={() => { void controller.ruleAction(rule, rule.paused ? 'resume' : 'pause') }}
        title={rule.paused ? t('rule.resumeTitle') : t('rule.pauseTitle')}
        aria-label={rule.paused ? t('rule.resume') : t('rule.pause')}
      >
        {rule.paused ? <ResumeIcon size={12} /> : <PauseIcon size={12} />}{!iconOnly && <> {rule.paused ? t('rule.resume') : t('rule.pause')}</>}
      </button>
      {(rule.recurrence === 'repeat' || (rule.triggerKind === 'time' && rule.scheduleKind === 'delay')) && (
        <button
          type="button"
          className={buttonClass}
          onClick={() => { void controller.ruleAction(rule, 'reset') }}
          title={t('rule.resetTitle')}
          aria-label={t('rule.reset')}
        >
          <RewindIcon size={12} />{!iconOnly && <> {t('rule.reset')}</>}
        </button>
      )}
      {rule.recurrence === 'repeat' && (
        <button
          type="button"
          className={buttonClass}
          onClick={() => { void controller.ruleAction(rule, 'skip') }}
          title={t('rule.skipTitle')}
          aria-label={t('rule.skip')}
        >
          <SkipIcon size={12} />{!iconOnly && <> {t('rule.skip')}</>}
        </button>
      )}
      <button
        type="button"
        className={`${buttonClass} is-danger`}
        onClick={() => { void controller.ruleAction(rule, 'cancel') }}
        title={t('rule.cancelTitle')}
        aria-label={t('rule.cancel')}
      >
        <CancelIcon size={12} />{!iconOnly && <> {t('rule.cancel')}</>}
      </button>
    </div>
  )
}

export function RuleCard({ rule, now, controller }) {
  const { t, tp } = useI18n()
  const trigger = rule.triggerKind === 'time'
    ? (rule.scheduleKind === 'daily'
        ? t('rule.scheduleDaily', { time: rule.time })
        : rule.scheduleKind === 'interval'
          ? t('rule.scheduleInterval', { n: Math.round(rule.intervalMs / 60000) })
          : t('rule.scheduleTime'))
    : (rule.recurrence === 'repeat'
        ? tp('rounds.every', rule.roundsTotal)
        : tp('rounds.after', rule.roundsTotal))
  return (
    <div className="proteinj-rule-card">
      <div className="proteinj-rule-title">
        <span>{rule.templateShort}</span>
        <RecurrenceMark rule={rule} />
      </div>
      <div className="proteinj-rule-line">
        <RuleCountdown rule={rule} now={now} />
        <span className="proteinj-meta-inline">{trigger}</span>
      </div>
      <div className="proteinj-rule-line">
        <RuleActions rule={rule} controller={controller} />
      </div>
    </div>
  )
}
