/*
 * PrintFit anonymous, cookieless counters.
 *
 * Increments aggregate counters on abacus.jasoncameron.dev — no cookies, no
 * identifiers, no referrer, nothing personal. Skipped when the browser sends
 * Global Privacy Control, and for automated browsers (QA / Lighthouse), so
 * only real visitors are counted. Optional utm_source is counted as a
 * separate referrer tag (ref_<source>) for launch and ad links.
 */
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
      fetch(API + encodeURIComponent(String(key).slice(0, 64)), { mode: 'cors', cache: 'no-store', keepalive: true }).catch(function () {})
    } catch (e) {}
  }

  function slug(pathname) {
    var p = String(pathname || '/').replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '')
    if (!p) return 'home'
    return p.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 60)
  }

  window.__pfTrack = bump
  bump('pv_' + slug(location.pathname))

  // Campaign / launch attribution: ?utm_source=hn -> ref_hn
  try {
    var source = new URLSearchParams(location.search).get('utm_source')
    if (source) {
      var clean = String(source).toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20)
      if (clean) bump('ref_' + clean)
    }
  } catch (e) {}
})()
