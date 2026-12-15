/*
 * PrintFit / SkådisFit — geometry engine
 *
 * Generates a printable IKEA SKÅDIS hook: a back plate with a proven latch
 * hook (profile taken from the operator's parametric-skadis-flat-mount, which
 * uses the real board geometry: 5 x 15 mm slots, 40 mm column pitch, 20 mm
 * row pitch with a 20 mm stagger; board thickness 5 mm), plus a configurable
 * J-arm and optional brace.
 *
 * Mounted coordinates (as previewed): x = hook width, y = up, z = toward the
 * board (plate back at z = T, latch hook up to z2, arm projects to -z).
 * Print coordinates (STL export): rotate so the side face lies on the bed,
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
  twoPegMinWidth: 47,
}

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
  { id: 'shelf', name: 'Shelf bracket', hint: 'Two pegs 40 mm apart — use two as shelf brackets', values: { width: 72, projection: 65, armThickness: 12, tipRise: 20, tipThickness: 8, brace: 5 } },
]

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v, fb) => {
  const n = typeof v === 'number' ? v : parseFloat(v)
  return Number.isFinite(n) ? n : fb
}
const r1 = (v) => Math.round(v * 10) / 10

export const LIMITS = {
  width: [14, 120],
  projection: [20, 120],
  armThickness: [5, 18],
  tipRise: [2, 45],
  tipThickness: [3, 12],
  brace: [0, 30],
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
  const twoPegs = p.width >= S.twoPegMinWidth
  p.pegs = twoPegs ? 2 : 1
  p.pegSpan = twoPegs ? S.colPitch : 0
  return { params: p, notes }
}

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

/** Build the hook in mounted orientation (y up, z toward the board). */
export function buildSkadisHook(raw) {
  const { params: p } = normalizeParams(raw)
  const S = SKADIS
  const T = S.plateT
  const W = p.width

  // Back plate
  const plate = primitives.cuboid({ size: [W, S.plateH, T], center: [0, S.plateH / 2, T / 2] })
  const pieces = [plate]

  // Arm + upturned tip: profile in (u = outward, v = height), extruded along width.
  const y0 = S.armY - p.armThickness / 2
  const y1 = S.armY + p.armThickness / 2
  const P = p.projection
  const tt = p.tipThickness
  const armPts = [
    [0, y0],
    [P, y0],
    [P, y0 + p.tipRise],
    [P - tt, y0 + p.tipRise],
    [P - tt, y1],
    [0, y1],
  ]
  const armBase = extrusions.extrudeLinear({ height: W }, poly(armPts))
  // (u, v, w) -> (x = w - W/2, y = v, z = -u)
  const arm = transforms.translate([-W / 2, 0, 0], transforms.rotateY(Math.PI / 2, armBase))
  pieces.push(arm)

  // Optional triangular brace under the arm
  if (p.brace > 0.05) {
    const b = p.brace
    const bracePts = [
      [0, y0],
      [b, y0],
      [0, y0 - b],
    ]
    const braceBase = extrusions.extrudeLinear({ height: W }, poly(bracePts))
    pieces.push(transforms.translate([-W / 2, 0, 0], transforms.rotateY(Math.PI / 2, braceBase)))
  }

  // Latch hooks — profile from the proven skadis_flat_mount design, in (z, y).
  const z1 = T + S.gap
  const z2 = z1 + S.lipT
  const yb = S.hookYb
  const hookPts = [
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
  const pegXs = p.pegs === 2 ? [-S.colPitch / 2, S.colPitch / 2] : [0]
  for (const xPeg of pegXs) {
    const base = extrusions.extrudeLinear({ height: S.tabW }, poly(hookPts))
    // (u, v, w) -> (x = -w, y = v, z = u); centre on xPeg
    const hook = transforms.translate([xPeg + S.tabW / 2, 0, 0], transforms.rotateY(-Math.PI / 2, base))
    pieces.push(hook)
  }

  return booleans.union(...pieces)
}

/**
 * Print orientation: the side face lies on the bed (z = 0..width), the hook
 * profile is flat, so there are no overhangs and no supports are needed.
 */
export function buildSkadisHookPrint(raw) {
  const { params: p } = normalizeParams(raw)
  const mounted = buildSkadisHook(raw)
  return transforms.translate([0, 0, p.width / 2], transforms.rotateY(-Math.PI / 2, mounted))
}

/** Print-ready binary STL buffer, stats, and the normalized spec. */
export function buildSkadisStl(raw) {
  const { params, notes } = normalizeParams(raw)
  const printGeom = buildSkadisHookPrint(raw)
  const buffer = geometryToStl(printGeom)
  const stats = geometryStats(printGeom)
  return { params, notes, buffer, stats }
}

/** Short filename for a hook variant. */
export function hookFilename(p) {
  return `skadisfit-hook-${p.width.toFixed(0)}x${p.projection.toFixed(0)}x${p.armThickness.toFixed(0)}mm-${p.pegs}peg.stl`
}
