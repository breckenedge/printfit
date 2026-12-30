/*
 * JSCAD with Earcut for the top rim. Runs identically in Node (tests, sample generation) and in the
 * browser bundle. All dimensions are millimetres.
 */
import jscad from '@jscad/modeling'

import earcut from 'three/src/extras/lib/earcut.js'
import { diamondHolesForRect } from './diamond.js'

const { measurements } = jscad

export const LIMITS = {
  drawerW: [80, 1200],
  drawerD: [80, 1200],
  drawerH: [20, 400],
  clearance: [0, 20],
  margin: [0, 30],
  gap: [0.4, 10],
  wall: [0.8, 6],
  floor: [0.6, 8],
  cornerRadius: [0, 30],
  cols: [1, 12],
  rows: [1, 12],
  divX: [0, 8],
  divY: [0, 8],
  bedX: [150, 600],
  bedY: [150, 600],
  bedZ: [100, 600],
  laserStock: [1, 6],
  laserSheetX: [150, 1500],
  laserSheetY: [150, 1500],
  minBin: 25,
  minCompartment: 14,
}

// Nominal build volumes in mm. Use the main/single nozzle for multi-tool machines.
export const BED_PRESETS = [
  ['p2s', 'Bambu Lab', 'P2S', 256, 256, 256],
  ['p1s', 'Bambu Lab', 'P1S', 256, 256, 256],
  ['p1p', 'Bambu Lab', 'P1P', 256, 256, 256],
  ['a1', 'Bambu Lab', 'A1', 256, 256, 256],
  ['a1-mini', 'Bambu Lab', 'A1 mini', 180, 180, 180],
  ['x1c', 'Bambu Lab', 'X1 Carbon', 256, 256, 256],
  ['x2d', 'Bambu Lab', 'X2D (main nozzle)', 256, 256, 260],
  ['h2s', 'Bambu Lab', 'H2S', 340, 320, 340],
  ['h2d', 'Bambu Lab', 'H2D (single nozzle)', 325, 320, 325],
  ['h2c', 'Bambu Lab', 'H2C (single nozzle)', 305, 320, 325],
  ['kobra-s1', 'Anycubic', 'Kobra S1', 250, 250, 250],
  ['kobra-3', 'Anycubic', 'Kobra 3 / V2', 250, 250, 260],
  ['ender-3', 'Creality', 'Ender-3 / V3 SE', 220, 220, 250],
  ['k1c', 'Creality', 'K1C', 220, 220, 250],
  ['k1-max', 'Creality', 'K1 Max', 300, 300, 300],
  ['k2', 'Creality', 'K2', 260, 260, 260],
  ['k2-pro', 'Creality', 'K2 Pro', 300, 300, 300],
  ['k2-plus', 'Creality', 'K2 Plus', 350, 350, 350],
  ['centauri', 'Elegoo', 'Centauri Carbon / 2', 256, 256, 256],
  ['core-one', 'Prusa', 'CORE One / One+', 250, 220, 270],
  ['core-one-l', 'Prusa', 'CORE One L', 300, 300, 330],
  ['mk4s', 'Prusa', 'MK4S', 250, 210, 220],
  ['voron-350', 'Voron', '350', 350, 350, 350],
].map(([id, brand, name, x, y, z]) => ({ id, brand, name, x, y, z }))

const defaultPrinter = BED_PRESETS.find(b => b.id === 'p2s')

export const VASE_PROFILES = [
  { nozzle: 0.4, width: 0.45, layer: 0.2, layers: 6 },
  { nozzle: 0.6, width: 0.65, layer: 0.3, layers: 4 },
  { nozzle: 0.8, width: 0.85, layer: 0.4, layers: 3 },
]

export const DEFAULTS = {
  split: null, // Automatic for oversized Pro custom layouts unless explicitly disabled.
  lightweight: false,
  diamondHoles: false,
  nozzle: 0.4,
  drawerW: 508,
  drawerD: 431.8,
  drawerH: 76.2,
  clearance: 0,
  margin: 0,
  gap: 1.5,
  cols: 3,
  rows: 2,
  wall: 1.6,
  floor: 1.2,
  cornerRadius: 10,
  divX: 0,
  divY: 0,
  binColor: '#ffffff',
  scoop: false,
  rowHeights: null, // Pro: array of per-row bin heights (front row first)
  printer: defaultPrinter.id,
  bedX: defaultPrinter.x,
  bedY: defaultPrinter.y,
  bedZ: defaultPrinter.z,
  laserStock: 3,
  laserSheetX: 600,
  laserSheetY: 400,
  laserStyle: 'boxes',
}

