import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { SERVICE_OPTIONS, STAGE_OPTIONS } from '@/lib/content'

export const runtime = 'nodejs'

// One address only: no separators, quotes or angle brackets that could add recipients to Reply-To.
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

const MAX = { name: 120, company: 160, email: 200, phone: 40, stage: 80, message: 4000 }

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/**
 * Receives a service request and forwards it by email through Google Workspace SMTP.
 * Needs SMTP_USER and SMTP_PASS (see .env.example).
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
  const stageRaw = clean(data.stage, MAX.stage)
  const stage = (STAGE_OPTIONS as readonly string[]).includes(stageRaw) ? stageRaw : ''
  const message = clean(data.message, MAX.message)
  const services = Array.isArray(data.services)
    ? SERVICE_OPTIONS.filter((option) => (data.services as unknown[]).includes(option))
    : []

  if (name.length < 2 || !EMAIL.test(email) || message.length < 15 || !services.length) {
    return NextResponse.json({ error: 'invalid_fields' }, { status: 422 })
  }

  const { SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_USER || !SMTP_PASS) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 })
  }
  const to = process.env.CONTACT_TO || SMTP_USER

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

  try {
    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
    await transport.sendMail({
      from: { name: 'Grupo Erilaz · Web', address: SMTP_USER },
      to,
      replyTo: email,
      subject: `Solicitud web: ${services.join(', ')} — ${name}`.replace(/[\r\n]+/g, ' '),
      text,
    })
  } catch (error) {
    console.error('[contact] smtp send failed', error instanceof Error ? error.message : error)
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
