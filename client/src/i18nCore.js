import { en } from './messages.en.js'
import { ru } from './messages.ru.js'

/** DSH locale namespace owned by PROTEINJ. */
export const LOCALE_NS = 'proteinj'

export const PROTEINJ_DICTIONARIES = { en, ru }

export function pluralCategory(locale, number) {
  const tag = String(locale ?? 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en'
  try {
    return new Intl.PluralRules(tag).select(number)
  } catch {
    return number === 1 ? 'one' : 'other'
  }
}

export function translateDirect(locale, key, params) {
  const dict = PROTEINJ_DICTIONARIES[String(locale ?? 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en']
  let text = dict[key] ?? en[key] ?? key
  if (params) {
    text = text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
  }
  return text
}

export function translatePluralDirect(locale, key, number, params = {}) {
  const category = pluralCategory(locale, number)
  let text = translateDirect(locale, `${key}.${category}`, { n: number, ...params })
  if (text === `${key}.${category}`) text = translateDirect(locale, `${key}.other`, { n: number, ...params })
  return text
}

/** Direct translator for controllers/tests where no React context is available. */
export function createTranslator(locale) {
  return {
    t: (key, params) => translateDirect(locale, key, params),
    tp: (key, number, params) => translatePluralDirect(locale, key, number, params),
  }
}

/**
 * API bound to the live DSH locale service. t() reads the active locale at call
 * time; the provider subscribes to getSnapshot for React re-rendering.
 */
export function localeApiFor(localeService) {
  const t = localeService.bind(LOCALE_NS)
  const tp = (key, number, params = {}) => {
    const category = pluralCategory(localeService.getSnapshot().active, number)
    let text = t(`${key}.${category}`, { n: number, ...params })
    if (text === `${key}.${category}`) text = t(`${key}.other`, { n: number, ...params })
    return text
  }
  return { t, tp, getLocale: () => localeService.getSnapshot().active }
}

/**
 * Server ApiError payloads carry stable codes and Russian text. Russian users
 * keep the precise server text; other locales get a localized message by code
 * when one exists (or the server text as a last-resort fallback).
 */
export function describeApiError(error, locale, t) {
  const message = error instanceof Error ? error.message : String(error)
  if (String(locale ?? 'en').toLowerCase().startsWith('ru')) return message
  const code = error && typeof error === 'object' ? error.code : undefined
  if (typeof code === 'string') {
    const key = `error.${code}`
    const text = t(key)
    if (text !== key) return text
  }
  return message
}
