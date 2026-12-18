/*
 * PrintFit / DrawerFit — front-end controller
 */
import {
  DEFAULTS,
  PRESETS,
  BED_PRESETS,
  normalizeParams,
  computeLayout,
  buildLayoutGeometries,
  geometryToStl,
  geometryStats,
  buildMesh,
  generateLaserCutSvg,
  laserFileStem,
} from './generator.js'
import { CONFIG } from './config.js'
import { verifyLicense, getStoredLicense, storeLicense, clearStoredLicense } from './license.js'
import { zipSync, strToU8 } from 'fflate'

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const trimNum = (v) => String(Math.round(v * 10) / 10)
const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1)

/* ------------------------------- units ------------------------------- */
// Geometry, exports and file bytes stay in millimetres (slicers and lasers
// work in mm). The unit toggle only converts what is shown and typed in the
// controls; internal state is always mm so a view switch never corrupts a model.
const MM_PER_IN = 25.4
const UNITS_KEY = 'printfit:units'
let units = 'metric' // 'metric' | 'imperial'
const isImperial = () => units === 'imperial'
const unitSuffix = () => (isImperial() ? 'in' : 'mm')
// mm -> display value
const mmToU = (v) => (isImperial() ? v / MM_PER_IN : v)
// display value -> mm
const uToMm = (v) => (isImperial() ? v * MM_PER_IN : v)
// format a display value with a sensible number of decimals
function fmtU(mm) {
  const v = mmToU(mm)
  return isImperial() ? v.toFixed(3) : f1(v)
}
// format a min/max/step constraint: imperial needs enough decimals that a small
// step (e.g. 0.1 mm -> 0.004 in) does not round to zero and break an input.
function fmtConstraint(mm) {
  return isImperial() ? String(Math.round(mmToU(mm) * 1000) / 1000) : trimNum(mm)
}
function loadUnits() {
  try {
    const s = localStorage.getItem(UNITS_KEY)
    if (s === 'imperial' || s === 'metric') units = s
  } catch { /* storage unavailable */ }
}
function saveUnits() {
  try { localStorage.setItem(UNITS_KEY, units) } catch { /* storage unavailable */ }
}

const STATE_KEY = 'printfit:state:v1'
const track = (name) => {
  try {
    window.__pfTrack?.(name)
  } catch {
    /* analytics is optional */
  }
}

const ui = {
  rowHeightsOn: false,
  activePreset: null,
  mode: 'print', // page-level output mode: 'print' (3D) or 'laser'
  view: 'iso',
  sheet: 0,
}
let state = { ...DEFAULTS }
let pro = false
let proPayload = null
let viewer = null
let current = null
let rafId = 0
let pendingRefit = false
let urlTimer = 0

/* ------------------------------- state ------------------------------- */

function effectiveRaw() {
  const raw = { ...state, mode: ui.mode }
  if (!ui.rowHeightsOn) raw.rowHeights = null
  return raw
}

function markCustom() {
  ui.activePreset = null
}

function loadSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATE_KEY) || 'null')
    if (!raw || !raw.state) return null
    return raw
  } catch {
    return null
  }
}

function saveState() {
  try {
    const toSave = { mode: ui.mode, state, rowHeightsOn: ui.rowHeightsOn }
    localStorage.setItem(STATE_KEY, JSON.stringify(toSave))
  } catch {
    /* storage may be unavailable (private mode) */
  }
}

/* --------------------------- URL <-> params --------------------------- */

const QUERY_MAP = {
  bx: 'bedX', by: 'bedY', bz: 'bedZ',
  sx: 'laserSheetX', sy: 'laserSheetY', stock: 'laserStock',
  w: 'drawerW',
  d: 'drawerD',
  h: 'drawerH',
  c: 'cols',
  r: 'rows',
  g: 'gap',
  wt: 'wall',
  fl: 'floor',
  cr: 'cornerRadius',
  dx: 'divX',
  dy: 'divY',
  sc: 'scoop',
  sr: 'scoopRadius',
  cl: 'clearance',
  m: 'margin',
  rh: 'rowHeights',
}

function paramsToQuery(raw) {
  const p = normalizeParams(raw).params
  const q = new URLSearchParams({ mode: p.mode, printer: raw.printer })
  for (const [short, key] of Object.entries(QUERY_MAP)) {
    // Retain requested grid and print settings across a mode switch.
    const v = ['wall', 'floor', 'cornerRadius', 'cols', 'rows'].includes(key) ? raw[key] : p[key]
    if (key === 'rowHeights') {
      if (Array.isArray(v)) q.set(short, v.map(trimNum).join(','))
      continue
    }
    if (key === 'scoop') {
      if (v) q.set(short, '1')
      continue
    }
    if (key === 'scoopRadius') {
      // only meaningful with the scoop on
      if (p.scoop) q.set(short, trimNum(v))
      continue
    }
    const def = DEFAULTS[key]
    if (typeof v === 'number' && Number.isFinite(v) && v !== def) {
      q.set(short, String(+v.toFixed(5)))
    }
  }
  return q.toString()
}

function paramsFromQuery() {
  const q = new URLSearchParams(location.search)
  const hasAny = Object.keys(QUERY_MAP).some((k) => q.has(k))
  if (!hasAny && !q.has('mode') && !q.has('printer')) return null
  const printer = BED_PRESETS.find(b => b.id === q.get('printer'))
  // Older links omitted axes matching the previous 220 × 220 × 250 default.
  const s = printer ? { printer: printer.id, bedX: printer.x, bedY: printer.y, bedZ: printer.z }
    : q.has('printer') ? { printer: 'custom' } : { bedX: 220, bedY: 220, bedZ: 250 }
  for (const [short, key] of Object.entries(QUERY_MAP)) {
    if (!q.has(short)) continue
    const raw = q.get(short)
    if (key === 'scoop') { s.scoop = raw === '1' || raw === 'true'; continue }
    if (key === 'rowHeights') {
      const arr = raw.split(',').map((x) => parseFloat(x))
      if (arr.length && arr.every(Number.isFinite)) s.rowHeights = arr
      continue
    }
    const n = parseFloat(raw)
    if (Number.isFinite(n)) s[key] = n
  }
  return { state: s, mode: q.get('mode') }
}

function syncUrl() {
  clearTimeout(urlTimer)
  urlTimer = setTimeout(() => {
    try {
      const url = new URL(location.href)
      const q = paramsToQuery(effectiveRaw())
      url.search = q ? `?${q}` : ''
      url.hash = ''
      history.replaceState(null, '', url.toString())
    } catch {
      /* file:// or sandboxed iframe */
    }
  }, 220)
}

/* ----------------------------- rendering ----------------------------- */

function scheduleUpdate(refit = false) {
  pendingRefit = pendingRefit || refit
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const refitNow = pendingRefit
    pendingRefit = false
    runUpdate(refitNow)
  })
}

