import type { IconKey } from './lib/icons'

export type Lang = 'pt' | 'en' | 'es'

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

/** Textos fixos da interface (botões, rótulos, mensagens), um conjunto por idioma. */
export interface Ui {
  docTitle: string
  nav: string; backToTop: string; toggleTheme: string; language: string
  viewProjects: string; contactBtn: string
  fichaTitle: string; fichaAria: string; localTime: string; pageOpened: string
  details: string; demo: string; repo: string; demoFull: string; linkUndefined: string; addUrlHint: string
  problem: string; features: string; tech: string; closeDetails: string
  captionPre: string; captionPost: string
  tabs: [string, string, string]
  imageN: (n: number) => string
  screensOf: (name: string) => string
  captureAlt: (n: number, name: string) => string
  mockAria: string
  copyEmail: string; copied: string; selectAndCopy: string; emailCopiedToast: string; copyFailToast: string
  form: {
    name: string; email: string; message: string
    errName: string; errEmailEmpty: string; errEmailBad: string; errMessage: string
    send: string; sending: string; sent: string; fixFields: string; wait: string
    fail: (email: string) => string
    fallbackCopied: string
    fallbackTry: (email: string) => string
    subject: (name: string) => string
  }
  footerTech: string
  debugOn: string; debugOff: string; hudSection: string; hudScroll: string
  bp: { mobile: string; tablet: string; desktop: string }
}
