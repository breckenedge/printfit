#!/usr/bin/env node
/*
 * PrintFit budget meter — reads OpenRouter token spend for the active key.
 *
 *   node tools/usage.mjs            # human-readable usage vs. the $75 budget
 *   node tools/usage.mjs --json     # machine-readable
 *   node tools/usage.mjs --record   # also append a row to business/private/usage-log.csv
 *
 * The API key is read from ~/.pi/agent/auth.json (the harness's OpenRouter
 * credential) and is never printed. Only the spend figures are shown.
 * Optionally set BUDGET_USD to override the $75 starting credit.
 */
import { readFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BUDGET = Number(process.env.BUDGET_USD || 75)
const args = new Set(process.argv.slice(2))

function readToken() {
  const candidates = [
    process.env.OPENROUTER_API_KEY,
    (() => {
      try {
        const a = JSON.parse(readFileSync(resolve(homedir(), '.pi/agent/auth.json'), 'utf8'))
        return a?.openrouter?.access || a?.openrouter?.key || null
      } catch {
        return null
      }
    })(),
  ].filter(Boolean)
  if (!candidates.length) throw new Error('No OpenRouter credential found (env OPENROUTER_API_KEY or ~/.pi/agent/auth.json).')
  return candidates[0]
}

async function getJson(path, token) {
  const r = await fetch('https://openrouter.ai/api/v1' + path, {
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
  })
  if (!r.ok) throw new Error(`OpenRouter ${path} → HTTP ${r.status}`)
  return r.json()
}

const token = readToken()
const [{ data: key }, credits] = await Promise.all([
  getJson('/key', token),
  getJson('/credits', token).catch(() => null),
])

const spent = Number(key.usage || 0)
const remaining = Math.max(0, BUDGET - spent)
const pct = (spent / BUDGET) * 100
const row = {
  checked_at: new Date().toISOString(),
  budget_usd: BUDGET,
  spent_usd: Number(spent.toFixed(6)),
  remaining_usd: Number(remaining.toFixed(6)),
  percent_used: Number(pct.toFixed(3)),
  daily_usd: Number((key.usage_daily || 0).toFixed(6)),
  monthly_usd: Number((key.usage_monthly || 0).toFixed(6)),
  key_limit_remaining: key.limit_remaining ?? null,
  account_credits: credits?.data ? { total: credits.data.total_credits, usage: credits.data.total_usage } : null,
}

if (args.has('--record')) {
  const dir = resolve(root, 'business/private')
  mkdirSync(dir, { recursive: true })
  const file = resolve(dir, 'usage-log.csv')
  if (!existsSync(file)) appendFileSync(file, 'checked_at,budget_usd,spent_usd,remaining_usd,percent_used,daily_usd\n')
  appendFileSync(file, `${row.checked_at},${row.budget_usd},${row.spent_usd},${row.remaining_usd},${row.percent_used},${row.daily_usd}\n`)
}

if (args.has('--json')) {
  console.log(JSON.stringify(row, null, 2))
} else {
  console.log('OpenRouter usage — PrintFit budget')
  console.log(`  checked:   ${row.checked_at}`)
  console.log(`  budget:    $${BUDGET.toFixed(2)}`)
  console.log(`  spent:     $${row.spent_usd.toFixed(4)}  (${pct.toFixed(2)}% of budget)`)
  console.log(`  remaining: $${row.remaining_usd.toFixed(4)}`)
  console.log(`  today:     $${row.daily_usd.toFixed(4)}`)
  if (row.account_credits) console.log(`  account credits endpoint: total=${row.account_credits.total} usage=${row.account_credits.usage} (key-scoped view)`)
  if (args.has('--record')) console.log('  recorded → business/private/usage-log.csv')
}
