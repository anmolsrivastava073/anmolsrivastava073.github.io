import { useEffect, useRef, useState } from 'react'

// Sculptural 3D monochrome particle portrait with Sobel edge-contour weighting
// Built from /photos/anmol.jpeg — face, glasses & silhouette emerge cleanly like andreysol.in
export default function ParticlePortrait() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const [mode, setMode] = useState('particles') // 'particles' | 'photo'
  const [ready, setReady] = useState(false)
  const modeRef = useRef(mode)
  modeRef.current = mode

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = '/photos/anmol.jpeg'

    let rafId
    let particles = []
    let cw = 420
    let ch = 500
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -9999, y: -9999, nx: 0, ny: 0, tnx: 0, tny: 0, active: false }

    const buildParticles = () => {
      const rect = container.getBoundingClientRect()
      cw = Math.max(260, Math.round(rect.width))
      ch = Math.max(320, Math.round(rect.height))

      canvas.width = cw * dpr
      canvas.height = ch * dpr
      canvas.style.width = `${cw}px`
      canvas.style.height = `${ch}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (!img.complete || img.naturalWidth === 0) return

      const cols = cw < 340 ? 64 : 88
      const rows = Math.round(cols * (ch / cw))
      const off = document.createElement('canvas')
      const octx = off.getContext('2d')
      off.width = cols
      off.height = rows

      // Crop cleanly onto Anmol's head & upper shoulders
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const targetAspect = cw / ch
      let sh = ih * 0.56
      let sw = sh * targetAspect
      if (sw > iw * 0.62) {
        sw = iw * 0.62
        sh = sw / targetAspect
      }
      const sx = Math.max(0, iw * 0.44 - sw * 0.5)
      const sy = Math.max(0, ih * 0.095)

      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)
      const rgba = octx.getImageData(0, 0, cols, rows).data

      // Precompute tone-mapped grayscale buffer (muting leafy green background)
      const gray = new Float32Array(cols * rows)
      for (let i = 0; i < cols * rows; i++) {
        const r = rgba[i * 4]
        const g = rgba[i * 4 + 1]
        const b = rgba[i * 4 + 2]
        let lum = (0.37 * r + 0.46 * g + 0.17 * b) / 255
        const greenExcess = Math.max(0, (g - Math.max(r, b)) / 255)
        lum = Math.max(0, lum - greenExcess * 0.8)
        // Soft highlight compression so sunlight never blows out
        gray[i] = lum / (0.64 + lum * 0.62)
      }

      // Compute Sobel gradient magnitude for crisp glasses/jaw/hairline contours
      const edge = new Float32Array(cols * rows)
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const tl = gray[(y - 1) * cols + (x - 1)]
          const tc = gray[(y - 1) * cols + x]
          const tr = gray[(y - 1) * cols + (x + 1)]
          const ml = gray[y * cols + (x - 1)]
          const mr = gray[y * cols + (x + 1)]
          const bl = gray[(y + 1) * cols + (x - 1)]
          const bc = gray[(y + 1) * cols + x]
          const br = gray[(y + 1) * cols + (x + 1)]
          const gx = -tl + tr - 2 * ml + 2 * mr - bl + br
          const gy = -tl - 2 * tc - tr + bl + 2 * bc + br
          edge[y * cols + x] = Math.min(1, Math.sqrt(gx * gx + gy * gy) * 1.4)
        }
      }

      const stepX = cw / cols
      const stepY = ch / rows
      const next = []

      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const idx = y * cols + x
          const nx = (x / cols - 0.5) / 0.47
          const ny = (y / rows - 0.52) / 0.5
          const dist = Math.sqrt(nx * nx + ny * ny)
          if (dist > 1.0) continue

          const mask = Math.max(0, 1 - Math.pow(Math.max(0, dist - 0.46) / 0.54, 1.85))
          const lum = gray[idx]
          const ed = edge[idx]

          // Combine soft form luminance with sharp Sobel contour boost
          const v = Math.min(1, lum * 0.68 + ed * 0.58) * mask
          if (v < 0.085) continue

          // Slight sub-pixel jitter breaks rigid grid feel into organic sculpture
          const jx = (Math.random() - 0.5) * stepX * 0.28
          const jy = (Math.random() - 0.5) * stepY * 0.28
          const bx = (x + 0.5) * stepX + jx
          const by = (y + 0.5) * stepY + jy
          const bz = (lum * 0.7 + ed * 0.3 - 0.3) * 62

          next.push({
            bx,
            by,
            bz,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            v,
            ed,
            radius: 0.44 + v * 0.72 + ed * 0.28,
            phase: Math.random() * Math.PI * 2,
          })
        }
      }

      particles = next
      setReady(true)
    }

    const onLoad = () => buildParticles()
    img.addEventListener('load', onLoad)
    if (img.complete && img.naturalWidth > 0) buildParticles()

    const onResize = () => buildParticles()
    window.addEventListener('resize', onResize, { passive: true })

    const onMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.tnx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.tny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      pointer.active = true
    }

    const onLeave = () => {
      pointer.active = false
      pointer.tnx = 0
      pointer.tny = 0
      pointer.x = -9999
      pointer.y = -9999
    }

    container.addEventListener('mousemove', onMove)
    container.addEventListener('mouseleave', onLeave)

    let time = 0
    const render = () => {
      time += 0.014
      pointer.nx += (pointer.tnx - pointer.nx) * 0.075
      pointer.ny += (pointer.tny - pointer.ny) * 0.075

      ctx.clearRect(0, 0, cw, ch)

      if (modeRef.current === 'particles' && particles.length > 0) {
        const cx = cw * 0.5
        const cy = ch * 0.5
        const rotY = pointer.nx * 0.22 + Math.sin(time * 0.52) * 0.032
        const rotX = -pointer.ny * 0.14 + Math.cos(time * 0.42) * 0.022
        const cosY = Math.cos(rotY)
        const sinY = Math.sin(rotY)
        const cosX = Math.cos(rotX)
        const sinX = Math.sin(rotX)

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const pz = p.bz + Math.sin(time + p.phase) * 2.1

          const rx0 = p.bx - cx
          const ry0 = p.by - cy
          const x1 = rx0 * cosY - pz * sinY
          const z1 = rx0 * sinY + pz * cosY
          const y2 = ry0 * cosX - z1 * sinX
          const z2 = ry0 * sinX + z1 * cosX

          const perspective = 560 / (560 - z2)
          const tx = cx + x1 * perspective
          const ty = cy + y2 * perspective

          p.vx += (tx - p.x) * 0.16
          p.vy += (ty - p.y) * 0.16

          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distSq = dx * dx + dy * dy
            const maxR = 72
            if (distSq < maxR * maxR && distSq > 1) {
              const dist = Math.sqrt(distSq)
              const force = (1 - dist / maxR) * 6.8
              p.vx += (dx / dist) * force
              p.vy += (dy / dist) * force
            }
          }

          p.vx *= 0.72
          p.vy *= 0.72
          p.x += p.vx
          p.y += p.vy

          const alpha = Math.min(0.86, 0.12 + p.v * 0.62 + p.ed * 0.18)
          const shade = Math.round(182 + p.v * 68)
          ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade - 2}, ${alpha})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius * (0.8 + 0.2 * perspective), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(rafId)
      img.removeEventListener('load', onLoad)
      window.removeEventListener('resize', onResize)
      container.removeEventListener('mousemove', onMove)
      container.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        data-cursor={mode === 'particles' ? 'WARP' : 'PLATE'}
        className="relative aspect-[4/5] w-full overflow-hidden border border-hair bg-pure select-none"
      >
        {/* Subtle monochrome base portrait (full opacity in Photo mode) */}
        <img
          src="/photos/anmol.jpeg"
          alt="Anmol Srivastava portrait"
          className={`absolute inset-0 h-full w-full object-cover object-[44%_16%] grayscale contrast-[1.08] brightness-[0.86] transition-opacity duration-500 ${
            mode === 'photo' ? 'opacity-100' : 'opacity-[0.34]'
          }`}
        />

        {/* Sobel edge-enhanced 3D particle canvas */}
        <canvas
          ref={canvasRef}
          className={`relative z-10 h-full w-full transition-opacity duration-500 ${
            mode === 'particles' && ready ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Radial studio vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, transparent 38%, rgba(0,0,0,0.94) 98%)',
          }}
        />

        {/* Minimal corner markers */}
        <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-30 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-silver/80">
          <span>FIG 01 · Portrait</span>
          <span className="tabular-nums">26.84° N, 75.56° E</span>
        </div>

        {/* Bottom caption & view toggle */}
        <div className="absolute bottom-3.5 left-4 right-4 z-30 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-silver/65">
            {mode === 'particles' ? 'Edge-field · Move cursor' : 'Monochrome plate'}
          </span>

          <div className="inline-flex border border-hair-strong bg-pure/85 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setMode('particles')}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                mode === 'particles'
                  ? 'bg-bone text-pure font-medium'
                  : 'text-silver hover:text-bone'
              }`}
            >
              Field
            </button>
            <button
              type="button"
              onClick={() => setMode('photo')}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer border-l border-hair-strong ${
                mode === 'photo'
                  ? 'bg-bone text-pure font-medium'
                  : 'text-silver hover:text-bone'
              }`}
            >
              Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
