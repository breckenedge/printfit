/*
 * PrintFit Pro license verification.
 *
 * Two kinds of keys work:
 *  1. PF1.… offline keys — ECDSA P-256 signed tokens verified locally with the
 *     embedded public key (no network, no server).
 *  2. Polar license keys — validated against Polar's public customer-portal
 *     endpoint (enabled once CONFIG.polarOrgId is set). The validated license
 *     is cached in localStorage so Pro stays unlocked offline afterwards.
 */
import { PRO_PUBLIC_JWK } from './license-public-key.js'
import { CONFIG } from './config.js'

const STORAGE_KEY = 'printfit:license:v1'

function b64uToBytes(str) {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
  const bin = atob(padded)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

async function verifyOfflineKey(clean) {
  try {
    const parts = clean.split('.')
    if (parts.length !== 3 || parts[0] !== 'PF1') {
      return { valid: false, reason: "That doesn't look like a PrintFit license key." }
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

async function verifyPolarKey(clean) {
  if (!CONFIG.polarOrgId) return null
  try {
    const body = { key: clean, organization_id: CONFIG.polarOrgId }
    if (CONFIG.polarBenefitId) body.benefit_id = CONFIG.polarBenefitId
    const res = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.status === 404 || res.status === 422) {
      return { valid: false, reason: "That key wasn't recognized. Copy the full key from your receipt email and try again." }
    }
    if (!res.ok) {
      return { valid: false, reason: 'The license service is unavailable right now. Please try again in a moment.' }
    }
    const data = await res.json()
    if (data.status !== 'granted') {
      return { valid: false, reason: "This license key isn't active. Reply to your receipt if you think that's a mistake." }
    }
    return {
      valid: true,
      payload: {
        v: 1,
        sub: data.customer?.email || 'Polar customer',
        plan: 'pro',
        iat: Math.floor(Date.now() / 1000),
        provider: 'polar',
        keyId: data.id,
      },
    }
  } catch (err) {
    return { valid: false, reason: 'Could not reach the license service. Check your connection and try again.' }
  }
}

/**
 * Verify a license key (PF1.… offline key or Polar key).
 * Returns { valid, payload?, reason? }.
 */
export async function verifyLicense(key) {
  const clean = String(key || '').trim()
  if (!clean) return { valid: false, reason: 'Paste a license key first.' }
  // Offline keys are exactly PF1.<payload>.<signature>; anything else goes to Polar
  // (Polar keys may start with a custom "PF" prefix, so don't match on "PF" alone).
  if (/^PF1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(clean)) return verifyOfflineKey(clean)
  const polar = await verifyPolarKey(clean)
  if (polar) return polar
  return { valid: false, reason: "That doesn't look like a license key. Paste the full key from your receipt email." }
}

/** Stored license: { key, payload } or null. */
export function getStoredLicense() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    try {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed.key === 'string') return parsed
    } catch {
      /* legacy: raw key string */
    }
    return { key: raw, payload: null }
  } catch {
    return null
  }
}

export function storeLicense(key, payload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ key, payload: payload || null }))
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
