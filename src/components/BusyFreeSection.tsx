import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import { PORTFOLIO, type BusyFreeSample } from '../data/portfolio'
import { BusyFreeArtwork } from './ProjectArtwork'

const EASE = [0.22, 1, 0.36, 1] as const

export function BusyFreeSection() {
  const { busyFree, social } = PORTFOLIO
  const [lightbox, setLightbox] = useState<BusyFreeSample | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  return (
    <section id="busyfree" className="relative py-16 sm:py-22 hairline-divider overflow-hidden">
      {/* Subtle violet atmosphere to distinguish BusyFree while remaining cohesive */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.08)_0%,transparent_68%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Compact agency banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="rounded-3xl border border-[#A78BFA]/20 bg-gradient-to-b from-[#12101A]/90 to-[#0A0B11]/95 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/[0.09] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4C6FF] mb-4">
                <Sparkles className="h-3 w-3" />
                05 / {busyFree.eyebrow}
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.08] text-white">
                {busyFree.name}
              </h2>
              <p className="mt-1.5 font-serif italic text-xl sm:text-2xl text-[#D4C6FF]">
                &ldquo;{busyFree.tagline}&rdquo;
              </p>

              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#B2B7C4]">
                {busyFree.intro} <span className="text-[#8C92A3]">{busyFree.note}</span>
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end gap-3">
              <a
                href={social.busyfree || '#contact'}
                target={social.busyfree ? '_blank' : undefined}
                rel={social.busyfree ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#07080B] transition-all hover:bg-white"
              >
                Visit BusyFree on LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sample Posters Grid — portrait 3:4 so full artwork is cleanly visible */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {busyFree.samples.map((sample, idx) => (
              <motion.article
                key={sample.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="group rounded-2xl border border-white/[0.09] bg-[#0B0C13]/90 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(sample)}
                  aria-label={`View full poster for ${sample.title}`}
                  className="relative aspect-[3/4] w-full overflow-hidden border-b border-white/[0.08] cursor-pointer text-left"
                >
                  <BusyFreeArtwork
                    variant={sample.artworkVariant}
                    imageUrl={sample.imageUrl}
                    alt={sample.title}
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#07080B]/80 backdrop-blur-md px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#D4C6FF]">
                    {sample.label}
                  </span>
                </button>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base font-medium text-white">
                      {sample.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                      {sample.summary}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Services Strip */}
          <div className="mt-8 border-t border-white/[0.08] pt-6 flex flex-wrap gap-2">
            {busyFree.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 text-[11px] text-[#CBD2DC]"
              >
                {service}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Fullscreen poster lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[520px] w-full max-h-[90vh] rounded-2xl overflow-hidden border border-white/15 bg-[#0B0C13] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close poster preview"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#07080B]/80 text-white hover:bg-[#07080B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              {lightbox.imageUrl ? (
                <img
                  src={lightbox.imageUrl}
                  alt={lightbox.title}
                  className="w-full max-h-[82vh] object-contain bg-[#07080B]"
                />
              ) : (
                <div className="aspect-[3/4]">
                  <BusyFreeArtwork variant={lightbox.artworkVariant} alt={lightbox.title} />
                </div>
              )}
              <div className="px-4 py-3 border-t border-white/[0.08] flex items-center justify-between">
                <p className="font-display text-sm font-medium text-white">{lightbox.title}</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4C6FF]">
                  {lightbox.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
