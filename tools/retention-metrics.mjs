// Weekly aggregates; the browser sends no stable ID or individual timestamps.
const DAY = 86400000
const WEEK = 7 * DAY
const FIRST_WEEK = Date.parse('2026-12-21T00:00:00Z')
const LOOKBACK_WEEKS = 12

export function cohortWeeks(now = Date.now()) {
  const date = new Date(now)
  date.setUTCHours(0, 0, 0, 0)
  const monday = date.getTime() - ((date.getUTCDay() + 6) % 7) * DAY
  const result = []
  for (let start = monday; start >= FIRST_WEEK && result.length < LOOKBACK_WEEKS; start -= WEEK) {
    result.push(start)
  }
  return result.reverse()
}

function rate(first, count, mature) {
  // A missing counter is unknown, and lost writes can cause inconsistent counts.
  return mature && Number.isInteger(first) && first > 0 &&
    Number.isInteger(count) && count >= 0 && count <= first ? count / first : null
}

export async function readRetention(readCounter, now = Date.now()) {
  const cohorts = []
  for (const start of cohortWeeks(now)) {
    const week = new Date(start).toISOString().slice(0, 10)
    const key = 'ret_' + week.replaceAll('-', '')
    const first = await readCounter(key + '_first')
    const return7 = await readCounter(key + '_return7')
    const repeat30 = await readCounter(key + '_repeat30')
    // Every member of the cohort must have had the full window to return.
    const return7Mature = now >= start + WEEK + 7 * DAY
    const repeat30Mature = now >= start + WEEK + 30 * DAY
    cohorts.push({
      week_utc: week,
      first_export_browsers: first,
      return_within_7d: return7,
      repeat_export_within_30d: repeat30,
      return7_mature: return7Mature,
      repeat30_mature: repeat30Mature,
      return7_rate: rate(first, return7, return7Mature),
      repeat30_rate: rate(first, repeat30, repeat30Mature),
    })
  }
  return { unit: 'browser-local first-export cohorts; not unique people', cohorts }
}
