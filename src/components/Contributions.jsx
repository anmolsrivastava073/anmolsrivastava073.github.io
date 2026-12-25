import { useState, useEffect, useMemo } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { fetchGitHubContributions, calculateAnalytics } from '../utils/githubData'
import PolarCommitRing from './PolarCommitRing'

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', '']

// Heatmap sizing in px. Cells, day labels and month labels all use these, so they stay aligned.
const CELL = 14
const GAP = 4
const COLUMN = CELL + GAP

const LEETCODE_URL = 'https://leetcode.com/u/Anmol_Srivastava073/'
const LEETCODE_CARD = 'https://leetcard.jacoblin.cool/Anmol_Srivastava073?theme=dark&font=Inter&ext=heatmap'

const LEVELS = [
  'bg-[#161b22] border border-zinc-800/40',
  'bg-[#0e4429] border border-[#238636]/60',
  'bg-[#006d32] border border-[#26a641]/70',
  'bg-[#26a641] border border-[#39d353]',
  'bg-[#39d353] border border-[#7bfca8] shadow-[0_0_6px_rgba(57,211,83,0.4)]',
]

const getCellColor = (count) => {
  if (!count) return LEVELS[0]
  if (count <= 2) return LEVELS[1]
  if (count <= 9) return LEVELS[2]
  if (count <= 24) return LEVELS[3]
  return LEVELS[4]
}

// Parse as local time so the date never shifts by a day
const toDate = (date) => new Date(`${date}T00:00:00`)

function getMonthHeaders(weeks) {
  const headers = []
  let lastMonth = -1
  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find((d) => d !== null)
    if (!firstValidDay) return
    const month = toDate(firstValidDay.date).getMonth()
    if (month !== lastMonth) {
      headers.push({ name: MONTH_NAMES[month], weekIndex })
      lastMonth = month
    }
  })
  // Drop a label if the next one is too close and would overlap it
  return headers.filter((h, i) => !headers[i + 1] || headers[i + 1].weekIndex - h.weekIndex >= 2)
}

