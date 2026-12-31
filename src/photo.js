import { LIMITS } from './generator.js'

export const allowance = 6
export const paperSizes = {
  'US Letter': [215.9, 279.4],
  'US Legal': [215.9, 355.6],
  A4: [210, 297],
  A3: [297, 420],
}

export function suggestPaper([a,b,c,d]) {
  const distance = (p,q) => Math.hypot(p.x-q.x,p.y-q.y)
  const aspect = (distance(a,b)+distance(d,c))/(distance(a,d)+distance(b,c))
  const ratio = Math.min(aspect,1/aspect)
  const error = name => Math.abs(paperSizes[name][0]/paperSizes[name][1]-ratio)
  const name = ['US Letter','US Legal','A4'].sort((a,b) => error(a)-error(b))[0]
  return {name, landscape:aspect > 1}
}

export function paperScale(mmWidth,mmDepth) {
  const pixelsPerMm = Math.min(2,840/Math.max(mmWidth,mmDepth))
  const width = Math.round(mmWidth*pixelsPerMm)
  const height = Math.round(mmDepth*pixelsPerMm)
  return {mmWidth,mmDepth,width,height,pixelsPerMm}
}

function brightness(data) {
  const light = new Uint8Array(data.length/4)
  for (let i=0; i<light.length; i++) light[i] = (data[i*4]+2*data[i*4+1]+data[i*4+2])/4
  return light
}

const paperError = 'Could not locate the paper. Center the entire white sheet on a darker surface.'

export function findPaper(source) {
  const {width:w, height:h} = source
  if (w < 100 || h < 100) throw new Error(paperError)
  const light = brightness(source.data)
  const white = light.slice().sort()[Math.floor(light.length*.8)]

  function edge(vertical, inward) {
    const span = vertical ? w : h
    const length = vertical ? h : w
    const step = vertical ? 1 : w
    const radius = Math.max(1, Math.round(span/400))
    const samples = []
    for (let n=0; n<80; n++) {
      const along = Math.floor(length*(.2+.6*n/80))
      const offset = along*(vertical ? w : 1)
      for (let depth=radius; depth<span*.34; depth++) {
        const across = inward > 0 ? depth : span-1-depth
        const pos = offset+across*step
        const inside = light[pos+inward*step*radius]
        const contrast = inside-light[pos-inward*step*radius]
        if (inside >= white-35 && contrast >= 14) {
          samples.push({along:along-length/2, across:across-span/2, weight:Math.min(contrast,40)/40})
        }
      }
    }
    const votes = new Float32Array(span)
    let best = 0, line
    for (let angle=-70; angle<=70; angle++) {
      const slope = angle/200
      votes.fill(0)
      for (const {along,across,weight} of samples) {
        const bin = Math.round(across-slope*along+span/2)
        if (bin >= 0 && bin < span) votes[bin] += weight
      }
      let sum = 0
      for (let i=0; i<span; i++) {
        sum += votes[i] - (votes[i-2*radius] || 0)
        if (sum > best) {
          best = sum
          line = {slope, center:i-radius+.5-span/2}
        }
      }
    }
    if (best < 80*radius*.55) throw new Error(paperError)
    return line
  }

  function corner(vertical,horizontal) {
    const x = (vertical.center+vertical.slope*horizontal.center)/(1-vertical.slope*horizontal.slope)
    const y = horizontal.center+horizontal.slope*x
    if (Math.abs(x) >= w/2 || Math.abs(y) >= h/2) throw new Error(paperError)
    return {x:x+w/2, y:y+h/2}
  }
  const left = edge(true,1), right = edge(true,-1)
  const top = edge(false,1), bottom = edge(false,-1)
  return [corner(left,top),corner(right,top),corner(right,bottom),corner(left,bottom)]
}

export function rectify(source, corners, {width,height,data:output}) {
  const [a,b,c,d] = corners
  const cross = (u,v,w) => (v.x-u.x)*(w.y-u.y) - (v.y-u.y)*(w.x-u.x)
  if (corners.some((p,i) => cross(p, corners[(i+1)%4], corners[(i+2)%4]) < 100)) {
    throw new Error(paperError)
  }
  const dx = a.x-b.x+c.x-d.x, dy = a.y-b.y+c.y-d.y
  const det = cross(c,b,d)
  const g = (dx*(d.y-c.y)-dy*(d.x-c.x))/det
  const h = (dy*(b.x-c.x)-dx*(b.y-c.y))/det
  for (let y=0; y<height; y++) {
    const v = y/(height-1)
    for (let x=0; x<width; x++) {
      const u = x/(width-1), scale = 1+g*u+h*v
      const project = key => Math.round(((1-u-v)*a[key]+u*(1+g)*b[key]+v*(1+h)*d[key])/scale)
      const sx = Math.max(0, Math.min(source.width-1,project('x')))
      const sy = Math.max(0, Math.min(source.height-1,project('y')))
      const i = 4*(sy*source.width+sx)
      const j = 4*(y*width+x)
      for (let k=0; k<4; k++) output[j+k] = source.data[i+k]
    }
  }
}

