import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as enContent from './data/cv'
import * as frContent from './data/fr'
import { ui, type Ui } from './data/ui'

export type Lang = 'en' | 'fr'
export type Content = typeof enContent

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Ui
  cv: Content
}

const LangContext = createContext<LangContextValue | null>(null)
const STORAGE_KEY = 'naceur-site-lang'

function readInitialLang(): Lang {
  // ?lang=fr makes a French link shareable and keeps the choice on the next visit.
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'en' || fromUrl === 'fr') return fromUrl
  } catch {
    /* no URL access; fall through */
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    /* storage can be blocked; fall through to the browser language */
  }
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('fr')) return 'fr'
  return 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'fr'
        ? 'Naceur El Ayeb — Maître-assistant en sciences biologiques, Université de Monastir'
        : 'Naceur El Ayeb — Assistant Professor, Biological Sciences, University of Monastir'
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore blocked storage */
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggle = useCallback(() => setLangState((current) => (current === 'en' ? 'fr' : 'en')), [])

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      toggle,
      t: ui[lang],
      cv: (lang === 'fr' ? frContent : enContent) as unknown as Content,
    }),
    [lang, setLang, toggle],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const context = useContext(LangContext)
  if (!context) throw new Error('useLang must be used inside LangProvider')
  return context
}
