import assert from 'node:assert/strict'
import puppeteer from 'puppeteer-core'
import { CONFIG } from '../src/config.js'

const base = process.env.BASE_URL || 'http://localhost:4173/'
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname))
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const [width, height] of [[360,640], [390,844], [1366,768], [390,664], [1440,900]]) {
    const context = await browser.createBrowserContext()
    const page = await context.newPage()
    page.on('pageerror', error => console.error(error.message))
    await page.setViewport({ width, height })
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: height === 844 || height === 768 ? 'dark' : 'light' }])
    const counts = []
    await page.setRequestInterception(true)
    page.on('request', req => {
      const url = new URL(req.url())
      if (url.origin === new URL(base).origin || url.protocol === 'data:') return req.continue()
      if (url.hostname === 'abacus.jasoncameron.dev') {
        counts.push(url.pathname.split('/').pop())
        return req.respond({ status: 200, headers: { 'Access-Control-Allow-Origin': '*' }, body: '{}' })
      }
      return req.abort()
    })
    await page.evaluateOnNewDocument(() => {
      const fetchLocal = window.fetch
      window.fetch = (url, options) => {
        if (String(url) === 'https://api.polar.sh/v1/customer-portal/license-keys/validate') {
          return Promise.resolve(Response.json({ status: JSON.parse(options.body).key === 'test-valid' ? 'granted' : 'revoked' }))
        }
        return fetchLocal(url, options)
      }
      document.addEventListener('click', e => {
        if (e.target.closest('#buyBtn')) e.preventDefault()
      }, true)
    })
    const ready = async query => {
      await page.goto(base + query)
      await page.waitForFunction(() => window.__printfit?.current)
      await page.evaluate(() => document.fonts.ready)
    }
    const visible = async selector => {
      await page.waitForSelector(selector, { visible: true })
      await new Promise(resolve => setTimeout(resolve, 300))
      assert.ok(await page.$eval(selector, el => {
        const rect = el.getBoundingClientRect()
        const card = el.closest('.modal-card')
        return rect.top >= 0 && rect.bottom <= innerHeight && rect.bottom <= card.getBoundingClientRect().bottom &&
          card.scrollTop === 0 && card.scrollWidth <= card.clientWidth
      }), selector + ' at ' + width + 'x' + height)
    }
    const capture = async name => {
      if (process.env.SHOTS) {
        await page.screenshot({ path: '../' + name + '-' + width + '.png' })
      }
    }
    await ready('?utm_source=ad_reddit')
    await page.waitForSelector('#btnDownloadAll', { visible: true })
    assert.deepEqual(counts, [])
    await page.evaluateOnNewDocument(() => Object.defineProperty(navigator, 'webdriver', { value: false }))
    await ready('?utm_source=hn')
    await page.click('#proBtn')
    await visible('#buyBtn')
    assert.equal(await page.$eval('#buyBtn', el => el.textContent), 'Unlock Pro — $9 once')
    await capture('header')
    assert.equal(await page.$eval('#buyBtn', el => el.href), CONFIG.checkoutUrl)
    await page.focus('#proClose')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'buyBtn')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Escape')
    await ready('?w=342&sc=1&utm_source=ad_reddit')
    await page.waitForSelector('#unlockPreview', { visible: true })
    await page.click('#unlockPreview')
    await visible('#buyBtn')
    await capture('export')
    await page.click('#buyBtn')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'licenseInput')
    await page.keyboard.press('Escape')
    await ready('?pro=success')
    await visible('#licenseInput')
    await capture('activate')
    assert.ok(await page.evaluate(() => document.activeElement.id === 'licenseInput' &&
      !document.querySelector('#buyBtn').getClientRects().length && !document.body.classList.contains('is-pro') &&
      window.__printfit.state.drawerW === 342 && window.__printfit.state.scoop))
    await page.keyboard.type('bad')
    await page.keyboard.press('Enter')
    await page.waitForSelector('#licenseMsg:not(:empty)')
    await page.$eval('#licenseInput', input => input.select())
    await page.keyboard.type('test-valid')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.body.classList.contains('is-pro') || document.querySelector('#licenseMsg').textContent)
    assert.equal(await page.$eval('#licenseMsg', el => el.textContent), '')
    await ready('?pro=success')
    assert.ok(await page.$('body.is-pro dialog:not([open])'))
    await page.click('#proBtn')
    await visible('#proActive')
    await page.click('#proRemove')
    await visible('#buyBtn')
    assert.deepEqual(counts.filter(k => k !== 'pv_home'), [
      'ref__hn', 'ev_pro_modal', 'ev_pro_buy_click', 'ref__adreddit', 'ev_pro_modal', 'ev_pro_buy_click',
      'ev_pro_return', 'ev_pro_unlock', 'ev_pro_return', 'ev_pro_modal',
    ])
    assert.equal(await page.evaluate(() => {
      Object.defineProperty(navigator, 'globalPrivacyControl', { value: true })
      let requests = 0
      window.fetch = () => { requests++ }
      window.__pfTrack('ev_pro_return')
      return requests
    }), 0)
    console.log(width, height, 'passed')
    await context.close()
  }
} finally {
  await browser.close()
}