export function photoDesign(data, {width,height,pixelsPerMm,mmWidth,mmDepth}) {
  const light = brightness(data)
  const paper = light.slice().sort()[Math.floor(light.length*.8)]
  const edges = [[0,width],[0,height]]
  const regions = []

  function divide(left, top, right, bottom) {
    const counts = [new Uint16Array(width), new Uint16Array(height)]
    const shadows = [new Uint16Array(width), new Uint16Array(height)]
    for (let y=Math.max(6,top); y<Math.min(height-6,bottom); y++) {
      for (let x=Math.max(6,left); x<Math.min(width-6,right); x++) {
        const value = light[y*width+x]
        if (value < paper*.72) {
          shadows[0][x]++
          shadows[1][y]++
        }
        if (value < paper*.60) {
          counts[0][x]++
          counts[1][y]++
        }
      }
    }
    let best = null
    for (const axis of [0,1]) {
      const span = axis ? right-left : bottom-top
      const minimum = span < 150 ? 1 : span*.03
      let last = null
      for (let i=axis ? top : left; i<(axis ? bottom : right); i++) {
        if (counts[axis][i] < minimum) continue
        if (last !== null && i-last > (best?.gap ?? 7)) {
          const middle = (last+i)/2
          const cost = j => shadows[axis][j] + Math.abs(j-middle)*.1
          let cut = Math.round(middle)
          for (let j=last+1; j<i; j++) if (cost(j) < cost(cut)) cut = j
          const aligned = edges[axis].find(e => e > last && e < i)
          if (aligned !== undefined) cut = aligned
          const fits = edges[axis].every(e => e === cut || Math.abs(e-cut) >= LIMITS.minBin*pixelsPerMm)
          const limit = axis ? LIMITS.rows[1] : LIMITS.cols[1]
          if (fits && (aligned !== undefined || edges[axis].length <= limit)) best = {axis, cut, gap:i-last}
        }
        last = i
      }
    }
    if (!best) {
      regions.push([left,top,right,bottom])
      return
    }
    const {axis,cut} = best
    if (!edges[axis].includes(cut)) edges[axis].push(cut)
    if (axis) {
      divide(left,top,right,cut)
      divide(left,cut,right,bottom)
    } else {
      divide(left,top,cut,bottom)
      divide(cut,top,right,bottom)
    }
  }
  divide(0,0,width,height)
  const [xs,ys] = edges
  xs.sort((a,b)=>a-b)
  ys.sort((a,b)=>b-a)
  const tracks = points => points.slice(1).map((p,i) => Math.abs(p-points[i])/pixelsPerMm + allowance)
  const x = tracks(xs), y = tracks(ys)
  const boxes = []
  for (const [left,top,right,bottom] of regions) {
    const col = xs.indexOf(left), row = ys.indexOf(bottom)
    const cols = xs.indexOf(right)-col, rows = ys.indexOf(top)-row
    if (cols > 1 || rows > 1) boxes.push([col,row,cols,rows,0,0])
  }
  const footprintW = mmWidth + allowance*x.length
  const footprintD = mmDepth + allowance*y.length
  return {regions, footprintW, footprintD, table:{x,y,boxes}}
}

export function fitPhoto(design, drawer, extraBins) {
  function fitAxis(weights, footprint, span, bed, limit) {
    const spare = span - footprint
    if (!extraBins || spare < LIMITS.minBin + drawer.gap || weights.length >= limit) return weights
    const count = Math.min(limit-weights.length, Math.max(1, Math.ceil(spare/(bed+drawer.gap))))
    const usable = footprint - drawer.gap*(weights.length-1)
    const total = weights.reduce((sum,w) => sum+w,0)
    const scaled = weights.map(w => Math.round(w*usable/total*100)/100)
    return scaled.concat(Array(count).fill(Math.round((spare/count-drawer.gap)*100)/100))
  }
  const {table,footprintW,footprintD} = design
  const printing = drawer.mode === 'print'
  const x = fitAxis(table.x,footprintW,drawer.drawerW,printing ? drawer.bedX : Infinity,LIMITS.cols[1])
  const y = fitAxis(table.y,footprintD,drawer.drawerD,printing ? drawer.bedY : Infinity,LIMITS.rows[1])
  const boxes = table.boxes.slice()
  if (table.x.length > 1 && (!printing || footprintW <= drawer.bedX)) {
    for (let row=table.y.length; row<y.length; row++) boxes.push([0,row,table.x.length,1,0,0])
  }
  return { ...drawer, table:{x,y,boxes} }
}
