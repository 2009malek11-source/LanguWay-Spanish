/* Languway Spanish: optional anonymous statistics and error reports for the central LANGUWAY project.
   Runs ONLY after the visitor ticks the statistics option in the privacy banner (L.consent.stats()). Never sends a name, e-mail, IP address,
   lesson answers or any identifier. Failures are silent: statistics must never break the app. */
(function () {
  'use strict';
  var URL0 = 'https://vswynduzyaepnapyflfm.supabase.co', KEY = 'sb_publishable_cAtfUYyFhQy9uc5BNVxV_Q_P8lz5Pxt', SITE = 'spanish';
  function on() { try { var L = window.LWS; return !!(L && L.consent && L.consent.stats && L.consent.stats()); } catch (e) { return false; } }
  function send(fn, body, keep) { try { fetch(URL0 + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: !!keep, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).catch(function () {}); } catch (e) { /* ignore */ } }
  var u = navigator.userAgent;
  function info() {
    var w = window.innerWidth || 1024, pwa = 'no', net = '';
    try { pwa = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone ? 'yes' : 'no'; net = (navigator.connection && navigator.connection.effectiveType) || ''; } catch (e) { /* ignore */ }
    return { d: /Mobi|Android|iPhone|iPad/i.test(u) ? 'mobile' : 'desktop',
      b: /Edg\//.test(u) ? 'edge' : /OPR\//.test(u) ? 'opera' : /Firefox\//.test(u) ? 'firefox' : /Chrome\//.test(u) ? 'chrome' : /Safari\//.test(u) ? 'safari' : 'other',
      os: /Android/.test(u) ? 'android' : /iPhone|iPad|iPod/.test(u) ? 'ios' : /Windows/.test(u) ? 'windows' : /Mac OS/.test(u) ? 'macos' : /CrOS/.test(u) ? 'chromeos' : /Linux/.test(u) ? 'linux' : 'other',
      scr: w < 400 ? 'xs' : w < 600 ? 's' : w < 1000 ? 'm' : w < 1400 ? 'l' : 'xl', pwa: pwa, net: net, v: 'spanish', ui: (document.documentElement.lang || 'es').slice(0, 5) };
  }
  function scrub(t) { return String(t || '').replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, '[jwt]').replace(/(password|token|apikey|key|secret|authorization)["'=:\s]+[^\s"',;]+/gi, '$1=[x]').replace(/([?#][^\s)]*)/g, '').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[mail]').slice(0, 400); }
  function route() { return (location.hash || '#/').replace(/^#\/?/, '').split(/[/?]/)[0] || 'home'; }
  var sentVisit = false, seen = {}, n = 0;
  function visit() {
    if (sentVisit || !on()) return; sentVisit = true; setTimeout(beat, 500);
    var ev = Object.assign(info(), { n: 'visit', day: new Date().toISOString().slice(0, 10) });
    send('central_log', { p_site: SITE, p_events: [ev] });
    window.addEventListener('load', function () { setTimeout(function () { try { var nv = performance.getEntriesByType('navigation')[0]; if (nv) send('central_log', { p_site: SITE, p_events: [Object.assign(info(), { n: 'perf', day: new Date().toISOString().slice(0, 10), load: Math.round(nv.loadEventEnd), dom: Math.round(nv.domContentLoadedEventEnd), ttfb: Math.round(nv.responseStart) })] }); } catch (e) { /* ignore */ } }, 0); });
  }
  function report(kind, msg, stack) {
    var m = scrub(msg), h = kind + m; if (seen[h] || n >= 10 || !on()) return; seen[h] = 1; n++;
    send('central_log_error', { p_site: SITE, p_errors: [Object.assign(info(), { kind: kind, msg: m, stack: scrub(stack).slice(0, 600), route: route() })] });
  }
  window.addEventListener('error', function (e) { report('js', e.message, e.error && e.error.stack); });
  window.addEventListener('unhandledrejection', function (e) { var r = e.reason; report('promise', r && (r.message || r.code || r), r && r.stack); });
  document.addEventListener('lws:consent', visit);
  window.addEventListener('load', function () { setTimeout(visit, 1500); });
  /* explicit events (lesson opened / finished, quiz score): only the lesson id and percentage, never answers */
  var queue = [], qt = 0;
  function flush(keep) { if (!on() || !queue.length) return; var b = queue; queue = []; send('central_log', { p_site: SITE, p_events: b }, keep); }
  window.LWStats = { track: function (name, props) { if (!on()) return; queue.push(Object.assign(info(), { n: String(name).slice(0, 40), day: new Date().toISOString().slice(0, 10) }, props || {})); if (queue.length > 30) queue.shift(); clearTimeout(qt); qt = setTimeout(flush, 5000); } };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(true); });
  /* session heartbeat: start + a ping every minute while the page is visible; shows the admin real usage time (needs the statistics consent) */
  var SID = ''; try { SID = sessionStorage.getItem('lw.sid') || ''; if (!SID) { SID = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(12)), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); sessionStorage.setItem('lw.sid', SID); } } catch (e) { SID = ''; }
  function token() { try { var s = JSON.parse(localStorage.getItem('lg.central.sess') || 'null'); return s && s.exp > Date.now() ? s.access : null; } catch (e) { return null; } }
  function beat() {
    if (!SID || !on() || document.visibilityState === 'hidden') return;
    var i = info(); i.w = window.innerWidth; i.h = window.innerHeight; i.dl = (navigator.language || '').slice(0, 10);
    try { if (navigator.connection && navigator.connection.rtt != null) i.rtt = navigator.connection.rtt; var nv = performance.getEntriesByType('navigation')[0]; if (nv && nv.loadEventEnd) { i.load = Math.round(nv.loadEventEnd); i.ttfb = Math.round(nv.responseStart); } } catch (e) { /* ignore */ }
    var t = token();
    try { fetch(URL0 + '/rest/v1/rpc/central_session', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + (t || KEY), 'Content-Type': 'application/json' }, body: JSON.stringify({ p_site: SITE, p_sid: SID, p_info: i }), credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).catch(function () {}); } catch (e) { /* ignore */ }
  }
  setTimeout(beat, 2500); setInterval(beat, 60000);
})();
