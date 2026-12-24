const ITEMS = [
  'Software Development',
  'AI & LLM Evaluation',
  'Creative Technology',
  'UI / UX Design',
  'Full Stack Systems',
  'BusyFree Creative Works',
]

export function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.07] bg-[#0A0C12]/70 py-4 select-none backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#07080B] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#07080B] to-transparent" />

      <div className="flex w-max animate-slow-marquee hover:[animation-play-state:paused]">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.26em] text-[#8A93A5]"
          >
            <span className={idx % 3 === 1 ? 'font-serif italic normal-case tracking-normal text-sm text-[#C8D4FF]' : ''}>
              {label}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#5B7CFA]/70" />
          </div>
        ))}
      </div>
    </div>
  )
}