export const PRESETS = [
  {
    id: 'desk',
    name: 'Desk drawer',
    hint: 'Stationery & cables',
    values: {
      drawerW: 508, drawerD: 431.8, drawerH: 76.2, cols: 4, rows: 3, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 10, divX: 0, divY: 0, scoop: true, rowHeights: null,
      table: {
        x: [1, 1, 1, 1],
        y: [1.5, 1, 1],
        boxes: [
          [0, 0, 2, 1, 0, 0],
          [2, 0, 1, 1, 0, 1],
          [0, 1, 1, 2, 0, 0],
          [1, 2, 2, 1, 0, 0],
          [3, 1, 1, 2, 0, 0],
        ],
      },
    },
  },
  {
    id: 'kitchen',
    name: 'Kitchen drawer',
    hint: 'Cutlery & utensils',
    values: { drawerW: 762, drawerD: 482.6, drawerH: 101.6, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: null },
  },
  {
    id: 'vanity',
    name: 'Bathroom vanity',
    hint: 'Toiletries',
    values: {
      drawerW: 609.6, drawerD: 330.2, drawerH: 101.6, cols: 5, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 0, divY: 0, scoop: true, rowHeights: null,
      table: {
        x: [1, 1, 1, 1, 1],
        y: [1, 1],
        boxes: [
          [3, 0, 2, 1, 0, 0],
          [0, 1, 2, 1, 0, 0],
          [2, 1, 2, 1, 0, 0],
        ],
      },
    },
  },
  {
    id: 'garage',
    name: 'Garage bench',
    hint: 'Screws & small parts',
    values: {
      drawerW: 685.8, drawerD: 457.2, drawerH: 101.6, cols: 6, rows: 4, gap: 2, wall: 2, floor: 1.6, cornerRadius: 5, divX: 0, divY: 0, scoop: false, rowHeights: null,
      table: {
        x: [1, 1, 1, 1, 1, 1],
        y: [1, 1, 1, 1],
        boxes: [
          [0, 0, 2, 2, 0, 0],
          [0, 2, 2, 1, 0, 0],
          [0, 3, 2, 1, 0, 0],
          [2, 0, 1, 2, 0, 0],
          [3, 0, 1, 2, 0, 0],
          [4, 0, 2, 1, 1, 0],
          [4, 1, 1, 1, 1, 1],
          [5, 1, 1, 1, 1, 1],
          [4, 2, 2, 2, 1, 1],
        ],
      },
    },
  },
  {
    id: 'stepped',
    name: 'Stepped rows',
    hint: 'Pro: low front row',
    pro: true,
    values: {
      drawerW: 609.6, drawerD: 431.8, drawerH: 101.6, cols: 5, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 10, divX: 0, divY: 0, scoop: true, rowHeights: [50.8, 101.6],
      table: {
        x: [1, 1, 1, 1, 1],
        y: [1, 1],
        boxes: [
          [0, 0, 2, 1, 0, 0],
          [3, 0, 2, 1, 0, 0],
          [1, 1, 2, 1, 0, 0],
        ],
      },
    },
  },
]

