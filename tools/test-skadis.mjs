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
  pegPositions,
  SHELF_DEFAULTS,
  SHELF_PRESETS,
  SHELF_LIMITS,
  normalizeShelfParams,
  buildSkadisShelf,
  buildSkadisShelfPrint,
  buildSkadisShelfStl,
  shelfFilename,
  BUCKET_DEFAULTS,
  BUCKET_PRESETS,
  BUCKET_LIMITS,
  normalizeBucketParams,
  buildSkadisBucket,
  buildSkadisBucketPrint,
  buildSkadisBucketStl,
  bucketFilename,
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


console.log('\nShelf mode')
{
  check('pegPositions: 20mm -> 1 peg', JSON.stringify(pegPositions(20)) === '[0]', JSON.stringify(pegPositions(20)))
  check('pegPositions: 47mm -> 2 pegs (+-20)', JSON.stringify(pegPositions(47)) === '[-20,20]', JSON.stringify(pegPositions(47)))
  check('pegPositions: 87mm -> 3 pegs', JSON.stringify(pegPositions(87)) === '[-40,0,40]', JSON.stringify(pegPositions(87)))
  check('pegPositions: 152mm -> 4 pegs', JSON.stringify(pegPositions(152)) === '[-60,-20,20,60]', JSON.stringify(pegPositions(152)))
  check('pegPositions: 200mm -> 5 pegs', pegPositions(200).length === 5)
  const { params: sp, notes } = normalizeShelfParams(SHELF_DEFAULTS)
  check('shelf defaults valid', sp.pegs === 2 && notes.length === 0, JSON.stringify({ pegs: sp.pegs, notes }))
  check('shelf width clamps', normalizeShelfParams({ width: 999 }).params.width === SHELF_LIMITS.width[1])
  const clamped = normalizeShelfParams({ shelfTop: 20, floorThickness: 10, brace: 40, depth: 30 })
  check('shelf brace clamped when plate is short', clamped.params.brace <= clamped.params.shelfTop - clamped.params.floorThickness - 1, JSON.stringify({ brace: clamped.params.brace }))
  for (const pr of SHELF_PRESETS) {
    const r = normalizeShelfParams(pr.values)
    check('shelf preset "' + pr.name + '" valid, no notes', r.notes.length === 0, r.notes.join('; '))
  }
  const g = buildSkadisShelf(SHELF_DEFAULTS)
  const b = bbox(g)
  check('shelf width matches', approx(b.sx, 72), String(b.sx))
  check('shelf height = shelfTop + lip (62)', approx(b.y1, 62), String(b.y1))
  check('shelf bottom at y=0', approx(b.y0, 0), String(b.y0))
  check('shelf depth reaches -D', approx(b.z0, -80), String(b.z0))
  check('shelf latch back at 13.9', approx(b.z1, 13.9), String(b.z1))
  check('shelf volume positive', buildSkadisShelfStl(SHELF_DEFAULTS).stats.volume > 5000)

  const pg = buildSkadisShelfPrint(SHELF_DEFAULTS)
  const pb = bbox(pg)
  check('shelf print height = width', approx(pb.sz, 72), String(pb.sz))
  check('shelf print on bed z=0', approx(pb.z0, 0), String(pb.z0))
  check('shelf print x spans -13.9..D', approx(pb.x0, -13.9) && approx(pb.x1, 80), pb.x0 + '..' + pb.x1)
  check('shelf print y spans 0..62', approx(pb.y0, 0) && approx(pb.y1, 62), pb.y0 + '..' + pb.y1)
  const { buffer } = buildSkadisShelfStl(SHELF_DEFAULTS)
  check('shelf STL watertight', isWatertight(buffer))
  const sp2 = normalizeShelfParams(SHELF_DEFAULTS).params
  check('shelf filename', shelfFilename(sp2) === 'skadisfit-shelf-72x80x50mm-2peg.stl', shelfFilename(sp2))
  for (const pr of SHELF_PRESETS) {
    const { buffer: bbuf, stats } = buildSkadisShelfStl(pr.values)
    check('shelf preset ' + pr.name + ': STL built + watertight + volume', bbuf.byteLength > 3000 && isWatertight(bbuf) && stats.volume > 1000, String(bbuf.byteLength))
  }
}

