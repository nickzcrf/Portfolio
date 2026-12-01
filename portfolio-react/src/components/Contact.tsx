import { ArrowUpRight } from 'lucide-react'
import { ICONS } from '../lib/icons'
import type { SiteContent } from '../types'
import { ContactForm } from './ContactForm'
import { CopyEmail } from './CopyEmail'

export function Contact({ c }: { c: SiteContent }) {
  return (
    <section id="contato" aria-labelledby="h-contato" className="border-t border-line py-[clamp(4rem,9vw,8rem)]">
      <h2 id="h-contato" className="max-w-[14ch] font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[.95] tracking-[-0.03em] [font-stretch:80%] [text-wrap:balance]">
        {c.contact.headline}
      </h2>
      <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <CopyEmail email={c.email} />
          <div className="grid gap-1.5">
            {c.contact.links.map((l) => {
              const Icon = ICONS[l.icon]
              const inner = (
                <span className="flex items-center gap-2.5"><Icon size={16} aria-hidden />{l.label}</span>
              )
              return l.url ? (
                <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-b border-line py-3 no-underline transition-colors hover:text-accent">
                  {inner}<ArrowUpRight size={16} aria-hidden />
                </a>
              ) : (
                <span key={l.label} title="Adicione a URL em src/content.ts" className="flex cursor-not-allowed items-center justify-between border-b border-dashed border-line py-3 text-ink-2">
                  {inner}<small>link não definido</small>
                </span>
              )
            })}
          </div>
        </div>
        <ContactForm email={c.email} />
      </div>
    </section>
  )
}
