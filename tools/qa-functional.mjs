/*
 * End-to-end functional QA in headless Chrome.
 *   1. start local server: npm run serve
 *   2. node tools/qa-functional.mjs
 */
import { join } from 'node:path'
import puppeteer from 'puppeteer-core'
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { unzipSync, strFromU8 } from 'fflate'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173/'
const DL = mkdtempSync(join(process.env.TEMP, 'printfit-downloads-'))
const LICENSE = readFileSync('C:/Users/aaron/AppData/Local/Temp/test-license.txt', 'utf8').trim()

let passed = 0
let failed = 0
function check(name, cond, detail = '') {
  if (cond) { passed++; console.log(`  ok  ${name}`) }
  else { failed++; console.error(`FAIL  ${name} ${detail}`) }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--enable-unsafe-swiftshader'],
})
const bcdp = await browser.target().createCDPSession()
await bcdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL, eventsEnabled: true })

const logs = []
async function newPage(url = BASE) {
  const ctx = await browser.createBrowserContext()
  await bcdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL, eventsEnabled: true, browserContextId: ctx.id }).catch((e) => console.log('ctx download behavior:', e.message))
  const page = await ctx.newPage()
  await page.emulateTimezone('Europe/Berlin')
  await page.setViewport({ width: 1440, height: 1000 })
  page.on('console', (m) => { if (m.type() === 'error') logs.push(`[console.error] ${m.text()}`) })
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`))
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 45000 })
  await sleep(700)
  return page
}
const stats = (page) => page.evaluate(() => ({
  each: document.querySelector('#statEachVal').textContent,
  eachSub: document.querySelector('#statEachSub').textContent,
  bins: document.querySelector('#statBinsVal').textContent,
  binsSub: document.querySelector('#statBinsSub').textContent,
  fil: document.querySelector('#statFilamentVal').textContent,
  fill: document.querySelector('#statFillVal').textContent,
  allLabel: document.querySelector('#downloadAllLabel').textContent,
  url: location.search,
  pro: window.__printfit.pro,
  state: window.__printfit.state,
  variants: window.__printfit.current.L.variantHeights,
}))
async function waitDownload(namePart, tries = 60) {
  for (let i = 0; i < tries; i++) {
    const files = readdirSync(DL).filter((f) => !f.endsWith('.crdownload'))
    const hit = files.find((f) => f.includes(namePart))
    if (hit && statSync(`${DL}/${hit}`).size > 0) return hit
    await sleep(150)
  }
  return null
}

console.log('\n1. Fresh load + live inputs')
{
  const page = await newPage()
  let s = await stats(page)
  check('default 6 bins (3x2)', s.bins === '6' && s.binsSub === '3 × 2 grid', JSON.stringify(s))
  check('default bin dims 168.3 × 215.1 × 76.2', s.each === '168.3 × 215.1 × 76.2 mm', s.each)
  check('fresh load has no pro', s.pro === false)
  await page.click('#drawerW')
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.type('#drawerW', '600')
  await page.keyboard.press('Tab')
  await sleep(400)
  s = await stats(page)
  check('width change updates bin width to 199.0', s.each === '199.0 × 215.1 × 76.2 mm', s.each)
  check('url reflects width', s.url.includes('w=600'), s.url)
  await page.click('#colsInc')
  await sleep(350)
  s = await stats(page)
  check('add column -> 8 bins (4x2)', s.bins === '8' && s.binsSub === '4 × 2 grid', JSON.stringify({ bins: s.bins, sub: s.binsSub }))
  check('bin width shrinks after adding column', s.each.startsWith('148.8 ×'), s.each)
  // blurs / clamps
  await page.click('#drawerW')
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.type('#drawerW', '50')
  await page.keyboard.press('Tab')
  await sleep(300)
  s = await stats(page)
  check('below-min width clamps to 80', s.state.drawerW === 80 || s.state.drawerW === 80, `state.drawerW=${s.state.drawerW}`)

  console.log('\n2. Presets')
  const chips = await page.$$('.chip')
  await chips[1].click() // Kitchen drawer
  await sleep(500)
  s = await stats(page)
  check('kitchen preset: 8 bins 4x2', s.bins === '8' && s.binsSub === '4 × 2 grid')
  check('kitchen preset: drawer 762x482.6x101.6', s.state.drawerW === 762 && s.state.drawerD === 482.6 && s.state.drawerH === 101.6)
  check('kitchen preset: scoop skipped without pro', s.state.scoop === false)
  check('kitchen preset: dividers applied', s.state.divX === 2 && s.state.divY === 0)
  check('kitchen chip active', await page.$eval('.chip.is-active', (el) => el.textContent.includes('Kitchen')))

  console.log('\n3. Pro gating + purchase modal')
  await page.click('label[for="scoop"]')
  await sleep(250)
  check('scoop previews without a license', (await stats(page)).state.scoop && !await page.$eval('#proModal', d => d.open))
  await page.click('#unlockPreview')
  check('preview download opens Pro modal', await page.$eval('#proModal', d => d.open))
  const modalScreenshot = 'C:/Users/aaron/AppData/Local/Temp/qa-modal.png'
  await page.screenshot({ path: modalScreenshot })
  // invalid key
  await page.type('#licenseInput', 'PF1.not-a-real-key.aaaa')
  await page.click('#licenseApply')
  await sleep(300)
  const err = await page.$eval('#licenseMsg', (el) => el.textContent)
  check('invalid license shows error', err.length > 5 && !(await page.evaluate(() => window.__printfit.pro)), err)
  // valid key
  await page.click('#licenseInput')
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.type('#licenseInput', LICENSE)
  await page.click('#licenseApply')
  await sleep(500)
  check('valid license unlocks Pro', await page.evaluate(() => window.__printfit.pro === true))
  check('modal closed after unlock', await page.$eval('#proModal', (d) => !d.open))
  check('body has is-pro', await page.evaluate(() => document.body.classList.contains('is-pro')))
  check('topbar shows unlocked', (await page.$eval('#proBtnText', (el) => el.textContent)).includes('unlocked'))

  console.log('\n4. Pro features')
  await sleep(450)
  s = await stats(page)
  check('finger scoop enables', s.state.scoop === true)
  const volScoop = await page.evaluate(() => window.__printfit.current.stats.get(window.__printfit.current.L.binH).volume)
  await page.click('label[for="scoop"]')
  await sleep(450)
  const volPlain = await page.evaluate(() => window.__printfit.current.stats.get(window.__printfit.current.L.binH).volume)
  check('scoop removes material', volScoop < volPlain, `${volScoop} vs ${volPlain}`)
  await page.click('label[for="scoop"]')
  await sleep(450)
  check('scoop re-enabled for export tests', (await stats(page)).state.scoop === true)
  // stepped rows
  await page.click('label[for="rowHeightsToggle"]')
  await sleep(450)
  const rhCount = await page.$$eval('#rowHeightsEditor input', (els) => els.length)
  check('row height editor appears with 2 inputs', rhCount === 2, String(rhCount))
  const inputs = await page.$$('#rowHeightsEditor input')
  await inputs[0].click()
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.keyboard.type('50')
  await inputs[1].click()
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.keyboard.type('86')
  await page.keyboard.press('Tab')
  await sleep(500)
  s = await stats(page)
  check('stepped rows: 2 variants', s.variants.length === 2, JSON.stringify(s.variants))
  check('stepped rows: stats show heights', s.eachSub.includes('50.0 / 86.0'), s.eachSub)
  check('stepped rows: each bin value W×D', s.each === '189.3 × 240.5 mm', s.each)
  // impossible row-height clamps
  await inputs[1].click()
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control')
  await page.keyboard.type('999')
  await page.keyboard.press('Tab')
  await sleep(400)
  s = await stats(page)
  check('row height clamps to drawer height - clearance (101.6)', s.variants.includes(101.6), JSON.stringify(s.variants))

  console.log('\n5. Downloads')
  await page.click('#btnDownloadAll')
  const zipName = await waitDownload('.zip')
  check('ZIP downloaded', !!zipName, zipName || 'none')
  if (zipName) {
    const zip = unzipSync(new Uint8Array(readFileSync(`${DL}/${zipName}`)))
    const names = Object.keys(zip)
    const stls = names.filter((n) => n.endsWith('.stl'))
    check('ZIP has two STL variants for eight bins', stls.length === 2 && stls.every(name => name.endsWith('-x4.stl')), `${stls.length}: ${names.join(', ')}`)
    check('ZIP has README.txt', names.includes('README.txt'))
    check('ZIP has both height variants', stls.some((n) => n.includes('x50.0mm')) && stls.some((n) => n.includes('x101.6mm')), stls.join(', '))
    const bytes = zip[stls[0]]
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    const ntris = dv.getUint32(80, true)
    check('STL binary is consistent', bytes.byteLength === 84 + 50 * ntris && ntris > 50, `${bytes.byteLength} bytes, ${ntris} tris`)
    const readme = strFromU8(zip['README.txt'])
    check('README includes settings', readme.includes('Drawer inside') && readme.includes('Print tips'))
  }
  await page.click('#btnDownloadOne')
  await sleep(300)
  let stlFile = null
  for (let i = 0; i < 40 && !stlFile; i++) {
    stlFile = readdirSync(DL).find((f) => f.endsWith('.stl'))
    if (!stlFile) await sleep(150)
  }
  check('single STL downloaded', !!stlFile, readdirSync(DL).join(', ') || 'none')
  if (stlFile) {
    const buf = readFileSync(`${DL}/${stlFile}`)
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
    check('single STL is tallest variant, 101.6mm, valid', stlFile.includes('x101.6mm') && buf.byteLength === 84 + 50 * dv.getUint32(80, true), stlFile)
  }

  console.log('\n6. View controls + share URL reload')
  await page.click('#viewTop')
  await sleep(200)
  check('top view active', await page.$eval('#viewTop', (b) => b.classList.contains('is-active')))
  await page.click('#viewIso')
  const savedUrl = await page.evaluate(() => location.href)
  check('share URL carries pro params', savedUrl.includes('sc=1') && savedUrl.includes('rh='), savedUrl)
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(800)
  s = await stats(page)
  check('reload restores pro + stepped rows', s.pro === true && s.variants.length === 2, JSON.stringify({ pro: s.pro, v: s.variants }))
  check('reload restores scoop', s.state.scoop === true)
  await page.screenshot({ path: 'C:/Users/aaron/AppData/Local/Temp/qa-pro-stepped.png' })
  await page.click('#lightweight')
  await page.click('input[name="nozzle"][value="0.6"]')
  await page.click('#btnDownloadAll')
  const bundle = await waitDownload('drawerfit-lightweight-scoop-0.6mm')
  check('stepped lightweight scoop ZIP downloads', !!bundle)
  if (bundle) {
    const files = unzipSync(readFileSync(join(DL, bundle)))
    check('one scooped project per stepped height', Object.keys(files).length === 2 &&
      Object.keys(files).every(name => name.endsWith('print-4.3mf')))
    for (const file of Object.values(files)) {
      const config = JSON.parse(strFromU8(unzipSync(file)['Metadata/project_settings.config']))
      check('scooped export has one layered wall', config.wall_generator === 'arachne' && config.spiral_mode === '0' && config.wall_loops === '1')
    }
  }
  await page.click('#scoop')
  await page.click('#rowHeightsToggle')
  await page.waitForSelector('#btnDownloadAll[data-mode="vase"]')
  await page.click('input[name="nozzle"][value="0.8"]')
  await page.click('#btnDownloadAll')
  const project = await waitDownload('print-8.3mf')
  check('uniform vase downloads as a single 3MF', !!project)
  if (project) {
    const files = unzipSync(readFileSync(join(DL, project)))
    const config = JSON.parse(strFromU8(files['Metadata/project_settings.config']))
    check('download retains chosen nozzle and spiral mode', config.nozzle_diameter[0] === '0.8' && config.spiral_mode === '1')
  }
  await page.click('#viewTop')
  await page.focus('[data-axis="x"]')
  await page.keyboard.press('ArrowRight')
  await page.waitForSelector('#btnDownloadAll[data-mode="vase"]')
  await page.click('#btnDownloadAll')
  const custom = await waitDownload('drawerfit-vase-0.8mm.zip')
  check('resized columns export separate lightweight projects', !!custom)
  if (custom) {
    const files = unzipSync(readFileSync(join(DL, custom)))
    const projects = Object.keys(files).filter(n => n.endsWith('.3mf'))
    check('custom vase files have the right quantities', projects.length === 3 &&
      projects.filter(n => n.endsWith('print-2.3mf')).length === 2 &&
      projects.some(n => n.endsWith('print-4.3mf')))
  }
  await page.click('[data-edit="undo"]')
  await page.click('#viewIso')
  await page.click('#scoop')
  await page.click('#lightweight')
  check('standard mode restores dividers and scoop', await page.evaluate(() =>
    window.__printfit.current.L.params.divX === 2 && window.__printfit.current.L.params.scoop))
  check('no horizontal overflow on desktop', !(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)))

  for (const [w,extra,expected] of [
    [406.4,'',['part-1-of-2-x1','part-2-of-2-x1','pin-x2']],
    [754,'&r=2',['part-1-of-3-x2','part-2-of-3-x2','part-3-of-3-x2','pin-x8']],
    [450,'&table='+encodeURIComponent(JSON.stringify({x:[1,1,1],y:[1],boxes:[[0,0,2,1,0,0]]})),
      ['part-1-of-2-x1','part-2-of-2-x1','whole-x1','pin-x2']],
    [355.6,'?mode=print&printer=p2s&w=355.6&d=450.85&h=50.8&c=4&r=5&cr=10&table=%7B%22x%22%3A%5B87.7%2C87.7%2C87.7%2C87.7%5D%2C%22y%22%3A%5B88.9%2C88.9%2C88.9%2C88.9%2C88.9%5D%2C%22boxes%22%3A%5B%5B0%2C4%2C2%2C1%2C0%2C0%5D%2C%5B2%2C4%2C2%2C1%2C0%2C0%5D%2C%5B0%2C0%2C4%2C4%2C0%2C0%5D%5D%7D',
      ['front-left-x1','front-right-x1','back-left-x1','back-right-x1','whole-x2','printfit-pin-x4','printfit-center-pin-x4']],
  ]) {
    await page.goto(BASE + (extra.startsWith('?') ? extra : `?w=${w}&d=101.6&h=50.8&c=1&bx=256&by=256&split=1` + (extra || '&r=1')))
    await page.waitForSelector('#btnDownloadAll[data-mode="parts"]')
    await page.click('#btnDownloadAll')
    const file = await waitDownload('drawerfit-parts-'+w)
    check('one ZIP for split layout ' + w, !!file)
    if (!file) continue
    const zip = unzipSync(new Uint8Array(readFileSync(join(DL,file))))
    const guide = strFromU8(zip['README.txt'])
    const names = Object.keys(zip).filter(n=>n.endsWith('.stl'))
    check('all sections and quantities match the guide ' + w,
      names.length === expected.length && expected.every(suffix=>names.some(n=>n.endsWith(suffix+'.stl') && guide.includes(n))) &&
      names.every(n=>zip[n].length > 84 && zip[n].length === 84 + 50 * new DataView(zip[n].buffer,zip[n].byteOffset).getUint32(80,true)), names.join(', '))
    if (w === 450 || w === 355.6) {
      check('slicer 3MF button stays available for split custom layout ' + w, await page.evaluate(() =>
        !document.getElementById('slicerDropdown').hidden && !document.getElementById('btnOpenBambu').disabled))
      await page.click('#btnOpenBambu')
      const mf = await waitDownload(w === 450 ? '450.0x101.6mm.3mf' : '355.6x450.9mm.3mf')
      check('split custom layout downloads 3MF ' + w, !!mf && mf.endsWith('.3mf'), mf || '')
      if (mf) {
        const mfZip = unzipSync(new Uint8Array(readFileSync(join(DL, mf))))
        const xml = strFromU8(mfZip['3D/3dmodel.model'])
        check('split custom 3MF contains every part ' + w, (xml.match(/<object /g) || []).length === expected.length)
      }
    }
    if (w === 355.6) {
      check('automatic split switch on', await page.$eval('#splitBins', e=>e.checked))
      await page.waitForFunction(()=>window.__printfit.viewer?.helpersGroup?.getObjectByName('split-seams'))
      check('only merged bin has seam guides', await page.evaluate(()=>{
        const {L,parts}=window.__printfit.current
        return L.cells.map(c=>parts.seams.get(c.key)?.length || 0).join(',') === '2,0,0'
      }))
      await page.click('#splitBins')
      await page.waitForFunction(()=>location.search.includes('split=0'))
      check('seam guides removed when disabled', await page.evaluate(()=>
        !window.__printfit.viewer.helpersGroup.getObjectByName('split-seams')))
      await page.reload()
      check('explicit opt-out persists', await page.$eval('#splitBins', e=>!e.checked))
    }
  }
}

console.log('\n7. Shared Pro URL on a fresh browser (license absent)')
{
  const page = await newPage(BASE + '?w=600&d=440&h=95&c=3&r=2&sc=1&rh=50,93&dy=1')
  const s = await stats(page)
  check('fresh visitor previews shared Pro layout', s.bins === '6' && !s.pro && s.state.scoop && s.variants.length === 2, JSON.stringify({ pro: s.pro, state: s.state, v: s.variants }))
  check('non-pro params still applied (divider, dims)', s.state.divY === 1 && s.state.drawerW === 600 && s.state.drawerH === 95)
  check('shared preview gates downloads', await page.$eval('#fileActions', el => el.hidden))
}

console.log('\n8. Mobile viewport')
{
  const page = await browser.newPage()
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  await sleep(900)
  check('no horizontal overflow on mobile', !(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)))
  const order = await page.evaluate(() => {
    const p = document.querySelector('.preview').getBoundingClientRect()
    const c = document.querySelector('.controls').getBoundingClientRect()
    return p.top < c.top
  })
  check('preview appears above controls on mobile', order)
  await page.click('#btnDownloadOne')
  await sleep(300)
  await sleep(500)
  check('mobile download works', readdirSync(DL).filter((f) => f.endsWith('.stl')).length >= 2, readdirSync(DL).join(', '))
  await page.close()
}

check('no console/page errors during entire run', logs.length === 0, '\n' + logs.join('\n'))
await browser.close()
console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
