import { parseInches } from './inches.js'
import { laserPartsFit } from './laser.js'
import {
  DEFAULTS,
  PRESETS,
  BED_PRESETS,
  normalizeParams,
  computeLayout,
  buildLayoutGeometries,
  geometryToStl,
  geometryStats,
  VASE_PROFILES,
  generateLaserCutSvg,
  laserFileStem,
  laserVariantParts,
} from './generator.js'
import { recordInterest } from './pro-interest.js'
import { planParts } from './split-bin.js'
import { meshTo3mf, partsTo3mf, vaseProject } from './three-mf.js'
import { bindPhoto } from './photo-dialog.js'
import { copyTable, createEditor } from './table-editor.js'
import { CONFIG } from './config.js'
import { startCloud, mountCloud, changedCloud, detachCloud, disconnectCloud, refreshCloud, topDownPreview } from './cloud.js'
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
// Prefer the device's time zone over language (many metric users browse in en-US).
// Only use an explicit locale region when the zone gives no geographic hint.
function regionalUnits() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone?.startsWith('US/') || zone === 'Pacific/Honolulu') return 'imperial'
    if (zone?.startsWith('America/')) {
      const city = zone.slice('America/'.length)
      const usZones = [
        'New_York', 'Detroit', 'Chicago', 'Denver', 'Boise', 'Phoenix', 'Los_Angeles',
        'Anchorage', 'Juneau', 'Sitka', 'Metlakatla', 'Yakutat', 'Nome', 'Adak',
        'Indianapolis', 'Louisville', 'Knox_IN', 'Shiprock', 'Atka',
      ]
      return usZones.includes(city) || /^(Indiana|Kentucky|North_Dakota)\//.test(city)
        ? 'imperial' : 'metric'
    }
    if (zone?.includes('/') && !zone.startsWith('Etc/')) return 'metric'
  } catch { /* try the browser locale */ }
  try {
    return new Intl.Locale(navigator.language).region === 'US' ? 'imperial' : 'metric'
  } catch { return 'metric' }
}

function loadUnits() {
  try {
    const s = localStorage.getItem(UNITS_KEY)
    if (s === 'imperial' || s === 'metric') {
      units = s
      return
    }
  } catch { /* storage unavailable */ }
  units = regionalUnits()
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
let editor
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
  split: 'split', vase: 'lightweight', dh: 'diamondHoles', nozzle: 'nozzle',
  bx: 'bedX', by: 'bedY', bz: 'bedZ',
  sx: 'laserSheetX', sy: 'laserSheetY', stock: 'laserStock', ls: 'laserStyle',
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
  color: 'binColor',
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
    const v = ['wall', 'floor', 'cornerRadius', 'cols', 'rows', 'split', 'lightweight', 'diamondHoles', 'divX', 'divY', 'scoop'].includes(key) ? raw[key] : p[key]
    if (key === 'binColor') {
      if (v !== DEFAULTS.binColor) q.set(short, v.slice(1))
      continue
    }
    if (key === 'rowHeights') {
      const requested = p.lightweight ? raw.rowHeights : v
      if (Array.isArray(requested)) q.set(short, requested.map(trimNum).join(','))
      continue
    }
    if (key === 'split' || key === 'scoop' || key === 'lightweight' || key === 'diamondHoles') {
      if (v) q.set(short, '1')
      else if (key === 'split' && v === false && raw.table) q.set(short, '0')
      continue
    }
    if (key === 'laserStyle') {
      if (v === 'dividers') q.set(short, v)
      continue
    }
    if (key === 'scoopRadius') {
      // only meaningful with the scoop on
      if (p.scoop) q.set(short, trimNum(v))
      continue
    }
    const def = DEFAULTS[key]
    if (typeof v === 'number' && Number.isFinite(v) && (v !== def || ['cornerRadius', 'drawerW', 'drawerD', 'drawerH'].includes(key))) {
      q.set(short, String(+v.toFixed(5)))
    }
  }
  if (raw.table) q.set('table', JSON.stringify(raw.table))
  if (raw.binNames && Object.keys(raw.binNames).length) q.set('names', JSON.stringify(raw.binNames))
  if (raw.binColors && Object.keys(raw.binColors).length) q.set('colors', JSON.stringify(raw.binColors))
  if (raw.binDiamondHoles && Object.keys(raw.binDiamondHoles).length) q.set('holes', JSON.stringify(raw.binDiamondHoles))
  if (ui.view === 'top') q.set('view', 'top')
  else if (ui.mode === 'laser' && ui.view === 'iso') q.set('view', '3d')
  return q.toString()
}

function paramsFromQuery() {
  const q = new URLSearchParams(location.search)
  const hasAny = Object.keys(QUERY_MAP).some((k) => q.has(k))
  if (!hasAny && !q.has('mode') && !q.has('printer') && !q.has('names') && !q.has('colors') && !q.has('holes')) return null
  const printer = BED_PRESETS.find(b => b.id === q.get('printer'))
  // Older links omitted axes matching the previous 220 × 220 × 250 default.
  const s = printer ? { printer: printer.id, bedX: printer.x, bedY: printer.y, bedZ: printer.z }
    : q.has('printer') ? { printer: 'custom' } : { bedX: 220, bedY: 220, bedZ: 250 }
  // Old share links omitted dimensions equal to the original defaults.
  if (hasAny) Object.assign(s, { drawerW: 520, drawerD: 420, drawerH: 80 })
  // Older shared designs omitted the former 6 mm corner radius.
  if (hasAny && !q.has('cr')) s.cornerRadius = 6
  for (const [short, key] of Object.entries(QUERY_MAP)) {
    if (!q.has(short)) continue
    const raw = q.get(short)
    if (key === 'binColor') { s.binColor = '#' + raw; continue }
    if (key === 'split' || key === 'scoop' || key === 'lightweight' || key === 'diamondHoles') { s[key] = raw === '1' || raw === 'true'; continue }
    if (key === 'laserStyle') { s[key] = raw === 'dividers' ? 'dividers' : 'boxes'; continue }
    if (key === 'rowHeights') {
      const arr = raw.split(',').map((x) => parseFloat(x))
      if (arr.length && arr.every(Number.isFinite)) s.rowHeights = arr
      continue
    }
    const n = parseFloat(raw)
    if (Number.isFinite(n)) s[key] = n
  }
  if (q.has('table')) {
    try { s.table = JSON.parse(q.get('table')) } catch { /* incomplete link */ }
  }
  try { s.binColors = JSON.parse(q.get('colors')) } catch {}
  try { s.binDiamondHoles = JSON.parse(q.get('holes')) } catch {}
  try { s.binNames = JSON.parse(q.get('names')) } catch { /* incomplete link */ }
  return { state: s, mode: q.get('mode') }
}

