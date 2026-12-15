/*
 * Generates 1200x628 ad creatives for the paid test into media/ads/.
 * Needs the local server on :4173 (for the SkådisFit preview capture).
 */
import puppeteer from 'puppeteer-core'
import { existsSync, writeFileSync, unlinkSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--hide-scrollbars'] })

// 1. Skadisfit preview crop (wide shelf preset)
{
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 })
  await page.goto('http://localhost:4173/skadisfit/?type=shelf&w=152&d=100&h=60&f=5&l=14&lt=5&b=16', { waitUntil: 'networkidle0' })
  await sleep(1400)
  await page.addStyleTag({ content: '.preview-badge,.view-switch,.canvas-hint{display:none!important}' })
  const el = await page.$('#canvasWrap')
  await el.screenshot({ path: resolve(root, 'site/skadis-ad-preview.png') })
  await page.close()
}

// 2. Ad cards
function template({ tag, h1, sub, img, size = 51 }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: 'Inter Variable'; font-weight: 100 900; src: url('../docs/fonts/inter-latin-wght-normal.woff2') format('woff2-variations'); }
  @font-face { font-family: 'Space Grotesk Variable'; font-weight: 300 700; src: url('../docs/fonts/space-grotesk-latin-wght-normal.woff2') format('woff2-variations'); }
  * { box-sizing: border-box; } html, body { margin: 0; padding: 0; }
  .ad { position: relative; width: 1200px; height: 628px; overflow: hidden; font-family: 'Inter Variable', sans-serif; color: #101827;
    background: radial-gradient(900px 520px at 88% 4%, #ffe9d6 0%, rgba(255,233,214,0) 62%), radial-gradient(700px 400px at 0% 100%, #efe9dc 0%, rgba(239,233,220,0) 60%), #f6f4ef; }
  .dots { position: absolute; inset: 0; background-image: radial-gradient(rgba(16,24,39,.10) 1.2px, transparent 1.2px); background-size: 22px 22px; opacity: .5; }
  .brand { position: absolute; top: 38px; left: 54px; display: flex; align-items: center; gap: 11px; }
  .brand svg { width: 38px; height: 38px; border-radius: 10px; }
  .brand .name { font-family: 'Space Grotesk Variable'; font-weight: 700; font-size: 27px; letter-spacing: -0.03em; }
  .brand .tag { font-size: 11.5px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; color: #4f5868; background: #e9e4d9; padding: 4px 9px; border-radius: 999px; margin-left: 3px; }
  .left { position: absolute; left: 54px; top: 122px; width: 560px; }
  h1 { font-family: 'Space Grotesk Variable'; font-weight: 600; font-size: ${size}px; line-height: 1.03; letter-spacing: -0.04em; margin: 0 0 16px; }
  .hl { background: linear-gradient(180deg, transparent 62%, rgba(242,106,27,.28) 62%, rgba(242,106,27,.28) 93%, transparent 93%); padding: 0 4px 0 2px; }
  .sub { font-size: 19px; line-height: 1.5; color: #3c4759; width: 470px; margin: 0; }
  .sub b { color: #101827; font-weight: 650; }
  .cta { position: absolute; left: 54px; bottom: 40px; display: flex; align-items: center; gap: 14px; }
  .pill { background: #101827; color: #fff; font-family: 'Space Grotesk Variable'; font-weight: 600; font-size: 18px; padding: 11px 20px; border-radius: 999px; letter-spacing: -0.01em; }
  .pill span { color: #ffb27a; }
  .free { font-size: 16px; font-weight: 600; color: #3c4759; }
  .shot-wrap { position: absolute; right: -96px; top: 112px; width: 690px; transform: rotate(-3.2deg); }
  .shot { border-radius: 26px; overflow: hidden; border: 9px solid rgba(255,255,255,.85); box-shadow: 0 50px 90px -34px rgba(8,13,24,.6), 0 10px 26px -12px rgba(8,13,24,.35); background: #0c1322; }
  .shot img { display: block; width: 100%; }
  </style></head><body><div class="ad"><div class="dots"></div>
  <div class="brand"><svg viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#101827"/><rect x="6" y="6" width="8.5" height="8.5" rx="2" fill="#ff7a1f"/><rect x="17.5" y="6" width="8.5" height="8.5" rx="2" fill="#ffb27a"/><rect x="6" y="17.5" width="8.5" height="8.5" rx="2" fill="#ffb27a"/><rect x="17.5" y="17.5" width="8.5" height="8.5" rx="2" fill="#ff7a1f"/></svg><span class="name">PrintFit</span><span class="tag">${tag}</span></div>
  <div class="left"><h1>${h1}</h1><p class="sub">${sub}</p></div>
  <div class="cta"><span class="pill">printfit.app <span>→</span></span><span class="free">Free · No signup</span></div>
  <div class="shot-wrap"><div class="shot"><img src="${img}" alt=""></div></div>
  </div></body></html>`
}

const ads = [
  {
    out: 'media/ads/ad-drawerfit-1200x628.png',
    data: { tag: 'DrawerFit', h1: 'Drawer organizers that <span class="hl">fit to the millimetre.</span>', sub: 'Measure your drawer, pick a grid, download <b>print-ready STLs</b> — sized to your space, free in your browser.', img: 'og-preview.png' },
  },
  {
    out: 'media/ads/ad-skadisfit-1200x628.png',
    data: { tag: 'SkådisFit', size: 46, h1: 'Hooks &amp; shelves for <span class="hl">your SKÅDIS board.</span>', sub: 'Sized to the real slot pattern. Pick a shape, download a <b>print-ready STL</b> — prints flat, no supports, free.', img: 'skadis-ad-preview.png' },
  },
]
for (const ad of ads) {
  const tmp = resolve(root, 'site/_ad-tmp.html')
  writeFileSync(tmp, template(ad.data))
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 628, deviceScaleFactor: 1 })
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await sleep(250)
  await page.screenshot({ path: resolve(root, ad.out), clip: { x: 0, y: 0, width: 1200, height: 628 } })
  await page.close()
  unlinkSync(tmp)
  console.log('wrote', ad.out)
}
await browser.close()
