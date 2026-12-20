/*
 * PrintFit / SkådisFit — geometry engine
 *
 * Generates printable IKEA SKÅDIS accessories: a J-hook or a small shelf.
 * Both share a back plate and the proven latch-hook profile from the
 * operator's parametric-skadis-flat-mount (real board geometry: 5 x 15 mm
 * slots, 40 mm column pitch, 20 mm row pitch with a 20 mm stagger, 5 mm board).
 *
 * Mounted coordinates (as previewed): x = width, y = up, z = toward the board
 * (plate back at z = T, latch pegs up to z2, accessory projects toward -z).
 * Print coordinates (STL export): rotated so the side face lies on the bed,
 * profile flat, width becomes height — no supports needed.
 */
import jscad from '@jscad/modeling'
import { geometryToStl, geometryStats } from '../generator.js'

const { primitives, booleans, transforms, extrusions } = jscad
const geoms2 = jscad.geometries.geom2

/** Real SKÅDIS board and latch-hook dimensions (mm). */
export const SKADIS = {
  slotW: 5,
  slotH: 15,
  rowPitch: 20,
  colPitch: 40,
  stagger: 20,
  boardT: 5,
  // latch hook (from skadis_flat_mount.scad)
  tabW: 4.4,
  tabH: 7.5,
  lipH: 5.5,
  lipT: 4.5,
  lipCatch: 3,
  gap: 5.4, // board thickness + 0.4 clearance
  // plate geometry
  plateT: 4,
  plateH: 24,
  armY: 13,
  hookYb: 8,
}

/* ------------------------------- hooks ------------------------------- */

export const DEFAULTS = {
  width: 20,
  projection: 45,
  armThickness: 8,
  tipRise: 14,
  tipThickness: 5,
  brace: 8,
}

export const PRESETS = [
  { id: 'keys', name: 'Keys hook', hint: 'Short hook for keys, lanyards and small tools', values: { width: 18, projection: 32, armThickness: 7, tipRise: 14, tipThickness: 5, brace: 0 } },
  { id: 'cables', name: 'Cable hook', hint: 'Tall tip for coiled cables', values: { width: 16, projection: 30, armThickness: 6, tipRise: 22, tipThickness: 4, brace: 0 } },
  { id: 'headphones', name: 'Headphones', hint: 'Wider, deeper hook with a brace', values: { width: 26, projection: 58, armThickness: 9, tipRise: 28, tipThickness: 7, brace: 6 } },
  { id: 'shelf', name: 'Shelf bracket', hint: 'Two pegs 1.575 in apart — pair with a board or shelf', values: { width: 72, projection: 65, armThickness: 12, tipRise: 20, tipThickness: 8, brace: 5 } },
]

export const LIMITS = {
  width: [14, 120],
  projection: [20, 120],
  armThickness: [5, 18],
  tipRise: [2, 45],
  tipThickness: [3, 12],
  brace: [0, 30],
}

/* ------------------------------- shelves ------------------------------- */

export const SHELF_DEFAULTS = {
  width: 72,
  depth: 80,
  shelfTop: 50,
  floorThickness: 4,
  lipHeight: 12,
  lipThickness: 4,
  brace: 10,
}

export const SHELF_PRESETS = [
  { id: 'shelf-small', name: 'Small shelf', hint: 'One or two pegs — keys, figures, small plants', values: { width: 72, depth: 70, shelfTop: 50, floorThickness: 4, lipHeight: 12, lipThickness: 4, brace: 10 } },
  { id: 'shelf-wide', name: 'Wide shelf', hint: 'Four pegs across for heavier or wider loads', values: { width: 152, depth: 100, shelfTop: 60, floorThickness: 5, lipHeight: 14, lipThickness: 5, brace: 16 } },
  { id: 'shelf-ledge', name: 'Display ledge', hint: 'Narrow shelf with a tall front lip', values: { width: 72, depth: 50, shelfTop: 40, floorThickness: 4, lipHeight: 28, lipThickness: 4, brace: 8 } },
]

export const SHELF_LIMITS = {
  width: [24, 200],
  depth: [30, 160],
  shelfTop: [20, 140],
  floorThickness: [3, 10],
  lipHeight: [0, 40],
  lipThickness: [3, 8],
  brace: [0, 40],
}

