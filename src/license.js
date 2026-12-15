/*
 * PrintFit Pro license verification.
 *
 * Licenses are offline-verifiable ECDSA P-256 signed tokens:
 *   PF1.<base64url(payload-b64)>.<base64url(raw-signature)>
 * The browser only ever sees the public key, so verification works on a static
 * host with no server and no network call.
 */
import { PRO_PUBLIC_JWK } from './license-public-key.js'

const STORAGE_KEY = 'printfit:license:v1'

function b64uToBytes(str) {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
  const bin = atob(padded)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

/**
 * Verify a license key. Returns { valid, payload?, reason? }.
 */
export async function verifyLicense(key) {
  try {
    const clean = String(key || '').trim()
    if (!clean) return { valid: false, reason: 'Paste a license key first.' }
    const parts = clean.split('.')
    if (parts.length !== 3 || parts[0] !== 'PF1') {
      return { valid: false, reason: "That doesn't look like a PrintFit license key (expected PF1.…)." }
    }
    const payloadBytes = new TextEncoder().encode(parts[1])
    const sigBytes = b64uToBytes(parts[2])
    const payload = JSON.parse(new TextDecoder().decode(b64uToBytes(parts[1])))
    if (!payload || payload.v !== 1 || payload.plan !== 'pro' || typeof payload.sub !== 'string') {
      return { valid: false, reason: 'This key is missing required license details.' }
    }
    const pub = await crypto.subtle.importKey(
      'jwk',
      PRO_PUBLIC_JWK,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify'],
    )
    const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pub, sigBytes, payloadBytes)
    if (!ok) return { valid: false, reason: "This key isn't valid. Check for missing characters or a different email." }
    return { valid: true, payload }
  } catch (err) {
    return { valid: false, reason: 'Could not read that key. Make sure you copied the whole thing.' }
  }
}

export function getStoredLicense() {
  try {
    return localStorage.getItem(STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function storeLicense(key) {
  try {
    localStorage.setItem(STORAGE_KEY, key)
  } catch {
    /* private mode — license just won't persist */
  }
}

export function clearStoredLicense() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}
