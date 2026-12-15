/*
 * Generates marketing media from the live local site:
 *   - site/og-preview.png (3D preview crop used inside the OG card)
 *   - site/og.png         (1200x630 social share card)
 *   - media/screenshot.png (README screenshot)
 * Requires `npm run serve` on :4173 and a Pro test license in temp.
 */
import puppeteer from 'puppeteer-core'
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE = 'http://localhost:4173/'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--hide-scrollbars'],
})

// 1. 3D preview crop for the OG card (Pro stepped kitchen set for a richer render)
{
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 })
  const license = existsSync('business/private/test-license.txt') ? readFileSync('business/private/test-license.txt', 'utf8').trim() : ''
  // Pre-seed a license so the Pro stepped-row visual can be shown
  const { readFileSync: rf } = await import('node:fs')
  const privPath = 'business/private/license-private-key.json'
  if (existsSync(privPath)) {
    const { webcrypto } = await import('node:crypto')
    const privJwk = JSON.parse(rf(privPath, 'utf8'))
    const priv = await webcrypto.subtle.importKey('jwk', privJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
    const payload = { v: 1, sub: 'media@printfit', plan: 'pro', iat: Math.floor(Date.now() / 1000) }
    const b64u = (b) => Buffer.from(b).toString('base64url')
    const pb = b64u(new TextEncoder().encode(JSON.stringify(payload)))
    const sig = await webcrypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, priv, new TextEncoder().encode(pb))
    await page.evaluateOnNewDocument((key) => { try { localStorage.setItem('printfit:license:v1', key) } catch {} }, `PF1.${pb}.${b64u(new Uint8Array(sig))}`)
  }
  await page.goto(BASE + '?w=760&d=480&h=90&c=4&r=2&g=1.5&cr=8&dx=2&dy=0&sc=1&rh=54,88', { waitUntil: 'networkidle0' })
  await sleep(1400)
  await page.addStyleTag({ content: '.preview-badge,.view-switch,.canvas-hint{display:none!important}' })
  const el = await page.$('#canvasWrap')
  await el.screenshot({ path: resolve(root, 'site/og-preview.png') })
  await page.close()
}

// 2. Compose the 1200x630 OG card from the template
{
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
  await page.goto(pathToFileURL(resolve(root, 'site/og-template.html')).href, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await sleep(300)
  await page.screenshot({ path: resolve(root, 'site/og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } })
  await page.close()
}

// 3. README screenshot of the live app
{
  const ctx = await browser.createBrowserContext()
  const page = await ctx.newPage()
  await page.setViewport({ width: 1440, height: 1080, deviceScaleFactor: 1 })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  await sleep(1200)
  await page.screenshot({ path: resolve(root, 'media/screenshot.png') })
  await page.close()
  await ctx.close()
}

await browser.close()
console.log('media generated: site/og-preview.png, site/og.png, media/screenshot.png')
