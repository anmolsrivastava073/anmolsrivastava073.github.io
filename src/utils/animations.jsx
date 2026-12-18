import { useEffect, useState, useRef } from 'react'
import { motion, animate, useInView } from 'framer-motion'

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export function useActiveSection(ids = []) {
  const [active, setActive] = useState(ids[0] || '')

  useEffect(() => {
    if (!ids.length) return

    let ticking = false
    const updateActive = () => {
      ticking = false
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight

      if (docHeight - scrollBottom <= 40) {
        setActive(ids[ids.length - 1])
        return
      }

      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= 160) {
          current = id
        } else {
          break
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}

// Apple Editorial Section Header — No Childish Numbers
export function SectionHeader({ badge, title, sub, children }) {
  return (
    <div className="mb-14 flex flex-col gap-4 border-b border-white/[0.08] pb-8 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        {badge && (
          <div className="mb-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#2997ff]">
              {badge}
            </span>
          </div>
        )}

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>

        {sub && (
          <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-[#86868b]">
            {sub}
          </p>
        )}
      </div>

      {children && <div className="shrink-0">{children}</div>}
    </div>
  )
}

// Smooth entrance animation
export function ScrollReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function CountUp({ to, duration = 1.4, suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setVal(Math.floor(latest)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}
