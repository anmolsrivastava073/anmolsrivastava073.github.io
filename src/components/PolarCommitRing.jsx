import { useMemo, useState, useEffect, useRef } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa6'
import { rawGitHubData } from '../utils/githubRawData'

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

function formatDate(str) {
  if (!str) return ''
  try {
    return new Date(`${str}T00:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return str
  }
}

// Original 365-day Polar Radial GitHub Commit Sonar Ring
// Every single real day radiates outward like an interstellar pulsar dial
export default function PolarCommitRing({ year, replayTrigger, contributions, totalByYear }) {
  const [hovered, setHovered] = useState(null)
  const [sweepIdx, setSweepIdx] = useState(-1)
  const timerRef = useRef(null)

  const sourceContributions = contributions ?? rawGitHubData.contributions ?? []
  const sourceTotal = totalByYear ?? rawGitHubData.total ?? {}

  const days = useMemo(() => {
    return sourceContributions
      .filter((d) => d.date?.startsWith(String(year)))
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [sourceContributions, year])

  const maxCount = useMemo(
    () => Math.max(1, ...days.map((d) => Number(d.count) || 0)),
    [days]
  )

  const yearTotal = sourceTotal?.[year] ?? days.reduce((s, d) => s + (d.count || 0), 0)

  const startSweep = () => {
    if (sweepIdx !== -1) {
      clearInterval(timerRef.current)
      setSweepIdx(-1)
      return
    }
    setSweepIdx(0)
    let cur = 0
    timerRef.current = setInterval(() => {
      cur += 4
      if (cur >= days.length) {
        clearInterval(timerRef.current)
        setSweepIdx(-1)
      } else {
        setSweepIdx(cur)
      }
    }, 18)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  useEffect(() => {
    setSweepIdx(-1)
    setHovered(null)
  }, [year, replayTrigger])

  const SIZE = 460
  const CX = SIZE / 2
  const CY = SIZE / 2
  const INNER_R = 118
  const MAX_LEN = 74

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative w-full max-w-[440px] aspect-square">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full select-none overflow-visible">
          {/* Outer reference compass circles */}
          <circle cx={CX} cy={CY} r={INNER_R - 4} fill="none" stroke="rgba(244,244,240,0.14)" strokeWidth="0.75" />
          <circle cx={CX} cy={CY} r={INNER_R + MAX_LEN * 0.5} fill="none" stroke="rgba(244,244,240,0.06)" strokeWidth="0.6" strokeDasharray="2 5" />
          <circle cx={CX} cy={CY} r={INNER_R + MAX_LEN + 8} fill="none" stroke="rgba(244,244,240,0.12)" strokeWidth="0.75" />

          {/* Month labels around perimeter */}
          {MONTHS.map((m, mi) => {
            const ang = (mi / 12) * Math.PI * 2 - Math.PI / 2
            const r = INNER_R + MAX_LEN + 24
            const tx = CX + Math.cos(ang) * r
            const ty = CY + Math.sin(ang) * r
            return (
              <text
                key={m}
                x={tx}
                y={ty}
                textAnchor="middle"
                dominantBaseline="central"
                fill="rgba(163,163,158,0.65)"
                style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, letterSpacing: '0.14em' }}
              >
                {m}
              </text>
            )
          })}

          {/* 365 radial commit spikes */}
          {days.map((day, idx) => {
            const count = Number(day.count) || 0
            const ang = (idx / Math.max(1, days.length)) * Math.PI * 2 - Math.PI / 2
            const isSwept = sweepIdx === -1 || idx <= sweepIdx
            // Log compression keeps smaller active days visible alongside 196-commit peak days!
            const ratio = count > 0 ? Math.log1p(count) / Math.log1p(maxCount) : 0
            const len = count > 0 && isSwept ? 6 + ratio * (MAX_LEN - 6) : 3
            const x1 = CX + Math.cos(ang) * INNER_R
            const y1 = CY + Math.sin(ang) * INNER_R
            const x2 = CX + Math.cos(ang) * (INNER_R + len)
            const y2 = CY + Math.sin(ang) * (INNER_R + len)
            const isHov = hovered?.date === day.date

            const stroke =
              count === 0 || !isSwept
                ? 'rgba(244,244,240,0.09)'
                : isHov
                ? '#FFFFFF'
                : count >= 15
                ? 'rgba(255,255,255,0.96)'
                : count >= 8
                ? 'rgba(244,244,240,0.7)'
                : 'rgba(244,244,240,0.4)'

            return (
              <line
                key={day.date}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={stroke}
                strokeWidth={isHov ? 2.6 : count > 0 ? 1.55 : 0.8}
                strokeLinecap="round"
                onMouseEnter={() => setHovered(day)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer transition-[stroke] duration-100"
              />
            )
          })}
        </svg>

        {/* Center Live Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            {hovered ? formatDate(hovered.date) : `YEAR ${year}`}
          </span>
          <span className="mt-1 font-sans text-4xl sm:text-5xl font-light tracking-tighter text-zinc-100 tabular-nums leading-none">
            {hovered ? (hovered.count || 0).toLocaleString() : yearTotal.toLocaleString()}
          </span>
          <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
            {hovered ? 'commits' : 'total commits'}
          </span>

          <button
            type="button"
            onClick={startSweep}
            className="pointer-events-auto mt-4 inline-flex items-center gap-1.5 border border-zinc-700 bg-[#09090b]/90 px-3 py-1 rounded font-mono text-[9px] uppercase tracking-widest text-zinc-400 hover:border-indigo-500 hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {sweepIdx !== -1 ? <FaPause className="text-[8px]" /> : <FaPlay className="text-[8px]" />}
            <span>{sweepIdx !== -1 ? 'Stop' : 'Sweep'}</span>
          </button>
        </div>
      </div>

      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        Hover any radial spoke to inspect daily volume
      </span>
    </div>
  )
}
