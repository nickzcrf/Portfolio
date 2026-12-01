import { useI18n } from '../i18n'
import { Ph } from './Ph'
import { Section } from './Section'

export function Notes() {
  const { c, label } = useI18n()
  const notes = c.notes
  return (
    <Section id="notas" title={label('notas')} count={notes.length}>
      <div className="flex flex-col">
        {notes.map((n, i) => (
          <article key={i} className={`grid gap-x-8 gap-y-1.5 border-t border-line py-5 lg:grid-cols-[11rem_1fr] ${i === notes.length - 1 ? 'border-b' : ''}`}>
            <time className="mono-label"><Ph>{n.date}</Ph></time>
            <div>
              <h3 className="font-display text-[1.3rem] font-semibold leading-tight [font-stretch:90%]">
                {n.url ? (
                  <a href={n.url} target="_blank" rel="noopener noreferrer" className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat no-underline transition-[background-size] duration-300 hover:bg-[length:100%_1px]">
                    <Ph>{n.title}</Ph>
                  </a>
                ) : <Ph>{n.title}</Ph>}
              </h3>
              <p className="mt-1 max-w-[56ch] text-ink-2"><Ph>{n.text}</Ph></p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
