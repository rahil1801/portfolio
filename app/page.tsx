import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Expertise } from '@/components/sections/Expertise'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { ProjectShowcase } from '@/components/sections/ProjectShowcase'
import { WhatsNext } from '@/components/sections/WhatsNext'
import { Writing } from '@/components/sections/Writing'
import { CustomCursor } from '@/components/site/CustomCursor'
import { Effects } from '@/components/site/Effects'
import { Navigation } from '@/components/site/Navigation'
import { ScrollProgress } from '@/components/site/ScrollProgress'

export default function Portfolio() {
  return (
    <>
      <a
        href="#work"
        className="btn btn-solid fixed left-4 top-4 z-[80] -translate-y-24 focus:translate-y-0"
      >
        Skip to work
      </a>
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <ProjectShowcase />
        <About />
        <Expertise />
        <Experience />
        <WhatsNext />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
      <Effects />
    </>
  )
}
