import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaDownload,
  FaEye,
  FaXmark,
  FaChevronLeft,
  FaChevronRight,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6'
import { ScrollReveal } from '../utils/animations.jsx'

const RESUME = { img: '/photos/anmolfinalres.png', title: 'Curriculum Vitae — Anmol Srivastava', issuer: 'Official Engineering Document' }

const certDetails = [
<<<<<<< Updated upstream
  { img: '/photos/ibmjava.png', title: 'IBM Java Developer Professional Certification', issuer: 'IBM' },
  { img: '/photos/googleaicert.png', title: 'Google AI Professional Certification', issuer: 'Google' },
  { img: '/photos/npteljava.png', title: 'Programming in Java', issuer: 'NPTEL' },
  { img: '/photos/npteldsa.png', title: 'Data Structures Algorithms using Java', issuer: 'NPTEL' },
  { img: '/photos/jscert.png', title: 'JavaScript Basics', issuer: 'HackerRank' },
  { img: '/photos/genai.png', title: 'Generative AI & LLMs', issuer: 'Coursera' },
  { img: '/photos/sqlcert.png', title: 'SQL & Relational Databases', issuer: 'HackerRank' },
  { img: '/photos/pythoncert.png', title: 'Python Programming', issuer: 'HackerRank' },
  { img: '/photos/javacert.png', title: 'Core Java Programming', issuer: 'HackerRank' },
  { img: '/photos/jvcert.png', title: 'Java Development', issuer: 'Heriot Watt University' },
  { img: '/photos/jvoops.png', title: 'Object-Oriented Programming in Java', issuer: 'Codio' },
=======
  { num: '01', img: '/photos/ibmjava.png', title: 'IBM Java Developer Professional Certification', issuer: 'IBM', domain: 'Java Development' },
  { num: '02', img: '/photos/googleaicert.png', title: 'Google AI Professional Certification', issuer: 'Google', domain: 'Artificial Intelligence' },
  { num: '03', img: '/photos/npteldsa.png', title: 'Data Structures & Algorithms using Java', issuer: 'NPTEL', domain: 'Algorithms & Core Java' },
  { num: '04', img: '/photos/jscert.png', title: 'JavaScript Basics Certification', issuer: 'HackerRank', domain: 'Web Engineering' },
  { num: '05', img: '/photos/genai.png', title: 'Generative AI & Large Language Models', issuer: 'Coursera', domain: 'AI Architecture' },
  { num: '06', img: '/photos/sqlcert.png', title: 'SQL & Relational Databases', issuer: 'HackerRank', domain: 'Database Systems' },
  { num: '07', img: '/photos/pythoncert.png', title: 'Python Programming', issuer: 'HackerRank', domain: 'Scripting & Pipelines' },
  { num: '08', img: '/photos/javacert.png', title: 'Core Java Programming', issuer: 'HackerRank', domain: 'Enterprise Java' },
  { num: '09', img: '/photos/jvcert.png', title: 'Java Development', issuer: 'Heriot Watt University', domain: 'Software Architecture' },
  { num: '10', img: '/photos/jvoops.png', title: 'Object-Oriented Programming in Java', issuer: 'Codio', domain: 'Software Paradigms' },
>>>>>>> Stashed changes
]

const gallery = [RESUME, ...certDetails]

