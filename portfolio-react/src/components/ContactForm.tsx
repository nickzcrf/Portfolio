import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

const RULES: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length < 2 ? 'Informe seu nome.' : ''),
  email: (v) =>
    !v.trim() ? 'Informe seu e-mail.'
    : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Esse e-mail parece incompleto. Exemplo: nome@dominio.com'
    : '',
  message: (v) => (v.trim().length < 10 ? 'Escreva pelo menos 10 caracteres.' : ''),
}
const LABELS: Record<Field, string> = { name: 'Nome', email: 'Seu e-mail', message: 'Mensagem' }
const FIELDS: Field[] = ['name', 'email', 'message']

interface Status { text: string; good?: boolean }

/**
 * Com VITE_FORM_ENDPOINT definido, envia por POST JSON (veja server/index.ts).
 * Sem endpoint, copia a mensagem e abre o app de e-mail do visitante.
 */
export function ContactForm({ email }: { email: string }) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<Status>({ text: '' })
  const [sending, setSending] = useState(false)
  const openedAt = useRef(Date.now())

  const check = (f: Field, v = values[f]) => {
    const msg = RULES[f](v)
    setErrors((e) => ({ ...e, [f]: msg || undefined }))
    return !msg
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const results = FIELDS.map((f) => [f, check(f)] as const)
    const firstBad = results.find(([, ok]) => !ok)
    if (firstBad) {
      setStatus({ text: 'Corrija os campos destacados.' })
      document.getElementById(`f-${firstBad[0]}`)?.focus()
      return
    }

    // Defesa 1: campo isca preenchido = robô. Finge sucesso e não envia nada (poupa a cota do serviço).
    if (honeypot) {
      setStatus({ text: 'Mensagem enviada. Respondo no e-mail que você informou.', good: true })
      return
    }
    // Defesa 2: ninguém preenche o formulário em menos de 3 segundos depois de abrir a página.
    if (Date.now() - openedAt.current < 3000) {
      setStatus({ text: 'Aguarde alguns segundos e clique em enviar de novo.' })
      return
    }

    // "_gotcha" é o nome de campo isca que o Formspree reconhece (o servidor próprio também aceita).
    const data = { name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), _gotcha: honeypot }

    if (endpoint) {
      setSending(true)
      setStatus({ text: 'Enviando…' })
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        if (!r.ok) throw new Error(String(r.status))
        setStatus({ text: 'Mensagem enviada. Respondo no e-mail que você informou.', good: true })
        setValues({ name: '', email: '', message: '' })
      } catch {
        setStatus({ text: `Não foi possível enviar agora. Escreva direto para ${email}.` })
      } finally {
        setSending(false)
      }
      return
    }

    const body = `${data.message}\n\n— ${data.name} (${data.email})`
    let copied = false
    try { await navigator.clipboard.writeText(body); copied = true } catch { /* sem permissão */ }
    const a = document.createElement('a')
    a.href = `mailto:${email}?subject=${encodeURIComponent(`Contato pelo portfólio: ${data.name}`)}&body=${encodeURIComponent(body)}`
    a.click()
    setStatus({ text: `${copied ? 'Mensagem copiada. ' : ''}Tentei abrir seu app de e-mail. Se nada abriu, cole o texto em uma mensagem para ${email}.`, good: true })
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid min-w-0 gap-4">
      {FIELDS.map((f) => (
        <div key={f} className="grid gap-1.5">
          <label htmlFor={`f-${f}`} className="text-[.9rem] font-medium">{LABELS[f]}</label>
          {f === 'message' ? (
            <textarea
              id={`f-${f}`} name={f} required rows={6}
              className="input min-h-36 resize-y"
              value={values[f]} aria-invalid={!!errors[f]} aria-describedby={`e-${f}`}
              onChange={(e) => { setValues({ ...values, [f]: e.target.value }); if (errors[f]) check(f, e.target.value) }}
              onBlur={() => check(f)}
            />
          ) : (
            <input
              id={`f-${f}`} name={f} required
              type={f === 'email' ? 'email' : 'text'}
              autoComplete={f === 'email' ? 'email' : 'name'}
              className="input"
              value={values[f]} aria-invalid={!!errors[f]} aria-describedby={`e-${f}`}
              onChange={(e) => { setValues({ ...values, [f]: e.target.value }); if (errors[f]) check(f, e.target.value) }}
              onBlur={() => check(f)}
            />
          )}
          <span id={`e-${f}`} className="min-h-[1.2em] text-[.85rem] text-[color:var(--danger)]">{errors[f]}</span>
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
          Enviar mensagem <ArrowUpRight size={18} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
      <p role="status" aria-live="polite" className={`min-h-6 text-[.92rem] ${status.good ? 'text-ok' : ''}`}>{status.text}</p>
    </form>
  )
}
