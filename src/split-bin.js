import { bestProfile } from './joint-search.js'
import jscad from '@jscad/modeling'
import { buildBinGeometry, buildMesh } from './generator.js'

const { intersect, union, subtract } = jscad.booleans
const { extrudeLinear } = jscad.extrusions
const { polygon } = jscad.primitives
const { translate, rotateZ, rotateX, mirrorY, mirrorX } = jscad.transforms

// Experimental, for physical fit testing only. All measurements in mm.
export const toothReach = ({height,floor}) => Math.min(7,(height-25-floor)/2)

const prism = (points, height) => extrudeLinear({height}, polygon({points}))

// The double dovetail slides into opposing pockets after aligning the floor.
// The shoulders retain the walls in X and Y. The key is removable from above.
function outline(clearance, profile) {
  const {waist, flare, start, run} = profile
  const x = 6-clearance
  const w = waist-clearance, e = w+flare
  // Shift the shoulder inward along X as well as Y to preserve normal play.
  const slope = flare/run
  const a = start + clearance*slope/(1+Math.hypot(1,slope))
  const b = a+run
  const lower = [[-x,-e],[-b,-e],[-a,-w],[a,-w],[b,-e],[x,-e]]
  return [...lower,...lower.slice().reverse().map(([u,v])=>[u,-v])]
}

// Keep historical coupon IDs and socket geometry for reusing printed halves.
export const keyClearance = play => Math.max(0,0.6*(play-0.20))
export const seamGap = play => play-0.12

export function rimKey(play = 0.25, profile = bestProfile) {
  return dovetailPin(keyClearance(play),profile,13.6)
}

export function centerPin() {
  return dovetailPin(0.1,bestProfile,5.3)
}

function dovetailPin(c, profile, height) {
  // A short lead-in also keeps first-layer spread off the bearing faces.
  const { slice, extrudeFromSlices } = jscad.extrusions
  const sections = [[0,c+0.28],[0.6,c],[height,c]]
  return extrudeFromSlices({numberOfSlices:3, repair:false, callback:(_,i)=>{
    const [z,gap] = sections[i]
    return slice.fromPoints(outline(gap,profile).map(([x,y])=>[x,y,z]))
  }})
}

function socket(male, play, profile) {
  // Positive Y points into the bin. Grow the ledge at 45 degrees.
  const base = translate([-8,0,0],jscad.transforms.rotateY(Math.PI/2,
    prism([[0,-0.6],[22,-0.6],[14,7],[0,7]], 8)))
  const pocket = translate([0,3.5,-14],prism(outline(0,profile),16))
  const block = male ? base : translate([play,0,0],mirrorX(base))
  return subtract(block,pocket)
}

function wallJoint(part, bin, x, male, {height,wall,floor}, span, play, profile, edge = 0) {
  // A triangular tongue on each wall bears vertical load in either direction.
  // Shift both receiver slopes to leave clearance normal to the 45 degree face.
  const z = floor + 2
  const r = toothReach({height,floor})
  const start = male ? -0.5 : 0
  const tip = r + (male ? 0 : 1.5*play)
  const tooth = translate([x,span/2+1,0],rotateX(Math.PI/2,
    prism([[start,z+r-tip+start],[tip,z+r],[start,z+r+tip-start]],span+2)))
  const block = translate([x,wall-span/2,height],socket(male,play,profile))
  const body = male ? union(part,intersect(tooth,bin)) : subtract(part,tooth)
  if (edge) return union(body, edge < 0 ? block : mirrorY(block))
  return union(body,block,mirrorY(block))
}

