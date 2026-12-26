/* Writes ready-to-print sample STLs into samples/ (run: node tools/make-samples.mjs) */
import { writeFileSync, mkdirSync } from 'node:fs'
import { computeLayout, buildLayoutGeometries, geometryToStl, geometryStats } from '../src/generator.js'

mkdirSync('samples', { recursive: true })
const jobs = [
  {
    file: 'samples/desk-drawer-bin-168x215x76mm.stl',
    params: { drawerW: 508, drawerD: 431.8, drawerH: 76.2, cols: 3, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 10, divX: 0, divY: 1 },
    row: 0, col: 0,
  },
  {
    file: 'samples/kitchen-bin-stepped-front-189x240x51mm.stl',
    params: { drawerW: 762, drawerD: 482.6, drawerH: 101.6, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: [50.8, 101.6] },
    row: 0, col: 0,
  },
  {
    file: 'samples/kitchen-bin-stepped-back-189x240x102mm.stl',
    params: { drawerW: 762, drawerD: 482.6, drawerH: 101.6, cols: 4, rows: 2, gap: 1.5, wall: 1.6, floor: 1.2, cornerRadius: 8, divX: 2, divY: 0, scoop: true, rowHeights: [50.8, 101.6] },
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
  console.log(`${job.file}: ${L.binW} x ${L.binD} x ${h} mm, ${(buf.byteLength / 1024).toFixed(1)} KB, ${Math.round(st.gramsPetg)} g PETG`)
}

// Render the guide diagrams from the same measurements as the editable examples.
const examples = [
  {id:'stationery',x:[101.6,127,123],y:[101.6,125],boxes:[[0,0,1,2,0,0],[1,0,1,1,1,0]],h:50.8,
    labels:['Pens','Clips','Tape','Notes','Cables'],sample:0},
  {id:'hardware',x:[101.6,101.6,148.4],y:[101.6,150.4],boxes:[[0,0,2,1,2,1],[2,1,1,1,1,0]],h:76.2,
    labels:['Fasteners','Bits','Tape','Plugs','Bolts'],sample:0},
  {id:'charging',x:[127,101.6,148.4],y:[101.6,125],boxes:[[0,0,1,1,0,0,254],[1,0,1,1,0,0,508],[0,1,2,1,1,0]],h:76.2,
    labels:['Buds','Plugs','Battery','Cables','Charger'],sample:0},
]
for (const {id,x,y,boxes,h,labels,sample} of examples) {
  const table = {x,y,boxes}
  const span = tracks => +tracks.reduce((s,n)=>s+n+2,-2).toFixed(1)
  const w = span(x), d = span(y)
  const L = computeLayout({drawerW:w,drawerD:d,drawerH:h,gap:2,table})
  const geoms = buildLayoutGeometries(L)
  const grams = c => geometryStats(geoms.get(c.key)).gramsPetg
  if (!L.params.bedFit.ok || labels.length!==L.count) throw Error(id)
  const bins = L.cells.map((c,i)=>{
    const {binW:a,binD:b} = c
    const lines = []
    for (let n=1;n<=c.divX;n++) lines.push('M'+(n*a/(c.divX+1)).toFixed(1)+' 2v'+(b-4))
    for (let n=1;n<=c.divY;n++) lines.push('M2 '+(n*b/(c.divY+1)).toFixed(1)+'h'+(a-4))
    return `<g transform="translate(${c.x+(w-a)/2} ${(d-b)/2-c.y})">
      <rect x="1" y="1" width="${a-2}" height="${b-2}" rx="8" fill="${i===sample?'#693d29':'#263b57'}" stroke="${i===sample?'#ff9859':'#91a9c3'}" stroke-width="2"/>
      <path d="${lines.join(' ')}" stroke="#b5c5d8" stroke-width="2"/>
      <g transform="translate(${a/2} ${b/2})"><rect x="-42" y="-21" width="84" height="42" rx="6" fill="#101d31"/>
      <text y="-2" font-size="14" font-weight="bold">${labels[i]}</text>
      <text y="14" font-size="12" fill="#d0def1">${c.height % 25.4 === 0 ? c.height / 25.4 : '≈ ' + Math.round(c.height / 25.4)} in tall</text></g></g>`
  })
  writeFileSync('samples/'+id+'.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 ${w+20} ${d+40}" text-anchor="middle" font-family="Arial,sans-serif" fill="white">
    <rect x="-10" y="-10" width="${w+20}" height="${d+40}" rx="14" fill="#101d31"/>
    ${bins.join('\n')}
    <text x="${w/2}" y="${d+19}" font-size="10" letter-spacing="2" fill="#b6c8df">DRAWER FRONT</text>
  </svg>\n`)
  const cell = L.cells[sample]
  if (!L.params.customHeights) writeFileSync('samples/'+id+'.stl',new Uint8Array(geometryToStl(geoms.get(cell.key), L.params.binColor)))
  const q = new URLSearchParams({mode:'print',printer:'p2s',view:'top',w,d,h,g:2,cr:10,c:x.length,r:y.length,table:JSON.stringify(table)})
  q.set('names',JSON.stringify(Object.fromEntries(L.cells.map(({col,row},i)=>[col+','+row,labels[i]]))))
  console.log(id, w,d,h,Math.round(L.cells.reduce((s,c)=>s+grams(c),0)),Math.round(grams(cell)),q.toString())
}
