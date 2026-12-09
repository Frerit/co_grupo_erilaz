'use client'

import { useState } from 'react'
import { STAGES } from '@/lib/content'
import pipelineShader from '@/shaders/pipeline.wgsl'
import GpuCanvas from './GpuCanvas'
import { Eyebrow, Panel, Section } from './ui'

export default function Model() {
  const [active, setActive] = useState(0)
  const stage = STAGES[active]

  return (
    <Section id="modelo">
      <Eyebrow>Nuestro modelo</Eyebrow>
      <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
        Incubamos, construimos y aceleramos.
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
        No somos solo un Venture Builder. Acompañamos a una startup en cualquiera de sus etapas,
        desde la idea hasta el momento de escalar, y entramos en la que tú estés.
      </p>

      <Panel className="mt-14 overflow-hidden">
        <GpuCanvas
          shader={pipelineShader}
          className="h-44 w-full sm:h-56"
          uniforms={{ stage: active }}
          label={`Recorrido de una startup: etapa activa, ${stage.name}`}
        />

        <div role="tablist" aria-label="Etapas" className="grid grid-cols-3 border-y border-white/[0.07]">
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              type="button"
              id={`tab-${s.key}`}
              aria-selected={active === i}
              aria-controls="stage-panel"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`border-r border-white/[0.07] px-3 py-4 text-left transition-colors last:border-r-0 sm:px-7 sm:py-5 ${
                active === i ? 'bg-emerald-400/[0.07]' : 'hover:bg-white/[0.02]'
              }`}
            >
              <span className={`font-mono text-[11px] ${active === i ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {s.step}
              </span>
              <span className={`mt-1 block text-sm font-semibold tracking-tight sm:text-lg ${active === i ? 'text-zinc-50' : 'text-zinc-400'}`}>
                {s.name}
              </span>
            </button>
          ))}
        </div>

        <div
          id="stage-panel"
          role="tabpanel"
          aria-labelledby={`tab-${stage.key}`}
          className="grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:gap-14"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">{stage.range}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-zinc-50 sm:text-3xl">{stage.name}</h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">{stage.body}</p>
          </div>
          <ul className="space-y-3 self-center">
            {stage.deliver.map((d) => (
              <li key={d} className="flex gap-3 border-b border-white/[0.06] pb-3 text-[15px] text-zinc-200 last:border-0">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </Section>
  )
}
