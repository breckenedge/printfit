#!/usr/bin/env node
import { createSign } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = 'https://printfit.app'
const SITE_URL = `${ORIGIN}/`
const SITEMAP_URL = `${ORIGIN}/sitemap.xml`
const SITEMAP_FILES = ['site/sitemap.xml', 'docs/sitemap.xml']

function parseSitemap(file) {
  const xml = readFileSync(join(root, file), 'utf8')
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1])
  if (!locs.length) throw new Error(`${file} has no <loc> entries`)
  for (const loc of locs) {
    let url
    try {
      url = new URL(loc)
    } catch {
      throw new Error(`${file} has an invalid URL: ${loc}`)
    }
    if (url.origin !== ORIGIN) {
      throw new Error(`${file} must only list ${ORIGIN} URLs; found ${loc}`)
    }
  }
  return locs
}

function validateSitemaps() {
  const [site, docs] = SITEMAP_FILES.map(parseSitemap)
  if (site.join('\n') !== docs.join('\n')) {
    throw new Error('site/sitemap.xml and docs/sitemap.xml list different URLs; run npm run build')
  }
  return site
}

function base64url(value) {
  return Buffer.from(value).toString('base64url')
}

async function accessToken(credentials) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  )
  const signer = createSign('RSA-SHA256')
  signer.update(`${header}.${claims}`)
  const assertion = `${header}.${claims}.${signer.sign(credentials.private_key, 'base64url')}`
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok || !body.access_token) {
    throw new Error(`Google OAuth token request failed (${response.status}): ${body.error_description || body.error || 'no access token'}`)
  }
  return body.access_token
}

const urls = validateSitemaps()
if (process.argv.includes('--check')) {
  console.log(`Sitemap OK: ${urls.length} URLs, all on ${ORIGIN}`)
  process.exit(0)
}

const rawCredentials = process.env.GSC_SERVICE_ACCOUNT_JSON
if (!rawCredentials) throw new Error('GSC_SERVICE_ACCOUNT_JSON is not set')
let credentials
try {
  credentials = JSON.parse(rawCredentials)
} catch {
  throw new Error('GSC_SERVICE_ACCOUNT_JSON must be a service account JSON key')
}
if (!credentials.client_email || !credentials.private_key) {
  throw new Error('GSC_SERVICE_ACCOUNT_JSON is missing client_email or private_key')
}

const token = await accessToken(credentials)
const endpoint =
  `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}` +
  `/sitemaps/${encodeURIComponent(SITEMAP_URL)}`
const response = await fetch(endpoint, {
  method: 'PUT',
  headers: { authorization: `Bearer ${token}` },
})
if (!response.ok) {
  const body = await response.text()
  throw new Error(`Google sitemap submission failed (${response.status}): ${body}`)
}
console.log(`Submitted ${SITEMAP_URL} to Google Search Console (${response.status})`)