console.log('\nBucket mode')
{
  const { params: rp, notes } = normalizeBucketParams(BUCKET_DEFAULTS)
  // Default carries a scoop (scallop 12), so its full-width lip is dropped to
  // keep the scoop honest; the note explains why the default has no lip.
  check('bucket defaults valid, 2 pegs, lip dropped for scoop', rp.pegs === 2 && rp.scallop > 0.05 && rp.frontLip === 0 && notes.some((n) => /lip/i.test(n)), JSON.stringify({ pegs: rp.pegs, scallop: rp.scallop, frontLip: rp.frontLip, notes }))
  check('bucket width clamps', normalizeBucketParams({ width: 999 }).params.width === BUCKET_LIMITS.width[1])
  check('bucket height clamps', normalizeBucketParams({ height: 999 }).params.height === BUCKET_LIMITS.height[1])
  check('bucket depth clamps', normalizeBucketParams({ depth: 1 }).params.depth === BUCKET_LIMITS.depth[0])
  const thin = normalizeBucketParams({ width: 16, wallThickness: 6 })
  check('wall thickness clamped to keep interior', thin.params.wallThickness <= (thin.params.width - 14) / 2, JSON.stringify(thin.params))
  const tall = normalizeBucketParams({ height: 30, floorThickness: 4, frontLip: 30 })
  check('front lip clamped to wall height', tall.params.frontLip <= tall.params.height - tall.params.floorThickness, JSON.stringify(tall.params))
  const deep = normalizeBucketParams({ height: 26, floorThickness: 3, scallop: 40 })
  check('scoop clamped to keep a front lip', deep.params.scallop <= deep.params.height - deep.params.floorThickness - 6, JSON.stringify(deep.params))
  for (const pr of BUCKET_PRESETS) {
    const r = normalizeBucketParams(pr.values)
    check('bucket preset "' + pr.name + '" valid, no notes', r.notes.length === 0, r.notes.join('; '))
  }
  const g = buildSkadisBucket(BUCKET_DEFAULTS)
  const b = bbox(g)
  check('bucket width matches', approx(b.sx, 72), String(b.sx))
  check('bucket bottom at y=0', approx(b.y0, 0), String(b.y0))
  // DEFAULTS has a scoop (scallop 12), so its full-width lip is dropped to keep
  // the scoop honest -> top equals height, not height + lip.
  check('scoop-bearing default: top = height (lip dropped for scoop)', approx(b.y1, 40), String(b.y1))
  check('bucket front reaches -depth (-50)', approx(b.z0, -50), String(b.z0))
  check('bucket latch back at 13.9', approx(b.z1, 13.9), String(b.z1))
  check('bucket volume positive', buildSkadisBucketStl(BUCKET_DEFAULTS).stats.volume > 4000)
  // A NON-scoop bucket keeps its full-width lip intact.
  const lipped = bbox(buildSkadisBucket({ ...BUCKET_DEFAULTS, scallop: 0, frontLip: 6 }))
  check('non-scoop bucket keeps its front lip', approx(lipped.y1, 46), String(lipped.y1))

  const pg = buildSkadisBucketPrint(BUCKET_DEFAULTS)
  const pb = bbox(pg)
  check('bucket print height = width', approx(pb.sz, 72), String(pb.sz))
  check('bucket print on bed z=0', approx(pb.z0, 0), String(pb.z0))
  check('bucket print x spans -13.9..depth', approx(pb.x0, -13.9) && approx(pb.x1, 50), pb.x0 + '..' + pb.x1)
  check('bucket print y spans 0..40 (lip dropped for scoop)', approx(pb.y0, 0) && approx(pb.y1, 40), pb.y0 + '..' + pb.y1)
  const lippedPrint = bbox(buildSkadisBucketPrint({ ...BUCKET_DEFAULTS, scallop: 0, frontLip: 6 }))
  check('non-scoop bucket print keeps the lip (0..46)', approx(lippedPrint.y0, 0) && approx(lippedPrint.y1, 46), lippedPrint.y0 + '..' + lippedPrint.y1)
  const { buffer } = buildSkadisBucketStl(BUCKET_DEFAULTS)
  check('bucket STL watertight', isWatertight(buffer))
  // Regression: the "Tray with scoop" preset used to ship with a full-width
  // front lip that caps the scallop (frontLip:6 + scallop:20). The scoop must be
  // actually usable, so the preset drops the lip and a manual scoop+lip combo
  // has the lip turned off rather than silently defeating the hand notch.
  const scoop = BUCKET_PRESETS.find((x) => x.id === 'bucket-shelf')
  const sc = normalizeBucketParams(scoop.values)
  check('scoop preset: scoop on AND no full-width lip', sc.params.scallop > 0.05 && sc.params.frontLip === 0, JSON.stringify({ scallop: sc.params.scallop, frontLip: sc.params.frontLip }))
  check('scoop preset: no clamp notes', sc.notes.length === 0, sc.notes.join('; '))
  const combo = normalizeBucketParams({ width: 120, depth: 50, height: 30, floorThickness: 3, wallThickness: 3, scallop: 12, frontLip: 10 })
  check('scoop+lip combo: lip dropped so scoop stays open', combo.params.frontLip === 0 && combo.params.scallop > 0.05, JSON.stringify({ frontLip: combo.params.frontLip, scallop: combo.params.scallop }))
  check('scoop+lip combo: explains the lip was dropped', combo.notes.some((n) => /lip/i.test(n)), combo.notes.join('; '))
  // Geometry: no material bridges the front-top center above the scoop floor.
  // A full-width lip would fill the center 'front-top' region; with the scoop
  // open that region must be empty.
  {
    const g = buildSkadisBucket(scoop.values)
    const frontZ = -(scoop.values.depth - scoop.values.wallThickness / 2)
    const probe = jscad.primitives.cuboid({ size: [60, 30, scoop.values.wallThickness], center: [0, scoop.values.height + 2, frontZ] }) // y band above rim height
    const isect = jscad.booleans.intersect(g, probe)
    const ib = bbox(isect)
    const empty = ib.sx < 1 && ib.sy < 1 && ib.sz < 1
    check('scoop front-top center has NO full-width lip over the dip', empty, JSON.stringify(ib))
  }
  const rp2 = normalizeBucketParams(BUCKET_DEFAULTS).params
  check('bucket filename', bucketFilename(rp2) === 'skadisfit-bucket-72x50x40mm-2peg.stl', bucketFilename(rp2))
  for (const pr of BUCKET_PRESETS) {
    const { buffer: bbuf, stats } = buildSkadisBucketStl(pr.values)
    check('bucket preset ' + pr.name + ': STL built + watertight + volume', bbuf.byteLength > 3000 && isWatertight(bbuf) && stats.volume > 1000, String(bbuf.byteLength))
  }
}

console.log(`\n${passed} passed, ${failed} failed`)
process.exit(failed ? 1 : 0)
