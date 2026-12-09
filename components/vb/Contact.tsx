'use client'

import { useState } from 'react'
import { CONTACT_EMAIL, SERVICE_OPTIONS, STAGE_OPTIONS } from '@/lib/content'
import { Eyebrow, Panel, Section } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

interface Fields {
  name: string
  company: string
  email: string
  phone: string
  stage: string
  message: string
  website: string // honeypot
}

const EMPTY: Fields = { name: '', company: '', email: '', phone: '', stage: STAGE_OPTIONS[0], message: '', website: '' }

const INPUT =
  'w-full rounded-xl border bg-black/40 px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/15'

export default function Contact() {
  const [services, setServices] = useState<string[]>([])
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  function toggle(service: string) {
    setServices((s) => (s.includes(service) ? s.filter((x) => x !== service) : [...s, service]))
    if (errors.services) setErrors((er) => ({ ...er, services: '' }))
  }

  function validate() {
    const er: Record<string, string> = {}
    if (!services.length) er.services = 'Elige al menos un servicio.'
    if (fields.name.trim().length < 2) er.name = 'Escribe tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) er.email = 'Escribe un correo válido.'
    if (fields.message.trim().length < 15) er.message = 'Cuéntanos un poco más (mínimo 15 caracteres).'
    return er
  }

  function mailtoHref() {
    const body = [
      `Servicios: ${services.join(', ')}`,
      `Nombre: ${fields.name}`,
      `Empresa: ${fields.company || '—'}`,
      `Correo: ${fields.email}`,
      `WhatsApp: ${fields.phone || '—'}`,
      `Etapa: ${fields.stage}`,
      '',
      fields.message,
    ].join('\n')
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Solicitud: ${services.join(', ')}`)}&body=${encodeURIComponent(body)}`
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, services }),
      })
      if (res.ok) return setStatus('sent')
      // Email delivery is not configured on the server: hand off to the visitor's mail app.
      if (res.status === 503) {
        window.location.href = mailtoHref()
        return setStatus('mailto')
      }
      setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const done = status === 'sent' || status === 'mailto'

  return (
    <Section id="contacto">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>Contratar</Eyebrow>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
            Cuéntanos qué quieres construir.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            Elige el servicio, describe tu empresa o idea y te respondemos con los siguientes pasos.
            La primera conversación es de diagnóstico y no tiene costo.
          </p>
          <ul className="mt-8 space-y-3 text-[15px] text-zinc-300">
            {[
              'Firmamos acuerdo de confidencialidad antes de ver tu información.',
              'Hablas con quien va a hacer el trabajo, no con un vendedor.',
              'El código y la propiedad intelectual son de tu empresa.',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Contacto directo</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block text-lg font-medium text-zinc-100 underline decoration-white/20 underline-offset-4 hover:decoration-emerald-400">
            {CONTACT_EMAIL}
          </a>
        </div>

        <Panel className="p-6 sm:p-9">
          {done ? (
            <div role="status" className="flex min-h-[26rem] flex-col items-start justify-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">
                {status === 'sent' ? 'Solicitud recibida' : 'Un paso más'}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-50">
                {status === 'sent' ? `Gracias, ${fields.name.split(' ')[0]}.` : 'Envía el correo que abrimos.'}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
                {status === 'sent'
                  ? 'Revisaremos tu solicitud y te escribiremos al correo que nos dejaste.'
                  : 'Preparamos tu solicitud en tu aplicación de correo. Si no se abrió, usa el enlace de abajo.'}
              </p>
              {status === 'mailto' && (
                <a href={mailtoHref()} className="mt-6 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-300">
                  Abrir correo
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setStatus('idle')
                  setFields(EMPTY)
                  setServices([])
                }}
                className="mt-6 text-sm text-zinc-400 underline underline-offset-4 hover:text-zinc-100"
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-6">
              <fieldset>
                <legend className="text-sm font-medium text-zinc-200">¿Qué servicio te interesa?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((s, i) => {
                    const on = services.includes(s)
                    return (
                      <button
                        key={s}
                        id={i === 0 ? 'f-services' : undefined}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(s)}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                          on
                            ? 'border-emerald-400/60 bg-emerald-400/15 font-medium text-emerald-200'
                            : 'border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {s}
                      </button>
                    )
                  })}
                </div>
                {errors.services && <p className="mt-2 text-sm text-red-400">{errors.services}</p>}
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre" id="f-name" error={errors.name}>
                  <input id="f-name" name="name" autoComplete="name" value={fields.name} onChange={update} className={`${INPUT} ${errors.name ? 'border-red-500/60' : 'border-white/10'}`} />
                </Field>
                <Field label="Empresa o startup" id="f-company" optional>
                  <input id="f-company" name="company" autoComplete="organization" value={fields.company} onChange={update} className={`${INPUT} border-white/10`} />
                </Field>
                <Field label="Correo" id="f-email" error={errors.email}>
                  <input id="f-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={update} className={`${INPUT} ${errors.email ? 'border-red-500/60' : 'border-white/10'}`} />
                </Field>
                <Field label="WhatsApp" id="f-phone" optional>
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={update} className={`${INPUT} border-white/10`} />
                </Field>
              </div>

              <Field label="¿En qué etapa estás?" id="f-stage">
                <select id="f-stage" name="stage" value={fields.stage} onChange={update} className={`${INPUT} border-white/10`}>
                  {STAGE_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-zinc-900">
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Cuéntanos sobre tu proyecto" id="f-message" error={errors.message}>
                <textarea id="f-message" name="message" rows={5} value={fields.message} onChange={update} placeholder="Qué haces, qué necesitas y para cuándo." className={`${INPUT} resize-y ${errors.message ? 'border-red-500/60' : 'border-white/10'}`} />
              </Field>

              {/* Honeypot: hidden from people, tempting for bots. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Sitio web
                  <input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={update} />
                </label>
              </div>

              {status === 'error' && (
                <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos a{' '}
                  <a href={mailtoHref()} className="underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-full bg-emerald-400 px-6 py-4 text-[15px] font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 disabled:opacity-60"
              >
                {status === 'sending' ? 'Enviando…' : 'Enviar solicitud'}
              </button>
              <p className="text-xs leading-relaxed text-zinc-500">
                Al enviar autorizas a Grupo Erilaz a usar estos datos únicamente para responder tu
                solicitud.
              </p>
            </form>
          )}
        </Panel>
      </div>
    </Section>
  )
}

function Field({
  label,
  id,
  error,
  optional,
  children,
}: {
  label: string
  id: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-zinc-200">
        {label}
        {optional && <span className="text-xs font-normal text-zinc-500">Opcional</span>}
      </label>
      {children}
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  )
}
