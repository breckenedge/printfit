/*
 * PrintFit / DrawerFit — geometry engine
 *
 * Pure JSCAD. Runs identically in Node (tests, sample generation) and in the
 * browser bundle. All dimensions are millimetres.
 */
import jscad from '@jscad/modeling'

const { primitives, booleans, transforms, extrusions, measurements } = jscad
const geoms2 = jscad.geometries.geom2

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
  minBin: 25,
  minCompartment: 14,
}

// Common hobby printer bed presets (mm). Custom values are stored as bedX/Y/Z.
export const BED_PRESETS = [
  { id: '220', name: '220 × 220 × 250 (Ender 3 · A1)', x: 220, y: 220, z: 250 },
  { id: '256', name: '256 × 256 × 256 (P1 · X1)', x: 256, y: 256, z: 256 },
  { id: '300', name: '300 × 300 × 300 (large)', x: 300, y: 300, z: 300 },
  { id: '350', name: '350 × 350 × 350 (Voron 350)', x: 350, y: 350, z: 350 },
]

export const DEFAULTS = {
  drawerW: 520,
  drawerD: 420,
  drawerH: 80,
  clearance: 2,
  margin: 0,
  gap: 1.5,
  cols: 3,
  rows: 2,
  wall: 1.6,
  floor: 1.2,
  cornerRadius: 6,
  divX: 0,
  divY: 0,
  scoop: false,
  rowHeights: null, // Pro: array of per-row bin heights (front row first)
  bedX: 220,
  bedY: 220,
  bedZ: 250,
}

