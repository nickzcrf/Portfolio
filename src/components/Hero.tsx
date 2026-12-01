import { ArrowDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useClock } from '../hooks/useClock'
import { useI18n } from '../i18n'
import { NameType } from './NameType'
import { Ph } from './Ph'

export function Hero() {
  const { c, t, label } = useI18n()
  const time = useClock(c.timezone)
  const [loaded, setLoaded] = useState('')
  useEffect(() => { setLoaded(new Date().toLocaleTimeString('pt-BR', { timeZone: c.timezone })) }, [c.timezone])

  const rows: [string, string, boolean][] = [
    ...c.ficha.map(([k, v]) => [k, v, true] as [string, string, boolean]),
    [t.localTime, time, false],
    [t.pageOpened, loaded, false],
  ]

  return (
    <section id="inicio" aria-label={label('inicio')} className="flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)] pb-[clamp(3rem,7vw,6rem)] pt-[clamp(2.5rem,7vw,6rem)]">
      <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-line py-1.5 pl-2.5 pr-3 text-[.88rem]">
        <i className={`h-2.5 w-2.5 rounded-full ${c.available ? 'bg-ok shadow-[0_0_0_0_var(--ok)] motion-safe:animate-ping-soft' : 'bg-ink-2'}`} />
        <span>{c.available ? c.availableText : c.busyText}</span>
      </p>

      <NameType name={c.name} />

      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.8fr)]">
        <div>
          <p className="max-w-[22ch] font-display text-[clamp(1.5rem,3.2vw,2.3rem)] font-medium leading-[1.15] tracking-[-0.015em] [font-stretch:90%] [text-wrap:balance]">
            {c.tagline}
          </p>
          <p className="mt-4 max-w-[52ch] text-[1.05rem] text-ink-2"><Ph>{c.lead}</Ph></p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a className="btn btn-primary group" href="#projetos">
              {t.viewProjects} <ArrowDown size={18} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a className="btn btn-ghost" href="#contato">{t.contactBtn}</a>
          </div>
        </div>

        <aside aria-label={t.fichaAria} className="self-stretch rounded border border-line bg-surface font-mono text-[.78rem]">
          <h2 className="border-b border-line px-4 py-2.5 font-normal text-ink-2">{t.fichaTitle}</h2>
          <dl className="grid grid-cols-[auto_1fr]">
            {rows.map(([k, v, ph], i) => {
              const last = i === rows.length - 1
              const b = last ? '' : 'border-b border-line'
              return (
                <div key={k} className="contents">
                  <dt className={`px-4 py-2.5 text-ink-2 ${b}`}>{k}</dt>
                  <dd className={`min-w-0 break-words px-4 py-2.5 text-right ${b}`}>{ph ? <Ph>{v}</Ph> : v}</dd>
                </div>
              )
            })}
          </dl>
        </aside>
      </div>
    </section>
  )
}