/* ------------------------------- buckets ------------------------------- */
// Bucket parameters (width, depth, height, floor/walls, front lip, scoop).

export const BUCKET_DEFAULTS = {
  width: 72,
  depth: 50,
  height: 40,
  floorThickness: 4,
  wallThickness: 3,
  frontLip: 6,
  scallop: 12,
}

export const BUCKET_PRESETS = [
  { id: 'bucket-pens', name: 'Pen / tool bucket', hint: 'Narrow tray with a raised front lip for pens, markers and small tools', values: { width: 72, depth: 50, height: 30, floorThickness: 4, wallThickness: 3, frontLip: 12, scallop: 0 } },
  { id: 'bucket-screws', name: 'Parts bin', hint: 'Wide, shallow open-top tray for screws, bits and spares', values: { width: 112, depth: 60, height: 40, floorThickness: 5, wallThickness: 4, frontLip: 8, scallop: 0 } },
  { id: 'bucket-shelf', name: 'Tray with scoop', hint: 'Deep, wider tray with a scalloped front so fingertips can grab contents', values: { width: 152, depth: 70, height: 45, floorThickness: 5, wallThickness: 4, frontLip: 0, scallop: 20 } },
]

export const BUCKET_LIMITS = {
  width: [24, 200],
  depth: [30, 120],
  height: [25, 120],
  floorThickness: [3, 8],
  wallThickness: [2, 6],
  frontLip: [0, 30],
  scallop: [0, 40],
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v, fb) => {
  const n = typeof v === 'number' ? v : parseFloat(v)
  return Number.isFinite(n) ? n : fb
}
const r1 = (v) => Math.round(v * 10) / 10

/**
 * Latch-peg x positions for a given width. Pegs sit in one slot row, 40 mm
 * apart, centred on the accessory: 1 peg under 47 mm, 2 pegs at 47 mm,
 * a third from 87 mm, a fourth from 127 mm, etc. (max 5).
 */
export function pegPositions(width) {
  const n = Math.max(1, Math.min(5, 1 + Math.floor((width / 2 - 3.5) / (SKADIS.colPitch / 2))))
  const span = (n - 1) * SKADIS.colPitch
  return Array.from({ length: n }, (_, i) => -span / 2 + i * SKADIS.colPitch)
}

/** Clamp raw input (numbers or strings) into a valid hook spec. */
export function normalizeParams(raw = {}) {
  const notes = []
  const S = SKADIS
  const p = {}
  for (const key of Object.keys(LIMITS)) {
    const lim = LIMITS[key]
    p[key] = r1(clamp(num(raw[key], DEFAULTS[key]), lim[0], lim[1]))
  }
  // Arm must fit inside the plate height with 1 mm margins.
  const maxArmT = 2 * Math.min(S.armY - 1, S.plateH - 1 - S.armY)
  if (p.armThickness > maxArmT) p.armThickness = r1(maxArmT)
  // Keep at least 10 mm of straight arm before the tip.
  const maxTipT = p.projection - 10
  if (p.tipThickness > maxTipT) {
    p.tipThickness = r1(Math.max(LIMITS.tipThickness[0], maxTipT))
    notes.push('Tip thickness reduced to keep at least 10 mm of arm.')
  }
  // Brace triangle must stay inside the plate and not pass the tip.
  const y0 = S.armY - p.armThickness / 2
  const maxBrace = Math.max(0, Math.min(y0 - 1, p.projection - p.tipThickness))
  if (p.brace > maxBrace) {
    p.brace = r1(maxBrace)
    notes.push('Brace shortened so it stays inside the plate and arm.')
  }
  const pegXs = pegPositions(p.width)
  p.pegs = pegXs.length
  p.pegXs = pegXs
  p.pegSpan = (p.pegs - 1) * S.colPitch
  return { params: p, notes }
}

