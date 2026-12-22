/* DrawerFit laser parts. All coordinates in mm, SVG origin at top left.
 * One closed exterior per part, nominal finished size. No baked-in kerf:
 * offset outwards by half the measured cut width in CAM, exactly once.
 */
const mm = n => Math.round(n * 1000) / 1000
const EDGE = 2
const GAP = 2

// A run along an edge with rectangular indentations. The same intervals
// make the sockets in the floor and the tongues below the wall shoulders.
function edge(start, end, y, depth, intervals) {
  const points = [[start, y]]
  for (const [a, b] of intervals) points.push([a, y], [a, y + depth], [b, y + depth], [b, y])
  return [...points, [end, y]]
}

function tabs(length, wall, radius) {
  const inset = Math.max(wall, Math.min(radius, length / 4))
  const span = length - 2 * inset
  const count = Math.max(1, Math.floor(span / 32))
  return Array.from({ length: count }, (_, i) => [
    inset + (i + 0.25) * span / count, inset + (i + 0.75) * span / count,
  ])
}

function base(w, d, t, r, xs, ys) {
  // Relieve only the supported floor corners; the interlocking walls are square.
  const arc = []
  if (r > 0) {
    for (let i = 1; i < 6; i++) {
      const a = i * Math.PI / 12
      arc.push([r * (1 - Math.cos(a)), r * (1 - Math.sin(a))])
    }
  }
  const top = edge(r, w - r, 0, t, xs)
  const side = edge(r, d - r, 0, t, ys)
  return [
    ...arc, ...top,
    ...[...arc, ...side].map(([x, y]) => [w - y, x]),
    ...[...arc, ...top].map(([x, y]) => [w - x, d - y]),
    ...[...arc, ...side].map(([x, y]) => [y, d - x]),
  ]
}

function wallProfile(length, h, t, floor, slots, side, scoop) {
  // Subdivide the same shoulder height on both mating faces. Front/back
  // own the first and last bands; sides own exactly the intervening bands.
  const bands = Math.max(3, 2 * Math.floor(h / (2 * Math.max(9, t * 2))) + 1)
  const left = []
  for (let i = 0; i < bands; i++) {
    const x = (i % 2 === 0) === side ? t : 0
    left.push([x, i * h / bands], [x, (i + 1) * h / bands])
  }
  const inset = side ? t : 0
  const bottom = edge(inset, length - inset, h, floor, slots)
  const right = left.map(([x, y]) => [length - x, y])
  const top = []
  if (scoop) {
    const r = Math.min(scoop, h - 2, length / 2 - t - 1)
    for (let i = 0; i <= 32; i++) {
      const a = i * Math.PI / 32
      top.push([length / 2 - r * Math.cos(a), r * Math.sin(a)])
    }
  }
  return [...top, ...right, ...bottom.reverse().slice(1, -1), ...left.reverse()]
}

function divider(length, h, t, crossings, fromBottom) {
  const slots = Array.from({ length: crossings }, (_, i) => {
    const x = length * (i + 1) / (crossings + 1)
    return [x - t / 2, x + t / 2]
  })
  const outline = [...edge(0, length, 0, h / 2, slots), [length, h], [0, h]]
  return fromBottom ? outline.map(([x, y]) => [x, h - y]).reverse() : outline
}

function cellParts(w, d, height, p, t) {
  const dividersOnly = p.laserStyle === 'dividers'
  const f = dividersOnly ? 0 : p.floor
  const innerW = mm(w - 2 * t), innerD = mm(d - 2 * t)
  if (!Number.isFinite(t) || t <= 0 || t >= innerW / (p.divX + 1) || t >= innerD / (p.divY + 1)) {
    throw new RangeError('Wall stock is too thick for these compartments.')
  }
  const xs = dividersOnly ? [] : tabs(w, t, p.cornerRadius)
  const ys = dividersOnly ? [] : tabs(d, t, p.cornerRadius)
  const radius = Math.min(t / 2, p.cornerRadius)
  const h = mm(height - f)
  const parts = []
  const add = (kind, width, partH, points, stock = t, index = 0) => {
    const xy = points.map(([x,y]) => [mm(x), mm(y)])
    const outline = xy.filter(([x,y], i) => {
      const prev = xy[(i + xy.length - 1) % xy.length]
      return x !== prev[0] || y !== prev[1]
    })
    parts.push({ kind, index, stock, w: mm(width), h: mm(partH), points: outline })
  }
  add('front', w, height, wallProfile(w, h, t, f, xs, false, p.scoop && p.scoopRadius))
  add('back', w, height, wallProfile(w, h, t, f, xs, false))
  for (const side of ['left', 'right']) add(side, d, height, wallProfile(d, h, t, f, ys, true))
  if (!dividersOnly) add('floor', w, d, base(w, d, t, radius, xs, ys), f)
  for (let i = 1; i <= p.divX; i++) add('long', innerD, h, divider(innerD, h, t, p.divY, false), t, i)
  for (let i = 1; i <= p.divY; i++) add('across', innerW, h, divider(innerW, h, t, p.divX, true), t, i)
  return parts
}

