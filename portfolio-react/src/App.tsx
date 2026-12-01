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
import { content as c } from './content'
import { useActiveSection } from './hooks/useActiveSection'
import { useDebugMode } from './hooks/useDebugMode'
import { useTheme } from './hooks/useTheme'
import type { Project } from './types'

function Site() {
  const toast = useToast()
  const { toggle: toggleTheme } = useTheme()
  const active = useActiveSection(c.sections.map((s) => s.id))
  const debug = useDebugMode()
  const [open, setOpen] = useState<Project | null>(null)

  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    toast(debug.on ? 'Modo debug ligado. Digite debug de novo para sair.' : 'Modo debug desligado.')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debug.on])

  return (
    <div className="mx-auto max-w-[1360px] xl:grid xl:grid-cols-[10.5rem_minmax(0,1fr)] xl:gap-[clamp(2rem,4vw,4.5rem)]">
      <Rail
        name={c.name}
        timezone={c.timezone}
        sections={c.sections}
        active={active}
        onToggleTheme={toggleTheme}
        onEasterEgg={debug.toggle}
      />
      <main id="main" className="min-w-0">
        <Hero c={c} />
        <About c={c} />
        <Projects projects={c.projects} onOpen={setOpen} />
        <Stack groups={c.stack} note={c.stackNote} />
        <Notes notes={c.notes} />
        <Contact c={c} />
        <footer className="flex flex-wrap justify-between gap-4 border-t border-line pb-12 pt-8 text-[.85rem] text-ink-2">
          <span>© {new Date().getFullYear()} {c.name}</span>
          <span>React, TypeScript e Tailwind.</span>
        </footer>
      </main>

      {open && <ProjectDialog key={open.id} project={open} onClose={() => setOpen(null)} />}
      {debug.on && <HudDebug active={active} />}
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Site />
    </ToastProvider>
  )
}
