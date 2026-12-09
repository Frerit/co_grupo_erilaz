'use client'

import { useRef, useState } from 'react'
import { CTO_COMPARE, CTO_DOES, CTO_FAQ, CTO_PLANS } from '@/lib/content'
import fractionShader from '@/shaders/fraction.wgsl'
import GpuCanvas from './GpuCanvas'
import { Eyebrow, Panel, Section } from './ui'

export default function Cto() {
  const [planIndex, setPlanIndex] = useState(1)
  const plan = CTO_PLANS[planIndex]
  // The dial eases toward the selected fraction inside the render loop.
  const shown = useRef(plan.fraction)
  const target = useRef(plan.fraction)
  target.current = plan.fraction

  return (
    <Section id="cto">
      <Eyebrow>CTO as a Service · Fractional CTO</Eyebrow>
      <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
        Un director de tecnología senior, por la fracción que tu empresa necesita.
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <p className="text-lg leading-relaxed text-zinc-300">
          Un CTO (Chief Technology Officer) es quien responde por toda la tecnología de una
          empresa: qué se construye, cómo, con qué equipo y a qué costo. Un buen CTO es caro y
          difícil de conseguir, y la mayoría de startups y pymes no lo necesita cuarenta horas a la
          semana.
        </p>
        <p className="text-lg leading-relaxed text-zinc-400">
          <strong className="font-semibold text-zinc-100">CTO as a Service</strong> resuelve eso: un
          CTO de Grupo Erilaz se integra a tu empresa de forma{' '}
          <strong className="font-semibold text-zinc-100">fraccional</strong>, es decir, unas horas o
          unos días por semana. Tiene la misma responsabilidad y el mismo nivel que uno de planta,
          pero pagas solo la dedicación que usas y puedes ajustarla mes a mes.
        </p>
      </div>

      {/* Dedication dial */}
      <Panel className="mt-14 grid overflow-hidden lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative border-b border-white/[0.07] lg:border-b-0 lg:border-r">
          <GpuCanvas
            shader={fractionShader}
            className="aspect-square w-full"
            uniforms={() => {
              shown.current += (target.current - shown.current) * 0.08
              return { fraction: shown.current }
            }}
            label={`Dedicación del CTO: ${Math.round(plan.fraction * 100)}% de una semana completa`}
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-semibold tracking-[-0.04em] text-zinc-50 sm:text-5xl">
              {Math.round(plan.fraction * 100)}%
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              de un CTO
            </span>
          </div>
        </div>

        <div className="p-7 sm:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Elige la dedicación
          </p>
          <div role="radiogroup" aria-label="Modalidad" className="mt-4 grid grid-cols-3 gap-2">
            {CTO_PLANS.map((p, i) => (
              <button
                key={p.key}
                type="button"
                role="radio"
                aria-checked={planIndex === i}
                onClick={() => setPlanIndex(i)}
                className={`rounded-2xl border px-3 py-3 text-left transition-colors sm:px-4 ${
                  planIndex === i
                    ? 'border-emerald-400/50 bg-emerald-400/10'
                    : 'border-white/[0.08] hover:border-white/20'
                }`}
              >
                <span className={`block text-sm font-semibold sm:text-base ${planIndex === i ? 'text-zinc-50' : 'text-zinc-300'}`}>
                  {p.name}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-zinc-500 sm:text-[11px]">{p.load}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[15rem]">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50">
              CTO {plan.name} <span className="text-emerald-400">· {plan.load}</span>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">{plan.fit}</p>
            <ul className="mt-6 space-y-2.5">
              {plan.includes.map((inc) => (
                <li key={inc} className="flex gap-3 text-[15px] text-zinc-200">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                  {inc}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#contacto"
            className="mt-6 inline-block rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
          >
            Hablar con un CTO
          </a>
        </div>
      </Panel>

      {/* What the CTO does */}
      <h3 className="mt-20 text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
        Qué hace tu CTO fraccional
      </h3>
      <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {CTO_DOES.map((d, i) => (
          <div key={d.title} className="border-t border-white/10 pt-5">
            <p className="font-mono text-[11px] text-emerald-400">0{i + 1}</p>
            <h4 className="mt-2 text-lg font-semibold tracking-tight text-zinc-100">{d.title}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{d.body}</p>
          </div>
        ))}
      </div>

      {/* Fit */}
      <div className="mt-20 grid gap-4 lg:grid-cols-2">
        <Panel className="p-7 sm:p-9">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-50">Es para ti si…</h3>
          <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-zinc-300">
            {[
              'Eres fundador no técnico y dependes de un proveedor o de un desarrollador para decidir.',
              'Tienes equipo de desarrollo pero nadie senior que lo dirija y responda por las entregas.',
              'Vas a levantar inversión y necesitas una cara técnica creíble frente a inversionistas.',
              'Tu plataforma se volvió lenta, costosa o frágil y no sabes por dónde empezar.',
              'Tu CTO se fue y el negocio no puede esperar meses por un reemplazo.',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                {t}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="p-7 sm:p-9">
          <h3 className="text-xl font-semibold tracking-tight text-zinc-50">Cómo empieza</h3>
          <ol className="mt-5 space-y-5">
            {[
              ['Diagnóstico', 'Revisamos producto, código, equipo, proveedores y costos. Sales con un mapa claro de riesgos y prioridades.'],
              ['Plan a 90 días', 'Acordamos objetivos, dedicación y la forma de medir el avance.'],
              ['Operación', 'Tu CTO se integra a tus reuniones, a tu equipo y a tus herramientas, con reporte mensual.'],
              ['Ajuste o traspaso', 'Subimos o bajamos la dedicación según la etapa, o te ayudamos a contratar al CTO definitivo.'],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="font-mono text-xs leading-6 text-emerald-400">0{i + 1}</span>
                <div>
                  <p className="font-semibold text-zinc-100">{title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-zinc-400">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      {/* Comparison */}
      <h3 className="mt-20 text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
        Frente a las alternativas
      </h3>
      <Panel className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.08]">
              <th scope="col" className="p-4 font-mono text-[11px] font-normal uppercase tracking-widest text-zinc-500 sm:p-5">
                Criterio
              </th>
              {CTO_COMPARE.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`p-4 text-sm font-semibold sm:p-5 ${i === 1 ? 'bg-emerald-400/[0.07] text-emerald-300' : 'text-zinc-300'}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CTO_COMPARE.rows.map((row) => (
              <tr key={row[0]} className="border-b border-white/[0.05] last:border-0">
                <th scope="row" className="p-4 font-medium text-zinc-200 sm:p-5">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, i) => (
                  <td key={i} className={`p-4 sm:p-5 ${i === 1 ? 'bg-emerald-400/[0.07] text-zinc-100' : 'text-zinc-400'}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      {/* FAQ */}
      <h3 className="mt-20 text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">
        Preguntas frecuentes
      </h3>
      <div className="mt-6 border-t border-white/10">
        {CTO_FAQ.map((f) => (
          <details key={f.q} className="group border-b border-white/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-zinc-100 sm:text-lg [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="shrink-0 font-mono text-emerald-400 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-zinc-400">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
