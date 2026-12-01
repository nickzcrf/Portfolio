import { Check, Copy } from 'lucide-react'
import { useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { useToast } from './Toast'

export function CopyEmail({ email }: { email: string }) {
  const { t } = useI18n()
  const toast = useToast()
  const textRef = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState<'idle' | 'done' | 'manual'>('idle')

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(email)
      ok = true
    } catch {
      // Fallback: seleciona o texto para o usuário copiar
      if (textRef.current) {
        const range = document.createRange()
        range.selectNodeContents(textRef.current)
        const sel = getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
        try { ok = document.execCommand('copy') } catch { /* sem suporte */ }
      }
    }
    if (ok) {
      setState('done')
      toast(t.emailCopiedToast)
      setTimeout(() => setState('idle'), 2200)
    } else {
      setState('manual')
      toast(t.copyFailToast)
    }
  }

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <span ref={textRef} className="break-all font-display text-[clamp(1.05rem,2.4vw,1.6rem)] font-medium leading-tight [font-stretch:90%]">{email}</span>
      <button
        type="button"
        onClick={copy}
        className={`btn btn-sm ${state === 'done' ? 'border-ok bg-ok text-bg' : 'btn-ghost'}`}
      >
        {state === 'done' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        <span>{state === 'done' ? t.copied : state === 'manual' ? t.selectAndCopy : t.copyEmail}</span>
      </button>
    </div>
  )
}