function runUpdate(refit) {
  const L = computeLayout(effectiveRaw())
  const variantGeoms = ui.mode === 'print' ? buildLayoutGeometries(L) : new Map()
  const buffers = new Map()
  const stats = new Map()
  for (const [h, g] of variantGeoms) {
    buffers.set(h, geometryToStl(g))
    stats.set(h, geometryStats(g))
  }
  current = { L, buffers, stats, variantGeoms }
  if (ui.mode === 'laser') {
    renderLaserPreview()
  } else if (viewer) {
    viewer.setLayout(L, buffers, { refit: false })
    if (refit) viewer.fitView(ui.view)
  }
  renderStats(L, stats)
  renderNotes(L)
  renderBedFitNote(L)
  syncInputs()
  syncUrl()
  saveState()
}

function previewOnly(params) {
  return !pro && !!(params.scoop || params.rowHeights)
}

function renderStats(L, stats) {
  const heights = L.variantHeights
  const stepped = heights.length > 1

  const sfx = unitSuffix()
  if (stepped) {
    $('#statEachVal').textContent = `${fmtU(L.binW)} × ${fmtU(L.binD)} ${sfx}`
    $('#statEachSub').textContent = `Heights ${L.rowHeights.map(fmtU).join(' / ')} ${sfx}, front → back`
  } else {
    $('#statEachVal').textContent = `${fmtU(L.binW)} × ${fmtU(L.binD)} × ${fmtU(heights[0])} ${sfx}`
    $('#statEachSub').textContent = 'W × D × H, sized to your drawer'
  }
  $('#statBinsVal').textContent = String(L.count)
  $('#statBinsSub').textContent = `${L.params.cols} × ${L.params.rows} grid`

  $('#statFillVal').textContent = `${(L.fill * 100).toFixed(1)}%`
  const slack = Math.min(L.slackW, L.slackD)
  $('#statFillSub').textContent = slack > 0.05 ? `${fmtU(slack)} ${unitSuffix()} spare in the grid` : 'bins fill the drawer exactly'

  const laser = ui.mode === 'laser'
  const preview = previewOnly(L.params)
  $('#fileActions').hidden = preview
  $('#previewActions').hidden = !preview
  $('#btnDownloadOne').hidden = preview || laser || L.count === 1
  $('.preview-badge').lastChild.textContent = preview ? ' Pro preview' : ' Live preview'
  if (preview) {
    const options = [L.params.rowHeights && 'stepped rows', L.params.scoop && 'finger scoops'].filter(Boolean)
    $('#previewSummary').textContent = `Previewing ${options.join(' and ')}. Remove Pro options to download for free.`
  }
  $('#materialLabel').textContent = laser ? 'Cut sheets' : 'Filament estimate'
  if (laser) {
    const { sheets, panels, error } = laserPlan()
    $('#statFilamentVal').textContent = error ? 'Check fit' : String(sheets.length)
    $('#statFilamentSub').textContent = error ? 'Review sheet settings' : `${panels.length} parts · ${fmtU(L.params.laserStock)} ${sfx} stock`
    $('#sheetFitNote').hidden = !error
    $('#sheetFitNote').textContent = error || ''
    $('#btnLaserCut').disabled = !!error
    $('#laserLabel').textContent = error ? 'Check sheet settings' : `Download ${sheets.length} SVG${sheets.length === 1 ? '' : 's'}`
    $('#laserSub').textContent = error ? 'Increase the sheet size or use smaller bins' : 'Cut sheets and assembly guide (ZIP)'
    return
  }

  const totalG = L.cells.reduce((sum, cell) => sum + stats.get(cell.height).gramsPetg, 0)
  $('#statFilamentVal').textContent = `≈ ${Math.round(totalG)} g`
  $('#statFilamentSub').textContent = `≈ ${Math.round(totalG / L.count)} g per bin · PETG`

  const allLabel = $('#downloadAllLabel')
  const allSub = $('#downloadAllSub')
  const allBtn = $('#btnDownloadAll')
  if (L.count === 1) {
    allLabel.textContent = 'Download the bin'
    allBtn.setAttribute('aria-label', 'Download the single bin as an STL')
    allSub.textContent = 'Ready to slice and print'
    allBtn.dataset.mode = 'single'
  } else {
    allLabel.textContent = `Download all ${L.count} bins`
    allBtn.setAttribute('aria-label', `Download all ${L.count} bins as a ZIP file`)
    allSub.textContent = 'Complete set as a ZIP, plus a print guide'
    allBtn.dataset.mode = 'zip'
  }
}

function renderNotes(L) {
  const host = $('#notes')
  if (!L.notes.length) {
    host.hidden = true
    host.innerHTML = ''
    return
  }
  host.hidden = false
  host.innerHTML = L.notes.map((n) => `<li>${n}</li>`).join('')
}

function renderBedFitNote(L) {
  const host = $('#bedFitNote')
  if (!host) return
  const fit = L.params.bedFit
  if (fit && !fit.ok) {
    host.hidden = false
    const bits = []
    const sfx = unitSuffix()
    if (fit.binW > fit.bedX) bits.push(`${fmtU(fit.binW)} ${sfx} wide > ${fmtU(fit.bedX)} ${sfx} bed`)
    if (fit.binD > fit.bedY) bits.push(`${fmtU(fit.binD)} ${sfx} deep > ${fmtU(fit.bedY)} ${sfx} bed`)
    if (fit.binH > fit.bedZ) bits.push(`${fmtU(fit.binH)} ${sfx} tall > ${fmtU(fit.bedZ)} ${sfx} Z bed`)
    host.textContent = bits.length ? `Bins won't fit on this printer: ${bits.join(' · ')}.` : ''
    host.hidden = bits.length === 0
  } else {
    host.hidden = true
    host.textContent = ''
  }
}

function renderBedPresets() {
  const sel = $('#bedPreset')
  if (!sel) return
  sel.replaceChildren()
  let group
  for (const b of BED_PRESETS) {
    if (group?.label !== b.brand) {
      group = document.createElement('optgroup')
      group.label = b.brand
      sel.append(group)
    }
    group.append(new Option(`${b.brand} ${b.name}`, b.id))
  }
  sel.append(new Option('Custom', 'custom'))
  sel.value = state.printer
}

function onBedPresetChange() {
  state.printer = $('#bedPreset').value
  const b = BED_PRESETS.find(b => b.id === state.printer)
  if (b) {
    Object.assign(state, { bedX: b.x, bedY: b.y, bedZ: b.z })
    syncInputs({ force: true })
  }
  scheduleUpdate()
}

/* ------------------------------ inputs ------------------------------ */

const NUM_BINDINGS = {
  drawerW: 'drawerW',
  drawerD: 'drawerD',
  drawerH: 'drawerH',
  wall: 'wall',
  floor: 'floor',
  cornerRadius: 'cornerRadius',
  clearance: 'clearance',
  margin: 'margin',
  bedX: 'bedX',
  bedY: 'bedY',
  bedZ: 'bedZ',
  sheetX: 'laserSheetX',
  sheetY: 'laserSheetY',
  sheetStock: 'laserStock',
}

