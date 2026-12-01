import type { Lang } from '../types'
import { useI18n } from '../i18n'

const NAMES: Record<Lang, string> = { pt: 'Português', en: 'English', es: 'Español' }
const ORDER: Lang[] = ['pt', 'en', 'es']

/** Bandeiras simplificadas em SVG, recortadas em círculo. */
function Flag({ lang }: { lang: Lang }) {
  const common = { className: 'h-full w-full', preserveAspectRatio: 'xMidYMid slice' as const, 'aria-hidden': true }
  if (lang === 'pt') {
    return (
      <svg viewBox="0 0 22 15" {...common}>
        <rect width="22" height="15" fill="#009C3B" />
        <path d="M11 1.6 20.2 7.5 11 13.4 1.8 7.5Z" fill="#FFDF00" />
        <circle cx="11" cy="7.5" r="3.4" fill="#002776" />
        <path d="M7.7 6.9c2.2-.6 4.9-.3 6.8 1" stroke="#fff" strokeWidth=".6" fill="none" />
      </svg>
    )
  }
  if (lang === 'en') {
    return (
      <svg viewBox="0 0 60 30" {...common}>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#C8102E" strokeWidth="2" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 6 4" {...common}>
      <rect width="6" height="4" fill="#AA151B" />
      <rect y="1" width="6" height="2" fill="#F1BF00" />
    </svg>
  )
}

export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t.language} className={`flex items-center gap-1.5 ${className}`}>
      {ORDER.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={NAMES[l]}
          title={NAMES[l]}
          className={`grid h-8 w-8 flex-none place-items-center rounded-full transition active:scale-90 ${
            lang === l ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg' : 'opacity-60 hover:opacity-100'
          }`}
        >
          <span className="block h-5 w-5 overflow-hidden rounded-full">
            <Flag lang={l} />
          </span>
        </button>
      ))}
    </div>
  )
}
