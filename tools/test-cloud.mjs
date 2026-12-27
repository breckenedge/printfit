import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { build } from 'esbuild'
import puppeteer from 'puppeteer-core'
import worker from '../cloud/worker.js'
import { CONFIG } from '../src/config.js'

const db = new DatabaseSync(':memory:')
db.exec(readFileSync('cloud/schema.sql', 'utf8'))
const env = {
  SITE: 'https://printfit.test',
  DB: {
    prepare(sql) {
      const stmt = db.prepare(sql)
      return { bind: (...args) => ({
        first: () => stmt.get(...args), all: () => ({ results: stmt.all(...args) }),
        run: () => stmt.run(...args)
      }) }
    },
    batch: statements => statements.map(stmt => stmt.run())
  }
}
let link
const revoked = new Set()
const original = globalThis.fetch
globalThis.fetch = async (url, opts) => {
  const u = new URL(url)
  if (u.hostname === 'api.resend.com') {
    link = JSON.parse(opts.body).text.split('\n')[2]
    return Response.json({})
  }
  if (u.hostname !== 'api.polar.sh') return original(url, opts)
  const id = u.searchParams.get('email')?.split('@')[0] || u.pathname.split('/')[3]
  const buyer = { id, email: id + '@test.dev', organization_id: CONFIG.polarOrgId,
    granted_benefits: id === 'free' || revoked.has(id) ? [] : [{ benefit_id: CONFIG.polarBenefitId }] }
  return Response.json(u.search ? { items: [buyer] } : buyer)
}
const tasks = []
async function dispatch(req) {
  const res = await worker.fetch(req, env, { waitUntil: task => tasks.push(task) })
  await Promise.all(tasks.splice(0))
  return res
}
async function call(path, data, cookie = '', expected = 200) {
  const res = await dispatch(new Request(env.SITE + '/' + path, {
    method: 'POST', headers: { origin: env.SITE, cookie, 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }))
  assert.equal(res.status, expected, path)
  if (expected === 200) return { ...await res.json(), cookie: res.headers.get('set-cookie')?.split(';')[0] }
}
async function login(user) {
  const challenge = crypto.randomUUID()
  link = null
  await call('request', { challenge, email: user + '@test.dev' })
  if (user === 'free') return assert.equal(link, null)
  const token = link.split('=')[1]
  await call('verify', { token, challenge: crypto.randomUUID() }, '', 401)
  const { cookie } = await call('verify', { token, challenge })
  await call('verify', { token, challenge }, '', 401)
  const { scope } = await call('session', {}, cookie)
  return Object.assign((path, data, status) => call(path, { scope, ...data }, cookie, status), { scope })
}
await login('free')
const challenge = crypto.randomUUID()
await call('request', { challenge, email: 'expired@test.dev' })
db.exec("UPDATE access SET expires=1 WHERE kind='link'")
await call('verify', { challenge, token: link.split('=')[1] }, '', 401)
const expired = await login('expired')
db.exec("UPDATE access SET expires=1 WHERE kind='session'")
await expired('list', { offset: 0 }, 401)
const former = await login('former')
revoked.add('former')
await former('session', {}, 401)
await former('list', { offset: 0 }, 401)
const a = await login('one'), b = await login('two')
const design = { name: 'sample', tool: 'drawer', data: { v: 1, state: { drawerW: 450 } } }
await a('create', { ...design, tool: 'other' }, 400)
const { id } = await a('create', design)
db.prepare("UPDATE designs SET tool='other' WHERE id=?").run(id)
assert.deepEqual((await a('list', { offset: 0 })).items, [])
await a('open', { id, revision: 1 }, 409)
await a('save', { id, revision: 1, ...design }, 409)
db.prepare("UPDATE designs SET tool='drawer' WHERE id=?").run(id)
await b('open', { id, revision: 1 }, 409)
await b('list', { scope: a.scope, offset: 0 }, 401)
await b('save', { id, revision: 1, ...design }, 409)
await b('rename', { id, revision: 1, name: 'other' }, 409)
await b('delete', { id, revision: 1 }, 409)
assert.deepEqual((await b('list', { offset: 0 })).items, [])
await a('save', { id, revision: 1, ...design })
await a('save', { id, revision: 1, ...design }, 409)
await a('rename', { id, revision: 2, name: 'new' })
await a('delete', { id, revision: 3 })
assert.deepEqual((await b('list', { offset: 0, trash: true })).items, [])
await b('restore', { id, revision: 4 }, 409)
await a('open', { id, revision: 4 }, 409)
assert.equal((await a('list', { offset: 0, trash: true })).items[0].name, 'new')
await a('restore', { id, revision: 4 })
assert.deepEqual((await a('open', { id, revision: 5 })).data, design.data)
await a('delete', { id, revision: 5 })
db.exec('UPDATE designs SET deleted=1')
await a('restore', { id, revision: 6 }, 409)
assert.deepEqual((await a('list', { offset: 0, trash: true })).items, [])
await worker.scheduled({}, env)
assert.equal(db.prepare('SELECT COUNT(*) n FROM designs').get().n, 0)
await a('logout', {})
await a('session', {}, 401)
console.log('Cloud API checks passed')
if (!process.argv.includes('--browser')) process.exit(0)

const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  if (req.method === 'POST') {
    let body = ''
    for await (const chunk of req) body += chunk
    const result = await dispatch(new Request(env.SITE + path, { method: 'POST', body, headers: req.headers }))
    res.writeHead(result.status, Object.fromEntries(result.headers))
    return res.end(await result.text())
  }
  if (path === '/') {
    res.setHeader('Content-Type', 'text/html')
    return res.end(readFileSync('site' + path + 'index.html', 'utf8').replaceAll(/app-[\w-]+\.js/g, 'app.js'))
  }
  if (path === '/assets/app.js') {
    res.setHeader('Content-Type','text/javascript')
    return res.end(script)
  }
  if (path === '/assets/styles.css') {
    res.setHeader('Content-Type','text/css')
    return res.end(readFileSync('src/' + path.split('/').pop()))
  }
  res.writeHead(404).end()
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
env.SITE = 'http://127.0.0.1:' + server.address().port
const script = (await build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', write: false,
  plugins: [{ name: 'local', setup(b) {
    b.onLoad({ filter: /src[\\/]config.js$/ }, () => ({
      contents: 'export const CONFIG=' + JSON.stringify({ ...CONFIG, cloudApi: env.SITE })
    }))
  } }]
})).outputFiles[0].text
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--enable-unsafe-swiftshader'] })
try {
  let page = await browser.newPage()
  await page.emulateTimezone('Europe/Berlin')
  page.setDefaultTimeout(12000)
  page.on('pageerror', console.error)
  const click = async selector => { await page.waitForSelector(selector, { visible: true }); await page.click(selector) }
  const browse = '.cloud-bar button:nth-child(2)'
  const submit = '.cloud-dialog form button'
  async function restore(user = 'browser') {
    await page.goto(env.SITE + '/?w=402')
    await click(browse)
    await page.type('.cloud-dialog input', user + '@test.dev')
    const sent = page.waitForResponse(r => r.url().endsWith('/request'))
    await click(submit)
    await sent
    await page.goto(link)
    await page.waitForFunction(() => window.__printfit?.pro && document.querySelector('.cloud-dialog[open] h2')?.textContent === 'My designs')
    assert.ok(!page.url().includes('restore='))
  }
  await restore()
  const table = { x: [1, 2, 1], y: [1, 2], boxes: [[0, 0, 2, 1, 1, 0]] }
  const colors = { '0,0': '#36a49a', '2,1': '#ffaf64' }
  await page.goto(env.SITE + '/?' + new URLSearchParams({
    w: 402, d: 320, table: JSON.stringify(table), colors: JSON.stringify(colors)
  }))
  await click('.cloud-bar button')
  await page.type('.cloud-dialog input','Kitchen')
  await click(submit)
  const saved = () => page.waitForFunction(() => document.querySelector('.cloud-bar span')?.textContent === 'Kitchen · Saved to cloud')
  await saved()
  await page.evaluate(() => {
    const el = document.querySelector('#drawerW')
    el.value = '471'
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await page.waitForFunction(() => document.querySelector('.cloud-bar span').textContent.includes('Saving'))
  await saved()
  const cdp = await page.createCDPSession()
  await cdp.send('Storage.clearDataForOrigin', { origin: env.SITE, storageTypes: 'all' })
  await cdp.send('Network.clearBrowserCookies')
  await restore()
  await page.$eval('.cloud-preview', svg => {
    const bins = svg.querySelectorAll('rect')
    if (svg.viewBox.baseVal.width !== 471 || bins.length !== 5 ||
        bins[0].getAttribute('fill') !== '#36a49a' || bins[0].y.baseVal.value <= bins[2].y.baseVal.value ||
        bins[0].width.baseVal.value < 2.9 * bins[1].width.baseVal.value ||
        svg.querySelectorAll('path').length !== 1) throw Error('Saved layout preview mismatch')
  })
  await click('.cloud-dialog article button')
  await saved()
  assert.equal(await page.evaluate(() => window.__printfit.state.drawerW), 471)
  const draftBtn = '.cloud-bar button:last-child'
  assert.equal(await page.$eval(draftBtn, el => el.textContent), 'Local draft')
  await click(draftBtn)
  await page.waitForFunction(() => document.querySelector('.cloud-bar span')?.textContent === 'Local draft')
  assert.equal(await page.$eval(draftBtn, el => el.textContent), 'Exit local draft')
  await Promise.all([page.waitForNavigation(), click(draftBtn)])
  await saved()
  assert.equal(await page.evaluate(() => window.__printfit.state.drawerW), 471)
  assert.equal(await page.$eval(draftBtn, el => el.textContent), 'Local draft')
  await click(draftBtn)
  await page.waitForFunction(() => document.querySelector('.cloud-bar span')?.textContent === 'Local draft')
  await page.evaluate(() => {
    const el = document.querySelector('#drawerW')
    el.value = '512'
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await page.waitForFunction(() => window.__printfit.state.drawerW === 512)
  page.once('dialog', d => d.dismiss())
  await click(draftBtn)
  assert.equal(await page.$eval('.cloud-bar span', el => el.textContent), 'Local draft')
  assert.equal(await page.evaluate(() => window.__printfit.state.drawerW), 512)
  page.once('dialog', d => d.accept())
  await Promise.all([page.waitForNavigation(), click(draftBtn)])
  await saved()
  assert.equal(await page.evaluate(() => window.__printfit.state.drawerW), 471)
  assert.equal(await page.$eval(draftBtn, el => el.textContent), 'Local draft')
  const first = page
  const fresh = await browser.createBrowserContext()
  page = await fresh.newPage()
  await restore('second')
  assert.equal(await page.$('.cloud-dialog article'), null)
  const signOut = async () => {
    await Promise.all([page.waitForNavigation(), click('.cloud-dialog > div > button:last-child')])
    await page.waitForFunction(() => window.__printfit?.pro === false)
  }
  await signOut()
  await restore()
  await click('.cloud-dialog article button:last-child')
  await page.waitForFunction(() => !document.querySelector('.cloud-dialog article'))
  await click('.cloud-dialog > div > button')
  await click('.cloud-dialog article button')
  await page.waitForFunction(() => !document.querySelector('.cloud-dialog article'))
  await click('.cloud-dialog > div > button')
  await click('.cloud-dialog article button')
  await saved()
  assert.equal(await page.evaluate(() => window.__printfit.state.drawerW), 471)
  await click(browse)
  await signOut()
  assert.equal(await first.evaluate(() => window.__printfit.pro), true)
  await page.evaluate(() => localStorage.setItem('printfit:license:v1', JSON.stringify({
    key: 'polar-test-key', payload: { v: 1, plan: 'pro', sub: 'buyer@test.dev' }
  })))
  await page.goto(env.SITE + '/')
  await page.waitForSelector('.cloud-bar button')
  assert.equal(await page.$eval('.cloud-bar button', el => el.textContent), 'Save design')
  await click('.cloud-bar button')
  await page.waitForSelector('.cloud-dialog[open] input[type=email]')
  assert.equal(await page.$eval('.cloud-dialog h2', el => el.textContent), 'Connect cloud saves')
  assert.equal(await page.$eval('.cloud-dialog input[type=email]', el => el.value), 'buyer@test.dev')
  assert.equal(await page.$('.cloud-dialog a'), null)
  console.log('Browser isolation, sign-out, recovery, trash, autosave and library passed')
} finally {
  await browser.close()
  server.close()
}
