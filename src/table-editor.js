import { parseInches } from './inches.js'
import { computeLayout, LIMITS } from './generator.js'

const sum = a => a.reduce((s,n) => s+n,0)
const overlaps = (a,b) => a.col < b.col+b.nx && b.col < a.col+a.nx &&
  a.row < b.row+b.ny && b.row < a.row+a.ny
function bounds(cells) {
  const col = Math.min(...cells.map(c => c.col)), row = Math.min(...cells.map(c => c.row))
  return {col,row,nx: Math.max(...cells.map(c => c.col+c.nx))-col,
    ny: Math.max(...cells.map(c => c.row+c.ny))-row}
}

const lockKey = axis => axis === 'x' ? 'lockX' : 'lockY'
const axisRange = (cell, axis) => axis === 'x' ? [cell.col, cell.nx] : [cell.row, cell.ny]
const axisNames = {x:'width', y:'depth', z:'height'}

function resizePair(sizes, locks, i) {
  let before = i - 1
  while (before >= 0 && locks?.[before]) before--
  let after = i
  while (after < sizes.length && locks?.[after]) after++
  return before >= 0 && after < sizes.length ? [before, after] : null
}

export function copyTable({ x, y, boxes, lockX, lockY }) {
  const table = { x: x.slice(), y: y.slice(), boxes: boxes.map(box => box.slice()) }
  if (lockX) table.lockX = lockX.slice()
  if (lockY) table.lockY = lockY.slice()
  return table
}

function splitPlan(layout, cell, axis, count) {
  const horizontal = axis === 'x'
  const sizes = horizontal ? layout.widths : layout.depths
  const start = horizontal ? cell.col : cell.row
  const span = horizontal ? cell.nx : cell.ny
  const limit = horizontal ? layout.params.maxCols : layout.params.maxRows
  const gap = Math.round(layout.params.gap * 10)
  const pitches = sizes.map(size => Math.round(size * 10) + gap)
  const parts = sizes.map(() => 1)
  const tracks = pitches.slice(start, start + span).map((_, i) => start + i)
  if (sizes.length + count - span > limit) return
  for (let n = span; n < count; n++) {
    const share = i => pitches[i] / (parts[i] + 1)
    const best = tracks.reduce((a, b) => share(a) >= share(b) ? a : b)
    if (share(best) < LIMITS.minBin * 10 + gap) return
    parts[best]++
  }
  const offsets = [0], weights = [], locks = []
  for (const [i, pitch] of pitches.entries()) {
    for (let j = 0; j < parts[i]; j++) {
      const edge = k => Math.round(k * pitch / parts[i])
      const size = edge(j + 1) - edge(j) - gap
      weights.push(size / 10)
      locks.push(layout.params.table?.[lockKey(axis)]?.[i] ? size : 0)
    }
    offsets.push(weights.length)
  }
  const slack = horizontal ? layout.slackW : layout.slackD
  const cuts = Array.from({length: count + 1}, (_, i) => start + Math.round(i * Math.max(count, span) / count))
  const free = locks.filter(n => !n).length
  return {offsets, cuts, locks, weights: weights.map((w,i) => locks[i] ? w : w + slack / free)}
}

function splitBin(layout, cell, table, axis, plan, extra) {
  const {offsets, cuts, weights} = plan
  const k = axis === 'x' ? 0 : 1
  const boxes = new Map(table.boxes.map(b => [b[0]+','+b[1], b]))
  const remap = values => Object.fromEntries(Object.entries(values).flatMap(([key, value]) => {
    const coords = key.split(',').map(Number)
    if (coords.length !== 2 || !layout.widths[coords[0]] || !layout.depths[coords[1]]) return []
    const [col,row] = coords
    if ((col !== cell.col || row !== cell.row) && overlaps(cell, {col,row,nx:1,ny:1})) return []
    coords[k] = offsets[coords[k]]
    return [[coords.join(','), value]]
  }))
  extra.binNames = remap(extra.binNames)
  extra.binColors = remap(extra.binColors)
  extra.binDiamondHoles = remap(extra.binDiamondHoles)
  if (k && extra.rowHeights) {
    extra.rowHeights = layout.depths.length === 1 ? null : layout.depths.flatMap((_, i) =>
      Array(offsets[i+1] - offsets[i]).fill(extra.rowHeights[i] ?? layout.params.binH))
  }
  if (plan.locks.some(Boolean)) table[lockKey(axis)] = plan.locks
  table[axis] = weights
  table.boxes = []
  function add(box) {
    if (box[2] > 1 || box[3] > 1 || box[4] || box[5] || box[6]) table.boxes.push(box)
  }
  for (const {col,row,nx,ny} of layout.cells) {
    const key = col+','+row
    const box = boxes.get(key) || [col,row,nx,ny,0,0]
    if (col !== cell.col || row !== cell.row) {
      box[k+2] = offsets[box[k]+box[k+2]] - offsets[box[k]]
      box[k] = offsets[box[k]]
      add(box)
      continue
    }
    for (let i = 1; i < cuts.length; i++) {
      const child = box.slice()
      child[k] = cuts[i-1]
      child[k+2] = cuts[i] - child[k]
      if (extra.binColors[key]) extra.binColors[child[0]+','+child[1]] = extra.binColors[key]
      if (Object.hasOwn(extra.binDiamondHoles, key)) extra.binDiamondHoles[child[0]+','+child[1]] = extra.binDiamondHoles[key]
      add(child)
    }
  }
}

