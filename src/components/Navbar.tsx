import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'busyfree', label: 'BusyFree' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[]

    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#07080B]/80 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-3 text-[#F5F6F8] focus-visible:outline-[#5B7CFA]"
            aria-label={`${PORTFOLIO.profile.fullName} — Home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] font-display text-xs font-bold tracking-wider transition-colors group-hover:border-[#5B7CFA]/70 group-hover:bg-[#5B7CFA]/10">
              {PORTFOLIO.profile.monogram}
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-medium tracking-tight text-white">
              {PORTFOLIO.profile.fullName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0D0F14]/70 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.1] border border-white/[0.12]"
                    />
                  )}
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#5B7CFA]/70 hover:bg-[#5B7CFA]/15"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 text-[#819BFF]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white lg:hidden transition-colors hover:border-white/25"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#07080B]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                    className="group flex items-baseline justify-between border-b border-white/[0.07] py-4"
                  >
                    <span className="font-display text-2xl font-medium tracking-tight text-white group-hover:text-[#819BFF] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B7280]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-2 text-xs text-[#9CA3AF]">
                <p className="font-mono uppercase tracking-[0.2em] text-[#6B7280]">
                  {PORTFOLIO.profile.location}
                </p>
                <a
                  href={`mailto:${PORTFOLIO.social.email}`}
                  className="block text-sm text-white hover:text-[#819BFF] transition-colors"
                >
                  {PORTFOLIO.social.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
