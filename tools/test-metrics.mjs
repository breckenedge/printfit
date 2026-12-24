import assert from 'node:assert/strict'
import { mock } from 'node:test'
import childProcess from 'node:child_process'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'

const reads = new Map()
const csv = []
const exportCsv = []
const retentionCsv = []
let exportUnavailable = true
const output = []
mock.method(childProcess, 'execSync', () => '[]')
mock.method(fs, 'mkdirSync', () => {})
mock.method(fs, 'existsSync', () => false)
mock.method(fs, 'appendFileSync', (file, line) => {
  if (file.endsWith('metrics-log.csv')) csv.push(line.trim().split(','))
  if (file.endsWith('export-actions.csv')) exportCsv.push(line.trimEnd().split(','))
  if (file.endsWith('retention-cohorts.csv')) retentionCsv.push(line.trimEnd().split(','))
})
syncBuiltinESMExports()
mock.method(globalThis, 'setTimeout', callback => callback())
mock.method(globalThis, 'fetch', async url => {
  const key = url.split('/').pop()
  reads.set(key, (reads.get(key) || 0) + 1)
  if (exportUnavailable && key === 'ev_laser_zip') return new Response(null, { status: 404 })
  if (key === 'ev_pro_try_color') return new Response(null, { status: 404 })
  if (key === 'ev_pro_remove_rows' || (key === 'ev_pro_download' && reads.get(key) === 1)) {
    return new Response(null, { status: 429 })
  }
  return Response.json({ value: key === 'ev_pro_download' ? 7 : 2 })
})
mock.method(console, 'log', line => output.push(line))
process.argv.push('--record', '--json')
await import('./metrics.mjs?json')
const report = JSON.parse(output.pop())
const { entries, features } = report.pro_interest
assert.deepEqual(entries, { header: 2, download: 7, remove: 2 })
assert.equal(reads.get('ev_pro_download'), 2)
assert.equal(reads.get('ev_pro_remove_rows'), 3)
assert.deepEqual(Object.keys(features).sort(), ['color', 'heights', 'lightweight', 'rows', 'scoop', 'split'])
for (const [id, row] of Object.entries(features)) {
  assert.deepEqual(row, { try: id === 'color' ? null : 2, download: 2, remove: id === 'rows' ? null : 2 })
  for (const action of Object.keys(row)) assert.ok(reads.has('ev_pro_' + action + '_' + id))
}
const newExportKeys = [
  'ev_drawer_open_bambu', 'ev_drawer_open_prusa', 'ev_drawer_open_orca',
  'ev_drawer_split', 'ev_laser_zip', 'ev_skadisfit_download_bucket',
]
const exportKeys = [
  'ev_drawer_vase', 'ev_drawer_zip', 'ev_drawer_single',
  'ev_skadisfit_download_hook', 'ev_skadisfit_download_shelf', ...newExportKeys,
]
for (const key of newExportKeys) {
  assert.ok(reads.has(key))
  assert.equal(report.events[key], key === 'ev_laser_zip' ? null : 2)
}
assert.deepEqual(report.export_actions, {
  total: null, known_subtotal: 20, missing_keys: ['ev_laser_zip'],
  events: Object.fromEntries(exportKeys.map(key => [key, key === 'ev_laser_zip' ? null : 2])),
})
assert.equal(report.ev_total, 2 * (Object.keys(report.events).length - newExportKeys.length))
assert.deepEqual(exportCsv[0], ['checked_at', 'export_actions_total', 'known_subtotal', ...exportKeys])
assert.deepEqual(exportCsv[1].slice(1), ['', '20', ...exportKeys.map(key => key === 'ev_laser_zip' ? '' : '2')])
assert.ok(Array.isArray(report.retention.cohorts))
assert.equal(retentionCsv[0][1], 'week_utc')
assert.equal(retentionCsv.length, report.retention.cohorts.length + 1)
assert.equal(csv.length, 2)
assert.equal(csv[0].length, 20)
assert.equal(csv[1].length, 20)
assert.equal(csv[0][7], 'ev_pro_modal')
assert.equal(csv[1][7], '2')
process.argv.splice(-2)
await import('./metrics.mjs?human')
assert.ok(output.some(line => /Gated download attempts\s+7/.test(line)))
assert.ok(output.some(line => /Custom colors\s+\u2014\s+2\s+2/.test(line)))
assert.ok(output.some(line => /Stepped row heights\s+2\s+2\s+\u2014/.test(line)))
assert.ok(output.some(line => /Project retention \(first-export browser cohorts, not unique people\)/.test(line)))
assert.ok(output.some(line => /Export actions \(not unique users; cumulative counters\)/.test(line)))
assert.ok(output.some(line => /laser: ZIP download\s+—/.test(line)))
assert.ok(output.some(line => /TOTAL\s+— \(incomplete; known subtotal 20; 1 unavailable\)/.test(line)))
exportUnavailable = false
process.argv.push('--json')
await import('./metrics.mjs?complete')
const complete = JSON.parse(output.pop())
assert.equal(complete.export_actions.total, 22)
assert.equal(complete.export_actions.known_subtotal, 22)
assert.deepEqual(complete.export_actions.missing_keys, [])
process.argv.pop()
mock.restoreAll()
syncBuiltinESMExports()
console.log('Mocked Pro and export metrics checks passed')
