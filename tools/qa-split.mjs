import assert from 'node:assert/strict'
import jscad from '@jscad/modeling'
import { computeLayout, buildLayoutGeometries, buildMesh, geometryToStl } from '../src/generator.js'
import { planParts, keyClearance } from '../src/split-bin.js'

const raw = {drawerW:406.4,drawerD:101.6,drawerH:50.8,cols:1,rows:1,bedX:256,bedY:256,split:true}
const plan = options => planParts(computeLayout({...raw,...options}))
assert.equal(computeLayout({...raw,split:false}).params.cols,2)
assert.equal(computeLayout({...raw,lightweight:true}).params.split,false)
assert.equal(computeLayout({...raw,mode:'laser'}).params.split,false)
assert(Math.abs(keyClearance(0.25)-0.03)<1e-8)
assert.throws(()=>plan({drawerD:300}),/shorter/)
assert.throws(()=>plan({divX:1}),/dividers/)
assert.throws(()=>plan({drawerH:300,bedZ:200}),/height/)
assert.throws(()=>plan({drawerH:25}),/31 mm/)
for (const [settings,count,pins] of [
  [{},3,2],
  [{drawerW:754},4,4],
  [{drawerW:100,drawerD:508,bedX:180},4,4],
  [{drawerW:230,bedX:180},1,0],
  [{drawerD:300,rows:2},3,4],
  [{drawerW:450,table:{x:[1,1,1],y:[1],boxes:[[0,0,2,1,0,0]]}},4,2],
]) {
  const L=computeLayout({...raw,...settings})
  const parts=planParts(L)
  assert.equal(parts.pins,pins)
  assert.equal(parts.files.length,count)
  const geoms=buildLayoutGeometries(L)
  for(const f of parts.files) {
    const g=f.generate ? f.generate(geoms) : geoms.get(f.group.cell.key)
    assert(!buildMesh(g).boundary)
    const [lo,hi]=jscad.measurements.measureBoundingBox(g)
    assert(Math.abs(lo[2])<0.001)
    assert(hi[0]-lo[0]<=L.params.bedX+0.001 && hi[1]-lo[1]<=L.params.bedY+0.001)
    const stl=new DataView(geometryToStl(g))
    assert.equal(stl.byteLength,84+50*stl.getUint32(80,true))
  }
}
console.log('Split fit, mesh, quantities, rotation and mixed layout passed')
