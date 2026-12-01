import cors from 'cors'
import express from 'express'
import nodemailer from 'nodemailer'

/**
 * Servidor mínimo para o formulário de contato.
 *   npm run server          (desenvolvimento, recarrega ao salvar)
 *   npm run server:start    (produção)
 * Configure as variáveis em .env (veja .env.example). O Node lê o arquivo com a flag --env-file,
 * que os scripts do package.json já usam.
 */
const {
  PORT = '8787', CORS_ORIGIN = '', CONTACT_TO = '',
  SMTP_HOST = '', SMTP_PORT = '465', SMTP_USER = '', SMTP_PASS = '',
} = process.env

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '10kb' }))
if (CORS_ORIGIN) app.use(cors({ origin: CORS_ORIGIN }))

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT),
  secure: Number(SMTP_PORT) === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
})

// Limite simples em memória: 5 mensagens por IP a cada 10 minutos.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ')

app.post('/api/contact', async (req, res) => {
  const { name, email, message, website, _gotcha } = req.body ?? {}

  // campo isca preenchido = robô; responde como sucesso e descarta
  if (clean(_gotcha, 100) || clean(website, 100)) return res.json({ ok: true })

  if (limited(req.ip ?? 'ip')) return res.status(429).json({ ok: false, error: 'Muitas mensagens. Tente mais tarde.' })

  const n = clean(name, 100), e = clean(email, 200), m = clean(message, 5000)
  if (n.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) || m.length < 10) {
    return res.status(400).json({ ok: false, error: 'Dados inválidos.' })
  }
  if (!CONTACT_TO || !SMTP_HOST) return res.status(500).json({ ok: false, error: 'Servidor sem SMTP configurado.' })

  try {
    await transporter.sendMail({
      from: SMTP_USER,
      to: CONTACT_TO,
      replyTo: `${oneLine(n)} <${e}>`,
      subject: `Contato pelo portfólio: ${oneLine(n)}`,
      text: `${m}\n\n— ${n} (${e})`,
    })
    res.json({ ok: true })
  } catch (err) {
    console.error('Falha ao enviar e-mail:', err)
    res.status(502).json({ ok: false, error: 'Não foi possível enviar agora.' })
  }
})

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.listen(Number(PORT), () => console.log(`Servidor de contato em http://localhost:${PORT}`))
