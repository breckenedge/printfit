import assert from 'node:assert/strict'
import puppeteer from 'puppeteer-core'
import {unzipSync,strFromU8} from 'fflate'

const browser = await puppeteer.launch({
  executablePath:process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', e => { errors.push(e.message); console.error(e) })
  await page.setViewport({width:1280,height:1000})
  await page.goto((process.env.BASE_URL || 'http://localhost:4173/')+'?mode=print&w=330&d=210&c=3&r=2')
  await page.waitForFunction(()=>window.__printfit)
  const click = s => page.click(s)
  const edit = action => click('[data-edit="'+action+'"]')
  const layout = () => page.evaluate(()=>window.__printfit.current.L)
  const shot = async name => {
    if (process.env.SHOTS) await (await page.$('#canvasWrap')).screenshot({path:name+'-qa.png'})
  }
  const drag = async (sel,dx,dy) => {
    const {x,y,width,height} = await (await page.$(sel)).boundingBox()
    await page.mouse.move(x+width/2,y+height/2)
    await page.mouse.down()
    await page.mouse.move(x+width/2+dx,y+height/2+dy,{steps:8})
    await page.mouse.up()
  }
  await click('#viewTop')
  await page.$eval('#canvasWrap', e=>e.scrollIntoView({block:'center'}))
  assert(await page.$eval('#viewer',e=>e.hidden))
  assert(await page.$eval('#gridSettings',e=>e.hidden))
  await shot('table')
  await edit('add-x')
  await edit('add-y')
  assert.equal((await layout()).count,12)
  await edit('remove-x')
  await edit('remove-y')
  const before = await layout()
  await drag('[data-axis=x]',-25,0)
  await drag('[data-axis=y]',0,-20)
  const after = await layout()
  assert(after.widths[0]<before.widths[0])
  assert(after.depths[0]>before.depths[0])
  const {width} = await (await page.$('[data-cell="0"]')).boundingBox()
  await drag('[data-cell="0"]',width,0)
  await edit('merge')
  assert.equal((await layout()).count,5)
  await page.select('#parts-x','3')
  await page.select('#parts-y','2')
  const custom = await layout()
  assert.equal(custom.cells[0].divX,2)
  assert.equal(custom.cells[0].divY,1)
  await shot('merged')
  await click('[data-cell="1"]')
  await click('[data-cell="0"]')
  assert.equal(await page.$eval('[data-cell="0"]',b=>b.ariaPressed),'true')
  await edit('split')
  assert.equal((await layout()).count,6)
  await edit('undo')
  assert.deepEqual((await layout()).cells,custom.cells)
  await click('#viewIso')
  await page.waitForFunction(()=>window.__printfit.viewer?.binsGroup.children.length===5)
  await page.waitForFunction(()=>location.search.includes('table='))
  await page.reload()
  await page.waitForFunction(()=>window.__printfit)
  assert.deepEqual((await layout()).cells,custom.cells)
  const bytes = await page.evaluate(async()=>{
    let zip
    URL.createObjectURL = blob=>{zip=blob; return 'about:blank'}
    HTMLAnchorElement.prototype.click=()=>{}
    document.querySelector('#btnDownloadAll').click()
    return [...new Uint8Array(await zip.arrayBuffer())]
  })
  const files=unzipSync(new Uint8Array(bytes))
  assert(Object.keys(files).some(f=>f.includes('3x2-pockets')))
  assert(strFromU8(files['README.txt']).includes('R1C1'))
  await click('#modeLaser')
  assert.equal((await layout()).count,5)
  assert.equal(await page.evaluate(()=>window.__printfit.current.laser.panels.length),28)
  await page.waitForFunction(()=>location.search.includes('mode=laser'))
  await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true})
  await page.waitForFunction(()=>window.__printfit)
  await click('#viewTop')
  await shot('table-mobile')
  await page.tap('[data-cell="1"]')
  await page.tap('[data-edit="range"]')
  await page.tap('[data-cell="4"]')
  await page.tap('[data-edit="merge"]')
  assert.equal((await layout()).count,4)
  await edit('reset')
  assert.equal((await layout()).count,6)
  assert.deepEqual(errors,[])
  console.log('Table editing, exports, 3D, sharing and touch passed')
} finally {
  await browser.close()
}
