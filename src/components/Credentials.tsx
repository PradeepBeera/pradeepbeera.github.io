import { motion } from 'framer-motion'
import { Award, GraduationCap, Users } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

export function Credentials() {
  return (
    <section id="credentials" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
            06 / Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-white">
            Education &amp; <span className="font-serif italic font-normal text-[#C8D4FF]">learning.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5 editorial-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 text-[#819BFF] mb-6">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Education</span>
              </div>
              <h3 className="font-display text-2xl font-medium leading-snug text-white">
                {PORTFOLIO.education.degree}
              </h3>
              <p className="mt-3 text-base text-[#CBD2DC]">{PORTFOLIO.education.institution}</p>
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B7280]">
              <span>{PORTFOLIO.education.period}</span>
              <span>{PORTFOLIO.education.location}</span>
            </div>
          </motion.div>

          {/* Certifications Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 editorial-card rounded-3xl p-7 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5 text-[#819BFF]">
                <Award className="h-5 w-5" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  Certifications &amp; Learning
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#6B7280]">
                {String(PORTFOLIO.certifications.length).padStart(2, '0')}
              </span>
            </div>

            <ul className="divide-y divide-white/[0.07]">
              {PORTFOLIO.certifications.map((cert) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{cert.title}</p>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">{cert.issuer}</p>
                  </div>
                  {cert.detail && (
                    <span className="w-fit rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#CBD2DC]">
                      {cert.detail}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Leadership & Community */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="lg:col-span-12 editorial-card rounded-3xl p-7 sm:p-8"
          >
            <div className="flex items-center gap-2.5 text-[#A78BFA] mb-6">
              <Users className="h-5 w-5" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                Leadership &amp; Community Activities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PORTFOLIO.leadership.map((item) => (
                <div
                  key={item.role + item.organization}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-display text-sm font-medium text-white">{item.role}</p>
                    <p className="mt-1 font-mono text-[10px] text-[#9CA3AF] leading-relaxed">
                      {item.organization}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#7E8696]">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
