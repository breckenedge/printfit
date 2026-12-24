#!/usr/bin/env node
/*
 * PrintFit metrics snapshot.
 *
 * Sources (no extra accounts needed):
 *  - Site counters:   abacus.jasoncameron.dev (anonymous aggregate counters,
 *                     namespace "printfit-app"; written by src/analytics.js)
 *  - Polar funnel:    checkouts, paid orders and license-key validations via
 *                     the authenticated Polar CLI ("polar auth login")
 *  - GitHub traffic:  repo views/clones for the last 14 days via "gh"
 *
 * Usage: node tools/metrics.mjs [--json] [--record]
 *   --record appends a snapshot row to business/private/metrics-log.csv
 */
import { features, featureKeys, entries } from '../src/pro-interest.js'
import { readRetention } from './retention-metrics.mjs'
import { execSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = new Set(process.argv.slice(2))
const NS = 'printfit-app'
const BASE = 'https://abacus.jasoncameron.dev/get/' + NS + '/'

const PV_KEYS = [
  ['home', 'pv_home'],
  ['skadisfit', 'pv_skadisfit'],
  ['guides hub', 'pv_guides'],
  ['guide: measure', 'pv_guides-how-to-measure-a-drawer'],
  ['guide: tolerance', 'pv_guides-drawer-organizer-tolerance-guide'],
  ['guide: print settings', 'pv_guides-best-3d-print-settings-drawer-organizers'],
  ['guide: SKADIS', 'pv_guides-skadis-pegboard-hooks-guide'],
  ['guide: ideas', 'pv_guides-drawer-organizer-ideas'],
]
const EV_KEYS = [
  ['drawer: preset clicked', 'ev_drawer_preset'],
  ['drawer: vase 3MF export', 'ev_drawer_vase'],
  ['drawer: ZIP download', 'ev_drawer_zip'],
  ['drawer: single STL download', 'ev_drawer_single'],
  ['drawer: copy link', 'ev_drawer_copylink'],
  ['pro: modal opened', 'ev_pro_modal'],
  ['pro: buy button clicked', 'ev_pro_buy_click'],
  ['pro: checkout return', 'ev_pro_return'],
  ['pro: license unlocked', 'ev_pro_unlock'],
  ['skadis: preset clicked', 'ev_skadisfit_preset'],
  ['skadis: shelf mode switched', 'ev_skadisfit_shelf_switch'],
  ['skadis: hook STL download', 'ev_skadisfit_download_hook'],
  ['skadis: shelf STL download', 'ev_skadisfit_download_shelf'],
  ['skadis: copy link', 'ev_skadisfit_copylink'],
  ['pod: email link clicked', 'ev_pod_email_click'],
  ['pod: legacy modal opened', 'ev_pod_modal'],
  ['pod: legacy form submitted', 'ev_pod_interest'],
  ['pod: legacy laser interest', 'ev_pod_interest_laser'],
]

// New export counters are kept separate from the legacy event subtotal so
// ev_total remains comparable to historical snapshots.
const ADDITIONAL_EXPORT_KEYS = [
  ['drawer: Bambu 3MF download', 'ev_drawer_open_bambu'],
  ['drawer: Prusa 3MF download', 'ev_drawer_open_prusa'],
  ['drawer: Orca 3MF download', 'ev_drawer_open_orca'],
  ['drawer: split ZIP download', 'ev_drawer_split'],
  ['laser: ZIP download', 'ev_laser_zip'],
  ['skadis: bucket STL download', 'ev_skadisfit_download_bucket'],
]
const EXPORT_KEYS = [
  'ev_drawer_vase',
  'ev_drawer_zip',
  'ev_drawer_single',
  'ev_skadisfit_download_hook',
  'ev_skadisfit_download_shelf',
  ...ADDITIONAL_EXPORT_KEYS.map(([, key]) => key),
]

// utm_source channel tags. Add new ad variants / keywords to REF_TAGS below as
// you create them (the counter service does not list keys, so they must be known).
const REF_SOURCES = ['ad_google', 'ad_bing', 'ad_microsoft', 'ad_reddit', 'hn', 'reddit', 'x', 'twitter', 'producthunt', 'printables', 'makerworld', 'newsletter']
// utm_campaign -> ref_cmp_<v> and utm_term -> ref_term_<t> splits (per ad variant/keyword).
const REF_TAGS = []
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function counter(key, attempt = 0) {
  try {
    const r = await fetch(BASE + key, { signal: AbortSignal.timeout(12000) })
    // The counter service rate-limits burst reads (~6 s); back off once and retry.
    if (r.status === 429 && attempt < 2) {
      await sleep(6200)
      return counter(key, attempt + 1)
    }
    if (!r.ok) return null
    const j = await r.json()
    return typeof j?.value === 'number' ? j.value : null
  } catch {
    return null
  }
}

function cli(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 30000 })
  } catch {
    return null
  }
}

