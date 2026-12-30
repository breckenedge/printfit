import { parseInches } from '../src/inches.js'
import { strFromU8, unzipSync } from 'fflate'
import { meshTo3mf, partsTo3mf, vaseProject } from '../src/three-mf.js'
import { planParts } from '../src/split-bin.js'
import jscad from '@jscad/modeling'
import {
  DEFAULTS,
  vaseSolid,
  diamondHolesForRect,
  normalizeParams,
  computeLayout,
  buildBinGeometry,
  buildLayoutGeometries,
  buildMesh,
  geometryToStl,
  geometryStats,
  generateLaserCutSvg,
  laserFileStem,
  laserVariantParts,
} from '../src/generator.js'

const { measurements } = jscad
let passed = 0
let failed = 0
const approx = (a, b, tol = 0.05) => Math.abs(a - b) <= tol
function check(name, cond, detail = '') {
  if (cond) {
    passed++
    console.log(`  ok  ${name}`)
  } else {
    failed++
    console.error(`FAIL  ${name} ${detail}`)
  }
}

for (const [text, inches] of [
  ['8-3/8', 8.375],
  ['3/8', 0.375], ['12 3/16', 12.1875], ['1 + 1 / 2 in', 1.5], ['7/4"', 1.75],
  [' 2 1/4″ ', 2.25], ['.25', 0.25], ['1,25', 1.25], ['12', 12],
]) check('inch measurement ' + text, parseInches(text) === inches)

for (const text of ['', '1/', '1 2', '1/0', '1 3/0', '1//2', '1/2/3', '12mm', '2 1/4abc']) {
  check('reject invalid inches ' + text, Number.isNaN(parseInches(text)))
}

{
  const layout = computeLayout({ drawerH: 3.25 * 25.4, rows: 2, rowHeights: [60, 90] })
  const geometries = buildLayoutGeometries(layout)
  check('fractional drawer height keeps a geometry for every stepped bin', layout.cells.every(cell => geometries.has(cell.key)))
}

function bbox(geom) {
  const [[minx, miny, minz], [maxx, maxy, maxz]] = measurements.measureBoundingBox(geom)
  return { minx, miny, minz, maxx, maxy, maxz, sx: maxx - minx, sy: maxy - miny, sz: maxz - minz }
}

console.log('\nLayout')
{
  const L = computeLayout(DEFAULTS)
  check('3x2 layout has 6 cells', L.cells.length === 6)
  check('bins fit inside drawer width', L.totalW <= L.params.drawerW + 1e-6, `${L.totalW} > ${L.params.drawerW}`)
  check('bins fit inside drawer depth', L.totalD <= L.params.drawerD + 1e-6)
  check('bin height = drawerH - clearance', approx(L.binH, DEFAULTS.drawerH - DEFAULTS.clearance))
  check('fill is high when grid is uniform', L.fill > 0.97, String(L.fill))
  const xs = L.cells.map((c) => c.x)
  check('cells do not overlap in X', xs[1] - xs[0] >= L.binW + L.params.gap - 1e-6)
}
{
  // Absurd input gets clamped rather than crashing
  const { params } = normalizeParams({ drawerW: 100, drawerD: 100, cols: 12, rows: 12, wall: 9, floor: 99, cornerRadius: 99, divX: 50 })
  check('excess cols clamped to fit', params.cols <= params.maxCols, `${params.cols} > ${params.maxCols}`)
  check('wall clamped', params.wall <= 6)
  check('floor clamped', params.floor <= 8)
  const L = computeLayout({ drawerW: 100, drawerD: 100, cols: 12, rows: 12, wall: 9, floor: 99, cornerRadius: 99, divX: 50 })
  check('tiny drawer still yields printable bin', L.binW >= 25 && L.binD >= 25, `${L.binW}x${L.binD}`)
  check('every cell has positive height', L.cells.every((c) => c.height > 5))
}

