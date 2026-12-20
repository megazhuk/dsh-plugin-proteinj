import React, { useEffect, useState, useSyncExternalStore } from 'react'
import { CalendarIcon, ChevronDown, ChevronUp, CloseIcon } from './icons.jsx'
import { scopeStyle } from './format.jsx'
import { RecurrenceMark, RuleActions, RuleCountdown } from './RuleBits.jsx'
import { useI18n } from './i18n.jsx'

const TIME_HIDDEN_STORAGE_KEY = 'proteinj.countdown-times-hidden'

function initialTimeVisible() {
  try {
    return window.localStorage.getItem(TIME_HIDDEN_STORAGE_KEY) !== '1'
  } catch {
    return true
  }
}

export function InjectionBanner({ controller, sessionId }) {
  const { t } = useI18n()
  const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  const [expanded, setExpanded] = useState(false)
  const [now, setNow] = useState(Date.now())
  const [timeVisible, setTimeVisible] = useState(initialTimeVisible)
  useEffect(() => {
    controller.setSession(sessionId)
    setExpanded(false)
  }, [controller, sessionId])
  const data = s.activeSessionId === sessionId ? s.data : null
  const rules = data?.rules ?? []
  const active = rules.length > 0 && data?.settings?.showCountdown !== false
  useEffect(() => {
    if (!active) return undefined
    setNow(Date.now())
    const handle = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(handle)
  }, [active])
  if (!active) return null

  const toggleTime = () => {
    setTimeVisible((visible) => {
      const next = !visible
      try {
        window.localStorage.setItem(TIME_HIDDEN_STORAGE_KEY, next ? '0' : '1')
      } catch {
        // Storage may be unavailable; the toggle still works for this mount.
      }
      return next
    })
  }

  const firstTime = rules.find(rule => rule.triggerKind === 'time')
  const firstRound = rules.find(rule => rule.triggerKind === 'round')
  const shown = expanded ? rules : [firstTime, firstRound].filter(Boolean)

  return (
    <div className="proteinj-banner" data-proteinj-banner>
      <div className="proteinj-banner-inner">
        <div className="proteinj-banner-head">
          <div className="proteinj-banner-title">
            <CalendarIcon size={15} />
            <span>{expanded ? t('menu.active') : t('banner.upcoming')}</span>
            <small>{expanded ? t('banner.inChatCount', { n: rules.length }) : t('banner.inChat')}</small>
          </div>
          <span className="proteinj-spacer" />
          <button
            type="button"
            className="proteinj-banner-toggle"
            title={expanded ? t('banner.collapse') : t('banner.expand')}
            aria-label={expanded ? t('banner.collapse') : t('banner.expand')}
            aria-expanded={expanded}
            onClick={() => setExpanded(value => !value)}
          >
            {expanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
          <button
            type="button"
            className="proteinj-banner-toggle"
            title={t('banner.hide')}
            aria-label={t('banner.hide')}
            onClick={() => { void controller.saveSettings({ showCountdown: false }) }}
          >
            <CloseIcon size={14} />
          </button>
        </div>
        <div className="proteinj-banner-list">
          {shown.map(rule => (
            <BannerRow
              key={rule.id}
              rule={rule}
              now={now}
              controller={controller}
              timeVisible={timeVisible}
              onToggleTime={toggleTime}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function BannerRow({ rule, now, controller, timeVisible, onToggleTime }) {
  const style = {
    ...scopeStyle(rule.templateScope),
    '--proteinj-template-color': rule.templateColor ?? 'transparent',
  }
  return (
    <div className="proteinj-banner-row" style={style}>
      <span className="proteinj-template-mark" aria-hidden="true" />
      <RecurrenceMark rule={rule} iconOnly />
      <span className="proteinj-rule-name" title={rule.templateShort}>{rule.templateShort}</span>
      <RuleCountdown rule={rule} now={now} timeVisible={timeVisible} onToggleTime={onToggleTime} />
      <RuleActions rule={rule} controller={controller} iconOnly />
    </div>
  )
}
