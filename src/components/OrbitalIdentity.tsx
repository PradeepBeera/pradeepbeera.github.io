import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PORTFOLIO } from '../data/portfolio'

/**
 * Editorial visual monument for the Hero section.
 * Renders an interactive abstract geometric/orbital identity (or gracefully
 * displays Pradeep's portrait when `avatarUrl` is set in src/data/portfolio.ts).
 */
export function OrbitalIdentity() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 20 })
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 20 })

  const tiltX = useTransform(smoothY, [-1, 1], [6, -6])
  const tiltY = useTransform(smoothX, [-1, 1], [-6, 6])
  const shiftX = useTransform(smoothX, [-1, 1], [-10, 10])
  const shiftY = useTransform(smoothY, [-1, 1], [-10, 10])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    rawX.set(x)
    rawY.set(y)
  }

  const onLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  if (PORTFOLIO.profile.avatarUrl) {
    return (
      <div
        ref={containerRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative mx-auto w-full max-w-[390px] select-none"
      >
        {/* Subtle atmospheric aura behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[36px] bg-[radial-gradient(circle_at_30%_20%,rgba(91,124,250,0.22)_0%,rgba(167,139,250,0.10)_42%,transparent_72%)] blur-2xl"
        />

        <motion.div
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
          className="group relative aspect-[4/5] w-full rounded-[28px] overflow-hidden border border-white/[0.12] bg-[#080A0F] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.92)]"
        >
          {/* Portrait image */}
          <img
            src={PORTFOLIO.profile.avatarUrl}
            alt={PORTFOLIO.profile.fullName}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          {/* Subtle top & bottom obsidian vignettes so the portrait melts into the page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/90 via-transparent to-[#07080B]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-[28px]"
          />

          {/* Corner editorial brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#819BFF]/60 rounded-tl-md"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-white/25 rounded-tr-md"
          />

          {/* Top subtle index badge */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="rounded-full border border-white/12 bg-[#07080B]/60 backdrop-blur-md px-2.5 py-0.5 text-white/80">
              {PORTFOLIO.profile.monogram} · 2026
            </span>
          </div>

          {/* Bottom identity strip */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-lg font-medium tracking-tight text-white leading-none">
                {PORTFOLIO.profile.fullName}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                Tech · AI · Creativity
              </p>
            </div>
            <span className="font-serif italic text-sm text-[#C8D4FF]/90">
              portfolio
            </span>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto w-full max-w-[440px] aspect-square select-none"
      aria-label="Abstract geometric monogram representing Technology, AI, and Creativity"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(91,124,250,0.18)_0%,rgba(167,139,250,0.08)_42%,transparent_72%)] blur-2xl"
      />

      <motion.div
        style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
        className="relative h-full w-full rounded-[28px] border border-white/[0.09] bg-[#0B0D13]/75 backdrop-blur-md p-6 overflow-hidden shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)]"
      >
        {/* Corner hairlines & metadata */}
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280]">
          <span>SYS · 03 AXES</span>
          <span className="flex items-center gap-1.5 text-[#819BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5B7CFA]" />
            ACTIVE
          </span>
        </div>

        {/* Center orbital SVG */}
        <motion.div
          style={{ x: shiftX, y: shiftY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 360 360"
            className="h-[86%] w-[86%] overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbGrad1" x1="0" y1="0" x2="360" y2="360">
                <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#F5F6F8" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.55" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#5B7CFA" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Crosshair axes */}
            <line x1="180" y1="14" x2="180" y2="346" stroke="white" strokeOpacity="0.06" strokeDasharray="3 5" />
            <line x1="14" y1="180" x2="346" y2="180" stroke="white" strokeOpacity="0.06" strokeDasharray="3 5" />

            {/* Soft core radial glow */}
            <circle cx="180" cy="180" r="110" fill="url(#coreGlow)" />

            {/* Outer ring */}
            <circle cx="180" cy="180" r="144" stroke="white" strokeOpacity="0.08" />

            {/* Rotating dashed orbital track */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
              style={{ transformOrigin: '180px 180px' }}
            >
              <circle
                cx="180"
                cy="180"
                r="122"
                stroke="url(#orbGrad1)"
                strokeWidth="1.2"
                strokeDasharray="16 10 4 10"
              />
              <circle cx="302" cy="180" r="4" fill="#5B7CFA" />
              <circle cx="58" cy="180" r="3" fill="#A78BFA" />
            </motion.g>

            {/* Counter-rotating tilted ellipse */}
            <motion.g
              animate={{ rotate: -360 }}
              transition={{ duration: 64, ease: 'linear', repeat: Infinity }}
              style={{ transformOrigin: '180px 180px' }}
            >
              <ellipse
                cx="180"
                cy="180"
                rx="132"
                ry="62"
                transform="rotate(-28 180 180)"
                stroke="white"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="132"
                ry="62"
                transform="rotate(34 180 180)"
                stroke="#5B7CFA"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
            </motion.g>

            {/* Inner crisp frame */}
            <circle cx="180" cy="180" r="68" fill="#0B0D13" fillOpacity="0.88" stroke="white" strokeOpacity="0.14" />
            <circle cx="180" cy="180" r="60" stroke="white" strokeOpacity="0.06" />

            {/* Cardinal labels */}
            <text x="180" y="29" textAnchor="middle" fill="#6B7280" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              CODE
            </text>
            <text x="336" y="183" textAnchor="end" fill="#6B7280" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              AI
            </text>
            <text x="180" y="340" textAnchor="middle" fill="#6B7280" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              DESIGN
            </text>
            <text x="24" y="183" textAnchor="start" fill="#6B7280" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
              UX
            </text>
          </svg>
        </motion.div>

        {/* Central typographic monogram */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.06em] text-white">
            {PORTFOLIO.profile.monogram}
          </span>
          <span className="mt-1 font-serif italic text-sm text-[#819BFF]">
            edition &apos;26
          </span>
        </div>

        {/* Bottom metadata strip */}
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
          <div>
            <p className="text-white/80">{PORTFOLIO.profile.fullName}</p>
            <p className="mt-0.5">{PORTFOLIO.profile.coordinates}</p>
          </div>
          <span className="text-right">HYD / TG</span>
        </div>
      </motion.div>
    </div>
  )
}