export const PRESETS = [
  {
    id: 'desk',
    name: 'Desk drawer',
    hint: 'Stationery & cables',
    values: { drawerW: 520, drawerD: 420, drawerH: 75, cols: 3, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 6, divX: 0, divY: 1, scoop: true, rowHeights: null },
  },
  {
    id: 'kitchen',
    name: 'Kitchen drawer',
    hint: 'Cutlery & utensils',
    values: { drawerW: 760, drawerD: 480, drawerH: 90, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: null },
  },
  {
    id: 'vanity',
    name: 'Bathroom vanity',
    hint: 'Toiletries',
    values: { drawerW: 600, drawerD: 340, drawerH: 95, cols: 4, rows: 1, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 0, divY: 0, scoop: true, rowHeights: null },
  },
  {
    id: 'garage',
    name: 'Garage bench',
    hint: 'Screws & small parts',
    values: { drawerW: 680, drawerD: 460, drawerH: 110, cols: 4, rows: 3, gap: 2, wall: 2, floor: 1.6, cornerRadius: 5, divX: 1, divY: 1, scoop: false, rowHeights: null },
  },
  {
    id: 'stepped',
    name: 'Stepped rows',
    hint: 'Pro: low front row',
    pro: true,
    values: { drawerW: 600, drawerD: 440, drawerH: 95, cols: 3, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 6, divX: 0, divY: 0, scoop: true, rowHeights: [50, 93] },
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
  p.wall = round1(p.wall)
  p.floor = round1(p.floor)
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
  p.cols = cols
  p.rows = rows

  const usableW = p.drawerW - 2 * p.margin
  const usableD = p.drawerD - 2 * p.margin
  let binW = Math.floor(((usableW - (cols - 1) * p.gap) / cols) * 10 + 1e-9) / 10
  let binD = Math.floor(((usableD - (rows - 1) * p.gap) / rows) * 10 + 1e-9) / 10

  // Bed size (X/Y footprint, Z height). If the chosen grid makes any bin larger than
  // the printer bed, auto-raise the grid so every bin fits, and tell the user.
  // Bins in a uniform grid are all the same size, so fitting the bed means
  // binW <= bedX && binD <= bedY.
  for (const key of ['bedX', 'bedY', 'bedZ']) {
    p[key] = round1(clamp(num(raw[key], DEFAULTS[key]), LIMITS[key][0], LIMITS[key][1]))
  }
  const needsMoreCols = () => Math.floor(((usableW - (cols - 1) * p.gap) / cols) * 10 + 1e-9) / 10 > p.bedX
  const needsMoreRows = () => Math.floor(((usableD - (rows - 1) * p.gap) / rows) * 10 + 1e-9) / 10 > p.bedY
  if (needsMoreCols()) {
    const minCols = Math.min(maxCols, Math.max(1, Math.ceil((usableW + p.gap) / (p.bedX + p.gap))))
    if (minCols > cols) { cols = minCols; notes.push(`Bin width exceeds your ${p.bedX} mm print bed; columns increased to ${cols}.`) }
  }
  if (needsMoreRows()) {
    const minRows = Math.min(maxRows, Math.max(1, Math.ceil((usableD + p.gap) / (p.bedY + p.gap))))
    if (minRows > rows) { rows = minRows; notes.push(`Bin depth exceeds your ${p.bedY} mm print bed; rows increased to ${rows}.`) }
  }
  cols = clamp(cols, 1, maxCols)
  rows = clamp(rows, 1, maxRows)
  p.cols = cols
  p.rows = rows
  binW = Math.floor(((usableW - (cols - 1) * p.gap) / cols) * 10 + 1e-9) / 10
  binD = Math.floor(((usableD - (rows - 1) * p.gap) / rows) * 10 + 1e-9) / 10

  // Wall / floor sanity relative to the bin
  const maxWall = Math.max(LIMITS.wall[0], Math.min(LIMITS.wall[1], Math.min(binW, binD) / 2 - 6))
  if (p.wall > maxWall) p.wall = round1(maxWall)
  const binHDefault = Math.max(10, round1(p.drawerH - p.clearance))
  const minH = p.floor + 4
  let binH = binHDefault
  if (binH < minH) {
    binH = round1(minH)
    notes.push('Drawer height is very low; bins reduced to the minimum printable height.')
  }
  p.binH = binH
  // Height warning: a bin taller than the Z bed can't be printed in one piece.
  p.bedFit = {
    ok: binW <= p.bedX && binD <= p.bedY && binH <= p.bedZ,
    binW,
    binD,
    binH,
    bedX: p.bedX,
    bedY: p.bedY,
    bedZ: p.bedZ,
  }
  if (binH > p.bedZ) {
    p.bedFit.ok = false
    notes.push(`Bins are ${binH} mm tall but your print bed is only ${p.bedZ} mm; reduce drawer height or use Pro row stepping.`)
  }

  // Divider counts limited so compartments stay printable
  const innerW = binW - 2 * p.wall
  const innerD = binD - 2 * p.wall
  const maxDivX = Math.max(0, Math.min(LIMITS.divX[1], Math.floor(innerW / LIMITS.minCompartment) - 1))
  const maxDivY = Math.max(0, Math.min(LIMITS.divY[1], Math.floor(innerD / LIMITS.minCompartment) - 1))
  let divX = Math.round(num(raw.divX, DEFAULTS.divX))
  let divY = Math.round(num(raw.divY, DEFAULTS.divY))
  if (divX > maxDivX) { divX = maxDivX; notes.push('Horizontal dividers reduced to keep every compartment printable.') }
  if (divY > maxDivY) { divY = maxDivY; notes.push('Vertical dividers reduced to keep every compartment printable.') }
  p.divX = clamp(divX, 0, maxDivX)
  p.divY = clamp(divY, 0, maxDivY)

  // Corner radius can't exceed half the smaller side
  const maxR = Math.max(0, Math.min(p.cornerRadius, Math.min(binW, binD) / 2 - 1, 30))
  p.cornerRadius = round1(Math.max(0, maxR))

  // Finger scoop
  p.scoop = raw.scoop === true || raw.scoop === 'true' || raw.scoop === 1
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
  const { params: p, notes } = normalizeParams(raw)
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
  const variantHeights = [...new Set(rowHeights.map((h) => round1(h)))]

  const cells = []
  for (let r = 0; r < p.rows; r++) {
    for (let c = 0; c < p.cols; c++) {
      cells.push({
        row: r,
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
    count: p.cols * p.rows,
    cells,
    // Fraction of the usable drawer area covered by bins
    fill: (p.cols * p.rows * binW * binD) / (usableW * usableD),
  }
}

/* ----------------------------- geometry ----------------------------- */

/**
 * Rounded rectangle as a single closed outline. Building it point-by-point
 * (rather than hulling circles) keeps every arc vertex shared between the cap
 * faces and the side faces, which is what makes the exported STL watertight.
 */
function roundedRect(w, d, r) {
  const maxR = Math.max(0.01, Math.min(w, d) / 2 - 0.01)
  r = Math.max(0.01, Math.min(r, maxR))
  const hx = w / 2 - r
  const hy = d / 2 - r
  const seg = Math.min(24, Math.max(2, Math.ceil(r / 1.25)))
  const pts = []
  const corners = [
    [hx, -hy, -90],
    [hx, hy, 0],
    [-hx, hy, 90],
    [-hx, -hy, 180],
  ]
  for (const [cx, cy, start] of corners) {
    for (let k = 0; k <= seg; k++) {
      const a = ((start + (90 * k) / seg) * Math.PI) / 180
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
    }
  }
  return geoms2.fromPoints(pts)
}

/**
 * Build one bin as a JSCAD geom3.
 * The front of the bin (where the finger scoop goes) is the -Y side.
 */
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
  } = opts

  const w = width
  const d = depth
  const h = height
  const innerW = w - 2 * wall
  const innerD = d - 2 * wall
  const rInner = Math.max(0.01, cornerRadius - wall)
  const eps = 0.01

  // Outer shell, full height
  const outer = extrusions.extrudeLinear({ height: h }, roundedRect(w, d, cornerRadius))

  // Cavity from the top of the floor upwards (extends above the top for a clean cut)
  const cavity2d = roundedRect(innerW, innerD, rInner)
  const cavity = transforms.translate(
    [0, 0, floor],
    extrusions.extrudeLinear({ height: h - floor + 2 }, cavity2d),
  )

  let bin = booleans.subtract(outer, cavity)

  // Internal dividers (fused to floor and walls)
  const pieces = [bin]
  const divH = h - floor
  if (divH > 1) {
    for (let i = 1; i <= divX; i++) {
      const x = -innerW / 2 + (innerW * i) / (divX + 1)
      pieces.push(
        primitives.cuboid({
          size: [wall, innerD + eps, divH],
          center: [x, 0, floor + divH / 2],
        }),
      )
    }
    for (let j = 1; j <= divY; j++) {
      const y = -innerD / 2 + (innerD * j) / (divY + 1)
      pieces.push(
        primitives.cuboid({
          size: [innerW + eps, wall, divH],
          center: [0, y, floor + divH / 2],
        }),
      )
    }
  }
  if (pieces.length > 1) bin = booleans.union(...pieces)

  // Finger scoop: a cylinder along Y that dips the top edge of the front wall
  if (scoop) {
    const sr = Math.max(2, Math.min(scoopRadius, innerW / 2 - 0.5, h - floor - 0.5))
    const cyl = transforms.translate(
      [0, -d / 2 + wall / 2, h],
      transforms.rotateX(Math.PI / 2, primitives.cylinder({ radius: sr, height: wall + 2, segments: 36, center: [0, 0, 0] })),
    )
    bin = booleans.subtract(bin, cyl)
  }

  return bin
}

/** Build geometry for every unique height variant in a layout. */
export function buildLayoutGeometries(layout) {
  const p = layout.params
  const variants = new Map()
  for (const h of layout.variantHeights) {
    const geom = buildBinGeometry({
      width: layout.binW,
      depth: layout.binD,
      height: h,
      wall: p.wall,
      floor: p.floor,
      cornerRadius: p.cornerRadius,
      divX: p.divX,
      divY: p.divY,
      scoop: p.scoop,
      scoopRadius: p.scoopRadius,
    })
    variants.set(h, geom)
  }
  return variants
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

function meshToStl(verts, tris) {
  const buf = new ArrayBuffer(84 + 50 * tris.length)
  const dv = new DataView(buf)
  const header = 'PrintFit DrawerFit binary STL - millimeters'
  for (let i = 0; i < header.length && i < 80; i++) dv.setUint8(i, header.charCodeAt(i))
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
    o += 50
  }
  return buf
}

/** Serialize a geom3 to a clean binary STL ArrayBuffer. */
export function geometryToStl(geom) {
  const mesh = buildMesh(geom)
  return meshToStl(mesh.verts, mesh.tris)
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

/**
 * Generate a laser-cut panel pack (single SVG cut file) for one bin in the
 * layout. A laser-cut DrawerFit tray is assembled from flat stock (acrylic,
 * plywood or MDF) instead of printed: a base plate, four walls and optional
 * divider slats. All dimensions are in millimetres; every panel is drawn to
 * actual size so the file can be opened directly in LightBurn or any laser
 * cutter / SVG-to-DXF pipeline.
 *
 * Assembly:
 *   - Base sits flat. Walls stand up and are joined to it (and each other)
 *     with glue or a soldering iron / acrylic solvent.
 *   - Divider slats stand on the base inside the walls. Crossing slats lock
 *     together with a half-lap notch (cut from the top edge to mid-height).
 *
 * `mat` is the sheet thickness in mm (defaults to the bin's wall thickness so
 * dividers naturally match the existing design; override for acrylic stock).
 */
export function generateLaserCutSvg(layout, { mat } = {}) {
  const L = layout
  const p = L.params
  const W = round1(L.binW)
  const D = round1(L.binD)
  const H = round1(L.binH)
  const TH = round1(mat || p.wall || 3)
  const PAD = 18 // spacing between panels on the sheet

  // Compartment dimensions inside the wall rectangle (walls width = TH when
  // we model the tray as lap/butt-jointed). Dividers span the interior between
  // opposite wall INNER faces (walls stand on edge), so subtract two wall
  // thicknesses or a ~1.6mm panel would never fit between the walls.
  const compW = round1(Math.max(1, W - 2 * TH)) // interior width of the tray
  const compD = round1(Math.max(1, D - 2 * TH)) // interior depth of the tray

  // Panel library
  const panels = []
  const label = (x, y, text) =>
    `<text x="${x}" y="${y}" class="txt">${text}</text>`

  function addRect(name, w, h, extra = '') {
    panels.push({ name, w: round1(w), h: round1(h), path: `<g class="p" data-name="${name}"><rect width="${round1(w)}" height="${round1(h)}" rx="2" class="cut"/>${extra}</g>` })
  }

  // Base plate
  addRect('base', W, D, label(W * 0.02, D - 4 * Math.max(TH, 4), `base ${W} x ${D}`))

  // Walls
  addRect('front-back', W, H, label(W * 0.02, H - 6, `wall ${W} x ${H}`))
  addRect('left-right', D, H, label(D * 0.02, H - 6, `wall ${D} x ${H}`))
  addRect('front-back-2', W, H, label(W * 0.02, H - 6, `wall ${W} x ${H}`))
  addRect('left-right-2', D, H, label(D * 0.02, H - 6, `wall ${D} x ${H}`))

  // Divider slats. Each slat is a strip of height H with a half-lap notch
  // (TH wide, H/2 deep) along the top edge at its centre, so perpendicular
  // slats lock into a cross when both stand on the base.
  // Notch drawing helper for a slat of width w.
  const slat = (name, w) => {
    const j = round1((w - TH) / 2) // notch centre from left and right
    const notchH = round1(H / 2)
    const jr = round1(j)
    const jr2 = round1(j + TH)
    const path =
      `<path class="cut" d="M0 0 H${w} V${notchH} H${jr2} V${H} H${jr} V${notchH} H0 Z"/>` +
      label(2, H - 6, `${name} ${w} x ${H}`)
    panels.push({ name, w, h: H, path: `<g class="p" data-name="${name}">${path}</g>` })
  }
  if (p.divX > 0) {
    for (let i = 0; i < p.divX; i++) slat(`divider-long-${i + 1}`, compD)
  }
  if (p.divY > 0) {
    for (let i = 0; i < p.divY; i++) slat(`divider-across-${i + 1}`, compW)
  }

  // Layer out on one sheet: panels stacked in a single column, left-aligned,
  // spaced by PAD, with a top-level estimate of sheet width.
  const sheetPad = 24
  let sheetWidth = 0
  let cursorY = sheetPad
  const placed = []
  for (const { name, w, h, path } of panels) {
    const cx = sheetPad
    const cy = cursorY
    placed.push({ name, w, h, cx, cy, path })
    sheetWidth = Math.max(sheetWidth, cx + w + sheetPad)
    cursorY += h + PAD
  }

  let out = []
  // Units in `mm` explicitly: without them an SVG metric is taken as px by most
  // cutters (LightBurn, Glowforge) and every panel cuts at ~3.8x too small.
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${round1(sheetWidth)}mm" height="${round1(cursorY + sheetPad)}mm" viewBox="0 0 ${round1(sheetWidth)} ${round1(cursorY + sheetPad)}" font-family="sans-serif" fill="none">`) 
  out.push(`<title>PrintFit laser-cut panel pack — ${W} x ${D} x ${H} mm, ~${TH}mm stock</title>`)
  out.push(`<style>.cut{stroke:#d00;stroke-width:0.3;fill:none}.txt{fill:#111;stroke:none;font-size:12;font-family:sans-serif}</style>`)
  out.push(`<!-- PrintFit laser-cut panel pack - W x D x H: ${W} x ${D} x ${H} mm, material ~${TH}mm. Click "Cut" / send to laser. -->`)
  for (const { cx, cy, path } of placed) {
    out.push(`<g transform="translate(${round1(cx)},${round1(cy)})" class="cut">${path}</g>`)
  }
  out.push(`</svg>`)
  return { svg: out.join('\n'), panels: placed, sheetWidth, sheetHeight: cursorY + sheetPad }
}

export function laserFileStem(layout) {
  return `printfit-laser-${layout.binW.toFixed(1)}x${layout.binD.toFixed(1)}x${layout.binH.toFixed(1)}mm-svg`
}
