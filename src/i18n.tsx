import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { contents } from './content'
import type { Lang, SiteContent, Ui } from './types'
import { ui } from './ui'

const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' }

/** Idioma salvo > idioma do navegador (es, en) > português. */
function detect(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en' || saved === 'es') return saved
  } catch { /* armazenamento indisponível */ }
  const n = navigator.language.toLowerCase()
  if (n.startsWith('es')) return 'es'
  if (n.startsWith('en')) return 'en'
  return 'pt'
}

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: Ui
  c: SiteContent
  /** Rótulo traduzido de uma seção pelo id (ex.: "projetos"). */
  label: (id: string) => string
}

const I18nContext = createContext<I18n | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('lang', l) } catch { /* ignora */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
    document.title = ui[lang].docTitle
  }, [lang])

  const value = useMemo<I18n>(() => {
    const c = contents[lang]
    return { lang, setLang, t: ui[lang], c, label: (id) => c.sections.find((s) => s.id === id)?.label ?? id }
  }, [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18n {
  const v = useContext(I18nContext)
  if (!v) throw new Error('useI18n precisa estar dentro de <I18nProvider>')
  return v
}
