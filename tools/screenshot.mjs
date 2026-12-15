/* Headless Chrome QA helper: node tools/screenshot.mjs <url> <out.png> [width] [height] */
import puppeteer from 'puppeteer-core'
import { existsSync } from 'node:fs'

const [url = 'http://localhost:4173/', out = 'tmp-shot.png', w = '1440', h = '980'] = process.argv.slice(2)
const candidates = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
]
const executablePath = candidates.find((p) => existsSync(p))
const browser = await puppeteer.launch({
  executablePath,
  headless: 'new',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--hide-scrollbars'],
})
const page = await browser.newPage()
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 })
const logs = []
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`) })
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`))
page.on('requestfailed', (r) => logs.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`))
await page.goto(url, { waitUntil: 'networkidle0', timeout: 45000 })
await new Promise((r) => setTimeout(r, 1200))
await page.screenshot({ path: out })
const info = await page.evaluate(() => ({
  title: document.title,
  stats: [...document.querySelectorAll('.stat')].map((s) => s.innerText.replace(/\n/g, ' | ')),
  canvas: (() => { const c = document.querySelector('#viewer'); return c ? `${c.width}x${c.height}` : 'none' })(),
  pro: window.__printfit?.pro,
  fallback: !document.querySelector('#viewerFallback')?.hidden,
  webgl: !!window.__printfit?.current,
  overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
}))
console.log(JSON.stringify(info, null, 2))
if (logs.length) console.log(logs.join('\n'))
await browser.close()
