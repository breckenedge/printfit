/* License verification tests (offline PF1 keys + Polar key validation with mocked fetch). */
import { webcrypto as crypto } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { CONFIG } from '../src/config.js'
import { verifyLicense } from '../src/license.js'

let passed = 0, failed = 0
const check = (name, cond, detail = '') => { if (cond) { passed++; console.log('  ok  ' + name) } else { failed++; console.error('FAIL  ' + name + ' ' + detail) } }

// --- offline PF1 key ---
const privPath = 'business/private/license-private-key.json'
let key = ''
if (existsSync(privPath)) {
  const priv = await crypto.subtle.importKey('jwk', JSON.parse(readFileSync(privPath, 'utf8')), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
  const payload = { v: 1, sub: 'test@example.com', plan: 'pro', iat: Math.floor(Date.now() / 1000) }
  const pb = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, priv, new TextEncoder().encode(pb))
  key = `PF1.${pb}.${Buffer.from(sig).toString('base64url')}`
}
if (key) {
  const ok = await verifyLicense(key)
  check('valid PF1 key accepted', ok.valid && ok.payload.sub === 'test@example.com')
  const tampered = key.slice(0, -3) + (key.endsWith('AAA') ? 'BBB' : 'AAA')
  check('tampered PF1 key rejected', !(await verifyLicense(tampered)).valid)
}

// --- empty / garbage ---
check('empty key rejected', !(await verifyLicense('   ')).valid)

// --- Polar validation (mocked fetch) ---
const savedOrg = CONFIG.polarOrgId
const savedBenefit = CONFIG.polarBenefitId
CONFIG.polarOrgId = ''
CONFIG.polarBenefitId = ''
const garbage = await verifyLicense('not-a-real-key')
check('unconfigured Polar key gives helpful message', !garbage.valid && /license key/i.test(garbage.reason), garbage.reason)
CONFIG.polarOrgId = '00000000-0000-4000-8000-000000000001'
CONFIG.polarBenefitId = '00000000-0000-4000-8000-000000000002'
const realFetch = globalThis.fetch
let lastReq = null
globalThis.fetch = async (url, opts) => {
  lastReq = { url: String(url), body: JSON.parse(opts.body) }
  const body = JSON.parse(opts.body)
  if (body.key === 'POLAR-GOOD-KEY') {
    return new Response(JSON.stringify({ id: 'lk_1', status: 'granted', customer: { email: 'buyer@example.com' }, benefit_id: body.benefit_id }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  if (body.key === 'POLAR-REVOKED-KEY') {
    return new Response(JSON.stringify({ id: 'lk_2', status: 'revoked' }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  return new Response(JSON.stringify({ error: 'not_found' }), { status: 404, headers: { 'content-type': 'application/json' } })
}
const polarOk = await verifyLicense('POLAR-GOOD-KEY')
check('Polar granted key accepted', polarOk.valid && polarOk.payload.provider === 'polar' && polarOk.payload.sub === 'buyer@example.com', JSON.stringify(polarOk))
check('Polar request uses validate endpoint + org/benefit ids', lastReq && lastReq.url === 'https://api.polar.sh/v1/customer-portal/license-keys/validate' && lastReq.body.organization_id === CONFIG.polarOrgId && lastReq.body.benefit_id === CONFIG.polarBenefitId, JSON.stringify(lastReq))
check('Polar revoked key rejected', !(await verifyLicense('POLAR-REVOKED-KEY')).valid)
const polar404 = await verifyLicense('POLAR-UNKNOWN-KEY')
check('Polar unknown key gives friendly message', !polar404.valid && /wasn't recognized/.test(polar404.reason), polar404.reason)
globalThis.fetch = async () => { throw new Error('offline') }
const offline = await verifyLicense('POLAR-GOOD-KEY')
check('Polar network failure handled', !offline.valid && /reach the license service/.test(offline.reason), offline.reason)
globalThis.fetch = realFetch
CONFIG.polarOrgId = savedOrg
CONFIG.polarBenefitId = savedBenefit

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
