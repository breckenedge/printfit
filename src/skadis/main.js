/*
 * PrintFit / SkådisFit — page controller for the IKEA SKÅDIS hook generator.
 */
import {
  DEFAULTS,
  PRESETS,
  normalizeParams,
  buildSkadisHook,
  buildSkadisStl,
  hookFilename,
  SKADIS,
} from './generator.js'
import { geometryToStl } from '../generator.js'
import { HookViewer } from './viewer.js'

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const trimNum = (v) => String(Math.round(v * 10) / 10)

const KEYS = ['width', 'projection', 'armThickness', 'tipRise', 'tipThickness', 'brace']
const QUERY = { w: 'width', p: 'projection', a: 'armThickness', r: 'tipRise', t: 'tipThickness', b: 'brace' }
const STORAGE = 'printfit:skadis:v1'

let state = { ...DEFAULTS }
let activePreset = null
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

function syncUrl() {
  clearTimeout(urlTimer)
  urlTimer = setTimeout(() => {
    try {
      const { params } = normalizeParams(state)
      const q = new URLSearchParams()
      for (const [short, key] of Object.entries(QUERY)) {
        if (Math.abs(params[key] - DEFAULTS[key]) > 0.049) q.set(short, trimNum(params[key]))
      }
      const url = new URL(location.href)
      url.search = q.toString()
      url.hash = ''
      history.replaceState(null, '', url.toString())
    } catch {
      /* file:// or sandboxed */
    }
  }, 200)
}

function readEntry() {
  const q = new URLSearchParams(location.search)
  if (Object.keys(QUERY).some((k) => q.has(k))) {
    const s = {}
    for (const [short, key] of Object.entries(QUERY)) {
      const v = parseFloat(q.get(short))
      if (Number.isFinite(v)) s[key] = v
    }
    return s
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) || 'null')
    if (saved && typeof saved === 'object') return saved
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
  const wrap = $('#presets')
  wrap.innerHTML = ''
  for (const pr of PRESETS) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'chip'
    btn.dataset.preset = pr.id
    btn.title = pr.hint
    btn.innerHTML = `<span>${pr.name}</span>`
    btn.addEventListener('click', () => applyPreset(pr))
    wrap.appendChild(btn)
  }
}

function applyPreset(pr) {
  state = { ...DEFAULTS, ...pr.values }
  activePreset = pr.id
  runUpdate(true)
}

function renderStats(p, notes) {
  $('#stPegsVal').textContent = `${p.pegs} peg${p.pegs > 1 ? 's' : ''}`
  $('#stPegsSub').textContent = p.pegs === 2 ? '40 mm apart in one slot row' : 'fits one 5 × 15 mm slot'
  $('#stArmVal').textContent = `${trimNum(p.projection)} mm reach`
  $('#stArmSub').textContent = `${trimNum(p.armThickness)} mm thick · tip rises ${trimNum(p.tipRise)} mm`
  const printLen = p.projection + SKADIS.plateT + SKADIS.gap + SKADIS.lipT
  $('#stPrintVal').textContent = `${trimNum(printLen)} × ${SKADIS.plateH} mm`
  $('#stPrintSub').textContent = `prints flat, ${trimNum(p.width)} mm tall · no supports`
  const g = current?.out?.stats?.gramsPla || 0
  $('#stFilVal').textContent = `≈ ${Math.max(1, Math.round(g))} g`
  $('#stFilSub').textContent = 'PLA, solid estimate'

  const host = $('#skNotes')
  if (!notes.length) {
    host.hidden = true
    host.innerHTML = ''
  } else {
    host.hidden = false
    host.innerHTML = notes.map((n) => `<li>${n}</li>`).join('')
  }
}

function syncInputs(p) {
  for (const key of KEYS) {
    const el = document.getElementById(key)
    if (!el) continue
    if (el === document.activeElement) continue
    el.value = trimNum(p[key])
  }
  $$('.chip').forEach((c) => c.classList.toggle('is-active', c.dataset.preset === activePreset))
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
  const { params, notes } = normalizeParams(state)
  const mounted = buildSkadisHook(params)
  const out = buildSkadisStl(params)
  current = { params, notes, out, mountedBuffer: geometryToStl(mounted) }
  if (viewer && viewer.available) viewer.setStl(current.mountedBuffer, { refit: !!refit })
  renderStats(params, notes)
  syncInputs(params)
  syncUrl()
  saveState()
}

function bindNumber(key) {
  const el = document.getElementById(key)
  el.addEventListener('input', () => {
    const v = parseFloat(el.value)
    if (!Number.isFinite(v)) return
    state[key] = v
    activePreset = null
    scheduleUpdate(false)
  })
  el.addEventListener('change', () => {
    const { params } = normalizeParams(state)
    state[key] = params[key]
    activePreset = null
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
  a.download = hookFilename(current.params)
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
  showToast(`STL downloaded — ${hookFilename(current.params)}`)
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href)
    showToast('Link copied. It reopens this exact hook setup.')
  } catch {
    window.prompt('Copy this link:', location.href)
  }
}

export function init() {
  const entry = readEntry()
  if (entry) state = { ...DEFAULTS, ...entry }

  viewer = new HookViewer($('#hookViewer'))
  if (!viewer.available) {
    $('#canvasWrap').classList.add('no-webgl')
    $('#viewerFallback').hidden = false
  }

  renderPresets()
  for (const key of KEYS) bindNumber(key)
  $('#btnDownload').addEventListener('click', downloadStl)
  $('#btnCopyLink').addEventListener('click', copyLink)
  $('#viewReset').addEventListener('click', () => viewer && viewer.available && viewer.fitView())
  $('#year').textContent = String(new Date().getFullYear())

  runUpdate(true)

  window.__skadis = {
    get current() { return current },
    get state() { return state },
    runUpdate,
  }
}
