import type { IconKey } from './lib/icons'

export type ProjectLayout = 'feature' | 'split' | 'row'
export type MockKind = 'dashboard' | 'mobile' | 'terminal'

export interface Project {
  id: string
  layout: ProjectLayout
  mock: MockKind
  name: string
  kind: string
  year: string
  summary: string
  problem: string
  features: string[]
  stack: string[]
  /** URL vazia = o site mostra "link não definido" */
  demo: string
  repo: string
  /** Capturas reais (ex.: "/img/projeto1-a.png" em public/img). Vazio = ilustração de exemplo */
  images: string[]
}

export interface StackGroup { label: string; icon: IconKey; items: string[] }
export interface Note { date: string; title: string; text: string; url: string }
export interface SocialLink { label: string; icon: IconKey; url: string }
export interface SectionDef { id: string; label: string }

export interface SiteContent {
  name: string
  timezone: string
  available: boolean
  availableText: string
  busyText: string
  tagline: string
  lead: string
  ficha: [string, string][]
  email: string
  about: { statement: string; items: [string, string][] }
  projects: Project[]
  stack: StackGroup[]
  stackNote: string
  notes: Note[]
  contact: { headline: string; links: SocialLink[] }
  sections: SectionDef[]
}