console.log('\nGeometry: plain bin')
{
  const g = buildBinGeometry({ width: 160, depth: 120, height: 75, wall: 1.6, floor: 1.2, cornerRadius: 6, divX: 0, divY: 0, scoop: false })
  const b = bbox(g)
  check('width', approx(b.sx, 160), String(b.sx))
  check('depth', approx(b.sy, 120), String(b.sy))
  check('height', approx(b.sz, 75), String(b.sz))
  check('sits on z=0', approx(b.minz, 0), String(b.minz))
  const st = geometryStats(g)
  // Rough analytic volume: outer shell area * h - inner cavity volume
  const approxVol = (160 * 120 - (160 - 3.2) * (120 - 3.2)) * 75 + (160 - 3.2) * (120 - 3.2) * 1.2
  check('volume is in the expected range', Math.abs(st.volume - approxVol) / approxVol < 0.04, `${st.volume.toFixed(0)} vs ${approxVol.toFixed(0)}`)
  const colored = computeLayout({cols:3, rows:1, binColors:{'1,0':'#098abc','2,0':'invalid'}})
  check('only valid colors split otherwise identical bins', colored.variants.size===2 &&
    colored.cells[0].key===colored.cells[2].key && colored.variants.get(colored.cells[1].key).params.binColor==='#098abc')
  check('color variants share geometry', new Set(buildLayoutGeometries(colored).values()).size===1)
  const mixed = unzipSync(meshTo3mf([{geom:g},{geom:g,color:'#098abc'}]))
  const xml = strFromU8(mixed['3D/3dmodel.model'])
  check('3MF assigns the second material to the colored bin', xml.includes('displaycolor="#098abcFF"') &&
    xml.split('<object id="3"')[1].includes('p1="1"'))
  check('invalid colors revert to white', normalizeParams({binColor: 'green'}).params.binColor === '#ffffff')
  for (const color of ['#ffffff', '#098abc']) {
    const stl = geometryToStl(g, color)
    const offset = Buffer.from(stl).indexOf('COLOR=')
    check('STL stores opaque RGBA ' + color, offset >= 0 &&
      Buffer.from(stl, offset + 6, 4).toString('hex') === color.slice(1) + 'ff')
    const view = new DataView(stl)
    let inherits = true
    for (let i = 84; i < stl.byteLength; i += 50) inherits &&= view.getUint16(i + 48, true) === 0x8000
    check('all facets inherit the STL header color', inherits)
    const pkg = unzipSync(meshTo3mf(g, null, color))
    check('3MF material uses ' + color, strFromU8(pkg['3D/3dmodel.model']).includes('displaycolor="' + color + 'FF"'))
  }
  const buf = geometryToStl(g)
  const dv = new DataView(buf)
  const nTris = dv.getUint32(80, true)
  check('STL size matches triangle count', buf.byteLength === 84 + 50 * nTris, `${buf.byteLength} vs ${84 + 50 * nTris}`)
  check('STL has a sensible triangle count', nTris > 100, String(nTris))
  check('STL header says PrintFit', new TextDecoder().decode(new Uint8Array(buf, 0, 8)) === 'PrintFit')
}

console.log('\nGeometry: dividers, rounded corners, scoop')
{
  const base = buildBinGeometry({ width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, divX: 2, divY: 1 })
  const b = bbox(base)
  check('divider bin width', approx(b.sx, 200), String(b.sx))
  check('divider bin depth', approx(b.sy, 150), String(b.sy))
  check('divider bin height', approx(b.sz, 80), String(b.sz))
  const plain = buildBinGeometry({ width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, divX: 0, divY: 0 })
  check('dividers add material', geometryStats(base).volume > geometryStats(plain).volume * 1.05)
  const scooped = buildBinGeometry({ width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, scoop: true, scoopRadius: 15 })
  const sb = bbox(scooped)
  check('scoop keeps outer height', approx(sb.sz, 80), String(sb.sz))
  check('scoop removes material', geometryStats(scooped).volume < geometryStats(plain).volume)
  // The front top-centre must now be cut: point just below the top at the front wall should be empty.
  // Verify via a tiny probe cube intersecting the scooped bin.
  const probe = jscad.primitives.cuboid({ size: [4, 1.0, 4], center: [0, -150 / 2 + 1.8 / 2, 80 - 1.5] })
  const overlap = jscad.booleans.intersect(scooped, probe)
  check('scoop area is empty', geometryStats(overlap).volume < 0.01, String(geometryStats(overlap).volume))
}

console.log('\nPrint-friendly corners and divider joints')
{
  const opts = { width: 160, depth: 120, height: 60, floor: 1.2, wall: 1.6, cornerRadius: 10, divX: 1, scoop: true }
  const g = buildBinGeometry(opts)
  const { verts, boundary } = buildMesh(g)
  const has = (x, y, z) => verts.some(v => approx(v[0], x) && approx(v[1], y) && approx(v[2], z))
  check('flat bed contact extends to the full outside walls', has(70, -60, 0) && has(80, -50, 0))
  check('floor bevel rises 0.8 mm beside divider', has(1.6, -56.4, 1.2) && has(0.8, -56.4, 2))
  check('front divider has rounded roots and an intact top', has(2.8, -58.4, 60) && has(-2.8, -58.4, 60))
  check('one scoop per front compartment', has(-36.4, -60, 46) && has(36.4, -60, 46))
  check('pockets and rim form a closed mesh', boundary === 0)
  const tight = computeLayout({ drawerW: 80, drawerD: 80, cols: 1, rows: 1, cornerRadius: 30, divX: 4, scoop: true })
  check('large radii leave room for front openings', tight.params.cornerRadius < 15)
  check('laser plans retain square joints', computeLayout({ mode: 'laser', cornerRadius: 20 }).params.cornerRadius === 0)
}

