import { motion } from 'framer-motion'
import { useState, type PointerEvent } from 'react'
import type { Project } from '../types'
import { Mockup, mockViewCount } from './Mockup'

const TAB_NAMES = ['Visão geral', 'Fluxo', 'Dados']

interface Props {
  project: Project
  tabs?: boolean
  bare?: boolean
  caption?: boolean
  className?: string
}

/** Janela de preview: capturas reais (images) ou ilustração de exemplo, com holofote que segue o cursor. */
export function ProjectFrame({ project, tabs = false, bare = false, caption = true, className = '' }: Props) {
  const [view, setView] = useState(0)
  const real = project.images.length > 0
  const count = real ? project.images.length : mockViewCount(project.mock)
  const names = real ? project.images.map((_, i) => `Imagem ${i + 1}`) : TAB_NAMES

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <div className={`frame ${bare ? '!border-0 !bg-transparent' : ''} ${className}`} onPointerMove={onMove}>
      {tabs && count > 1 && (
        <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
          {[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 rounded-full bg-line" />)}
          <div role="tablist" aria-label={`Telas de ${project.name}`} className="ml-3 flex flex-wrap gap-1">
            {names.slice(0, count).map((n, i) => (
              <button
                key={n}
                type="button"
                role="tab"
                aria-selected={view === i}
                onClick={() => setView(i)}
                className="rounded-sm px-2 py-1 text-[.78rem] text-ink-2 transition-colors hover:text-ink aria-selected:bg-ink aria-selected:text-bg"
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="stage">
        <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="absolute inset-0">
          {real ? (
            <img src={project.images[view]} alt={`Captura ${view + 1} de ${project.name}`} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <Mockup kind={project.mock} view={view} />
          )}
        </motion.div>
      </div>
      {caption && !real && (
        <p className="border-t border-line px-3 py-2 font-mono text-[.74rem] text-ink-2">
          Ilustração de exemplo. Adicione capturas reais em <b>images</b>.
        </p>
      )}
    </div>
  )
}
