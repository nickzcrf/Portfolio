import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import type { Project } from '../types'
import { LinkOrOff } from './LinkOrOff'
import { Ph } from './Ph'
import { ProjectFrame } from './ProjectFrame'
import { Section } from './Section'

interface Props { onOpen: (p: Project) => void }

const Meta = ({ p }: { p: Project }) => (
  <p className="mono-label mb-3 flex flex-wrap gap-x-4 gap-y-1">
    <span><Ph>{p.kind}</Ph></span>
    <span><Ph>{p.year}</Ph></span>
  </p>
)

const Title = ({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) => (
  <h3 className="h-proj">
    <button type="button" aria-haspopup="dialog" onClick={() => onOpen(p)} className="text-left transition-colors [text-wrap:balance] hover:text-accent">
      <Ph>{p.name}</Ph>
    </button>
  </h3>
)

const Tags = ({ items }: { items: string[] }) => (
  <ul className="mb-6 flex flex-wrap gap-1.5">
    {items.map((s) => <li key={s} className="tag"><Ph>{s}</Ph></li>)}
  </ul>
)

function Actions({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }): ReactNode {
  const { t } = useI18n()
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button type="button" aria-haspopup="dialog" onClick={() => onOpen(p)} className="btn btn-ghost btn-sm">
        {t.details} <ArrowUpRight size={16} aria-hidden />
      </button>
      <LinkOrOff label={t.demo} url={p.demo} />
      <LinkOrOff label={t.repo} url={p.repo} />
    </div>
  )
}

/** Destaque: preview grande com abas à esquerda, texto à direita. */
function Feature({ p, onOpen }: { p: Project; onOpen: Props['onOpen'] }) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
      <ProjectFrame project={p} tabs />
      <div>
        <Meta p={p} />
        <Title p={p} onOpen={onOpen} />
        <p className="my-4 max-w-[48ch] text-ink-2"><Ph>{p.summary}</Ph></p>
        <Tags items={p.stack} />
        <Actions p={p} onOpen={onOpen} />
      </div>
    </article>
  )
}

/** Editorial: o problema vira a frase principal; preview ao lado, sobre fundo próprio. */
function Split({ p, onOpen }: { p: Project; onOpen: Props['onOpen'] }) {
  return (
    <article className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <Meta p={p} />
        <Title p={p} onOpen={onOpen} />
        <p className="mb-7 mt-4 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.01em] [font-stretch:88%] [text-wrap:balance]">
          <Ph>{p.problem}</Ph>
        </p>
        <p className="mb-5 max-w-[48ch] text-ink-2"><Ph>{p.summary}</Ph></p>
        <Tags items={p.stack} />
        <Actions p={p} onOpen={onOpen} />
      </div>
      <div className="grid min-w-0 place-items-center rounded border border-line bg-surface p-5 lg:order-2">
        <ProjectFrame project={p} bare className="w-full max-w-[520px]" />
      </div>
    </article>
  )
}

/** Linha horizontal: preview aparece e inclina levemente no hover (desktop). */
function Row({ p, onOpen }: { p: Project; onOpen: Props['onOpen'] }) {
  return (
    <article className="group grid items-center gap-5 border-y border-line py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_15rem] lg:gap-10">
      <div>
        <Meta p={p} />
        <Title p={p} onOpen={onOpen} />
      </div>
      <div>
        <p className="mb-4 max-w-[48ch] text-ink-2"><Ph>{p.summary}</Ph></p>
        <Tags items={p.stack} />
        <Actions p={p} onOpen={onOpen} />
      </div>
      <div aria-hidden className="hidden transition duration-300 [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5 group-hover:-rotate-[1.2deg] lg:block">
        <ProjectFrame project={p} caption={false} />
      </div>
    </article>
  )
}

export function Projects({ onOpen }: Props) {
  const { c, label } = useI18n()
  const projects = c.projects
  return (
    <Section id="projetos" title={label('projetos')} count={projects.length}>
      <div className="flex flex-col gap-[clamp(4rem,8vw,7rem)]">
        {projects.map((p) =>
          p.layout === 'feature' ? <Feature key={p.id} p={p} onOpen={onOpen} />
          : p.layout === 'split' ? <Split key={p.id} p={p} onOpen={onOpen} />
          : <Row key={p.id} p={p} onOpen={onOpen} />,
        )}
      </div>
    </Section>
  )
}