console.log('\nGeometry: stepped rows (Pro)')
{
  const L = computeLayout({ drawerW: 600, drawerD: 440, drawerH: 95, cols: 3, rows: 2, rowHeights: [50, 93] })
  check('row heights honored', L.rowHeights[0] === 50 && L.rowHeights[1] === 93, JSON.stringify(L.rowHeights))
  check('two geometry variants', L.variantHeights.length === 2)
  const variants = buildLayoutGeometries(L)
  check('variants built', variants.size === 2)
  check('front variant 50 tall', approx(bbox(variants.get(50)).sz, 50))
  check('back variant 93 tall', approx(bbox(variants.get(93)).sz, 93))
  const allRows = L.cells.map((c) => c.row)
  check('front row cells (row 0) are at lower Y', L.cells[0].y < L.cells[L.cells.length - 1].y)
}

console.log('\nPrint-bed fit')
{
  // Big drawer, small bed (default 220x220x250): grid must auto-raise so bins fit.
  const L = computeLayout({ drawerW: 1000, drawerD: 600, drawerH: 80, cols: 1, rows: 1, bedX: 220, bedY: 220, bedZ: 250 })
  check('cols auto-raised so binW <= bedX', L.binW <= L.params.bedX, `${L.binW} > ${L.params.bedX}`)
  check('rows auto-raised so binD <= bedY', L.binD <= L.params.bedY, `${L.binD} > ${L.params.bedY}`)
  check('a note explains the grid increase', L.notes.some((n) => /increased/i.test(n)), JSON.stringify(L.notes))
  check('bedFit exposes the dimensions', L.params.bedFit && L.params.bedFit.binW === L.binW)
  // Already-fits grid is untouched.
  const ok = computeLayout({ drawerW: 400, drawerD: 300, drawerH: 60, cols: 3, rows: 2, bedX: 220, bedY: 220, bedZ: 250 })
  check('grid that fits is not changed', ok.params.cols === 3 && ok.params.rows === 2, `${ok.params.cols}x${ok.params.rows}`)
  check('fits marks bedFit.ok true', ok.params.bedFit.ok === true)
  // Tall bin flags the Z warning.
  const tall = computeLayout({ drawerW: 400, drawerD: 300, drawerH: 380, cols: 3, rows: 2, bedX: 220, bedY: 220, bedZ: 250 })
  check('tall bin flags bedFit.ok false', tall.params.bedFit.ok === false)
  check('tall bin has a height note', tall.notes.some((n) => /tall/i.test(n)), JSON.stringify(tall.notes))
  // Bigger bed preset (300) leaves a 3x2 grid untouched on the same drawer.
  const big = computeLayout({ drawerW: 400, drawerD: 300, drawerH: 60, cols: 3, rows: 2, bedX: 300, bedY: 300, bedZ: 300 })
  check('larger bed keeps the grid', big.params.cols === 3 && big.params.rows === 2)
}

