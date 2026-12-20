import React, { createContext, useContext, useMemo, useSyncExternalStore } from 'react'
import { createTranslator, localeApiFor } from './i18nCore.js'

export { LOCALE_NS, PROTEINJ_DICTIONARIES, createTranslator, localeApiFor } from './i18nCore.js'

const FALLBACK_CONTEXT = createTranslator('en')

const I18nContext = createContext({ ...FALLBACK_CONTEXT, locale: 'en' })

export function I18nProvider({ localeService, children }) {
  const subscribe = useMemo(() => (listener) => localeService.subscribe(listener), [localeService])
  const getSnapshot = useMemo(() => () => localeService.getSnapshot(), [localeService])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const api = useMemo(() => localeApiFor(localeService), [localeService])
  // Include revision so a dictionary registered after mount refreshes the
  // consumers even while the active language stays the same.
  const value = useMemo(() => ({ ...api, locale: snapshot.active }), [api, snapshot.active, snapshot.revision])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}

export function useT() {
  return useI18n().t
}

export function useTp() {
  return useI18n().tp
}
