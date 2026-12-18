// Accurate GitHub contributions data for anmolsrivastava073
import { rawGitHubData } from './githubRawData.js'

export async function fetchGitHubContributions(username = 'anmolsrivastava073') {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 3500)

    const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}`, {
      signal: controller.signal,
    })
    clearTimeout(timeoutId)

    if (response.ok) {
      const data = await response.json()
      if (data && data.contributions && data.contributions.length > 0) {
        return processContributionData(data.contributions, data.total)
      }
    }
  } catch (error) {
    // Silently fallback to authentic verified dataset
  }

  return processContributionData(rawGitHubData.contributions, rawGitHubData.total)
}

export function processContributionData(contributions, totalByYear = {}) {
  if (!contributions || contributions.length === 0) {
    return { rawContributions: [], totalByYear }
  }

  const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date))
  return {
    rawContributions: sorted,
    totalByYear,
  }
}

export function getYearAnalytics(allContributions, year = '2026', totalByYear = {}) {
  const filtered = (allContributions || []).filter((c) => c.date.startsWith(String(year)))
  const sorted = [...filtered].sort((a, b) => a.date.localeCompare(b.date))

  if (sorted.length === 0) {
    return {
      year,
      weeks: [],
      monthHeaders: [],
      total: totalByYear[year] || 0,
      activeDays: 0,
      bestDay: { count: 0, date: '' },
      longestStreak: 0,
    }
  }

  // Parse start day of week for the first day (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const [fy, fm, fd] = sorted[0].date.split('-').map(Number)
  const startDay = new Date(fy, fm - 1, fd).getDay()

  const weeks = []
  let currentWeek = []

  // Pre-pad first week
  for (let i = 0; i < startDay; i++) {
    currentWeek.push(null)
  }

  let totalCommits = 0
  let activeDays = 0
  let bestDay = { count: 0, date: '' }
  let currentStreak = 0
  let longestStreak = 0

  const monthHeaders = []
  let lastMonth = -1
  const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  sorted.forEach((day) => {
    const count = Number(day.count) || 0
    totalCommits += count
    if (count > 0) {
      activeDays += 1
      currentStreak += 1
      if (currentStreak > longestStreak) longestStreak = currentStreak
      if (count > bestDay.count) {
        bestDay = { count, date: day.date }
      }
    } else {
      currentStreak = 0
    }

    // Determine level from count
    let level = 0
    if (count >= 25) level = 4
    else if (count >= 10) level = 3
    else if (count >= 3) level = 2
    else if (count >= 1) level = 1

    const [y, m] = day.date.split('-').map(Number)
    if (m !== lastMonth) {
      monthHeaders.push({
        name: MONTH_NAMES[m - 1],
        monthIndex: m - 1,
        weekIndex: weeks.length,
      })
      lastMonth = m
    }

    currentWeek.push({
      date: day.date,
      count,
      level,
    })

    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  })

  // Post-pad final week
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null)
    }
    weeks.push(currentWeek)
  }

  return {
    year,
    weeks,
    monthHeaders,
    total: totalByYear[year] !== undefined ? totalByYear[year] : totalCommits,
    activeDays,
    bestDay,
    longestStreak,
  }
}