function syncUrl() {
  clearTimeout(urlTimer)
  urlTimer = setTimeout(() => {
    try {
      const url = new URL(location.href)
      const q = paramsToQuery(effectiveRaw())
      url.search = q ? `?${q}` : ''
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
  rafId = requestAnimationFrame(flushUpdate)
}

function flushUpdate() {
  if (!rafId) return
  cancelAnimationFrame(rafId)
  rafId = 0
  const refit = pendingRefit
  pendingRefit = false
  runUpdate(refit)
}

function runUpdate(refit, tried) {
  const previous = current?.L.params
  const L = computeLayout(effectiveRaw())
  const variantGeoms = ui.mode === 'print' ? buildLayoutGeometries(L) : new Map()
  const buffers = new Map()
  const stats = new Map()
  const firstKey = new Map()
  for (const [key, g] of variantGeoms) {
    if (!firstKey.has(g)) firstKey.set(g,key)
    const first = firstKey.get(g)
    buffers.set(key, buffers.get(first) || geometryToStl(g, L.params.binColor))
    stats.set(key, stats.get(first) || geometryStats(g))
  }
  current = { L, buffers, stats, variantGeoms }
  const autoSplit = pro && state.split == null && L.params.table &&
    !L.params.lightweight && L.params.bedFit && !L.params.bedFit.ok
  if (autoSplit) L.params.split = true
  if (needsParts(L.params)) {
    try { current.parts = planParts(L) }
    catch (e) { current.parts = {error:e.message} }
  }
  for (const feature of [].concat(tried || [])) {
    recordInterest(track, pro, feature, activeFeatures(L.params), activeFeatures(previous))
  }
  const editing = ui.view === 'top'
  const is3d = ui.view === 'iso'
  $('#canvasWrap').classList.toggle('editing', editing)
  $('#canvasWrap').classList.toggle('is-3d', is3d)
  $('#tableEditor').hidden = !editing
  $('#laserPicker').hidden = ui.view !== 'sheets'
  $('#laserPreview').hidden = ui.view !== 'sheets'
  $('#viewer').hidden = !is3d
  $('#viewReset').hidden = !is3d
  $('.canvas-hint').hidden = !is3d
  $('#downloadOneLabel').textContent = editing ? 'Selected bin' : 'Single bin, to test'
  editor.closeMenu()
  hideBinTooltip()
  if (editing) editor.draw(L)
  else if (ui.view === 'sheets') {
    renderLaserPreview()
  } else if (viewer) {
    renderViewerLayout(viewer, refit)
  }
  renderStats(L, stats)
  renderNotes(L)
  renderBedFitNote(L)
  syncInputs()
  syncUrl()
  saveState()
  changedCloud()
}

function needsParts(p) {
  return p.split && !p.bedFit.ok
}

function usesCustomColor(params) {
  return params.mode === 'print' && (params.customColors || params.binColor !== DEFAULTS.binColor)
}

function activeFeatures(p) {
  if (!p) return []
  return [
    needsParts(p) && 'split',
    p.lightweight && 'lightweight',
    p.scoop && 'scoop',
    p.rowHeights && 'rows',
    p.customHeights && 'heights',
    usesCustomColor(p) && 'color',
  ].filter(Boolean)
}

function previewOnly(params) {
  return !pro && activeFeatures(params).length > 0
}

function openDownloadOffer() {
  recordInterest(track, pro, 'download', activeFeatures(current?.L.params))
  openProModal()
}

function renderStats(L, stats) {
  const heights = L.variantHeights
  const stepped = (L.variants?.size ?? heights.length) > 1

  const sfx = unitSuffix()
  $('#statEachVal').parentElement.querySelector('.stat-label').textContent = L.variants ? 'Distinct bins' : 'Each bin · W × D × H'
  if (L.variants) {
    $('#statEachVal').textContent = L.variants.size + (stepped ? ' variants' : ' variant')
    $('#statEachSub').textContent = 'Select a bin in '+(L.params.mode==='laser'?'Drawer':'Top')+' view for dimensions'
  } else if (stepped) {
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
  const vase = L.params.lightweight
  const preview = previewOnly(L.params)
  const parts = current.parts
  $('#vaseGuide').hidden = !vase
  $('#printTip').hidden = laser || vase
  syncSlicerDropdown()
  const paused = !!L.params.tablePaused
  $('#pausedGrid').hidden = !paused
  $('#fileActions').hidden = preview || paused
  $('#previewActions').hidden = !preview || paused
  $('#btnDownloadOne').hidden = paused || preview || !!parts || laser || vase || L.count === 1
  $('.preview-badge').lastChild.textContent = ui.view === 'iso' && parts?.seams?.size
    ? ' Split seams' : preview ? ' Pro preview' : ' Live preview'
  if (preview) {
    const options = [usesCustomColor(L.params) && 'a custom bin color', current.parts && 'split bins', vase && 'lightweight bins', L.params.rowHeights && 'stepped rows', L.params.customHeights && 'custom bin heights', L.params.scoop && 'finger scoops'].filter(Boolean)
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

  const totalG = L.cells.reduce((sum, cell) => sum + stats.get(cell.key).gramsPetg, 0)
  $('#statFilamentVal').textContent = `≈ ${Math.round(totalG)} g`
  $('#statFilamentSub').textContent = `≈ ${Math.round(totalG / L.count)} g per bin · PETG`

  const allLabel = $('#downloadAllLabel')
  const allSub = $('#downloadAllSub')
  const allBtn = $('#btnDownloadAll')
  allBtn.disabled = vase && !L.params.bedFit.ok
  if (parts) {
    allBtn.disabled = !!parts.error
    allBtn.dataset.mode = 'parts'
    allLabel.textContent = parts.error ? 'Check split settings' : 'Download all parts (ZIP)'
    allBtn.setAttribute('aria-label', allLabel.textContent)
    allSub.textContent = parts.error || (parts.pins ? 'All sections, pins and print guide' : 'All bins and print guide')
  } else if (vase) {
    const style = L.params.scoop ? 'lightweight' : 'vase'
    const label = allBtn.disabled ? 'Check printer size' : `Download ${style} ${stepped ? 'projects (ZIP)' : '3MF'}`
    allLabel.textContent = label
    allBtn.setAttribute('aria-label', label)
    allSub.textContent = allBtn.disabled ? 'Bin exceeds the selected build volume' :
      `${L.params.nozzle} mm nozzle · ${stepped ? (L.variants?.size ?? heights.length) + ' shapes' : L.count + (L.count === 1 ? ' bin' : ' bins')} · Print one at a time`
    allBtn.dataset.mode = 'vase'
  } else if (L.count === 1) {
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
  if (L.params.split) {
    const parts = current.parts
    host.hidden = false
    host.textContent = parts?.error || (!parts ? 'All bins fit. Reduce rows or columns to make larger bins.' :
      parts.pins ? `Assembled view. ${parts.centerPins ? 'Four short pins lock each 46 mm square center pad, raised 5.5 mm above the floor. ' : ''}Export includes ${parts.pins} press-fit pins. Filament estimate excludes joints.` :
      'Rotate bins to fit without seams.')
    return
  }
  if (fit && !fit.ok) {
    host.hidden = false
    const bits = []
    const sfx = unitSuffix()
    if (fit.binW > fit.bedX) bits.push(`${fmtU(fit.binW)} ${sfx} wide > ${fmtU(fit.bedX)} ${sfx} bed`)
    if (fit.binD > fit.bedY) bits.push(`${fmtU(fit.binD)} ${sfx} deep > ${fmtU(fit.bedY)} ${sfx} bed`)
    if (fit.binH > fit.bedZ) bits.push(`${fmtU(fit.binH)} ${sfx} tall > ${fmtU(fit.bedZ)} ${sfx} Z bed`)
    host.textContent = bits.length ? `Bins exceed the printer bed. ${bits.join(' · ')}.` +
      (L.params.table && !L.params.lightweight && fit.binH <= fit.bedZ ? ' Enable Split oversized bins to print in sections.' : '') : ''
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

function configureDimension(el) {
  el.type = isImperial() ? 'text' : 'number'
  el.inputMode = isImperial() ? 'text' : 'decimal'
  el.step = isImperial() ? '0.001' : '0.1'
}

function bindDimension(el, key, refit = false) {
  const row = key === 'rowHeights' ? Number(el.dataset.rh) : null
  let original
  el.addEventListener('focus', () => {
    original = { value: state[key], preset: ui.activePreset, printer: state.printer }
    if (isImperial() && key.startsWith('drawer')) el.select()
  })
  el.addEventListener('keydown', event => {
    if (event.key === 'Enter' && isImperial()) el.blur()
  })
  el.addEventListener('input', () => {
    let mm = uToMm(isImperial() ? parseInches(el.value) : el.valueAsNumber)
    if (row != null && !isImperial() && !Number.isFinite(mm)) {
      mm = normalizeParams(effectiveRaw()).params.binH
    }
    if (Number.isFinite(mm)) {
      if (row != null) {
        const p = normalizeParams(effectiveRaw()).params
        state.rowHeights = Array.from({ length: p.rows }, (_, i) =>
          i === row ? mm : state.rowHeights?.[i] ?? p.rowHeights?.[i] ?? p.binH)
      } else {
        if (key.startsWith('bed')) {
          state.printer = 'custom'
          $('#bedPreset').value = 'custom'
        }
        state[key] = mm
      }
      markCustom()
    } else if (isImperial() && original != null) {
      state[key] = original.value
      ui.activePreset = original.preset
      state.printer = original.printer
      $('#bedPreset').value = state.printer
    } else return
    scheduleUpdate(refit)
  })
  el.addEventListener('change', () => {
    const p = normalizeParams(effectiveRaw()).params
    if (isImperial() && !Number.isFinite(uToMm(parseInches(el.value)))) {
      showToast('Enter inches as a decimal or fraction, like 1.5 or 1 1/2.')
    } else if (row == null) {
      state[key] = p[key]
    }
    el.value = fmtU(row == null ? p[key] : p.rowHeights?.[row] ?? p.binH)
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
      bindDimension(inp, 'rowHeights')
    })
  }
  const arr = p.rowHeights
  $$('#rowHeightsEditor input').forEach((inp) => {
    if (inp === document.activeElement) return
    inp.nextElementSibling.textContent = unitSuffix()
    configureDimension(inp)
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
  $('#drawerInchHint').hidden = !isImperial()
  $('#sheetHint').textContent = `Use the measured thickness of your stock (${fmtU(1)}–${fmtU(6)} ${suffix}). Allow ${fmtU(2)} ${suffix} around the sheet and between parts.`

  // Numeric inputs: values, constraints and the visible mm/in suffix.
  for (const [id, key] of Object.entries(NUM_BINDINGS)) {
    const el = document.getElementById(id)
    if (!el) continue
    if (NUM_MM[id]) {
      el.min = fmtConstraint(NUM_MM[id].min)
      el.max = fmtConstraint(NUM_MM[id].max)
      configureDimension(el)
    }
    el.value = fmtU(p[key])
    const unitSpan = el.parentElement && el.parentElement.querySelector('.unit')
    if (unitSpan) unitSpan.textContent = suffix
  }

  // Row-height editor inputs (values + suffixes).
  renderRowHeightsEditor(p)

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
  if (units === mode) {
    saveUnits()
    return
  }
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

  $('#splitBins').checked = current?.L.params.split ?? p.split
  $('#splitBins').disabled = p.lightweight
  $('#lightweight').checked = p.lightweight
  const holesOn = current?.L.cells.filter(c => c.diamondHoles).length ?? 0
  const totalBins = current?.L.cells.length ?? 0
  $('#diamondHoles').checked = totalBins ? holesOn === totalBins : p.diamondHoles
  $('#diamondHoles').indeterminate = holesOn > 0 && holesOn < totalBins
  $('#diamondHoles').disabled = p.lightweight
  $('#vaseOptions').hidden = !p.lightweight
  $('#wallSettings').classList.toggle('vase', p.lightweight)
  const editing = ui.view === 'top'
  $('#gridSettings').hidden = editing || !!state.table
  $('#customGrid').hidden = editing || !state.table
  $('#editGrid').textContent = ui.mode==='laser' ? 'Edit drawer layout' : 'Edit in Top view'
  $('#fitHint').textContent = $('#splitBins').checked ? 'Keep grid size' : p.table ? 'Check custom bin sizes' : 'Grid auto-fits every bin'
  $('#dividerSettings').hidden = p.lightweight || editing || !!p.table || p.mode === 'laser'
  $('#wallMethod').textContent = p.scoop
    ? 'The scoop breaks the spiral, so the single wall prints one layer at a time.'
    : 'Spiral vase mode prints one continuous wall. Add a finger scoop for a layered single wall.'
  $('#sliceCheck').textContent = p.scoop
    ? 'Keep Spiral vase off and Arachne on. Check that the notch stays open in the sliced preview.'
    : 'The model looks solid until sliced. Check for one continuous wall and an open top before printing.'
  const profile = VASE_PROFILES.find(v => v.nozzle === p.nozzle)
  $(`input[name="nozzle"][value="${p.nozzle}"]`).checked = true
  $('#vaseSpec').textContent = `${profile.width} mm wall · ${profile.layers} × ${profile.layer} mm bottom layers · 1.2 mm base`
  $(`input[name="laserStyle"][value="${p.laserStyle}"]`).checked = true
  $('#laserStyleNote').textContent = p.laserStyle === 'dividers'
    ? 'Perimeters only — no box bottoms.'
    : 'Interlocking walls and box bottoms.'

  const scoopEl = $('#scoop')
  $('#binColor').value = p.binColor
  scoopEl.checked = !!p.scoop

  const rhToggle = $('#rowHeightsToggle')
  rhToggle.checked = ui.rowHeightsOn && p.rows >= 2
  rhToggle.disabled = p.rows < 2
  $('#rowHeightsHint').textContent = p.rows < 2 ? 'Needs 2+ rows' : `${p.rows} rows, front to back`

  renderRowHeightsEditor(p)

  refreshPresetPreviews()
  $$('.chip').forEach((c) => c.classList.toggle('is-active', c.dataset.preset === ui.activePreset))
  document.body.classList.toggle('is-pro', pro)
}

/* ------------------------------ presets ------------------------------ */

let presetPreviewKey = ''

function presetSettingsKey() {
  return `${ui.mode}:${state.lightweight}:${state.nozzle}:${state.printer}:${state.bedX}:${state.bedY}:${state.bedZ}:${state.laserSheetX}:${state.laserSheetY}:${state.laserStock}:${state.laserStyle}`
}

function designDefaults(values) {
  const { printer, bedX, bedY, bedZ, laserSheetX, laserSheetY, laserStock, laserStyle } = state
  return {
    ...DEFAULTS,
    ...values,
    mode: ui.mode,
    lightweight: state.lightweight,
    diamondHoles: state.diamondHoles,
    nozzle: state.nozzle,
    printer,
    bedX,
    bedY,
    bedZ,
    laserSheetX,
    laserSheetY,
    laserStock,
    laserStyle,
  }
}

function resolvePresetParams(pr) {
  const next = designDefaults(pr.values)
  if (next.table) {
    next.table = copyTable(next.table)
    const layout = computeLayout(next)
    if (ui.mode === 'laser') {
      if (!laserPartsFit(layout) && laserPartsFit(computeLayout({ ...next, table: null }))) delete next.table
    } else if (!layout.params.bedFit?.ok) delete next.table
  }
  return next
}

function refreshPresetPreviews() {
  const key = presetSettingsKey()
  if (key === presetPreviewKey) return
  presetPreviewKey = key
  for (const pr of PRESETS) {
    const btn = $(`#presets .chip[data-preset="${pr.id}"]`)
    if (!btn) continue
    const resolved = resolvePresetParams(pr)
    if (ui.activePreset === pr.id && !!resolved.table !== !!state.table) ui.activePreset = null
    const next = topDownPreview(resolved, 'preset-preview')
    const cur = btn.querySelector('.preset-preview')
    if (cur) cur.replaceWith(next)
    else btn.prepend(next)
  }
}

function renderPresets() {
  const wrap = $('#presets')
  wrap.innerHTML = ''
  presetPreviewKey = presetSettingsKey()
  for (const pr of PRESETS) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'chip'
    btn.dataset.preset = pr.id
    btn.title = pr.hint
    const label = document.createElement('span')
    label.className = 'chip-label'
    label.innerHTML = `<span>${pr.name}</span>${pr.pro ? '<span class="preview-hint">Preview</span>' : ''}`
    btn.append(topDownPreview(resolvePresetParams(pr), 'preset-preview'), label)
    btn.addEventListener('click', () => applyPreset(pr))
    wrap.appendChild(btn)
  }
}

function applyPreset(pr) {
  if (!detachCloud()) return
  editor.clear()
  const next = resolvePresetParams(pr)
  delete next.mode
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
  runUpdate(true, pr.id === 'stepped' && 'rows')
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
  const quantities = new Map()
  for (const c of L.cells) quantities.set(c.key, (quantities.get(c.key) || 0) + 1)
  const distinctH = [...quantities.keys()].sort((a, b) => L.variants ? 0 : b - a)
  const lines = [
    'PrintFit',
    '====================',
    `Generated ${new Date().toISOString().slice(0, 10)} · ${CONFIG.siteUrl}`,
    '',
    'Settings',
    '--------',
    `Drawer inside: ${fmtU(p.drawerW)} × ${fmtU(p.drawerD)} × ${fmtU(p.drawerH)} ${unitSuffix()}`,
    `Grid: ${p.cols} columns × ${p.rows} rows · gap ${fmtU(p.gap)} ${unitSuffix()} · outer margin ${fmtU(p.margin)} ${unitSuffix()}`,
    ...(L.variants ? placements(L) : [
    `Each bin: ${fmtU(L.binW)} × ${fmtU(L.binD)} ${unitSuffix()}, ${heights.length > 1 ? 'row heights ' + L.rowHeights.map(fmtU).join(' / ') + ' ' + unitSuffix() + ' (front to back)' : fmtU(L.binH) + ' ' + unitSuffix() + ' tall'}`,
    `Wall ${fmtU(p.wall)} ${unitSuffix()} · floor ${fmtU(p.floor)} ${unitSuffix()} · corner radius ${fmtU(p.cornerRadius)} ${unitSuffix()}`, 
    `Dividers: ${p.divX} across, ${p.divY} deep · finger scoop: ${p.scoop ? 'on' : 'off'} · diamond holes: ${p.diamondHoles ? 'on' : 'off'}`,
    ]),
    '',
    `Files (${distinctH.length} distinct STL, ${L.cells.length} total bins)`,
    '-------',
  ]
  for (const h of distinctH) {
    const n = quantities.get(h)
    lines.push(`- ${binFilename(L, h).replace(/\.stl$/i, '')}${n > 1 ? `-x${n}.stl (print ×${n})` : '.stl'}`)
  }
  lines.push(
    '',
    'Print tips',
    '----------',
    '- Print ONE bin first to check the fit before printing the rest.',
    '- For lifting corners, try a 5 mm outer brim. Allow 10 mm extra in both width and depth.',
    '- Let the plate cool before removing the bin. Trim the brim before checking the fit.',
    `- PETG and ABS tips: ${CONFIG.siteUrl}guides/best-3d-print-settings-drawer-organizers.html#warping`,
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

function placements(L) {
  return ['Bins by front-left corner (row 1 at front, column 1 at left)', ...L.cells.map(c =>
    `R${c.row+1}C${c.col+1} · ${c.binW} x ${c.binD} x ${c.height} mm · ${c.divX+1} x ${c.divY+1} compartments${c.diamondHoles ? ' · diamond holes' : ''}${L.params.customColors ? " · "+(c.color || L.params.binColor) : ""}`)]
}

function exportStl(key) {
  const {L,variantGeoms,buffers} = current
  const color = L.variants?.get(key)?.params.binColor
  return color && color !== L.params.binColor ? geometryToStl(variantGeoms.get(key),color) : buffers.get(key)
}

function colorSuffix(L,key) {
  return L.params.customColors ? '-' + L.variants.get(key).params.binColor.slice(1) : ''
}

function binFilename(L, height, row, col) {
  const v = L.variants?.get(height)
  if (v) return `printfit-bin-${f1(v.binW)}x${f1(v.binD)}x${f1(v.height)}mm-${v.params.divX+1}x${v.params.divY+1}-pockets${v.params.diamondHoles ? '-holes' : ''}${colorSuffix(L,height)}.stl`
  const stem = `printfit-bin-${f1(L.binW)}x${f1(L.binD)}x${f1(height)}mm`
  return row == null ? `${stem}.stl` : `${stem}-r${row + 1}c${col + 1}.stl`
}

const SLICERS = {
  bambu: { label: 'Bambu Studio', ext: '3mf', toast: '3MF ready — it opens in Bambu Studio (set Bambu Studio as your default .3mf app if prompted).' },
  prusa: { label: 'PrusaSlicer', ext: '3mf', toast: '3MF ready — it opens in PrusaSlicer (set PrusaSlicer as your default .3mf app if prompted).' },
  orca: { label: 'OrcaSlicer', ext: '3mf', toast: '3MF ready — it opens in OrcaSlicer (set OrcaSlicer as your default .3mf app if prompted).' },
}

function openInSlicer(slicer) {
  if (!pro) {
    openDownloadOffer()
    return
  }
  if (!current || ui.mode !== 'print' || current.L.params.tablePaused) return
  if (current.L.params.lightweight) return downloadVase()
  const meta = SLICERS[slicer]
  if (current.parts) {
    if (!current.parts.files) return
    try {
      const zip = partsTo3mf(current.parts, current.L, current.variantGeoms)
      if (!zip.length) {
        showToast('Slicer export failed to build. Try again.')
        return
      }
      const { drawerW, drawerD } = current.L.params
      downloadBlob(new Blob([zip], { type: 'model/3mf' }), `printfit-parts-${f1(drawerW)}x${f1(drawerD)}mm.${meta.ext}`)
      track('ev_drawer_open_' + slicer)
      showToast(`${meta.label} 3MF ready — all ${current.parts.files.length} parts included.`)
      closeSlicerMenu()
    } catch (e) {
      console.error(e)
      showToast('Could not build this section. Check bed size or try smaller bins.')
    }
    return
  }
  const { L, buffers } = current
  const heights = [...buffers.keys()].sort((a, b) => L.variants ? 0 : b - a)
  // Every distinct bin size, so a stepped/multi-size drawer opens as the full
  // collection in the slicer instead of only the tallest bin.
  const geoms = heights.map((h) => current.variantGeoms?.get(h)).filter(Boolean)
  if (!geoms.length) {
    showToast('Slicer export needs a generated model. Try again.')
    return
  }
  const zip = meshTo3mf(geoms.map((geom,i) => {
    const cell = L.cells.find(c => c.key === heights[i])
    return {geom, x:cell.x, y:cell.y, color:cell.color}
  }), null, L.params.binColor)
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

function downloadVase() {
  if (!pro) return openDownloadOffer()
  const { L } = current
  if (!L.params.lightweight || !L.params.bedFit.ok) return
  const files = {}
  const stem = `printfit-${L.params.scoop ? 'lightweight-scoop' : 'vase'}-${L.params.nozzle}mm`
  for (const key of current.buffers.keys()) {
    const cells = L.cells.filter(c => c.key === key)
    const {binW,binD,height} = cells[0]
    const layout = L.variants ? {...L.variants.get(key), variantHeights:[height], cells} : L
    files[`${stem}-${binW}x${binD}x${height}mm${colorSuffix(L,key)}-print-${cells.length}.3mf`] = vaseProject(layout, height)
  }
  const names = Object.keys(files)
  if (names.length === 1) {
    downloadBlob(new Blob([files[names[0]]], { type: 'model/3mf' }), names[0])
  } else {
    if (L.variants) files['README.txt'] = strToU8(placements(L).join('\n'))
    downloadBlob(new Blob([zipSync(files, { level: 0 })], { type: 'application/zip' }), stem + '.zip')
  }
  track('ev_drawer_vase')
}

function downloadPartsZip() {
  if (!pro) return openDownloadOffer()
  const {parts,L,variantGeoms} = current
  if (!parts?.files || L.params.tablePaused || ui.mode !== 'print') return
  try {
    const files = {}
    const guide = [
      'PrintFit print guide', '',
      'Print at 100% scale. Identical bins share files. The x number is the total copies to print.',
      'Rows run front to back and columns run left to right.', ''
    ]
    for (const {name,group,generate} of parts.files) {
      const {cell,copies} = group
      const key = cell?.key
      const stem = cell ? binFilename(L,key).slice(0,-4) : 'printfit'
      const filename = `${stem}-${name}-x${copies}.stl`
      const bytes = generate ? geometryToStl(generate(variantGeoms), cell?.color || L.params.binColor) : exportStl(key)
      if (!bytes?.byteLength || files[filename]) throw Error('Invalid split file ' + filename)
      files[filename] = new Uint8Array(bytes)
      const positions = cell ? L.cells.filter(c=>c.key===key).map(c=>`R${c.row+1} C${c.col+1}`).join(', ') : name === 'center-pin' ? 'Four short pins per center pad' : 'One tall pin per rim socket'
      guide.push(`Print ${copies} x ${filename}  (${positions})`)
    }
    if (parts.centerPins) guide.push('', 'Lay the four corners flat with the front edge toward you.',
      'Slide left and right corners together in pairs, then join the front and back pairs.',
      'Seat all center teeth. Support the pad from below and press the four short center pins into the top slots, narrow end first.')
    if (parts.pins) guide.push('', 'Keep all side teeth aligned on a flat surface.',
      'Press one tall pin into each rim socket from above, narrow end first. Support the floor when lifting.')
    files['README.txt'] = strToU8(guide.join('\n'))
    const zip = zipSync(files, {level:3})
    downloadBlob(new Blob([zip], {type:'application/zip'}), `printfit-parts-${f1(L.params.drawerW)}x${f1(L.params.drawerD)}mm.zip`)
    track('ev_drawer_split')
    showToast(`ZIP downloaded with ${parts.files.length} STL files and a print guide.`)
  } catch (e) {
    console.error(e)
    showToast('Could not build this section. Check bed size or try smaller bins.')
  }
}

function downloadSingle() {
  if (current?.parts) return downloadPartsZip()
  if (!current || ui.mode !== 'print' || current.L.params.lightweight) return
  if (previewOnly(current.L.params)) return openDownloadOffer()
  const { L } = current
  const v = ui.view==='top' ? editor.selected() : L.params.table ? L.cells[0]
    : L.cells.reduce((a,b) => b.height>a.height ? b : a)
  const h = v.key
  const blob = new Blob([exportStl(h)], { type: 'model/stl' })
  downloadBlob(blob, binFilename(L, h))
  track('ev_drawer_single')
  showToast(`STL downloaded — ${fmtU(v.binW)} × ${fmtU(v.binD)} × ${fmtU(v.height)} ${unitSuffix()}.`)
}

function downloadAll() {
  if (current?.parts) return downloadPartsZip()
  if (!current || ui.mode !== 'print' || current.L.params.lightweight) return
  if (previewOnly(current.L.params)) return openDownloadOffer()
  const { L } = current
  if (L.count === 1) return downloadSingle()
  const files = {}
  // One STL per distinct bin size (multi-shape collections collapse), with a
  // count beside each so you know how many of each to print. Reading a single
  // container of N identical tall bins is wasteful and redundant otherwise.
  const quantities = new Map()
  for (const c of L.cells) quantities.set(c.key, (quantities.get(c.key) || 0) + 1)
  const heights = [...quantities.keys()].sort((a, b) => L.variants ? 0 : b - a)
  for (const h of heights) {
    const n = quantities.get(h)
    files[binFilename(L, h).replace(/\.stl$/i, '') + (n > 1 ? `-x${n}.stl` : '.stl')] = new Uint8Array(exportStl(h))
  }
  files['README.txt'] = strToU8(readmeText(L))
  const zipped = zipSync(files, { level: 3 })
  const zipName = `printfit-${f1(L.params.drawerW)}x${f1(L.params.drawerD)}mm-${L.params.cols}x${L.params.rows}.zip`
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
  if (previewOnly(current.L.params)) return openDownloadOffer()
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
  const dividersOnly = p.laserStyle === 'dividers'
  files['README.txt'] = strToU8([
    `PrintFit laser plan | units: ${unitSuffix()}`,
    `Drawer: ${fmtU(p.drawerW)} x ${fmtU(p.drawerD)} x ${fmtU(p.drawerH)} ${unitSuffix()}. Laser sheet: ${fmtU(p.laserSheetX)} x ${fmtU(p.laserSheetY)} ${unitSuffix()}.`,
    `Assemble ${L.count} ${dividersOnly ? 'open-bottom frames' : 'trays'}, ${p.cols} across by ${p.rows} deep. Row 1 is at the front.`,
    ...(L.variants ? placements(L) : [`Each ${fmtU(L.binW)} x ${fmtU(L.binD)} ${unitSuffix()}. Heights front to back: ${L.rowHeights.map(fmtU).join(', ')} ${unitSuffix()}. Gap ${fmtU(p.gap)} ${unitSuffix()}, margin ${fmtU(p.margin)} ${unitSuffix()}.`]),
    ...(dividersOnly
      ? [`Walls: ${fmtU(p.wall)} ${unitSuffix()} stock. Dividers only (no box bottoms). Check actual thickness.`,
         'Square wall joints with flat bottoms that rest directly on the drawer floor.']
      : [`Walls: ${fmtU(p.wall)} ${unitSuffix()} stock. Floors: ${fmtU(p.floor)} ${unitSuffix()} stock. Check actual thickness.`,
         'Square wall joints; floor corner relief limited to half the wall thickness.']),
    '',
    'Cut each numbered sheet once at 100%. All paths are closed part outlines.',
    ...(L.cells.some(c => c.diamondHoles)
      ? ['Walls include diamond cutouts to reduce weight and material; inner holes are listed before outer perimeters.',
         'No kerf offset is baked in. In CAM offset outer perimeters OUTSIDE and inner diamond cutouts INSIDE by half the measured kerf once.']
      : ['No kerf offset is baked in. In CAM offset OUTSIDE by half the measured kerf once.']),
    'Test a mating pair on scrap before cutting all sheets. Sheet edge and part gaps: 2 mm.',
    'Laser profiles, not router toolpaths: routers need inside-corner relief and bit clearance.',
    '',
    'Group parts by row and column (r1c1 = front left). Coordinates start at the sheet top left.',
    ...(dividersOnly
      ? ['Dry-fit first. Interleave front/back fingers with side fingers; flat edges sit on the drawer bottom.',
         'Glue corner joints and clamp square.']
      : ['Dry-fit first. Interleave front/back fingers with side fingers; bottom tabs face down.',
         'Seat all four walls into matching floor sockets. Glue joints and clamp square.']),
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

function openProModal({ activation = false } = {}) {
  const modal = $('#proModal')
  if (modal.open) return
  $('#proOffer').hidden = activation
  $('#proReturn').hidden = !activation
  $('#keyLabel').textContent = activation ? 'License key' : 'Already have a license key?'
  modal.setAttribute('aria-labelledby', pro ? 'proTitleActive' : activation ? 'returnTitle' : 'proTitle')
  if (activation) modal.setAttribute('aria-describedby', 'returnHelp')
  else modal.removeAttribute('aria-describedby')
  licMsg('')
  if (!pro && !activation) track('ev_pro_modal')
  refreshBuyUI()
  if (typeof modal.showModal === 'function') {
    modal.showModal()
  } else {
    modal.setAttribute('open', '')
  }
  modal.querySelector('.modal-card').scrollTop = 0
  if (activation) $('#licenseInput').focus()
}

function closeProModal() {
  const modal = $('#proModal')
  if (modal.open) modal.close()
  else modal.removeAttribute('open')
}

function refreshBuyUI() {
  const buy = $('#buyBtn')
  const note = $('#buyNote')
  if (!buy) return
  if (CONFIG.checkoutUrl) {
    buy.href = CONFIG.checkoutUrl
    buy.textContent = `Unlock Pro — $${CONFIG.proPrice} once`
    note.textContent = 'No subscription. Secure checkout by Polar opens in a new tab. Your license key arrives by email.'
  } else {
    buy.href = CONFIG.earlyAccessIssueUrl
    buy.innerHTML = 'Request early access — free Pro at launch'
    note.textContent = `Checkout opens soon. Early-access requests get PrintFit Pro (normally $${CONFIG.proPrice}) free when payments go live.`
  }
}

function syncSlicerDropdown() {
  const d = $('#slicerDropdown')
  if (d) d.hidden = !pro || ui.mode === 'laser' || state.lightweight || !!current?.L.params.tablePaused
  const disabled = !!current?.parts?.error
  const openBtn = $('#btnOpenBambu')
  const caretBtn = $('#btnSlicerCaret')
  if (openBtn) openBtn.disabled = disabled
  if (caretBtn) caretBtn.disabled = disabled
  closeSlicerMenu()
}

function refreshProUI() {
  document.body.classList.toggle('is-pro', pro)
  syncSlicerDropdown()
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
  refreshCloud()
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

async function removeLicense() {
  if (!await disconnectCloud()) return
  pro = false
  proPayload = null
  clearStoredLicense()
  $('#proModal').setAttribute('aria-labelledby', 'proTitle')
  if ($('#proModal').open) track('ev_pro_modal')
  ui.rowHeightsOn = false
  state.rowHeights = null
  state.scoop = false
  editor.clearHistory()
  state.binColors = {}
  state.binColor = DEFAULTS.binColor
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
    bindDimension(document.getElementById(id), key, ['drawerW', 'drawerD', 'drawerH', 'clearance', 'margin', 'bedX', 'bedY', 'bedZ', 'laserSheetX', 'laserSheetY', 'wall'].includes(key))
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

  $('#splitBins').addEventListener('change', e => {
    state.split = e.target.checked
    markCustom()
    runUpdate(true, 'split')
  })
  $('#lightweight').addEventListener('change', e => {
    state.lightweight = e.target.checked
    markCustom()
    runUpdate(false, 'lightweight')
  })
  $('#diamondHoles').addEventListener('change', e => {
    editor.clearHistory()
    state.diamondHoles = e.target.checked
    state.binDiamondHoles = {}
    ui.sheet = 0
    markCustom()
    runUpdate(false)
  })
  $$('input[name="nozzle"]').forEach(input => input.addEventListener('change', () => {
    state.nozzle = Number(input.value)
    runUpdate(false)
  }))
  $$('input[name="laserStyle"]').forEach(input => input.addEventListener('change', () => {
    state.laserStyle = input.value
    ui.sheet = 0
    markCustom()
    runUpdate(false)
  }))

  $('#binColor').addEventListener('change', e => {
    state.binColor = e.target.value
    markCustom()
    runUpdate(false, 'color')
  })

  const scoopEl = $('#scoop')
  scoopEl.addEventListener('change', () => {
    state.scoop = scoopEl.checked
    markCustom()
    runUpdate(false, 'scoop')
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
    runUpdate(false, 'rows')
  })

  $('#unlockPreview').addEventListener('click', openDownloadOffer)
  $('#clearPreview').addEventListener('click', () => {
    recordInterest(track, pro, 'remove', activeFeatures(current.L.params))
    state.lightweight = false
    state.split = false
    if (current.L.params.table) state.table = {...state.table, boxes:state.table.boxes.map(b=>b.slice(0,6))}
    state.scoop = false
    editor.clearHistory()
    state.binColors = {}
    state.binColor = DEFAULTS.binColor
    state.rowHeights = null
    ui.rowHeightsOn = false
    markCustom()
    runUpdate(false)
    $(ui.mode === 'print' ? '#btnDownloadAll' : '#btnLaserCut').focus()
  })

  $('#btnDownloadAll').addEventListener('click', () => {
    if (current.L.params.lightweight) return downloadVase()
    if ($('#btnDownloadAll').dataset.mode === 'single') downloadSingle()
    else downloadAll()
  })
  $('#btnDownloadOne').addEventListener('click', downloadSingle)
  $('#btnLaserCut')?.addEventListener('click', downloadLaserCut)
  initLaserPicker()
  editor = createEditor($('#tableEditor'), {
    read: effectiveRaw, format: fmtU, unit: unitSuffix, toMm: uToMm, notify: showToast, flush: flushUpdate,
    onHover: (cell, x, y) => cell ? showBinTooltip(cell, x, y) : hideBinTooltip(),
    write: (patch, heightEdit, colorEdit) => {
      Object.assign(state,patch)
      markCustom()
      const tried = []
      if (heightEdit) tried.push('heights')
      if (colorEdit) tried.push('color')
      runUpdate(ui.view === 'top', tried)
    },
  })
  bindPhoto({
    defaults: () => {
      flushUpdate()
      const { drawerW, drawerD, drawerH } = current.L.params
      return designDefaults({drawerW, drawerD, drawerH})
    },
    format: fmtU, unit: unitSuffix, toMm: uToMm, preview: topDownPreview,
  }, values => {
    if (!detachCloud()) return false
    editor.clear()
    state = values
    delete state.mode
    ui.sheet = 0
    ui.rowHeightsOn = false
    markCustom()
    syncInputs({force:true})
    setView('top')
    return true
  })
  $('#editGrid').onclick = () => {
    setView('top')
    $('#canvasWrap').scrollIntoView({block:'nearest'})
  }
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

  $('#proBtn').addEventListener('click', () => recordInterest(track, pro, 'header'))
  $('#proBtn').addEventListener('click', openProModal)
  $('#buyBtn').addEventListener('click', () => CONFIG.checkoutUrl && track('ev_pro_buy_click'))
  $('#proClose').addEventListener('click', closeProModal)
  $('#proModal').addEventListener('click', (e) => {
    if (e.target === $('#proModal')) closeProModal()
  })
  $('#btnPOD').addEventListener('click', () => track('ev_pod_email_click'))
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
  runUpdate(true)
  if (view === 'iso') loadViewer()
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

function setMode(mode, initialView = null) {
  if (document.body.dataset.mode === mode) return
  const laser = mode === 'laser'
  $('#viewTop').textContent = laser ? 'Drawer' : 'Top'
  const subject = `PrintFit request - ${laser ? 'laser cutting' : '3D printing'}`
  $('#btnPOD').href = 'mailto:support@printfit.app?subject=' + encodeURIComponent(subject)
  ui.mode = mode
  ui.view = initialView === 'top' ? 'top'
    : laser && initialView === '3d' ? 'iso'
    : laser ? 'sheets' : 'iso'
  document.body.dataset.mode = mode
  for (const kind of ['print', 'laser']) {
    $$('[data-' + kind + ']').forEach(el => { el.hidden = kind !== mode })
    const button = $(kind === 'print' ? '#modePrint' : '#modeLaser')
    button.classList.toggle('is-active', mode === kind)
    button.setAttribute('aria-pressed', String(mode === kind))
  }
  $('#laserPicker').hidden = ui.view !== 'sheets'
  syncSlicerDropdown()
  runUpdate(true)
  syncViewButtons()
  if (ui.view === 'iso') loadViewer()
}

let tooltipCell = null
let menuBin = null
let tooltipW = 0
let tooltipH = 0

function hideBinTooltip() {
  tooltipCell = null
  const tip = $('#binTooltip')
  if (tip) tip.hidden = true
  if (viewer) {
    if (!$('#binMenu')?.open) viewer.setHoveredBin(null)
    viewer.canvas.classList.remove('is-hovering-bin')
  }
}

function showBinTooltip(cell, clientX, clientY) {
  const tip = $('#binTooltip')
  const wrap = $('#canvasWrap')
  if (!tip || !wrap) return
  if (tooltipCell !== cell || tip.hidden) {
    tooltipCell = cell
    const name = state.binNames?.[cell.col + ',' + cell.row]
    const pos = `R${cell.row + 1} C${cell.col + 1}`
    const titleEl = document.createElement('div')
    titleEl.className = 'bin-tooltip-title'
    if (name) {
      const nameSpan = document.createElement('span')
      nameSpan.className = 'bin-tooltip-name'
      nameSpan.textContent = name
      const posSpan = document.createElement('span')
      posSpan.className = 'bin-tooltip-pos'
      posSpan.textContent = pos
      titleEl.append(nameSpan, posSpan)
    } else {
      titleEl.textContent = `Bin ${pos}`
    }

    const dimsEl = document.createElement('div')
    dimsEl.className = 'bin-tooltip-dims'
    const dims = `${fmtU(cell.binW)} × ${fmtU(cell.binD)} × ${fmtU(cell.height)} ${unitSuffix()}`
    const compartments = (cell.divX + 1) * (cell.divY + 1)
    dimsEl.textContent = compartments > 1 ? `${dims} · ${compartments} slots` : dims

    const hintEl = document.createElement('div')
    hintEl.className = 'bin-tooltip-hint'
    hintEl.textContent = ui.view === 'top' ? 'Click to customize · Drag to select' : 'Click to customize'

    tip.replaceChildren(titleEl, dimsEl, hintEl)
    tip.hidden = false
    tooltipW = tip.offsetWidth
    tooltipH = tip.offsetHeight
  }

  const rect = wrap.getBoundingClientRect()
  const pad = 10
  const offset = 14
  let left = clientX - rect.left + offset
  let top = clientY - rect.top - tooltipH - offset
  if (left + tooltipW > rect.width - pad) left = clientX - rect.left - tooltipW - offset
  if (top < pad) top = clientY - rect.top + offset
  left = Math.max(pad, Math.min(left, rect.width - tooltipW - pad))
  top = Math.max(pad, Math.min(top, rect.height - tooltipH - pad))
  tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`
}

function renderViewerLayout(v, refit) {
  if (!current) return
  hideBinTooltip()
  if (ui.mode === 'laser') {
    let variants = new Map()
    try { variants = laserVariantParts(current.L) } catch {}
    v.setLaserLayout(current.L, variants, { refit: false })
  } else {
    v.setLayout(current.L, current.buffers, { refit: false, seams: current.parts?.seams })
  }
  v.setLabels(state.binNames)
  if (menuBin && $('#binMenu')?.open) {
    v.setHoveredBin(current.L.cells.find(c => c.col === menuBin.col && c.row === menuBin.row))
  }
  if (refit) v.fitView(ui.view)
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
      const TAP_SLOP = 8
      const activePointers = new Set()
      let tapCandidate = null
      let hoverPos = null

      const updateHover = (x, y) => {
        const hit = v.pickBin(x, y)
        if (hit?.cell) {
          v.setHoveredBin(hit.cell)
          v.canvas.classList.add('is-hovering-bin')
          showBinTooltip(hit.cell, x, y)
        } else {
          hideBinTooltip()
        }
      }

      v.canvas.addEventListener('pointerdown', event => {
        activePointers.add(event.pointerId)
        hoverPos = null
        hideBinTooltip()
        if (activePointers.size === 1 && event.isPrimary && (event.pointerType !== 'mouse' || event.button === 0)) {
          tapCandidate = { id: event.pointerId, x: event.clientX, y: event.clientY }
        } else {
          tapCandidate = null
        }
      })

      v.canvas.addEventListener('pointermove', event => {
        if (event.pointerType === 'mouse' && event.buttons === 0 && activePointers.size) {
          activePointers.clear()
          tapCandidate = null
        }
        if (activePointers.size > 0) {
          if (tapCandidate && tapCandidate.id === event.pointerId &&
              Math.hypot(event.clientX - tapCandidate.x, event.clientY - tapCandidate.y) > TAP_SLOP) {
            tapCandidate = null
          }
          return
        }
        if (event.pointerType === 'touch' || $('#binMenu')?.open) {
          hoverPos = null
          hideBinTooltip()
          return
        }
        hoverPos = { x: event.clientX, y: event.clientY }
        updateHover(hoverPos.x, hoverPos.y)
      })

      v.canvas.addEventListener('pointerup', event => {
        activePointers.delete(event.pointerId)
        const candidate = tapCandidate && tapCandidate.id === event.pointerId ? tapCandidate : null
        if (candidate) tapCandidate = null
        if (!candidate || activePointers.size > 0) return
        if (Math.hypot(event.clientX - candidate.x, event.clientY - candidate.y) > TAP_SLOP) return
        hoverPos = null
        hideBinTooltip()
        if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur()
        flushUpdate()
        const hit = v.pickBin(event.clientX, event.clientY)
        if (!hit?.cell) return
        editor.openMenu(current.L, hit.cell, event, hit.defaultColor)
        if (!$('#binMenu')?.open) return
        menuBin = hit.cell
        v.setHoveredBin(hit.cell)
      })
      $('#binMenu')?.addEventListener('close', event => {
        if (event.currentTarget.open) return
        menuBin = null
        v.setHoveredBin(null)
      })

      const clearPointer = event => {
        activePointers.delete(event.pointerId)
        if (tapCandidate?.id === event.pointerId) tapCandidate = null
        hoverPos = null
        hideBinTooltip()
      }
      v.canvas.addEventListener('pointercancel', clearPointer)
      v.canvas.addEventListener('pointerleave', () => {
        hoverPos = null
        hideBinTooltip()
      })
      v.controls.addEventListener('change', () => {
        if (hoverPos && activePointers.size === 0 && !$('#binMenu')?.open && ui.view === 'iso') {
          updateHover(hoverPos.x, hoverPos.y)
        } else {
          hideBinTooltip()
        }
      })
      window.addEventListener('pointerup', event => {
        if (activePointers.has(event.pointerId)) {
          activePointers.delete(event.pointerId)
          if (tapCandidate?.id === event.pointerId) tapCandidate = null
        }
      })
      window.addEventListener('blur', () => {
        activePointers.clear()
        tapCandidate = null
        hoverPos = null
        hideBinTooltip()
      })
      if (ui.view === 'iso') renderViewerLayout(v, true)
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
  const cloud = CONFIG.cloudApi ? await startCloud() : {}
  if (cloud.pro && !pro) {
    pro = true
    proPayload = { plan: 'pro', sub: 'Cloud session' }
  }

  const fromUrl = !cloud.data && paramsFromQuery()
  const saved = cloud.data || fromUrl || loadSaved()
  if (saved) {
    state = { ...DEFAULTS, ...saved.state }
    state.binColors = Object.fromEntries(Object.entries(state.binColors || {}).filter(([key,value]) =>
      /^(?:[0-9]|1[01]),(?:[0-9]|1[01])$/.test(key) && typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)))
    state.binDiamondHoles = Object.fromEntries(Object.entries(state.binDiamondHoles || {}).filter(([key,value]) =>
      /^(?:[0-9]|1[01]),(?:[0-9]|1[01])$/.test(key) && typeof value === 'boolean'))
    state.binNames = Object.fromEntries(Object.entries(state.binNames || {}).filter(([key,value]) =>
      /^(?:[0-9]|1[01]),(?:[0-9]|1[01])$/.test(key) && typeof value === 'string' && value.length <= 32))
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
  setMode(ui.mode, cloud.data?.top ? 'top' : entry.get('view'))
  if (CONFIG.cloudApi) mountCloud(
    () => ({ v: 1, mode: ui.mode, state, rowHeightsOn: ui.rowHeightsOn, top: ui.view === 'top' }),
    () => ({ pro, email: proPayload?.sub || '' })
  )

  if (purchaseSuccess) {
    track('ev_pro_return')
    if (pro) {
      showToast('Pro is already unlocked on this browser. Thank you!')
    } else {
      openProModal({ activation: true })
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

init()
