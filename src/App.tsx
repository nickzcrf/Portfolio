import { useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { HudDebug } from './components/HudDebug'
import { Notes } from './components/Notes'
import { ProjectDialog } from './components/ProjectDialog'
import { Projects } from './components/Projects'
import { Rail } from './components/Rail'
import { Stack } from './components/Stack'
import { ToastProvider, useToast } from './components/Toast'
import { sectionIds } from './content'
import { useActiveSection } from './hooks/useActiveSection'
import { useDebugMode } from './hooks/useDebugMode'
import { useTheme } from './hooks/useTheme'
import { I18nProvider, useI18n } from './i18n'
import type { Project } from './types'

function Site() {
  const { c, t } = useI18n()
  const toast = useToast()
  const { toggle: toggleTheme } = useTheme()
  const active = useActiveSection(sectionIds)
  const debug = useDebugMode()
  const [openId, setOpenId] = useState<string | null>(null)
  // O projeto aberto é buscado no idioma atual, então o modal também traduz ao trocar a bandeira.
  const open: Project | undefined = c.projects.find((p) => p.id === openId)

  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    toast(debug.on ? t.debugOn : t.debugOff)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debug.on])

  return (
    <div className="mx-auto max-w-[1360px] xl:grid xl:grid-cols-[10.5rem_minmax(0,1fr)] xl:gap-[clamp(2rem,4vw,4.5rem)]">
      <Rail active={active} onToggleTheme={toggleTheme} onEasterEgg={debug.toggle} />
      <main id="main" className="min-w-0">
        <Hero />
        <About />
        <Projects onOpen={(p) => setOpenId(p.id)} />
        <Stack />
        <Notes />
        <Contact />
        <footer className="flex flex-wrap justify-between gap-4 border-t border-line pb-12 pt-8 text-[.85rem] text-ink-2">
          <span>© {new Date().getFullYear()} {c.name}</span>
          <span>{t.footerTech}</span>
        </footer>
      </main>

      {open && <ProjectDialog key={open.id} project={open} onClose={() => setOpenId(null)} />}
      {debug.on && <HudDebug active={active} />}
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <ToastProvider>
        <Site />
      </ToastProvider>
    </I18nProvider>
  )
}
