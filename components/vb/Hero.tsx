import { VENTURES } from '@/lib/content'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-400">
            <span className="h-px w-8 bg-emerald-400/60" />
            Venture Builder · Medellín
          </p>

          <h1 className="text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-7xl">
            Construimos empresas de tecnología,
            <span className="text-emerald-400"> no solo software.</span>
          </h1>

          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-zinc-300">
            Grupo Erilaz es un Venture Builder: desarrollamos, implementamos y asesoramos startups y
            empresas. Incubamos ideas, las convertimos en compañías y aceleramos a las que ya están
            listas para su segundo paso.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="rounded-full bg-emerald-400 px-7 py-3.5 text-center text-[15px] font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              Contratar nuestros servicios
            </a>
            <a
              href="#cto"
              className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-center text-[15px] font-medium text-zinc-100 backdrop-blur transition-colors hover:border-white/30"
            >
              CTO as a Service
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/[0.08] pt-6 lg:mt-24">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Startups y productos que hemos construido o acompañado
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
            {VENTURES.map((v) => (
              <li key={v.name} className="text-[15px] font-medium tracking-tight text-zinc-300">
                {v.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
