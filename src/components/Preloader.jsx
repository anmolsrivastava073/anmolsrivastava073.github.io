import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    // Check if already loaded in this session to respect repeat visits
    if (typeof window !== 'undefined' && sessionStorage.getItem('anmol_portfolio_loaded')) {
      onComplete?.()
      return
    }

    const startTime = performance.now()
    const duration = 900 // 900ms crisp, non-annoying reveal

    let animId
    const step = (now) => {
      const elapsed = now - startTime
      const p = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(p)

      if (p < 100) {
        animId = requestAnimationFrame(step)
      } else {
        setTimeout(() => {
          setIsExiting(true)
          try {
            sessionStorage.setItem('anmol_portfolio_loaded', 'true')
          } catch {
            // ignore
          }
          setTimeout(() => {
            onComplete?.()
          }, 280)
        }, 100)
      }
    }

    animId = requestAnimationFrame(step)

    const onKey = (e) => {
      if (e.key === 'Escape') onComplete?.()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('keydown', onKey)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#060608] p-8 sm:p-12 lg:p-16 text-[#f5f5f7] select-none"
        >
          {/* Top metadata */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#86868b]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Anmol Srivastava</span>
            </div>
            <button
              type="button"
              onClick={() => onComplete?.()}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Skip [ESC]
            </button>
          </div>

          {/* Center editorial mark */}
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widest text-[#2997ff] mb-4">
              Portfolio &amp; Selected Works
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-none">
              Systems, Web &amp; Architecture<span className="text-[#2997ff]">.</span>
            </h1>
          </div>

          {/* Bottom hairline progress & telemetry */}
          <div className="w-full">
            <div className="flex items-center justify-between font-mono text-xs text-[#86868b] mb-3">
              <span>Jaipur, India · 2026</span>
              <span className="text-[#f5f5f7] font-semibold">{progress}%</span>
            </div>
            <div className="relative h-[2px] w-full overflow-hidden bg-white/[0.08]">
              <div
                className="h-full bg-gradient-to-r from-[#2997ff] via-white to-[#2997ff] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
