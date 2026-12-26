/*
 * Mesh integrity checks for generated STLs:
 *  - every edge shared by exactly 2 triangles (watertight, no T-junctions)
 *  - no degenerate triangles
 *  - outward-consistent winding (signed volume == CAD volume)
 * Runs fixed cases + 250 pseudo-random parameter sets.
 */
import jscad from '@jscad/modeling'
import { buildBinGeometry, geometryToStl, geometryStats } from '../src/generator.js'

let failures = 0
function checkMesh(name, opts, quiet = false) {
  const geom = buildBinGeometry(opts)
  const buf = geometryToStl(geom)
  const dv = new DataView(buf)
  const n = dv.getUint32(80, true)
  const key = (x, y, z) => `${Math.round(x * 1000)},${Math.round(y * 1000)},${Math.round(z * 1000)}`
  const edges = new Map()
  const balance = new Map()
  let degenerate = 0
  let signedVolume = 0
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50
    const v = []
    for (let k = 0; k < 3; k++) v.push([dv.getFloat32(o + 12 + k * 12, true), dv.getFloat32(o + 16 + k * 12, true), dv.getFloat32(o + 20 + k * 12, true)])
    const vs = v.map((p) => key(...p))
    if (vs[0] === vs[1] || vs[1] === vs[2] || vs[0] === vs[2]) { degenerate++; continue }
    // signed volume: a . (b x c) / 6
    const [a, b, c] = v
    signedVolume += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6
    for (let k = 0; k < 3; k++) {
      const a2 = vs[k], b2 = vs[(k + 1) % 3]
      const ek = a2 < b2 ? `${a2}|${b2}` : `${b2}|${a2}`
      edges.set(ek, (edges.get(ek) || 0) + 1)
      balance.set(ek, (balance.get(ek) || 0) + (a2 < b2 ? 1 : -1))
    }
  }
  let bad = 0
  for (const c of edges.values()) if (c !== 2) bad++
  const vol = geometryStats(geom).volume
  const volErr = Math.abs(Math.abs(signedVolume) - vol) / vol
  const outward = signedVolume > 0 && [...balance.values()].every(n => n === 0)
  const ok = bad === 0 && degenerate === 0 && volErr < 0.002 && outward
  if (!ok) {
    failures++
    console.log(`FAIL ${name}: tris=${n} nonManifoldEdges=${bad} degenerate=${degenerate} signedVol=${signedVolume.toFixed(0)} cadVol=${vol.toFixed(0)} outward=${outward}`)
  } else if (!quiet) {
    console.log(`  ok  ${name}: ${n} tris, watertight, outward, volume match ${(volErr * 100).toFixed(3)}%`)
  }
  return ok
}

console.log('Fixed cases')
checkMesh('plain', { width: 160, depth: 120, height: 75, wall: 1.6, floor: 1.2, cornerRadius: 6 })
checkMesh('dividers', { width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, divX: 2, divY: 1 })
checkMesh('scoop', { width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, scoop: true, scoopRadius: 15 })
checkMesh('scoop+dividers', { width: 188.8, depth: 239.2, height: 86, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, scoopRadius: 16 })
checkMesh('sharp corners', { width: 100, depth: 100, height: 40, wall: 1.6, floor: 1.2, cornerRadius: 0, divX: 1, divY: 1 })
checkMesh('tiny', { width: 30, depth: 30, height: 20, wall: 1.6, floor: 1.2, cornerRadius: 4 })
checkMesh('max dividers', { width: 400, depth: 400, height: 120, wall: 2, floor: 1.6, cornerRadius: 20, divX: 8, divY: 8, scoop: true, scoopRadius: 20 })

checkMesh('narrow pockets', { width: 40, depth: 40, height: 12, wall: 6, floor: 8, cornerRadius: 18, divX: 1, divY: 1, scoop: true })
checkMesh('short stepped row', { width: 25, depth: 25, height: 5.2, wall: 1.6, floor: 1.2, cornerRadius: 12, scoop: true })
checkMesh('diamond plain', { width: 160, depth: 120, height: 75, wall: 1.6, floor: 1.2, cornerRadius: 10, diamondHoles: true })
checkMesh('diamond dividers', { width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, divX: 2, divY: 1, diamondHoles: true })
checkMesh('diamond scoop', { width: 200, depth: 150, height: 80, wall: 1.8, floor: 1.2, cornerRadius: 10, scoop: true, scoopRadius: 15, diamondHoles: true })
checkMesh('diamond scoop+dividers', { width: 188.8, depth: 239.2, height: 86, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, scoopRadius: 16, diamondHoles: true })
checkMesh('diamond sharp corners', { width: 100, depth: 100, height: 40, wall: 1.6, floor: 1.2, cornerRadius: 0, divX: 1, divY: 1, diamondHoles: true })
checkMesh('diamond tiny', { width: 30, depth: 30, height: 20, wall: 1.6, floor: 1.2, cornerRadius: 4, diamondHoles: true })
checkMesh('diamond max dividers', { width: 400, depth: 400, height: 120, wall: 2, floor: 1.6, cornerRadius: 20, divX: 8, divY: 8, scoop: true, scoopRadius: 20, diamondHoles: true })
for (const wall of [0.45, 0.65, 0.85]) {
  checkMesh(`lightweight scoop ${wall}`, { width: 172.3, depth: 209.2, height: 78, wall, floor: 1.2,
    cornerRadius: 10, lightweight: true, scoop: true, scoopRadius: 16 })
}
console.log('Random cases')
let seed = 20261215
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const rr = (lo, hi, step = 0.1) => Math.round((lo + rnd() * (hi - lo)) / step) * step
for (let i = 0; i < 250; i++) {
  const w = rr(40, 260), d = rr(40, 260), h = rr(18, 140)
  const wall = rr(1.0, 3, 0.2), floor = rr(0.8, Math.min(4, h - 6), 0.2)
  const r = rr(0, Math.min(24, Math.min(w, d) / 2 - 2), 0.5)
  const maxDx = Math.max(0, Math.floor((w - 2 * wall) / 14) - 1), maxDy = Math.max(0, Math.floor((d - 2 * wall) / 14) - 1)
  checkMesh(`random#${i} ${w}x${d}x${h}`, {
    width: w, depth: d, height: h, wall, floor, cornerRadius: r,
    divX: Math.floor(rnd() * (Math.min(4, maxDx) + 1)), divY: Math.floor(rnd() * (Math.min(4, maxDy) + 1)),
    scoop: rnd() < 0.6, scoopRadius: rr(4, Math.min(20, w * 0.3, h * 0.5)),
    diamondHoles: rnd() < 0.5,
  }, true)
}
console.log(failures ? `\n${failures} mesh check(s) FAILED` : '\nAll mesh checks passed')
process.exit(failures ? 1 : 0)