function bindNumber(id, key, { refit = false } = {}) {
  const el = document.getElementById(id)
  el.addEventListener('input', () => {
    const v = parseFloat(el.value)
    if (!Number.isFinite(v)) return
    if (key.startsWith('bed')) {
      state.printer = 'custom'
      $('#bedPreset').value = 'custom'
    }
    state[key] = uToMm(v) // typed value is in the displayed unit; state stays mm
    markCustom()
    scheduleUpdate(refit)
  })
  el.addEventListener('change', () => {
    const p = normalizeParams(effectiveRaw()).params
    state[key] = p[key]
    markCustom()
    el.value = fmtU(p[key])
    scheduleUpdate(refit)
  })
}

function bindStepper(key, min, maxKey) {
  $(`#${key}Dec`).addEventListener('click', () => step(key, -1, min, maxKey))
  $(`#${key}Inc`).addEventListener('click', () => step(key, 1, min, maxKey))
}

function step(key, delta, min, maxKey) {
  const p = normalizeParams(effectiveRaw()).params
  const cur = p[key]
  const max = p[maxKey]
  const next = clamp(cur + delta, min, max)
  if (next === cur) return
  if (key === 'rows' && ui.rowHeightsOn && Array.isArray(state.rowHeights)) {
    // Keep the first and last bin heights; respace the middle rows evenly
    // between them for the new row count (front → back ramp).
    const h0 = state.rowHeights[0] ?? p.binH
    const hLast = state.rowHeights.length > 1 ? state.rowHeights[state.rowHeights.length - 1] : p.binH
    const arr = []
    for (let i = 0; i < next; i++) {
      arr.push(next > 1 ? Math.round((h0 + ((hLast - h0) * i) / (next - 1)) * 10) / 10 : h0)
    }
    state.rowHeights = arr
  }
  state[key] = next
  markCustom()
  scheduleUpdate(false)
}

function setStepper(key, value, min, max) {
  $(`#${key}Val`).textContent = String(value)
  $(`#${key}Dec`).disabled = value <= min
  $(`#${key}Inc`).disabled = value >= max
}

function onRowHeightInput() {
  const inputs = $$('#rowHeightsEditor input')
  const p = normalizeParams(effectiveRaw()).params
  state.rowHeights = inputs.map((inp) => {
    const v = parseFloat(inp.value)
    return Number.isFinite(v) ? uToMm(v) : p.binH
  })
  markCustom()
  scheduleUpdate(false)
}

function renderRowHeightsEditor(p) {
  const host = $('#rowHeightsEditor')
  if (!ui.rowHeightsOn || p.rows < 2) {
    host.hidden = true
    host.innerHTML = ''
    host.dataset.rows = ''
    return
  }
  host.hidden = false
  if (host.dataset.rows !== String(p.rows)) {
    host.dataset.rows = String(p.rows)
    host.innerHTML = ''
    for (let i = 0; i < p.rows; i++) {
      const label =
        p.rows === 2
          ? i === 0
            ? 'Front row'
            : 'Back row'
          : `Row ${i + 1}${i === 0 ? ' (front)' : i === p.rows - 1 ? ' (back)' : ''}`
      const field = document.createElement('label')
      field.className = 'rh-field'
      field.innerHTML = `<span>${label}</span><span class="input-wrap sm"><input type="number" inputmode="decimal" step="0.5" data-rh="${i}" aria-label="${label} height"><span class="unit">${unitSuffix()}</span></span>`
      host.appendChild(field)
    }
    $$('#rowHeightsEditor input').forEach((inp) => {
      inp.addEventListener('input', onRowHeightInput)
      inp.addEventListener('change', onRowHeightInput)
    })
  }
  const arr = p.rowHeights
  $$('#rowHeightsEditor input').forEach((inp) => {
    if (inp === document.activeElement) return
    inp.nextElementSibling.textContent = unitSuffix()
    inp.step = isImperial() ? '0.001' : '0.1'
    const i = +inp.dataset.rh
    const v = arr && arr[i] != null ? arr[i] : p.binH
    inp.value = fmtU(v)
  })
}

// mm min/max/step per numeric input, captured from the HTML once (it is authored
// in mm) so values and constraints can be shown in the chosen unit and restored.
const NUM_MM = {}
function captureMmConstraints() {
  for (const id of Object.keys(NUM_BINDINGS)) {
    const el = document.getElementById(id)
    if (!el) return // not ready yet
    NUM_MM[id] = {
      min: parseFloat(el.min),
      max: parseFloat(el.max),
    }
  }
}

function applyUnits() {
  const p = normalizeParams(effectiveRaw()).params
  const suffix = unitSuffix()
  $('#sheetHint').textContent = `Use the measured thickness of your stock (${fmtU(1)}–${fmtU(6)} ${suffix}). Allow ${fmtU(2)} ${suffix} around the sheet and between parts.`

  // Numeric inputs: values, constraints and the visible mm/in suffix.
  for (const [id, key] of Object.entries(NUM_BINDINGS)) {
    const el = document.getElementById(id)
    if (!el) continue
    if (NUM_MM[id]) {
      el.min = fmtConstraint(NUM_MM[id].min)
      el.max = fmtConstraint(NUM_MM[id].max)
      el.step = isImperial() ? '0.001' : '0.1'
    }
    el.value = fmtU(p[key])
    const unitSpan = el.parentElement && el.parentElement.querySelector('.unit')
    if (unitSpan) unitSpan.textContent = suffix
  }

  // Row-height editor inputs (values + suffixes).
  renderRowHeightsEditor(p)

  // Header note + bed presets re-render in the chosen unit.
  const note = $('#unitsNote')
  if (note) note.textContent = `all units in ${suffix}`
  renderBedPresets()

  // Switch button active states.
  const mBtn = $('#unitMetric')
  const iBtn = $('#unitImperial')
  if (mBtn) mBtn.classList.toggle('is-active', !isImperial())
  if (iBtn) iBtn.classList.toggle('is-active', isImperial())
  if (mBtn) mBtn.setAttribute('aria-pressed', String(!isImperial()))
  if (iBtn) iBtn.setAttribute('aria-pressed', String(isImperial()))
}

function setUnit(mode) {
  if (mode !== 'metric' && mode !== 'imperial') return
  if (units === mode) return
  units = mode
  saveUnits()
  applyUnits()
  scheduleUpdate(false)
}

