import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n'
import type { Project } from '../types'
import { LinkOrOff } from './LinkOrOff'
import { Ph } from './Ph'
import { ProjectFrame } from './ProjectFrame'

/** Detalhes do projeto em <dialog> nativo: foco preso, Esc fecha e o foco volta ao botão de origem. */
export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="d-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}>
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div>
            <p className="mono-label mb-3 flex gap-4"><span><Ph>{project.kind}</Ph></span><span><Ph>{project.year}</Ph></span></p>
            <h3 id="d-title" className="h-proj !text-[clamp(1.8rem,4vw,2.8rem)]"><Ph>{project.name}</Ph></h3>
          </div>
          <button type="button" onClick={close} aria-label={t.closeDetails} className="grid h-10 w-10 flex-none place-items-center rounded text-ink-2 transition hover:bg-surface hover:text-ink active:scale-90">
            <X size={18} aria-hidden />
          </button>
        </div>

        <div className="grid gap-7 px-6 pb-7 pt-5">
          <p className="max-w-[60ch] text-ink-2"><Ph>{project.summary}</Ph></p>
          <ProjectFrame project={project} tabs />
          <div className="grid gap-7 md:grid-cols-2">
            <div>
              <h4 className="mono-label mb-2.5">{t.problem}</h4>
              <p><Ph>{project.problem}</Ph></p>
            </div>
            <div>
              <h4 className="mono-label mb-2.5">{t.features}</h4>
              <ul className="grid gap-2">
                {project.features.map((f) => (
                  <li key={f} className="relative pl-4 before:absolute before:left-0 before:top-[.7em] before:h-px before:w-2 before:bg-accent"><Ph>{f}</Ph></li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h4 className="mono-label mb-2.5">{t.tech}</h4>
            <ul className="flex flex-wrap gap-1.5">{project.stack.map((s) => <li key={s} className="tag"><Ph>{s}</Ph></li>)}</ul>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <LinkOrOff label={t.demoFull} url={project.demo} className="btn btn-primary btn-sm" />
            <LinkOrOff label={t.repo} url={project.repo} />
          </div>
        </div>
      </motion.div>
    </dialog>
  )
}
