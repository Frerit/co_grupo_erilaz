import { VENTURES } from '@/lib/content'
import { Eyebrow, Section } from './ui'

export default function Portfolio() {
  return (
    <Section id="portafolio">
      <Eyebrow>Portafolio</Eyebrow>
      <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl">
        Startups y productos con nuestra firma.
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
        Hemos ayudado a startups como ProgressPro y Deep0, y operamos nuestros propios productos en
        producción. Sabemos lo que cuesta porque también lo hacemos para nosotros.
      </p>

      <ul className="mt-14 grid border-l border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
        {VENTURES.map((v) => {
          const inner = (
            <>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">{v.kind}</span>
              <span className="mt-8 flex items-end justify-between gap-4">
                <span className="text-2xl font-semibold tracking-[-0.03em] text-zinc-100">{v.name}</span>
                {v.href && (
                  <span aria-hidden className="text-emerald-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                )}
              </span>
            </>
          )
          const cls =
            'group flex h-full flex-col justify-between border-b border-r border-white/[0.08] bg-[#090a0c]/70 p-6 backdrop-blur-md transition-colors sm:p-7'
          return (
            <li key={v.name}>
              {v.href ? (
                <a href={v.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-emerald-400/[0.06]`}>
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
