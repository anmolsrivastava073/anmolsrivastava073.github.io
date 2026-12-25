import { useEffect, useRef, useState } from 'react'

const TOTAL_MS = 8200

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

// Measure the exact pixel center and diameter of the real DOM "." inside #hero-dot
function measureRealDot() {
  const dotEl = document.getElementById('hero-dot')
  const wordEl = document.getElementById('hero-word-2')
  if (!dotEl || !wordEl) {
    return { x: window.innerWidth * 0.7, y: window.innerHeight * 0.58, size: 22 }
  }

  const dr = dotEl.getBoundingClientRect()
  const wr = wordEl.getBoundingClientRect()
  const cs = window.getComputedStyle(wordEl)

  const off = document.createElement('canvas')
  const ctx = off.getContext('2d')
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  ctx.textBaseline = 'alphabetic'

  const mw = ctx.measureText('SRIVASTAVA')
  const wordGlyphH = (mw.actualBoundingBoxAscent || 0) + (mw.actualBoundingBoxDescent || 0)
  const wordCenterY = wr.top + wr.height * 0.5
  const baselineY = wordCenterY + wordGlyphH * 0.5 - (mw.actualBoundingBoxDescent || 0)

  const md = ctx.measureText('.')
  const dotAscent = md.actualBoundingBoxAscent || 0
  const dotDescent = md.actualBoundingBoxDescent || 0
  const dotH = dotAscent + dotDescent
  const dotCenterY = baselineY - dotAscent + dotH * 0.5

  // Use the real rendered dot width/height so the moving dot matches 1:1
  const size = Math.max(10, Math.max(dotH, (md.actualBoundingBoxLeft || 0) + (md.actualBoundingBoxRight || 0) || dotH))

  return {
    x: dr.left + dr.width * 0.5,
    y: dotCenterY,
    size,
  }
}

