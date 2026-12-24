import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

const EASE = [0.22, 1, 0.36, 1] as const

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  website: string // honeypot anti-spam field
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function Contact() {
  const { social } = PORTFOLIO
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'copied'>('idle')
  const [feedbackMsg, setFeedbackMsg] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {}
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject.'
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please share a short message.'
    }
    return next
  }

  const buildFormattedMessage = () =>
    `Hi Pradeep,\n\n${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Honeypot check — silently ignore automated bots
    if (form.website.trim().length > 0) return

    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      setStatus('error')
      setFeedbackMsg('Please fix the highlighted fields before sending.')
      return
    }

    setStatus('sending')
    setFeedbackMsg('')

    try {
      const response = await fetch(social.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Portfolio Inquiry: ${form.subject.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean | string
        message?: string
      }

      if (response.ok && data.success !== false && data.success !== 'false') {
        setStatus('sent')
        setFeedbackMsg(
          'Message sent! If this is the very first submission on your live domain, check pradeepbeera87@gmail.com to click FormSubmit’s one-time activation link.',
        )
        setForm({ name: '', email: '', subject: '', message: '', website: '' })
        return
      }

      throw new Error(data.message || `Server returned status ${response.status}.`)
    } catch (err) {
      const isLocal =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      const isFormSubmit = social.contactFormEndpoint.includes('formsubmit.co')
      const detail = err instanceof Error && err.message ? err.message : ''

      setStatus('error')
      if (detail.toLowerCase().includes('activation')) {
        setFeedbackMsg(
          `One-time setup needed: ${detail} Check your inbox (and Spam/Promotions) for the email from FormSubmit, click "Activate Form", then try sending again.`,
        )
      } else if (isLocal && isFormSubmit) {
        setFeedbackMsg(
          `FormSubmit blocks or cannot verify requests from http://localhost${detail ? ` (${detail})` : ''}. It activates once deployed on a live https:// domain (GitHub Pages / Vercel / Netlify).`,
        )
      } else {
        setFeedbackMsg(
          detail
            ? `Could not send directly: ${detail} You can copy your draft or open your email app below.`
            : `Could not send directly right now. Please copy your draft or email ${social.email} directly.`,
        )
      }
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleCopyDraft = async () => {
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length > 0) {
      setStatus('error')
      setFeedbackMsg('Please fill out all fields before copying the draft.')
      return
    }
    try {
      await navigator.clipboard.writeText(
        `To: ${social.email}\nSubject: ${form.subject.trim()}\n\n${buildFormattedMessage()}`,
      )
      setStatus('copied')
      setFeedbackMsg('Draft copied to your clipboard.')
    } catch {
      setStatus('error')
      setFeedbackMsg('Could not access clipboard. Please email directly.')
    }
  }

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key !== 'website' && errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
    if (status === 'error' || status === 'copied' || status === 'sent') {
      setStatus('idle')
      setFeedbackMsg('')
    }
  }

  const mailtoHref = `mailto:${encodeURIComponent(social.email)}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(buildFormattedMessage())}`

  return (
    <section id="contact" className="relative py-16 sm:py-22 hairline-divider">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: EASE }}
            className="min-w-0 lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#819BFF] mb-3">
                07 / Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-[#C8D4FF]">meaningful.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] max-w-[40ch]">
                Open to software, AI/LLM, and creative collaborations.
              </p>

              {/* Direct contact list (no phone number — kept private as requested) */}
              <div className="mt-8 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0B0D13]/80 px-4 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-[#819BFF] shrink-0" />
                    <a
                      href={`mailto:${social.email}`}
                      className="text-sm text-white truncate hover:text-[#C8D4FF] transition-colors"
                    >
                      {social.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#9CA3AF] hover:border-white/25 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0B0D13]/80 px-4 py-3.5 text-sm text-[#9CA3AF]">
                  <MapPin className="h-4 w-4 text-[#819BFF] shrink-0" />
                  <span>{social.location}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white hover:border-[#5B7CFA]/50 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3 w-3 text-[#6B7280]" />
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white hover:border-[#5B7CFA]/50 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 text-[#6B7280]" />
              </a>

              <a
                href={social.busyfree}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/35 bg-[#A78BFA]/[0.08] px-4 py-2 text-xs font-medium text-[#D4C6FF] hover:border-[#A78BFA]/60 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                BusyFree
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>

          {/* Right live contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="editorial-card rounded-3xl p-6 sm:p-8 space-y-4"
            >
              {/* Hidden honeypot for spam protection */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => updateField('website', e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <p className="font-display text-lg font-medium text-white">Send a message</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#819BFF]">
                  Direct to inbox
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#CBD2DC] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#07080B]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#4B5563] transition-colors focus:outline-none focus:border-[#5B7CFA] ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#CBD2DC] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#07080B]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#4B5563] transition-colors focus:outline-none focus:border-[#5B7CFA] ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#CBD2DC] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  placeholder="Role, project, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#07080B]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#4B5563] transition-colors focus:outline-none focus:border-[#5B7CFA] ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#CBD2DC] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell me about what you have in mind..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-xl border bg-[#07080B]/80 px-4 py-2.5 text-sm text-white placeholder:text-[#4B5563] transition-colors focus:outline-none focus:border-[#5B7CFA] ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-6 py-2.5 text-sm font-medium text-[#07080B] transition-all hover:bg-white disabled:opacity-60 cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.07] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5 text-[#819BFF]" />
                  Copy Draft
                </button>
              </div>

              {/* Status Feedback */}
              {status === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-200"
                >
                  {feedbackMsg}
                </div>
              )}
              {status === 'copied' && (
                <div
                  role="status"
                  className="rounded-xl border border-[#5B7CFA]/40 bg-[#5B7CFA]/10 px-4 py-3 text-xs text-[#C8D4FF]"
                >
                  {feedbackMsg}
                </div>
              )}
              {status === 'error' && feedbackMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200 space-y-2.5"
                >
                  <p>{feedbackMsg}</p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/30 bg-rose-400/10 px-3 py-1 font-medium text-rose-100 hover:bg-rose-400/20 transition-colors"
                  >
                    <Mail className="h-3 w-3" />
                    Open in Email App instead
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