function floorJoint(quarter, seam, gap, floor, left, front) {
  const bounds = first => first ? [-23,0] : [gap,23]
  const [x0,x1] = bounds(left)
  const [y0,y1] = bounds(front)
  const pad = jscad.primitives.cuboid({
    size:[x1-x0,y1-y0,6],
    center:[(x0+x1)/2,(y0+y1)/2,floor+2.5]
  })
  const place = shape => translate([seam,seam,0],shape)
  function engage(part, male, negativeSide, angle) {
    const clearance = male ? 0 : 0.3
    const root = male ? -0.3 : 0
    const tip = 2 + clearance
    const z = floor + 2.5
    const tooth = translate([0,negativeSide ? -4+clearance : 14+clearance,0],
      rotateX(Math.PI/2,prism([[root,z-tip+root],[tip,z],[root,z+tip-root]],10+2*clearance)))
    const profile = place(rotateZ(angle,tooth))
    const engaged = male ? union(part,profile) : subtract(part,profile)
    const pocket = translate([0,negativeSide ? -18.5 : 18.5,floor],prism(outline(0,bestProfile),6))
    return subtract(engaged,place(rotateZ(angle,pocket)))
  }
  const pair = engage(union(quarter,place(pad)),left,front,0)
  return engage(pair,front,!left,Math.PI/2)
}

export function quarterBin(options, bed, index, center = true) {
  const {width,depth,height} = options
  const gap = seamGap(0.25)
  function cut(bin, length, span, first, edge) {
    const seam = cornerCut(options)
    const a = first ? -length/2-1 : seam+gap
    const b = first ? seam : length/2+1
    const mask = jscad.primitives.cuboid({size:[b-a,span+2,height+2],center:[(a+b)/2,0,height/2]})
    return wallJoint(intersect(bin,mask),bin,seam,first,options,span,gap,bestProfile,edge)
  }
  const left = index%2 === 0
  const half = cut(buildBinGeometry(options),width,depth,left,0)
  const quarter = cut(rotateZ(-Math.PI/2,half),depth,width,index<2,left ? 1 : -1)
  const part = floorJoint(rotateZ(Math.PI/2,quarter),cornerCut(options),gap,options.floor,left,index<2)
  const [lo,hi] = jscad.measurements.measureBoundingBox(part)
  if (hi.some((v,k) => v-lo[k] > [bed.x,bed.y,bed.z][k]+0.01) || buildMesh(part).boundary)
    throw Error('Quarter failed build volume or mesh check.')
  return center ? translate(lo.map((v,k) => k===2 ? -v : -(v+hi[k])/2), part) : part
}

const cornerCut = options => -toothReach(options)/2
const stripCut = (length,pitch,i) => -length/2 + i*pitch

function dimensions(options, bed, play) {
  const { width, depth, height, floor, wall, cornerRadius, lightweight, diamondHoles, divX, divY, scoop } = options
  if (![width, depth, height, floor, wall, cornerRadius, bed.x, bed.y, bed.z, play].every(Number.isFinite) ||
      play < 0.15 || play > 0.4 || floor < 1.2 || wall < 1.2 || height < floor + 31 ||
      height > bed.z || lightweight || diamondHoles || divX || divY || scoop)
    throw Error('Requires a plain solid-wall bin within printer height and at least 1.2 mm walls and floor.')
  const span = Math.min(width, depth), length = Math.max(width, depth)
  const longBed = Math.max(bed.x, bed.y), shortBed = Math.min(bed.x, bed.y)
  if (span > shortBed || span < 36 || wall > 6 || cornerRadius < 0 || longBed <= 35)
    throw Error('Unsupported cross section for a single-axis split.')
  const reach = toothReach(options)
  const count = Math.ceil((length - reach) / (longBed - reach))
  const pitch = (length - reach) / count
  if (count < 2 || count > 12 || pitch < Math.max(20, cornerRadius + 9))
    throw Error('No suitable split required or available.')
  return {length, span, count, pitch}
}

