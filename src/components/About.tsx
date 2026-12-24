import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PORTFOLIO } from '../data/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

export function About() {
  const [activeStage, setActiveStage] = useState(PORTFOLIO.about.journeyStages.length - 1)

  return (
    <section id="about" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left card — exact equal height to right Journey card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-6 flex"
          >
            <div className="editorial-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full h-full">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
                  01 / {PORTFOLIO.about.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-white">
                  Engineering <span className="font-serif italic font-normal text-[#C8D4FF]">clarity</span>, shaped by design.
                </h2>

                <div className="mt-5 space-y-3.5 text-sm sm:text-[15px] leading-[1.7] text-[#A8B0BD]">
                  {PORTFOLIO.about.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                <div>
                  <span className="block text-white/90 text-xs">B.Tech CSE</span>
                  <span className="mt-0.5 block">2020 – 2024</span>
                </div>
                <div>
                  <span className="block text-white/90 text-xs">Focus</span>
                  <span className="mt-0.5 block">Code · AI · UX</span>
                </div>
                <div>
                  <span className="block text-white/90 text-xs">Side Work</span>
                  <span className="mt-0.5 block">BusyFree</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right interactive journey card — exact equal height */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="lg:col-span-6 flex"
          >
            <div className="editorial-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between w-full h-full">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#819BFF]">
                    Journey Snapshot
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                    Click a phase
                  </span>
                </div>

                <div className="space-y-1.5" role="tablist" aria-label="Career journey phases">
                  {PORTFOLIO.about.journeyStages.map((stage, idx) => {
                    const selected = activeStage === idx
                    return (
                      <button
                        key={stage.year}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveStage(idx)}
                        className={`w-full text-left rounded-xl px-4 py-3 transition-all border cursor-pointer ${
                          selected
                            ? 'bg-white/[0.06] border-[#5B7CFA]/45 text-white'
                            : 'bg-transparent border-transparent text-[#9CA3AF] hover:bg-white/[0.03] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-display text-sm font-medium">{stage.title}</span>
                          <span className={`font-mono text-[11px] shrink-0 ${selected ? 'text-[#819BFF]' : 'text-[#6B7280]'}`}>
                            {stage.year}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5 min-h-[76px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.22, ease: EASE }}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#819BFF] mb-1.5">
                      {PORTFOLIO.about.journeyStages[activeStage].year}
                    </p>
                    <p className="text-sm leading-relaxed text-[#CBD2DC]">
                      {PORTFOLIO.about.journeyStages[activeStage].detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
