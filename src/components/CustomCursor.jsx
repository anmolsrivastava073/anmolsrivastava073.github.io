import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

// Desktop-only precision monochrome cursor reticle with contextual action labels
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')
  const [hoverInteractive, setHoverInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const rx = useSpring(mx, { stiffness: 280, damping: 28, mass: 0.4 })
  const ry = useSpring(my, { stiffness: 280, damping: 28, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine) and (hover: hover)').matches
    if (!fine) return
    setEnabled(true)

    const onMove = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target
      const labeled = target?.closest?.('[data-cursor]')
      if (labeled) {
        setLabel(labeled.getAttribute('data-cursor') || '')
        setHoverInteractive(true)
      } else {
        setLabel('')
        const interactive = target?.closest?.('a, button, input, textarea, [role="button"]')
        setHoverInteractive(Boolean(interactive))
      }
    }

    const onLeave = () => setVisible(false)
    const onDown = () => {
      setPressed(true)
      setLabel('')
      setHoverInteractive(false)
    }
    const onUp = () => setPressed(false)
    const onClick = () => {
      setLabel('')
      setHoverInteractive(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('click', onClick, true)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('click', onClick, true)
    }
  }, [mx, my, visible])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden="true">
      {/* Crisp center dot */}
      <motion.div
        style={{ x: mx, y: my }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.65 : hoverInteractive ? 0.4 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 -ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] rounded-full bg-white mix-blend-difference"
      />

      {/* Trailing spring ring / contextual pill */}
      <motion.div
        style={{ x: rx, y: ry }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : hoverInteractive ? 42 : 28,
          height: label ? 28 : hoverInteractive ? 42 : 28,
          marginLeft: label ? -38 : hoverInteractive ? -21 : -14,
          marginTop: label ? -14 : hoverInteractive ? -21 : -14,
          scale: pressed ? 0.88 : 1,
          backgroundColor: label ? 'rgba(245, 245, 245, 0.96)' : 'rgba(255, 255, 255, 0)',
          borderColor: label
            ? 'rgba(245, 245, 245, 1)'
            : hoverInteractive
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(255, 255, 255, 0.28)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        <AnimatePresence mode="wait">
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.12 }}
              className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-black whitespace-nowrap"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