// Plan while editing, then build only the requested section on download.
export function planParts(layout) {
  const p = layout.params
  const bed = {x:p.bedX,y:p.bedY,z:p.bedZ}
  const groups = new Map()
  const seams = new Map()
  const files = []
  let pins = 0, centerPins = 0
  for (const c of layout.cells) {
    if (groups.has(c.key)) {
      groups.get(c.key).copies++
      continue
    }
    const group = {copies:1, cell:c}
    groups.set(c.key, group)
    const {binW:width,binD:depth,height} = c
    if (height > bed.z) throw Error('Reduce bin height to fit the printer. Splitting only changes width or depth.')
    if (width <= bed.x && depth <= bed.y) {
      files.push({group, name:'whole'})
    } else if (width <= bed.y && depth <= bed.x) {
      files.push({group, name:'rotated', generate:geoms=>rotateZ(Math.PI/2,geoms.get(c.key))})
    } else {
      const options = {...(layout.variants?.get(c.key)?.params || p), width,depth,height}
      if (options.divX || options.divY || options.scoop || options.diamondHoles)
        throw Error('Remove dividers, finger scoops, and diamond holes from oversized bins to split them.')
      if (height < p.floor+31 || p.floor<1.2 || p.wall<1.2 || p.wall>6 || Math.min(width,depth)<36)
        throw Error('Split bins need a 36 mm minimum width and depth, 31 mm above the floor, 1.2–6 mm walls and at least a 1.2 mm floor.')
      if (Math.min(width,depth)>Math.min(bed.x,bed.y)) {
        const reach = toothReach(options)
        if (width+reach>2*bed.x || depth+reach>2*bed.y ||
            Math.min(width,depth)-reach < 2*Math.max(20,options.cornerRadius+9))
          throw Error('Four corners will not fit this bed. Add a row or column.')
        group.joints = 2
        group.corners = true
        seams.set(c.key, ['x','y'].map(axis=>({axis,offset:cornerCut(options),reach})))
        const corners = ['front-left','front-right','back-left','back-right']
        corners.forEach((name,i)=>files.push({group,name,generate:()=>quarterBin(options,bed,i)}))
        continue
      }
      const {length,pitch,count} = dimensions(options,bed,0.25)
      group.count = count
      group.joints = group.count-1
      seams.set(c.key, Array.from({length:group.joints},(_,i)=>({
        axis:width>=depth?'x':'y',offset:stripCut(length,pitch,i+1),reach:toothReach(options)
      })))
      for(let i=0;i<group.count;i++) {
        files.push({group,name:'part-'+(i+1)+'-of-'+group.count,
          generate:()=>splitBin(options,bed,0.25,bestProfile,i)[0]})
      }
    }
  }
  for(const g of groups.values()) {
    if(g.joints) pins+=2*g.joints*g.copies
    if(g.corners) centerPins+=4*g.copies
  }
  if(pins) files.push({name:'pin', group:{copies:pins}, generate:()=>rimKey()})
  if(centerPins) files.push({name:'center-pin', group:{copies:centerPins}, generate:centerPin})
  return {files,pins:pins+centerPins,seams,centerPins}
}

export function splitBin(options, bed, play = 0.25, profile = bestProfile, index) {
  const {length,span,count,pitch} = dimensions(options,bed,play)
  play = seamGap(play)
  const bin = buildBinGeometry({ ...options, width: length, depth: span })
  return Array.from({length: index == null ? count : 1}, (_, j) => {
    const i = index ?? j
    const a = stripCut(length,pitch,i)
    const b = stripCut(length,pitch,i+1)
    const end = (x) => [[x,-span/2-2],[x,span/2+2]]
    const left = i ? end(a+play) : end(a-2)
    const right = i === count-1 ? end(length/2+2) : end(b)
    const mask = polygon({ points: [...right, ...left.reverse()] })
    const cutter = translate([0,0,-1], extrudeLinear({ height: options.height+2 }, mask))
    let part = intersect(bin, cutter)
    if (i) part = wallJoint(part,bin,a,false,options,span,play,profile)
    if (i < count-1) part = wallJoint(part,bin,b,true,options,span,play,profile)
    if (bed.y > bed.x) part = rotateZ(Math.PI/2, part)
    const [lo,hi] = jscad.measurements.measureBoundingBox(part)
    if (hi.some((v,k) => v-lo[k] > [bed.x,bed.y,bed.z][k]+0.01) || buildMesh(part).boundary)
      throw Error('Part failed build volume or mesh check.')
    return translate(lo.map((v,k) => k===2 ? -v : -(v+hi[k])/2), part)
  })
}