const num = (v, fallback) => {
  const n = typeof v === 'number' ? v : parseFloat(v)
  return Number.isFinite(n) ? n : fallback
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const round1 = (v) => Math.round(v * 10) / 10

/**
 * Validate + clamp raw parameters (which may come from text inputs or a URL).
 * Returns { params, notes }.
 */
export function normalizeParams(raw = {}) {
  const notes = []
  const p = { ...DEFAULTS }
  for (const key of ['drawerW', 'drawerD', 'drawerH', 'clearance', 'margin', 'gap', 'wall', 'floor', 'cornerRadius']) {
    const lim = LIMITS[key]
    const v = clamp(num(raw[key], DEFAULTS[key]), lim[0], lim[1])
    p[key] = v
  }
  p.mode = raw.mode === 'laser' ? 'laser' : 'print'
  const printing = p.mode === 'print'
  if (typeof raw.binColor === 'string' && /^#[0-9a-f]{6}$/i.test(raw.binColor)) {
    p.binColor = raw.binColor.toLowerCase()
  }
  p.laserStock = round1(clamp(num(raw.laserStock, DEFAULTS.laserStock), ...LIMITS.laserStock))
  p.laserStyle = raw.laserStyle === 'dividers' ? 'dividers' : 'boxes'
  if (!printing) {
    p.wall = p.laserStock
    p.floor = p.laserStyle === 'dividers' ? 0 : p.laserStock
    p.cornerRadius = 0
    raw = { ...raw, divX: 0, divY: 0 }
  }
  p.wall = round1(p.wall)
  p.floor = round1(p.floor)
  p.printer = raw.printer ?? DEFAULTS.printer
  const profile = VASE_PROFILES.find(v => v.nozzle === raw.nozzle) || VASE_PROFILES[0]
  p.nozzle = profile.nozzle
  p.lightweight = printing && raw.lightweight === true
  p.diamondHoles = !p.lightweight && (raw.diamondHoles === true || raw.diamondHoles === 'true' || raw.diamondHoles === 1)
  p.split = printing && !p.lightweight && raw.split === true
  if (p.lightweight) {
    p.wall = profile.width
    p.floor = round1(profile.layer * profile.layers)
    raw = { ...raw, divX: 0, divY: 0 }
  }
  p.clearance = round1(p.clearance)
  p.margin = round1(p.margin)
  p.gap = round1(p.gap)

  // How many bins can fit along each axis?
  const maxCols = Math.max(1, Math.min(LIMITS.cols[1], Math.floor((p.drawerW - 2 * p.margin + p.gap) / (LIMITS.minBin + p.gap))))
  const maxRows = Math.max(1, Math.min(LIMITS.rows[1], Math.floor((p.drawerD - 2 * p.margin + p.gap) / (LIMITS.minBin + p.gap))))
  let cols = Math.round(num(raw.cols, DEFAULTS.cols))
  let rows = Math.round(num(raw.rows, DEFAULTS.rows))
  cols = clamp(cols, 1, maxCols)
  rows = clamp(rows, 1, maxRows)

  const usableW = p.drawerW - 2 * p.margin
  const usableD = p.drawerD - 2 * p.margin
  // Only print mode constrains the grid to the printer footprint.
  for (const key of ['bedX', 'bedY', 'bedZ']) {
    p[key] = round1(clamp(num(raw[key], DEFAULTS[key]), LIMITS[key][0], LIMITS[key][1]))
  }
  // Laser-cut sheet stock is independent of the 3D-print bed: print-bed size must
  // never gate a laser plan.
  for (const key of ['laserSheetX', 'laserSheetY']) {
    p[key] = round1(clamp(Math.max(num(raw[key], DEFAULTS[key]), 150), LIMITS[key][0], LIMITS[key][1]))
  }
  const size = (span, count) => Math.floor(((span - (count - 1) * p.gap) / count) * 10 + 1e-9) / 10
  const minimum = (span, bed, max) => {
    let count = 1
    while (printing && !p.split && count < max && size(span, count) > bed) count++
    return count
  }
  p.minCols = minimum(usableW, p.bedX, maxCols)
  p.minRows = minimum(usableD, p.bedY, maxRows)
  const table = validTable(raw.table)
  if (table && (table.x.length > maxCols || table.y.length > maxRows ||
      !locksFit(table.x, table.lockX, usableW, p.gap) || !locksFit(table.y, table.lockY, usableD, p.gap))) {
    p.tablePaused = true
    notes.push('Custom grid paused. Increase drawer size or reduce gaps or margins to restore it.')
  } else if (table) {
    p.table = table
    cols = table.x.length
    rows = table.y.length
    p.minCols = p.minRows = 1
  }
  if (cols < p.minCols) notes.push(`Bin width exceeds your ${p.bedX} mm print bed. Columns increased to ${p.minCols}.`)
  if (rows < p.minRows) notes.push(`Bin depth exceeds your ${p.bedY} mm print bed. Rows increased to ${p.minRows}.`)
  p.cols = cols = Math.max(cols, p.minCols)
  p.rows = rows = Math.max(rows, p.minRows)
  if (p.table) raw = { ...raw, divX: 0, divY: 0 }
  const binW = size(usableW, cols)
  const binD = size(usableD, rows)

  // Wall / floor sanity relative to the bin
  const maxWall = Math.max(LIMITS.wall[0], Math.min(LIMITS.wall[1], Math.min(binW, binD) / 2 - 6))
  if (printing && p.wall > maxWall) p.wall = round1(maxWall)
  const binHDefault = Math.max(10, round1(p.drawerH - p.clearance))
  const minH = p.floor + 4
  let binH = binHDefault
  if (binH < minH) {
    binH = round1(minH)
    notes.push('Drawer height is very low; bins reduced to the minimum height.')
  }
  p.binH = binH
  // Divider counts limited so compartments stay printable
  const innerW = binW - 2 * p.wall
  const innerD = binD - 2 * p.wall
  const maxDivX = Math.max(0, Math.min(LIMITS.divX[1], Math.floor(innerW / LIMITS.minCompartment) - 1))
  const maxDivY = Math.max(0, Math.min(LIMITS.divY[1], Math.floor(innerD / LIMITS.minCompartment) - 1))
  let divX = Math.round(num(raw.divX, DEFAULTS.divX))
  let divY = Math.round(num(raw.divY, DEFAULTS.divY))
  if (divX > maxDivX) { divX = maxDivX; notes.push('Horizontal dividers reduced to leave room in each compartment.') }
  if (divY > maxDivY) { divY = maxDivY; notes.push('Vertical dividers reduced to leave room in each compartment.') }
  p.divX = clamp(divX, 0, maxDivX)
  p.divY = clamp(divY, 0, maxDivY)

  p.scoop = raw.scoop === true || raw.scoop === 'true' || raw.scoop === 1
  const limit = maxCornerRadius(binW, binD, p.wall, p.divX, p.divY, p.scoop)
  p.cornerRadius = Math.min(round1(p.cornerRadius), limit)
  if (printing && p.cornerRadius < round1(raw.cornerRadius ?? DEFAULTS.cornerRadius)) {
    notes.push('Corner radius reduced to keep the dividers inside the walls.')
  }

  // Finger scoop
  p.scoopRadius = round1(clamp(num(raw.scoopRadius, 0) || Math.min(innerW * 0.32, binH * 0.45, 16), 4, Math.max(4, Math.min(innerW * 0.45, binH - p.floor - 2))))

  // Per-row heights (Pro)
  if (Array.isArray(raw.rowHeights) && raw.rowHeights.length && rows > 1) {
    const arr = []
    for (let r = 0; r < rows; r++) {
      const v = clamp(Math.round(num(raw.rowHeights[r], binHDefault) * 10) / 10, minH, Math.max(minH, p.drawerH - p.clearance))
      arr.push(v)
    }
    // Only keep if it actually differs from the uniform height
    p.rowHeights = arr.some((v) => Math.abs(v - binH) > 0.05) ? arr : null
  } else {
    p.rowHeights = null
  }

  if (p.lightweight) {
    // Count complete layers so a slicer rounding up cannot consume the clearance.
    const align = h => round1(Math.floor(h / profile.layer + 1e-8) * profile.layer)
    const heights = p.rowHeights || [binH]
    if (heights.some(h => align(h) !== h)) notes.push('Lightweight heights rounded down to full layers.')
    p.binH = binH = align(binH)
    if (p.rowHeights) p.rowHeights = p.rowHeights.map(align)
  }
  const height = p.rowHeights ? Math.max(...p.rowHeights) : binH
  p.bedFit = printing ? {
    ok: binW <= p.bedX && binD <= p.bedY && height <= p.bedZ,
    binW, binD, binH: height, bedX: p.bedX, bedY: p.bedY, bedZ: p.bedZ,
  } : null
  if (printing && !p.table && height > p.bedZ) notes.push(`The tallest bin is ${height} mm but your print bed is only ${p.bedZ} mm high.`)

  p.maxCols = maxCols
  p.maxRows = maxRows
  p.maxDivX = maxDivX
  p.maxDivY = maxDivY
  return { params: p, notes }
}

/**
 * Compute the full layout: bin sizes, per-row heights, positions and variants.
 */
export function computeLayout(raw = {}) {
  const layout = gridLayout(raw)
  const p = layout.params
  const hasColors = !!raw.binColors
  const hasHoles = !p.lightweight && !!raw.binDiamondHoles
  for (const cell of layout.cells) {
    const pos = cell.col + ',' + cell.row
    const override = hasHoles ? raw.binDiamondHoles[pos] : undefined
    cell.diamondHoles = !p.lightweight && (typeof override === 'boolean' ? override : p.diamondHoles)
    if (hasColors) {
      const color = raw.binColors[pos]
      if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) cell.color = color.toLowerCase()
    }
  }
  if (!hasColors && !hasHoles) return layout
  const variants = new Map()
  for (const cell of layout.cells) {
    const shape = layout.variants?.get(cell.key) || {binW:cell.binW, binD:cell.binD, height:cell.height, params:p}
    let shapeKey = cell.key
    if (cell.diamondHoles !== p.diamondHoles) {
      p.customDiamondHoles = true
      shapeKey = String(shapeKey) + (cell.diamondHoles ? '-dh1' : '-dh0')
      cell.key = shapeKey
    }
    const binColor = p.mode === 'print' ? (cell.color || p.binColor) : p.binColor
    if (p.mode === 'print' && binColor !== p.binColor) {
      p.customColors = true
      cell.key += binColor
    }
    variants.set(cell.key, {...shape, shapeKey, params:{...shape.params, binColor, diamondHoles:cell.diamondHoles}})
  }
  if (p.customColors || p.customDiamondHoles) layout.variants = variants
  return layout
}

