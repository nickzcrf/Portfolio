import { useI18n } from '../i18n'
import { ICONS } from '../lib/icons'
import { Section } from './Section'

export function Stack() {
  const { c, label } = useI18n()
  const groups = c.stack
  return (
    <Section id="stack" title={label('stack')}>
      <div className="flex flex-col">
        {groups.map((g, i) => {
          const Icon = ICONS[g.icon]
          return (
            <div key={g.label} className={`grid gap-x-8 gap-y-3 border-t border-line py-6 lg:grid-cols-[13rem_1fr] lg:items-baseline ${i === groups.length - 1 ? 'border-b' : ''}`}>
              <div className="flex items-center gap-2.5 text-[.95rem] text-ink-2">
                <Icon size={16} aria-hidden />
                <span>{g.label}</span>
              </div>
              <ul className="flex min-w-0 flex-wrap gap-y-1">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline font-display text-[clamp(1.5rem,3vw,2.3rem)] font-medium leading-tight tracking-[-0.015em] [font-stretch:88%] after:mx-3 after:font-light after:text-line after:content-['/'] last:after:hidden"
                  >
                    <span className="cursor-default py-[.1em] transition-[color,font-variation-settings] duration-200 hover:text-accent hover:[font-variation-settings:'wght'_760,'wdth'_98]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="mt-6 text-[.85rem] text-ink-2">{c.stackNote}</p>
    </Section>
  )
}