console.log('\nLaser sheets')
{
  // Keep the six-tray geometry independent of the starter drawer preset.
  const L = computeLayout({ drawerW: 508, drawerD: 431.8, drawerH: 75, clearance: 0,
    cols: 3, rows: 2, divY: 1 })
  const plan = generateLaserCutSvg(L)
  check('each cell gets four walls and a floor with no internal slats', plan.panels.length === 30 &&
    new Set(plan.panels.map(p => p.name)).size === 30 && plan.panels.filter(p => p.name.endsWith('-floor')).length === 6)
  check('six trays fill 508 × 431.8 within gap and tenth-mm rounding',
    Math.abs(3 * L.binW + 2 * L.params.gap - 508) < 0.3 && Math.abs(2 * L.binD + L.params.gap - 431.8) < 0.2)
  check('nominal outlines only, no labels, frames or open slot lines', plan.sheets.every(s =>
    s.svg.includes(`width="${L.params.laserSheetX}mm" height="${L.params.laserSheetY}mm"`) &&
    !/<(text|rect|line)\b/.test(s.svg) &&
    s.panels.every(p => s.svg.includes(`<path id="${p.name}" d="M${p.points.map(xy => xy.join(' ')).join(' L')} Z"/>`))))
  check('laser sheet is independent of the print bed', L.params.laserSheetX === 600 &&
    L.params.laserSheetY === 400 && !plan.sheets.some(s => s.width === L.params.bedX && s.height === L.params.bedY))
  check('floor and wall stock never share a sheet when thickness differs', plan.sheets.every(s =>
    s.panels.every(p => p.stock === s.stock && p.stock === (p.name.endsWith('-floor') ? 1.2 : 1.6))))

  const mixed = generateLaserCutSvg(computeLayout({ margin: 4, wall: 3, floor: 3, bedX: 500, bedY: 400,
    divX: 2, divY: 3, rowHeights: [45, 70], cornerRadius: 0 }))
  const safe = s => s.panels.every((p, i) => p.points.every(([x, y]) =>
    x >= 2 && y >= 2 && x <= s.width - 2 && y <= s.height - 2 &&
    x >= p.x && y >= p.y && x <= p.x + p.w + 1e-6 && y <= p.y + p.h + 1e-6) &&
    s.panels.slice(i + 1).every(q => p.x + p.w + 1.99999 <= q.x || q.x + q.w + 1.99999 <= p.x ||
      p.y + p.h + 1.99999 <= q.y || q.y + q.h + 1.99999 <= p.y))
  check('all sheets inside bed with 2 mm edge and part clearance', [...plan.sheets, ...mixed.sheets].every(safe))
  check('mixed sheets use rotation and pack more than one tray worth of parts',
    mixed.panels.some(p => p.rotated) && mixed.sheets.some(s => s.panels.length > 10))

  // Invert sheet placement, then probe actual polygons, not the bounding boxes.
  function part(pack, name) {
    const p = pack.panels.find(q => q.name === name)
    const w = p.rotated ? p.h : p.w, h = p.rotated ? p.w : p.h
    const path = p.points.map(([x, y]) => p.rotated ? [y - p.y, p.w - (x - p.x)] : [x - p.x, y - p.y])
    const inside = (x, y) => {
      let hit = false
      for (let i = 0; i < path.length; i++) {
        const [ax, ay] = path[i], [bx, by] = path[(i + 1) % path.length]
        if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) hit = !hit
      }
      return hit
    }
    return { w, h, inside }
  }
  const front = part(plan, 'r1c1-front'), side = part(plan, 'r1c1-left'), base = part(plan, 'r1c1-floor')
  const everyMm = (length, fn) => Array.from({ length: Math.floor(length) }, (_, i) => i + 0.5).every(fn)
  check('side and front fingers alternate and never collide or leave gaps', front.inside(0.8, 1) && !front.inside(0.8, 13) &&
    everyMm(71.8, y => front.inside(0.8, y) !== side.inside(0.8, y)))
  check('bottom tabs mesh with all four floor edges', base.w === L.binW && base.h === L.binD &&
    everyMm(base.w, x => front.inside(x, front.h - 0.2) !== base.inside(x, 0.8) && base.inside(x, 0.8) === base.inside(x, base.h - 0.8)) &&
    everyMm(base.h, y => side.inside(y, side.h - 0.2) !== base.inside(0.8, y) && base.inside(0.8, y) === base.inside(base.w - 0.8, y)))
  check('stepped walls preserve floor thickness and row heights', part(mixed, 'r1c1-front').h === 45 && part(mixed, 'r2c1-front').h === 70)
  check('laser mode suppresses box subdivisions in uniform and custom layouts', (() => {
    const u = computeLayout({ mode: 'laser', divX: 2, divY: 3 })
    const t = computeLayout({ mode: 'laser', table: { x: [1, 1], y: [1], boxes: [[0, 0, 1, 1, 2, 1]] } })
    return !u.params.divX && !u.params.divY && t.cells.every(c => !c.divX && !c.divY)
  })())
  const raw = { mode: 'laser', cols: 1, rows: 1, bedX: 150, bedY: 150, bedZ: 100, drawerH: 180,
    laserSheetY: 500, laserStock: 4 }
  const single = computeLayout(raw)
  check('laser grid ignores all printer limits', single.count === 1 && !single.params.bedFit && !single.notes.length)
  const cut = generateLaserCutSvg(single)
  check('sheet stock applies to every part', cut.panels.length === 5 && cut.panels.every(p => p.stock === 4))
  check('sheet dimensions stay fixed', cut.sheets.every(s => s.width === 600 && s.height === 500))
  let rejected = false
  try { generateLaserCutSvg(computeLayout({ ...raw, laserSheetY: 420 })) }
  catch (err) { rejected = err instanceof RangeError && err.message.includes('floor') }
  check('oversized floor requires a larger sheet including edge margins', rejected)

  const divLayout = computeLayout({ mode: 'laser', laserStyle: 'dividers', laserStock: 3, divX: 1, divY: 1, cols: 2, rows: 1, drawerH: 60 })
  const divPlan = generateLaserCutSvg(divLayout)
  check('dividers-only omits all floor panels and subdivisions', divPlan.panels.length === 8 &&
    divPlan.panels.every(p => !p.name.endsWith('-floor')))
  check('dividers-only keeps all sheets inside bed with clearance', divPlan.sheets.every(safe))
  const divFront = part(divPlan, 'r1c1-front'), divSide = part(divPlan, 'r1c1-left')
  check('dividers-only walls interlock across full height with flat bottom',
    divFront.h === 60 && divSide.h === 60 &&
    everyMm(60, y => divFront.inside(1.5, y) !== divSide.inside(1.5, y)) &&
    everyMm(divFront.w, x => divFront.inside(x, 59.5)) &&
    everyMm(divSide.w - 6, x => divSide.inside(x + 3, 59.5)))
  const noFloorFit = generateLaserCutSvg(computeLayout({ ...raw, laserSheetY: 420, laserStyle: 'dividers' }))
  check('oversized box fits in dividers-only mode without floor', noFloorFit.panels.length === 4)
  check('dividers-only file stem includes dividers', laserFileStem(divLayout).includes('laser-dividers-'))
  check('unknown laserStyle falls back to boxes', computeLayout({ mode: 'laser', laserStyle: 'other' }).params.laserStyle === 'boxes')
  check('print mode keeps floor when laserStyle is dividers', computeLayout({ mode: 'print', laserStyle: 'dividers' }).params.floor === 1.2)
  const fullVariants = laserVariantParts(computeLayout({ mode: 'laser', cols: 3, rows: 2, divX: 1 }))
  const divVariants = laserVariantParts(divLayout)
  check('laserVariantParts deduplicates identical cells and omits floor in dividers mode',
    fullVariants.size === 1 && [...fullVariants.values()][0].parts.length === 5 &&
    divVariants.size === 1 && [...divVariants.values()][0].parts.every(p => p.kind !== 'floor'))
}

