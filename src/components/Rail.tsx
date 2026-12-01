import { motion, useScroll, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { useClock } from '../hooks/useClock'
import { useI18n } from '../i18n'
import { LangSwitch } from './LangSwitch'
import { ThemeButton } from './ThemeButton'

interface Props {
  active: string
  onToggleTheme: () => void
  onEasterEgg: () => void
}

/** Trilho lateral no desktop; barra fixa no topo em telas menores. */
export function Rail({ active, onToggleTheme, onEasterEgg }: Props) {
  const { c, t } = useI18n()
  const time = useClock(c.timezone)
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotion()
  const clicks = useRef({ n: 0, t: 0 })

  const initials =
    c.name.replace(/[[\]]/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '•'

  const onBrand = () => {
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    window.clearTimeout(clicks.current.t)
    clicks.current.n += 1
    clicks.current.t = window.setTimeout(() => (clicks.current.n = 0), 1200)
    if (clicks.current.n >= 5) { clicks.current.n = 0; onEasterEgg() }
  }

  return (
    <header
      className="sticky z-20 -mx-[max(16px,env(safe-area-inset-left,0px))] flex items-center gap-2 border-b border-line bg-bg px-[max(16px,env(safe-area-inset-left,0px))] py-2.5 xl:mx-0 xl:h-dvh xl:self-start xl:flex-col xl:items-start xl:justify-between xl:gap-8 xl:border-0 xl:bg-transparent xl:px-0 xl:py-8"
      style={{ top: 'env(safe-area-inset-top, 0px)' }}
    >
      <button
        type="button"
        onClick={onBrand}
        aria-label={t.backToTop}
        title={t.backToTop}
        className="grid h-10 w-10 flex-none place-items-center rounded border border-ink font-display text-[.95rem] font-bold leading-none tracking-[.02em] transition hover:bg-ink hover:text-bg active:scale-90 [font-stretch:85%]"
      >
        {initials}
      </button>

      <nav aria-label={t.nav} className="relative min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] xl:flex-none xl:overflow-visible xl:border-l xl:border-line">
        <ul className="flex w-max gap-1 xl:w-auto xl:flex-col xl:gap-0">
          {c.sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id}
                className="block whitespace-nowrap rounded px-3 py-2 text-[.9rem] text-ink-2 transition-colors hover:bg-surface hover:text-ink aria-[current=true]:text-ink aria-[current=true]:shadow-[inset_0_-2px_0_var(--accent)] xl:rounded-none xl:py-2 xl:pl-4 xl:pr-0 xl:hover:bg-transparent xl:aria-[current=true]:font-semibold xl:aria-[current=true]:shadow-none"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        {/* progresso de rolagem (apenas desktop) */}
        <motion.span
          aria-hidden
          className="absolute -left-px top-0 hidden h-full w-0.5 origin-top bg-accent xl:block"
          style={{ scaleY: scrollYProgress }}
        />
      </nav>

      <LangSwitch className="xl:hidden" />
      <ThemeButton onToggle={onToggleTheme} className="xl:hidden" />
      <div className="hidden flex-col gap-2 text-ink-2 xl:flex">
        <LangSwitch />
        <ThemeButton onToggle={onToggleTheme} className="-ml-2.5" />
        <span className="font-mono text-[.78rem]">{time}</span>
      </div>
    </header>
  )
}
