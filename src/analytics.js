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

  window.__pfTrack = bump
  bump('pv_' + slug(location.pathname))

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
