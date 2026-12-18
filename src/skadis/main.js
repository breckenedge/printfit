/*
 * PrintFit / SkådisFit — page controller for the IKEA SKÅDIS generator
 * (J-hook mode and Shelf mode).
 */
import {
  DEFAULTS,
  PRESETS,
  normalizeParams,
  buildSkadisHook,
  buildSkadisStl,
  hookFilename,
  SHELF_DEFAULTS,
  SHELF_PRESETS,
  normalizeShelfParams,
  buildSkadisShelf,
  buildSkadisShelfStl,
  shelfFilename,
  BUCKET_DEFAULTS,
  BUCKET_PRESETS,
  normalizeBucketParams,
  buildSkadisBucket,
  buildSkadisBucketStl,
  bucketFilename,
  SKADIS,
} from './generator.js'
import { geometryToStl } from '../generator.js'

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const trimNum = (v) => String(Math.round(v * 10) / 10)

const HOOK_FIELDS = [
  ['width', 'width'],
  ['projection', 'projection'],
  ['armThickness', 'armThickness'],
  ['tipRise', 'tipRise'],
  ['tipThickness', 'tipThickness'],
  ['brace', 'brace'],
]
const SHELF_FIELDS = [
  ['sWidth', 'width'],
  ['sDepth', 'depth'],
  ['sShelfTop', 'shelfTop'],
  ['sFloorT', 'floorThickness'],
  ['sLipH', 'lipHeight'],
  ['sLipT', 'lipThickness'],
  ['sBrace', 'brace'],
]
const HOOK_QUERY = { w: 'width', p: 'projection', a: 'armThickness', r: 'tipRise', t: 'tipThickness', b: 'brace' }
const SHELF_QUERY = { w: 'width', d: 'depth', h: 'shelfTop', f: 'floorThickness', l: 'lipHeight', lt: 'lipThickness', b: 'brace' }
const BUCKET_FIELDS = [
  ['bWidth', 'width'],
  ['bDepth', 'depth'],
  ['bHeight', 'height'],
  ['bFloorT', 'floorThickness'],
  ['bWallT', 'wallThickness'],
  ['bFrontLip', 'frontLip'],
  ['bScallop', 'scallop'],
]
const BUCKET_QUERY = { bw: 'width', bd: 'depth', bh: 'height', bf: 'floorThickness', bt: 'wallThickness', bl: 'frontLip', bc: 'scallop' }
const STORAGE = 'printfit:skadis:v2'
const track = (name) => {
  try {
    window.__pfTrack?.(name)
  } catch {
    /* analytics is optional */
  }
}

let state = { type: 'hook', hook: { ...DEFAULTS }, shelf: { ...SHELF_DEFAULTS }, bucket: { ...BUCKET_DEFAULTS } }
let activePreset = { hook: null, shelf: null, bucket: null }
let viewer = null
let current = null
let rafId = 0
let pendingRefit = false
let urlTimer = 0

function showToast(msg, ms = 3200) {
  const host = $('#toasts')
  if (!host) return
  const el = document.createElement('div')
  el.className = 'toast'
  el.setAttribute('role', 'status')
  el.textContent = msg
  host.appendChild(el)
  requestAnimationFrame(() => el.classList.add('is-in'))
  setTimeout(() => {
    el.classList.remove('is-in')
    setTimeout(() => el.remove(), 300)
  }, ms)
}

/* ---------------------- print-on-demand (false door) ---------------------- */

const POD_KEY = 'printfit:podInterest:v2'

function openPOD() {
  const modal = $('#podModal')
  if (!modal) return
  track('ev_pod_modal')
  if (hasPODInterest()) {
    $('#podForm').hidden = true
    $('#podDone').hidden = false
  } else {
    $('#podForm').hidden = false
    $('#podDone').hidden = true
    $('#podMsg').textContent = ''
    setTimeout(() => $('#podEmail')?.focus(), 50)
  }
  if (typeof modal.showModal === 'function') {
    if (!modal.open) modal.showModal()
  } else {
    modal.setAttribute('open', '')
  }
}

