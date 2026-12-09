import Backdrop from '@/components/vb/Backdrop'
import Nav from '@/components/vb/Nav'
import Hero from '@/components/vb/Hero'
import Pillars from '@/components/vb/Pillars'
import Model from '@/components/vb/Model'
import Cto from '@/components/vb/Cto'
import Portfolio from '@/components/vb/Portfolio'
import Contact from '@/components/vb/Contact'
import SiteFooter from '@/components/vb/SiteFooter'

export default function Home() {
  return (
    <>
      <Backdrop />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Pillars />
        <Model />
        <Cto />
        <Portfolio />
        <Contact />
      </main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
    </>
  )
}