export function createEditor(host, {read, write, format, unit, toMm, notify, onHover, flush}) {
  const find = s => host.querySelector(s)
  const board = find('.drawer-board')
  const undo = [], redo = []
  let L, anchor, end, group, drag
  const selected = () => anchor
  const at = pos => L.cells.find(c => pos && overlaps(c,{...pos,nx:1,ny:1})) || L.cells[0]
  const button = action => find('[data-edit="'+action+'"]')
  function snapshot(patch) {
    const state = read()
    return Object.fromEntries(Object.keys(patch).map(key => [key,state[key]]))
  }
  function clearHistory() {
    undo.length = redo.length = 0
  }
  function change(next, heightEdit, colorEdit) {
    undo.push(snapshot(next))
    if (undo.length > 50) undo.shift()
    redo.length = 0
    end = anchor
    button('range').ariaPressed='false'
    write(next, heightEdit, colorEdit)
  }

  const nameField = find('#binName')
  const nameKey = c => c.col+','+c.row
  const nameOf = c => read().binNames?.[nameKey(c)] || ''
  nameField.onkeydown = e => {
    if (e.isComposing) return
    if (e.key === 'Escape') nameField.value = nameOf(anchor)
    if (e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault()
      nameField.blur()
    }
  }
  nameField.onblur = () => {
    const value = nameField.value.trim()
    nameField.value = value
    if (value === nameOf(anchor)) return
    const binNames = {...read().binNames}
    if (value) binNames[nameKey(anchor)] = value
    else delete binNames[nameKey(anchor)]
    change({binNames})
  }

  function spec() {
    if (L.params.table) return copyTable(L.params.table)
    const boxes = []
    const raw = read()
    for (const c of L.cells) {
      const noDiv = L.params.lightweight || L.params.mode === 'laser'
      const dx = noDiv ? Math.max(0, Math.min(8, Math.round(raw.divX))) : c.divX
      const dy = noDiv ? Math.max(0, Math.min(8, Math.round(raw.divY))) : c.divY
      if (dx || dy) boxes.push([c.col,c.row,1,1,dx,dy])
    }
    return {x:L.widths.slice(),y:L.depths.slice(),boxes}
  }
  function commit(table, heightEdit, extra = {}, colorEdit = false) {
    const rows = table.y.length
    const rowHeights = read().rowHeights?.slice(0,rows) || null
    if (rowHeights) while (rowHeights.length < rows) rowHeights.push(L.params.binH)
    const cols = table.x.length
    const trim = values => Object.fromEntries(Object.entries(values || {}).filter(([key]) => {
      const [x,y] = key.split(',').map(Number)
      return x < cols && y < rows
    }))
    change({table,cols,rows,rowHeights,binNames:trim(read().binNames),binColors:trim(read().binColors),binDiamondHoles:trim(read().binDiamondHoles),...extra}, heightEdit, colorEdit)
  }
  function addTrack(axis, atStart) {
    const t = spec(), sizes = t[axis], k = axis === 'x' ? 0 : 1
    const size = +(sum(sizes)/sizes.length).toFixed(4)
    if (atStart) {
      sizes.unshift(size)
      t[lockKey(axis)]?.unshift(0)
      for (const b of t.boxes) b[k]++
    } else sizes.push(size)
    const state = read()
    if (computeLayout({...state,table:t}).params.tablePaused) return notify('Unlock a size to make room for another bin.')
    if (!atStart) return commit(t)
    const shift = values => Object.fromEntries(Object.entries(values || {}).flatMap(([key, value]) => {
      const coords = key.split(',').map(Number)
      coords[k]++
      return coords[0] < t.x.length && coords[1] < t.y.length ? [[coords.join(','), value]] : []
    }))
    const extra = {binNames:shift(state.binNames),binColors:shift(state.binColors),binDiamondHoles:shift(state.binDiamondHoles)}
    if (k && state.rowHeights) {
      extra.rowHeights = sizes.map((_, i) => (i ? state.rowHeights[i-1] : null) ?? L.params.binH)
    }
    anchor = k ? {col:anchor.col,row:anchor.row+1} : {col:anchor.col+1,row:anchor.row}
    commit(t, false, extra)
  }
  function removeTrack(axis) {
    const t = spec(), sizes = t[axis], k = axis === 'x' ? 0 : 1
    sizes.pop()
    t[lockKey(axis)]?.splice(sizes.length)
    t.boxes = t.boxes.filter(b => b[k] < sizes.length)
    for (const b of t.boxes) b[k+2] = Math.min(b[k+2],sizes.length-b[k])
    commit(t)
  }
  function boxFor(t) {
    let b = t.boxes.find(([x,y]) => x===anchor.col && y===anchor.row)
    if (!b) t.boxes.push(b=[anchor.col,anchor.row,1,1,0,0])
    return b
  }
  function editBox(update, heightEdit) {
    const t = spec()
    update(boxFor(t))
    commit(t, heightEdit)
  }
  for (const axis of ['x','y']) {
    button('remove-'+axis).onclick = () => removeTrack(axis)
    find('#parts-'+axis).onchange = e => {
      editBox(b => { b[axis==='x'?4:5] = Number(e.target.value)-1 })
    }
  }
  const addHandles = action => host.querySelectorAll('[data-edit="add-'+action+'"]')
  for (const [side, axis] of [['left','x'],['right','x'],['front','y'],['back','y']]) {
    for (const handle of addHandles(side)) handle.onclick = () => addTrack(axis, side === 'left' || side === 'front')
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
    const patch = from.pop()
    to.push(snapshot(patch))
    end = anchor
    write(patch)
  }
  button('undo').onclick = () => history(undo,redo)
  button('redo').onclick = () => history(redo,undo)
  button('range').onclick = () => button('range').ariaPressed = String(button('range').ariaPressed !== 'true')

  function locked(cell, axis) {
    if (axis === 'z') return !!cell.customHeight
    const [start,count] = axisRange(cell,axis)
    const locks = L.params.table?.[lockKey(axis)]
    return !!locks && locks.length >= start+count && locks.slice(start,start+count).every(Boolean)
  }

  function unlock(table, axis, resized = false) {
    if (axis === 'z') {
      boxFor(table).length = 6
      return
    }
    const [start,count] = axisRange(anchor,axis)
    const key = lockKey(axis)
    table[key]?.fill(0,start,start+count)
    if (!table[key]?.some(Boolean)) delete table[key]
    if (!resized) table[axis] = (axis === 'x' ? L.widths : L.depths).slice()
  }

  let input
  function dimensions(parent,cell,summary) {
    const values = {x:cell.binW, y:cell.binD}
    if (summary || cell.customHeight || L.params.rowHeights) values.z = cell.height
    for (const [axis,value] of Object.entries(values)) {
      if (axis!=='x') parent.append(axis==='z' && summary ? ' '+unit()+'  ·  ' : ' × ')
      const heightButton = summary && axis==='z'
      const number = document.createElement(heightButton ? 'button' : 'bdi')
      number.dataset.dimension = axis
      const label = heightButton ? document.createElement('bdi') : number
      label.textContent = format(value)
      if (heightButton) number.append('Height ',label,' '+unit()+' · Pro')
      if (summary) {
        number.className = 'plan-number'
        number.dataset.value = format(value)
        if (heightButton) number.onclick = () => editDimension(number)
        number.title = 'Double-click to edit '+({x:'column width',y:'row depth',z:'bin height (Pro)'})[axis]+' in '+unit()
        number.tabIndex = 0
        number.onkeydown = e => {
          if (e.key==='Enter') editDimension(number)
        }
      }
      if (locked(cell,axis)) label.dataset.locked = ''
      parent.append(number)
    }
  }

  // Change the nearest tracks first. Work in tenths of a millimeter so
  // proportional layout rounding cannot alter the requested dimension.
  function setSize(table,axis,value) {
    const horizontal = axis==='x'
    const [start,count] = axisRange(anchor,axis)
    const sizes = (horizontal ? L.widths : L.depths).map(n=>Math.round(n*10))
    const p = L.params
    const span = horizontal ? p.drawerW : p.drawerD
    const total = Math.floor((span-2*p.margin-(sizes.length-1)*p.gap)*10+1e-8)
    const inside = Array.from({length:count},(_,i)=>start+i).reverse()
    const key = lockKey(axis)
    const locks = sizes.map((_,i)=>table[key]?.[i] || 0)
    const outside = sizes.map((_,i)=>i).slice(start+count)
    for (let i=start-1; i>=0; i--) outside.push(i)
    if (start+count===sizes.length) inside.reverse()
    const gap = Math.round(p.gap*10)*(count-1)
    const min = LIMITS.minBin*10
    const target = value-gap
    const free = outside.filter(i=>!locks[i])
    const available = total - sum(outside.map(i=>locks[i]))
    const adjustable = inside.every(i=>locks[i]) ? inside : inside.filter(i=>!locks[i])
    const fixed = sum(inside.map(i=>sizes[i])) - sum(adjustable.map(i=>sizes[i]))
    const minimum = fixed + adjustable.length*min
    if (target<minimum || available-target<free.length*min) {
      return ('Enter a size from '+format((minimum+gap)/10)+' to '+format((available-free.length*min+gap)/10)+' '+unit()+'.')
    }
    function allocate(indices,amount) {
      let delta = amount-sum(indices.map(i=>sizes[i]))
      for (const i of indices) {
        const change = Math.max(min-sizes[i],delta)
        sizes[i]+=change
        delta-=change
        if (!delta) break
      }
    }
    allocate(adjustable,target-fixed)
    allocate(free,available-target)
    for (const i of inside) locks[i] = sizes[i]
    table[key] = locks
    table[axis] = sizes.map(n=>n/10)
  }

  function parseSize(raw) {
    const text = raw.trim().replace(',','.')
    const size = unit()==='in' ? parseInches(text)
      : /^(?:\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN
    return Math.round(toMm(size)*10)
  }

  function dimension(table,axis,value) {
    if (!Number.isFinite(value)) return 'Enter a number in '+unit()+'.'
    if (axis!=='z') return setSize(table,axis,value)
    const p = L.params
    const min = Math.ceil((p.floor+4)*10-1e-8)
    const max = Math.max(min,Math.round(p.binH*10))
    if (value<min || value>max) return 'Enter a bin height from '+format(min/10)+' to '+format(max/10)+' '+unit()+'.'
    boxFor(table)[6] = value
  }

  const menu = document.querySelector('#binMenu')
  const form = menu.querySelector('form')
  const fields = form.elements
  const lockButtons = {}
  let lockedHeight
  function setLock(axis, on) {
    const button = lockButtons[axis]
    button.toggleAttribute('data-pinned', on)
    button.title = (on ? 'Unlock ' : 'Lock ') + axisNames[axis]
    button.setAttribute('aria-label', button.title)
  }
  for (const axis of Object.keys(axisNames)) {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.lock = axis
    fields[axis].parentElement.after(button)
    lockButtons[axis] = button
    fields[axis].addEventListener('input', () => setLock(axis,true))
    button.onclick = () => {
      const on = !button.hasAttribute('data-pinned')
      setLock(axis,on)
      if (axis === 'z') {
        if (!on) lockedHeight = fields.z.value
        fields.z.value = on ? lockedHeight : format(L.rowHeights[anchor.row])
      }
    }
  }
  const partsTool = menu.querySelector('[data-tool=parts]')
  function showTool(name) {
    for (const button of menu.querySelectorAll('[data-tool]')) {
      button.setAttribute('aria-pressed', button.dataset.tool === name)
    }
    for (const panel of menu.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== name
    error.textContent = ''
    if (menu.open) keepInView()
  }
  function keepInView() {
    menu.style.top = Math.max(10,Math.min(menu.offsetTop,innerHeight-menu.offsetHeight-10))+'px'
  }
  for (const button of menu.querySelectorAll('[data-tool]')) {
    button.onclick = () => showTool(button.dataset.tool)
  }
  const error = menu.querySelector('[role=alert]')
  const closeMenu = () => menu.close()
  menu.querySelector('[data-close]').onclick = closeMenu
  let resetColor, defaultColor, menuFromKeyboard
  menu.querySelector('[data-default]').onclick = () => {
    resetColor = true
    fields.color.value = defaultColor
  }
  const requestedParts = {X: 1, Y: 1}
  function syncMenuParts(axis, sizeMm) {
    const sel = fields['div' + axis]
    const max = Math.max(0, Math.min(8, Math.floor((sizeMm - 2 * L.params.wall) / LIMITS.minCompartment) - 1))
    sel.replaceChildren(...Array.from({length: max + 1}, (_, i) => new Option(i + 1, i + 1)))
    sel.value = String(Math.min(requestedParts[axis], max + 1))
  }
  let requestedSplit
  fields.splitBin.onchange = e => { requestedSplit = e.target.value }
  function syncSplitChoices(layout) {
    const split = fields.splitBin
    split.replaceChildren(new Option('Keep as one bin', ''))
    for (const [axis, label] of [['x', 'columns'], ['y', 'rows']]) {
      for (let n = 2; splitPlan(layout, anchor, axis, n); n++) {
        split.add(new Option(n + ' ' + label + ' · ' + n + ' separate bins', axis + n))
      }
    }
    if (requestedSplit && ![...split.options].some(option => option.value === requestedSplit)) {
      const unavailable = new Option(requestedSplit.slice(1) + (requestedSplit[0] === 'x' ? ' columns' : ' rows') + ' · too small', requestedSplit)
      unavailable.disabled = true
      split.add(unavailable)
    }
    split.disabled = split.length === 1
    if (split.disabled) split.options[0].text = 'No room for another row or column'
    split.value = requestedSplit
  }
  function pendingLayout() {
    const table = spec()
    for (const axis of ['x','y']) {
      const field = fields[axis]
      const size = parseSize(field.value)
      if (Number.isFinite(size) && size !== parseSize(field.defaultValue)) {
        setSize(table, axis, size)
      }
    }
    return computeLayout({...read(),table})
  }
  for (const [axis, divAxis] of [['x', 'X'], ['y', 'Y']]) {
    fields['div' + divAxis].onchange = e => { requestedParts[divAxis] = Number(e.target.value) }
    fields[axis].oninput = () => {
      syncSplitChoices(pendingLayout())
      if (partsTool.hidden) return
      const size = parseSize(fields[axis].value) / 10
      if (Number.isFinite(size)) syncMenuParts(divAxis, size)
    }
  }
  menu.onpointerdown = e => {
    if (e.target !== menu) return
    const {left,right,top,bottom} = menu.getBoundingClientRect()
    if (e.clientX<left || e.clientX>right || e.clientY<top || e.clientY>bottom) closeMenu()
  }
  function defaultBinColor(layout, cell) {
    if (layout.params.mode === 'laser') {
      const multi = (layout.variants?.size ?? layout.variantHeights.length) > 1
      return multi && cell.row % 2 === 1 ? '#ddb57a' : '#e6c28b'
    }
    return layout.params.binColor
  }
  function openMenu(layout,cell,event,baseColor = defaultBinColor(layout, cell)) {
    if (layout.params.tablePaused) return notify('Restore the drawer size or choose Uniform grid before editing.')
    onHover?.(null)
    menuFromKeyboard = event.pointerType === 'keyboard'
    L = layout
    anchor = end = cell
    const p = L.params
    menu.querySelector('strong').textContent = 'Bin R'+(cell.row+1)+' C'+(cell.col+1)+' · '+unit()
    fields.label.value = nameOf(cell)
    defaultColor = baseColor
    resetColor = false
    fields.color.value = cell.color || defaultColor
    fields.diamondHoles.checked = !!cell.diamondHoles
    fields.diamondHoles.disabled = p.lightweight
    lockedHeight = format(cell.height)
    for (const [axis,size] of Object.entries({x:cell.binW,y:cell.binD,z:cell.height})) {
      fields[axis].value = fields[axis].defaultValue = format(size)
      setLock(axis,locked(cell,axis))
    }
    const hideParts = p.lightweight || p.mode === 'laser'
    partsTool.hidden = hideParts
    requestedParts.X = cell.divX + 1
    requestedParts.Y = cell.divY + 1
    syncMenuParts('X', cell.binW)
    syncMenuParts('Y', cell.binD)
    error.textContent = ''
    requestedSplit = ''
    syncSplitChoices(layout)
    showTool('size')
    menu.showModal()
    if (innerWidth <= 640 || event.pointerType === 'touch') {
      menu.style.left = Math.max(10, Math.round((innerWidth - menu.offsetWidth) / 2)) + 'px'
      menu.style.top = Math.max(10, Math.min(event.clientY, innerHeight - menu.offsetHeight - 10)) + 'px'
    } else {
      menu.style.left = Math.max(10,Math.min(event.clientX,innerWidth-menu.offsetWidth-10))+'px'
      menu.style.top = Math.max(10,Math.min(event.clientY,innerHeight-menu.offsetHeight-10))+'px'
    }
  }
  form.onsubmit = e => {
    e.preventDefault()
    const table = spec()
    const changed = []
    for (const axis of ['x','y','z']) {
      const field = fields[axis]
      const value = parseSize(field.value)
      const isLocked = lockButtons[axis].hasAttribute('data-pinned')
      const wasLocked = locked(anchor,axis)
      const edited = value !== parseSize(field.defaultValue)
      if (!edited && isLocked === wasLocked) continue
      if (!isLocked && (axis === 'z' || !edited)) {
        if (wasLocked) {
          unlock(table,axis)
          changed.push('unlock')
        }
        continue
      }
      changed.push(axis)
      const message = dimension(table,axis,value)
      if (!message && !isLocked) unlock(table,axis,true)
      if (message) {
        showTool('size')
        error.textContent = message
        fields[axis].select()
        keepInView()
        return
      }
    }
    if (!partsTool.hidden) {
      const dx = Number(fields.divX.value) - 1
      const dy = Number(fields.divY.value) - 1
      const stored = table.boxes.find(([x,y]) => x===anchor.col && y===anchor.row)
      if (dx !== anchor.divX || (changed.includes('x') && stored && stored[4] !== dx)) {
        changed.push('divX')
        boxFor(table)[4] = dx
      }
      if (dy !== anchor.divY || (changed.includes('y') && stored && stored[5] !== dy)) {
        changed.push('divY')
        boxFor(table)[5] = dy
      }
    }
    const key = nameKey(anchor)
    const binNames = {...read().binNames}, binColors = {...read().binColors}, binDiamondHoles = {...read().binDiamondHoles}
    const label = fields.label.value.trim()
    const color = fields.color.value
    if (label) binNames[key] = label
    else delete binNames[key]
    if (resetColor || color !== (anchor.color || defaultColor)) {
      if (color !== defaultColor) binColors[key] = color
      else delete binColors[key]
    }
    if (!L.params.lightweight) {
      if (fields.diamondHoles.checked !== L.params.diamondHoles) binDiamondHoles[key] = fields.diamondHoles.checked
      else delete binDiamondHoles[key]
    }
    const colorChanged = binColors[key] !== read().binColors?.[key]
    const holesChanged = binDiamondHoles[key] !== read().binDiamondHoles?.[key]
    const extra = {binNames,binColors,binDiamondHoles}
    const split = fields.splitBin.value
    if (split) {
      const axis = split[0]
      const layout = computeLayout({...read(),table})
      const plan = splitPlan(layout, anchor, axis, Number(split.slice(1)))
      if (!plan) {
        showTool('split')
        error.textContent = 'Choose fewer bins or increase the size before splitting.'
        keepInView()
        fields.splitBin.focus()
        return
      }
      extra.rowHeights = read().rowHeights
      splitBin(layout, anchor, table, axis, plan, extra)
      changed.push('split')
    }
    const restoreFocus = menuFromKeyboard
    closeMenu()
    if (changed.length) commit(table,changed.includes('z'),extra,colorChanged)
    else {
      const patch = {}
      if (label!==nameOf(anchor)) patch.binNames = binNames
      if (colorChanged) patch.binColors = binColors
      if (holesChanged) patch.binDiamondHoles = binDiamondHoles
      if (Object.keys(patch).length) change(patch,false,colorChanged)
    }
    if (restoreFocus && !host.hidden) find('[data-cell="'+L.cells.indexOf(anchor)+'"]')?.focus()
  }

  function editDimension(number) {
    if (!number || !number.dataset.dimension || input || L.params.tablePaused) return
    const axis = number.dataset.dimension
    const box = number.getBoundingClientRect()
    const frame = host.offsetParent.getBoundingClientRect()
    const field = document.createElement('input')
    input = field
    field.className = 'plan-input'
    field.inputMode = unit()==='in' ? 'text' : 'decimal'
    field.value = number.dataset.value
    field.setAttribute('aria-label',number.title.replace('Double-click to edit ','Edit '))
    field.style.left = Math.max(0,Math.min(frame.width-86,box.left-frame.left+box.width/2-43))+'px'
    field.style.top = box.top-frame.top+box.height/2-17+'px'
    function finish(save) {
      if (input!==field) return
      input=null
      field.remove()
      if (!save || (!edited && field.value===number.dataset.value)) return
      const table = spec()
      const error = dimension(table,axis,parseSize(field.value))
      if (error) return notify(error)
      commit(table,axis==='z')
    }
    let edited = false
    field.oninput = () => { edited = true }
    field.onblur = () => finish(true)
    field.onkeydown = e => {
      if (e.key==='Enter' || e.key==='Escape') {
        e.preventDefault()
        finish(e.key==='Enter')
      }
    }
    host.append(field)
    field.focus({preventScroll:true})
    field.select()
  }
  // Pointer capture routes a double-click to the board, even over a label.
  host.ondblclick = e => editDimension(document.elementFromPoint(e.clientX,e.clientY)?.closest('.plan-number'))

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
    nameField.disabled = !single || !!L.params.tablePaused
    nameField.value = single ? nameOf(anchor) : ''
    nameField.placeholder = single ? 'e.g. Pens' : 'Select one bin'
    const a = anchor
    button('merge').disabled = !!L.params.tablePaused || single
    button('split').disabled = !single || a.nx*a.ny===1
    const summary = find('.bin-size')
    if (single) {
      summary.replaceChildren('R'+(a.row+1)+' C'+(a.col+1)+' · Outside size ')
      dimensions(summary,a,true)
      if (a.customHeight) {
        const reset = document.createElement('button')
        reset.textContent = 'Use row height'
        reset.onclick = () => editBox(b=>{ b.length=6 })
        summary.append(' ',reset)
      }
    } else summary.textContent = group.length+' bins · Merge uses the front row height'
    find('.parts').hidden = !single || L.params.lightweight || L.params.mode === 'laser'
    for (const axis of ['X','Y']) {
      const sel = find('#parts-'+axis.toLowerCase())
      const max = a['max'+axis] ?? L.params['maxDiv'+axis]
      sel.replaceChildren(...Array.from({length:max+1},(_,i)=>new Option(i+1,i+1)))
      sel.value = a['div'+axis]+1
    }
  }

  function draw(layout) {
    if (input) {
      const old = input
      input = null
      old.remove()
    }
    L = layout
    anchor = at(anchor)
    end = at(end || anchor)
    const p = L.params
    const warning = find('.plan-warning')
    warning.hidden = !p.tablePaused && (!p.bedFit || p.bedFit.ok)
    warning.textContent = p.tablePaused ? 'Layout paused. Restore the drawer size or choose Uniform grid.'
      : 'Bins outlined in red exceed the printer size.'
    const pct = n => 100*n+'%'
    const frame = find('.drawer-frame')
    frame.style.aspectRatio = p.drawerW+' / '+p.drawerD
    frame.style.width = 'min(100%, '+(p.drawerW/p.drawerD*100)+'cqh)'
    const items = L.cells.map((c,i) => {
      const b = document.createElement('button')
      b.dataset.cell = i
      b.className = 'plan-bin'
      b.classList.toggle('oversize', !!p.bedFit && (c.binW>p.bedX || c.binD>p.bedY || c.height>p.bedZ))
      b.style.cssText = 'left:'+pct(.5+(c.x-c.binW/2)/p.drawerW)+';bottom:'+pct(.5+(c.y-c.binD/2)/p.drawerD)+
        ';width:'+pct(c.binW/p.drawerW)+';height:'+pct(c.binD/p.drawerD)+
        ';background-size:'+pct(1/(1+c.divX))+' '+pct(1/(1+c.divY))
      if (c.color) b.style.setProperty('--bin-border',c.color)
      const label = format(c.binW)+' × '+format(c.binD)
      let ariaLabel = 'Row '+(c.row+1)+', column '+(c.col+1)+' · Outside size '+label+' '+unit()+' · '+(c.divX+1)+' × '+(c.divY+1)+' compartments'
      const name = nameOf(c)
      if (name) {
        ariaLabel = name+' · '+ariaLabel
        const title = document.createElement('strong')
        title.textContent = name
        b.append(title)
      }
      for (const [axis,name] of Object.entries(axisNames)) {
        if (locked(c,axis)) ariaLabel += ' · '+name+' locked'
      }
      b.setAttribute('aria-label',ariaLabel)
      const span = document.createElement('span')
      dimensions(span,c,false)
      b.append(span)
      return b
    })
    for (const axis of ['x','y']) {
      const horizontal = axis==='x'
      const sizes = horizontal ? L.widths : L.depths
      const span = horizontal ? p.drawerW : p.drawerD
      const offset = (span-(horizontal ? L.totalW : L.totalD))/2
      for (let i=1; i<sizes.length; i++) {
        const pair = resizePair(sizes, p.table?.[lockKey(axis)], i)
        if (!pair) continue
        const grip = document.createElement('button')
        grip.dataset.axis = axis
        grip.dataset.index = i
        grip.className = 'plan-grip'
        grip.style[horizontal?'left':'bottom'] = pct((offset+sum(sizes.slice(0,i))+p.gap*(i-.5))/span)
        grip.title = 'Resize '+(horizontal?'columns ':'rows ')+(pair[0]+1)+' and '+(pair[1]+1)+' with drag or arrow keys'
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
    for (const side of ['left','right']) for (const handle of addHandles(side)) handle.disabled = p.cols>=p.maxCols
    for (const side of ['front','back']) for (const handle of addHandles(side)) handle.disabled = p.rows>=p.maxRows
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
    const sizes = t[axis]
    const pair = resizePair(sizes, t[lockKey(axis)], i)
    if (!pair) return t
    const [before, after] = pair
    const total = sizes[before]+sizes[after]
    sizes[before] = Math.max(LIMITS.minBin, Math.min(total-LIMITS.minBin,Math.round((sizes[before]+delta)*10)/10))
    sizes[after] = +(total-sizes[before]).toFixed(1)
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
  const TAP_SLOP = 8
  document.addEventListener('pointerdown', e => {
    if (drag && !drag.axis && e.pointerId !== drag.id) drag.moved = true
  }, true)
  board.onpointerdown = e => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || !e.isPrimary || drag) return
    nameField.blur()
    input?.blur()
    onHover?.(null)
    const el = document.elementFromPoint(e.clientX,e.clientY)?.closest('button')
    if (!el || el.disabled) return
    const {axis,index,cell} = el.dataset
    board.setPointerCapture(e.pointerId)
    if (axis) {
      const rect = board.getBoundingClientRect()
      drag = {...startResize(axis,index),x:e.clientX,y:e.clientY,
        scale:axis==='x'?L.params.drawerW/rect.width:L.params.drawerD/rect.height}
    } else {
      const extend = e.shiftKey || button('range').ariaPressed === 'true'
      select(L.cells[+cell],extend)
      drag = {x:e.clientX,y:e.clientY,extend,moved:false}
    }
    drag.id=e.pointerId
  }
  board.onpointermove = e => {
    if (drag?.id!==e.pointerId) {
      if (drag || e.pointerType === 'touch' || menu.open) {
        onHover?.(null)
        return
      }
      const el = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]')
      if (el && !el.disabled) onHover?.(L.cells[+el.dataset.cell], e.clientX, e.clientY)
      else onHover?.(null)
      return
    }
    if (drag.axis) {
      const {axis,i,t,scale,x,y} = drag
      const delta = (axis==='x'?e.clientX-x:y-e.clientY)*scale
      drag.next = resized(copyTable(t),axis,i,delta)
      draw(computeLayout({...read(),table:drag.next}))
    } else {
      if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>TAP_SLOP) drag.moved = true
      const el = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]')
      if (el && end!==L.cells[+el.dataset.cell]) {
        end=L.cells[+el.dataset.cell]
        drag.moved = true
        highlight()
      }
    }
  }
  board.onpointerleave = () => {
    if (!drag) onHover?.(null)
  }
  function openFromBoard(e) {
    if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur()
    flush?.()
    if (anchor) openMenu(L,anchor,e)
  }
  board.onlostpointercapture = board.onpointerup = board.onpointercancel = e => {
    if (drag?.id!==e.pointerId) return
    const current = drag
    drag = null
    if (current.axis) {
      if (current.next && e.type==='pointerup') commit(current.next)
      else if (current.next) draw(computeLayout(read()))
    } else if (e.type==='pointerup' && !current.moved && !current.extend && group.length===1 &&
        Math.hypot(e.clientX-current.x,e.clientY-current.y)<=TAP_SLOP) {
      openFromBoard(e)
    }
  }
  board.onclick = e => {
    const el = e.target.closest('[data-cell]')
    if (e.detail!==0 || !el) return
    const extend = e.shiftKey || button('range').ariaPressed === 'true'
    select(L.cells[+el.dataset.cell],extend)
    if (!extend && group.length===1) {
      const box = el.getBoundingClientRect()
      openFromBoard({clientX:box.left+box.width/2,clientY:box.top+box.height/2,pointerType:'keyboard'})
    }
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
  return {draw,selected,openMenu,closeMenu,clearHistory,clear(){ clearHistory(); anchor=end=null }}
}
