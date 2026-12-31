import assert from 'node:assert/strict'
import { DEFAULTS, computeLayout } from '../src/generator.js'
import { fitPhoto, paperSizes, paperScale, suggestPaper, findPaper, rectify, photoDesign } from '../src/photo.js'

const letter = paperScale(...paperSizes['US Letter'])
const {width,height} = letter

const data = new Uint8Array(width*height*4).fill(255)
const source = {width, height, data}
const corners = [{x:40,y:10}, {x:390,y:10}, {x:430,y:550}, {x:0,y:550}]
const output = {width,height,data:new Uint8Array(data.length)}
assert.throws(() => rectify(source, corners.slice().reverse(), output))
assert.throws(() => rectify(source, corners.map(() => corners[0]), output))
for (const [i,{x,y}] of corners.entries()) data[4*(y*width+x)] = i
rectify(source, corners, output)
assert.deepEqual([0,width-1,width*height-1,width*(height-1)].map(i => output.data[4*i]), [0,1,2,3])

assert.equal(photoDesign(data,letter).regions.length, 1)
assert.throws(() => findPaper(source), /locate the paper/)
function item(x,y,w,h) {
  for (let j=y; j<y+h; j++) data.fill(30,4*(j*width+x),4*(j*width+x+w))
}
item(8,12,410,86)
for (const x of [22,96,165,246,345]) item(x,140,44,390)
const photo = {width:560, height:700, data:new Uint8Array(560*700*4)}
for (let y=0; y<height; y++) {
  const offset = (y+60)*photo.width + 48 + Math.round(.05*y)
  photo.data.set(data.subarray(y*width*4,(y+1)*width*4),offset*4)
}
const detected = findPaper(photo)
assert.ok(Math.abs(detected[0].x-48) < 2)
assert.ok(Math.abs(detected[2].x-508) < 2)
rectify(photo,detected,output)
const design = photoDesign(output.data,letter)
assert.equal(design.regions.length, 6)
assert.equal(design.footprintW, 245.9)
assert.equal(design.footprintD, 291.4)
assert.deepEqual(design.table.boxes, [[0,1,5,1,0,0]])
const drawer = {...DEFAULTS,mode:'print',drawerW:500,drawerD:420,drawerH:55}
const expanded = computeLayout(fitPhoto(design,drawer,true))
assert.deepEqual([expanded.params.drawerW,expanded.params.drawerD,expanded.params.drawerH],[500,420,55])
assert.equal(expanded.count,10)
assert.ok(expanded.params.bedFit.ok)
const layout = computeLayout(fitPhoto(design,{...drawer,drawerW:246,drawerD:292},true))
assert.ok(Math.abs(expanded.cells.find(c=>c.row===1).binW - layout.totalW) < 1)
assert.equal(computeLayout(fitPhoto(design,drawer,false)).count,6)
assert.ok(computeLayout(fitPhoto(design,{...drawer,drawerW:80},true)).params.tablePaused)
assert.equal(layout.count, 6)
assert.ok(layout.params.bedFit.ok)
assert.equal(layout.cells.find(c => c.row === 1).binW, layout.totalW)
assert.ok(layout.cells.filter(c => c.row === 0).every(c => c.binD > 195))
assert.deepEqual(suggestPaper(detected),{name:'US Letter',landscape:false})

for (const [name,[w,d]] of Object.entries(paperSizes)) {
  const sheet = [{x:0,y:0},{x:w,y:0},{x:w,y:d},{x:0,y:d}]
  const expected = name === 'A3' ? 'A4' : name
  assert.deepEqual(suggestPaper(sheet),{name:expected,landscape:false})
  assert.deepEqual(suggestPaper([sheet[1],sheet[2],sheet[3],sheet[0]]),{name:expected,landscape:true})
}
for (const dimensions of [...Object.values(paperSizes),[300,180.5],[900,700]]) {
  const scale = paperScale(...dimensions)
  const image = { ...scale, data:new Uint8Array(scale.width*scale.height*4) }
  rectify(photo,detected,image)
  const plan = photoDesign(image.data,scale)
  const result = computeLayout(fitPhoto(plan,drawer,false))
  assert.ok(result.params.table)
  assert.equal(plan.footprintW,dimensions[0]+6*result.params.cols)
  assert.equal(plan.footprintD,dimensions[1]+6*result.params.rows)
  assert.equal(result.params.drawerW,500)
}
