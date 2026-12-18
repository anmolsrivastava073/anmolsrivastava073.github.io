import { useState, useMemo, useEffect, useRef } from 'react'
import {
  FaGithub,
  FaPlay,
  FaPause,
  FaFilter,
} from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { ScrollReveal, CountUp } from '../utils/animations.jsx'
import { getYearAnalytics } from '../utils/githubData.js'
import { rawGitHubData } from '../utils/githubRawData.js'

const CELL_SIZE = 12
const CELL_GAP = 3
const COLUMN_STEP = CELL_SIZE + CELL_GAP
const LEFT_OFFSET = 32

function formatDate(dateStr) {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export default function Contributions() {
  const [activePlatform, setActivePlatform] = useState('github') // 'github' | 'leetcode'
  const [selectedYear, setSelectedYear] = useState('2026')
  const [filterMode, setFilterMode] = useState('all') // 'all' | 'high'
  const [hoveredDay, setHoveredDay] = useState(null)
  const [replayWeek, setReplayWeek] = useState(-1)
  const replayTimerRef = useRef(null)

  const yearAnalytics = useMemo(() => {
    return getYearAnalytics(rawGitHubData.contributions, selectedYear, rawGitHubData.total)
  }, [selectedYear])

  const handleStartReplay = () => {
    if (replayWeek !== -1) {
      clearInterval(replayTimerRef.current)
      setReplayWeek(-1)
      return
    }

    const totalWeeks = yearAnalytics?.weeks?.length || 52
    setReplayWeek(0)

    let current = 0
    replayTimerRef.current = setInterval(() => {
      current += 1
      if (current >= totalWeeks) {
        clearInterval(replayTimerRef.current)
        setReplayWeek(-1)
      } else {
        setReplayWeek(current)
      }
    }, 70)
  }

  useEffect(() => {
    return () => {
      if (replayTimerRef.current) clearInterval(replayTimerRef.current)
    }
  }, [])

  return (
    <section id="contributions" className="relative w-full py-28 sm:py-36 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          {/* Section Supertitle */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#2997ff]">
              06 / Telemetry &amp; Velocity
            </span>
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setActivePlatform('github')}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-mono transition-all cursor-pointer ${
                  activePlatform === 'github'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#86868b] hover:text-white'
                }`}
              >
                <FaGithub className="text-xs" />
                <span>GitHub (2,337)</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePlatform('leetcode')}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-mono transition-all cursor-pointer ${
                  activePlatform === 'leetcode'
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-[#86868b] hover:text-white'
                }`}
              >
                <SiLeetcode className="text-xs text-[#2997ff]" />
                <span>LeetCode</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              2,337 verified commits. Every single day counts.
            </h2>
            <p className="mt-3 text-base text-[#86868b] leading-relaxed">
              Real-world engineering discipline recorded across public repositories, daily commits, and problem solving.
            </p>
          </div>

          {activePlatform === 'github' ? (
            <div className="space-y-8">
              {/* Telemetry Metric Dossier */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0e] p-5">
                  <div className="font-mono text-[10px] text-[#86868b] uppercase tracking-widest">
                    {selectedYear} Commits
                  </div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {yearAnalytics ? <CountUp to={yearAnalytics.total} suffix="" /> : '...'}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#2997ff]">Verified on GitHub</div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0e] p-5">
                  <div className="font-mono text-[10px] text-[#86868b] uppercase tracking-widest">
                    Active Days
                  </div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {yearAnalytics ? <CountUp to={yearAnalytics.activeDays} suffix="" /> : '...'}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#86868b]">&ge; 1 commit per day</div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0e] p-5">
                  <div className="font-mono text-[10px] text-[#86868b] uppercase tracking-widest">
                    Longest Streak
                  </div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {yearAnalytics ? <CountUp to={yearAnalytics.longestStreak} suffix=" Days" /> : '...'}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#86868b]">Continuous shipping</div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0e] p-5">
                  <div className="font-mono text-[10px] text-[#86868b] uppercase tracking-widest">
                    Peak Daily Volume
                  </div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {yearAnalytics ? <CountUp to={yearAnalytics.bestDay.count} suffix=" / day" /> : '...'}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#86868b]">
                    {yearAnalytics?.bestDay?.date ? formatDate(yearAnalytics.bestDay.date) : 'Peak day'}
                  </div>
                </div>
              </div>

              {/* Heatmap Container */}
              <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-8">
                {/* Heatmap Controls Bar */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#86868b] uppercase">Year:</span>
                    {['2026', '2025'].map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setSelectedYear(yr)}
                        className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          selectedYear === yr
                            ? 'bg-white text-black shadow-sm'
                            : 'bg-white/[0.04] text-[#86868b] hover:text-white'
                        }`}
                      >
                        {yr} ({yr === '2026' ? '1,762' : '575'})
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleStartReplay}
                      className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-[#a1a1a6] hover:bg-white/[0.08] hover:text-white transition-all cursor-pointer"
                    >
                      {replayWeek !== -1 ? <FaPause className="text-[10px]" /> : <FaPlay className="text-[10px]" />}
                      <span>{replayWeek !== -1 ? 'Pause Replay' : 'Replay Velocity'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFilterMode((m) => (m === 'all' ? 'high' : 'all'))}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs transition-all cursor-pointer ${
                        filterMode === 'high'
                          ? 'border-[#2997ff]/60 bg-[#2997ff]/10 text-white'
                          : 'border-white/[0.08] bg-white/[0.04] text-[#86868b] hover:text-white'
                      }`}
                    >
                      <FaFilter className="text-[10px]" />
                      <span>{filterMode === 'high' ? 'High Volume (10+)' : 'All Activity'}</span>
                    </button>
                  </div>
                </div>

                {/* Heatmap Grid SVG / Visual */}
                <div className="overflow-x-auto pb-2">
                  <div
                    className="relative select-none"
                    style={{
                      minWidth: yearAnalytics
                        ? `${LEFT_OFFSET + yearAnalytics.weeks.length * COLUMN_STEP}px`
                        : '720px',
                      height: '145px',
                    }}
                  >
                    {/* Month Headers */}
                    {yearAnalytics?.monthHeaders.map((mh, idx) => {
                      const label = mh.name || mh.month
                      const col = mh.weekIndex ?? mh.colIndex ?? 0
                      return (
                        <span
                          key={idx}
                          className="absolute top-0 font-mono text-[10px] uppercase text-[#86868b]"
                          style={{ left: `${LEFT_OFFSET + col * COLUMN_STEP}px` }}
                        >
                          {label}
                        </span>
                      )
                    })}

                    {/* Day Rows (Mon, Wed, Fri) */}
                    <span className="absolute top-[32px] left-0 font-mono text-[9px] text-[#6e6e73]">Mon</span>
                    <span className="absolute top-[62px] left-0 font-mono text-[9px] text-[#6e6e73]">Wed</span>
                    <span className="absolute top-[92px] left-0 font-mono text-[9px] text-[#6e6e73]">Fri</span>

                    {/* Matrix Cells */}
                    <div className="absolute top-6 left-8 flex gap-[3px]">
                      {yearAnalytics?.weeks.map((week, wIdx) => {
                        const isReplaying = replayWeek !== -1 && wIdx <= replayWeek
                        return (
                          <div key={wIdx} className="flex flex-col gap-[3px]">
                            {Array.isArray(week) &&
                              week.map((day, dIdx) => {
                                if (!day) {
                                  return (
                                    <div
                                      key={`empty-${dIdx}`}
                                      className="h-[12px] w-[12px] opacity-0 pointer-events-none"
                                    />
                                  )
                                }

                                const count = day.count || 0
                                const isFiltered = filterMode === 'high' && count < 10

                                let bg = 'bg-white/[0.05]'
                                if (count > 0 && !isFiltered) {
                                  if (count >= 15) bg = 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]'
                                  else if (count >= 10) bg = 'bg-[#2997ff]'
                                  else if (count >= 5) bg = 'bg-[#2997ff]/75'
                                  else bg = 'bg-[#2997ff]/40'
                                }

                                if (replayWeek !== -1 && !isReplaying) {
                                  bg = 'bg-white/[0.03]'
                                }

                                return (
                                  <div
                                    key={day.date}
                                    onMouseEnter={() => setHoveredDay(day)}
                                    onMouseLeave={() => setHoveredDay(null)}
                                    className={`h-[12px] w-[12px] rounded-sm transition-all duration-150 cursor-pointer ${bg} hover:scale-125 hover:z-20`}
                                  />
                                )
                              })}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Heatmap Footer Legend & Hover Details */}
                <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between text-xs font-mono">
                  <div className="text-[#86868b]">
                    {hoveredDay ? (
                      <span className="text-white">
                        <strong className="text-[#2997ff]">{hoveredDay.count || 0} commits</strong> on {formatDate(hoveredDay.date)}
                      </span>
                    ) : (
                      <span>Hover any day in the grid to inspect commits</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-[#86868b]">
                    <span>Less</span>
                    <span className="h-2.5 w-2.5 rounded-sm bg-white/[0.05]" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#2997ff]/40" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#2997ff]/75" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#2997ff]" />
                    <span className="h-2.5 w-2.5 rounded-sm bg-white" />
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* LEETCODE SECTION */
            <div className="rounded-3xl border border-white/[0.1] bg-[#0c0c0e] p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                  <div className="font-mono text-xs text-[#86868b] uppercase">Problems Solved</div>
                  <div className="mt-2 text-4xl font-bold font-mono text-white">318+</div>
                  <div className="mt-1 font-mono text-xs text-emerald-400">Easy · Medium · Hard</div>
                </div>

                <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                  <div className="font-mono text-xs text-[#86868b] uppercase">Contest Rating</div>
                  <div className="mt-2 text-4xl font-bold font-mono text-white">1,745</div>
                  <div className="mt-1 font-mono text-xs text-[#2997ff]">Competitive Ranking</div>
                </div>

                <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                  <div className="font-mono text-xs text-[#86868b] uppercase">Global Percentile</div>
                  <div className="mt-2 text-4xl font-bold font-mono text-white">Top 16.5%</div>
                  <div className="mt-1 font-mono text-xs text-[#a1a1a6]">Worldwide Contestants</div>
                </div>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  )
}