/** Clamp raw input into a valid bucket spec. */
export function normalizeBucketParams(raw = {}) {
  const notes = []
  const S = SKADIS
  const p = {}
  for (const key of Object.keys(BUCKET_LIMITS)) {
    const lim = BUCKET_LIMITS[key]
    p[key] = r1(clamp(num(raw[key], BUCKET_DEFAULTS[key]), lim[0], lim[1]))
  }
  // Keep a usable interior: walls cannot eat more than ~60% of the width,
  // and the box must stay taller than the floor.
  const maxWall = Math.max(0, Math.min(BUCKET_LIMITS.wallThickness[1], (p.width - 14) / 2))
  if (p.wallThickness > maxWall) {
    p.wallThickness = r1(Math.max(BUCKET_LIMITS.wallThickness[0], maxWall))
    notes.push('Wall thickness reduced to keep a usable interior.')
  }
  const wallH = p.height - p.floorThickness
  if (p.frontLip > wallH) {
    p.frontLip = r1(Math.max(0, Math.min(BUCKET_LIMITS.frontLip[1], wallH)))
    notes.push('Front lip reduced so it stays below the box height.')
  }
  if (p.scallop > wallH - 6) {
    p.scallop = r1(Math.max(0, Math.min(BUCKET_LIMITS.scallop[1], wallH - 6)))
    notes.push('Scoop reduced so the front wall keeps a lip for containment.')
  }
  // A raised front lip is drawn as a bar spanning the full width, so it always
  // sits right across the scoop and caps the finger dip (the user-visible bug:
  // the "Tray with scoop" preset shipped with both, the lip defeating the scoop).
  // Scoop and full-width lip are therefore mutually exclusive: a scoop takes
  // precedence and any lip is dropped so the scallop stays usable.
  if (p.scallop > 0.05 && p.frontLip > 0.05) {
    p.frontLip = 0
    notes.push('Front lip turned off so it does not block the scoop.')
  }
  const pegXs = pegPositions(p.width)
  p.pegs = pegXs.length
  p.pegXs = pegXs
  p.pegSpan = (p.pegs - 1) * S.colPitch
  return { params: p, notes }
}

/** Clamp raw input into a valid shelf spec. */
export function normalizeShelfParams(raw = {}) {
  const notes = []
  const S = SKADIS
  const p = {}
  for (const key of Object.keys(SHELF_LIMITS)) {
    const lim = SHELF_LIMITS[key]
    p[key] = r1(clamp(num(raw[key], SHELF_DEFAULTS[key]), lim[0], lim[1]))
  }
  // Keep at least 8 mm of shelf in front of the lip.
  if (p.lipThickness > p.depth - 8) {
    p.lipThickness = r1(Math.max(SHELF_LIMITS.lipThickness[0], p.depth - 8))
    notes.push('Lip thickness reduced to keep at least 8 mm of shelf.')
  }
  // Gusset under the shelf must stay above the plate bottom and inside the shelf.
  const sb = p.shelfTop - p.floorThickness
  const maxBrace = Math.max(0, Math.min(sb - 1, p.depth - p.lipThickness, SHELF_LIMITS.brace[1]))
  if (p.brace > maxBrace) {
    p.brace = r1(maxBrace)
    notes.push('Brace shortened so it stays inside the plate and shelf.')
  }
  const pegXs = pegPositions(p.width)
  p.pegs = pegXs.length
  p.pegXs = pegXs
  p.pegSpan = (p.pegs - 1) * S.colPitch
  return { params: p, notes }
}

/* ------------------------------ geometry ------------------------------ */

/** Closed polygon with counter-clockwise winding. */
function poly(points) {
  let area = 0
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i]
    const [x2, y2] = points[(i + 1) % points.length]
    area += x1 * y2 - x2 * y1
  }
  const pts = area >= 0 ? points : [...points].reverse()
  return geoms2.fromPoints(pts)
}

/** Latch-peg profile points in (z, y) for a tab resting at height yb. */
function latchProfile(yb) {
  const S = SKADIS
  const T = S.plateT
  const z1 = T + S.gap
  const z2 = z1 + S.lipT
  return [
    [T - 0.01, yb],
    [T - 0.01, yb + S.tabH + 1],
    [T + 1, yb + S.tabH],
    [z2 - 1, yb + S.tabH],
    [z2, yb + S.tabH - 1],
    [z2, yb - S.lipH + 1.5],
    [z2 - 1.5, yb - S.lipH],
    [z1 + S.lipH - S.lipCatch, yb - S.lipH],
    [z1, yb - S.lipCatch],
    [z1, yb],
  ]
}

