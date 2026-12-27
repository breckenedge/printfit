// Run against the built site with tools/serve.mjs running.
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const base = process.env.BASE_URL || 'http://localhost:4173/'
const out = 'media/ads/drawers'
mkdirSync(out,{recursive:true})
const browser = await puppeteer.launch({
  executablePath:process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader','--hide-scrollbars'],
})
try {
  const page = await browser.newPage()
  await page.setViewport({width:1536,height:1080,deviceScaleFactor:2})
  await page.goto(base+'guides/drawer-organizer-ideas.html')
  const links = await page.$$eval('.custom-example',cards=>Object.fromEntries(cards.map(c=>[c.id,c.querySelector('a').href])))
  const ad = await browser.newPage()
  await ad.setViewport({width:1200,height:628})
  await ad.goto(base+'guides/drawer-organizer-ideas.html')
  for (const [id,title,accent,sub] of [
    ['stationery','Your desk.','Your layout.','Resize bins, name them, and download the STL.'],
    ['hardware','A place for','every screw.','Split a tray into compartments for your smallest parts.'],
    ['charging','Cable chaos,','sorted.','Plan a charging drawer with a spot for every accessory.'],
  ]) {
    console.log('Capturing',id)
    await page.bringToFront()
    await page.goto(links[id])
    await page.waitForSelector('.plan-bin strong')
    await page.evaluate(()=>document.fonts.ready)
    assert.equal(await page.$$eval('.plan-bin strong',els=>els.filter(e=>e.scrollWidth<=e.clientWidth).length),5)
    await (await page.$('#canvasWrap')).screenshot({path:out+'/'+id+'-editor.png'})
    const png = await (await page.$('.drawer-board')).screenshot({encoding:'base64'})
    await ad.bringToFront()
    await ad.setContent(`<!doctype html><style>
      *{box-sizing:border-box}
      body{margin:0;background:#faf6ed;color:#111e33;font:600 30px ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
      main{height:628px;display:flex;flex-direction:column;justify-content:space-between;padding:52px 0 52px 54px;width:465px}
      header{display:flex;align-items:center;gap:13px;letter-spacing:-1px}
      h1{font-size:68px;line-height:1.03;letter-spacing:-3.6px;margin:0}
      em{font-style:normal;background:linear-gradient(transparent 72%,#ffb374 72% 92%,transparent 92%)}
      p{font:400 25px/1.35 ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;color:#35425a;margin:24px 0 0;width:382px}
      footer{font-size:22px;letter-spacing:-.6px}
      aside{position:absolute;right:32px;top:32px;width:681px;height:564px;border-radius:28px;background:#101d31;display:grid;place-content:center;justify-items:center;gap:19px;color:#d6e2f5;font:600 15px ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:2px}
      aside img{width:600px;border-radius:4px;outline:1px solid #7186a5;outline-offset:6px}
    </style><main><header><img width="43" src="${base}favicon.svg">PrintFit</header>
    <div><h1>${title}<br><em>${accent}</em></h1><p>${sub}</p></div>
    <footer>11 drawer layouts at printfit.app</footer></main>
    <aside><img src="data:image/png;base64,${png}">DRAWER FRONT</aside>`)
    await ad.evaluate(()=>Promise.all([document.fonts.ready,...Array.from(document.images,i=>i.decode())]))
    await ad.screenshot({path:out+'/'+id+'-1200x628.png'})
  }
} finally { await browser.close() }
