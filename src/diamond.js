const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

export function diamondHolesForRect(uMin, uMax, zMin, zMax, { strut = 4, scoop = null } = {}) {
  const usableU = uMax - uMin
  const usableZ = zMax - zMin
  const minR = 4
  if (usableU < 2 * minR || usableZ < 2 * minR) return []
  const r = clamp(Math.min(usableZ * 0.24, usableU * 0.22, 9), minR, 9)
  const step = r + strut / Math.SQRT2
  const pitchU = 2 * step
  const nEven = Math.floor((usableU - 2 * r) / pitchU + 1e-9) + 1
  const staggered = nEven >= 2
  const stepZ = staggered ? step : 2 * r + strut
  const nRows = Math.floor((usableZ - 2 * r) / stepZ + 1e-9) + 1
  if (nRows < 1) return []
  const uMid = (uMin + uMax) / 2
  const zStart = (zMin + zMax) / 2 - ((nRows - 1) * stepZ) / 2
  const holes = []
  for (let row = 0; row < nRows; row++) {
    const cz = zStart + row * stepZ
    const odd = staggered && row % 2 === 1
    const count = odd ? nEven - 1 : nEven
    const uStart = uMid - ((count - 1) * pitchU) / 2
    for (let col = 0; col < count; col++) {
      const cu = uStart + col * pitchU
      if (scoop && Math.hypot(cu - scoop.u, cz - scoop.z) < scoop.r + r) continue
      holes.push([
        [cu, cz - r],
        [cu + r, cz],
        [cu, cz + r],
        [cu - r, cz],
      ])
    }
  }
  return holes
}
