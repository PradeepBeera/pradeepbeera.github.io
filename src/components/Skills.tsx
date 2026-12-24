import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PORTFOLIO } from '../data/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

const CONTEXT_STYLE: Record<string, string> = {
  Core: 'border-[#5B7CFA]/35 text-[#B4C4FF] bg-[#5B7CFA]/[0.08]',
  Applied: 'border-white/12 text-[#D1D5DB] bg-white/[0.03]',
  Fundamentals: 'border-white/[0.08] text-[#9CA3AF] bg-transparent',
  Workflow: 'border-[#A78BFA]/30 text-[#D4C6FF] bg-[#A78BFA]/[0.07]',
}

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all')

  const visibleGroups =
    selectedGroup === 'all'
      ? PORTFOLIO.skillGroups
      : PORTFOLIO.skillGroups.filter((g) => g.id === selectedGroup)

  return (
    <section id="skills" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
            03 / Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
            Technical <span className="font-serif italic font-normal text-[#C8D4FF]">toolkit.</span>
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            onClick={() => setSelectedGroup('all')}
            className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors border cursor-pointer ${
              selectedGroup === 'all'
                ? 'text-[#07080B] border-transparent'
                : 'border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/25'
            }`}
          >
            {selectedGroup === 'all' && (
              <motion.span
                layoutId="skills-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#F5F6F8]"
              />
            )}
            All Categories
          </button>
          {PORTFOLIO.skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedGroup === group.id}
              onClick={() => setSelectedGroup(group.id)}
              className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors border cursor-pointer ${
                selectedGroup === group.id
                  ? 'text-[#07080B] border-transparent'
                  : 'border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/25'
              }`}
            >
              {selectedGroup === group.id && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#F5F6F8]"
                />
              )}
              {group.label}
            </button>
          ))}
        </div>

        {/* Context Legend */}
        <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280]">
          <span>Context key:</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5B7CFA]" /> Core
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" /> Applied
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" /> Workflow
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B7280]" /> Fundamentals
          </span>
        </div>

        {/* Groups grid */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                layout
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
                className={`editorial-card rounded-2xl p-6 sm:p-7 ${
                  selectedGroup !== 'all' ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-display text-lg font-medium text-white">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[11px] text-[#6B7280]">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#9CA3AF] mb-5">
                  {group.caption}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      title={`${skill.name} — ${skill.context}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-white/30 ${
                        CONTEXT_STYLE[skill.context] ?? CONTEXT_STYLE.Applied
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
