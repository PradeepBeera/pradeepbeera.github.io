import { ArrowUp } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 hairline-divider bg-[#050609]/95">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <span className="font-display text-sm font-medium text-white">
            {PORTFOLIO.profile.fullName}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-white/15">
            /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
            {PORTFOLIO.profile.brandStatement}
          </span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6">
          <p className="font-mono text-[11px] text-[#6B7280]">
            © {new Date().getFullYear()} {PORTFOLIO.profile.fullName}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#CBD2DC] transition-all hover:border-[#5B7CFA]/60 hover:text-white hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
