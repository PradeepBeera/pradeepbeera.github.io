import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, ShieldCheck } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>('innodata')
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  })
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
            02 / Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
            Professional <span className="font-serif italic font-normal text-[#C8D4FF]">timeline.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Static subtle hairline */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-3 bottom-3 w-px bg-white/10 md:left-[210px]"
          />
          {/* Scroll-linked animated progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: railScaleY }}
            className="absolute left-[11px] top-3 bottom-3 w-[1.5px] origin-top bg-gradient-to-b from-[#5B7CFA] via-[#819BFF] to-[#A78BFA] md:left-[210px]"
          />

          <div className="space-y-8">
            {PORTFOLIO.experience.map((item, idx) => {
              const isOpen = expandedId === item.id

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE }}
                  className="relative grid grid-cols-1 md:grid-cols-[210px_1fr] gap-4 md:gap-10"
                >
                  {/* Left metadata column (desktop) */}
                  <div className="pl-8 md:pl-0 md:pr-8 md:text-right pt-1">
                    <h3 className="font-display text-xl font-medium tracking-tight text-white">
                      {item.company}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
                      {item.roles[0].period}
                    </p>
                    {item.isCurrent && (
                      <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#5B7CFA]/40 bg-[#5B7CFA]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9BB0FF]">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5B7CFA] opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5B7CFA]" />
                        </span>
                        Current
                      </span>
                    )}
                  </div>

                  {/* Timeline dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[6px] top-[11px] h-[11px] w-[11px] rounded-full border-2 md:left-[205px] transition-colors ${
                      item.isCurrent
                        ? 'border-[#5B7CFA] bg-[#5B7CFA] shadow-[0_0_0_5px_rgba(91,124,250,0.18)]'
                        : isOpen
                          ? 'border-[#819BFF] bg-[#07080B]'
                          : 'border-white/30 bg-[#07080B]'
                    }`}
                  />

                  {/* Right role card */}
                  <div className="ml-8 md:ml-4 editorial-card rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left px-6 py-5 sm:px-7 sm:py-6 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="space-y-1.5">
                        {item.roles.map((role) => (
                          <div key={role.title} className="flex flex-wrap items-center gap-2.5">
                            <span className="font-display text-lg font-medium text-white">
                              {role.title}
                            </span>
                            {role.badge && (
                              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA3AF]">
                                {role.badge}
                              </span>
                            )}
                          </div>
                        ))}
                        <p className="text-sm text-[#9CA3AF] leading-relaxed pt-1 max-w-[65ch]">
                          {item.roles[0].summary}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#6B7280] mt-1 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#819BFF]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/[0.07] px-6 py-5 sm:px-7 sm:py-6 space-y-6 bg-white/[0.015]">
                            {item.roles.map((role) => (
                              <div key={role.title}>
                                {item.roles.length > 1 && (
                                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                                    <h4 className="font-display text-sm font-medium text-white">
                                      {role.title}
                                    </h4>
                                    <span className="font-mono text-[11px] text-[#819BFF]">
                                      {role.period}
                                    </span>
                                  </div>
                                )}
                                <ul className="space-y-2.5">
                                  {role.highlights.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD2DC]"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#5B7CFA]"
                                      />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}

                            {item.note && (
                              <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#07080B]/60 px-4 py-3 text-xs text-[#9CA3AF]">
                                <ShieldCheck className="h-4 w-4 shrink-0 text-[#819BFF] mt-0.5" />
                                <span>{item.note}</span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