function closePOD() {
  const modal = $('#podModal')
  if (!modal) return
  if (modal.open) modal.close()
  else modal.removeAttribute('open')
}

function hasPODInterest() {
  try { return !!localStorage.getItem(POD_KEY) } catch { return false }
}

function onPodSignup(e) {
  e.preventDefault()
  const input = $('#podEmail')
  const msg = $('#podMsg')
  const email = (input.value || '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please enter a valid email address.'
    msg.className = 'pod-msg is-error'
    input.focus()
    return
  }
  const interests = []
  if ($('#podInterest3d')?.checked) interests.push('3d')
  if ($('#podInterestLaser')?.checked) interests.push('laser')
  try { localStorage.setItem(POD_KEY, JSON.stringify({ email, at: Date.now(), interests })) } catch { /* storage unavailable */ }
  track(interests.includes('laser') ? 'ev_pod_interest_laser' : 'ev_pod_interest')
  $('#podForm').hidden = true
  $('#podDone').hidden = false
  showToast("You're on the list — we'll email you at launch.")
}

function currentQuery() {
  const q = new URLSearchParams()
  if (state.type === 'bucket') {
    q.set('type', 'bucket')
    const { params } = normalizeBucketParams(state.bucket)
    for (const [short, key] of Object.entries(BUCKET_QUERY)) {
      if (Math.abs(params[key] - BUCKET_DEFAULTS[key]) > 0.049) q.set(short, trimNum(params[key]))
    }
  } else if (state.type === 'shelf') {
    q.set('type', 'shelf')
    const { params } = normalizeShelfParams(state.shelf)
    for (const [short, key] of Object.entries(SHELF_QUERY)) {
      if (Math.abs(params[key] - SHELF_DEFAULTS[key]) > 0.049) q.set(short, trimNum(params[key]))
    }
  } else {
    const { params } = normalizeParams(state.hook)
    for (const [short, key] of Object.entries(HOOK_QUERY)) {
      if (Math.abs(params[key] - DEFAULTS[key]) > 0.049) q.set(short, trimNum(params[key]))
    }
  }
  return q.toString()
}

function syncUrl() {
  clearTimeout(urlTimer)
  urlTimer = setTimeout(() => {
    try {
      const url = new URL(location.href)
      url.search = currentQuery()
      url.hash = ''
      history.replaceState(null, '', url.toString())
    } catch {
      /* file:// or sandboxed */
    }
  }, 200)
}

function readMap(q, map, defaults) {
  const s = {}
  for (const [short, key] of Object.entries(map)) {
    const v = parseFloat(q.get(short))
    if (Number.isFinite(v)) s[key] = v
  }
  return { ...defaults, ...s }
}

function readEntry() {
  const q = new URLSearchParams(location.search)
  if (q.get('type') === 'bucket' || ['bw', 'bd', 'bh', 'bf', 'bt', 'bl', 'bc'].some((k) => q.has(k))) {
    return { type: 'bucket', bucket: readMap(q, BUCKET_QUERY, BUCKET_DEFAULTS) }
  }
  if (q.get('type') === 'shelf' || ['d', 'h', 'f', 'l', 'lt'].some((k) => q.has(k))) {
    return { type: 'shelf', shelf: readMap(q, SHELF_QUERY, SHELF_DEFAULTS) }
  }
  if (Object.keys(HOOK_QUERY).some((k) => q.has(k))) {
    return { type: 'hook', hook: readMap(q, HOOK_QUERY, DEFAULTS) }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) || 'null')
    if (saved && saved.hook && saved.shelf) return saved
  } catch {
    /* ignore */
  }
  // Legacy v1 value: a bare hook-params object
  try {
    const legacy = JSON.parse(localStorage.getItem('printfit:skadis:v1') || 'null')
    if (legacy && typeof legacy.width === 'number') return { type: 'hook', hook: { ...DEFAULTS, ...legacy } }
  } catch {
    /* ignore */
  }
  return null
}

