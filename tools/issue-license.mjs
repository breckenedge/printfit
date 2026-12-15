#!/usr/bin/env node
/*
 * Mint a PrintFit Pro license key after a sale.
 *   node tools/issue-license.mjs buyer@example.com [--plan pro] [--note "order 123"]
 * Output: a key like PF1.<payload>.<signature> to email to the buyer.
 */
import { webcrypto as crypto } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const email = args.find((a) => !a.startsWith('--') && !['pro', 'lifetime', 'founder'].includes(a))
if (!email || !email.includes('@')) {
  console.error('Usage: node tools/issue-license.mjs <buyer-email> [--note "order id"]')
  process.exit(1)
}
const noteIdx = args.indexOf('--note')
const note = noteIdx >= 0 ? args[noteIdx + 1] : undefined

const privJwk = JSON.parse(readFileSync(resolve(root, 'business/private/license-private-key.json'), 'utf8'))
const priv = await crypto.subtle.importKey('jwk', privJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
const payload = { v: 1, sub: email.trim().toLowerCase(), plan: 'pro', iat: Math.floor(Date.now() / 1000) }
if (note) payload.note = String(note)
const b64u = (buf) => Buffer.from(buf).toString('base64url')
const payloadB64 = b64u(new TextEncoder().encode(JSON.stringify(payload)))
const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, priv, new TextEncoder().encode(payloadB64))
const key = `PF1.${payloadB64}.${b64u(new Uint8Array(sig))}`
console.log(key)
