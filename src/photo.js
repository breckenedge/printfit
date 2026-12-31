import { LIMITS } from './generator.js'

const letterWidth = 215.9, letterDepth = 279.4
const pixelsPerMm = 2
export const allowance = 6
export const width = Math.round(letterWidth*pixelsPerMm)
export const height = Math.round(letterDepth*pixelsPerMm)

export function rectify(source, corners, output) {
  const [a,b,c,d] = corners
  const cross = (u,v,w) => (v.x-u.x)*(w.y-u.y) - (v.y-u.y)*(w.x-u.x)
  if (corners.some((p,i) => cross(p, corners[(i+1)%4], corners[(i+2)%4]) < 100)) {
    throw new Error('Mark all four paper corners clockwise, starting at the top left.')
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
      const i = 4*(project('y')*source.width+project('x'))
      const j = 4*(y*width+x)
      for (let k=0; k<4; k++) output[j+k] = source.data[i+k]
    }
  }
}

export function photoDesign(data) {
  const light = new Uint8Array(width*height)
  for (let i=0; i<light.length; i++) light[i] = (data[i*4]+2*data[i*4+1]+data[i*4+2])/4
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
          if (fits) best = {axis, cut, gap:i-last}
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
  const drawerW = letterWidth + allowance*x.length
  const drawerD = letterDepth + allowance*y.length
  return {regions, values:{drawerW, drawerD, table:{x,y,boxes}}}
}
