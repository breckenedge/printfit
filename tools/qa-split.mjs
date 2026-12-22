import assert from 'node:assert/strict'
import jscad from '@jscad/modeling'
import { computeLayout, buildLayoutGeometries, buildMesh, geometryToStl } from '../src/generator.js'
import { planParts, keyClearance, quarterBin, centerPin, rimKey, toothReach } from '../src/split-bin.js'

const raw = {drawerW:406.4,drawerD:101.6,drawerH:50.8,cols:1,rows:1,bedX:256,bedY:256,split:true}
const plan = options => planParts(computeLayout({...raw,...options}))
assert.equal(computeLayout({...raw,split:false}).params.cols,2)
assert.equal(computeLayout({...raw,lightweight:true}).params.split,false)
assert.equal(computeLayout({...raw,mode:'laser'}).params.split,false)
assert(Math.abs(keyClearance(0.25)-0.03)<1e-8)
assert.throws(()=>plan({drawerW:510,drawerD:300}),/Four corners/)
const opts={...computeLayout(raw).params,width:355.3,depth:360.1,height:50.8}
const quarters=[0,1,2,3].map(i=>quarterBin(opts,{x:256,y:256,z:256},i,false))
const seam=-toothReach(opts)/2
const cuts=plan({drawerW:355.3,drawerD:360.1}).seams
assert.deepEqual([...cuts.values()][0].map(c=>[c.axis,c.offset]),[['x',seam],['y',seam]])
for (const axis of ['x','y']) {
  const strips=plan(axis==='x'?{drawerW:754}:{drawerW:100,drawerD:754})
  assert.deepEqual([...strips.seams.values()][0].map(c=>[c.axis,c.offset]),[[axis,-128],[axis,121]])
}
assert.equal(plan({drawerW:230,bedX:180}).seams.size,0)
const {translate,rotateZ}=jscad.transforms
const centerRegion=jscad.primitives.cuboid({size:[48,48,16],center:[seam,seam,8]})
const pads=quarters.map(q=>jscad.booleans.intersect(q,centerRegion))
for(const [a,b] of [[0,1],[2,3],[0,2],[1,3]]) {
  for(const dz of [-1,1]) {
    const contact=jscad.booleans.intersect(pads[a],translate([0,0,dz],pads[b]))
    assert(jscad.measurements.measureVolume(contact)>5, `Missing vertical restraint between corners ${a} and ${b}`)
  }
}
const solids=[...quarters]
for(const sign of [-1,1]) {
  const xPin=translate([seam,seam+sign*18.5,opts.floor],centerPin())
  const yPin=translate([seam+sign*18.5,seam,opts.floor],rotateZ(Math.PI/2,centerPin()))
  solids.push(xPin,yPin)
  for(const side of [-1,1]) {
    const i=side>0 ? 1 : 0
    const j=sign>0 ? 1 : 0
    const xContact=jscad.booleans.intersect(xPin,translate([side,0,0],pads[2*j+i]))
    const yContact=jscad.booleans.intersect(yPin,translate([0,side,0],pads[2*i+j]))
    assert(jscad.measurements.measureVolume(xContact)>1)
    assert(jscad.measurements.measureVolume(yContact)>1)
  }
  solids.push(translate([seam,sign*(opts.depth/2-opts.wall-3.5),opts.height-14],rimKey()))
  solids.push(translate([sign*(opts.width/2-opts.wall-3.5),seam,opts.height-14],rotateZ(Math.PI/2,rimKey())))
}
for(const [i,a] of solids.entries()) for(const b of solids.slice(i+1))
  assert(Math.abs(jscad.measurements.measureVolume(jscad.booleans.intersect(a,b)))<0.001)
const repeated=plan({drawerW:710,drawerD:360,cols:2})
assert.equal(repeated.pins,16)
assert.equal(repeated.files.find(f=>f.name==='center-pin').group.copies,8)
assert.equal(repeated.files.find(f=>f.name==='pin').group.copies,8)
assert.throws(()=>plan({divX:1}),/dividers/)
assert.throws(()=>plan({drawerH:300,bedZ:200}),/height/)
assert.throws(()=>plan({drawerH:25}),/31 mm/)
for (const [settings,count,pins] of [
  [{},3,2],
  [{drawerW:355.3,drawerD:360.1},6,8],
  [{drawerW:505,drawerD:505,floor:8,drawerH:41,clearance:2},6,8],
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