function parseJson(text) {
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

function listOf(j) {
  if (!j) return []
  const it = j.items || j
  return Array.isArray(it) ? it : []
}

const pv = {}
for (const [, key] of PV_KEYS) {
  pv[key] = await counter(key)
  await sleep(150)
}
const ev = {}
for (const [, key] of [...EV_KEYS, ...ADDITIONAL_EXPORT_KEYS]) {
  ev[key] = await counter(key)
  await sleep(150)
}
const refs = {}
for (const s of REF_SOURCES) {
  refs['ref_' + s] = await counter('ref__' + s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20))
  await sleep(150)
}
// Ad variant / keyword splits (ref_cmp_*, ref_term_*).
for (const t of REF_TAGS) {
  const key = 'ref_' + t
  refs[key] = await counter(key)
  await sleep(150)
}

async function readInterest(keys) {
  const counts = {}
  for (const [name, key] of Object.entries(keys)) {
    counts[name] = await counter(key)
    await sleep(150)
  }
  return counts
}

const interest = {
  entries: await readInterest(Object.fromEntries(Object.keys(entries).map(id => [id, 'ev_pro_' + id]))),
  features: {},
}
for (const [id, keys] of Object.entries(featureKeys)) interest.features[id] = await readInterest(keys)

const retention = await readRetention(async key => {
  const value = await counter(key)
  await sleep(150)
  return value
})

const orders = listOf(parseJson(cli('polar orders list --json')))
const checkouts = listOf(parseJson(cli('polar checkouts list --json')))
const keys = listOf(parseJson(cli('polar license_keys list --json')))
const paid = orders.filter((o) => o.status === 'paid')
const revenueCents = paid.reduce((n, o) => n + (o.subtotal_amount || 0), 0)
const taxCents = paid.reduce((n, o) => n + (o.tax_amount || 0), 0)
const succeededCheckouts = checkouts.filter((c) => c.status === 'succeeded').length
const validations = keys.reduce((n, k) => n + (k.validations || 0), 0)
const grantedKeys = keys.filter((k) => k.status === 'granted').length

let gh = null
const ghViews = parseJson(cli('gh api repos/breckenedge/printfit/traffic/views'))
const ghClones = parseJson(cli('gh api repos/breckenedge/printfit/traffic/clones'))
if (ghViews || ghClones) {
  gh = { views: ghViews?.count ?? null, views_unique: ghViews?.uniques ?? null, clones: ghClones?.count ?? null, clones_unique: ghClones?.uniques ?? null }
}