export default function Resume() {
  const [index, setIndex] = useState(null)
  const isOpen = index !== null

  const close = useCallback(() => {
    setIndex(null)
  }, [])

  const step = useCallback(
    (d) => {
      setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length))
    },
    []
  )

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, close, step])

  const current = isOpen ? gallery[index] : null

  return (
    <section id="resume" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              07 / Credentials &amp; Documentation
            </span>
            <span className="font-mono text-xs text-[#86868b]">
              Curriculum Vitae &middot; 9 Verified Certifications
            </span>
          </div>

<<<<<<< Updated upstream
          <div className="overflow-hidden py-1 [container-type:inline-size]">
            <motion.div
              className="flex w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: certDetails.length * 4, ease: 'linear', repeat: Infinity }}
            >
              {[...certDetails, ...certDetails].map((cert, index) => (
                <div
                  key={index}
                  aria-hidden={index >= certDetails.length}
                  className="shrink-0 pr-4 w-[calc((100cqw+1rem)/2)] sm:w-[calc((100cqw+1rem)/3)] lg:w-[calc((100cqw+1rem)/4)]"
                >
                  <div
                    onClick={() => openModal(cert.img, cert.title)}
                    className="p-3 rounded-lg bg-[#121215] border border-zinc-800 hover:border-indigo-500/60 transition-colors cursor-pointer group flex flex-col justify-between h-full"
                  >
                    <div className="relative aspect-[4/3] rounded overflow-hidden bg-white p-2 flex items-center justify-center mb-3">
                      <img
                        src={cert.img}
                        className="w-full h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                        alt={cert.title}
                      />
                      <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-2 py-1 rounded bg-zinc-950 text-indigo-400 font-mono text-[10px] font-bold border border-indigo-500/40">
                          VIEW
                        </span>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-bold text-xs text-zinc-200 group-hover:text-indigo-400 transition-colors line-clamp-1">
                        {cert.title}
                      </h5>
                      <div className="text-[10px] font-mono text-zinc-500 mt-1">
                        {cert.issuer}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

=======
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Verified engineering credentials &amp; official documentation.
            </h2>
          </div>

          {/* CV Action Banner */}
          <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-10 mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#2997ff]">
                Primary Engineering Dossier
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Curriculum Vitae (2026 Edition)
              </h3>
              <p className="text-xs sm:text-sm text-[#86868b] leading-relaxed">
                Complete timeline of software development projects, academic history at Manipal University Jaipur, verified skill matrix, and community roles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIndex(0)}
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs font-semibold tracking-tight hover:bg-[#f5f5f7] transition-all cursor-pointer shadow-md"
              >
                <FaEye className="text-xs" />
                <span>Inspect Resume</span>
              </button>

              <a
                href="/photos/AnmolResume.docx"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-mono text-[#86868b] hover:text-white hover:border-white/[0.25] transition-all cursor-pointer"
              >
                <FaDownload className="text-xs" />
                <span>Download .DOCX</span>
              </a>
            </div>
          </div>

          {/* EDITORIAL CREDENTIALS ARCHIVE INDEX (No promotional cards!) */}
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.1] pb-3 mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
                Verified Certification Registry
              </span>
              <span className="font-mono text-[11px] text-[#86868b]">9 Certified Records</span>
            </div>

            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
              {certDetails.map((cert, i) => (
                <div
                  key={cert.title}
                  onClick={() => setIndex(i + 1)}
                  className="py-4.5 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-white/[0.02] px-3 sm:px-4 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs text-[#2997ff] font-semibold shrink-0">
                      {cert.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#2997ff] transition-colors truncate">
                        {cert.title}
                      </div>
                      <div className="font-mono text-[11px] text-[#86868b]">
                        {cert.issuer} &middot; {cert.domain}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className="font-mono text-[10px] text-[#86868b] uppercase tracking-wider hidden md:inline">
                      Verified Certificate
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#2997ff] group-hover:underline">
                      <span>View</span>
                      <FaArrowUpRightFromSquare className="text-[9px]" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Lightbox Document Viewer */}
          <AnimatePresence>
            {isOpen && current && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-2xl"
                onClick={close}
              >
                <div
                  className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0c0c0e] p-6 shadow-2xl flex flex-col justify-between"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Header Strip */}
                  <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold tracking-tight text-white">{current.title}</h4>
                      {current.issuer && (
                        <p className="text-xs text-[#2997ff] font-mono tracking-wider uppercase mt-0.5">{current.issuer}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={close}
                      className="rounded-full p-2 text-[#86868b] hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
                    >
                      <FaXmark className="text-lg" />
                    </button>
                  </div>

                  {/* Main Image View */}
                  <div className="max-h-[66vh] overflow-auto rounded-2xl bg-black/60 p-4 flex items-center justify-center">
                    <img
                      src={current.img}
                      alt={current.title}
                      className="max-h-[60vh] w-auto rounded-lg object-contain shadow-2xl"
                    />
                  </div>

                  {/* Footer Controls */}
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/[0.08]">
                    <div className="text-xs font-mono text-[#86868b]">
                      Record {index + 1} of {gallery.length}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        className="rounded-full border border-white/[0.1] bg-white/[0.04] p-2.5 text-white hover:bg-white/[0.1] transition-all cursor-pointer"
                      >
                        <FaChevronLeft className="text-xs" />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        className="rounded-full border border-white/[0.1] bg-white/[0.04] p-2.5 text-white hover:bg-white/[0.1] transition-all cursor-pointer"
                      >
                        <FaChevronRight className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollReveal>
>>>>>>> Stashed changes
      </div>
    </section>
  )
}
