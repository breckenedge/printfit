import assert from 'node:assert/strict'
import { computeLayout } from '../src/generator.js'
import { width, height, findPaper, rectify, photoDesign } from '../src/photo.js'

const data = new Uint8Array(width*height*4).fill(255)
const source = {width, height, data}
const corners = [{x:40,y:10}, {x:390,y:10}, {x:430,y:550}, {x:0,y:550}]
const output = new Uint8Array(data.length)
assert.throws(() => rectify(source, corners.slice().reverse(), output))
assert.throws(() => rectify(source, corners.map(() => corners[0]), output))
for (const [i,{x,y}] of corners.entries()) data[4*(y*width+x)] = i
rectify(source, corners, output)
assert.deepEqual([0,width-1,width*height-1,width*(height-1)].map(i => output[4*i]), [0,1,2,3])

assert.equal(photoDesign(data).regions.length, 1)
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
const {values,regions} = photoDesign(output)
assert.equal(regions.length, 6)
assert.equal(values.drawerW, 245.9)
assert.equal(values.drawerD, 291.4)
assert.deepEqual(values.table.boxes, [[0,1,5,1,0,0]])
const layout = computeLayout(values)
assert.equal(layout.count, 6)
assert.ok(layout.params.bedFit.ok)
assert.equal(layout.cells.find(c => c.row === 1).binW, layout.totalW)
assert.ok(layout.cells.filter(c => c.row === 0).every(c => c.binD > 195))
