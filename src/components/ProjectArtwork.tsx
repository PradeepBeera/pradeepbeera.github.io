import type { BusyFreeSample, LabItem, ProjectItem } from '../data/portfolio'

/**
 * Gallery-grade editorial SVG artwork placeholders for projects, BusyFree
 * sample concepts, and Lab experiments. Each automatically switches to a real
 * screenshot when `imageUrl` is populated in src/data/portfolio.ts.
 */

export function ProjectArtwork({
  variant,
  imageUrl,
  alt,
}: {
  variant: ProjectItem['artworkVariant']
  imageUrl?: string
  alt: string
}) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A0C12] transition-transform duration-700 group-hover:scale-[1.03]">
      {/* Subtle base grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {variant === 'deepfake' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="dfGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#dfGlow)" />
          {/* Film frames cascade */}
          <rect x="64" y="64" width="160" height="118" rx="8" stroke="white" strokeOpacity="0.14" fill="#0F131D" />
          <rect x="116" y="82" width="160" height="118" rx="8" stroke="#5B7CFA" strokeOpacity="0.45" fill="#101522" />
          <rect x="170" y="96" width="164" height="122" rx="8" stroke="#819BFF" strokeOpacity="0.7" fill="#0C101A" />
          {/* Bounding box & facial mesh dots */}
          <rect x="218" y="122" width="68" height="70" rx="6" stroke="#5B7CFA" strokeDasharray="4 4" />
          <circle cx="240" cy="148" r="2.2" fill="#819BFF" />
          <circle cx="264" cy="148" r="2.2" fill="#819BFF" />
          <path d="M242 169 Q252 175 262 169" stroke="#C8D4FF" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="170" y1="156" x2="334" y2="156" stroke="#5B7CFA" strokeOpacity="0.4" />
          {/* Corner brackets */}
          <path d="M372 72 H408 V108" stroke="white" strokeOpacity="0.25" />
          <path d="M372 208 H408 V172" stroke="white" strokeOpacity="0.25" />
          <text x="64" y="246" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            CV · FRAME ANALYSIS · CNN
          </text>
        </svg>
      )}

      {variant === 'resume' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="nlpGlow" cx="65%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#nlpGlow)" />
          {/* Document sheet */}
          <rect x="84" y="48" width="152" height="184" rx="10" fill="#10131C" stroke="white" strokeOpacity="0.16" />
          <rect x="104" y="72" width="66" height="8" rx="4" fill="#F5F6F8" fillOpacity="0.8" />
          <rect x="104" y="92" width="112" height="4" rx="2" fill="white" fillOpacity="0.18" />
          <rect x="104" y="106" width="96" height="4" rx="2" fill="white" fillOpacity="0.14" />
          <rect x="104" y="128" width="112" height="22" rx="5" fill="#5B7CFA" fillOpacity="0.15" stroke="#5B7CFA" strokeOpacity="0.5" />
          <rect x="104" y="162" width="84" height="4" rx="2" fill="white" fillOpacity="0.14" />
          <rect x="104" y="176" width="104" height="4" rx="2" fill="white" fillOpacity="0.14" />
          <rect x="104" y="190" width="72" height="4" rx="2" fill="white" fillOpacity="0.14" />
          {/* Token connectors */}
          <path d="M236 139 C275 139, 275 96, 314 96" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M236 139 H314" stroke="#5B7CFA" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M236 139 C275 139, 275 182, 314 182" stroke="white" strokeOpacity="0.22" strokeWidth="1.2" />
          {/* NLP nodes */}
          <rect x="314" y="80" width="96" height="32" rx="8" fill="#121622" stroke="#A78BFA" strokeOpacity="0.45" />
          <rect x="314" y="123" width="96" height="32" rx="8" fill="#121622" stroke="#5B7CFA" strokeOpacity="0.55" />
          <rect x="314" y="166" width="96" height="32" rx="8" fill="#121622" stroke="white" strokeOpacity="0.16" />
          <text x="362" y="100" textAnchor="middle" fill="#D4C6FF" fontSize="9" fontFamily="JetBrains Mono, monospace">TOKENIZE</text>
          <text x="362" y="143" textAnchor="middle" fill="#B4C4FF" fontSize="9" fontFamily="JetBrains Mono, monospace">MATCH</text>
          <text x="362" y="186" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="JetBrains Mono, monospace">RANK</text>
          <text x="84" y="254" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            NLP · ML · TEXT EVALUATION
          </text>
        </svg>
      )}

      {variant === 'revplay' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="rpGlow" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#rpGlow)" />
          {/* Layered stack plates */}
          <rect x="92" y="64" width="296" height="44" rx="10" fill="#111622" stroke="#5B7CFA" strokeOpacity="0.6" />
          <rect x="92" y="122" width="296" height="44" rx="10" fill="#0F131D" stroke="white" strokeOpacity="0.2" />
          <rect x="92" y="180" width="296" height="44" rx="10" fill="#0D1018" stroke="white" strokeOpacity="0.14" />
          {/* Labels */}
          <circle cx="118" cy="86" r="5" fill="#5B7CFA" />
          <text x="136" y="90" fill="#F5F6F8" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="500">HTML · CSS · JavaScript UI</text>
          <circle cx="118" cy="144" r="5" fill="#A78BFA" />
          <text x="136" y="148" fill="#E5E7EB" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="500">Java · Spring Boot · OOP</text>
          <circle cx="118" cy="202" r="5" fill="#9CA3AF" />
          <text x="136" y="206" fill="#CBD2DC" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="500">Relational SQL Database</text>
          {/* Vertical sync lines */}
          <line x1="354" y1="108" x2="354" y2="122" stroke="#5B7CFA" strokeOpacity="0.6" />
          <line x1="354" y1="166" x2="354" y2="180" stroke="#A78BFA" strokeOpacity="0.6" />
          <text x="92" y="252" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            JAVA FULL STACK ARCHITECTURE
          </text>
        </svg>
      )}

      {variant === 'events' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="evGlow" cx="40%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#819BFF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#evGlow)" />
          {/* Modular calendar grid */}
          <rect x="76" y="54" width="328" height="170" rx="14" fill="#0F121A" stroke="white" strokeOpacity="0.14" />
          <line x1="76" y1="92" x2="404" y2="92" stroke="white" strokeOpacity="0.08" />
          <circle cx="98" cy="73" r="4" fill="#5B7CFA" />
          <circle cx="114" cy="73" r="4" fill="white" fillOpacity="0.2" />
          <circle cx="130" cy="73" r="4" fill="white" fillOpacity="0.14" />
          <rect x="98" y="110" width="84" height="44" rx="7" fill="#5B7CFA" fillOpacity="0.16" stroke="#5B7CFA" strokeOpacity="0.5" />
          <rect x="196" y="110" width="84" height="44" rx="7" fill="white" fillOpacity="0.03" stroke="white" strokeOpacity="0.1" />
          <rect x="294" y="110" width="88" height="44" rx="7" fill="white" fillOpacity="0.03" stroke="white" strokeOpacity="0.1" />
          <rect x="98" y="166" width="144" height="36" rx="7" fill="white" fillOpacity="0.04" stroke="white" strokeOpacity="0.1" />
          <rect x="256" y="166" width="126" height="36" rx="7" fill="#A78BFA" fillOpacity="0.14" stroke="#A78BFA" strokeOpacity="0.45" />
          <text x="76" y="252" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            DJANGO · SQLITE · UI TESTING
          </text>
        </svg>
      )}

      {variant === 'waste' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="wsGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#5B7CFA" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#wsGlow)" />
          {/* Cycle rings */}
          <circle cx="240" cy="134" r="78" stroke="white" strokeOpacity="0.12" strokeDasharray="8 6" />
          <circle cx="240" cy="134" r="52" stroke="#5B7CFA" strokeOpacity="0.55" />
          <circle cx="240" cy="134" r="18" fill="#5B7CFA" fillOpacity="0.2" stroke="#819BFF" />
          <circle cx="240" cy="56" r="6" fill="#F5F6F8" />
          <circle cx="307" cy="173" r="6" fill="#5B7CFA" />
          <circle cx="173" cy="173" r="6" fill="#A78BFA" />
          <text x="240" y="252" textAnchor="middle" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            INFOSYS INTERNSHIP · SDLC EXPOSURE
          </text>
        </svg>
      )}

      {variant === 'cozy' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="czGlow" cx="55%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#E7C8A9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#czGlow)" />
          {/* Architectural room elevation */}
          <rect x="88" y="54" width="304" height="168" rx="8" stroke="white" strokeOpacity="0.14" fill="#101218" />
          <path d="M168 222 V128 C168 90 228 90 228 128 V222" stroke="#E7C8A9" strokeOpacity="0.55" strokeWidth="1.4" fill="#E7C8A9" fillOpacity="0.06" />
          <rect x="260" y="102" width="94" height="62" rx="4" stroke="white" strokeOpacity="0.22" />
          <rect x="260" y="182" width="94" height="14" rx="4" fill="#E7C8A9" fillOpacity="0.25" />
          <circle cx="128" cy="112" r="18" stroke="white" strokeOpacity="0.2" />
          <line x1="128" y1="54" x2="128" y2="94" stroke="white" strokeOpacity="0.2" />
          <text x="88" y="252" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
            COZY CORNER · INTERIOR CONCEPT
          </text>
        </svg>
      )}

      {variant === 'busyfree' && (
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="bfGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0A0C12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="280" fill="url(#bfGlow)" />
          <text
            x="240"
            y="142"
            textAnchor="middle"
            fill="#F5F6F8"
            fontSize="54"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
            letterSpacing="-3"
          >
            BusyFree
          </text>
          <text
            x="240"
            y="174"
            textAnchor="middle"
            fill="#D4C6FF"
            fontSize="16"
            fontFamily="Instrument Serif, serif"
            fontStyle="italic"
          >
            Less busywork. More impact.
          </text>
        </svg>
      )}
    </div>
  )
}

