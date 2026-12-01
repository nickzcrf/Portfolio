import type { ReactNode } from 'react'

interface Props { id: string; title?: string; count?: number; children: ReactNode }

export function Section({ id, title, count, children }: Props) {
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="border-t border-line py-[clamp(4rem,9vw,8rem)]">
      {title && (
        <div className="mb-[clamp(2rem,5vw,4rem)] flex flex-wrap items-baseline gap-4">
          <h2 id={`h-${id}`} className="h-sec">{title}</h2>
          {count !== undefined && <span className="mono-label">({count})</span>}
        </div>
      )}
      {children}
    </section>
  )
}
