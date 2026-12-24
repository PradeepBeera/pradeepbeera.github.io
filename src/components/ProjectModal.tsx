import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github, Info, X } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

const EASE = [0.22, 1, 0.36, 1] as const

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0B0D13] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Sticky modal top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0B0D13]/90 backdrop-blur-xl px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#819BFF]">{project.index}</span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CBD2DC]">
                  {project.authenticity}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#9CA3AF] transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Artwork Header */}
            <div className="aspect-[16/8.2] w-full overflow-hidden border-b border-white/[0.08]">
              <ProjectArtwork
                variant={project.artworkVariant}
                imageUrl={project.imageUrl}
                alt={project.title}
              />
            </div>

            {/* Body */}
            <div className="px-6 py-8 sm:px-10 sm:py-10 space-y-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B7280] mb-2">
                  {project.category} · {project.period}
                  {project.organization ? ` · ${project.organization}` : ''}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-[#9CA3AF]">{project.subtitle}</p>
              </div>

              {/* Action Links */}
              {(project.githubUrl || project.secondaryGithubUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-5 py-2.5 text-xs font-medium text-[#07080B] transition-all hover:bg-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View GitHub Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.secondaryGithubUrl && (
                    <a
                      href={project.secondaryGithubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.06]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#819BFF]" />
                      Related Repo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#5B7CFA]/50 bg-[#5B7CFA]/10 px-5 py-2.5 text-xs font-medium text-[#C8D4FF] transition-all hover:bg-[#5B7CFA]/20"
                    >
                      Live Preview
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}

              {/* Architecture Flow Strip */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#07080B]/70 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280] mb-4">
                  Conceptual Flow
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {project.architectureNodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-2 sm:gap-3">
                      <span className="rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-white/90">
                        {node}
                      </span>
                      {i < project.architectureNodes.length - 1 && (
                        <span aria-hidden="true" className="text-[#5B7CFA] font-mono text-xs">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Overview & Problem */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-medium uppercase tracking-[0.12em] text-white mb-2.5">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A8B0BD]">{project.overview}</p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-medium uppercase tracking-[0.12em] text-white mb-2.5">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A8B0BD]">{project.problem}</p>
                </div>
              </div>

              {/* Approach & Learnings */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-white/[0.08] pt-7">
                <div>
                  <h4 className="font-display text-sm font-medium uppercase tracking-[0.12em] text-white mb-3">
                    Technical Approach
                  </h4>
                  <ul className="space-y-2.5">
                    {project.approach.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD2DC]">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#5B7CFA]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-sm font-medium uppercase tracking-[0.12em] text-white mb-3">
                    Key Learnings
                  </h4>
                  <ul className="space-y-2.5">
                    {project.learnings.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD2DC]">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack */}
              <div className="border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7280] mb-3">
                  Tools &amp; Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#E5E7EB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.disclosureNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs text-[#9CA3AF]">
                  <Info className="h-4 w-4 shrink-0 text-[#819BFF] mt-0.5" />
                  <span>{project.disclosureNote}</span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
