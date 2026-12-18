import { computeLayout, LIMITS } from './generator.js'

const sum = a => a.reduce((s,n) => s+n,0)
const overlaps = (a,b) => a.col < b.col+b.nx && b.col < a.col+a.nx &&
  a.row < b.row+b.ny && b.row < a.row+a.ny
function bounds(cells) {
  const col = Math.min(...cells.map(c => c.col)), row = Math.min(...cells.map(c => c.row))
  return {col,row,nx: Math.max(...cells.map(c => c.col+c.nx))-col,
    ny: Math.max(...cells.map(c => c.row+c.ny))-row}
}

export function createEditor(host, {read, write, format, unit}) {
  const find = s => host.querySelector(s)
  const board = find('.drawer-board')
  const undo = [], redo = []
  let L, anchor, end, group, drag
  const selected = () => anchor
  const at = pos => L.cells.find(c => pos && overlaps(c,{...pos,nx:1,ny:1})) || L.cells[0]
  const button = action => find('[data-edit="'+action+'"]')
  const snapshot = () => {
    const {table,cols,rows,rowHeights} = read()
    return {table,cols,rows,rowHeights}
  }
  function change(next) {
    undo.push(snapshot())
    if (undo.length > 50) undo.shift()
    redo.length = 0
    end = anchor
    button('range').ariaPressed='false'
    write(next)
  }

  function spec() {
    if (L.params.table) return structuredClone(L.params.table)
    const boxes = []
    const raw = read()
    for (const c of L.cells) {
      const dx = L.params.lightweight ? Math.max(0, Math.min(8, Math.round(raw.divX))) : c.divX
      const dy = L.params.lightweight ? Math.max(0, Math.min(8, Math.round(raw.divY))) : c.divY
      if (dx || dy) boxes.push([c.col,c.row,1,1,dx,dy])
    }
    return {x:L.widths.slice(),y:L.depths.slice(),boxes}
  }
  function commit(table) {
    const rows = table.y.length
    const rowHeights = read().rowHeights?.slice(0,rows) || null
    if (rowHeights) while (rowHeights.length < rows) rowHeights.push(L.params.binH)
    change({table,cols:table.x.length,rows,rowHeights})
  }
  function resizeCount(axis, delta) {
    const t = spec(), sizes = t[axis], k = axis === 'x' ? 0 : 1
    if (delta > 0) sizes.push(+(sum(sizes)/sizes.length).toFixed(4))
    else {
      sizes.pop()
      t.boxes = t.boxes.filter(b => b[k] < sizes.length)
      for (const b of t.boxes) b[k+2] = Math.min(b[k+2],sizes.length-b[k])
    }
    commit(t)
  }
  for (const axis of ['x','y']) {
    button('add-'+axis).onclick = () => resizeCount(axis,1)
    button('remove-'+axis).onclick = () => resizeCount(axis,-1)
    find('#parts-'+axis).onchange = e => {
      const t = spec()
      let b = t.boxes.find(([x,y]) => x===anchor.col && y===anchor.row)
      if (!b) t.boxes.push(b=[anchor.col,anchor.row,1,1,0,0])
      b[axis==='x'?4:5] = Number(e.target.value)-1
      commit(t)
    }
  }
  button('merge').onclick = () => {
    const t = spec()
    const {col,row,nx,ny} = bounds(group)
    t.boxes = t.boxes.filter(([x,y]) => x<col || x>=col+nx || y<row || y>=row+ny)
    t.boxes.push([col,row,nx,ny,0,0])
    anchor = {col,row}
    commit(t)
  }
  button('split').onclick = () => {
    const t = spec()
    t.boxes = t.boxes.filter(([x,y]) => x!==anchor.col || y!==anchor.row)
    commit(t)
  }
  button('reset').onclick = () => change({table:null})
  function history(from,to) {
    if (!from.length) return
    to.push(snapshot())
    end = anchor
    write(from.pop())
  }
  button('undo').onclick = () => history(undo,redo)
  button('redo').onclick = () => history(redo,undo)
  button('range').onclick = () => button('range').ariaPressed = String(button('range').ariaPressed !== 'true')

  function highlight() {
    // Expand through whole merged bins until the selected rectangle is closed.
    group = [anchor,end]
    for (;;) {
      const rect = bounds(group)
      group = L.cells.filter(c => overlaps(c,rect))
      const next = bounds(group)
      if (rect.nx === next.nx && rect.ny === next.ny) break
    }
    board.querySelectorAll('[data-cell]').forEach(el => {
      el.ariaPressed = String(group.includes(L.cells[+el.dataset.cell]))
    })
    const single = group.length===1
    const a = anchor
    button('merge').disabled = !!L.params.tablePaused || single
    button('split').disabled = !single || a.nx*a.ny===1
    find('.bin-size').textContent = single
      ? 'R'+(a.row+1)+' C'+(a.col+1)+' · '+[a.binW,a.binD,a.height].map(format).join(' × ')+' '+unit()
      : group.length+' bins · Merge uses the front row height'
    find('.parts').hidden = !single || L.params.lightweight
    for (const axis of ['X','Y']) {
      const sel = find('#parts-'+axis.toLowerCase())
      const max = a['max'+axis] ?? L.params['maxDiv'+axis]
      sel.replaceChildren(...Array.from({length:max+1},(_,i)=>new Option(i+1,i+1)))
      sel.value = a['div'+axis]+1
    }
  }

  function draw(layout) {
    L = layout
    anchor = at(anchor)
    end = at(end || anchor)
    const p = L.params
    const warning = find('.plan-warning')
    warning.hidden = !p.tablePaused && (!p.bedFit || p.bedFit.ok)
    warning.textContent = p.tablePaused ? 'Layout paused. Restore the drawer size or choose Uniform grid.'
      : 'Bins outlined in red exceed the printer size.'
    const pct = n => 100*n+'%'
    board.style.aspectRatio = p.drawerW+' / '+p.drawerD
    board.style.width = 'min(100%, '+(p.drawerW/p.drawerD*100)+'cqh)'
    const items = L.cells.map((c,i) => {
      const b = document.createElement('button')
      b.dataset.cell = i
      b.className = 'plan-bin'
      b.classList.toggle('oversize', !!p.bedFit && (c.binW>p.bedX || c.binD>p.bedY || c.height>p.bedZ))
      b.style.cssText = 'left:'+pct(.5+(c.x-c.binW/2)/p.drawerW)+';bottom:'+pct(.5+(c.y-c.binD/2)/p.drawerD)+
        ';width:'+pct(c.binW/p.drawerW)+';height:'+pct(c.binD/p.drawerD)+
        ';background-size:'+pct(1/(1+c.divX))+' '+pct(1/(1+c.divY))
      const label = format(c.binW)+' × '+format(c.binD)
      b.title = 'Row '+(c.row+1)+', column '+(c.col+1)+' · '+label+' '+unit()+' · '+(c.divX+1)+' × '+(c.divY+1)+' compartments'
      b.setAttribute('aria-label',b.title)
      const span = document.createElement('span')
      span.textContent = label
      b.append(span)
      return b
    })
    for (const axis of ['x','y']) {
      const horizontal = axis==='x'
      const sizes = horizontal ? L.widths : L.depths
      const span = horizontal ? p.drawerW : p.drawerD
      const offset = (span-(horizontal ? L.totalW : L.totalD))/2
      for (let i=1; i<sizes.length; i++) {
        const grip = document.createElement('button')
        grip.dataset.axis = axis
        grip.dataset.index = i
        grip.className = 'plan-grip'
        grip.style[horizontal?'left':'bottom'] = pct((offset+sum(sizes.slice(0,i))+p.gap*(i-.5))/span)
        grip.title = 'Resize '+(horizontal?'columns ':'rows ')+i+' and '+(i+1)+' with drag or arrow keys'
        grip.setAttribute('aria-label',grip.title)
        // Only expose a resize target where the boundary is visible.
        const path = ['0 0','100% 0','100% 100%','0 100%','0 0']
        for (const c of L.cells) {
          const start = horizontal ? c.col : c.row
          if (i<=start || i>=start+(horizontal?c.nx:c.ny)) continue
          const a = horizontal ? .5-(c.y+c.binD/2)/p.drawerD : .5+(c.x-c.binW/2)/p.drawerW
          const b = a+(horizontal?c.binD/p.drawerD:c.binW/p.drawerW)
          const pos = n => 'calc('+pct(n)+' + '+(16*(1-n))+'px)'
          if (horizontal) path.push('0 '+pos(a),'100% '+pos(a),'100% '+pos(b),'0 '+pos(b),'0 '+pos(a),'0 0')
          else path.push(pos(a)+' 0',pos(a)+' 100%',pos(b)+' 100%',pos(b)+' 0',pos(a)+' 0','0 0')
        }
        if (path.length>5) grip.style.clipPath = 'polygon(evenodd,'+path.join(',')+')'
        items.push(grip)
      }
    }
    board.replaceChildren(...items)
    highlight()
    button('add-x').disabled = p.cols>=p.maxCols
    button('add-y').disabled = p.rows>=p.maxRows
    button('remove-x').disabled = p.cols<=1
    button('remove-y').disabled = p.rows<=1
    if (p.tablePaused) {
      for (const el of host.querySelectorAll('.drawer-board button, .parts select, [data-edit^="add-"], [data-edit^="remove-"]')) el.disabled = true
    } else {
      for (const el of host.querySelectorAll('.parts select')) el.disabled = false
    }
    button('reset').disabled = !read().table
    button('undo').disabled = !undo.length
    button('redo').disabled = !redo.length
  }
  function resized(t,axis,i,delta) {
    const sizes = t[axis], total = sizes[i-1]+sizes[i]
    sizes[i-1] = Math.max(LIMITS.minBin, Math.min(total-LIMITS.minBin,Math.round((sizes[i-1]+delta)*10)/10))
    sizes[i] = +(total-sizes[i-1]).toFixed(1)
    return t
  }
  function startResize(axis,index) {
    const t = spec()
    t[axis] = (axis==='x'?L.widths:L.depths).slice()
    return {axis,i:+index,t}
  }
  function select(cell,extend) {
    if (!extend && button('range').ariaPressed!=='true') anchor=cell
    end=cell
    button('range').ariaPressed='false'
    highlight()
  }
  board.onpointerdown = e => {
    if (e.button!==0 || drag) return
    const el = e.target.closest('button')
    if (!el || el.disabled) return
    const {axis,index,cell} = el.dataset
    board.setPointerCapture(e.pointerId)
    if (axis) {
      const rect = board.getBoundingClientRect()
      drag = {...startResize(axis,index),x:e.clientX,y:e.clientY,
        scale:axis==='x'?L.params.drawerW/rect.width:L.params.drawerD/rect.height}
    } else {
      select(L.cells[+cell],e.shiftKey)
      drag = {}
    }
    drag.id=e.pointerId
  }
  board.onpointermove = e => {
    if (drag?.id!==e.pointerId) return
    if (drag.axis) {
      const {axis,i,t,scale,x,y} = drag
      const delta = (axis==='x'?e.clientX-x:y-e.clientY)*scale
      drag.next = resized(structuredClone(t),axis,i,delta)
      draw(computeLayout({...read(),table:drag.next}))
    } else {
      const el = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]')
      if (el && end!==L.cells[+el.dataset.cell]) {
        end=L.cells[+el.dataset.cell]
        highlight()
      }
    }
  }
  board.onlostpointercapture = board.onpointerup = board.onpointercancel = e => {
    if (drag?.id!==e.pointerId) return
    const next = drag.next
    drag = null
    if (next && e.type==='pointerup') commit(next)
    else if (next) draw(computeLayout(read()))
  }
  board.onclick = e => {
    const el = e.target.closest('[data-cell]')
    if (e.detail===0 && el) select(L.cells[+el.dataset.cell],e.shiftKey)
  }
  board.onkeydown = e => {
    const {axis,index,cell} = e.target.dataset
    const delta = {ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1}[e.key]
    if (!delta) return
    e.preventDefault()
    const x = ['ArrowRight','ArrowLeft'].includes(e.key)
    if (axis) {
      if (x !== (axis==='x')) return
      const {t,i} = startResize(axis,index)
      commit(resized(t,axis,i,delta*(e.shiftKey?10:1)))
      find('[data-axis="'+axis+'"][data-index="'+i+'"]').focus()
    } else if (cell!=null) {
      const c = L.cells[+cell]
      const col = c.col+(x?(delta>0?c.nx:-1):0), row=c.row+(x?0:(delta>0?c.ny:-1))
      if (col<0 || row<0 || col>=L.params.cols || row>=L.params.rows) return
      const next = at({col,row})
      select(next,e.shiftKey)
      find('[data-cell="'+L.cells.indexOf(next)+'"]').focus()
    }
  }
  return {draw,selected,clear(){ undo.length=redo.length=0; anchor=end=null }}
}