function saveState() {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

function renderPresets() {
  const build = (host, list, type) => {
    host.innerHTML = ''
    for (const pr of list) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'chip'
      btn.dataset.preset = pr.id
      btn.title = pr.hint
      btn.innerHTML = `<span>${pr.name}</span>`
      btn.addEventListener('click', () => {
        state[type] = { ...defaultsFor(type), ...pr.values }
        activePreset[type] = pr.id
        track('ev_skadisfit_preset')
        runUpdate(true)
      })
      host.appendChild(btn)
    }
  }
  const defaultsFor = (type) => (type === 'shelf' ? SHELF_DEFAULTS : type === 'bucket' ? BUCKET_DEFAULTS : DEFAULTS)
  build($('#hookPresets'), PRESETS, 'hook')
  build($('#shelfPresets'), SHELF_PRESETS, 'shelf')
  build($('#bucketPresets'), BUCKET_PRESETS, 'bucket')
}

function renderStats() {
  const p = current.params
  $('#stPegsVal').textContent = `${p.pegs} peg${p.pegs > 1 ? 's' : ''}`
  $('#stPegsSub').textContent = p.pegs > 1 ? '40 mm apart in one slot row' : 'fits one 5 × 15 mm slot'
  const g = current.out?.stats?.gramsPetg || 0
  $('#stFilVal').textContent = `≈ ${Math.max(1, Math.round(g))} g`
  $('#stFilSub').textContent = 'PETG, solid estimate'

  if (current.type === 'bucket') {
    $('#stSizeLabel').textContent = 'Bucket'
    $('#stSizeVal').textContent = `${trimNum(p.depth)} mm deep`
    $('#stSizeSub').textContent = `${trimNum(p.width)} mm wide · ${trimNum(p.height)} mm tall` + (p.frontLip > 0.05 ? ` · ${trimNum(p.frontLip)} mm front lip` : '') + (p.scallop > 0.05 ? ` · ${trimNum(p.scallop)} mm scoop` : '')
    $('#stPrintVal').textContent = `${trimNum(p.depth + SKADIS.plateT + SKADIS.gap + SKADIS.lipT)} × ${trimNum(p.height + p.frontLip)} mm`
    $('#stPrintSub').textContent = `full side face sits flat, ${trimNum(p.width)} mm tall · no supports`
  } else if (current.type === 'shelf') {
    $('#stSizeLabel').textContent = 'Shelf'
    $('#stSizeVal').textContent = `${trimNum(p.depth)} mm deep`
    $('#stSizeSub').textContent = `${trimNum(p.width)} mm wide · top at ${trimNum(p.shelfTop)} mm` + (p.lipHeight > 0.05 ? ` · ${trimNum(p.lipHeight)} mm lip` : '')
    $('#stPrintVal').textContent = `${trimNum(p.depth + SKADIS.plateT + SKADIS.gap + SKADIS.lipT)} × ${trimNum(p.shelfTop + p.lipHeight)} mm`
    $('#stPrintSub').textContent = `full side face sits flat, ${trimNum(p.width)} mm tall · no supports`
  } else {
    $('#stSizeLabel').textContent = 'Arm'
    $('#stSizeVal').textContent = `${trimNum(p.projection)} mm reach`
    $('#stSizeSub').textContent = `${trimNum(p.armThickness)} mm thick · tip rises ${trimNum(p.tipRise)} mm`
    $('#stPrintVal').textContent = `${trimNum(p.projection + SKADIS.plateT + SKADIS.gap + SKADIS.lipT)} × ${SKADIS.plateH} mm`
    $('#stPrintSub').textContent = `full side face sits flat, ${trimNum(p.width)} mm tall · no supports`
  }

  const host = $('#skNotes')
  if (!current.notes.length) {
    host.hidden = true
    host.innerHTML = ''
  } else {
    host.hidden = false
    host.innerHTML = current.notes.map((n) => `<li>${n}</li>`).join('')
  }
}

