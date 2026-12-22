import assert from 'node:assert/strict'
import { mock } from 'node:test'
import childProcess from 'node:child_process'
import fs from 'node:fs'
import { syncBuiltinESMExports } from 'node:module'

const reads = new Map()
const csv = []
const output = []
mock.method(childProcess, 'execSync', () => '[]')
mock.method(fs, 'mkdirSync', () => {})
mock.method(fs, 'existsSync', () => false)
mock.method(fs, 'appendFileSync', (file, line) => {
  if (file.endsWith('metrics-log.csv')) csv.push(line.trim().split(','))
})
syncBuiltinESMExports()
mock.method(globalThis, 'setTimeout', callback => callback())
mock.method(globalThis, 'fetch', async url => {
  const key = url.split('/').pop()
  reads.set(key, (reads.get(key) || 0) + 1)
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
assert.equal(report.ev_total, 2 * Object.keys(report.events).length)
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
mock.restoreAll()
syncBuiltinESMExports()
console.log('Mocked Pro metrics checks passed')
