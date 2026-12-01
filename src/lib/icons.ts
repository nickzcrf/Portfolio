import {
  Code, Compass, Database, Github, Instagram, LayoutPanelTop, Link as LinkIcon, Linkedin, Server, Wrench,
  type LucideIcon,
} from 'lucide-react'

export const ICONS = {
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
  link: LinkIcon,
  code: Code,
  layout: LayoutPanelTop,
  server: Server,
  database: Database,
  wrench: Wrench,
  compass: Compass,
} as const satisfies Record<string, LucideIcon>

export type IconKey = keyof typeof ICONS
