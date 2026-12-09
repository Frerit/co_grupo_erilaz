import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Grupo Erilaz — Venture Builder: incubamos, construimos y aceleramos startups',
  description:
    'Venture Builder en Medellín. Desarrollamos, implementamos y asesoramos startups y empresas. Incubación, aceleración y CTO as a Service (CTO fraccional).',
  keywords: [
    'Grupo Erilaz',
    'Venture Builder Colombia',
    'Venture Builder Medellín',
    'Incubadora de startups',
    'Aceleradora de startups',
    'CTO as a Service',
    'CTO fraccional',
    'Fractional CTO',
    'Desarrollo de software Colombia',
  ],
  authors: [{ name: 'Grupo Erilaz S.A.S' }],
  creator: 'Grupo Erilaz',
  openGraph: {
    title: 'Grupo Erilaz — Venture Builder',
    description:
      'Incubamos, construimos y aceleramos startups. Desarrollo, implementación, asesoría y CTO as a Service para startups y empresas.',
    type: 'website',
    locale: 'es_CO',
    siteName: 'Grupo Erilaz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grupo Erilaz — Venture Builder',
    description: 'Incubamos, construimos y aceleramos startups. CTO as a Service para empresas.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${outfit.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#060608] text-zinc-100 selection:bg-emerald-500/25 selection:text-white">
        {children}
      </body>
    </html>
  )
}
