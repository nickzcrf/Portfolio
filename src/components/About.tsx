import { useI18n } from '../i18n'
import { Ph } from './Ph'
import { Section } from './Section'

export function About() {
  const { c, label } = useI18n()
  return (
    <Section id="sobre" title={label('sobre')}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)] lg:gap-16">
        <p className="max-w-[20ch] self-start font-display text-[clamp(1.7rem,3.6vw,2.8rem)] font-medium leading-[1.12] tracking-[-0.02em] [font-stretch:85%] [text-wrap:balance] lg:sticky lg:top-12">
          <Ph>{c.about.statement}</Ph>
        </p>
        <dl className="border-t border-line">
          {c.about.items.map(([q, a]) => (
            <div key={q} className="grid gap-x-8 gap-y-1.5 border-b border-line py-6 lg:grid-cols-[11rem_1fr]">
              <dt className="font-display text-[1.15rem] font-semibold leading-tight [font-stretch:90%]">{q}</dt>
              <dd className="max-w-[60ch] text-ink-2"><Ph>{a}</Ph></dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
