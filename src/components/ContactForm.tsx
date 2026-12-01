import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { useI18n } from '../i18n'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

const FIELDS: Field[] = ['name', 'email', 'message']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface Status { text: string; good?: boolean }

/**
 * Com VITE_FORM_ENDPOINT definido, envia por POST JSON (Formspree ou server/index.ts).
 * Sem endpoint, copia a mensagem e abre o app de e-mail do visitante.
 */
export function ContactForm({ email }: { email: string }) {
  const { t } = useI18n()
  const f = t.form
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<Status>({ text: '' })
  const [sending, setSending] = useState(false)
  const openedAt = useRef(Date.now())

  const labels: Record<Field, string> = { name: f.name, email: f.email, message: f.message }
  const rule = (field: Field, v: string): string => {
    if (field === 'name') return v.trim().length < 2 ? f.errName : ''
    if (field === 'email') return !v.trim() ? f.errEmailEmpty : !EMAIL_RE.test(v.trim()) ? f.errEmailBad : ''
    return v.trim().length < 10 ? f.errMessage : ''
  }

  const check = (field: Field, v = values[field]) => {
    const msg = rule(field, v)
    setErrors((e) => ({ ...e, [field]: msg || undefined }))
    return !msg
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const results = FIELDS.map((k) => [k, check(k)] as const)
    const firstBad = results.find(([, ok]) => !ok)
    if (firstBad) {
      setStatus({ text: f.fixFields })
      document.getElementById(`f-${firstBad[0]}`)?.focus()
      return
    }

    // Defesa 1: campo isca preenchido = robô. Finge sucesso e não envia nada (poupa a cota do serviço).
    if (honeypot) {
      setStatus({ text: f.sent, good: true })
      return
    }
    // Defesa 2: ninguém preenche o formulário em menos de 3 segundos depois de abrir a página.
    if (Date.now() - openedAt.current < 3000) {
      setStatus({ text: f.wait })
      return
    }

    // "_gotcha" é o nome de campo isca que o Formspree reconhece (o servidor próprio também aceita).
    const data = { name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), _gotcha: honeypot }

    if (endpoint) {
      setSending(true)
      setStatus({ text: f.sending })
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        if (!r.ok) throw new Error(String(r.status))
        setStatus({ text: f.sent, good: true })
        setValues({ name: '', email: '', message: '' })
      } catch {
        setStatus({ text: f.fail(email) })
      } finally {
        setSending(false)
      }
      return
    }

    const body = `${data.message}\n\n— ${data.name} (${data.email})`
    let copied = false
    try { await navigator.clipboard.writeText(body); copied = true } catch { /* sem permissão */ }
    const a = document.createElement('a')
    a.href = `mailto:${email}?subject=${encodeURIComponent(f.subject(data.name))}&body=${encodeURIComponent(body)}`
    a.click()
    setStatus({ text: `${copied ? f.fallbackCopied : ''}${f.fallbackTry(email)}`, good: true })
  }

  const onChange = (field: Field, v: string) => {
    setValues((prev) => ({ ...prev, [field]: v }))
    if (errors[field]) check(field, v)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid min-w-0 gap-4">
      {FIELDS.map((k) => (
        <div key={k} className="grid gap-1.5">
          <label htmlFor={`f-${k}`} className="text-[.9rem] font-medium">{labels[k]}</label>
          {k === 'message' ? (
            <textarea
              id={`f-${k}`} name={k} required rows={6}
              className="input min-h-36 resize-y"
              value={values[k]} aria-invalid={!!errors[k]} aria-describedby={`e-${k}`}
              onChange={(e) => onChange(k, e.target.value)}
              onBlur={() => check(k)}
            />
          ) : (
            <input
              id={`f-${k}`} name={k} required
              type={k === 'email' ? 'email' : 'text'}
              autoComplete={k === 'email' ? 'email' : 'name'}
              className="input"
              value={values[k]} aria-invalid={!!errors[k]} aria-describedby={`e-${k}`}
              onChange={(e) => onChange(k, e.target.value)}
              onBlur={() => check(k)}
            />
          )}
          <span id={`e-${k}`} className="min-h-[1.2em] text-[.85rem] text-[color:var(--danger)]">{errors[k]}</span>
        </div>
      ))}

      {/* campo isca: pessoas não veem, robôs preenchem */}
      <input
        type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden
        className="absolute -left-[9999px] h-px w-px opacity-0"
        value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
      />

      <div>
        <button type="submit" disabled={sending} className="btn btn-primary group disabled:opacity-60">
          {f.send} <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
      <p role="status" aria-live="polite" className={`min-h-6 text-[.92rem] ${status.good ? 'text-ok' : ''}`}>{status.text}</p>
    </form>
  )
}
