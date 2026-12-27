import { computeLayout } from './generator.js'
import { CONFIG } from './config.js'

const tool = 'drawer'
const marker = 'printfit:cloud'
const challenge = marker + ':challenge'
let scope, active, detached, detachedSnapshot, pending, timer, writing, last, read, status, save, dialog, draft, proActiveBtn
let proState = () => ({ pro: false, email: '' })
let problem = '', restored = false, disconnected = false
const messages = {
  401: 'Restore Pro again in the browser that requested the link. Links expire after 15 minutes.',
  409: 'This design changed elsewhere. Save a copy to keep your changes or reopen the latest version.',
  413: 'This design exceeds the 64 KB save limit.'
}
async function api(path, params = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)
  try {
    const res = await fetch(CONFIG.cloudApi + '/' + path, {
      method: 'POST', credentials: 'include', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
      body: JSON.stringify({ ...params, scope })
    })
    if (!res.ok) throw Object.assign(new Error(), { status: res.status })
    return await res.json()
  } catch (err) {
    if (err.status === 401) {
      scope = null
      detached = null
      detachedSnapshot = null
      if (save) label()
    }
    throw new Error(messages[err.status] || 'Cloud unavailable. Check your connection and try again.')
  } finally { clearTimeout(timeout) }
}

// Only a one-use, same-tab handoff can attach autosave. Shared URLs always open as drafts.
export async function startCloud() {
  const token = location.hash.match(/^#restore=([a-f0-9-]{72})$/)?.[1]
  const key = location.hash.match(/^#design=([a-f0-9-]{36})$/)?.[1]
  if (token || key) history.replaceState(null, '', location.pathname + location.search)
  try {
    if (token) {
      const nonce = localStorage.getItem(challenge)
      if (!nonce) throw new Error(messages[401])
      await api('verify', { token, challenge: nonce })
      localStorage.removeItem(challenge)
      localStorage.setItem(marker, crypto.randomUUID())
      restored = true
    }
    if (!localStorage.getItem(marker)) return {}
    scope = (await api('session')).scope
    if (key) {
      const value = sessionStorage.getItem(key)
      sessionStorage.removeItem(key)
      const design = JSON.parse(value)
      if (!design || design.scope !== scope || design.tool !== tool) throw new Error('Reopen this design from My designs.')
      active = design.ref
      return { pro: true, data: design.data }
    }
  } catch (err) {
    if (token || key) problem = err.message
    else disconnected = true
  }
  return { pro: !!scope }
}

function hasPro() { return !!(scope || proState().pro) }
function prefillEmail() {
  const email = String(proState().email || '').trim()
  return /^[^@\s]+@[^@\s]+$/.test(email) ? email : ''
}
function label(message) {
  if (message !== undefined) status.textContent = active ? active.name + ' · ' + message : message
  save.textContent = active ? 'Save a copy' : hasPro() ? 'Save design' : 'Save design · Pro'
  const canReturn = !active && !!(detached && scope)
  draft.textContent = canReturn ? 'Exit local draft' : 'Local draft'
  draft.title = canReturn ? 'Reopen ' + detached.name + ' without saving' : ''
  draft.hidden = !active && !canReturn
}
export function refreshCloud() {
  if (!save) return
  label()
  if (proActiveBtn) proActiveBtn.textContent = scope ? 'My designs' : 'Connect cloud saves'
}
function attach(ref, snapshot) {
  active = ref
  detached = null
  detachedSnapshot = null
  last = snapshot
  pending = null
  clearTimeout(timer)
  label(ref ? 'Saved to cloud' : 'Local draft')
}
export function detachCloud() {
  if (!active) return true
  if ((pending || writing) && !confirm('Leave this design before cloud saving finishes? Unsaved changes may be lost.')) return false
  const prev = active
  const saved = !pending && !writing ? last : null
  attach(null)
  detached = prev
  detachedSnapshot = saved
  label()
  return true
}
export async function disconnectCloud() {
  if (!CONFIG.cloudApi) return true
  try {
    await flush()
    if (localStorage.getItem(marker)) await api('logout')
    localStorage.removeItem(marker)
    localStorage.removeItem(challenge)
    scope = null
    detached = null
    detachedSnapshot = null
    if (active) attach(null)
    else label()
    return true
  } catch (err) {
    alert(err.message)
    return false
  }
}
export function changedCloud() {
  if (!active || !read) return
  const snapshot = JSON.stringify(read())
  if (snapshot === last) return
  last = pending = snapshot
  label('Saving…')
  clearTimeout(timer)
  timer = setTimeout(() => flush().catch(() => {}), 1200)
}
async function flush() {
  if (writing) await writing
  if (!pending || !active) return
  const ref = active
  const data = pending
  writing = api('save', { ...ref, tool, data: JSON.parse(data) }).then(result => {
    ref.revision = result.revision
    if (active === ref && pending === data) {
      pending = null
      label('Saved to cloud')
    }
  }).catch(err => {
    if (active === ref) label('Unsaved · ' + err.message)
    throw err
  }).finally(() => { writing = null })
  await writing
  if (pending) await flush()
}

function element(tag, text) {
  const el = document.createElement(tag)
  el.textContent = text
  return el
}
function button(text, fn, dark = false) {
  const el = element('button', text)
  el.type = 'button'
  el.className = 'btn btn-sm ' + (dark ? 'btn-dark' : 'btn-ghost')
  el.onclick = () => action(el, fn)
  return el
}
let notice, panel
async function action(el, fn) {
  el.disabled = true
  notice.textContent = ''
  try { await fn() }
  catch (err) {
    if (!scope) login()
    notice.textContent = err.message
    if (!dialog.open) dialog.showModal()
  } finally { el.disabled = false }
}
function show(title) {
  panel.replaceChildren(element('h2', title))
  notice.textContent = ''
  if (!dialog.open) dialog.showModal()
}
function form(title, type, value, submit, fn) {
  const field = element('input', '')
  field.type = type
  field.required = true
  field.maxLength = type === 'email' ? 254 : 80
  field.value = value
  field.setAttribute('aria-label', title)
  field.placeholder = title
  const send = button(submit, () => {})
  send.onclick = null
  send.type = 'submit'
  const box = element('form', '')
  box.append(field, send)
  box.onsubmit = e => {
    e.preventDefault()
    if (field.value.trim()) action(send, () => fn(field.value.trim()))
  }
  panel.append(box)
  field.select()
}
function login() {
  const localPro = !!proState().pro
  show(localPro ? 'Connect cloud saves' : 'Restore Pro')
  panel.append(element('p', localPro
    ? 'Pro is unlocked on this browser. Verify your Polar purchase email once to connect your cloud library. Open the link in this browser within 15 minutes.'
    : 'Use your Polar purchase email to unlock My designs. Open the link in this browser within 15 minutes.'))
  form('Purchase email', 'email', localPro ? prefillEmail() : '', 'Email me a link', async email => {
    const nonce = localStorage.getItem(challenge) || crypto.randomUUID()
    localStorage.setItem(challenge, nonce)
    await api('request', { email, challenge: nonce })
    notice.textContent = 'If this email has Pro, check your inbox and spam folder. If nothing arrives, contact support@printfit.app.'
  })
  panel.append(element('p', 'Cloud saves are optional. We use Polar to check your purchase, Resend to email you and a session cookie to remember this browser for 30 days. Cloudflare stores your named projects and settings. Models stay on your device.'))
  if (!localPro) {
    const buy = element('a', 'Get PrintFit Pro · $' + CONFIG.proPrice)
    buy.href = CONFIG.checkoutUrl
    buy.target = '_blank'
    buy.rel = 'noopener'
    panel.append(buy)
  }
}
function create() {
  if (!scope) return login()
  show(active ? 'Save a copy' : 'Save design')
  panel.append(element('p', 'Future edits to this project save automatically. Use Local draft to stop syncing.'))
  form('Design name', 'text', active ? (active.name.slice(0, 75) + ' copy') : '', 'Save to cloud', async name => {
    const data = structuredClone(read())
    const result = await api('create', { name, data, tool })
    attach({ ...result, name }, JSON.stringify(data))
    dialog.close()
    changedCloud()
  })
}

export function topDownPreview(raw, className = 'cloud-preview') {
  const svg = (tag, attrs) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
    return node
  }
  let layout
  try {
    layout = computeLayout(raw)
  } catch {
    return document.createTextNode('')
  }
  const { params: p, cells } = layout
  const tile = svg('svg', {
    class: className, 'aria-hidden': 'true', viewBox: '0 0 ' + p.drawerW + ' ' + p.drawerD
  })
  for (const cell of cells) {
    const { binW: w, binD: d, divX, divY } = cell
    const x = (p.drawerW - w) / 2 + cell.x
    const y = (p.drawerD - d) / 2 - cell.y
    const rx = layout.variants?.get(cell.key)?.params.cornerRadius ?? p.cornerRadius
    tile.append(svg('rect', { x, y, width: w, height: d, rx,
      fill: cell.color || (p.mode === 'laser' ? '#e6c28b' : p.binColor) }))
    let path = ''
    for (let i = 1; i <= divX; i++) path += 'M' + (x + w * i / (divX + 1)) + ' ' + y + 'v' + d
    for (let i = 1; i <= divY; i++) path += 'M' + x + ' ' + (y + d * i / (divY + 1)) + 'h' + w
    if (path) tile.append(svg('path', { d: path }))
  }
  return tile
}

function preview(item) {
  return topDownPreview(item.preview ?? {
    drawerW: item.width, drawerD: item.depth, cols: item.cols, rows: item.rows, split: true
  })
}

async function openDesign(ref, data) {
  if (data === undefined) ({ data } = await api('open', ref))
  const key = crypto.randomUUID()
  sessionStorage.setItem(key, JSON.stringify({ scope, tool, data, ref }))
  const path = '/'
  const target = path + '#design=' + key
  if (location.pathname === path) {
    history.replaceState(null, '', target)
    location.reload()
  } else location.assign(target)
}

async function exitDraft() {
  if (!detached || !scope) return
  const ref = detached
  const snapshot = read ? JSON.stringify(read()) : null
  const dirty = detachedSnapshot === null || snapshot !== detachedSnapshot
  if (dirty && !confirm(`Discard local draft changes and reopen "${ref.name}"?`)) return
  let data
  try {
    if (writing) await writing.catch(() => {})
    if (detached !== ref || !scope) return
    ({ data } = await api('open', ref))
  } catch (err) {
    show('Exit local draft')
    if (scope) panel.append(button('My designs', library))
    throw err
  }
  if (detached !== ref || !scope) return
  if (read && JSON.stringify(read()) !== snapshot && !confirm(`Discard local draft changes and reopen "${ref.name}"?`)) return
  await openDesign(ref, data)
}

async function library(trash = false, offset = 0) {
  if (!scope) return login()
  const { items: designs, more } = await api('list', { trash, offset })
  const items = designs.filter(item => item.tool === tool)
  show(trash ? 'Recently deleted' : 'My designs')
  panel.append(button(trash ? 'My designs' : 'Recently deleted', () => library(!trash)))
  if (trash) panel.append(element('p', 'Deleted designs are recoverable for 30 days.'))
  if (!items.length) panel.append(element('p', trash ? 'Trash is empty.' : 'Save your first project.'))
  for (const item of items) {
    const { id, revision, name } = item
    const ref = { id, revision, name }
    const card = element('article', '')
    const dimensions = Number.isFinite(item.width) && Number.isFinite(item.depth)
      ? ' · ' + item.width + ' × ' + item.depth + ' mm' : ''
    card.append(preview(item), element('strong', name), element('small',
      'PrintFit' + dimensions + ' · ' + new Date(item.updated).toLocaleString()))
    async function update(path, extra = {}) {
      const result = await api(path, { ...ref, ...extra })
      if (active?.id === id) {
        if (path === 'delete') attach(null)
        else {
          Object.assign(active, result, extra)
          label('Saved to cloud')
        }
      } else if (detached?.id === id) {
        if (path === 'delete') {
          detached = null
          detachedSnapshot = null
          label()
        } else {
          Object.assign(detached, result, extra)
          label()
        }
      }
      await library(trash)
    }
    if (trash) card.append(button('Restore', () => update('restore')))
    else card.append(
      button('Open', () => openDesign(ref), true),
      button('Rename', () => {
        show('Rename design')
        form('Name', 'text', name, 'Rename', next => update('rename', { name: next }))
      }),
      button('Duplicate', async () => {
        const { data } = await api('open', ref)
        await api('create', { data, tool, name: name.slice(0, 75) + ' copy' })
        await library()
      }),
      button('Delete', () => update('delete'))
    )
    panel.append(card)
  }
  if (offset) panel.append(button('Previous', () => library(trash, offset - 20)))
  if (more) panel.append(button('Next', () => library(trash, offset + 20)))
  panel.append(button('Sign out of cloud', async () => {
    if (await disconnectCloud()) location.reload()
  }))
}
export function mountCloud(snapshot, getPro) {
  read = snapshot
  if (typeof getPro === 'function') proState = getPro
  const bar = element('div', '')
  bar.className = 'cloud-bar'
  status = element('span', '')
  status.role = 'status'
  save = button('Save design', create, true)
  const browse = async () => {
    await flush()
    await library()
  }
  const designs = button('My designs', browse)
  bar.append(save, designs, status)
  draft = button('Local draft', () => (active ? detachCloud() : exitDraft()))
  bar.append(draft)
  document.querySelector('.hero').append(bar)
  dialog = element('dialog', '')
  dialog.className = 'cloud-dialog'
  dialog.setAttribute('aria-label', 'PrintFit Pro designs')
  panel = element('div', '')
  notice = element('p', '')
  notice.role = 'alert'
  dialog.append(button('Close', () => dialog.close()), panel, notice)
  document.body.append(dialog)
  attach(active, JSON.stringify(read()))
  for (const id of ['proInactive','proActive']) {
    const btn = button(scope ? 'My designs' : id === 'proActive' ? 'Connect cloud saves' : 'Restore Pro', () => {
      document.getElementById('proModal').close()
      return browse()
    })
    if (id === 'proActive') proActiveBtn = btn
    document.getElementById(id)?.append(btn)
  }
  window.addEventListener('online', () => flush().catch(() => {}))
  window.addEventListener('beforeunload', e => {
    if (pending) { e.preventDefault(); e.returnValue = '' }
  })
  window.addEventListener('storage', e => {
    if (e.key === marker || e.key === null) {
      scope = null
      detached = null
      detachedSnapshot = null
      if (active) attach(null)
      dialog.close()
      label('Cloud session changed · reload to reconnect')
    }
  })
  if (disconnected) label('Cloud disconnected · restore Pro or reload to reconnect')
  else if (problem) { login(); notice.textContent = problem }
  else if (restored) action(designs, browse)
}