const sum = (obj) => Object.values(obj).reduce((n, v) => n + (typeof v === 'number' ? v : 0), 0)
const missingExports = EXPORT_KEYS.filter(key => ev[key] == null)
const knownExports = sum(Object.fromEntries(EXPORT_KEYS.map(key => [key, ev[key]])))
const row = {
  checked_at: new Date().toISOString(),
  pv_total: sum(pv),
  pv: pv,
  events: ev,
  pro_interest: interest,
  retention,
  ev_total: sum(Object.fromEntries(EV_KEYS.map(([, key]) => [key, ev[key]]))),
  export_actions: {
    total: missingExports.length ? null : knownExports,
    known_subtotal: knownExports,
    missing_keys: missingExports,
    events: Object.fromEntries(EXPORT_KEYS.map(key => [key, ev[key]])),
  },
  polar: {
    checkouts_total: checkouts.length,
    checkouts_succeeded: succeededCheckouts,
    orders_paid: paid.length,
    revenue_subtotal_usd: revenueCents / 100,
    tax_usd: taxCents / 100,
    license_keys_granted: grantedKeys,
    license_validations: validations,
  },
  github: gh,
  referrers: refs,
}

if (args.has('--record')) {
  const dir = resolve(root, 'business/private')
  mkdirSync(dir, { recursive: true })
  const file = resolve(dir, 'metrics-log.csv')
  if (!existsSync(file)) {
    appendFileSync(file, 'checked_at,pv_total,pv_home,pv_skadisfit,pv_guides,ev_drawer_zip,ev_drawer_single,ev_pro_modal,ev_pro_buy_click,ev_pro_unlock,ev_skadisfit_download_hook,ev_skadisfit_download_shelf,ev_pod_modal,ev_pod_interest,ev_pod_interest_laser,checkouts_total,checkouts_succeeded,orders_paid,revenue_subtotal_usd,license_validations\n')
  }
  // Keep the existing funnel CSV compatible with past snapshots.
  const emailLog = resolve(dir, 'pod-email-clicks.csv')
  if (!existsSync(emailLog)) appendFileSync(emailLog, 'checked_at,ev_pod_email_click\n')
  appendFileSync(emailLog, `${row.checked_at},${ev.ev_pod_email_click ?? ''}\n`)
  const exportLog = resolve(dir, 'export-actions.csv')
  if (!existsSync(exportLog)) appendFileSync(exportLog, ['checked_at', 'export_actions_total', 'known_subtotal', ...EXPORT_KEYS].join(',') + '\n')
  appendFileSync(exportLog, [row.checked_at, row.export_actions.total, row.export_actions.known_subtotal, ...EXPORT_KEYS.map(key => ev[key])].join(',') + '\n')
  const retentionLog = resolve(dir, 'retention-cohorts.csv')
  const retentionFields = ['week_utc', 'first_export_browsers', 'return_within_7d', 'repeat_export_within_30d', 'return7_mature', 'repeat30_mature', 'return7_rate', 'repeat30_rate']
  if (!existsSync(retentionLog)) appendFileSync(retentionLog, ['checked_at', ...retentionFields].join(',') + '\n')
  for (const cohort of retention.cohorts) {
    appendFileSync(retentionLog, [row.checked_at, ...retentionFields.map(key => cohort[key])].join(',') + '\n')
  }
  const g = (k) => (typeof ev[k] === 'number' ? ev[k] : 0)
  appendFileSync(
    file,
    [
      row.checked_at,
      row.pv_total,
      pv.pv_home ?? 0,
      pv.pv_skadisfit ?? 0,
      pv.pv_guides ?? 0,
      g('ev_drawer_zip'),
      g('ev_drawer_single'),
      g('ev_pro_modal'),
      g('ev_pro_buy_click'),
      g('ev_pro_unlock'),
      g('ev_skadisfit_download_hook'),
      g('ev_skadisfit_download_shelf'),
      g('ev_pod_modal'),
      g('ev_pod_interest'),
      g('ev_pod_interest_laser'),
      checkouts.length,
      succeededCheckouts,
      paid.length,
      (revenueCents / 100).toFixed(2),
      validations,
    ].join(',') + '\n',
  )
}

