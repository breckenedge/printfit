/* Quick structural/a11y sanity checks on the built page. */
import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000 })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 700))
const res = await page.evaluate(() => {
  const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
  const anchors = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.querySelector(h))
  const imgsNoAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length
  const buttonsNoName = [...document.querySelectorAll('button')].filter((b) => !(b.textContent.trim() || b.getAttribute('aria-label') || b.getAttribute('title'))).length
  const inputsNoLabel = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter((el) => {
    if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return false
    if (el.id && document.querySelector(`label[for="${el.id}"]`)) return false
    if (el.closest('label')) return false
    return true
  }).map((el) => el.id || el.outerHTML.slice(0, 60))
  const metaDesc = document.querySelector('meta[name=description]')?.content?.length || 0
  return { ids: ids.length, dupes, anchors, imgsNoAlt, buttonsNoName, inputsNoLabel, metaDesc, lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length }
})
console.log(JSON.stringify(res, null, 2))
await browser.close()
const ok = !res.dupes.length && !res.anchors.length && !res.imgsNoAlt && !res.buttonsNoName && !res.inputsNoLabel.length && res.h1 === 1
process.exit(ok ? 0 : 1)