function Contributions() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hoveredDay, setHoveredDay] = useState(null)
  const [selectedYear, setSelectedYear] = useState('2026')
  const [githubView, setGithubView] = useState('heatmap')
  const [activePlatform, setActivePlatform] = useState('github')
  const [leetcodeFailed, setLeetcodeFailed] = useState(false)

  useEffect(() => {
    let isMounted = true
    async function loadData() {
      try {
        const result = await fetchGitHubContributions('anmolsrivastava073')
        if (isMounted) setData(result)
      } catch (error) {
        console.error('Could not load GitHub contributions', error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    loadData()
    return () => {
      isMounted = false
    }
  }, [])

  const weeks = useMemo(() => {
    if (!data) return []
    const yearFiltered = data.rawContributions.filter((c) => c.date.startsWith(selectedYear))
    return calculateAnalytics(yearFiltered, data.totalByYear)?.weeks ?? []
  }, [data, selectedYear])

  const monthHeaders = getMonthHeaders(weeks)
  const isGitHub = activePlatform === 'github'

  const tabClass = (active) =>
    `flex items-center gap-2 px-4 py-2 text-xs font-mono rounded-md border transition-colors ${
      active
        ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm border-zinc-700'
        : 'border-transparent text-zinc-500 hover:text-zinc-300'
    }`

  return (
    <section id="contributions" className="py-24 px-6 border-t border-zinc-800 bg-base">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">
              Activity
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-6">
              Contributions so far
            </h2>

            {/* Platform Toggle */}
            <div className="inline-flex items-center gap-2 bg-[#121215] p-1.5 rounded-lg border border-zinc-800">
              <button onClick={() => setActivePlatform('github')} className={tabClass(isGitHub)}>
                <FaGithub className="text-sm" />
                GitHub
              </button>
              <button onClick={() => setActivePlatform('leetcode')} className={tabClass(!isGitHub)}>
                <SiLeetcode className="text-sm text-yellow-500" />
                LeetCode
              </button>
            </div>
          </div>

          <a
            href={isGitHub ? 'https://github.com/anmolsrivastava073' : LEETCODE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors mb-2"
          >
            {isGitHub ? (
              <FaGithub className="text-sm" />
            ) : (
              <SiLeetcode className="text-sm text-yellow-500" />
            )}
            <span>{isGitHub ? '@anmolsrivastava073' : '@Anmol_Srivastava073'}</span>
            <span>&rarr;</span>
          </a>
        </div>

        {/* Content Container */}
        {isGitHub ? (
          <div className="p-6 rounded-xl bg-[#121215] border border-zinc-800 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-800">
              <div className="text-xs text-zinc-400 font-mono">Public commit history</div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-zinc-800">
                  {[
                    { id: 'heatmap', label: 'Heatmap' },
                    { id: 'ring', label: 'Sonar Ring' },
                  ].map((view) => (
                    <button
                      key={view.id}
                      onClick={() => setGithubView(view.id)}
                      className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                        githubView === view.id
                          ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {view.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 bg-[#09090b] p-1 rounded-lg border border-zinc-800">
                  {['2026', '2025'].map((year) => (
                    <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                        selectedYear === year
                          ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-sm'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {loading ? (
              <p className="py-12 text-center text-xs text-zinc-500 font-mono">Loading contributions...</p>
            ) : githubView === 'ring' ? (
              <div className="py-4">
                <PolarCommitRing
                  year={selectedYear}
                  contributions={data?.rawContributions}
                  totalByYear={data?.totalByYear}
                />
              </div>
            ) : weeks.length === 0 ? (
              <p className="py-12 text-center text-xs text-zinc-500 font-mono">
                Contributions could not be loaded right now.
              </p>
            ) : (
              <div className="overflow-x-auto pb-2 scrollbar-thin">
                <div className="w-max mx-auto p-1">

                  {/* Month Headers */}
                  <div
                    className="relative h-4 mb-2 ml-9 text-[11px] text-zinc-500 font-mono"
                    style={{ width: weeks.length * COLUMN - GAP }}
                  >
                    {monthHeaders.map((m) => (
                      <span key={m.weekIndex} className="absolute top-0" style={{ left: m.weekIndex * COLUMN }}>
                        {m.name}
                      </span>
                    ))}
                  </div>

                  <div className="flex">
                    {/* Day Labels */}
                    <div className="w-9 flex flex-col text-[10px] text-zinc-600 select-none font-mono" style={{ gap: GAP }}>
                      {DAY_LABELS.map((day, idx) => (
                        <div key={idx} style={{ height: CELL, lineHeight: `${CELL}px` }}>{day}</div>
                      ))}
                    </div>

                    <div className="flex" style={{ gap: GAP }}>
                      {weeks.map((week, weekIdx) => (
                        <div key={weekIdx} className="flex flex-col" style={{ gap: GAP }}>
                          {week.map((day, dayIdx) =>
                            day ? (
                              <div
                                key={day.date}
                                onMouseEnter={() => setHoveredDay(day)}
                                onMouseLeave={() => setHoveredDay(null)}
                                style={{ width: CELL, height: CELL }}
                                className={`rounded-[2px] cursor-pointer transition-transform duration-100 hover:scale-125 hover:ring-2 hover:ring-white ${getCellColor(day.count)}`}
                              />
                            ) : (
                              <div key={`empty-${dayIdx}`} style={{ width: CELL, height: CELL }} />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Footer with Tooltip and Legend */}
            <div className="mt-5 pt-3 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
              <div className="min-h-5 flex items-center">
                {hoveredDay ? (
                  <div className="text-zinc-200 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-emerald-400">
                      {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                    </span>
                    <span>on</span>
                    <span className="text-zinc-300 font-medium">
                      {toDate(hoveredDay.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                ) : (
                  <span>Hover over any square to see contribution details</span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {LEVELS.map((level) => (
                  <span key={level} className={`w-3 h-3 rounded-[2px] ${level}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-[#121215] border border-zinc-800 shadow-lg">
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-zinc-800">
              <div className="text-xs text-zinc-400 font-mono flex items-center gap-2">
                <SiLeetcode className="text-yellow-500" />
                <span>LeetCode Activity Heatmap</span>
              </div>
              <div className="text-xs text-zinc-500 font-mono">Past 52 weeks</div>
            </div>

            {/* Whole card at its own aspect ratio, no cropping */}
            {leetcodeFailed ? (
              <p className="py-12 text-center text-xs text-zinc-500 font-mono">
                The LeetCode card could not be loaded right now.
              </p>
            ) : (
              <img
                src={LEETCODE_CARD}
                alt="LeetCode stats and heatmap for Anmol_Srivastava073"
                onError={() => setLeetcodeFailed(true)}
                className="block w-full max-w-[600px] h-auto mx-auto"
              />
            )}

            <div className="mt-5 pt-3 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
              <span>Live graph synced with LeetCode profile</span>
              <a
                href={LEETCODE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-yellow-500 hover:text-yellow-400 hover:underline transition-colors"
              >
                View full stats &rarr;
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}

export default Contributions
