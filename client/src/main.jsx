import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import { App } from './App.jsx'
import { InjectionBanner } from './banner.jsx'
import { createController } from './controller.js'
import { TemplatesIcon } from './icons.jsx'
import { I18nProvider, LOCALE_NS, PROTEINJ_DICTIONARIES, useI18n } from './i18n.jsx'

export const inject = ['slots', 'uiConversation', 'locale', 'uiWorkspace']

/**
 * DSH's core Chat projection renders only source.kind === 'user' as a user
 * bubble and everything else as context. Automatic PROTEINJ injections keep a
 * non-human source kind (so they do not gain human-input privileges), but we
 * still want them visible as messages in the feed. This exclusive Definition
 * presents those stored messages through the ordinary user-message view.
 */
const proteinjInjectionDefinition = {
  kind: 'proteinj-injection-message',
  target: 'chat',
  match: (event) => {
    if (event.type !== 'user/message' || event.surfaceOp !== 'append') return null
    if (event.data?.source?.kind !== 'proteinj') return null
    return { id: String(event.data.id), role: 'start', exclusive: true }
  },
  start: (_context, match) => {
    const event = match.event
    const data = event.data
    return {
      kind: 'user',
      messageId: data.id,
      seq: event.seq,
      time: event.time,
      content: data.content,
      source: data.source,
    }
  },
  update: (context) => context.state,
  buildViewNode: (context) => {
    if (context.state === undefined) return null
    const location = context.start?.location ?? context.matches[0]?.location ?? { kind: 'unresolved' }
    const opensExchange = location.kind === 'step' && location.step.step === 1
    return {
      key: context.key,
      kind: 'user',
      id: context.id,
      target: 'chat',
      anchorSeq: context.state.seq,
      location,
      visibility: 'visible',
      groupTree: opensExchange ? 'exchange' : 'input',
      data: context.state,
    }
  },
}

/**
 * Client half of PROTEINJ. React and the slot/locale services come from the
 * host module table; everything visual uses the public slot contract only.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, PROTEINJ_DICTIONARIES), 'proteinj: locale')
  const translate = ctx.locale.bind(LOCALE_NS)
  const controller = createController({
    t: translate,
    getLocale: () => ctx.locale.getSnapshot().active,
    tp: (key, number, params = {}) => {
      const active = ctx.locale.getSnapshot().active
      const category = String(active).toLowerCase().startsWith('ru')
        ? new Intl.PluralRules('ru').select(number)
        : new Intl.PluralRules('en').select(number)
      let text = translate(`${key}.${category}`, { n: number, ...params })
      if (text === `${key}.${category}`) text = translate(`${key}.other`, { n: number, ...params })
      return text
    },
  }, {
    openSession: (sessionId) => ctx.uiWorkspace.openSession(sessionId),
  })
  ctx.effect(() => controller.start(), 'proteinj: polling')
  ctx.uiConversation.events.register(proteinjInjectionDefinition)

  function TemplatesButtonView({ sessionId, inputActions }) {
    const { t } = useI18n()
    const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
    const buttonRef = useRef(null)
    useEffect(() => {
      controller.setSession(sessionId)
      controller.setInput(sessionId, inputActions)
    }, [sessionId, inputActions])
    const count = s.activeSessionId === sessionId ? (s.data?.rules?.length ?? 0) : 0
    const open = s.open && s.activeSessionId === sessionId
    const toggle = () => {
      if (open) {
        controller.closeMenu()
        return
      }
      const rect = buttonRef.current.getBoundingClientRect()
      controller.openMenu(sessionId, {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      })
      // Remember the composer that opened this menu, even if another session-scoped
      // composer was mounted more recently and currently owns the shared controller.
      controller.setInput(sessionId, inputActions)
    }
    return (
      <button
        ref={buttonRef}
        type="button"
        className={`proteinj-trigger ${open ? 'is-active' : ''}`}
        data-proteinj-launch
        data-session-id={sessionId}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={t('trigger.title')}
        onClick={toggle}
      >
        <TemplatesIcon size={15} />
        <span>{t('trigger.label')}</span>
        {count > 0 && <span className="proteinj-trigger-count" title={t('trigger.countTitle')}>{count}</span>}
      </button>
    )
  }

  function BannerSeat(props) {
    return (
      <I18nProvider localeService={ctx.locale}>
        <InjectionBanner controller={controller} sessionId={props.sessionId} />
      </I18nProvider>
    )
  }

  function OverlaySeat() {
    return (
      <I18nProvider localeService={ctx.locale}>
        <App controller={controller} />
      </I18nProvider>
    )
  }

  function SourceBadgeView({ matched }) {
    const { t } = useI18n()
    const s = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
    if (s.data?.settings?.showSourceBadge === false) return null
    const source = matched ?? {}
    const injection = source.origin === 'injection'
    const recurrence = injection && source.recurrence === 'repeat' ? t('badge.repeat') : injection ? t('badge.oneoff') : null
    return (
      <div className="proteinj-badge-wrap" data-proteinj-badge>
        <span className="proteinj-source-badge">
          <b>PROTEINJ</b>
          <span>{injection ? t('badge.injection') : t('badge.template')}</span>
          {source.templateShort ? <span>· {source.templateShort}</span> : null}
          {recurrence ? <span>· {recurrence}</span> : null}
        </span>
      </div>
    )
  }

  const withLocale = (Component) => function Localized(props) {
    return (
      <I18nProvider localeService={ctx.locale}>
        <Component {...props} />
      </I18nProvider>
    )
  }
  const TemplatesButton = withLocale(TemplatesButtonView)
  const SourceBadge = withLocale(SourceBadgeView)

  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'proteinj',
    order: 70,
  }, OverlaySeat))

  ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
    name: 'conversation.input.left',
    id: 'proteinj',
    order: 100,
  }, TemplatesButton))

  ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
    name: 'conversation.input.dock',
    id: 'proteinj',
    order: 15,
  }, BannerSeat))

  ctx.slots.inject('conversation.chat.user.before', () => ctx.slots.register({
    name: 'conversation.chat.user.before',
    select: (owner) => (
      owner.kind === 'user' && owner.source?.kind === 'proteinj'
        ? owner.source
        : owner.kind === 'user' && owner.source?.kind === 'user' && owner.source.proteinj
          ? owner.source.proteinj
        : null
    ),
  }, SourceBadge))
}