function gridLayout(raw) {
  const { params: p, notes } = normalizeParams(raw)
  if (p.table) return customLayout(p, notes, raw)
  const usableW = p.drawerW - 2 * p.margin
  const usableD = p.drawerD - 2 * p.margin
  const binW = Math.floor(((usableW - (p.cols - 1) * p.gap) / p.cols) * 10 + 1e-9) / 10
  const binD = Math.floor(((usableD - (p.rows - 1) * p.gap) / p.rows) * 10 + 1e-9) / 10
  const totalW = p.cols * binW + (p.cols - 1) * p.gap
  const totalD = p.rows * binD + (p.rows - 1) * p.gap
  const slackW = Math.max(0, usableW - totalW)
  const slackD = Math.max(0, usableD - totalD)
  const originX = -usableW / 2 + slackW / 2
  const originY = -usableD / 2 + slackD / 2
  const rowHeights = p.rowHeights ? p.rowHeights.slice() : Array(p.rows).fill(p.binH)

  // Unique height variants (used for geometry generation)
  const variantHeights = [...new Set(rowHeights)]

  const cells = []
  for (let r = 0; r < p.rows; r++) {
    for (let c = 0; c < p.cols; c++) {
      cells.push({
        key: rowHeights[r], binW, binD, nx: 1, ny: 1,
        divX: p.divX, divY: p.divY, row: r,
        col: c,
        x: originX + binW / 2 + c * (binW + p.gap),
        y: originY + binD / 2 + r * (binD + p.gap),
        height: rowHeights[r],
      })
    }
  }

  return {
    params: p,
    notes,
    binW,
    binD,
    binH: p.binH,
    rowHeights,
    variantHeights,
    totalW,
    totalD,
    slackW,
    slackD,
    widths: Array(p.cols).fill(binW), depths: Array(p.rows).fill(binD),
    count: p.cols * p.rows,
    cells,
    // Fraction of the usable drawer area covered by bins
    fill: (p.cols * p.rows * binW * binD) / (usableW * usableD),
  }
}

/* ----------------------------- geometry ----------------------------- */

// Leave space for a 2 mm divider fillet beside each exterior corner.
function maxCornerRadius(w, d, wall, nx, ny, scoop) {
  const limit = (span, n) => n ? (span - 2 * wall) / (n + 1) + wall / 2 - 2.2 : span / 2 - 0.2
  const front = scoop ? (nx ? limit(w, nx) - 4 : w / 2 - 2.2) : Infinity
  return Math.floor(Math.min(front, limit(w, nx), limit(d, ny)) * 10) / 10
}

// Counterclockwise, starting at the front right. Inset keeps the arc centers
// fixed so the sloped floor transition has matching vertices along both rims.
function outline(x0, y0, x1, y1, radii, z, inset = 0) {
  const points = []
  const edges = []
  for (let i = 0; i < 4; i++) {
    const r = radii[i]
    const cx = i < 2 ? x1 - r : x0 + r
    const cy = i === 1 || i === 2 ? y1 - r : y0 + r
    if (r === 0) {
      points.push([cx, cy, z])
    } else {
      const segments = Math.max(4, Math.ceil(r / 1.25))
      for (let k = 0; k <= segments; k++) {
        const a = (i - 1 + k / segments) * Math.PI / 2
        points.push([cx + (r - inset) * Math.cos(a), cy + (r - inset) * Math.sin(a), z])
      }
    }
    edges.push(points.length - 1)
  }
  points.edges = edges
  return points
}

function connect(faces, a, b, skip = null) {
  for (let i = 0; i < a.length; i++) {
    if (skip?.has(i)) continue
    const j = (i + 1) % a.length
    faces.push([a[i], a[j], b[j], b[i]])
  }
}

function wallPanel(faces, boundary, holes, to2d, inward = false) {
  const pts = boundary.slice()
  const holeIndices = []
  for (const hole of holes) {
    holeIndices.push(pts.length)
    pts.push(...hole)
  }
  const indices = earcut(pts.flatMap(to2d), holeIndices.length ? holeIndices : undefined, 2)
  for (let i = 0; i < indices.length; i += 3) {
    const tri = [pts[indices[i]], pts[indices[i + 1]], pts[indices[i + 2]]]
    faces.push(inward ? tri.reverse() : tri)
  }
}

export { diamondHolesForRect }