/** Extrude a profile drawn in (u = outward, v = height) across the full width. */
function profileExtrude(points, width) {
  const base = extrusions.extrudeLinear({ height: width }, poly(points))
  // (u, v, w) -> (x = w - W/2, y = v, z = -u)
  return transforms.translate([-width / 2, 0, 0], transforms.rotateY(Math.PI / 2, base))
}

/** Latch pegs at the given x positions, attached behind the plate. */
function addLatches(pieces, pegXs, yb) {
  const S = SKADIS
  for (const xPeg of pegXs) {
    const base = extrusions.extrudeLinear({ height: S.tabW }, poly(latchProfile(yb)))
    // (u, v, w) -> (x = -w, y = v, z = u); centre on xPeg
    pieces.push(transforms.translate([xPeg + S.tabW / 2, 0, 0], transforms.rotateY(-Math.PI / 2, base)))
  }
}

/** Build a J-hook in mounted orientation (y up, z toward the board). */
export function buildSkadisHook(raw) {
  const { params: p } = normalizeParams(raw)
  const S = SKADIS
  const T = S.plateT
  const W = p.width

  const pieces = [primitives.cuboid({ size: [W, S.plateH, T], center: [0, S.plateH / 2, T / 2] })]

  // Arm + upturned tip
  const y0 = S.armY - p.armThickness / 2
  const y1 = S.armY + p.armThickness / 2
  const P = p.projection
  const tt = p.tipThickness
  pieces.push(
    profileExtrude(
      [
        [0, y0],
        [P, y0],
        [P, y0 + p.tipRise],
        [P - tt, y0 + p.tipRise],
        [P - tt, y1],
        [0, y1],
      ],
      W,
    ),
  )

  // Optional triangular brace under the arm
  if (p.brace > 0.05) {
    pieces.push(
      profileExtrude(
        [
          [0, y0],
          [p.brace, y0],
          [0, y0 - p.brace],
        ],
        W,
      ),
    )
  }

  addLatches(pieces, p.pegXs, S.hookYb)
  return booleans.union(...pieces)
}

/** Build a shelf in mounted orientation (flat shelf projecting from a back plate). */
export function buildSkadisShelf(raw) {
  const { params: p } = normalizeShelfParams(raw)
  const S = SKADIS
  const T = S.plateT
  const W = p.width
  const Hp = p.shelfTop
  const sb = Hp - p.floorThickness
  const D = p.depth

  const pieces = [primitives.cuboid({ size: [W, Hp, T], center: [0, Hp / 2, T / 2] })]

  // Floor + optional front lip
  const pts = [
    [0, sb],
    [D, sb],
  ]
  if (p.lipHeight > 0.05) {
    pts.push([D, Hp + p.lipHeight], [D - p.lipThickness, Hp + p.lipHeight], [D - p.lipThickness, Hp])
  } else {
    pts.push([D, Hp])
  }
  pts.push([0, Hp])
  pieces.push(profileExtrude(pts, W))

  // Optional gusset under the shelf
  if (p.brace > 0.05) {
    pieces.push(
      profileExtrude(
        [
          [0, sb],
          [p.brace, sb],
          [0, sb - p.brace],
        ],
        W,
      ),
    )
  }

  // Latch pegs sit near the top of the plate, just under the shelf
  addLatches(pieces, p.pegXs, Hp - S.tabH - 4)
  return booleans.union(...pieces)
}