if (args.has('--json')) {
  console.log(JSON.stringify(row, null, 2))
} else {
  const fmt = (v) => (v == null ? '—' : String(v))
  console.log(`PrintFit metrics — ${row.checked_at}`)
  console.log('\nSite page views (anonymous counters; includes our own QA hits; GPC/blockers not counted)')
  for (const [label, key] of PV_KEYS) console.log(`  ${label.padEnd(24)} ${fmt(pv[key])}`)
  console.log(`  ${'TOTAL'.padEnd(24)} ${fmt(row.pv_total)}`)
  console.log('\nSite actions')
  for (const [label, key] of EV_KEYS) console.log(`  ${label.padEnd(30)} ${fmt(ev[key])}`)
  console.log('\nExport actions (not unique users; cumulative counters)')
  for (const [label, key] of ADDITIONAL_EXPORT_KEYS) console.log(`  ${label.padEnd(30)} ${fmt(ev[key])}`)
  console.log(`  ${'TOTAL'.padEnd(30)} ${fmt(row.export_actions.total)}${missingExports.length ? ` (incomplete; known subtotal ${knownExports}; ${missingExports.length} unavailable)` : ''}`)
  console.log('\nProject retention (first-export browser cohorts, not unique people)')
  console.log('  Cohort UTC    First exports   Return ≤7d      Repeat export ≤30d')
  const retentionCell = (count, mature, rate) => fmt(count) + ' (' +
    (!mature ? 'pending' : rate == null ? 'rate unavailable' : (rate * 100).toFixed(1) + '%') + ')'
  for (const cohort of retention.cohorts) {
    console.log('  ' + cohort.week_utc + '    ' + fmt(cohort.first_export_browsers).padStart(5) + '          ' +
      retentionCell(cohort.return_within_7d, cohort.return7_mature, cohort.return7_rate).padEnd(19) +
      retentionCell(cohort.repeat_export_within_30d, cohort.repeat30_mature, cohort.repeat30_rate))
  }
  console.log('  Rates appear only after the entire cohort has had its full observation window.')
  console.log('\nDrawerFit Pro interest (free users, overlapping features)')
  for (const [id, label] of Object.entries(entries)) console.log('  ' + label.padEnd(30) + ' ' + fmt(interest.entries[id]))
  console.log('  Feature                    Tried   Gated download   Removed')
  for (const [id, label] of Object.entries(features)) {
    const counts = interest.features[id]
    console.log('  ' + label.padEnd(25) + fmt(counts.try).padStart(7) + fmt(counts.download).padStart(17) + fmt(counts.remove).padStart(10))
  }
  console.log('\nPolar funnel')
  console.log(`  checkout sessions created   ${row.polar.checkouts_total}`)
  console.log(`  checkout sessions succeeded ${row.polar.checkouts_succeeded}`)
  console.log(`  paid orders                 ${row.polar.orders_paid}`)
  console.log(`  revenue (subtotal, USD)     $${row.polar.revenue_subtotal_usd.toFixed(2)}  (+ $${row.polar.tax_usd.toFixed(2)} tax remitted by Polar)`)
  console.log(`  license keys granted        ${row.polar.license_keys_granted}`)
  console.log(`  license validations         ${row.polar.license_validations}`)
  console.log('\nTagged visits by utm_source (channel)')
  for (const s of REF_SOURCES) if (refs['ref_' + s] != null) console.log(`  ${s.padEnd(14)} ${refs['ref_' + s]}`)
  if (!REF_SOURCES.some((s) => refs['ref_' + s] != null)) console.log('  (none yet)')
  if (REF_TAGS.length) {
    console.log('\nAd splits (campaign / keyword)')
    for (const t of REF_TAGS) if (refs['ref_' + t] != null) console.log(`  ${t.padEnd(24)} ${refs['ref_' + t]}`)
  }
  console.log('\nGitHub repo traffic (last 14 days)')
  console.log(gh ? `  views ${fmt(gh.views)} (${fmt(gh.views_unique)} unique) · clones ${fmt(gh.clones)} (${fmt(gh.clones_unique)} unique)` : '  unavailable (gh auth/traffic scope)')
  if (args.has('--record')) console.log('\nrecorded → business/private/metrics-log.csv')
}