console.log('\nSlicer 3MF + dedup')
{
  // Replicate the per-height dedup + multi-object 3MF emission from src/main.js
  // so a stepped/multi-size drawer exports every distinct size, not one or N.
  const L = computeLayout({ rowHeights: [45, 70, 45] }) // stepped: middle taller
  const counts = new Map()
  for (const c of L.cells) counts.set(c.height, (counts.get(c.height) || 0) + 1)
  check('stepped rows collapse to distinct sizes', counts.size === 2, `got ${counts.size} heights`)
  check('tall-row count equals tall bins', counts.get(70) === L.cells.filter(c => c.height === 70).length)

  const variantGeoms = buildLayoutGeometries(L)
  const heights = [...variantGeoms.keys()].sort((a, b) => b - a)
  // Emit a 3MF model body with one <object> per distinct height (as meshTo3mf does)
  const num2 = (v) => (Math.round(v * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '') || '0'
  let objs = ''
  for (let i = 0; i < heights.length; i++) {
    const { verts, tris } = buildMesh(variantGeoms.get(heights[i]))
    const vtx = verts.map(([x, y, z]) => `<vertex x="${num2(x)}" y="${num2(y)}" z="${num2(z)}"/>`).join('')
    const tri = tris.map((a) => `<triangle v1="${a[0]}" v2="${a[1]}" v3="${a[2]}" pid="1" p1="0"/>`).join('')
    objs += `<object id="${2 + i}" type="model"><mesh><vertices>${vtx}</vertices><triangles>${tri}</triangles></mesh></object>`
  }
  const objCount = (objs.match(/<object /g) || []).length
  check('slicer 3MF holds one object per distinct height', objCount === heights.length, `${objCount} != ${heights.length}`)
  for (let i = 0; i < heights.length; i++) check(`object id ${2 + i} emitted`, objs.includes(`id="${2 + i}"`))
}

console.log('\nLightweight 3MF')
{
  const raw = { lightweight: true, divX: 2, divY: 1, scoop: false, rowHeights: [43.1, 77.9] }
  for (const [nozzle, layers] of [[0.4, 6], [0.6, 4], [0.8, 3]]) {
    const layout = computeLayout({ ...raw, nozzle })
    const p = layout.params
    check(`${nozzle} mm suppresses conflicting geometry`, !p.divX && !p.divY && !p.scoop)
    const withScoop = computeLayout({ ...raw, nozzle, scoop: true, binColor: '#098abc' })
    const shells = buildLayoutGeometries(withScoop)
    check(`${nozzle} mm lightweight accepts scoops without dividers`, withScoop.params.scoop &&
      withScoop.params.lightweight && !withScoop.params.divX && !withScoop.params.divY)
    for (const [h, shell] of shells) {
      const pkg = unzipSync(vaseProject(withScoop, h))
      const settings = JSON.parse(strFromU8(pkg['Metadata/project_settings.config']))
      const xml = strFromU8(pkg['3D/3dmodel.model'])
      check('project color matches material', settings.filament_colour[0] === '#098abc' && xml.includes('displaycolor="#098abcFF"'))
      const mesh = buildMesh(shell)
      check('3MF traces a single thin wall with an open notch', settings.spiral_mode === '0' &&
        settings.wall_generator === 'arachne' && settings.wall_loops === '1' && +settings.outer_wall_line_width === p.wall &&
        settings.sparse_infill_density === '0%' && +settings.bottom_shell_layers === layers)
      check('3MF matches watertight preview including low point of scoop', !mesh.boundary &&
        (xml.match(/<triangle /g) || []).length === mesh.tris.length &&
        xml.includes(`<vertex x="0" y="${-withScoop.binD / 2}" z="${+(h - withScoop.params.scoopRadius).toFixed(3)}"/>`))
    }
    const geoms = buildLayoutGeometries(layout)
    for (const h of layout.variantHeights) {
      const pkg = unzipSync(vaseProject(layout, h))
      const settings = JSON.parse(strFromU8(pkg['Metadata/project_settings.config']))
      const xml = strFromU8(pkg['3D/3dmodel.model'])
      const solid = vaseSolid(layout, h)
      const { boundary, verts } = buildMesh(solid)
      check('single solid, closed and centered on bed', boundary === 0 && verts.every(v => v[2] === 0 || v[2] === h) &&
        (xml.match(/<item /g) || []).length === 1 && xml.includes('128 128 0"'))
      check('hollow preview estimate excludes the core', geometryStats(geoms.get(h)).volume < geometryStats(solid).volume / 5)
      check('one spiral wall with no top or infill', settings.spiral_mode === '1' && settings.wall_loops === '1' &&
        settings.top_shell_layers === '0' && settings.sparse_infill_density === '0%')
      check('nozzle profile and solid floor match preview', +settings.nozzle_diameter[0] === nozzle &&
        +settings.outer_wall_line_width === p.wall && +settings.bottom_shell_layers === layers &&
        approx(layers * settings.layer_height, 1.2) && approx(h / settings.layer_height, Math.round(h / settings.layer_height)))
    }
  }
  check('laser ignores vase selection', !computeLayout({ ...raw, mode: 'laser' }).params.lightweight)
  check('unknown nozzle falls back to 0.4', computeLayout({ ...raw, nozzle: 1 }).params.nozzle === 0.4)
}

console.log('\nCustom grid')
{
  const table = {x:[1,1,1], y:[1,2], boxes:[[0,0,1,2,0,0],[1,0,1,1,1,0]]}
  const raw = {drawerW:420,drawerD:330,table,rowHeights:[30,60]}
  const L = computeLayout(raw)
  const [merged,a,b] = L.cells
  check('merged cell spans tracks and consumes interior gap', L.count===5 &&
    approx(merged.binD,L.depths[0]+L.depths[1]+L.params.gap))
  check('frontmost height used on merge',merged.height===30)
  check('same-size cells with different dividers have distinct keys',a.key!==b.key)
  check('large merged bin flagged without changing grid',!L.params.bedFit.ok && L.params.rows===2)
  const geoms = buildLayoutGeometries(L)
  check('each shape matches physical dimensions',L.cells.every(c=>{
    const box = bbox(geoms.get(c.key))
    return approx(box.sx,c.binW) && approx(box.sy,c.binD) && approx(box.sz,c.height)
  }))
  check('subdivisions suspended in lightweight',computeLayout({...raw, lightweight:true}).cells.every(c=>!c.divX))
  check('small tracks clamp during drawer resize',computeLayout({...raw,table:{...table,x:[1,99,1]}}).widths[0]===25)
  // The untouched bin should use this drawer height, not the current UI default.
  const locked = {...table,lockX:[1001,0,850],lockY:[0,1200]}
  const constrained = computeLayout({...raw,table:locked,drawerW:500,drawerD:400})
  check('only unlocked tracks absorb drawer changes',constrained.widths[0]===100.1 &&
    constrained.widths[2]===85 && constrained.depths[1]===120 && constrained.slackW<0.1 && constrained.slackD<0.1)
  check('impossible locks pause the custom grid',computeLayout({...raw,table:locked,drawerW:200}).params.tablePaused)
  check('all locked tracks keep spare space',computeLayout({...raw,table:{...locked,lockX:[1001,1000,850]}}).slackW>100)
  check('reject invalid lock values',!computeLayout({...raw,table:{...locked,lockY:[-10]}}).params.table)

  const overrides = {drawerW:330, drawerD:160, drawerH:76.2, clearance:0, table:{x:[1,1],y:[1],boxes:[[0,0,1,1,0,0,433]]}}
  const singleRow = computeLayout(overrides)
  const shapes = buildLayoutGeometries(singleRow)
  check('custom height only changes one bin in a single row', singleRow.cells[0].height===43.3 &&
    singleRow.cells[1].height===76.2 && singleRow.params.customHeights)
  check('custom heights reach exported geometry',approx(bbox(shapes.get(singleRow.cells[0].key)).sz,43.3))
  const laser = generateLaserCutSvg(computeLayout({...overrides,mode:'laser'}))
  check('laser panels use individual heights',laser.panels.find(p=>p.name==='r1c1-front').h===43.3)
  check('lightweight height follows nozzle layers',computeLayout({...overrides,lightweight:true,nozzle:0.8}).cells[0].height===43.2)
  check('custom height respects clearance',computeLayout({...overrides,drawerH:32,clearance:2}).cells[0].height===30)
  const rounded = computeLayout({...overrides,drawerH:79.375,clearance:2,table:{...overrides.table,boxes:[[0,0,1,1,0,0,774]]}})
  check('locking the displayed height preserves a rounded inch measurement',rounded.cells[0].height===77.4 && rounded.cells[1].height===77.4)
  check('impossible layout paused',computeLayout({...raw,drawerW:80,margin:10}).params.tablePaused)
  check('overlaps rejected',!computeLayout({table:{...table,boxes:[...table.boxes,[0,1,1,1,1,0]]}}).params.table)

  const splitRaw = {
    drawerW: 450, drawerD: 120, drawerH: 50.8, bedX: 256, bedY: 256, split: true,
    table: { x: [1, 1, 1], y: [1], boxes: [[0, 0, 2, 1, 0, 0]] },
    binColors: { '0,0': '#098abc' },
  }
  const splitL = computeLayout(splitRaw)
  const splitParts = planParts(splitL)
  const splitGeoms = buildLayoutGeometries(splitL)
  const split3mf = unzipSync(partsTo3mf(splitParts, splitL, splitGeoms))
  const splitXml = strFromU8(split3mf['3D/3dmodel.model'])
  const objIds = [...splitXml.matchAll(/<object id="(\d+)" type="model" name="([^"]+)"/g)]
  check('split custom 3MF includes every part with names',
    objIds.length === splitParts.files.length &&
    objIds.some(([, , n]) => n.includes('part-1-of-2')) &&
    objIds.some(([, , n]) => n.includes('whole')) &&
    objIds.some(([, , n]) => n === 'pin x2'),
    objIds.map(m => m[2]).join(', '))
  check('split custom 3MF preserves custom bin color', splitXml.includes('displaycolor="#098abcFF"'))
  const itemBoxes = [...splitXml.matchAll(/<item objectid="(\d+)" transform="1 0 0 0 1 0 0 0 1 ([\d.-]+) ([\d.-]+) 0"\/>/g)].map(([, id, tx, ty]) => {
    const body = splitXml.split(`<object id="${id}"`)[1].split('</object>')[0]
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
    for (const [, vx, vy] of body.matchAll(/<vertex x="([\d.-]+)" y="([\d.-]+)"/g)) {
      const x = +vx + +tx, y = +vy + +ty
      if (x < minX) minX = x; if (x > maxX) maxX = x
      if (y < minY) minY = y; if (y > maxY) maxY = y
    }
    return { minX, maxX, minY, maxY }
  })
  const overlaps = itemBoxes.some((a, i) => itemBoxes.slice(i + 1).some(b =>
    a.minX < b.maxX - 0.01 && a.maxX > b.minX + 0.01 && a.minY < b.maxY - 0.01 && a.maxY > b.minY + 0.01))
  check('split custom 3MF parts are placed without overlap', itemBoxes.length === splitParts.files.length && !overlaps)
}

console.log('\nDiamond holes (3D print & laser)')
{
  const holes = diamondHolesForRect(10, 140, 6, 70, { strut: 4 })
  check('diamond lattice emits 45-degree support-free diamonds', holes.length > 6 && holes.every(h => {
    if (h.length !== 4) return false
    return h.every((pt, i) => {
      const next = h[(i + 1) % 4]
      const du = Math.abs(next[0] - pt[0])
      const dz = Math.abs(next[1] - pt[1])
      return du > 3.9 && approx(du, dz, 1e-6)
    })
  }))
  check('tiny wall area emits no diamond holes', diamondHolesForRect(0, 6, 0, 6).length === 0)

  const opts = { width: 160, depth: 120, height: 75, wall: 1.6, floor: 1.2, cornerRadius: 10 }
  const solid = buildBinGeometry(opts)
  const holed = buildBinGeometry({ ...opts, diamondHoles: true })
  const hb = bbox(holed)
  check('diamond-hole bin preserves outer dimensions', approx(hb.sx, 160) && approx(hb.sy, 120) && approx(hb.sz, 75) && approx(hb.minz, 0))
  const sStats = geometryStats(solid), hStats = geometryStats(holed)
  check('diamond holes reduce PETG weight by at least 15%', hStats.gramsPetg < sStats.gramsPetg * 0.85,
    `${hStats.gramsPetg.toFixed(1)}g vs ${sStats.gramsPetg.toFixed(1)}g`)
  check('diamond-hole bin mesh is watertight', buildMesh(holed).boundary === 0)

  const divScoop = buildBinGeometry({ ...opts, width: 200, depth: 150, height: 80, divX: 2, divY: 1, scoop: true, scoopRadius: 15, diamondHoles: true })
  check('diamond-hole bin with dividers and scoop is watertight', buildMesh(divScoop).boundary === 0)
  check('diamond-hole bin with dividers and scoop saves material',
    geometryStats(divScoop).volume < geometryStats(buildBinGeometry({ ...opts, width: 200, depth: 150, height: 80, divX: 2, divY: 1, scoop: true, scoopRadius: 15 })).volume)

  check('lightweight mode disables diamond holes', !normalizeParams({ lightweight: true, diamondHoles: true }).params.diamondHoles)
  check('laser mode preserves diamond holes', normalizeParams({ mode: 'laser', diamondHoles: true }).params.diamondHoles)
  let splitRejected = false
  try {
    planParts(computeLayout({ drawerW: 450, drawerD: 120, drawerH: 60, bedX: 256, bedY: 256, split: true, diamondHoles: true, table: { x: [1, 1], y: [1], boxes: [[0, 0, 2, 1, 0, 0]] } }))
  } catch (err) {
    splitRejected = /diamond holes/i.test(err.message)
  }
  check('split oversized bins reject diamond holes', splitRejected)

  const laserL = computeLayout({ mode: 'laser', drawerW: 508, drawerD: 431.8, drawerH: 76.2, cols: 3, rows: 2, laserStock: 3, scoop: true, diamondHoles: true })
  const laserPlan = generateLaserCutSvg(laserL)
  const wallPanels = laserPlan.panels.filter(p => !p.name.endsWith('-floor'))
  const floorPanels = laserPlan.panels.filter(p => p.name.endsWith('-floor'))
  check('laser wall panels have diamond holes and floors stay solid',
    wallPanels.length === 24 && wallPanels.every(p => p.holes.length > 0) &&
    floorPanels.length === 6 && floorPanels.every(p => p.holes.length === 0))
  check('laser diamond holes stay inside their placed panel bounds',
    wallPanels.every(p => p.holes.every(loop => loop.every(([x, y]) =>
      x > p.x + 1 && x < p.x + p.w - 1 && y > p.y + 1 && y < p.y + p.h - 1))))
  const signedArea = pts => pts.reduce((a, [x1, y1], i) => {
    const [x2, y2] = pts[(i + 1) % pts.length]
    return a + (x1 * y2 - x2 * y1)
  }, 0) / 2
  check('laser diamond holes have opposite winding to outer wall perimeters',
    wallPanels.every(p => {
      const outerSign = Math.sign(signedArea(p.points))
      return outerSign !== 0 && p.holes.every(loop => Math.sign(signedArea(loop)) === -outerSign)
    }))
  check('laser SVG emits inner diamond subpaths before the outer perimeter',
    laserPlan.sheets.every(s => s.panels.every(p => {
      const mCount = (s.svg.match(new RegExp(`id="${p.name}" d="([^"]+)"`))?.[1].match(/\bM/g) || []).length
      return mCount === p.holes.length + 1
    })))
  const laserDivPlan = generateLaserCutSvg(computeLayout({ mode: 'laser', laserStyle: 'dividers', diamondHoles: true, cols: 2, rows: 1, drawerH: 70 }))
  check('dividers-only laser panels also include diamond holes', laserDivPlan.panels.every(p => p.holes.length > 0))
  const variants = laserVariantParts(laserL)
  check('laserVariantParts includes diamond holes for 3D preview',
    [...variants.values()][0].parts.filter(p => p.kind !== 'floor').every(p => p.holes.length > 0))

  const singleHolesL = computeLayout({ drawerW: 330, drawerD: 210, drawerH: 76, cols: 3, rows: 2, binDiamondHoles: { '1,0': true } })
  const singleGeoms = buildLayoutGeometries(singleHolesL)
  check('per-bin diamond holes only enable the chosen bin',
    singleHolesL.cells.filter(c => c.diamondHoles).map(c => `${c.col},${c.row}`).join('|') === '1,0' &&
    singleGeoms.size === 2 &&
    geometryStats(singleGeoms.get(singleHolesL.cells[1].key)).gramsPetg < geometryStats(singleGeoms.get(singleHolesL.cells[0].key)).gramsPetg)

  const exceptOneL = computeLayout({ drawerW: 330, drawerD: 210, drawerH: 76, cols: 3, rows: 2, diamondHoles: true, binDiamondHoles: { '0,0': false } })
  const exceptGeoms = buildLayoutGeometries(exceptOneL)
  check('per-bin override can disable diamond holes when enabled globally',
    exceptOneL.cells.filter(c => !c.diamondHoles).map(c => `${c.col},${c.row}`).join('|') === '0,0' &&
    exceptGeoms.size === 2 &&
    geometryStats(exceptGeoms.get(exceptOneL.cells[0].key)).gramsPetg > geometryStats(exceptGeoms.get(exceptOneL.cells[1].key)).gramsPetg)

  const laserSingleL = computeLayout({ mode: 'laser', drawerW: 330, drawerD: 210, drawerH: 76, cols: 2, rows: 1, laserStock: 3, binDiamondHoles: { '1,0': true } })
  const laserSinglePlan = generateLaserCutSvg(laserSingleL)
  const r1c1Walls = laserSinglePlan.panels.filter(p => p.name.startsWith('r1c1-') && !p.name.endsWith('-floor'))
  const r1c2Walls = laserSinglePlan.panels.filter(p => p.name.startsWith('r1c2-') && !p.name.endsWith('-floor'))
  check('per-bin diamond holes work in laser mode without affecting other bins',
    r1c1Walls.length === 4 && r1c1Walls.every(p => p.holes.length === 0) &&
    r1c2Walls.length === 4 && r1c2Walls.every(p => p.holes.length > 0))

  const lwHolesL = computeLayout({ drawerW: 330, drawerD: 210, drawerH: 76, cols: 2, rows: 1, lightweight: true, binDiamondHoles: { '1,0': true } })
  check('lightweight mode suppresses per-bin diamond holes', lwHolesL.cells.every(c => !c.diamondHoles))
}

console.log('\nPerformance')
{
  const t0 = performance.now()
  const L = computeLayout({ drawerW: 760, drawerD: 480, drawerH: 90, cols: 4, rows: 2, divX: 2, divY: 1, scoop: true })
  const geoms = buildLayoutGeometries(L)
  const stl = geometryToStl(geoms.get(L.binH))
  const ms = performance.now() - t0
  console.log(`  complex 4x2 bin (2x1 dividers + scoop + corner radius): ${ms.toFixed(0)} ms, STL ${(stl.byteLength / 1024).toFixed(0)} KB`)
  check('generation under 5s', ms < 5000, `${ms} ms`)
}

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
