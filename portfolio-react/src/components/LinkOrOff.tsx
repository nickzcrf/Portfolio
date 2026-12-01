import { ArrowUpRight } from 'lucide-react'

interface Props { label: string; url: string; className?: string }

/** Link externo real, ou um aviso claro quando a URL ainda não foi definida. */
export function LinkOrOff({ label, url, className = 'btn btn-ghost btn-sm' }: Props) {
  if (!url) {
    return <span className="off" title="Adicione a URL em src/content.ts">{label}: link não definido</span>
  }
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {label} <ArrowUpRight size={16} aria-hidden />
    </a>
  )
}