export function buildBinGeometry(opts) {
  const {
    width,
    depth,
    height,
    wall,
    floor,
    cornerRadius,
    divX = 0,
    divY = 0,
    scoop = false,
    scoopRadius = 14,
    lightweight = false,
    diamondHoles = false,
  } = opts

  const w = width
  const d = depth
  const h = height
  const innerW = w - 2 * wall
  const innerD = d - 2 * wall
  const radius = Math.min(cornerRadius, maxCornerRadius(w, d, wall, divX, divY, scoop))
  const outer = outline(-w / 2, -d / 2, w / 2, d / 2, Array(4).fill(radius), 0)
  const rim = outer.map(([x, y]) => [x, y, h])
  const faces = [outer.slice().reverse()]
  const frontEdge = [rim.at(-1)]

  const walls = [
    { to2d: ([, y, z]) => [y, z], outerPt: (u, z) => [w / 2, u, z], innerPt: (u, z) => [w / 2 - wall, u, z] },
    { to2d: ([x, , z]) => [-x, z], outerPt: (u, z) => [-u, d / 2, z], innerPt: (u, z) => [-u, d / 2 - wall, z] },
    { to2d: ([, y, z]) => [-y, z], outerPt: (u, z) => [-w / 2, -u, z], innerPt: (u, z) => [-w / 2 + wall, -u, z] },
    { to2d: ([x, , z]) => [x, z], outerPt: (u, z) => [u, -d / 2, z], innerPt: (u, z) => [u, -d / 2 + wall, z] },
  ]
  const outerWallHoles = [[], [], [], []]
  const useDiamonds = diamondHoles && !lightweight
  const strut = Math.max(3.6, wall * 1.8)
  const sideMargin = Math.max(4, wall * 1.5)
  const bottomMargin = Math.max(4, wall * 1.5)
  const topMargin = Math.max(4.5, wall * 2)

  // Adjacent pockets share a straight wall of exactly the selected thickness.
  // Only the four corners against the outside shell need the larger radius.
  const inner = Math.max(lightweight ? 0 : 2, radius - wall)
  const bevel = lightweight ? 0 : Math.min(0.8, floor, wall / 2)
  const pockets = []
  const pitchX = innerW / (divX + 1), pitchY = innerD / (divY + 1)
  for (let i = 0; i <= divX; i++) {
    for (let j = 0; j <= divY; j++) {
      const left = i === 0, right = i === divX, front = j === 0, back = j === divY
      const bounds = [
        -innerW / 2 + i * pitchX + (left ? 0 : wall / 2),
        -innerD / 2 + j * pitchY + (front ? 0 : wall / 2),
        -innerW / 2 + (i + 1) * pitchX - (right ? 0 : wall / 2),
        -innerD / 2 + (j + 1) * pitchY - (back ? 0 : wall / 2),
      ]
      const radii = [right && front, right && back, left && back, left && front].map(c => c ? inner : 2)
      const bottom = outline(...bounds, radii, floor, bevel)
      const shoulder = outline(...bounds, radii, floor + bevel)
      const opening = shoulder.map(([x, y]) => [x, y, h])
      faces.push(bottom)
      if (bevel) connect(faces, shoulder, bottom)

      let scoopExclusion = null
      let arc = null
      let lip = null
      if (front && scoop) {
        const x0 = opening.at(-1)[0], x1 = opening[0][0]
        const center = (x0 + x1) / 2
        const sr = Math.min(scoopRadius, (x1 - x0) / 2 - 0.25, h - floor - bevel - 0.5)
        scoopExclusion = { u: center, z: h, r: sr + Math.max(4, wall * 1.5) }
        arc = Array.from({ length: 19 }, (_, k) => {
          const theta = k * Math.PI / 18
          return [center - sr * Math.cos(theta), -d / 2, h - sr * Math.sin(theta)]
        })
        lip = arc.map(([x, y, z]) => [x, y + wall, z])
      }

      const pocketSkip = new Set()
      if (front && scoop) pocketSkip.add(shoulder.edges[3])
      const touching = [right, back, left, front]
      let frontInnerHoles = []
      if (useDiamonds) {
        const zMin = floor + bevel + bottomMargin
        const zMax = h - topMargin
        for (let side = 0; side < 4; side++) {
          if (!touching[side]) continue
          const e = shoulder.edges[side]
          const next = (e + 1) % shoulder.length
          const u0 = walls[side].to2d(shoulder[e])[0]
          const u1 = walls[side].to2d(shoulder[next])[0]
          const holes2d = diamondHolesForRect(u0 + sideMargin, u1 - sideMargin, zMin, zMax, {
            strut,
            scoop: side === 3 ? scoopExclusion : null,
          })
          if (!holes2d.length) continue
          const innerLoops = []
          for (const h2d of holes2d) {
            const outLoop = h2d.map(([u, z]) => walls[side].outerPt(u, z))
            const innLoop = h2d.map(([u, z]) => walls[side].innerPt(u, z))
            outerWallHoles[side].push(outLoop)
            innerLoops.push(innLoop)
            for (let k = 0; k < 4; k++) {
              const n = (k + 1) % 4
              faces.push([outLoop[k], outLoop[n], innLoop[n], innLoop[k]])
            }
          }
          if (side === 3 && front && scoop) {
            frontInnerHoles = innerLoops
          } else {
            pocketSkip.add(e)
            wallPanel(faces, [shoulder[e], shoulder[next], opening[next], opening[e]], innerLoops, walls[side].to2d, true)
          }
        }
      }

      connect(faces, opening, shoulder, pocketSkip)
      if (!front || !scoop) {
        pockets.push(opening)
        continue
      }

      connect(faces, arc, lip, new Set([arc.length - 1]))
      frontEdge.push(...arc)
      wallPanel(faces, [shoulder.at(-1), shoulder[0], opening[0], ...lip.slice().reverse(), opening.at(-1)], frontInnerHoles, walls[3].to2d, true)
      rim.push(arc[0], lip[0], ...opening.reverse(), lip.at(-1), arc.at(-1))
    }
  }

  const outerSkip = new Set()
  if (scoop) outerSkip.add(outer.edges[3])
  for (let side = 0; side < 4; side++) {
    if (side === 3 && scoop) continue
    if (!outerWallHoles[side].length) continue
    const e = outer.edges[side]
    const next = (e + 1) % outer.length
    outerSkip.add(e)
    wallPanel(faces, [outer[e], outer[next], rim[next], rim[e]], outerWallHoles[side], walls[side].to2d, false)
  }
  connect(faces, outer, rim, outerSkip)

  if (scoop) {
    frontEdge.push(rim[0])
    wallPanel(faces, [outer.at(-1), outer[0], ...frontEdge.reverse()], outerWallHoles[3], walls[3].to2d, false)
  }
  const holes = []
  for (const pocket of pockets) {
    holes.push(rim.length)
    rim.push(...pocket)
  }
  const indices = earcut(rim.flat(), holes, 3)
  for (let i = 0; i < indices.length; i += 3) {
    faces.push([rim[indices[i]], rim[indices[i + 1]], rim[indices[i + 2]]])
  }
  return jscad.geometries.geom3.fromPoints(faces)
}

