import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Locale, TranslationDict } from './types'

import enCommon from '../locales/en/common/actions.json'
import enToolbar from '../locales/en/features/toolbar/toolbar.json'
import enCanvas from '../locales/en/features/canvas/canvas.json'
import enPalette from '../locales/en/features/node-palette/palette.json'
import enProperties from '../locales/en/features/properties/properties.json'
import enResults from '../locales/en/features/results/results.json'
import enStatusBar from '../locales/en/features/status-bar/status-bar.json'
import enWorkspace from '../locales/en/features/workspace/workspace.json'
import enViewSwitcher from '../locales/en/features/view-switcher/view-switcher.json'
import enViewerDetail from '../locales/en/features/viewer-detail/viewer-detail.json'
import enViewers from '../locales/en/features/viewers/viewers.json'
import enRunList from '../locales/en/features/run-list/run-list.json'
import enRunHistory from '../locales/en/features/run-history/run-history.json'

import csCommon from '../locales/cs/common/actions.json'
import csToolbar from '../locales/cs/features/toolbar/toolbar.json'
import csCanvas from '../locales/cs/features/canvas/canvas.json'
import csPalette from '../locales/cs/features/node-palette/palette.json'
import csProperties from '../locales/cs/features/properties/properties.json'
import csResults from '../locales/cs/features/results/results.json'
import csStatusBar from '../locales/cs/features/status-bar/status-bar.json'
import csWorkspace from '../locales/cs/features/workspace/workspace.json'
import csViewSwitcher from '../locales/cs/features/view-switcher/view-switcher.json'
import csViewerDetail from '../locales/cs/features/viewer-detail/viewer-detail.json'
import csViewers from '../locales/cs/features/viewers/viewers.json'
import csRunList from '../locales/cs/features/run-list/run-list.json'
import csRunHistory from '../locales/cs/features/run-history/run-history.json'

const translations: Record<Locale, TranslationDict> = {
  en: { ...enCommon, ...enToolbar, ...enCanvas, ...enPalette, ...enProperties, ...enResults, ...enStatusBar, ...enWorkspace, ...enViewSwitcher, ...enViewerDetail, ...enViewers, ...enRunList, ...enRunHistory },
  cs: { ...csCommon, ...csToolbar, ...csCanvas, ...csPalette, ...csProperties, ...csResults, ...csStatusBar, ...csWorkspace, ...csViewSwitcher, ...csViewerDetail, ...csViewers, ...csRunList, ...csRunHistory },
}

interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

function getStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem('spectra-locale')
    if (stored === 'cs') return 'cs'
  } catch {}
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getStoredLocale)

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    try { localStorage.setItem('spectra-locale', l) } catch {}
  }, [])

  const t = useCallback(
    (key: string): string => translations[locale][key] ?? key,
    [locale]
  )

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useT() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useT must be used within I18nProvider')
  return ctx
}
