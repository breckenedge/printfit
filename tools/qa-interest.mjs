import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome'),
  args: ['--disable-webgl'],
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setRequestInterception(true)
  page.on('request', request => {
    const { origin, pathname } = new URL(request.url())
    if (origin !== 'https://drawer.test') return request.abort()
    if (pathname === '/') return request.respond({ contentType: 'text/html', body: readFileSync('docs/index.html') })
    if (/^\/assets\/[\w.-]+\.js$/.test(pathname)) {
      return request.respond({ contentType: 'text/javascript', body: readFileSync('docs' + pathname) })
    }
    return request.abort()
  })
  await page.evaluateOnNewDocument(() => {
    const flags = new URLSearchParams(location.search)
    if (flags.has('clock')) Date.now = () => Number(flags.get('clock'))
    Object.defineProperty(navigator, 'webdriver', { value: flags.has('automation') })
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: flags.has('gpc') })
    if (flags.has('paid')) localStorage.setItem('printfit:license:v1', JSON.stringify({ key: 'test', payload: { plan: 'pro', v: 1 } }))
    localStorage.setItem('printfit:units', 'metric')
    window.hits = []
    window.fetch = async (url, options) => {
      hits.push({ url, options })
      return new Response('{}')
    }
  })
  async function open(query) {
    await page.goto('https://drawer.test/?' + query)
    await page.waitForFunction(() => window.__printfit)
  }
  async function expect(...keys) {
    const hits = await page.evaluate(() => window.hits.splice(0))
    for (const {url, options} of hits) {
      assert.match(url, /^https:\/\/abacus\.jasoncameron\.dev\/hit\/printfit-app\/(?:[a-z_]+|ret_\d{8}_(?:first|return7|repeat30))$/)
      assert.equal(options.credentials, 'omit')
      assert.equal(options.referrerPolicy, 'no-referrer')
    }
    const actual = hits.map(h => h.url.split('/').pop()).filter(k => /^ev_pro_(header|try_|download|remove)/.test(k))
    assert.deepEqual(actual.sort(), keys.map(k => 'ev_pro_' + k).sort())
  }
  const click = id => page.evaluate(id => document.getElementById(id).click(), id)
  const base = 'w=320&d=180&c=2&r=2&h=80'
  for (const [feature, control] of Object.entries({
    split: 'splitBins', lightweight: 'lightweight', scoop: 'scoop', rows: 'rowHeightsToggle', heights: 'viewTop', color: 'binColor',
  })) {
    await open(feature === 'split' ? 'w=320&d=180&c=1&r=2' : base)
    await expect()
    if (feature === 'color') {
      await page.evaluate(() => {
        const picker = document.querySelector('#binColor')
        for (const value of ['#123456', '#fedcba']) {
          picker.value = value
          picker.dispatchEvent(new Event('input'))
          picker.dispatchEvent(new Event('change'))
        }
      })
    } else {
      await click(control)
      if (feature === 'heights') await page.evaluate(() => {
        for (const value of ['41', '42']) {
          document.querySelector('.bin-size [data-dimension=z]').click()
          const field = document.querySelector('.plan-input')
          field.value = value
          field.blur()
        }
      })
    }
    await page.evaluate(() => window.__printfit.runUpdate(false))
    await expect('try_' + feature)
    await click('unlockPreview')
    await expect('download', 'download_' + feature)
    await click('proClose')
    await click('clearPreview')
    await expect('remove', 'remove_' + feature)
  }
  await open(base)
  await click('splitBins')
  await expect()
  await open(base + '&mode=laser&color=abcdef&split=1&vase=1&sc=1')
  await click('unlockPreview')
  await expect('download', 'download_scoop')
  await click('proClose')
  await open(base + '&sc=1&color=123456&split=1')
  await expect()
  await open('')
  await expect()
  await click('proBtn')
  await expect('header')
  await click('proClose')
  await click('btnDownloadAll')
  await expect('download', 'download_scoop', 'download_color')
  await click('proClose')
  await click('clearPreview')
  await expect('remove', 'remove_scoop', 'remove_color')
  await click('scoop')
  await click('scoop')
  await click('scoop')
  await expect('try_scoop', 'try_scoop')
  await open(base + '&pro=success')
  await expect()
  for (const flag of ['automation', 'gpc', 'paid']) {
    await open(base + '&' + flag)
    await click('scoop')
    await click('proBtn')
    await click('proClose')
    await click('unlockPreview')
    await click('proClose')
    await click('clearPreview')
    await expect()
  }
  // Actual free ZIP export through the shipped UI, with mocked counter requests
  // and a fixed clock. Reloads inside the first session must not count as a return.
  await page.evaluate(() => localStorage.clear())
  const firstAt = Date.parse('2026-12-24T12:00:00Z')
  async function retentionHits(...keys) {
    const hits = await page.evaluate(() => window.hits.splice(0))
    const actual = hits.map(h => h.url.split('/').pop()).filter(k => k.startsWith('ret_'))
    assert.deepEqual(actual.sort(), keys.map(k => 'ret_20261221_' + k).sort())
    for (const {url, options} of hits.filter(h => h.url.includes('/ret_'))) {
      assert.match(url, /^https:\/\/abacus\.jasoncameron\.dev\/hit\/printfit-app\/ret_20261221_(?:first|return7|repeat30)$/)
      assert.equal(options.credentials, 'omit')
      assert.equal(options.referrerPolicy, 'no-referrer')
    }
    return hits.map(h => h.url.split('/').pop())
  }
  await open(base + '&clock=' + firstAt)
  await retentionHits()
  await click('btnDownloadAll')
  assert.ok((await retentionHits('first')).includes('ev_drawer_zip'))
  await open(base + '&clock=' + (firstAt + 10 * 60000))
  await retentionHits()
  await click('btnDownloadAll')
  assert.ok((await retentionHits()).includes('ev_drawer_zip'))
  await open(base + '&clock=' + (firstAt + 45 * 60000))
  await retentionHits('return7')
  await click('btnDownloadAll')
  assert.ok((await retentionHits('repeat30')).includes('ev_drawer_zip'))
  await page.evaluate(() => localStorage.clear())
  await open(base + '&gpc&clock=' + firstAt)
  await click('btnDownloadAll')
  assert.deepEqual(await retentionHits(), [])
  assert.equal(await page.evaluate(() => localStorage.getItem('printfit-retention-v1')), null)
  assert.deepEqual(errors, [])
  console.log('DrawerFit Pro interest and project retention browser checks passed')
} finally {
  await browser.close()
}
