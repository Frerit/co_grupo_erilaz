import { CONTACT_EMAIL, NAV } from '@/lib/content'

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060608]/85 px-5 py-12 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <img src="/images/logo.svg" alt="" className="h-7 w-7" />
            <span className="text-[15px] font-semibold tracking-tight text-zinc-100">Grupo Erilaz</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Venture Builder en Medellín, Colombia. Desarrollamos, implementamos y asesoramos
            startups y empresas.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block text-sm text-zinc-200 underline decoration-white/20 underline-offset-4">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
          {[...NAV, { label: 'Contratar', href: '#contacto' }].map((n) => (
            <a key={n.href} href={n.href} className="text-zinc-400 hover:text-zinc-100">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/[0.06] pt-6 font-mono text-[11px] text-zinc-600">
        © {new Date().getFullYear()} Grupo Erilaz S.A.S
      </p>
    </footer>
  )
}