function syncInputs() {
  const p = current.params
  const isShelf = state.type === 'shelf'
  const isBucket = state.type === 'bucket'
  const fields = isShelf ? SHELF_FIELDS : isBucket ? BUCKET_FIELDS : HOOK_FIELDS
  for (const [id, key] of fields) {
    const el = document.getElementById(id)
    if (!el || el === document.activeElement) continue
    el.value = trimNum(p[key])
  }
  // Panes, presets and type buttons
  $('#hookPane').hidden = isShelf || isBucket
  $('#shelfPane').hidden = !isShelf
  $('#bucketPane').hidden = !isBucket
  $('#hookPresets').hidden = isShelf || isBucket
  $('#shelfPresets').hidden = !isShelf
  $('#bucketPresets').hidden = !isBucket
  $('#typeHook').classList.toggle('is-active', !isShelf && !isBucket)
  $('#typeShelf').classList.toggle('is-active', isShelf)
  $('#typeBucket').classList.toggle('is-active', isBucket)
  $('#typeHook').setAttribute('aria-pressed', String(!isShelf && !isBucket))
  $('#typeShelf').setAttribute('aria-pressed', String(isShelf))
  $('#typeBucket').setAttribute('aria-pressed', String(isBucket))
  const activeHost = isShelf ? $('#shelfPresets') : isBucket ? $('#bucketPresets') : $('#hookPresets')
  $$('.chip', activeHost).forEach((c) => c.classList.toggle('is-active', c.dataset.preset === activePreset[state.type]))
  // Page copy that follows the mode
  if (isBucket) {
    $('#printNote').innerHTML = '<strong>Printing:</strong> the STL is pre-rotated so the full side face sits flat on the bed — print as oriented, without supports. Use 4 perimeters and 20–25% infill; add 3+ perimeters or PETG for heavier loads.'
  } else if (isShelf) {
    $('#printNote').innerHTML = '<strong>Printing:</strong> the STL is pre-rotated so the full side face sits flat on the bed — print as oriented, without supports. Use 4 perimeters and 20–25% infill; add perimeters or PETG for heavier loads.'
  } else {
    $('#printNote').innerHTML = '<strong>Printing:</strong> the STL is pre-rotated so the full side face sits flat on the bed — print as oriented, without supports. 0.4&nbsp;mm nozzle, 0.2&nbsp;mm layers, 3 perimeters, 10–15% infill (more for heavy loads).'
  }
}

function scheduleUpdate(refit = false) {
  pendingRefit = pendingRefit || refit
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const r = pendingRefit
    pendingRefit = false
    runUpdate(r)
  })
}

function runUpdate(refit) {
  let params, notes, mounted, out, filename
  if (state.type === 'bucket') {
    const r = normalizeBucketParams(state.bucket)
    params = r.params
    notes = r.notes
    mounted = buildSkadisBucket(params)
    out = buildSkadisBucketStl(params)
    filename = bucketFilename(params)
  } else if (state.type === 'shelf') {
    const r = normalizeShelfParams(state.shelf)
    params = r.params
    notes = r.notes
    mounted = buildSkadisShelf(params)
    out = buildSkadisShelfStl(params)
    filename = shelfFilename(params)
  } else {
    const r = normalizeParams(state.hook)
    params = r.params
    notes = r.notes
    mounted = buildSkadisHook(params)
    out = buildSkadisStl(params)
    filename = hookFilename(params)
  }
  current = { type: state.type, params, notes, out, filename, mountedBuffer: geometryToStl(mounted) }
  if (viewer && viewer.available) viewer.setStl(current.mountedBuffer, { refit: !!refit })
  renderStats()
  syncInputs()
  syncUrl()
  saveState()
}

