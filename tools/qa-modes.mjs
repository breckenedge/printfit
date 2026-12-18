// Run against the built site with npm run serve in another terminal.
import assert from 'node:assert/strict'
import puppeteer from 'puppeteer-core'
import { unzipSync, strFromU8 } from 'fflate'

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.setViewport({ width: 1280, height: 960 })
  await page.goto(process.env.BASE_URL || 'http://localhost:4173/')
  // Intercept the click locally so QA never opens a mail client or increments production counters.
  const checkEmail = async subject => {
    const result = await page.evaluate(() => {
      const link = document.querySelector('#btnPOD')
      const events = []
      const track = window.__pfTrack
      window.__pfTrack = key => events.push(key)
      link.addEventListener('click', event => event.preventDefault(), { once: true })
      link.click()
      window.__pfTrack = track
      return [link.href, events, !!document.querySelector('#podSignup')]
    })
    const href = new URL(result[0])
    assert.equal(href.protocol + href.pathname, 'mailto:support@printfit.app')
    assert.equal(href.searchParams.get('subject'), 'PrintFit request - ' + subject)
    assert.deepEqual(result.slice(1), [['ev_pod_email_click'], false])
  }
  const visible = selector => page.$eval(selector, el => !!el.getClientRects().length)
  const click = selector => page.click(selector)
  const input = async (selector, value) => {
    await page.$eval(selector, (el, value) => {
      el.value = value
      el.dispatchEvent(new Event('input'))
      el.dispatchEvent(new Event('change'))
    }, value)
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())))
  }
  await page.waitForFunction(() => window.__printfit)
  assert(await visible('#printBedGroup'))
  assert(!await visible('#btnLaserCut'))
  const printer = () => page.$eval('#bedPreset', el => el.value)
  await click('a[href="#curling"]')
  await page.waitForSelector('#curling', { visible: true, timeout: 3000 })
  assert(await page.$eval('#curling', el => el.closest('details').open))
  await page.evaluate(() => window.scrollTo(0, 0))
  await checkEmail('DrawerFit 3D printing')
  assert.equal(await printer(), 'p2s')
  assert(await page.evaluate(() => {
    const { L, stats } = window.__printfit.current
    const grams = L.cells.reduce((sum, c) => sum + stats.get(c.height).cm3 * 1.27, 0)
    return document.querySelector('#statFilamentVal').textContent === `≈ ${Math.round(grams)} g`
      && document.querySelector('#statFilamentSub').textContent.includes('PETG')
  }))
  await click('#divXInc')
  await click('#lightweight')
  assert(await visible('#previewActions'))
  assert(!await visible('#btnDownloadAll') && !await visible('#dividerSettings'))
  await click('#scoop')
  assert(await page.evaluate(() => window.__printfit.current.L.params.scoop && window.__printfit.current.L.params.lightweight))
  if (process.env.SHOTS) {
    await page.$eval('#vaseOptions', el => el.scrollIntoView({ block: 'center' }))
    await page.screenshot({ path: 'vase-qa.png' })
  }
  await click('input[name=nozzle][value="0.8"]')
  await page.waitForFunction(() => location.search.includes('nozzle=0.8'))
  await page.reload()
  await page.waitForSelector('#vaseOptions', { visible: true })
  assert.equal(await page.$eval('[name=nozzle]:checked', el => el.value), '0.8')
  assert(await page.$eval('#scoop', el => el.checked))
  await click('#scoop')
  await click('#modeLaser')
  assert(!await visible('#vaseOptions') && await visible('#btnLaserCut'))
  await click('#modePrint')
  assert(await visible('#vaseOptions'))
  await click('#clearPreview')
  assert.equal(await page.$eval('#divXVal', el => el.textContent), '1')
  await click('#divXDec')
  await page.select('#bedPreset', 'a1-mini')
  await page.waitForFunction(() => document.querySelector('#rowsVal').textContent === '3')
  await page.select('#bedPreset', 'x2d')
  assert.equal(await page.$eval('#bedZ', el => el.valueAsNumber), 260)
  await page.select('#bedPreset', 'p1s')
  await click('#unitImperial')
  await click('#unitMetric')
  await page.waitForFunction(() => location.search.includes('printer=p1s'))
  await page.reload()
  await page.waitForFunction(() => window.__printfit)
  assert.equal(await printer(), 'p1s')
  await input('#bedX', 150)
  assert.equal(await printer(), 'custom')
  await input('#wall', 2)
  await click('#modeLaser')
  await checkEmail('DrawerFit laser cutting')
  assert(await visible('#laserPreview svg'))
  for (const id of ['wall', 'floor', 'cornerRadius', 'printBedGroup', 'btnDownloadAll', 'btnDownloadOne', 'slicerDropdown']) {
    assert(!await visible('#' + id), id)
  }
  assert.equal(await page.$eval('#colsVal', el => el.textContent), '3')
  await input('#sheetStock', 4)
  await click('#laserPicker select + button')
  await click('#unitImperial')
  await click('#viewTop')
  assert(await visible('#tableEditor .plan-bin'))
  await click('#viewLaser')
  assert.equal(await page.$eval('#laserPicker select', el => el.selectedIndex), 1)
  await click('#unitMetric')
  await input('#sheetX', 150)
  assert(await page.$eval('#btnLaserCut', el => el.disabled))
  assert(!await visible('#laserPicker select'))
  assert(await visible('#sheetFitNote'))
  await input('#sheetX', 610)
  await page.waitForFunction(() => location.search.includes('sx=610'))
  await page.reload()
  await page.waitForSelector('#laserPreview svg')
  assert.equal(await page.$eval('#sheetStock', el => el.valueAsNumber), 4)
  const download = selector => page.evaluate(async selector => {
    let file
    URL.createObjectURL = blob => { file = blob; return 'blob:test' }
    HTMLAnchorElement.prototype.click = () => {}
    document.querySelector(selector).click()
    return Array.from(new Uint8Array(await file.arrayBuffer()))
  }, selector)
  const files = unzipSync(Uint8Array.from(await download('#btnLaserCut')))
  assert(files['README.txt'])
  const first = strFromU8(files['sheet-001-4mm.svg'])
  assert(first.includes('width="610mm"'))
  assert(first.includes(await page.$eval('#laserPreview path', el => el.getAttribute('d'))))
  if (process.env.SHOTS) await page.screenshot({path: 'laser-qa.png'})
  await click('#modePrint')
  await page.waitForFunction(() => window.__printfit.viewer || document.querySelector('.no-webgl'))
  assert.equal(await printer(), 'custom')
  assert.equal(await page.$eval('#wall', el => el.valueAsNumber), 2)
  assert.equal(await page.$eval('#colsVal', el => el.textContent), '4')
  assert(!await visible('#laserPicker'))
  console.log('WebGL available:', await page.evaluate(() => !!window.__printfit.viewer))
  if (process.env.SHOTS) await page.screenshot({path: 'print-qa.png'})
  const print = unzipSync(Uint8Array.from(await download('#btnDownloadAll')))
  assert(Object.keys(print).some(name => name.endsWith('-x8.stl')))
  assert(!Object.keys(print).some(name => name.endsWith('.svg')))
  await click('[data-preset="stepped"]')
  assert(await visible('#previewActions'))
  if (process.env.SHOTS) {
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({path: 'stepped-qa.png'})
  }
  assert(!await visible('#btnDownloadAll'))
  assert(!await visible('#btnDownloadOne'))
  assert.deepEqual(await page.evaluate(() => window.__printfit.current.L.variantHeights), [50, 93])
  await input('[data-rh="0"]', 42)
  await page.waitForFunction(() => location.search.includes('rh=42'))
  await page.reload()
  await page.waitForSelector('#previewActions', {visible: true})
  assert.equal(await page.$eval('[data-rh="0"]', el => el.valueAsNumber), 42)
  await click('#modeLaser')
  assert(!await visible('#btnLaserCut'))
  assert(await visible('#laserPreview svg'))
  await click('#unlockPreview')
  assert(await visible('#proModal'))
  await click('#proClose')
  await click('#clearPreview')
  assert(await visible('#btnLaserCut'))
  assert.equal(await page.$eval('#drawerW', el => el.valueAsNumber), 600)
  await click('#rowHeightsToggle')
  await page.waitForSelector('#previewActions', {visible: true})
  assert(await page.evaluate(() => window.__printfit.current.L.variantHeights.length > 1))
  await click('#clearPreview')
  await click('#modePrint')
  await page.setViewport({width: 360, height: 800})
  await click('#modeLaser')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  if (process.env.SHOTS) await page.screenshot({path: 'mobile-qa.png'})
  await page.evaluateOnNewDocument(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind.startsWith('webgl') ? null : original.call(this, kind, ...args)
    }
  })
  await page.waitForFunction(() => location.search.includes('mode=laser'))
  await page.reload()
  await page.waitForSelector('#laserPreview svg')
  assert(!await page.evaluate(() => !!window.__printfit.viewer))
  await click('#modePrint')
  await page.waitForSelector('#viewerFallback', { visible: true })
  await click('#modeLaser')
  assert(!await visible('#viewerFallback'))
  assert(await visible('#viewLaser'))
  assert(await visible('#laserPreview svg'))
  await page.goto(new URL('skadisfit/', process.env.BASE_URL || 'http://localhost:4173/').href)
  await page.waitForFunction(() => document.querySelector('#stFilSub')?.textContent.includes('PETG'))
  await checkEmail('SkådisFit 3D printing')
  assert.deepEqual(errors, [])
  console.log('Mode switching, fit, units, SVG ZIP, reload and mobile checks passed')
} finally {
  await browser.close()
}