// Spiral slicing needs one closed solid. The hollow preview represents the
// printed result and must never be used as the slicer's input.
export function vaseSolid({ binW, binD, params }, height) {
  const base = outline(-binW / 2, -binD / 2, binW / 2, binD / 2, Array(4).fill(params.cornerRadius), 0)
  const top = base.map(([x, y]) => [x, y, height])
  const faces = [base.slice().reverse(), top]
  connect(faces, base, top)
  return jscad.geometries.geom3.fromPoints(faces)
}

// The preview is also the printable shell when a scoop interrupts the wall.
export function binForHeight({ binW, binD, params }, height) {
  return buildBinGeometry({ ...params, width: binW, depth: binD, height })
}

// Sparse overrides use [column, row, column span, row span, X dividers, Y dividers, optional height in 0.1 mm].
function validTable(t) {
  const axis = a => Array.isArray(a) && a.length && a.length <= 12 &&
    a.every(n => Number.isFinite(n) && n >= 1 && n <= 1200)
  if (!axis(t?.x) || !axis(t.y) || !Array.isArray(t.boxes) || t.boxes.length > 144) return null
  for (const [weights, locks] of [[t.x,t.lockX],[t.y,t.lockY]]) {
    if (locks !== undefined && (!Array.isArray(locks) || locks.length > weights.length ||
        locks.some(n => n !== 0 && (!Number.isInteger(n) || n < LIMITS.minBin*10 || n > 12000)))) return null
  }
  const used = new Set()
  for (const b of t.boxes) {
    if (!Array.isArray(b) || ![6,7].includes(b.length) || !b.every(Number.isInteger) ||
        (b.length===7 && (b[6]<1 || b[6]>4000))) return null
    const [c,r,w,d,x,y] = b
    if (c < 0 || r < 0 || w < 1 || d < 1 || c+w > t.x.length || r+d > t.y.length ||
        x < 0 || x > 8 || y < 0 || y > 8) return null
    for (let i=c; i<c+w; i++) for (let j=r; j<r+d; j++) {
      if (used.has(i*12+j)) return null
      used.add(i*12+j)
    }
  }
  return t
}

const sum = a => a.reduce((s,n) => s+n, 0)
function locksFit(weights, locks, span, gap) {
  const minimum = sum(weights.map((_, i) => locks?.[i] || LIMITS.minBin*10))
  return minimum <= (span - gap*(weights.length-1))*10 + 1e-8
}

function tracks(weights, span, gap, locks = []) {
  // Scale proportionally, pinning undersized tracks before redistributing space.
  let space = span - gap * (weights.length - 1)
  const sizes = weights.slice()
  const remaining = new Set(weights.keys())
  for (const [i, value] of locks.entries()) {
    if (!value) continue
    sizes[i] = value/10
    space -= sizes[i]
    remaining.delete(i)
  }
  while (remaining.size) {
    const scale = space / sum([...remaining].map(i => weights[i]))
    const small = [...remaining].filter(i => weights[i]*scale < LIMITS.minBin)
    if (!small.length) {
      for (const i of remaining) sizes[i] = Math.floor(weights[i]*scale*10 + 1e-8)/10
      break
    }
    for (const i of small) {
      sizes[i] = LIMITS.minBin
      space -= LIMITS.minBin
      remaining.delete(i)
    }
  }
  return sizes
}