export function BusyFreeArtwork({
  variant,
  imageUrl,
  alt,
}: {
  variant: BusyFreeSample['artworkVariant']
  imageUrl?: string
  alt: string
}) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    )
  }

  if (variant === 'aura') {
    return (
      <div className="relative h-full w-full bg-[#15111A] flex flex-col items-center justify-center p-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(229,193,205,0.22),transparent_60%)]"
        />
        <div className="relative text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#D7BAC8]">
            Identity Study
          </p>
          <p className="mt-2 font-serif italic text-4xl sm:text-5xl text-[#FBF5F7] tracking-tight">
            Aura
          </p>
          <p className="font-display text-[11px] uppercase tracking-[0.4em] text-[#E5C9D6]/85 mt-1">
            Boutique
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'brew') {
    return (
      <div className="relative h-full w-full bg-[#16120E] flex flex-col items-center justify-center p-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(218,178,130,0.22),transparent_60%)]"
        />
        <div className="relative text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#C8AE92]">
            Digital Content Study
          </p>
          <p className="mt-2 font-serif italic text-4xl text-[#FAF3EB] leading-none">
            Brew &amp; Bloom
          </p>
          <p className="font-display text-[11px] uppercase tracking-[0.35em] text-[#DFC4A6]/80 mt-2">
            Café Concept
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full bg-[#0F111A] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(167,139,250,0.22),transparent_64%)]"
      />
      <div className="relative text-center space-y-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.32em] text-[#B8A5FA]">
          Bilingual Systems
        </p>
        <p className="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
          EN <span className="font-serif italic text-[#D4C6FF]">/</span> TE
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
          Telangana · Andhra Pradesh
        </p>
      </div>
    </div>
  )
}

export function LabArtwork({
  variant,
  imageUrl,
  alt,
}: {
  variant: LabItem['artworkVariant']
  imageUrl?: string
  alt: string
}) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    )
  }

  return (
    <div className="relative h-full w-full bg-[#0B0D14] flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 320 180" className="h-full w-full" fill="none" aria-hidden="true">
        {variant === 'prompt' && (
          <>
            <rect x="44" y="34" width="232" height="24" rx="6" stroke="#5B7CFA" strokeOpacity="0.45" fill="#5B7CFA" fillOpacity="0.08" />
            <rect x="44" y="74" width="110" height="72" rx="8" stroke="white" strokeOpacity="0.14" />
            <rect x="166" y="74" width="110" height="72" rx="8" stroke="#A78BFA" strokeOpacity="0.45" />
            <line x1="60" y1="96" x2="132" y2="96" stroke="white" strokeOpacity="0.25" />
            <line x1="60" y1="112" x2="120" y2="112" stroke="white" strokeOpacity="0.15" />
            <line x1="182" y1="96" x2="256" y2="96" stroke="#D4C6FF" strokeOpacity="0.65" />
            <line x1="182" y1="112" x2="242" y2="112" stroke="#D4C6FF" strokeOpacity="0.35" />
          </>
        )}
        {variant === 'grid' && (
          <>
            <rect x="40" y="28" width="110" height="124" rx="8" stroke="white" strokeOpacity="0.14" />
            <rect x="166" y="28" width="114" height="56" rx="8" stroke="#5B7CFA" strokeOpacity="0.45" fill="#5B7CFA" fillOpacity="0.08" />
            <rect x="166" y="96" width="52" height="56" rx="8" stroke="white" strokeOpacity="0.16" />
            <rect x="228" y="96" width="52" height="56" rx="8" stroke="white" strokeOpacity="0.16" />
          </>
        )}
        {variant === 'type' && (
          <>
            <text x="160" y="98" textAnchor="middle" fill="#F5F6F8" fontSize="64" fontFamily="Instrument Serif, serif" fontStyle="italic">
              Aa
            </text>
            <line x1="60" y1="118" x2="260" y2="118" stroke="#5B7CFA" strokeOpacity="0.4" />
            <text x="160" y="138" textAnchor="middle" fill="#6B7280" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="3">
              EDITORIAL SCALE
            </text>
          </>
        )}
        {variant === 'layout' && (
          <>
            <circle cx="110" cy="90" r="34" fill="#5B7CFA" fillOpacity="0.16" stroke="#5B7CFA" strokeOpacity="0.5" />
            <circle cx="160" cy="90" r="34" fill="#A78BFA" fillOpacity="0.14" stroke="#A78BFA" strokeOpacity="0.5" />
            <circle cx="210" cy="90" r="34" fill="white" fillOpacity="0.05" stroke="white" strokeOpacity="0.25" />
          </>
        )}
        {variant === 'frame' && (
          <>
            <rect x="114" y="22" width="92" height="136" rx="14" stroke="white" strokeOpacity="0.22" fill="#0F131D" />
            <polygon points="151,76 151,106 177,91" fill="#A78BFA" fillOpacity="0.8" />
            <line x1="130" y1="136" x2="190" y2="136" stroke="#5B7CFA" strokeOpacity="0.6" strokeWidth="2" />
          </>
        )}
        {variant === 'motion' && (
          <>
            <path d="M40 124 C100 124, 120 48, 190 78 C230 96, 250 44, 284 44" stroke="#5B7CFA" strokeWidth="2" strokeLinecap="round" />
            <circle cx="40" cy="124" r="4" fill="#F5F6F8" />
            <circle cx="190" cy="78" r="5" fill="#A78BFA" />
            <circle cx="284" cy="44" r="4" fill="#5B7CFA" />
          </>
        )}
      </svg>
    </div>
  )
}