function bindNumber(elId, group, key) {
  const el = document.getElementById(elId)
  el.addEventListener('input', () => {
    const v = parseFloat(el.value)
    if (!Number.isFinite(v)) return
    state[group][key] = v
    activePreset[group] = null
    scheduleUpdate(false)
  })
  el.addEventListener('change', () => {
    const { params } = group === 'bucket' ? normalizeBucketParams(state.bucket) : group === 'shelf' ? normalizeShelfParams(state.shelf) : normalizeParams(state.hook)
    state[group][key] = params[key]
    activePreset[group] = null
    el.value = trimNum(params[key])
    scheduleUpdate(false)
  })
}

function downloadStl() {
  if (!current) return
  const blob = new Blob([current.out.buffer], { type: 'model/stl' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = current.filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
  track(current.type === 'bucket' ? 'ev_skadisfit_download_bucket' : current.type === 'shelf' ? 'ev_skadisfit_download_shelf' : 'ev_skadisfit_download_hook')
  showToast(`STL downloaded — ${current.filename}`)
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href)
    track('ev_skadisfit_copylink')
    showToast('Link copied. It reopens this exact setup.')
  } catch {
    window.prompt('Copy this link:', location.href)
  }
}

async function loadViewer() {
  try {
    const { HookViewer } = await import('./viewer.js')
    const v = new HookViewer($('#hookViewer'))
    if (!v.available) {
      $('#canvasWrap').classList.add('no-webgl')
      $('#viewerFallback').hidden = false
      return
    }
    viewer = v
    if (current) v.setStl(current.mountedBuffer, { refit: true })
  } catch (err) {
    $('#canvasWrap').classList.add('no-webgl')
    $('#viewerFallback').hidden = false
  }
}

export function init() {
  const entry = readEntry()
  if (entry) {
    state = {
      type: entry.type === 'bucket' ? 'bucket' : entry.type === 'shelf' ? 'shelf' : 'hook',
      hook: { ...DEFAULTS, ...(entry.hook || {}) },
      shelf: { ...SHELF_DEFAULTS, ...(entry.shelf || {}) },
      bucket: { ...BUCKET_DEFAULTS, ...(entry.bucket || {}) },
    }
  }

  renderPresets()
  for (const [id, key] of HOOK_FIELDS) bindNumber(id, 'hook', key)
  for (const [id, key] of SHELF_FIELDS) bindNumber(id, 'shelf', key)
  for (const [id, key] of BUCKET_FIELDS) bindNumber(id, 'bucket', key)
  $('#typeHook').addEventListener('click', () => {
    if (state.type === 'hook') return
    state.type = 'hook'
    runUpdate(true)
  })
  $('#typeShelf').addEventListener('click', () => {
    if (state.type === 'shelf') return
    state.type = 'shelf'
    track('ev_skadisfit_shelf_switch')
    runUpdate(true)
  })
  $('#typeBucket').addEventListener('click', () => {
    if (state.type === 'bucket') return
    state.type = 'bucket'
    track('ev_skadisfit_bucket_switch')
    runUpdate(true)
  })
  $('#btnDownload').addEventListener('click', downloadStl)
  $('#btnCopyLink').addEventListener('click', copyLink)
  $('#btnPOD')?.addEventListener('click', openPOD)
  $('#podClose')?.addEventListener('click', closePOD)
  $('#podDoneClose')?.addEventListener('click', closePOD)
  $('#podModal')?.addEventListener('click', (e) => {
    if (e.target === $('#podModal')) closePOD()
  })
  $('#podSignup')?.addEventListener('submit', onPodSignup)
  $('#viewReset').addEventListener('click', () => viewer && viewer.available && viewer.fitView())
  $('#year').textContent = String(new Date().getFullYear())

  runUpdate(true)
  loadViewer()

  window.__skadis = {
    get current() { return current },
    get state() { return state },
    runUpdate,
  }
}
