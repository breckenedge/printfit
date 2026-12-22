import assert from 'node:assert/strict'
import puppeteer from 'puppeteer-core'
import {readFileSync} from 'node:fs'

const browser = await puppeteer.launch({
  executablePath:process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader'],
})
try {
  const page=await browser.newPage()
  await page.emulateTimezone('America/Chicago')
  const inches = values => values.map(mm => Math.round(mm / 25.4)).join(' × ') + ' in'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const base=process.env.BASE_URL || 'http://localhost:4173/'
  await page.goto(base+'guides/drawer-organizer-ideas.html')
  const cards=await page.$$eval('.idea-card',els=>els.map(el=>({
    url:el.querySelector('a').href,meta:[...el.querySelectorAll('li')].map(li=>li.textContent),
    file:el.querySelector('a[download]')?.getAttribute('href'),id:el.id
  })))
  assert.equal(cards.length,11)
  for (const width of [1280,390]) {
    await page.setViewport({width,height:850})
    await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())))
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    if (process.env.SHOTS) await (await page.$('#stationery')).screenshot({path:'guide-'+width+'-qa.png'})
  }
  for (const {url,meta,file,id} of cards) {
    await page.goto(url)
    await page.waitForFunction(()=>window.__printfit)
    const data=await page.evaluate(()=>{
      const {L,buffers}=window.__printfit.current
      const p=L.params
      return {size:[p.drawerW,p.drawerD,p.drawerH],grid:[p.cols,p.rows],count:L.count,
        bin:[L.binW,L.binD,L.binH],fit:p.bedFit.ok,
        estimate:document.querySelector('#statFilamentVal').textContent,
        top:!document.querySelector('#tableEditor').hidden,
        bytes:p.table?[...new Uint8Array(buffers.get(L.cells[0].key))]:null}
    })
    assert(data.size.every(mm => Math.round(mm / 25.4) * 254 / 10 === mm))
    assert.equal(meta[0],inches(data.size))
    assert.equal(meta[1],(id?data.count:data.grid.join(' × '))+' bins')
    assert.equal(data.top,!!id)
    assert(data.fit)
    if (!id) assert.equal(meta[2],'\u2248 '+inches(data.bin)+' each')
    if (file) assert.deepEqual(Buffer.from(data.bytes),readFileSync(new URL('../docs/guides/'+file,import.meta.url)))
    assert.equal(meta.at(-1).replaceAll(',',''),data.estimate+' PETG')
    console.log(id||meta[0],data.estimate)
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
