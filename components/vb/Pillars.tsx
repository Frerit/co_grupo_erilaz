import { PILLARS } from '@/lib/content'
import { Eyebrow, Panel, Section } from './ui'

export default function Pillars() {
  return (
    <Section id="servicios">
      <Eyebrow>Qué hacemos</Eyebrow>
      <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
        Tres formas de trabajar con nosotros, un solo equipo.
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
        Para startups que están naciendo y para empresas que necesitan mover su tecnología al
        siguiente nivel.
      </p>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Panel key={p.verb} className="flex flex-col p-7 sm:p-8">
            <p className="font-mono text-xs text-zinc-500">0{i + 1}</p>
            <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-emerald-400">{p.verb}</h3>
            <p className="mt-1 text-sm font-medium text-zinc-200">{p.title}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-400">{p.body}</p>
            <ul className="mt-7 space-y-2.5 border-t border-white/[0.07] pt-6">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm text-zinc-300">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                  {pt}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Section>
  )
}
