import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { PORTFOLIO, type ProjectCategory, type ProjectItem } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'
import { ProjectModal } from './ProjectModal'

const EASE = [0.22, 1, 0.36, 1] as const

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack', 'Web App', 'Internship']

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  const filtered =
    filter === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-9"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
            04 / Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
            Selected <span className="font-serif italic font-normal text-[#C8D4FF]">work.</span>
          </h2>
        </motion.div>

        {/* Category Filter */}
        <div
          className="flex flex-wrap items-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter projects"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors border cursor-pointer ${
                  active
                    ? 'text-[#07080B] border-transparent'
                    : 'border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/25'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#F5F6F8]"
                  />
                )}
                {cat}
              </button>
            )
          })}
        </div>

        {/* Project Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                className="group editorial-card rounded-3xl overflow-hidden flex flex-col"
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="relative block overflow-hidden text-left border-b border-white/[0.07] aspect-[16/10] cursor-pointer"
                >
                  <ProjectArtwork
                    variant={project.artworkVariant}
                    imageUrl={project.imageUrl}
                    alt={project.title}
                  />
                  {/* Authenticity pill */}
                  <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#07080B]/75 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
                    {project.authenticity}
                  </span>
                </button>

                {/* Copy */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#819BFF]">
                        {project.index} · {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6B7280]">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-[#C8D4FF] transition-colors">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-[#CBD2DC]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="rounded-md px-2 py-1 font-mono text-[10px] text-[#6B7280]">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white transition-colors hover:text-[#819BFF]"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9CA3AF] hover:text-white transition-colors"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B7280]">
                        No public link yet
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Verified GitHub Repository Index */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-20 border-t border-white/[0.08] pt-12"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#819BFF] mb-2">
                GitHub Archive
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                Additional repositories from <span className="font-serif italic text-[#C8D4FF]">@PradeepBeera</span>
              </h3>
            </div>
            <a
              href={PORTFOLIO.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF] hover:text-white transition-colors"
            >
              Visit GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PORTFOLIO.githubIndex.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0D13]/70 p-5 transition-all hover:border-[#5B7CFA]/45 hover:bg-[#0E111A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280]">
                      {repo.tag}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#819BFF]" />
                  </div>
                  <p className="font-mono text-xs text-white break-all">{repo.name}</p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#8B93A1]">{repo.note}</p>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Case Study Drawer / Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
