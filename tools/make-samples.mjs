/* Writes ready-to-print sample STLs into samples/ (run: node tools/make-samples.mjs) */
import { writeFileSync, mkdirSync } from 'node:fs'
import { computeLayout, buildLayoutGeometries, geometryToStl, geometryStats } from '../src/generator.js'

mkdirSync('samples', { recursive: true })
const jobs = [
  {
    file: 'samples/desk-drawer-bin-172x209x73mm.stl',
    params: { drawerW: 520, drawerD: 420, drawerH: 75, cols: 3, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 6, divX: 0, divY: 1 },
    row: 0, col: 0,
  },
  {
    file: 'samples/kitchen-bin-stepped-front-188x239x52mm.stl',
    params: { drawerW: 760, drawerD: 480, drawerH: 90, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: [52, 88] },
    row: 0, col: 0,
  },
  {
    file: 'samples/kitchen-bin-stepped-back-188x239x88mm.stl',
    params: { drawerW: 760, drawerD: 480, drawerH: 90, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: [52, 88] },
    row: 1, col: 0,
  },
]
for (const job of jobs) {
  const L = computeLayout(job.params)
  const geoms = buildLayoutGeometries(L)
  const h = L.rowHeights[job.row]
  const buf = geometryToStl(geoms.get(h))
  writeFileSync(job.file, new Uint8Array(buf))
  const st = geometryStats(geoms.get(h))
  console.log(`${job.file}: ${L.binW} x ${L.binD} x ${h} mm, ${(buf.byteLength / 1024).toFixed(1)} KB, ${Math.round((st.volume / 1000) * 1.24)} g PLA`)
}
