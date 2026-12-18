import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaMagnifyingGlass,
  FaBars,
  FaXmark,
  FaArrowRight,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6'
import { scrollToId, useActiveSection } from '../utils/animations.jsx'
import AnmolLogo from './AnmolLogo.jsx'

const NAV_INDEX = [
  { num: '01', label: 'Index', id: 'hero' },
  { num: '02', label: 'About', id: 'about' },
  { num: '03', label: 'Experience', id: 'experience' },
  { num: '04', label: 'Capabilities', id: 'skills' },
  { num: '05', label: 'Works', id: 'projects' },
  { num: '06', label: 'Telemetry', id: 'contributions' },
  { num: '07', label: 'Credentials', id: 'resume' },
  { num: '08', label: 'Contact', id: 'contact' },
]

const SECTION_IDS = NAV_INDEX.map((n) => n.id)

export default function Navbar({ onOpenCommand }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      {/* Top Floating Editorial Index Header */}
      <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
        <div className="flex h-12 sm:h-13 items-center justify-between rounded-full border border-white/[0.1] bg-[#0c0c0e]/85 px-3.5 sm:px-5 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all">
          {/* Identity & Status */}
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                go('hero')
              }}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <AnmolLogo size="sm" />
              <div className="hidden sm:flex flex-col text-left leading-none">
                <span className="font-sans text-xs font-semibold tracking-tight text-white group-hover:text-[#2997ff] transition-colors">
                  Anmol Srivastava
                </span>
                <span className="text-[10px] font-mono text-[#86868b] tracking-wider mt-0.5">
                  Full Stack · MUJ
                </span>
              </div>
            </a>

            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-white/[0.08]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] text-[#86868b] uppercase tracking-wider">
                Jaipur, IN
              </span>
            </div>
          </div>

          {/* Desktop Numbered Index Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_INDEX.map((item) => {
              const isCurrent = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono transition-all cursor-pointer ${
                    isCurrent
                      ? 'text-white font-semibold'
                      : 'text-[#86868b] hover:text-white'
                  }`}
                >
                  <span className={`text-[9px] ${isCurrent ? 'text-[#2997ff]' : 'text-white/25'}`}>
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/[0.12] bg-white/[0.08]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Quick Tools & Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              title="Search Index (⌘K)"
              className="flex h-7 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 text-[11px] font-mono text-[#86868b] transition-all hover:bg-white/[0.08] hover:text-white cursor-pointer"
            >
              <FaMagnifyingGlass className="h-2.5 w-2.5" />
              <span className="hidden sm:inline">Index</span>
              <kbd className="rounded bg-white/[0.08] px-1 text-[9px] font-mono text-[#a1a1a6]">
                ⌘K
              </kbd>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go('contact')
              }}
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white text-black px-3 py-1 text-xs font-semibold tracking-tight transition-all hover:bg-[#f5f5f7] hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            >
              <span>Connect</span>
              <FaArrowRight className="text-[10px]" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-[#86868b] hover:text-white lg:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {open ? <FaXmark className="h-3.5 w-3.5" /> : <FaBars className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-white/[0.12] bg-[#0c0c0e]/95 p-6 backdrop-blur-3xl lg:hidden shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#2997ff]">
                Portfolio Navigation Index
              </span>
              <span className="font-mono text-[10px] text-[#86868b]">8 Sections</span>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {NAV_INDEX.map((item) => {
                const isCurrent = active === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-white/[0.08] text-white font-semibold'
                        : 'text-[#86868b] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#2997ff]">{item.num}</span>
                      <span>{item.label}</span>
                    </div>
                    {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-[#2997ff]" />}
                  </button>
                )
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-xs text-[#86868b]">Jaipur, India</span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onOpenCommand()
                }}
                className="font-mono text-xs text-[#2997ff] hover:underline"
              >
                Search Index ⌘K
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