function customLayout(p, notes, raw) {
  const {table, gap, wall} = p
  const usableW = p.drawerW - 2*p.margin, usableD = p.drawerD - 2*p.margin
  const widths = tracks(table.x, usableW, gap, table.lockX), depths = tracks(table.y, usableD, gap, table.lockY)
  const span = (a,i,n) => round1(sum(a.slice(i,i+n)) + gap*(n-1))
  const totalW = span(widths,0,p.cols), totalD = span(depths,0,p.rows)
  const rowHeights = p.rowHeights || Array(p.rows).fill(p.binH)
  const cells = [], variants = new Map()
  const maxDiv = size => clamp(Math.floor((size-2*wall)/LIMITS.minCompartment)-1,0,8)
  const layer = p.lightweight ? Math.round(VASE_PROFILES.find(v=>v.nozzle===p.nozzle).layer*10) : 1
  let reduced = false, adjusted = false
  for (let row=0; row<p.rows; row++) for (let col=0; col<p.cols; col++) {
    const box = table.boxes.find(([c,r,w,d]) => col>=c && col<c+w && row>=r && row<r+d)
    if (box && (box[0] !== col || box[1] !== row)) continue
    const [,,nx,ny,dx,dy] = box || [col,row,1,1,0,0]
    const binW = span(widths,col,nx), binD = span(depths,row,ny)
    const maxX = maxDiv(binW), maxY = maxDiv(binD)
    const noDiv = p.lightweight || p.mode === 'laser'
    const divX = noDiv ? 0 : Math.min(dx,maxX)
    const divY = noDiv ? 0 : Math.min(dy,maxY)
    if (!noDiv && (dx !== divX || dy !== divY)) reduced = true
    const customHeight = box?.[6] != null
    let height = rowHeights[row]
    if (customHeight) {
      const min = Math.ceil((p.floor+4)*10/layer)
      const max = Math.floor((p.drawerH-p.clearance)*10/layer+1e-8)
      height = clamp(Math.floor(box[6]/layer),min,Math.max(min,max))*layer/10
      if (height*10 !== box[6]) adjusted = true
      if (height!==rowHeights[row]) p.customHeights = true
    }
    const key = [binW,binD,height,divX,divY].join('-')
    const cornerRadius = Math.min(round1(clamp(num(raw.cornerRadius,DEFAULTS.cornerRadius),...LIMITS.cornerRadius)),
      maxCornerRadius(binW,binD,wall,divX,divY,p.scoop))
    const params = {...p, divX, divY, cornerRadius: p.mode === 'laser' ? 0 : cornerRadius}
    variants.set(key, {binW,binD,height,params})
    cells.push({row,col,nx,ny,binW,binD,divX,divY,maxX,maxY,height,customHeight,key,
      x: -totalW/2 + sum(widths.slice(0,col)) + gap*col + binW/2,
      y: -totalD/2 + sum(depths.slice(0,row)) + gap*row + binD/2})
  }
  if (adjusted) notes.push('Custom heights adjusted for floor thickness, top clearance or whole layers.')
  if (reduced) notes.push('Subdivisions reduced to fit smaller bins.')
  const max = k => Math.max(...cells.map(c => c[k]))
  const binW = max('binW'), binD = max('binD'), binH = max('height')
  if (p.bedFit) Object.assign(p.bedFit,{binW,binD,binH,ok:binW<=p.bedX && binD<=p.bedY && binH<=p.bedZ})
  return {params:p, notes, widths, depths, totalW, totalD, binW, binD, binH,
    slackW:usableW-totalW, slackD:usableD-totalD, rowHeights, cells, count:cells.length,
    variants, variantHeights:[...new Set(cells.map(c => c.height))],
    fill:sum(cells.map(c => c.binW*c.binD))/(usableW*usableD)}
}

/** Build once per distinct shape. Uniform grids retain their numeric height keys. */
export function buildLayoutGeometries(layout) {
  if (layout.variants) {
    const shapes = new Map()
    const result = new Map()
    for (const [key,v] of layout.variants) {
      const shape = v.shapeKey ?? key
      if (!shapes.has(shape)) shapes.set(shape,binForHeight(v,v.height))
      result.set(key,shapes.get(shape))
    }
    return result
  }
  return new Map(layout.variantHeights.map(h => [h, binForHeight(layout, h)]))
}

/* ----------------------------- mesh export ----------------------------- */

/*
 * JSCAD's boolean engine can leave T-junctions on coplanar faces (a vertex of
 * one polygon sitting in the middle of another polygon's edge). Slicers
 * tolerate them, but they make an STL technically non-watertight and can
 * confuse repair tools. After triangulating we weld vertices and split any
 * boundary edge that has other boundary vertices lying on it, which turns the
 * output into a clean, closed, 2-manifold mesh.
 */

function weldTriangles(rawTris, eps = 1e-3) {
  const grid = new Map()
  const verts = []
  const cellKey = (x, y, z) => x + ',' + y + ',' + z
  function addVertex(p) {
    const cx = Math.floor(p[0] / eps)
    const cy = Math.floor(p[1] / eps)
    const cz = Math.floor(p[2] / eps)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const bucket = grid.get(cellKey(cx + dx, cy + dy, cz + dz))
          if (!bucket) continue
          for (const vi of bucket) {
            const q = verts[vi]
            const ex = q[0] - p[0]
            const ey = q[1] - p[1]
            const ez = q[2] - p[2]
            if (ex * ex + ey * ey + ez * ez <= eps * eps) return vi
          }
        }
      }
    }
    const vi = verts.length
    verts.push([p[0], p[1], p[2]])
    const k = cellKey(cx, cy, cz)
    const bucket = grid.get(k)
    if (bucket) bucket.push(vi)
    else grid.set(k, [vi])
    return vi
  }
  const tris = []
  for (const [a, b, c] of rawTris) {
    const ia = addVertex(a)
    const ib = addVertex(b)
    const ic = addVertex(c)
    if (ia === ib || ib === ic || ia === ic) continue
    tris.push([ia, ib, ic])
  }
  return { verts, tris }
}

function pointSegment(p, a, b) {
  const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2]
  const apx = p[0] - a[0], apy = p[1] - a[1], apz = p[2] - a[2]
  const len2 = abx * abx + aby * aby + abz * abz
  const t = len2 > 0 ? (apx * abx + apy * aby + apz * abz) / len2 : 0
  const tc = Math.max(0, Math.min(1, t))
  const dx = apx - abx * tc, dy = apy - aby * tc, dz = apz - abz * tc
  return { t, d2: dx * dx + dy * dy + dz * dz }
}

const EDGE_BASE = 1000000
const edgeKey = (a, b) => (a < b ? a * EDGE_BASE + b : b * EDGE_BASE + a)