function syncInputs({ force = false } = {}) {
  const p = normalizeParams(effectiveRaw()).params

  for (const [id, key] of Object.entries(NUM_BINDINGS)) {
    const el = document.getElementById(id)
    if (!el) continue
    if (!force && el === document.activeElement) continue
    el.value = fmtU(p[key])
  }

  const gapEl = $('#gap')
  if (force || gapEl !== document.activeElement) gapEl.value = String(p.gap)
  gapEl.setAttribute('aria-valuetext', `${fmtU(p.gap)} ${unitSuffix()}`)
  $('#gapOut').textContent = `${fmtU(p.gap)} ${unitSuffix()}`

  setStepper('cols', p.cols, p.minCols, p.maxCols)
  setStepper('rows', p.rows, p.minRows, p.maxRows)
  setStepper('divX', p.divX, 0, p.maxDivX)
  setStepper('divY', p.divY, 0, p.maxDivY)

  const scoopEl = $('#scoop')
  scoopEl.checked = !!p.scoop

  const rhToggle = $('#rowHeightsToggle')
  rhToggle.checked = ui.rowHeightsOn && p.rows >= 2
  rhToggle.disabled = p.rows < 2
  $('#rowHeightsHint').textContent = p.rows < 2 ? 'Needs 2+ rows' : `${p.rows} rows, front to back`

  renderRowHeightsEditor(p)

  $$('.chip').forEach((c) => c.classList.toggle('is-active', c.dataset.preset === ui.activePreset))
  document.body.classList.toggle('is-pro', pro)
}

/* ------------------------------ presets ------------------------------ */

function renderPresets() {
  const wrap = $('#presets')
  wrap.innerHTML = ''
  for (const pr of PRESETS) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'chip'
    btn.dataset.preset = pr.id
    btn.title = pr.hint
    btn.innerHTML = `<span>${pr.name}</span>${pr.pro ? '<span class="preview-hint">Preview</span>' : ''}`
    btn.addEventListener('click', () => applyPreset(pr))
    wrap.appendChild(btn)
  }
}

function applyPreset(pr) {
  const { printer, bedX, bedY, bedZ, laserSheetX, laserSheetY, laserStock } = state
  const next = { ...DEFAULTS, ...pr.values, printer, bedX, bedY, bedZ, laserSheetX, laserSheetY, laserStock }
  ui.sheet = 0
  // Ordinary presets should still be immediately downloadable for free.
  if (!pro && !pr.pro) next.scoop = false
  state = next
  if (Array.isArray(next.rowHeights)) {
    state.rowHeights = next.rowHeights.slice()
    ui.rowHeightsOn = true
  } else {
    state.rowHeights = null
    ui.rowHeightsOn = false
  }
  ui.activePreset = pr.id
  track('ev_drawer_preset')
  syncInputs({ force: true })
  runUpdate(true)
  if (pr.pro && matchMedia('(max-width: 940px)').matches) $('#canvasWrap').scrollIntoView()
}

/* ------------------------------ downloads ------------------------------ */

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

function readmeText(L) {
  const p = L.params
  const heights = L.variantHeights
  // Count how many bins of each size are needed, so the file list matches the
  // deduped ZIP (one STL per distinct size + quantity to print).
  const perHeight = new Map()
  for (const c of L.cells) perHeight.set(c.height, (perHeight.get(c.height) || 0) + 1)
  const distinctH = [...perHeight.keys()].sort((a, b) => b - a)
  const lines = [
    'PrintFit — DrawerFit',
    '====================',
    `Generated ${new Date().toISOString().slice(0, 10)} · ${CONFIG.siteUrl}`,
    '',
    'Settings',
    '--------',
    `Drawer inside: ${fmtU(p.drawerW)} × ${fmtU(p.drawerD)} × ${fmtU(p.drawerH)} ${unitSuffix()}`,
    `Grid: ${p.cols} columns × ${p.rows} rows · gap ${fmtU(p.gap)} ${unitSuffix()} · outer margin ${fmtU(p.margin)} ${unitSuffix()}`,
    `Each bin: ${fmtU(L.binW)} × ${fmtU(L.binD)} ${unitSuffix()}, ${heights.length > 1 ? 'row heights ' + L.rowHeights.map(fmtU).join(' / ') + ' ' + unitSuffix() + ' (front to back)' : fmtU(L.binH) + ' ' + unitSuffix() + ' tall'}`,
    `Wall ${fmtU(p.wall)} ${unitSuffix()} · floor ${fmtU(p.floor)} ${unitSuffix()} · corner radius ${fmtU(p.cornerRadius)} ${unitSuffix()}`, 
    `Dividers: ${p.divX} across, ${p.divY} deep · finger scoop: ${p.scoop ? 'on' : 'off'}`,
    '',
    `Files (${distinctH.length} distinct STL, ${L.cells.length} total bins)`,
    '-------',
  ]
  for (const h of distinctH) {
    const n = perHeight.get(h)
    lines.push(`- ${binFilename(L, h).replace(/\.stl$/i, '')}${n > 1 ? `-x${n}.stl (print ×${n})` : '.stl'}`)
  }
  lines.push(
    '',
    'Print tips',
    '----------',
    '- Print ONE bin first to check the fit before printing the rest.',
    '- 0.4 mm nozzle, 0.2 mm layers, 2–3 walls, 10–15% infill (grid or gyroid).',
    '- Thin walls print as solid perimeters, so the filament estimate is close to real usage.',
    '- Print as oriented: no supports needed.',
    '- The grid is sized so every bin fits your drawer with a little spare room.',
    '',
    'License: personal use. PrintFit Pro includes a commercial-use license.',
    'Questions or feedback: ' + CONFIG.repoUrl + '/issues',
    '',
  )
  return lines.join('\n')
}

function binFilename(L, height, row, col) {
  const stem = `printfit-bin-${f1(L.binW)}x${f1(L.binD)}x${f1(height)}mm`
  return row == null ? `${stem}.stl` : `${stem}-r${row + 1}c${col + 1}.stl`
}

/*
 * Build a valid multi-object 3MF package (ZIP) from a set of geom3, one object
 * per distinct bin size. Bambu Studio's native import format is 3MF, so this
 * gives Pro users a file that opens all bins directly in Bambu Studio. Uses the
 * same watertight mesh the STL path uses. `items` is an ordered array of
 * { geom, color? } — pass the distinct variants so a stepped/multi-size drawer
 * exports every shape, not just the tallest one.
 */
