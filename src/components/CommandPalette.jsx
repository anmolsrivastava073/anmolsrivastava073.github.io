import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaMagnifyingGlass,
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaFilePdf,
  FaEnvelope,
  FaCode,
  FaUser,
  FaBriefcase,
  FaLaptopCode,
  FaChartLine,
  FaCheck,
} from 'react-icons/fa6'
import { scrollToId } from '../utils/animations.jsx'

const ACTIONS = [
  { id: 'about', title: 'About Anmol', category: 'Navigation', icon: FaUser, run: () => scrollToId('about') },
  { id: 'experience', title: 'Experience & Leadership', category: 'Navigation', icon: FaBriefcase, run: () => scrollToId('experience') },
  { id: 'skills', title: 'Capabilities & Tech Specs', category: 'Navigation', icon: FaCode, run: () => scrollToId('skills') },
  { id: 'contributions', title: 'GitHub & Telemetry', category: 'Navigation', icon: FaChartLine, run: () => scrollToId('contributions') },
  { id: 'projects', title: 'Flagship Applications', category: 'Navigation', icon: FaLaptopCode, run: () => scrollToId('projects') },
  { id: 'resume', title: 'Credentials & Documentation', category: 'Navigation', icon: FaFilePdf, run: () => scrollToId('resume') },
  { id: 'contact', title: 'Direct Collaboration', category: 'Navigation', icon: FaEnvelope, run: () => scrollToId('contact') },
  { id: 'dl-resume', title: 'Download Resume (.docx)', category: 'Actions', icon: FaFilePdf, run: () => window.open('/photos/AnmolResume.docx', '_blank') },
  { id: 'copy-email', title: 'Copy Email Address', category: 'Actions', icon: FaEnvelope, isCopy: true },
  { id: 'github', title: 'Open GitHub Profile', category: 'Social', icon: FaGithub, run: () => window.open('https://github.com/anmolsrivastava073', '_blank') },
  { id: 'linkedin', title: 'Open LinkedIn Profile', category: 'Social', icon: FaLinkedin, run: () => window.open('https://linkedin.com/in/anmol-srivastava-46430727a', '_blank') },
]

export default function CommandPalette({ open, setOpen }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [toast, setToast] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  const filtered = ACTIONS.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  )

  const trigger = async (item) => {
    if (item.isCopy) {
      try {
        await navigator.clipboard.writeText('anmolsrivastava073@gmail.com')
        setToast('Copied anmolsrivastava073@gmail.com to clipboard')
        setTimeout(() => setToast(''), 2400)
      } catch (e) {
        console.error(e)
      }
      setOpen(false)
      return
    }
    item.run?.()
    setOpen(false)
  }

  useEffect(() => {
    const onNav = (e) => {
      if (!open) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((p) => (filtered.length ? (p + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((p) => (filtered.length ? (p - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        trigger(filtered[selectedIndex])
      }
    }
    window.addEventListener('keydown', onNav)
    return () => window.removeEventListener('keydown', onNav)
  }, [open, filtered, selectedIndex])

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[10vh] sm:pt-[15vh]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="apple-card relative z-10 w-full max-w-lg overflow-hidden rounded-3xl text-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Spotlight search"
            >
              {/* Apple Spotlight Search Input Bar */}
              <div className="flex items-center gap-3.5 border-b border-white/[0.08] bg-black/40 px-6 py-4.5">
                <FaMagnifyingGlass className="shrink-0 text-sm text-[#2997ff]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setSelectedIndex(0)
                  }}
                  placeholder="Search applications, telemetry, or jump to section..."
                  className="w-full bg-transparent text-sm font-medium text-white placeholder:text-[#6e6e73] focus:outline-none"
                />
                <kbd className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono font-medium text-[#86868b]">
                  ESC
                </kbd>
              </div>

              {/* Action List */}
              <div className="max-h-[50vh] divide-y divide-white/[0.04] overflow-y-auto p-2 sm:max-h-[340px]">
                {filtered.length === 0 ? (
                  <div className="py-12 text-center text-xs font-mono text-[#86868b]">
                    No matching results found.
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const Icon = item.icon
                    const active = idx === selectedIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => trigger(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3.5 rounded-2xl px-4 py-3 text-left transition-all ${
                          active
                            ? 'bg-white text-black font-semibold'
                            : 'text-[#f5f5f7] hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Icon className={`shrink-0 text-xs ${active ? 'text-black' : 'text-[#2997ff]'}`} />
                          <span className="truncate text-sm">{item.title}</span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                            active ? 'bg-black/10 text-black' : 'bg-white/[0.04] text-[#86868b] border border-white/[0.08]'
                          }`}>
                            {item.category}
                          </span>
                          <FaArrowRight className={`text-[10px] ${active ? 'opacity-100' : 'opacity-0'}`} />
                        </div>
                      </button>
                    )
                  })
                )}
              </div>

              {/* Apple Footer Keybind Bar */}
              <div className="flex items-center justify-between bg-black/40 px-6 py-3 text-xs font-mono text-[#86868b] border-t border-white/[0.08]">
                <span>Navigate with ↑↓ · Select with Enter</span>
                <span className="font-semibold text-[#2997ff]">⌘K</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Apple Toast Pill */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed inset-x-4 bottom-5 z-[98] flex items-center justify-center gap-2.5 rounded-full border border-white/[0.12] bg-[#161617]/95 px-5 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-2xl sm:inset-x-auto sm:bottom-8 sm:right-8"
          >
            <FaCheck className="shrink-0 text-[#2997ff]" />
            <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