function buildJourneyPath(w, h, tx, ty) {
  const padX = Math.max(52, Math.min(110, w * 0.09))
  const p = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`

  return [
    `M ${p(-48, h * 0.24)}`,
    // Leg 1: Airplane — high graceful S-loop left -> right
    `C ${p(w * 0.2, h * 0.05)}, ${p(w * 0.42, h * 0.3)}, ${p(w * 0.6, h * 0.16)}`,
    `C ${p(w * 0.78, h * 0.02)}, ${p(w - padX * 0.4, h * 0.14)}, ${p(w - padX, h * 0.32)}`,
    // Leg 2: Boat — curving gracefully right -> left on flowing waves
    `C ${p(w - padX * 1.4, h * 0.46)}, ${p(w * 0.68, h * 0.4)}, ${p(w * 0.52, h * 0.56)}`,
    `C ${p(w * 0.36, h * 0.72)}, ${p(w * 0.2, h * 0.52)}, ${p(padX, h * 0.72)}`,
    // Leg 3: Car — curvy rolling sweep left -> right along the bottom
    `C ${p(padX * 0.45, h * 0.84)}, ${p(w * 0.28, h * 0.91)}, ${p(w * 0.5, h * 0.84)}`,
    `C ${p(w * 0.72, h * 0.77)}, ${p(w - padX * 0.6, h * 0.9)}, ${p(w - padX, h * 0.76)}`,
    // Leg 4: Rocket — sweeping upward arc curving right onto exact #hero-dot center
    `C ${p(w - padX * 0.2, h * 0.58)}, ${p(Math.min(w - 28, tx + 150), Math.max(40, ty - 140))}, ${p(tx, ty)}`,
  ].join(' ')
}

function TravelingDot({ active, onLanded }) {
  const [phase, setPhase] = useState('plane') // 'plane' | 'boat' | 'car' | 'rocket' | 'dot'
  const [dotSize, setDotSize] = useState(22)
  const [done, setDone] = useState(false)
  const guidePathRef = useRef(null)
  const activePathRef = useRef(null)
  const moverRef = useRef(null)
  const onLandedRef = useRef(onLanded)

  useEffect(() => {
    onLandedRef.current = onLanded
  }, [onLanded])

  useEffect(() => {
    if (!active) return

    let rafId
    let cancelled = false

    const startJourney = () => {
      if (cancelled) return

      const w = window.innerWidth
      const h = window.innerHeight
      const target = measureRealDot()
      setDotSize(target.size)

      const d = buildJourneyPath(w, h, target.x, target.y)
      const guideEl = guidePathRef.current
      const activeEl = activePathRef.current
      if (!activeEl) return

      if (guideEl) guideEl.setAttribute('d', d)
      activeEl.setAttribute('d', d)

      const totalLen = activeEl.getTotalLength()
      if (!totalLen) return

      const start = performance.now()

      const tick = (now) => {
        if (cancelled) return

        const elapsed = now - start
        const rawU = clamp01(elapsed / TOTAL_MS)
        const u = easeInOutSine(rawU)

        const len = u * totalLen
        const pt = activeEl.getPointAtLength(len)
        const ahead = activeEl.getPointAtLength(Math.min(totalLen, len + 2.5))
        const behind = activeEl.getPointAtLength(Math.max(0, len - 2.5))
        const tangentDeg = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI

        let nextPhase = 'plane'
        let angle = tangentDeg
        let scale = 1.05

        if (u < 0.28) {
          nextPhase = 'plane'
          angle = tangentDeg
        } else if (u < 0.54) {
          nextPhase = 'boat'
          angle = Math.sin(u * Math.PI * 16) * 7
        } else if (u < 0.78) {
          nextPhase = 'car'
          angle = Math.sin(u * Math.PI * 18) * 3
        } else if (u < 0.945) {
          nextPhase = 'rocket'
          angle = tangentDeg
          const rt = (u - 0.78) / 0.165
          scale = 1.06 - rt * 0.18
        } else {
          // Exact 1:1 size dot landing at the exact #hero-dot glyph center
          nextPhase = 'dot'
          angle = 0
          const dt = (u - 0.945) / 0.055
          scale = 1.18 - dt * 0.18
        }

        setPhase((prev) => (prev === nextPhase ? prev : nextPhase))

        if (moverRef.current) {
          moverRef.current.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`
        }

        const trailFade = rawU > 0.88 ? Math.max(0, 1 - (rawU - 0.88) / 0.12) : 1
        activeEl.style.strokeDashoffset = `${(1 - u).toFixed(4)}`
        activeEl.style.strokeOpacity = `${(0.55 * trailFade).toFixed(3)}`
        if (guideEl) {
          guideEl.style.strokeOpacity = `${(0.1 * trailFade).toFixed(3)}`
        }

        if (rawU < 1) {
          rafId = requestAnimationFrame(tick)
        } else {
          onLandedRef.current?.()
          setDone(true)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(startJourney)
      })
    } else {
      requestAnimationFrame(startJourney)
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [active])

  if (!active || done) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" fill="none">
        <path
          ref={guidePathRef}
          stroke="#a1a1aa"
          strokeWidth="1.2"
          strokeDasharray="4 8"
          strokeLinecap="round"
          strokeOpacity="0.1"
        />
        <path
          ref={activePathRef}
          pathLength="1"
          stroke="#6366f1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1"
          strokeDashoffset="1"
          strokeOpacity="0.55"
        />
      </svg>

      <div
        ref={moverRef}
        className="fixed top-0 left-0 will-change-transform drop-shadow-[0_0_12px_rgba(99,102,241,0.55)]"
      >
        {phase === 'plane' && (
          <svg width="42" height="42" viewBox="-24 -24 48 48" fill="none">
            <path
              d="M 18 0 L -14 -11 L -7 0 L -14 11 Z"
              fill="#6366f1"
              stroke="#fafafa"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M 18 0 L -7 0" stroke="#fafafa" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}

        {phase === 'boat' && (
          <svg width="44" height="44" viewBox="-24 -24 48 48" fill="none">
            <path
              d="M -16 4 L 16 4 L 11 12 L -11 12 Z"
              fill="#6366f1"
              stroke="#fafafa"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M -1 4 L -1 -14 L -12 2 Z"
              fill="#fafafa"
              stroke="#fafafa"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M 2 4 L 2 -11 L 12 2 Z"
              fill="#818cf8"
              stroke="#fafafa"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {phase === 'car' && (
          <svg width="46" height="46" viewBox="-24 -24 48 48" fill="none">
            <path
              d="M -17 6 L -15 -1 L -9 -7 L 6 -7 L 12 -1 L 18 0 L 18 6 Z"
              fill="#6366f1"
              stroke="#fafafa"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M -7 -1.5 L -4 -5 L 5 -5 L 8 -1.5 Z" fill="#fafafa" />
            <circle cx="-10" cy="7" r="3.6" fill="#09090b" stroke="#fafafa" strokeWidth="1.6" />
            <circle cx="10" cy="7" r="3.6" fill="#09090b" stroke="#fafafa" strokeWidth="1.6" />
          </svg>
        )}

        {phase === 'rocket' && (
          <svg width="42" height="42" viewBox="-24 -24 48 48" fill="none">
            <path
              d="M 18 0 C 12 -7, 4 -8, -8 -7 L -12 0 L -8 7 C 4 8, 12 7, 18 0 Z"
              fill="#6366f1"
              stroke="#fafafa"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="4" cy="0" r="3" fill="#fafafa" />
            <path d="M -6 -7 L -13 -12 L -11 -4 Z" fill="#fafafa" />
            <path d="M -6 7 L -13 12 L -11 4 Z" fill="#fafafa" />
            <path d="M -12 -3 L -20 0 L -12 3 Z" fill="#fafafa" opacity="0.85" />
          </svg>
        )}

        {phase === 'dot' && (
          <div
            style={{
              width: `${dotSize}px`,
              height: `${dotSize}px`,
              backgroundColor: '#6366f1',
              borderRadius: '2px',
            }}
          />
        )}
      </div>
    </div>
  )
}

export default TravelingDot
