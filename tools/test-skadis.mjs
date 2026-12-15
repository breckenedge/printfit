/* Geometry + export tests for SkådisFit (IKEA SKÅDIS hook generator). */
import jscad from '@jscad/modeling'
import {
  SKADIS,
  DEFAULTS,
  PRESETS,
  LIMITS,
  normalizeParams,
  buildSkadisHook,
  buildSkadisHookPrint,
  buildSkadisStl,
  hookFilename,
} from '../src/skadis/generator.js'

const { measurements } = jscad
let passed = 0
let failed = 0
const check = (name, cond, detail = '') => {
  if (cond) { passed++; console.log('  ok  ' + name) } else { failed++; console.error('FAIL  ' + name + ' ' + detail) }
}
const approx = (a, b, tol = 0.05) => Math.abs(a - b) <= tol
function bbox(geom) {
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(geom)
  return { x0, y0, z0, x1, y1, z1, sx: x1 - x0, sy: y1 - y0, sz: z1 - z0 }
}

console.log('\nBoard + hook spec sanity')
check('slot is 5 x 15 mm', SKADIS.slotW === 5 && SKADIS.slotH === 15)
check('latch tab fits slot width', SKADIS.tabW < SKADIS.slotW, `${SKADIS.tabW} vs ${SKADIS.slotW}`)
check('tab + lip pass through slot height', SKADIS.tabH + SKADIS.lipH < SKADIS.slotH, `${SKADIS.tabH + SKADIS.lipH}`)
check('board clearance gap = board + 0.4', approx(SKADIS.gap, SKADIS.boardT + 0.4))

console.log('\nParams & presets')
{
  const { params: p } = normalizeParams(DEFAULTS)
  check('defaults valid', p.width === 20 && p.projection === 45 && p.pegs === 1)
  check('width >= 47 => 2 pegs', normalizeParams({ width: 50 }).params.pegs === 2)
  check('width 46.9 => 1 peg', normalizeParams({ width: 46.9 }).params.pegs === 1)
  check('clamps high width', normalizeParams({ width: 999 }).params.width === LIMITS.width[1])
  check('clamps low projection', normalizeParams({ projection: 1 }).params.projection === LIMITS.projection[0])
  const brace = normalizeParams({ projection: 24, tipThickness: 8, armThickness: 16, brace: 30 }).params
  check('brace clamped to fit', brace.brace <= brace.projection - brace.tipThickness && brace.brace <= SKADIS.armY - brace.armThickness / 2 - 1 + 0.001, JSON.stringify(brace))
  for (const pr of PRESETS) {
    const { params, notes } = normalizeParams(pr.values)
    check(`preset "${pr.name}" valid, no clamp notes`, notes.length === 0, notes.join('; '))
    if (pr.id === 'shelf') check('shelf preset uses 2 pegs', params.pegs === 2)
  }
}

console.log('\nMounted geometry')
{
  const g = buildSkadisHook(DEFAULTS)
  const b = bbox(g)
  check('width matches', approx(b.sx, 20), String(b.sx))
  check('plate bottom at y=0', approx(b.y0, 0), String(b.y0))
  check('plate top at y=24 (tip lower than plate)', approx(b.y1, 24), String(b.y1))
  check('arm reaches -projection in z', approx(b.z0, -45), String(b.z0))
  check('latch hook back at z = T + gap + lipT', approx(b.z1, SKADIS.plateT + SKADIS.gap + SKADIS.lipT), String(b.z1))
  const st = buildSkadisStl(DEFAULTS).stats
  check('volume positive and filament sane', st.volume > 1000 && st.gramsPla > 2 && st.gramsPla < 60, `${st.gramsPla.toFixed(1)} g`)

  const tall = bbox(buildSkadisHook({ ...DEFAULTS, tipRise: 40, armThickness: 6 }))
  // y1 = max(plate 24, armY - t/2 + tipRise)
  check('tall tip rises above plate', approx(tall.y1, SKADIS.armY - 3 + 40), String(tall.y1))

  const wide = bbox(buildSkadisHook({ ...DEFAULTS, width: 72 }))
  check('2-peg shelf keeps full width', approx(wide.sx, 72), String(wide.sx))
  check('2-peg shelf deeper arm still reaches -P', approx(wide.z0, -45), String(wide.z0))
}

console.log('\nPrint orientation + STL')
{
  const p = normalizeParams({ ...DEFAULTS, width: 26 }).params
  const pg = buildSkadisHookPrint({ ...DEFAULTS, width: 26 })
  const b = bbox(pg)
  check('print height = width', approx(b.sz, 26), String(b.sz))
  check('print sits on z=0', approx(b.z0, 0), String(b.z0))
  check('print x spans hook back (-13.9) to arm tip (+P)', approx(b.x0, -13.9) && approx(b.x1, 45), `${b.x0}..${b.x1}`)
  check('print y unchanged', approx(b.y0, 0) && approx(b.y1, 24), `${b.y0}..${b.y1}`)
  const { buffer, stats } = buildSkadisStl({ ...DEFAULTS, width: 26 })
  const dv = new DataView(buffer)
  const n = dv.getUint32(80, true)
  check('STL size consistent', buffer.byteLength === 84 + 50 * n && n > 50, `${buffer.byteLength} / ${n}`)
  // watertight check: every welded edge used exactly twice
  const key = (x, y, z) => `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`
  const edges = new Map()
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50
    const vs = []
    for (let k = 0; k < 3; k++) vs.push(key(dv.getFloat32(o + 12 + k * 12, true), dv.getFloat32(o + 16 + k * 12, true), dv.getFloat32(o + 20 + k * 12, true)))
    for (let k = 0; k < 3; k++) {
      const a = vs[k], c = vs[(k + 1) % 3]
      const ek = a < c ? a + '|' + c : c + '|' + a
      edges.set(ek, (edges.get(ek) || 0) + 1)
    }
  }
  let bad = 0
  for (const c of edges.values()) if (c !== 2) bad++
  check('STL is watertight (no T-junctions / open edges)', bad === 0, `${bad} bad edges`)
  check('filename makes sense', hookFilename(p) === 'skadisfit-hook-26x45x8mm-1peg.stl', hookFilename(p))
  check('stats volume positive', stats.volume > 0)
}

console.log('\nAll presets build + export')
function isWatertight(buffer) {
  const dv = new DataView(buffer)
  const n = dv.getUint32(80, true)
  const key = (x, y, z) => `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`
  const edges = new Map()
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50
    const vs = []
    for (let k = 0; k < 3; k++) vs.push(key(dv.getFloat32(o + 12 + k * 12, true), dv.getFloat32(o + 16 + k * 12, true), dv.getFloat32(o + 20 + k * 12, true)))
    if (vs[0] === vs[1] || vs[1] === vs[2] || vs[0] === vs[2]) return false
    for (let k = 0; k < 3; k++) {
      const a = vs[k], c = vs[(k + 1) % 3]
      const ek = a < c ? a + '|' + c : c + '|' + a
      edges.set(ek, (edges.get(ek) || 0) + 1)
    }
  }
  for (const c of edges.values()) if (c !== 2) return false
  return true
}
for (const pr of PRESETS) {
  const { buffer, stats } = buildSkadisStl(pr.values)
  check(`preset ${pr.name}: STL built`, buffer.byteLength > 3000, String(buffer.byteLength))
  check(`preset ${pr.name}: watertight mesh`, isWatertight(buffer))
  check(`preset ${pr.name}: positive volume`, stats.volume > 500, String(stats.volume))
}

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
