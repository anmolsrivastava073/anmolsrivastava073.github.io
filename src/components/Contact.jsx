import { useState } from 'react'
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaPaperPlane,
  FaCopy,
  FaCheck,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from 'react-icons/fa6'
import { SiSubstack } from 'react-icons/si'
import { ScrollReveal } from '../utils/animations.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const email = 'anmolsrivastava073@gmail.com'
  const phone = '+91 91404 05676'
  const location = 'Jaipur, Rajasthan, India'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('https://formspree.io/f/mkgvndga', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
      } else {
        alert(`Something went wrong. Please email directly at ${email}`)
      }
    } catch {
      alert(`Unable to send message. Please email directly at ${email}`)
    } finally {
      setLoading(false)
    }
  }

  const socialLinks = [
    { icon: FaGithub, link: 'https://github.com/anmolsrivastava073', name: 'GitHub' },
    { icon: FaLinkedin, link: 'https://linkedin.com/in/anmol-srivastava-46430727a', name: 'LinkedIn' },
    { icon: FaXTwitter, link: 'https://x.com/anmol_sriv073', name: 'Twitter' },
    { icon: FaInstagram, link: 'https://instagram.com/anmol_sriv.073', name: 'Instagram' },
    { icon: SiSubstack, link: 'https://substack.com/@anmolsriv073', name: 'Substack' },
  ]

  return (
    <section id="contact" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              08 / Communication &amp; Dispatch
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              Inquiries &middot; Opportunities &middot; Dialogue
            </span>
          </div>

          {/* Large Headline */}
          <div className="max-w-4xl mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Got a project idea, an opportunity, or want to talk about tech?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#86868b] leading-relaxed">
              My inbox is always open. I read every message &mdash; seriously, I do.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Dossier & Communication Coordinates */}
            <div className="lg:col-span-5 space-y-8">
              {/* Primary Direct Channel */}
              <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-7 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2997ff]">
                    Direct Channel
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-bold text-white tracking-tight break-all">
                  {email}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold hover:bg-[#f5f5f7] transition-all cursor-pointer shadow-md"
                  >
                    {copied ? (
                      <>
                        <FaCheck className="text-xs text-black" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <FaCopy className="text-xs text-black" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-mono text-[#86868b] hover:text-white transition-all cursor-pointer"
                  >
                    <FaEnvelope className="text-xs" />
                    <span>Open Mail Client</span>
                  </a>
                </div>
              </div>

              {/* Coordinates List */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-2 border-b border-white/[0.06]">
                  <span className="text-[#86868b] flex items-center gap-2">
                    <FaPhone className="text-[#2997ff]" />
                    <span>Telephone</span>
                  </span>
                  <a href={`tel:${phone}`} className="text-white hover:text-[#2997ff] transition-colors">
                    {phone}
                  </a>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-white/[0.06]">
                  <span className="text-[#86868b] flex items-center gap-2">
                    <FaLocationDot className="text-[#2997ff]" />
                    <span>Base Coordinate</span>
                  </span>
                  <span className="text-white">{location}</span>
                </div>
              </div>

              {/* Social Channels Flow */}
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-[#86868b] mb-3">
                  Public Channels &amp; Profiles
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((s) => {
                    const Icon = s.icon
                    return (
                      <a
                        key={s.name}
                        href={s.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-mono text-[#a1a1a6] hover:border-white/[0.25] hover:text-white transition-colors"
                      >
                        <Icon className="text-xs text-[#2997ff]" />
                        <span>{s.name}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Clean Dispatch Interface */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-7 sm:p-10">
                <div className="mb-6 border-b border-white/[0.08] pb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Send a Direct Dispatch
                  </h3>
                  <p className="mt-1 text-xs text-[#86868b]">
                    Delivers directly to Anmol&rsquo;s verified inbox via secure transmission.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <FaCheck className="text-lg" />
                    </div>
                    <h4 className="text-xl font-bold text-white">Message Dispatched Successfully</h4>
                    <p className="text-xs sm:text-sm text-[#86868b] max-w-sm mx-auto">
                      Thank you for reaching out. Anmol will review your message and reply promptly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 font-mono text-xs text-[#2997ff] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#86868b] mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full rounded-2xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#6e6e73] outline-none transition-all focus:border-[#2997ff] focus:bg-black/60"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#86868b] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full rounded-2xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#6e6e73] outline-none transition-all focus:border-[#2997ff] focus:bg-black/60"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#86868b] mb-1.5">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project, idea, or just say hello..."
                        className="w-full rounded-2xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#6e6e73] outline-none transition-all focus:border-[#2997ff] focus:bg-black/60 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white text-black py-3.5 text-xs font-bold tracking-tight transition-all hover:bg-[#f5f5f7] active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-lg"
                    >
                      {loading ? (
                        <span>Transmitting...</span>
                      ) : (
                        <>
                          <FaPaperPlane className="text-xs" />
                          <span>Dispatch Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
