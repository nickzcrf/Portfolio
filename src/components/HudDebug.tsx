import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

/** Painel do modo debug: largura, breakpoint, seção atual e progresso de rolagem. */
export function HudDebug({ active }: { active: string }) {
  const { t } = useI18n()
  const [, force] = useState(0)
  useEffect(() => {
    const up = () => force((n) => n + 1)
    addEventListener('scroll', up, { passive: true })
    addEventListener('resize', up)
    return () => { removeEventListener('scroll', up); removeEventListener('resize', up) }
  }, [])

  const w = innerWidth
  const bp = w >= 1100 ? t.bp.desktop : w >= 760 ? t.bp.tablet : t.bp.mobile
  const h = document.documentElement
  const pct = Math.round((100 * h.scrollTop) / Math.max(1, h.scrollHeight - h.clientHeight))

  return (
    <div
      aria-hidden
      className="fixed z-[70] whitespace-pre rounded bg-ink px-3 py-2 font-mono text-xs font-medium leading-normal text-bg"
      style={{ left: 'max(.75rem, env(safe-area-inset-left, 0px))', bottom: 'calc(.75rem + env(safe-area-inset-bottom, 0px))' }}
    >{`${w}×${innerHeight}  ${bp}\n${t.hudSection}  ${active}\n${t.hudScroll} ${pct}%`}</div>
  )
}
