import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { AmbientParticles } from './components/AmbientParticles'
import { BusyFreeSection } from './components/BusyFreeSection'
import { Contact } from './components/Contact'
import { Credentials } from './components/Credentials'
import { CustomCursor } from './components/CustomCursor'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'

export default function App() {
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      const card = target?.closest('.editorial-card') as HTMLElement | null
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080B] text-[#F5F6F8]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-[#F5F6F8] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#07080B]"
        >
          Skip to main content
        </a>

        {/* Ambient falling white dots + subtle keypress cascade */}
        <AmbientParticles />

        {/* Subtle grain overlay */}
        <div aria-hidden="true" className="noise-overlay fixed inset-0 z-[60]" />

        <ScrollProgress />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <MarqueeStrip />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <BusyFreeSection />
          <Credentials />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
