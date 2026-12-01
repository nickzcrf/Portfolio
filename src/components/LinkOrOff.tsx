import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n'

interface Props { label: string; url: string; className?: string }

/** Link externo real, ou um aviso claro quando a URL ainda não foi definida. */
export function LinkOrOff({ label, url, className = 'btn btn-ghost btn-sm' }: Props) {
  const { t } = useI18n()
  if (!url) {
    return <span className="off" title={t.addUrlHint}>{label}: {t.linkUndefined}</span>
  }
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {label} <ArrowUpRight size={16} aria-hidden />
    </a>
  )
}