function partsFor(layout, t) {
  const parts = []
  for (const cell of layout.cells) {
    const { params: p, binW: w, binD: d } = layout.variants?.get(cell.key) || layout
    for (const part of cellParts(w, d, cell.height, p, t)) {
      const suffix = part.index ? `${part.kind}-${part.index}` : part.kind
      parts.push({ name: `r${cell.row + 1}c${cell.col + 1}-${suffix}`, stock: part.stock, w: part.w, h: part.h, points: part.points })
    }
  }
  return parts
}

export function laserVariantParts(layout, mat = layout.params.wall) {
  const variants = new Map()
  for (const cell of layout.cells) {
    if (variants.has(cell.key)) continue
    const { params: p, binW: w, binD: d } = layout.variants?.get(cell.key) || layout
    variants.set(cell.key, { w, d, height: cell.height, params: p, parts: cellParts(w, d, cell.height, p, mat) })
  }
  return variants
}

// Maximal empty rectangles may overlap each other. Split *every* rectangle
// intersected by a placement, then discard rectangles contained in others.
function subtract(free, x, y, right, bottom) {
  const next = []
  for (const r of free) {
    if (r.x >= right || r.y >= bottom || r.right <= x || r.bottom <= y) {
      next.push(r)
      continue
    }
    if (r.x < x) next.push({ ...r, right: x })
    if (r.y < y) next.push({ ...r, bottom: y })
    if (r.right > right) next.push({ ...r, x: right })
    if (r.bottom > bottom) next.push({ ...r, y: bottom })
  }
  return next.filter((a, i) => !next.some((b, j) => i !== j && b.x <= a.x && b.y <= a.y &&
    b.right >= a.right && b.bottom >= a.bottom &&
    (j < i || b.x < a.x || b.y < a.y || b.right > a.right || b.bottom > a.bottom)))
}

function nest(parts, width, height, score) {
  const sheets = []
  for (const part of [...parts].sort((a,b) => score(b) - score(a))) {
    let best = null
    for (const sheet of sheets) {
      for (const rect of sheet.free) {
        for (const rotated of [false, true]) {
          const w = rotated ? part.h : part.w, h = rotated ? part.w : part.h
          const dx = mm(rect.right - rect.x - w - GAP), dy = mm(rect.bottom - rect.y - h - GAP)
          if (dx < 0 || dy < 0) continue
          const waste = Math.min(dx, dy) * 1000 + Math.max(dx, dy)
          if (!best || waste < best.waste) best = { sheet, x: rect.x, y: rect.y, w, h, rotated, waste }
        }
      }
    }
    if (!best) {
      const fits = (w, h) => w <= mm(width - 2 * EDGE) && h <= mm(height - 2 * EDGE)
      const rotated = !fits(part.w, part.h)
      const w = rotated ? part.h : part.w, h = rotated ? part.w : part.h
      if (!fits(w, h)) {
        throw new RangeError(`${part.name} needs at least ${mm(part.w + 2 * EDGE)} × ${mm(part.h + 2 * EDGE)} mm including margins. Use a larger sheet or smaller bins.`)
      }
      const sheet = { stock: part.stock, width, height, panels: [], free: [{ x: EDGE, y: EDGE,
        right: width - EDGE + GAP, bottom: height - EDGE + GAP }] }
      sheets.push(sheet)
      best = { sheet, x: EDGE, y: EDGE, rotated, w, h }
    }
    const { sheet, x, y, w, h, rotated } = best
    sheet.free = subtract(sheet.free, x, y, mm(x + w + GAP), mm(y + h + GAP))
    const points = part.points.map(([u,v]) => rotated ? [mm(x + w - v), mm(y + u)] : [mm(x + u), mm(y + v)])
    sheet.panels.push({ name: part.name, stock: part.stock, x, y, w, h, rotated, points })
  }
  return sheets.map(({ free, ...sheet }) => sheet)
}

function sheetSvg(sheet) {
  const { width, height, panels, stock } = sheet
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" fill="none" stroke="#d00" stroke-width="0.1">`,
    `<title>DrawerFit | ${stock} mm stock | nominal, compensate kerf in CAM</title>`,
    ...panels.map(p => `<path id="${p.name}" d="M${p.points.map(xy => xy.join(' ')).join(' L')} Z"/>`),
    '</svg>',
  ].join('\n')
}

export function generateLaserCutSvg(layout, { mat = layout.params.wall } = {}) {
  const p = layout.params
  const sheetX = p.laserSheetX, sheetY = p.laserSheetY
  const parts = partsFor(layout, mat)
  const sheets = []
  for (const stock of new Set(parts.map(part => part.stock))) {
    const group = parts.filter(part => part.stock === stock)
    const area = nest(group, sheetX, sheetY, part => part.w * part.h)
    const longest = nest(group, sheetX, sheetY, part => Math.max(part.w, part.h))
    sheets.push(...(area.length <= longest.length ? area : longest))
  }
  for (const sheet of sheets) sheet.svg = sheetSvg(sheet)
  return { sheets, panels: sheets.flatMap(sheet => sheet.panels), sheetWidth: sheetX, sheetHeight: sheetY,
    svg: sheets.length === 1 ? sheets[0].svg : null }
}

export function laserFileStem({ params: p }) {
  return `printfit-laser${p.laserStyle === 'dividers' ? '-dividers' : ''}-${p.drawerW}x${p.drawerD}x${p.drawerH}mm`
}