function repairTJunctions(verts, tris, { maxPasses = 8, tol = 5e-3 } = {}) {
  let current = tris
  for (let pass = 0; pass < maxPasses; pass++) {
    const edgeCount = new Map()
    for (const tri of current) {
      for (let k = 0; k < 3; k++) {
        const key = edgeKey(tri[k], tri[(k + 1) % 3])
        edgeCount.set(key, (edgeCount.get(key) || 0) + 1)
      }
    }
    const boundary = []
    for (const [key, count] of edgeCount) if (count === 1) boundary.push(key)
    if (!boundary.length) return { verts, tris: current, boundary: 0 }

    const candidateSet = new Set()
    const edges = boundary.map((key) => {
      const a = Math.floor(key / EDGE_BASE)
      const b = key % EDGE_BASE
      candidateSet.add(a)
      candidateSet.add(b)
      return [a, b]
    })
    const candidates = [...candidateSet]
    const splits = new Map()
    for (const [a, b] of edges) {
      const A = verts[a], B = verts[b]
      const pts = []
      for (const p of candidates) {
        if (p === a || p === b) continue
        const { t, d2 } = pointSegment(verts[p], A, B)
        if (d2 <= tol * tol && t > 1e-4 && t < 1 - 1e-4) pts.push([t, p])
      }
      if (pts.length) {
        pts.sort((x, y) => x[0] - y[0])
        splits.set(edgeKey(a, b), pts.map((x) => x[1]))
      }
    }
    if (!splits.size) return { verts, tris: current, boundary: boundary.length }

    const next = []
    for (const tri of current) {
      let pieces = [tri]
      for (let k = 0; k < 3; k++) {
        const x = tri[k], y = tri[(k + 1) % 3]
        const mids = splits.get(edgeKey(x, y))
        if (!mids) continue
        const forward = x < y ? [x, ...mids, y] : [x, ...[...mids].reverse(), y]
        const out = []
        for (const piece of pieces) {
          let chain = null
          let opp = -1
          for (let e = 0; e < 3; e++) {
            const u = piece[e], v = piece[(e + 1) % 3]
            if (u === x && v === y) { chain = forward; opp = piece[(e + 2) % 3]; break }
            if (u === y && v === x) { chain = [...forward].reverse(); opp = piece[(e + 2) % 3]; break }
          }
          if (!chain) { out.push(piece); continue }
          for (let j = 0; j < chain.length - 1; j++) out.push([chain[j], chain[j + 1], opp])
        }
        pieces = out
      }
      next.push(...pieces)
    }
    current = next
  }
  // Final boundary count (best effort)
  const finalCount = new Map()
  for (const tri of current) for (let k = 0; k < 3; k++) {
    const key = edgeKey(tri[k], tri[(k + 1) % 3])
    finalCount.set(key, (finalCount.get(key) || 0) + 1)
  }
  let boundary = 0
  for (const c of finalCount.values()) if (c === 1) boundary++
  return { verts, tris: current, boundary }
}

/** Turn a geom3 into a clean, watertight indexed triangle mesh. */
export function buildMesh(geom) {
  const polys = jscad.geometries.geom3.toPolygons(geom)
  const raw = []
  for (const poly of polys) {
    const vs = poly.vertices
    for (let i = 1; i < vs.length - 1; i++) raw.push([vs[0], vs[i], vs[i + 1]])
  }
  const { verts, tris } = weldTriangles(raw)
  const repaired = repairTJunctions(verts, tris)
  return { verts: repaired.verts, tris: repaired.tris, boundary: repaired.boundary }
}

function meshToStl(verts, tris, color) {
  const buf = new ArrayBuffer(84 + 50 * tris.length)
  const dv = new DataView(buf)
  const header = 'PrintFit binary STL - millimeters'
  for (let i = 0; i < header.length && i < 80; i++) dv.setUint8(i, header.charCodeAt(i))
  if (color) {
    const rgb = parseInt(color.slice(1), 16)
    const offset = header.length + 1
    new Uint8Array(buf, offset, 6).set(new TextEncoder().encode('COLOR='))
    dv.setUint32(offset + 6, (rgb << 8) | 255)
  }
  dv.setUint32(80, tris.length, true)
  let o = 84
  for (const [ia, ib, ic] of tris) {
    const a = verts[ia], b = verts[ib], c = verts[ic]
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    const nl = Math.hypot(nx, ny, nz) || 1
    nx /= nl; ny /= nl; nz /= nl
    dv.setFloat32(o, nx, true); dv.setFloat32(o + 4, ny, true); dv.setFloat32(o + 8, nz, true)
    dv.setFloat32(o + 12, a[0], true); dv.setFloat32(o + 16, a[1], true); dv.setFloat32(o + 20, a[2], true)
    dv.setFloat32(o + 24, b[0], true); dv.setFloat32(o + 28, b[1], true); dv.setFloat32(o + 32, b[2], true)
    dv.setFloat32(o + 36, c[0], true); dv.setFloat32(o + 40, c[1], true); dv.setFloat32(o + 44, c[2], true)
    if (color) dv.setUint16(o + 48, 0x8000, true)
    o += 50
  }
  return buf
}

/** Serialize a geom3 to a clean binary STL ArrayBuffer. */
export function geometryToStl(geom, color) {
  const mesh = buildMesh(geom)
  return meshToStl(mesh.verts, mesh.tris, color)
}

/** Stats for a geom3: volume (mm³), triangle count, filament estimates. */
export function geometryStats(geom) {
  const volume = measurements.measureVolume(geom) // mm³
  const cm3 = volume / 1000
  const gramsPla = cm3 * 1.24
  const gramsPetg = cm3 * 1.27
  const filamentMeters = volume / (Math.PI * 0.875 * 0.875) / 1000
  return { volume, cm3, gramsPla, gramsPetg, filamentMeters }
}

/** Human-friendly file stem for a bin variant. */
export function binFileStem(layout, height, row, col) {
  const h = round1(height)
  const base = `printfit-bin-${layout.binW.toFixed(1)}x${layout.binD.toFixed(1)}x${h.toFixed(1)}mm`
  if (row == null) return base
  return `${base}-r${row + 1}c${col + 1}`
}

/* --------------------------- laser cut files --------------------------- */

export { generateLaserCutSvg, laserFileStem, laserVariantParts } from './laser.js'
