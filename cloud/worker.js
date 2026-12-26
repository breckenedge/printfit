import { CONFIG } from '../src/config.js'

const day = 86400000
const cookie = '__Host-printfit'
const random = () => crypto.randomUUID() + crypto.randomUUID()
async function hash(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
}
function check(ok, status = 400) {
  if (!ok) throw new Response(null, { status })
}
async function polar(env, path) {
  const res = await fetch('https://api.polar.sh/v1/customers/' + path, {
    headers: { Authorization: 'Bearer ' + env.POLAR_TOKEN }
  })
  check(res.ok, 503)
  return res.json()
}
async function eligible(env, id, binding) {
  const state = await polar(env, encodeURIComponent(id) + '/state')
  return state.id === id && state.organization_id === CONFIG.polarOrgId &&
    await hash(state.email.toLowerCase()) === binding &&
    state.granted_benefits.some(b => b.benefit_id === CONFIG.polarBenefitId)
}
async function limited(db, key, max, period) {
  const now = Date.now()
  const row = await db.prepare(`INSERT INTO limits VALUES (?,1,?)
    ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 WHERE hits<? RETURNING hits`)
    .bind(await hash(key + ':' + Math.floor(now / period)), now + period, max).first()
  return !row
}
async function sendLink(env, email, ip, challenge) {
  const db = env.DB
  const binding = await hash(email)
  if (await limited(db, 'ip:' + ip, 10, 3600000) ||
      await limited(db, 'mail:' + binding, 3, 3600000)) return
  const query = new URLSearchParams({ organization_id: CONFIG.polarOrgId, email })
  const { items } = await polar(env, '?' + query)
  const buyer = items.find(c => c.email?.toLowerCase() === email && c.organization_id === CONFIG.polarOrgId)
  if (!buyer || !await eligible(env, buyer.id, binding)) return
  if (await limited(db, 'outbound', 90, day)) return
  const token = random()
  await db.prepare("INSERT INTO access VALUES (?, 'link', ?, ?, ?)")
    .bind(await hash(token + challenge), buyer.id, Date.now() + 900000, binding).run()
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.FROM, to: [buyer.email], subject: 'Restore PrintFit Pro',
      text: 'Open this link in the browser where you requested it within 15 minutes.\n\n' +
        env.SITE + '/#restore=' + token + '\n\nIf you did not request this, ignore this email.' })
  })
  if (!res.ok) throw new Error('Delivery failed')
}
async function route(req, env, ctx, headers) {
  const db = env.DB
  const now = Date.now()
  check(req.method === 'POST' && req.headers.get('Content-Type') === 'application/json')
  check(Number(req.headers.get('Content-Length')) <= 70000, 413)
  const body = await req.text()
  check(body.length <= 70000, 413)
  let p
  try { p = JSON.parse(body) } catch { check(false) }
  check(p && typeof p === 'object')
  const path = new URL(req.url).pathname
  const token = req.headers.get('Cookie')?.match(/(?:^|; *)__Host-printfit=([^;]+)/)?.[1]
  const digest = await hash(token || '')
  const setSession = value => headers.set('Set-Cookie', cookie + '=' + value +
    '; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=' + (value ? 30 * 86400 : 0))
  if (path === '/request' || path === '/verify') {
    check(typeof p.challenge === 'string' && /^[a-f0-9-]{36}$/.test(p.challenge))
    if (path === '/request') {
      check(typeof p.email === 'string' && p.email.length <= 254 && /^[^@\s]+@[^@\s]+$/.test(p.email))
      ctx.waitUntil(sendLink(env, p.email.toLowerCase(), req.headers.get('CF-Connecting-IP'), p.challenge)
        .catch(() => console.error('PrintFit restoration unavailable')))
      return {}
    }
    check(typeof p.token === 'string' && p.token.length === 72)
    const link = await db.prepare("DELETE FROM access WHERE digest=? AND kind='link' AND expires>? RETURNING *")
      .bind(await hash(p.token + p.challenge), now).first()
    check(link && await eligible(env, link.owner, link.binding), 401)
    const next = random()
    await db.batch([
      db.prepare('DELETE FROM access WHERE digest=?').bind(digest),
      db.prepare("INSERT INTO access VALUES (?, 'session', ?, ?, ?)").bind(await hash(next), link.owner, now + 30 * day, link.binding)
    ])
    setSession(next)
    return {}
  }
  if (path === '/logout') {
    await db.prepare('DELETE FROM access WHERE digest=?').bind(digest).run()
    setSession('')
    return {}
  }
  const session = await db.prepare("SELECT * FROM access WHERE digest=? AND kind='session' AND expires>?").bind(digest, now).first()
  check(session, 401)
  const { owner } = session
  // Pin each tab to the session it opened. A different customer may sign in in another tab.
  const scope = await hash('scope:' + digest)
  if (path === '/session') {
    if (!await eligible(env, owner, session.binding)) {
      await db.prepare('DELETE FROM access WHERE owner=? AND binding=?').bind(owner, session.binding).run()
      setSession('')
      check(false, 401)
    }
    return { scope }
  }
  check(p.scope === scope, 401)
  if (path === '/list') {
    const filter = p.trash ? 'deleted > ?' : 'deleted IS NULL'
    const args = p.trash ? [owner, now - 30 * day] : [owner]
    check(Number.isSafeInteger(p.offset) && p.offset >= 0)
    const { results } = await db.prepare(`SELECT id,name,tool,revision,updated,deleted,data FROM designs
      WHERE owner=? AND tool='drawer' AND ${filter} ORDER BY updated DESC,id LIMIT 21 OFFSET ?`).bind(...args, p.offset).all()
    const items = results.slice(0, 20).map(({ data, ...item }) => {
      const { state, mode } = JSON.parse(data)
      const { drawerW: width, drawerD: depth, cols, rows } = state
      const preview = { mode, drawerW: width, drawerD: depth, cols, rows }
      for (const key of ['margin', 'gap', 'wall', 'cornerRadius', 'scoop', 'divX', 'divY', 'table',
        'binColor', 'binColors', 'lightweight', 'split', 'bedX', 'bedY']) preview[key] = state[key]
      return { ...item, width, depth, cols, rows, preview }
    })
    return { items, more: results.length > 20 }
  }
  if (path === '/create' || path === '/rename') {
    check(typeof p.name === 'string' && p.name.trim() && p.name.length <= 80)
  }
  if (path === '/create' || path === '/save') {
    check(p.tool === 'drawer' && p.data?.v === 1 && p.data.state &&
      typeof p.data.state === 'object' && !Array.isArray(p.data.state))
    check(new TextEncoder().encode(JSON.stringify(p.data)).length <= 65536, 413)
  }
  if (path === '/create') {
    const id = crypto.randomUUID()
    await db.prepare('INSERT INTO designs(id,owner,name,tool,data,updated) VALUES (?,?,?,?,?,?)')
      .bind(id, owner, p.name.trim(), p.tool, JSON.stringify(p.data), now).run()
    return { id, revision: 1 }
  }
  check(typeof p.id === 'string' && Number.isSafeInteger(p.revision))
  const keys = [owner, p.id, p.revision]
  const where = "owner=? AND id=? AND revision=? AND tool='drawer'"
  if (path === '/open') {
    const row = await db.prepare('SELECT data,tool FROM designs WHERE ' + where + ' AND deleted IS NULL').bind(...keys).first()
    check(row, 409)
    return { data: JSON.parse(row.data), tool: row.tool }
  }
  let field, value
  switch (path) {
    case '/save': field = 'data'; value = JSON.stringify(p.data); break
    case '/rename': field = 'name'; value = p.name.trim(); break
    case '/delete': field = 'deleted'; value = now; break
    case '/restore': field = 'deleted'; value = null; break
    default: check(false, 404)
  }
  const condition = path === '/restore' ? 'deleted > ?' : 'deleted IS NULL'
  if (path === '/restore') keys.push(now - 30 * day)
  const saved = await db.prepare(`UPDATE designs SET ${field}=?, updated=?, revision=revision+1
    WHERE ${where} AND ${condition} RETURNING revision`)
    .bind(value, now, ...keys).first()
  check(saved, 409)
  return saved
}

export default {
  async fetch(req, env, ctx) {
    if (req.headers.get('Origin') !== env.SITE) return new Response(null, { status: 403 })
    const headers = new Headers({
      'Access-Control-Allow-Origin': env.SITE, 'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store', Vary: 'Origin'
    })
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    try {
      const result = await route(req, env, ctx, headers)
      return Response.json(result, { headers })
    } catch (err) {
      return new Response(null, { headers, status: err instanceof Response ? err.status : 503 })
    }
  },
  async scheduled(event, env) {
    const now = Date.now()
    await env.DB.batch([
      env.DB.prepare('DELETE FROM access WHERE expires<=?').bind(now),
      env.DB.prepare('DELETE FROM limits WHERE expires<=?').bind(now),
      env.DB.prepare('DELETE FROM designs WHERE deleted<=?').bind(now - 30 * day)
    ])
  }
}
