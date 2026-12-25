import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Clean unified timeline (ms):
// 0..1450    -> particles assemble directly onto exact DOM "ANMOL / SRIVASTAVA."
// 1450..1900 -> locked crisp hold (interactive mouse ripple)
// 1900..2550 -> dark backdrop fades to transparent revealing the exact real DOM <h1>
//               underneath while particles fade out — zero shift, zero disappear
const ASSEMBLE_END = 1450
const HOLD_END = 1900
const MERGE_DURATION = 650
const EXIT_TIME = HOLD_END + MERGE_DURATION

// Draw text whose visual bounding box midpoint matches the DOM element's exact box midpoint
function drawFittedText(ctx, text, el, color, overrideBaselineY) {
  if (!el) return null
  const rect = el.getBoundingClientRect()
  const cs = window.getComputedStyle(el)
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const m = ctx.measureText(text)
  const glyphHeight = (m.actualBoundingBoxAscent || 0) + (m.actualBoundingBoxDescent || 0)
  const boxCenterX = rect.left + rect.width * 0.5
  const boxCenterY = rect.top + rect.height * 0.5
  const baselineY =
    overrideBaselineY !== undefined && overrideBaselineY !== null
      ? overrideBaselineY
      : boxCenterY + glyphHeight * 0.5 - (m.actualBoundingBoxDescent || 0)
  ctx.fillStyle = color
  ctx.fillText(text, boxCenterX, baselineY)
  return baselineY
}

function Preloader({ onDone }) {
  const canvasRef = useRef(null)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  // Lock scroll during preloader
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let rafId
    let cancelled = false
    let finished = false
    let cleanupListeners = () => {}

    const init = () => {
      if (cancelled) return

      const w = window.innerWidth
      const h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const line1El = document.getElementById('hero-line-1')
      const word2El = document.getElementById('hero-word-2')
      const dotEl = document.getElementById('hero-dot')

      const off = document.createElement('canvas')
      off.width = w
      off.height = h
      const octx = off.getContext('2d')

      if (line1El && word2El && dotEl) {
        drawFittedText(octx, 'ANMOL', line1El, '#f5f5f5')
        const line2Baseline = drawFittedText(octx, 'SRIVASTAVA', word2El, '#b8b8be')
        drawFittedText(octx, '.', dotEl, '#6366f1', line2Baseline)
      } else {
        const fontSize = Math.min(Math.max(w * 0.11, 38), 148)
        const lh = fontSize * 0.92
        octx.font = `900 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`
        octx.textAlign = 'center'
        octx.textBaseline = 'middle'
        octx.fillStyle = '#f5f5f5'
        octx.fillText('ANMOL', w * 0.5, h * 0.5 - lh * 0.5)
        octx.fillStyle = '#b8b8be'
        octx.fillText('SRIVASTAVA', w * 0.5, h * 0.5 + lh * 0.5)
      }

      const isMobile = w < 640
      const imgData = octx.getImageData(0, 0, w, h).data
      const gap = isMobile ? 4 : w < 1100 ? 5 : 6
      const particles = []
      const cx = w * 0.5
      const cy = h * 0.5

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const i = (y * w + x) * 4
          if (imgData[i + 3] < 140) continue

          const r = imgData[i]
          const b = imgData[i + 2]
          const isAccent = b - r > 40

          const angle = Math.random() * Math.PI * 2
          const dist = Math.max(w, h) * (0.28 + Math.random() * 0.42)

          particles.push({
            tx: x,
            ty: y,
            x: cx + Math.cos(angle) * dist,
            y: cy + Math.sin(angle) * dist,
            vx: 0,
            vy: 0,
            size: isAccent ? 2.1 + Math.random() * 0.8 : 1.3 + Math.random() * 1.15,
            isAccent,
            shade: y < cy ? 245 : 184 + Math.round(Math.random() * 18),
            delay: Math.random() * 200,
          })
        }
      }

      const dustCount = isMobile ? 35 : 75
      const dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: 0.7 + Math.random() * 1.0,
        alpha: 0.1 + Math.random() * 0.18,
      }))

      const pointer = { x: -9999, y: -9999, active: false }
      const onMove = (e) => {
        pointer.x = e.clientX
        pointer.y = e.clientY
        pointer.active = true
      }
      const onLeave = () => {
        pointer.active = false
      }
      window.addEventListener('mousemove', onMove, { passive: true })
      document.addEventListener('mouseleave', onLeave)
      cleanupListeners = () => {
        window.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseleave', onLeave)
      }

      const start = performance.now()

      const render = (now) => {
        if (cancelled) return
        const elapsed = now - start
        const merging = elapsed >= HOLD_END
        const mergeT = merging ? Math.min(1, (elapsed - HOLD_END) / MERGE_DURATION) : 0

        ctx.clearRect(0, 0, w, h)

        const bgAlpha = Math.max(0, 1 - Math.pow(mergeT, 1.35))
        if (bgAlpha > 0.005) {
          ctx.fillStyle = `rgba(5, 5, 7, ${bgAlpha})`
          ctx.fillRect(0, 0, w, h)
        }

        const dustFade = Math.max(0, 1 - mergeT * 1.4)
        if (dustFade > 0.01) {
          for (let i = 0; i < dust.length; i++) {
            const d = dust[i]
            d.x += d.vx
            d.y += d.vy
            if (d.x < 0) d.x = w
            if (d.x > w) d.x = 0
            if (d.y < 0) d.y = h
            if (d.y > h) d.y = 0
            ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * dustFade})`
            ctx.beginPath()
            ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2)
            ctx.fill()
          }
        }

        const particleAlpha = merging ? Math.max(0, 1 - mergeT * 1.1) : Math.min(1, elapsed / 320)

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]

          if (elapsed > p.delay) {
            const pull = merging ? 0.34 : elapsed < ASSEMBLE_END ? 0.13 : 0.22
            p.vx += (p.tx - p.x) * pull
            p.vy += (p.ty - p.y) * pull

            if (pointer.active && !merging) {
              const dx = p.x - pointer.x
              const dy = p.y - pointer.y
              const distSq = dx * dx + dy * dy
              const maxR = 80
              if (distSq < maxR * maxR && distSq > 1) {
                const dist = Math.sqrt(distSq)
                const force = (1 - dist / maxR) * 6.5
                p.vx += (dx / dist) * force
                p.vy += (dy / dist) * force
              }
            }

            p.vx *= 0.76
            p.vy *= 0.76
          }

          p.x += p.vx
          p.y += p.vy

          if (particleAlpha > 0.01) {
            if (p.isAccent) {
              ctx.fillStyle = `rgba(99, 102, 241, ${particleAlpha})`
            } else {
              ctx.fillStyle = `rgba(${p.shade}, ${p.shade}, ${p.shade}, ${particleAlpha * 0.94})`
            }
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2)
            ctx.fill()
          }
        }

        if (elapsed >= EXIT_TIME && !finished) {
          finished = true
          onDoneRef.current()
          return
        }

        rafId = requestAnimationFrame(render)
      }

      rafId = requestAnimationFrame(render)
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(init)
      })
    } else {
      requestAnimationFrame(init)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      cleanupListeners()
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="fixed inset-0 z-[100] bg-transparent overflow-hidden select-none"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      <button
        type="button"
        onClick={() => onDoneRef.current()}
        className="absolute bottom-6 right-6 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
      >
        Skip &rarr;
      </button>
    </motion.div>
  )
}

export default Preloader
