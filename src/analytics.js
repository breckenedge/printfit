(function () {
  var NS = 'printfit-app'
  var API = 'https://abacus.jasoncameron.dev/hit/' + NS + '/'

  function isOptedOut() {
    try {
      if (navigator.globalPrivacyControl === true) return true
    } catch (e) {}
    return false
  }

  function isAutomated() {
    try {
      if (navigator.webdriver === true) return true
    } catch (e) {}
    return false
  }

  function bump(key) {
    if (!key || isOptedOut() || isAutomated()) return
    try {
      fetch(API + encodeURIComponent(String(key).slice(0, 64)), { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true }).catch(function () {})
    } catch (e) {}
  }

  function slug(pathname) {
    var p = String(pathname || '/').replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '')
    if (!p) return 'home'
    return p.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 60)
  }

  // No browser identifier is created or sent. Local state is shared by tabs
  // on the same origin; only the UTC week of first export labels a counter.
  var RETENTION_KEY = 'printfit-retention-v1'
  var DAY = 24 * 60 * 60 * 1000
  var SESSION_GAP = 30 * 60 * 1000
  var exports = [
    'ev_drawer_single', 'ev_drawer_zip', 'ev_drawer_vase',
    'ev_drawer_open_bambu', 'ev_drawer_open_prusa', 'ev_drawer_open_orca',
    'ev_drawer_split', 'ev_laser_zip',
    'ev_skadisfit_download_hook', 'ev_skadisfit_download_shelf',
    'ev_skadisfit_download_bucket'
  ]

  function weekOf(ts) {
    var d = new Date(ts)
    d.setUTCHours(0, 0, 0, 0)
    d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7)
    return d.toISOString().slice(0, 10).replace(/-/g, '')
  }

  function retention(exported) {
    if (isOptedOut() || isAutomated()) return
    try {
      var now = Date.now()
      var saved = localStorage.getItem(RETENTION_KEY)
      var state = saved === null ? null : JSON.parse(saved)
      var milestones = []
      if (saved === null) {
        if (!exported) return
        state = { firstAt: now, lastAt: now, laterSession: false, return7: false, repeat30: false }
        milestones.push('first')
      } else {
        if (state && state.done === true) return
        // Skip invalid/clock-reversed state instead of restarting a cohort.
        // Once the 30-day window has closed, the existing marker is enough.
        if (!state || !Number.isFinite(state.firstAt) ||
            !Number.isFinite(state.lastAt) || state.firstAt > state.lastAt ||
            typeof state.laterSession !== 'boolean' || typeof state.return7 !== 'boolean' ||
            typeof state.repeat30 !== 'boolean' ||
            now < state.lastAt) return
        var age = now - state.firstAt
        if (age > 30 * DAY) {
          localStorage.setItem(RETENTION_KEY, JSON.stringify({ done: true }))
          return
        }
        var laterVisit = now - state.lastAt >= SESSION_GAP
        if (laterVisit) state.laterSession = true
        if (laterVisit && age <= 7 * DAY && !state.return7) {
          state.return7 = true
          milestones.push('return7')
        }
        if (exported && state.laterSession && !state.repeat30) {
          state.repeat30 = true
          milestones.push('repeat30')
        }
        state.lastAt = now
      }
      // Persist flags before bumping to avoid re-counting ordinary reloads.
      // A failed storage write skips the retention event (not the old analytics).
      localStorage.setItem(RETENTION_KEY, JSON.stringify(state))
      var prefix = 'ret_' + weekOf(state.firstAt) + '_'
      milestones.forEach(function (name) { bump(prefix + name) })
    } catch (e) {}
  }

  window.__pfTrack = function (key) {
    bump(key)
    retention(exports.indexOf(key) !== -1)
  }
  bump('pv_' + slug(location.pathname))
  retention(false)

  try {
    var qs = new URLSearchParams(location.search)
    function tag(prefix, value) {
      if (!value) return
      var clean = String(value).toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20)
      if (clean) bump('ref_' + prefix + '_' + clean)
    }
    tag('', qs.get('utm_source'))
    tag('cmp', qs.get('utm_campaign'))
    tag('term', qs.get('utm_term'))
  } catch (e) {}
})()