function meshTo3mf(items) {
  if (!Array.isArray(items)) items = [{ geom: items }]
  const num = (v) => {
    // 3MF needs plain decimal numbers (no exponent notation); keep 3 decimals.
    const s = (Math.round(v * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '')
    return s || '0'
  }
  let objsXml = ''
  let buildXml = ''
  for (let i = 0; i < items.length; i++) {
    const { verts, tris } = buildMesh(items[i].geom)
    if (!verts || !verts.length) continue
    const oid = 2 + i // resources start the material at id 1, objects at 2+
    let vertsXml = ''
    for (const [x, y, z] of verts) {
      vertsXml += `<vertex x="${num(x)}" y="${num(y)}" z="${num(z)}"/>`
    }
    let trisXml = ''
    for (const [a, b, c] of tris) {
      trisXml += `<triangle v1="${a}" v2="${b}" v3="${c}" pid="1" p1="0"/>`
    }
    objsXml += `<object id="${oid}" type="model"><mesh><vertices>${vertsXml}</vertices><triangles>${trisXml}</triangles></mesh></object>\n`
    buildXml += `<item objectid="${oid}"/>`
  }
  if (!buildXml) {
    return new Uint8Array(0)
  }
  const model = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
<resources>
<basematerials id="1"><base name="PETG" displaycolor="#3198CEFF"/></basematerials>
${objsXml}</resources>
<build>${buildXml}</build>
</model>`
  const contentTypes = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Override PartName="/3D/3dmodel.model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
</Types>`
  const rels = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`
  return zipSync(
    {
      '[Content_Types].xml': strToU8(contentTypes),
      '_rels/.rels': strToU8(rels),
      '3D/3dmodel.model': strToU8(model),
    },
    { level: 3 },
  )
}

const SLICERS = {
  bambu: { label: 'Bambu Studio', ext: '3mf', toast: '3MF ready — it opens in Bambu Studio (set Bambu Studio as your default .3mf app if prompted).' },
  prusa: { label: 'PrusaSlicer', ext: '3mf', toast: '3MF ready — it opens in PrusaSlicer (set PrusaSlicer as your default .3mf app if prompted).' },
  orca: { label: 'OrcaSlicer', ext: '3mf', toast: '3MF ready — it opens in OrcaSlicer (set OrcaSlicer as your default .3mf app if prompted).' },
}

function openInSlicer(slicer) {
  if (!pro) {
    openProModal()
    return
  }
  const meta = SLICERS[slicer]
  if (!current) return
  const { L, buffers } = current
  const heights = [...buffers.keys()].sort((a, b) => b - a)
  // Every distinct bin size, so a stepped/multi-size drawer opens as the full
  // collection in the slicer instead of only the tallest bin.
  const geoms = heights.map((h) => current.variantGeoms?.get(h)).filter(Boolean)
  if (!geoms.length) {
    showToast('Slicer export needs a generated model. Try again.')
    return
  }
  const zip = meshTo3mf(geoms.map((geom) => ({ geom })))
  if (!zip.length) {
    showToast('Slicer export failed to build. Try again.')
    return
  }
  const numVariants = geoms.length
  const name = `${binFilename(L, heights[0]).replace(/\.stl$/i, '')}-${numVariants === 1 ? 'single' : numVariants + 'sizes'}.${meta.ext}`
  downloadBlob(new Blob([zip], { type: 'model/3mf' }), name)
  track('ev_drawer_open_' + slicer)
  showToast(numVariants > 1 ? `${meta.label} 3MF ready — all ${numVariants} bin sizes included.` : meta.toast)
  closeSlicerMenu()
}

function closeSlicerMenu() {
  const btn = $('#btnSlicerCaret')
  const menu = $('#slicerMenu')
  const wrap = $('#slicerDropdown')
  if (!menu) return
  menu.hidden = true
  if (wrap) wrap.classList.remove('is-open')
  if (btn) btn.setAttribute('aria-expanded', 'false')
}

function toggleSlicerMenu() {
  const btn = $('#btnSlicerCaret')
  const menu = $('#slicerMenu')
  const wrap = $('#slicerDropdown')
  if (!menu) {
    openInSlicer('prusa')
    return
  }
  const willOpen = menu.hidden
  menu.hidden = !willOpen
  if (wrap) wrap.classList.toggle('is-open', willOpen)
  if (btn) btn.setAttribute('aria-expanded', String(willOpen))
  if (!willOpen) return
  // Move focus to the first other-slicer item.
  const first = menu.querySelector('[data-slicer]')
  if (first) first.focus()
}

function downloadSingle() {
  if (!current || ui.mode !== 'print') return
  if (previewOnly(current.L.params)) return openProModal()
  const { L, buffers } = current
  const heights = [...buffers.keys()].sort((a, b) => b - a)
  const h = heights[0] // tallest variant (or the only one)
  const blob = new Blob([buffers.get(h)], { type: 'model/stl' })
  downloadBlob(blob, binFilename(L, h))
  track('ev_drawer_single')
  showToast(`STL downloaded — ${fmtU(L.binW)} × ${fmtU(L.binD)} × ${fmtU(h)} ${unitSuffix()}.`)
}

function downloadAll() {
  if (!current || ui.mode !== 'print') return
  if (previewOnly(current.L.params)) return openProModal()
  const { L, buffers } = current
  if (L.count === 1) return downloadSingle()
  const files = {}
  // One STL per distinct bin size (multi-shape collections collapse), with a
  // count beside each so you know how many of each to print. Reading a single
  // container of N identical tall bins is wasteful and redundant otherwise.
  const perHeight = new Map()
  for (const c of L.cells) perHeight.set(c.height, (perHeight.get(c.height) || 0) + 1)
  const heights = [...perHeight.keys()].sort((a, b) => b - a)
  for (const h of heights) {
    const n = perHeight.get(h)
    files[binFilename(L, h).replace(/\.stl$/i, '') + (n > 1 ? `-x${n}.stl` : '.stl')] = new Uint8Array(buffers.get(h))
  }
  files['README.txt'] = strToU8(readmeText(L))
  const zipped = zipSync(files, { level: 3 })
  const zipName = `printfit-drawerfit-${f1(L.params.drawerW)}x${f1(L.params.drawerD)}mm-${L.params.cols}x${L.params.rows}.zip`
  downloadBlob(new Blob([zipped], { type: 'application/zip' }), zipName)
  track('ev_drawer_zip')
  showToast(`ZIP downloaded — ${heights.length} distinct STL${heights.length === 1 ? '' : 's'} + print guide.`)
}

// One plan for preview and export. runUpdate replaces current on any layout edit.
function laserPlan() {
  if (!current.laser) {
    try {
      current.laser = generateLaserCutSvg(current.L)
    } catch (err) {
      if (!(err instanceof RangeError)) throw err
      current.laser = { error: err.message }
    }
  }
  return current.laser
}

function downloadLaserCut() {
  if (!current || ui.mode !== 'laser') return
  if (previewOnly(current.L.params)) return openProModal()
  const plan = laserPlan()
  if (plan.error) return showToast(plan.error, 7000)
  const files = {}
  const { L } = current
  const p = L.params
  const index = []
  plan.sheets.forEach((sheet, i) => {
    const file = `sheet-${String(i + 1).padStart(3, '0')}-${sheet.stock}mm.svg`
    files[file] = strToU8(sheet.svg)
    index.push(file)
    for (const part of sheet.panels) {
      index.push(`  ${part.name} at (${part.x}, ${part.y}) mm${part.rotated ? ' rotated 90 degrees clockwise' : ''}`)
    }
  })
  files['README.txt'] = strToU8([
    `DrawerFit laser plan | units: ${unitSuffix()}`,
    `Drawer: ${fmtU(p.drawerW)} x ${fmtU(p.drawerD)} x ${fmtU(p.drawerH)} ${unitSuffix()}. Laser sheet: ${fmtU(p.laserSheetX)} x ${fmtU(p.laserSheetY)} ${unitSuffix()}.`,
    `Assemble ${L.count} trays, ${p.cols} across by ${p.rows} deep. Row 1 is at the front.`,
    `Each ${fmtU(L.binW)} x ${fmtU(L.binD)} ${unitSuffix()}. Heights front to back: ${L.rowHeights.map(fmtU).join(', ')} ${unitSuffix()}. Gap ${fmtU(p.gap)} ${unitSuffix()}, margin ${fmtU(p.margin)} ${unitSuffix()}.`,
    `Walls and dividers: ${fmtU(p.wall)} ${unitSuffix()} stock. Floors: ${fmtU(p.floor)} ${unitSuffix()} stock. Check actual thickness.`, 
    'Square wall joints; floor corner relief limited to half the wall thickness.',
    '',
    'Cut each numbered sheet once at 100%. All paths are closed part outlines.',
    'No kerf offset is baked in. In CAM offset OUTSIDE by half the measured kerf once.',
    'Test a mating pair on scrap before cutting all sheets. Sheet edge and part gaps: 2 mm.',
    'Laser profiles, not router toolpaths: routers need inside-corner relief and bit clearance.',
    '',
    'Group parts by row and column (r1c1 = front left). Coordinates start at the sheet top left.',
    'Dry-fit first. Interleave front/back fingers with side fingers; bottom tabs face down.',
    'Seat all four walls into matching floor sockets. Glue joints and clamp square.',
    'Long dividers run front to back with slots up; lower across dividers slots down.',
    'Space dividers evenly inside the walls; glue to the floor and walls.',
    'License: personal use. PrintFit Pro includes a commercial-use license.',
    '', ...index,
  ].join('\n'))
  downloadBlob(new Blob([zipSync(files, { level: 3 })], { type: 'application/zip' }), `${laserFileStem(L)}.zip`)
  track('ev_laser_zip')
  $('#laserSub').textContent = 'ZIP prepared · SVG files and assembly guide'
}

async function copyLink() {
  const link = new URL(location.href)
  link.search = paramsToQuery(effectiveRaw())
  link.hash = ''
  const url = link.href
  try {
    await navigator.clipboard.writeText(url)
    track('ev_drawer_copylink')
    showToast('Link copied. It reopens this exact drawer setup.')
  } catch {
    window.prompt('Copy this link:', url)
  }
}

/* ---------------------------- pro / modal ---------------------------- */

function openProModal() {
  const modal = $('#proModal')
  track('ev_pro_modal')
  refreshBuyUI()
  if (typeof modal.showModal === 'function') {
    if (!modal.open) modal.showModal()
  } else {
    modal.setAttribute('open', '')
  }
}

function closeProModal() {
  const modal = $('#proModal')
  if (modal.open) modal.close()
  else modal.removeAttribute('open')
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
  // Painted-door metrics: fire ONE event per interest selected (not a collapse),
  // plus a combined any-submit event, and store the referring channel so you can
  // segment demand by launch source / ad campaign.
  if (interests.includes('3d')) track('ev_pod_interest_3d')
  if (interests.includes('laser')) track('ev_pod_interest_laser')
  track('ev_pod_interest')
  const lead = {
    email,
    at: Date.now(),
    interests,
    source: utmSource(),
  }
  try { localStorage.setItem(POD_KEY, JSON.stringify(lead)) } catch { /* storage unavailable */ }
  $('#podForm').hidden = true
  $('#podDone').hidden = false
  showToast("You're on the list — we'll email you at launch.")
}

// Which launch channel drove this visitor (for segmenting painted-door demand).
function utmSource() {
  try {
    const s = new URLSearchParams(location.search)
    const src = s.get('utm_source')
    const cmp = s.get('utm_campaign')
    return (src ? src + (cmp ? ':' + cmp : '') : (cmp || 'direct'))
  } catch {
    return 'direct'
  }
}

function refreshBuyUI() {
  const buy = $('#buyBtn')
  const note = $('#buyNote')
  if (!buy) return
  if (CONFIG.checkoutUrl) {
    buy.href = CONFIG.checkoutUrl
    buy.innerHTML = `Get PrintFit Pro — $${CONFIG.proPrice} <span aria-hidden="true">→</span>`
    note.textContent = 'Secure checkout opens in a new tab. Your license key arrives by email — paste it below to unlock instantly.'
  } else {
    buy.href = CONFIG.earlyAccessIssueUrl
    buy.innerHTML = 'Request early access — free Pro at launch'
    note.textContent = `Checkout opens soon. Early-access requests get PrintFit Pro (normally $${CONFIG.proPrice}) free when payments go live.`
  }
}

function syncSlicerDropdown() {
  const d = $('#slicerDropdown')
  if (d) d.hidden = !pro || ui.mode === 'laser'
  closeSlicerMenu()
}

function refreshProUI() {
  document.body.classList.toggle('is-pro', pro)
  syncSlicerDropdown()
  $('#proModal').setAttribute('aria-labelledby', pro ? 'proTitleActive' : 'proTitle')
  const btn = $('#proBtn')
  btn.classList.toggle('is-pro', pro)
  $('#proBtnText').textContent = pro ? 'Pro unlocked' : 'Unlock Pro'
  $('#proInactive').hidden = pro
  $('#proActive').hidden = !pro
  if (pro) {
    $('#proEmail').textContent = proPayload?.sub || 'this browser'
    $('#proMeta').textContent = `License · ${proPayload?.plan === 'pro' ? 'Pro' : 'Pro'} · ${proPayload?.sub || ''}`
  }
  refreshBuyUI()
}

function licMsg(text, ok = false) {
  const el = $('#licenseMsg')
  el.textContent = text
  el.classList.toggle('is-ok', ok)
}

async function onLicenseSubmit(e) {
  e.preventDefault()
  const input = $('#licenseInput')
  const key = input.value.trim()
  const btn = $('#licenseApply')
  licMsg('')
  if (!key) { licMsg('Paste a license key first.'); return }
  btn.disabled = true
  const res = await verifyLicense(key)
  btn.disabled = false
  if (!res.valid) {
    licMsg(res.reason)
    return
  }
  pro = true
  proPayload = res.payload
  storeLicense(key, res.payload)
  input.value = ''
  licMsg('')
  refreshProUI()
  closeProModal()
  track('ev_pro_unlock')
  showToast(`Pro unlocked — thank you, ${res.payload.sub}!`)
  syncInputs()
  scheduleUpdate(false)
}

function removeLicense() {
  pro = false
  proPayload = null
  clearStoredLicense()
  ui.rowHeightsOn = false
  state.rowHeights = null
  state.scoop = false
  refreshProUI()
  syncInputs()
  scheduleUpdate(false)
  showToast('Pro license removed from this browser.')
}

async function restorePro() {
  const stored = getStoredLicense()
  if (!stored || !stored.key) return
  // A previously verified license (offline PF1 key or a Polar key validated online)
  // stays unlocked offline; otherwise re-verify the stored key.
  if (stored.payload && stored.payload.v === 1 && stored.payload.plan === 'pro') {
    pro = true
    proPayload = stored.payload
    return
  }
  const res = await verifyLicense(stored.key)
  if (res.valid) {
    pro = true
    proPayload = res.payload
    storeLicense(stored.key, res.payload)
  } else {
    clearStoredLicense()
  }
}

/* ------------------------------- toasts ------------------------------- */

function showToast(msg, ms = 3600) {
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

/* -------------------------------- bind -------------------------------- */

function bindControls() {
  for (const [id, key] of Object.entries(NUM_BINDINGS)) {
    bindNumber(id, key, { refit: ['drawerW', 'drawerD', 'drawerH', 'clearance', 'margin', 'bedX', 'bedY', 'bedZ', 'laserSheetX', 'laserSheetY', 'wall'].includes(key) })
  }

  const gapEl = $('#gap')
  gapEl.addEventListener('input', () => {
    const v = parseFloat(gapEl.value)
    if (!Number.isFinite(v)) return
    state.gap = v
    markCustom()
    scheduleUpdate(false)
  })

  bindStepper('cols', 1, 'maxCols')
  bindStepper('rows', 1, 'maxRows')
  bindStepper('divX', 0, 'maxDivX')
  bindStepper('divY', 0, 'maxDivY')

  const bedSel = $('#bedPreset')
  if (bedSel) bedSel.addEventListener('change', onBedPresetChange)

  const scoopEl = $('#scoop')
  scoopEl.addEventListener('change', () => {
    state.scoop = scoopEl.checked
    markCustom()
    scheduleUpdate(false)
  })

  const rhToggle = $('#rowHeightsToggle')
  rhToggle.addEventListener('change', () => {
    ui.rowHeightsOn = rhToggle.checked
    const { rows, binH, floor } = current.L.params
    // Start with a visible step, then let the user fine-tune each row.
    const front = Math.max(floor + 4, binH * 0.55)
    state.rowHeights = rhToggle.checked
      ? Array.from({ length: rows }, (_, i) => +((front + (binH - front) * i / (rows - 1)).toFixed(1)))
      : null
    markCustom()
    scheduleUpdate()
  })

  $('#unlockPreview').addEventListener('click', openProModal)
  $('#clearPreview').addEventListener('click', () => {
    state.scoop = false
    state.rowHeights = null
    ui.rowHeightsOn = false
    markCustom()
    runUpdate(false)
    $(ui.mode === 'print' ? '#btnDownloadAll' : '#btnLaserCut').focus()
  })

  $('#btnDownloadAll').addEventListener('click', () => {
    if ($('#btnDownloadAll').dataset.mode === 'single') downloadSingle()
    else downloadAll()
  })
  $('#btnDownloadOne').addEventListener('click', downloadSingle)
  $('#btnLaserCut')?.addEventListener('click', downloadLaserCut)
  initLaserPicker()
  $('#btnOpenBambu').addEventListener('click', () => openInSlicer('bambu'))
  $('#btnSlicerCaret').addEventListener('click', toggleSlicerMenu)
  $$('#slicerMenu [data-slicer]').forEach((item) =>
    item.addEventListener('click', () => openInSlicer(item.dataset.slicer)),
  )
  // Close the slicer menu when clicking elsewhere or pressing Escape.
  document.addEventListener('click', (e) => {
    if (e.target.closest('#slicerDropdown')) return
    closeSlicerMenu()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSlicerMenu()
  })
  $('#btnCopyLink').addEventListener('click', copyLink)

  $('#viewIso').addEventListener('click', () => setView('iso'))
  $('#viewTop').addEventListener('click', () => setView('top'))
  $('#viewReset').addEventListener('click', () => setView('iso'))
  $('#viewLaser').addEventListener('click', () => setView('sheets'))

  // Page-level output-mode toggle (3D print vs Laser cut).
  $('#modePrint').addEventListener('click', () => setMode('print'))
  $('#modeLaser').addEventListener('click', () => setMode('laser'))

  // Unit toggle (metric mm vs imperial in).
  const unitMetric = $('#unitMetric')
  const unitImperial = $('#unitImperial')
  if (unitMetric) unitMetric.addEventListener('click', () => setUnit('metric'))
  if (unitImperial) unitImperial.addEventListener('click', () => setUnit('imperial'))

  $('#proBtn').addEventListener('click', openProModal)
  $('#buyBtn').addEventListener('click', () => track('ev_pro_buy_click'))
  $('#proClose').addEventListener('click', closeProModal)
  $('#proModal').addEventListener('click', (e) => {
    if (e.target === $('#proModal')) closeProModal()
  })
  $('#btnPOD').addEventListener('click', openPOD)
  $('#podClose').addEventListener('click', closePOD)
  $('#podDoneClose').addEventListener('click', closePOD)
  $('#podModal').addEventListener('click', (e) => {
    if (e.target === $('#podModal')) closePOD()
  })
  $('#podSignup').addEventListener('submit', onPodSignup)
  $('#licForm').addEventListener('submit', onLicenseSubmit)
  $('#proRemove').addEventListener('click', removeLicense)

  // Footer / inline links from config
  $$('[data-repo-link]').forEach((a) => { a.href = CONFIG.repoUrl })
  $$('[data-issues-link]').forEach((a) => { a.href = `${CONFIG.repoUrl}/issues` })
  $('#year').textContent = String(new Date().getFullYear())
}

function syncViewButtons() {
  const view = ui.view
  for (const [id, name] of [['viewIso', 'iso'], ['viewTop', 'top'], ['viewLaser', 'sheets']]) {
    const button = document.getElementById(id)
    button.classList.toggle('is-active', view === name)
    button.setAttribute('aria-pressed', String(view === name))
  }
}

function setView(view) {
  ui.view = view
  syncViewButtons()
  if (ui.mode === 'laser') renderLaserPreview()
  else viewer?.fitView(view)
}

function initLaserPicker() {
  const picker = document.createElement('div')
  picker.id = 'laserPicker'
  picker.hidden = true
  picker.innerHTML = `<button type="button" aria-label="Previous sheet">‹</button>
    <select aria-label="Laser sheet"></select>
    <button type="button" aria-label="Next sheet">›</button>
    <span role="status"></span>`
  $('#canvasWrap').append(picker)
  const select = picker.querySelector('select')
  select.onchange = () => showLaserSheet(select.selectedIndex)
  picker.firstElementChild.onclick = () => showLaserSheet(select.selectedIndex - 1)
  select.nextElementSibling.onclick = () => showLaserSheet(select.selectedIndex + 1)
}

function renderLaserPreview() {
  const host = $('#laserPreview')
  host.classList.toggle('has-sheets', ui.view === 'sheets')
  $('#laserPicker').hidden = ui.view !== 'sheets'
  if (ui.view === 'sheets') {
    const { sheets } = laserPlan()
    const select = $('#laserPicker select')
    select.replaceChildren(...(sheets || []).map((sheet, i) =>
      new Option(`Sheet ${i + 1} of ${sheets.length} · ${fmtU(sheet.stock)} ${unitSuffix()} stock`)))
    showLaserSheet(ui.sheet)
    return
  }

  const { params: p, cells, binW, binD } = current.L
  const w = binW - 2 * p.wall, d = binD - 2 * p.wall
  const bins = cells.map(({ x, y, row, col }) => {
    const lines = []
    for (let i = 1; i <= p.divX; i++) lines.push(`M${w * i / (p.divX + 1)} 0v${d}`)
    for (let i = 1; i <= p.divY; i++) lines.push(`M0 ${d * i / (p.divY + 1)}h${w}`)
    return `<g transform="translate(${x - w / 2} ${-y - d / 2})">
      <title>Row ${row + 1}, column ${col + 1}</title>
      <rect x="${-p.wall / 2}" y="${-p.wall / 2}" width="${w + p.wall}" height="${d + p.wall}"/>
      <path d="${lines.join(' ')}"/></g>`
  })
  host.innerHTML = `<svg role="img" aria-label="Drawer layout, front at bottom" viewBox="${-p.drawerW / 2} ${-p.drawerD / 2} ${p.drawerW} ${p.drawerD}"
    stroke="#f1d2a5" stroke-width="${p.wall}" fill="#57477f">${bins.join('')}</svg>`
}

function showLaserSheet(index) {
  const picker = $('#laserPicker')
  const select = picker.querySelector('select')
  const host = $('#laserPreview')
  const { sheets, error } = laserPlan()
  picker.classList.toggle('laser-error', !!error)
  if (error) {
    host.replaceChildren()
    picker.lastElementChild.textContent = error
    return
  }
  ui.sheet = clamp(index, 0, sheets.length - 1)
  select.selectedIndex = ui.sheet
  picker.firstElementChild.disabled = ui.sheet === 0
  select.nextElementSibling.disabled = ui.sheet === sheets.length - 1
  const sheet = sheets[ui.sheet]
  // Render the exported paths directly. Labels exist only in the preview.
  host.innerHTML = sheet.svg
  const svg = host.firstElementChild
  svg.classList.add('sheet')
  const background = document.createElementNS(svg.namespaceURI, 'rect')
  background.setAttribute('width', sheet.width)
  background.setAttribute('height', sheet.height)
  background.setAttribute('fill', '#354267')
  background.setAttribute('stroke', 'none')
  svg.prepend(background)
  svg.setAttribute('aria-label', select.value)
  const font = Math.max(sheet.width / svg.clientWidth, sheet.height / svg.clientHeight) * 11
  $$('path', svg).forEach((path, i) => {
    const part = sheet.panels[i]
    const title = document.createElementNS(svg.namespaceURI, 'title')
    title.textContent = part.name
    path.append(title)
    if (Math.max(part.w, part.h) < font * (part.name.length * 0.62 + 1) || Math.min(part.w, part.h) < font * 3) return
    const label = document.createElementNS(svg.namespaceURI, 'text')
    label.textContent = part.name
    label.setAttribute('font-size', font)
    label.setAttribute('transform', `translate(${part.x + part.w / 2} ${part.y + part.h / 2}) rotate(${part.h > part.w ? 90 : 0})`)
    svg.append(label)
  })
  picker.lastElementChild.textContent = `${fmtU(sheet.width)} × ${fmtU(sheet.height)} ${unitSuffix()} · ${sheet.panels.length} part${sheet.panels.length === 1 ? '' : 's'}`
}

function setMode(mode) {
  if (document.body.dataset.mode === mode) return
  const laser = mode === 'laser'
  $('#viewTop').textContent = laser ? 'Drawer' : 'Top'
  ui.mode = mode
  ui.view = laser ? 'sheets' : 'iso'
  document.body.dataset.mode = mode
  for (const kind of ['print', 'laser']) {
    $$('[data-' + kind + ']').forEach(el => { el.hidden = kind !== mode })
    const button = $(kind === 'print' ? '#modePrint' : '#modeLaser')
    button.classList.toggle('is-active', mode === kind)
    button.setAttribute('aria-pressed', String(mode === kind))
  }
  $('#laserPicker').hidden = !laser
  syncSlicerDropdown()
  runUpdate(true)
  syncViewButtons()
  if (!laser) loadViewer()
}

let viewerStarted = false
async function loadViewer() {
  if (viewerStarted) return
  viewerStarted = true
  try {
    const { Viewer } = await import('./viewer.js')
    const v = new Viewer($('#viewer'))
    if (v.available) {
      viewer = v
      if (ui.mode === 'print') {
        v.setLayout(current.L, current.buffers, { refit: false })
        v.fitView(ui.view)
      }
      return
    }
  } catch (err) {
    console.warn('3D preview unavailable', err)
  }
  $('#canvasWrap').classList.add('no-webgl')
  $('#viewerFallback').hidden = false
}

async function init() {
  const entry = new URLSearchParams(location.search)
  const purchaseSuccess = entry.get('pro') === 'success'
  await restorePro()

  const fromUrl = paramsFromQuery()
  const saved = fromUrl || loadSaved()
  if (saved) {
    state = { ...DEFAULTS, ...saved.state }
    const matches = BED_PRESETS.filter(b => b.x === state.bedX && b.y === state.bedY && b.z === state.bedZ)
    const selected = saved.state.printer
    state.printer = (selected ? matches.find(b => b.id === selected) : matches[0])?.id || 'custom'
    ui.mode = saved.mode === 'laser' ? 'laser' : 'print'
    ui.rowHeightsOn = !!(fromUrl ? state.rowHeights : saved.rowHeightsOn)
  }

  renderPresets()
  loadUnits()
  captureMmConstraints()
  bindControls()
  refreshProUI()
  refreshBuyUI()
  applyUnits()
  syncInputs({ force: true })
  setMode(ui.mode)

  if (purchaseSuccess) {
    if (pro) {
      showToast('Pro is already unlocked on this browser. Thank you!')
    } else {
      openProModal()
      licMsg('Purchase complete! Paste the license key from your receipt email to unlock Pro.', true)
    }
  }


  // expose a tiny hook for debugging / tests
  window.__printfit = {
    get current() { return current },
    get state() { return state },
    get pro() { return pro },
    get viewer() { return viewer },
    runUpdate,
  }
}

if (document.body.dataset.tool === 'skadis') {
  import('./skadis/main.js').then((m) => m.init())
} else {
  init()
}
