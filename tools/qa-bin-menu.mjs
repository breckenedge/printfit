import assert from 'node:assert/strict'
import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath:process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader'],
})
try {
  for (const [width,height] of [[1440,900],[390,664]]) {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
    await page.setViewport({width,height,hasTouch:width===390})
    const drawer = width===390 ? 'h=79.375&cl=2' : 'h=76.1&cl=0.2'
    const rowHeight = width===390 ? 77.4 : 75.9
    await page.goto((process.env.BASE_URL || 'http://localhost:4173/')+'?mode=print&w=330&d=210&c=3&r=2&'+drawer)
    await page.waitForFunction(()=>window.__printfit)
    await page.click('#unitMetric')
    const ready = async () => {
      await page.waitForFunction(()=>window.__printfit?.viewer?.binsGroup.children.length===6)
      await page.$eval('#viewer',el=>el.scrollIntoView({block:'center',behavior:'instant'}))
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    }
    const binPoint = async (index = 1) => page.evaluate((idx)=>{
      const v = window.__printfit.viewer
      const box = v.canvas.getBoundingClientRect()
      const mesh = v.binsGroup.children[idx]
      const point = mesh.position.clone()
      point.y -= v.layout.cells[idx].binD/2
      point.z = v.layout.cells[idx].height/2
      v.root.localToWorld(point).project(v.camera)
      return [box.x+(point.x+1)*box.width/2,box.y+(1-point.y)*box.height/2]
    }, index)
    const open = async () => {
      const [x,y] = await binPoint(1)
      if (width===390) await page.touchscreen.tap(x,y)
      else await page.mouse.click(x,y)
      await page.waitForSelector('#binMenu[open]',{timeout:3000})
      assert.match(await page.$eval('#binTitle',el=>el.textContent),/R1 C2/)
      assert.ok(await page.evaluate(()=>window.__printfit.viewer.hoveredCell===window.__printfit.current.L.cells[1]))
    }
    await ready()
    const [hx,hy] = await binPoint(1)
    if (width===1440) {
      await page.mouse.move(hx,hy)
      await page.waitForFunction(()=>!document.querySelector('#binTooltip').hidden)
      assert.ok(await page.evaluate(()=>window.__printfit.viewer.hoveredCell===window.__printfit.current.L.cells[1]))
      assert.ok(await page.$eval('#viewer',el=>el.classList.contains('is-hovering-bin')))
      const tipText = await page.$eval('#binTooltip',el=>el.textContent)
      assert.match(tipText,/Bin R1 C2/)
      assert.match(tipText,/Click to customize/)
      await page.mouse.move(hx,hy)
      await page.mouse.down()
      await page.mouse.move(hx+40,hy+20)
      await page.mouse.up()
      assert.equal(await page.$('#binMenu[open]'),null)
      await page.click('#viewReset')
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    } else {
      assert.ok(await page.$eval('.hint-mobile',el=>getComputedStyle(el).display!=='none'))
      assert.ok(await page.$eval('#binTooltip',el=>el.hidden))
    }
    await open()
    assert.ok(await page.$eval('#binTooltip',el=>el.hidden))
    await page.$eval('#binMenu form',form=>{
      form.elements.x.value += '0'
      form.requestSubmit()
    })
    assert.ok(await page.evaluate(()=>!window.__printfit.state.table))
    await open()
    await page.$eval('#binMenu form',form=>{
      window.trials = []
      window.__pfTrack = name => window.trials.push(name)
      const f = form.elements
      f.label.value='Pens'
      f.color.value='#3998c6'
      f.x.value='120'
      f.y.value='90'
      f.z.value='999'
      for (const input of [f.x,f.y,f.z]) input.dispatchEvent(new Event('input'))
      form.requestSubmit()
    })
    assert.equal(await page.$eval('#binMenu [data-panel]:not([hidden])', el=>el.dataset.panel), 'size')
    assert.ok(await page.$eval('#binMenu [role=alert]',el=>el.textContent))
    assert.ok(await page.evaluate(()=>!window.__printfit.state.binNames['1,0']))
    await page.$eval('#binMenu form',form=>{form.elements.z.value='55'; form.requestSubmit()})
    assert.deepEqual(await page.evaluate(()=>window.trials.sort()),['ev_pro_try_color','ev_pro_try_heights'])
    await page.waitForFunction(()=>location.search.includes('colors='))
    await page.reload()
    await ready()
    const cells = await page.evaluate(()=>window.__printfit.current.L.cells)
    const {binW,binD,height:h,color} = cells[1]
    assert.deepEqual([binW,binD,h,color],[120,90,55,'#3998c6'])
    assert.equal(cells.filter(c=>c.color).length,1)
    assert.equal(await page.$eval('.bin-label',el=>el.textContent),'Pens')
    assert.ok(await page.$eval('.bin-label',el=>getComputedStyle(el).visibility==='visible'))
    await open()
    const bounds = await (await page.$('#binMenu')).boundingBox()
    assert.ok(bounds.x>=0 && bounds.y>=0 && bounds.x+bounds.width<=width && bounds.y+bounds.height<=height)
    if (process.env.SHOTS) await page.screenshot({path:width===390?'../mobile.png':'../desktop.png'})
    await page.keyboard.press('Escape')
    assert.equal(await page.$('#binMenu[open]'),null)
    await page.waitForFunction(()=>window.__printfit.viewer.hoveredCell===null)
    await open()
    await page.mouse.click(2,2)
    assert.equal(await page.$('#binMenu[open]'),null)
    await page.$eval('#binColor',field=>{
      field.value = '#3998c6'
      field.dispatchEvent(new Event('change'))
    })
    await open()
    await page.click('#binMenu [data-tool=style]')
    await page.click('#binMenu [data-default]')
    await page.click('#binMenu [type=submit]')
    assert.equal(await page.evaluate(()=>window.__printfit.state.binColors['1,0']),undefined)
    await open()
    await page.click('#binMenu [data-tool=style]')
    await page.click('#binMenu [name=diamondHoles]')
    await page.click('#binMenu [type=submit]')
    assert.deepEqual(await page.evaluate(()=>window.__printfit.current.L.cells.map(c=>c.diamondHoles)),[false,true,false,false,false,false])
    assert.equal(await page.$eval('#diamondHoles',el=>el.indeterminate),true)
    await page.waitForFunction(()=>location.search.includes('holes='))
    await page.reload()
    await ready()
    assert.deepEqual(await page.evaluate(()=>window.__printfit.current.L.cells.map(c=>c.diamondHoles)),[false,true,false,false,false,false])
    await page.click('#diamondHoles')
    assert.deepEqual(await page.evaluate(()=>window.__printfit.current.L.cells.map(c=>c.diamondHoles)),[true,true,true,true,true,true])
    assert.equal(await page.$eval('#diamondHoles',el=>el.checked && !el.indeterminate),true)
    await ready()
    await open()
    await page.click('#binMenu [data-tool=style]')
    await page.click('#binMenu [name=diamondHoles]')
    await page.click('#binMenu [type=submit]')
    assert.deepEqual(await page.evaluate(()=>window.__printfit.current.L.cells.map(c=>c.diamondHoles)),[true,false,true,true,true,true])
    await page.click('#diamondHoles')
    await page.click('#diamondHoles')
    assert.deepEqual(await page.evaluate(()=>window.__printfit.current.L.cells.map(c=>c.diamondHoles)),[false,false,false,false,false,false])
    await ready()
    await open()
    await page.$eval('#binMenu form',(form,h)=>{form.elements.z.value=h; form.requestSubmit()},rowHeight)
    assert.equal(await page.evaluate(()=>window.__printfit.current.L.cells[1].height),rowHeight)
    await page.click('#viewTop')
    assert.equal(await page.$eval('#binName',el=>el.value),'Pens')
    await page.$eval('.drawer-board', el => el.scrollIntoView({block: 'center', behavior: 'instant'}))
    const cellCenter = async (index) => {
      const box = await (await page.$(`[data-cell="${index}"]`)).boundingBox()
      return [box.x + box.width / 2, box.y + box.height / 2]
    }
    const [tx, ty] = await cellCenter(2)
    if (width === 1440) {
      await page.mouse.move(tx, ty)
      await page.waitForFunction(() => !document.querySelector('#binTooltip').hidden)
      const topTip = await page.$eval('#binTooltip', el => el.textContent)
      assert.match(topTip, /Bin R1 C3/)
      assert.match(topTip, /Click to customize/)
      await page.mouse.click(tx, ty)
    } else {
      await page.touchscreen.tap(tx, ty)
    }
    await page.waitForSelector('#binMenu[open]', {timeout: 3000})
    assert.match(await page.$eval('#binTitle', el => el.textContent), /R1 C3/)
    assert.ok(await page.$eval('#binTooltip', el => el.hidden))
    assert.deepEqual(await page.$$eval('#binMenu [data-tool]', buttons => buttons.map(b => b.dataset.tool)), ['size', 'label', 'parts', 'split', 'style'])
    assert.deepEqual(await page.$$eval('#binMenu [data-panel]:not([hidden])', panels => panels.map(p => p.dataset.panel)), ['size'])
    await page.click('#binMenu [data-tool=label]')
    await page.type('#binMenu [name=label]', 'Clips')
    for (const tool of ['size', 'parts', 'split', 'style']) {
      await page.click('#binMenu [data-tool='+tool+']')
      assert.deepEqual(await page.$$eval('#binMenu [data-panel]:not([hidden])', panels => panels.map(p => p.dataset.panel)), [tool])
      const box = await (await page.$('#binMenu')).boundingBox()
      assert.ok(box.y + box.height <= height && box.height < 320)
      if (tool === 'parts') {
        await page.select('#binMenu [name=divX]', '2')
        await page.select('#binMenu [name=divY]', '3')
      }
    }
    await page.$eval('#binMenu [name=color]', field => { field.value = '#2a8f5b' })
    await page.click('#binMenu [type=submit]')
    assert.equal(await page.$('#binMenu[open]'), null)
    const editedTop = await page.evaluate(() => window.__printfit.current.L.cells[2])
    assert.equal(editedTop.color, '#2a8f5b')
    assert.equal(editedTop.divX, 1)
    assert.equal(editedTop.divY, 2)
    assert.equal(await page.$eval('[data-cell="2"] strong', el => el.textContent), 'Clips')
    const [d0x, d0y] = await cellCenter(0)
    const [d1x, d1y] = await cellCenter(1)
    if (width === 1440) {
      await page.mouse.move(d0x, d0y)
      await page.mouse.down()
      await page.mouse.move(d1x, d1y, {steps: 8})
      await page.mouse.up()
    } else {
      await page.touchscreen.touchStart(d0x, d0y)
      await page.touchscreen.touchMove(d1x, d1y)
      await page.touchscreen.touchEnd()
    }
    assert.equal(await page.$('#binMenu[open]'), null)
    assert.equal(await page.$eval('[data-cell="0"]', el => el.ariaPressed), 'true')
    assert.equal(await page.$eval('[data-cell="1"]', el => el.ariaPressed), 'true')
    assert.equal(await page.$eval('[data-edit="merge"]', el => el.disabled), false)
    await page.click('#modeLaser')
    await page.click('#viewIso')
    await ready()
    await open()
    assert.equal(await page.$eval('#binMenu [name=color]',field=>field.value),'#e6c28b')
    await page.$eval('#binMenu form',form=>{form.elements.color.value='#ffffff'; form.requestSubmit()})
    assert.equal(await page.evaluate(()=>window.__printfit.state.binColors['1,0']),'#ffffff')
    await open()
    await page.click('#binMenu [data-tool=style]')
    await page.click('#binMenu [data-default]')
    await page.click('#binMenu [type=submit]')
    assert.equal(await page.evaluate(()=>window.__printfit.state.binColors['1,0']),undefined)
    assert.deepEqual(errors,[])
    await page.close()
  }
  console.log('3D bin editing passed')
} finally {
  await browser.close()
}
