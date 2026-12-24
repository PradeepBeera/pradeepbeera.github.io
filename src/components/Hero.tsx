import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'
import { OrbitalIdentity } from './OrbitalIdentity'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const hasResume = Boolean(PORTFOLIO.profile.resumeUrl)

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-12 sm:pt-32"
    >
      {/* Background atmospheric grid and drifting accent blooms */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hairline-grid opacity-55" />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -24, 0], x: [0, 14, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(91,124,250,0.16)_0%,transparent_66%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 22, 0], x: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.11)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07080B]"
      />

      {/* Main hero grid */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#819BFF] mb-5"
            >
              {PORTFOLIO.profile.fullName} — {PORTFOLIO.profile.positioning}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
              className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-medium leading-[1.0] tracking-[-0.035em] text-white"
            >
              {PORTFOLIO.profile.heroHeadlineLead}{' '}
              <span className="font-serif italic font-normal text-[#C8D4FF]">
                {PORTFOLIO.profile.heroHeadlineItalicOne}
              </span>
              <br />
              {PORTFOLIO.profile.heroHeadlineSecond}{' '}
              <span className="font-serif italic font-normal text-white/90">
                {PORTFOLIO.profile.heroHeadlineItalicTwo}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#9CA3AF]"
            >
              {PORTFOLIO.profile.heroSupporting}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-3 text-sm font-medium text-[#07080B] transition-all hover:bg-white hover:shadow-[0_12px_36px_-10px_rgba(91,124,250,0.45)]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              {hasResume ? (
                <a
                  href={PORTFOLIO.profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <Download className="h-4 w-4 text-[#819BFF]" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#contact"
                  title="Drop your PDF at public/resume/Pradeep_Beera_Resume.pdf and set resumeUrl in src/data/portfolio.ts to enable direct download."
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white transition-all hover:border-[#5B7CFA]/60 hover:bg-[#5B7CFA]/10"
                >
                  <Download className="h-4 w-4 text-[#819BFF]" />
                  Request Resume
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right visual identity column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="lg:col-span-5 xl:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <OrbitalIdentity />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Three professional dimensions strip */}
      <div className="relative mx-auto mt-16 w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="hairline-divider pt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {PORTFOLIO.dimensions.map((dim, idx) => (
            <motion.div
              key={dim.index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 + idx * 0.08, ease: EASE }}
              className="group"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-xs text-[#819BFF]">{dim.index}</span>
                <span className="h-px w-6 bg-white/15 transition-all group-hover:w-10 group-hover:bg-[#5B7CFA]" />
                <h2 className="font-display text-xs uppercase tracking-[0.16em] text-white">
                  {dim.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#9CA3AF] max-w-[38ch]">
                {dim.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
