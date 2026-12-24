/* Execute the shipped standalone analytics script against fake browser state.
 * No live counter service is contacted. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const script = readFileSync(new URL('../src/analytics.js', import.meta.url), 'utf8')
const day = 86400000
const halfHour = 30 * 60000
// Sunday night test exercises the UTC Monday cohort boundary.
const t0 = Date.parse('2026-12-27T23:45:00Z')
const prefix = 'ret_20261221_'
const key = 'printfit-retention-v1'
let checks = 0
function test(name, f) {
  f()
  checks++
  console.log('  ok  ' + name)
}
function browser({ start = t0, gpc = false, webdriver = false, blocked = false, writeBlocked = false, backing = new Map() } = {}) {
  let now = start
  const hits = []
  const nav = { globalPrivacyControl: gpc, webdriver }
  const requests = []
  class FakeDate extends Date {
    static now() { return now }
  }
  const store = {
    getItem(k) {
      if (blocked) throw new Error('storage blocked')
      return backing.get(k) ?? null
    },
    setItem(k, value) {
      if (writeBlocked || blocked) throw new Error('write blocked')
      backing.set(k, value)
    },
  }
  function open(at = now, pathname = '/') {
    now = at
    const context = {
      window: {}, navigator: nav, location: { pathname, search: '' },
      Date: FakeDate, URLSearchParams, localStorage: store,
      fetch(url, options) {
        requests.push(options)
        const match = /^https:\/\/abacus\.jasoncameron\.dev\/hit\/printfit-app\/(.*)$/.exec(url)
        assert.ok(match, 'only existing anonymous counter endpoint')
        hits.push(decodeURIComponent(match[1]))
        return Promise.resolve({})
      }
    }
    vm.runInNewContext(script, context)
    return (event, at = now) => { now = at; context.window.__pfTrack(event) }
  }
  return { open, hits, requests, nav, backing, retention: () => hits.filter(h => h.startsWith('ret_')) }
}

const exportEvents = [
  'ev_drawer_single', 'ev_drawer_zip', 'ev_drawer_vase',
  'ev_drawer_open_bambu', 'ev_drawer_open_prusa', 'ev_drawer_open_orca',
  'ev_drawer_split', 'ev_laser_zip', 'ev_skadisfit_download_hook',
  'ev_skadisfit_download_shelf', 'ev_skadisfit_download_bucket'
]
for (const event of exportEvents) test('first export counts exactly once: ' + event, () => {
  const b = browser()
  const track = b.open()
  track('ev_pro_modal')
  assert.equal(b.backing.size, 0, 'non-export action does not start a cohort')
  track(event)
  track(event)
  assert.deepEqual(b.retention(), [prefix + 'first'])
  assert.equal(b.hits.filter(h => h === event).length, 2, 'existing export event still counts')
})
test('same-session reload and other export do not count as return or repeat', () => {
  const b = browser()
  b.open()('ev_drawer_zip')
  b.open(t0 + 15 * 60000)('ev_skadisfit_download_bucket')
  assert.deepEqual(b.retention(), [prefix + 'first'])
})
test('later session and repeat export count once and use original UTC week', () => {
  const b = browser()
  b.open()('ev_drawer_zip')
  const later = b.open(t0 + halfHour, '/skadisfit/')
  later('ev_skadisfit_download_hook')
  b.open(t0 + day)('ev_laser_zip')
  assert.deepEqual(b.retention(), [prefix + 'first', prefix + 'return7', prefix + 'repeat30'])
  const saved = JSON.parse(b.backing.get(key))
  assert.deepEqual(Object.keys(saved), ['firstAt', 'lastAt', 'laterSession', 'return7', 'repeat30'])
  assert.ok(b.requests.every(r => r.credentials === 'omit' && r.referrerPolicy === 'no-referrer'))
})
test('another export after 30 minutes idle in an open tab counts as a later session', () => {
  const b = browser()
  const track = b.open()
  track('ev_drawer_zip')
  track('ev_drawer_preset', t0 + halfHour)
  track('ev_drawer_single', t0 + halfHour + 1000)
  assert.deepEqual(b.retention(), [prefix + 'first', prefix + 'return7', prefix + 'repeat30'])
})
test('return within seven days need not include an export; repeat may be later', () => {
  const b = browser()
  b.open()('ev_drawer_single')
  b.open(t0 + 7 * day)
  assert.deepEqual(b.retention(), [prefix + 'first', prefix + 'return7'])
  b.open(t0 + 30 * day)('ev_drawer_zip')
  assert.deepEqual(b.retention(), [prefix + 'first', prefix + 'return7', prefix + 'repeat30'])
})
test('8-day return misses 7-day window but repeat still counts', () => {
  const b = browser()
  b.open()('ev_drawer_single')
  b.open(t0 + 8 * day)('ev_drawer_zip')
  assert.deepEqual(b.retention(), [prefix + 'first', prefix + 'repeat30'])
})
test('late return and repeat do not create a new cohort', () => {
  const b = browser()
  b.open()('ev_drawer_single')
  b.open(t0 + 30 * day + 1)('ev_drawer_zip')
  assert.deepEqual(JSON.parse(b.backing.get(key)), {done:true}, 'expired timestamps are discarded')
  b.open(t0 + 31 * day)('ev_drawer_zip')
  assert.deepEqual(b.retention(), [prefix + 'first'])
})
test('two open tabs read shared state on every event', () => {
  const b = browser()
  const one = b.open(), two = b.open()
  one('ev_drawer_zip')
  two('ev_drawer_single')
  assert.deepEqual(b.retention(), [prefix + 'first'])
})
test('GPC and webdriver skip counters and local state entirely', () => {
  for (const option of [{gpc:true}, {webdriver:true}]) {
    const b = browser(option)
    b.open()('ev_drawer_zip')
    assert.deepEqual(b.hits, [])
    assert.equal(b.backing.size, 0)
  }
  const b = browser()
  const track = b.open()
  track('ev_drawer_zip')
  const before = b.backing.get(key)
  b.nav.globalPrivacyControl = true
  track('ev_drawer_single', t0 + day)
  assert.deepEqual(b.retention(), [prefix + 'first'])
  assert.equal(b.backing.get(key), before)
})
test('blocked storage read/write keeps old analytics but safely skips cohort', () => {
  for (const option of [{blocked:true}, {writeBlocked:true}]) {
    const b = browser(option)
    b.open()('ev_drawer_zip')
    assert.deepEqual(b.retention(), [])
    assert.ok(b.hits.includes('ev_drawer_zip'))
  }
})
test('malformed local state and clock reversal do not restart a cohort', () => {
  for (const invalid of ['{', 'null', '{"firstAt":null}']) {
    const b = browser({ backing: new Map([[key, invalid]]) })
    b.open()('ev_drawer_zip')
    assert.deepEqual(b.retention(), [])
  }
  const b = browser()
  b.open()('ev_drawer_zip')
  b.open(t0 - day)('ev_drawer_single')
  assert.deepEqual(b.retention(), [prefix + 'first'])
})
console.log(checks + ' retention checks passed')