/** Build an open-top bucket in mounted orientation (y up, z toward the board). */
export function buildSkadisBucket(raw) {
  const { params: p } = normalizeBucketParams(raw)
  const S = SKADIS
  const T = S.plateT
  const W = p.width
  const H = p.height
  const D = p.depth
  const fb = p.floorThickness
  const wt = p.wallThickness
  const wh = H - fb // interior wall height above the floor

  const pieces = [primitives.cuboid({ size: [W, H, T], center: [0, H / 2, T / 2] })]

  // Full-width floor resting against the back plate (overlaps plate in z).
  pieces.push(primitives.cuboid({ size: [W, fb, D], center: [0, fb / 2, -D / 2] }))

  // Front wall across the mouth of the (open-top) box.
  const frontZ = -(D - wt / 2)
  const frontY = fb + wh / 2

  if (p.scallop > 0.05) {
    // Centre segment lowered by `scallop` -> a U-shaped scoop in the front edge.
    const sw = clamp(0.4 * W, 20, W - 2 * wt - 4)
    const outer = (W - sw) / 2
    for (const side of [-1, 1]) {
      pieces.push(
        primitives.cuboid({ size: [outer, wh, wt], center: [side * (outer / 2 + sw / 2), frontY, frontZ] }),
      )
    }
    pieces.push(
      primitives.cuboid({
        size: [sw, wh - p.scallop, wt],
        center: [0, fb + (wh - p.scallop) / 2, frontZ],
      }),
    )
  } else {
    pieces.push(primitives.cuboid({ size: [W, wh, wt], center: [0, frontY, frontZ] }))
  }

  // Two full-height side walls.
  for (const side of [-1, 1]) {
    pieces.push(
      primitives.cuboid({ size: [wt, wh, D], center: [side * (W / 2 - wt / 2), frontY, -D / 2] }),
    )
  }

  // Optional raised front lip above the front wall (keeps contents in).
  if (p.frontLip > 0.05) {
    pieces.push(
      primitives.cuboid({ size: [W, p.frontLip, wt], center: [0, H + p.frontLip / 2, frontZ] }),
    )
  }

  // Latch pegs sit near the top of the plate, just under the box rim.
  addLatches(pieces, p.pegXs, H - S.tabH - 4)
  return booleans.union(...pieces)
}

function toPrint(geom, width) {
  // (x, y, z) -> (-z, y, x); shift so the width axis sits on z = 0
  return transforms.translate([0, 0, width / 2], transforms.rotateY(-Math.PI / 2, geom))
}

/** Hook in print orientation (flat on its side, z = 0..width). */
export function buildSkadisHookPrint(raw) {
  const { params: p } = normalizeParams(raw)
  return toPrint(buildSkadisHook(raw), p.width)
}

/** Shelf in print orientation (flat on its side, z = 0..width). */
export function buildSkadisShelfPrint(raw) {
  const { params: p } = normalizeShelfParams(raw)
  return toPrint(buildSkadisShelf(raw), p.width)
}

/** Bucket in print orientation (flat on its side, z = 0..width). */
export function buildSkadisBucketPrint(raw) {
  const { params: p } = normalizeBucketParams(raw)
  return toPrint(buildSkadisBucket(raw), p.width)
}

/** Print-ready binary STL buffer, stats, and normalized spec for a hook. */
export function buildSkadisStl(raw) {
  const { params, notes } = normalizeParams(raw)
  const printGeom = buildSkadisHookPrint(raw)
  return { params, notes, buffer: geometryToStl(printGeom), stats: geometryStats(printGeom) }
}

/** Print-ready binary STL buffer, stats, and normalized spec for a shelf. */
export function buildSkadisShelfStl(raw) {
  const { params, notes } = normalizeShelfParams(raw)
  const printGeom = buildSkadisShelfPrint(raw)
  return { params, notes, buffer: geometryToStl(printGeom), stats: geometryStats(printGeom) }
}

/** Print-ready binary STL buffer, stats, and normalized spec for a bucket. */
export function buildSkadisBucketStl(raw) {
  const { params, notes } = normalizeBucketParams(raw)
  const printGeom = buildSkadisBucketPrint(raw)
  return { params, notes, buffer: geometryToStl(printGeom), stats: geometryStats(printGeom) }
}

/** Short filename for a hook variant. */
export function hookFilename(p) {
  return `skadisfit-hook-${p.width.toFixed(0)}x${p.projection.toFixed(0)}x${p.armThickness.toFixed(0)}mm-${p.pegs}peg.stl`
}

/** Short filename for a shelf variant. */
export function shelfFilename(p) {
  return `skadisfit-shelf-${p.width.toFixed(0)}x${p.depth.toFixed(0)}x${p.shelfTop.toFixed(0)}mm-${p.pegs}peg.stl`
}

/** Short filename for a bucket variant. */
export function bucketFilename(p) {
  return `skadisfit-bucket-${p.width.toFixed(0)}x${p.depth.toFixed(0)}x${p.height.toFixed(0)}mm-${p.pegs}peg.stl`
}
