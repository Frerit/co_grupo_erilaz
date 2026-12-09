import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const MAX = { name: 120, company: 160, email: 200, phone: 40, stage: 80, message: 4000 }

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/**
 * Receives a service request and forwards it by email through Resend.
 * Needs RESEND_API_KEY, CONTACT_TO and CONTACT_FROM (see .env.example).
 * Without them it answers 503 and the form falls back to the visitor's mail app.
 */
export async function POST(request: Request) {
  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot: pretend success so bots do not retry.
  if (clean(data.website, 200)) return NextResponse.json({ ok: true })

  const name = clean(data.name, MAX.name)
  const company = clean(data.company, MAX.company)
  const email = clean(data.email, MAX.email)
  const phone = clean(data.phone, MAX.phone)
  const stage = clean(data.stage, MAX.stage)
  const message = clean(data.message, MAX.message)
  const services = Array.isArray(data.services)
    ? data.services.filter((s): s is string => typeof s === 'string').map((s) => s.slice(0, 60)).slice(0, 8)
    : []

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 15 || !services.length) {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 422 })
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  }

  const text = [
    `Servicios: ${services.join(', ')}`,
    `Nombre: ${name}`,
    `Empresa: ${company || '—'}`,
    `Correo: ${email}`,
    `WhatsApp: ${phone || '—'}`,
    `Etapa: ${stage || '—'}`,
    '',
    message,
  ].join('\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: email,
      subject: `Solicitud web: ${services.join(', ')} — ${name}`.replace(/[\r\n]+/g, ' '),
      text,
    }),
  })

  if (!res.ok) {
    console.error('[contact] resend failed', res.status, await res.text().catch(() => ''))
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
