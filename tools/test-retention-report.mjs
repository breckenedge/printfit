import assert from 'node:assert/strict'
import { cohortWeeks, readRetention } from './retention-metrics.mjs'

const date = value => Date.parse(value + 'T00:00:00Z')
const seen = []
const counters = {
  ret_20261221_first: 20,
  ret_20261221_return7: 5,
  ret_20261221_repeat30: 2,
  ret_20261228_first: 4,
  ret_20261228_return7: 5, // Inconsistent writes: never show >100% rate.
  ret_20261228_repeat30: 0,
}
const read = async key => {
  seen.push(key)
  return counters[key] ?? null
}
assert.deepEqual(cohortWeeks(date('2026-12-20')), [])
assert.deepEqual(cohortWeeks(date('2026-12-27')), [date('2026-12-21')])
assert.equal(cohortWeeks(date('2027-04-01')).length, 12)
let result = await readRetention(read, date('2026-12-27'))
assert.deepEqual(seen, ['ret_20261221_first', 'ret_20261221_return7', 'ret_20261221_repeat30'])
assert.deepEqual(result.cohorts[0], {
  week_utc: '2026-12-21',
  first_export_browsers: 20,
  return_within_7d: 5,
  repeat_export_within_30d: 2,
  return7_mature: false,
  repeat30_mature: false,
  return7_rate: null,
  repeat30_rate: null,
})
result = await readRetention(read, date('2027-01-04'))
assert.equal(result.cohorts[0].return7_rate, 0.25)
assert.equal(result.cohorts[0].repeat30_rate, null)
result = await readRetention(read, date('2027-02-08'))
assert.equal(result.cohorts[0].repeat30_rate, 0.1)
assert.equal(result.cohorts[1].return7_rate, null)
assert.equal(result.cohorts[1].repeat30_rate, 0)
assert.equal(result.cohorts[2].first_export_browsers, null)
assert.equal(result.cohorts[2].return7_rate, null)
console.log('Retention report cohort and maturity checks passed')
