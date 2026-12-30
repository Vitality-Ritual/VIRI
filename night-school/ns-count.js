/* Counts Night School page visits with GoatCounter, the same counter as the main
   site (no cookies, nothing personal). It sends the page name, never the full
   address: links from account emails carry private codes after the ? and #. */
(function () {
  var host = location.hostname, END = 'https://vitalityritual.goatcounter.com/count';
  var live = /(^|\.)vitalityritual\.org$/.test(host);
  function get(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  var q = new URLSearchParams(location.search);
  var tag = (q.get('from') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  var pin = (q.get('pin') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  // a copied address should not be counted as Pinterest again
  if (q.has('from') || q.has('pin')) {
    q.delete('from'); q.delete('pin');
    var rest = q.toString();
    try { history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) {}
  }
  var ref = '';
  try { var r = new URL(document.referrer); ref = r.hostname === host ? '' : r.origin + r.pathname; } catch (e) {}
  // night-school/ forwards to browse.html and leaves the first referrer here
  if (!ref) { ref = get('viri-ns-ref'); }
  set('viri-ns-ref', '');
  if (tag && (!get('viri-from') || get('viri-from') === 'direct')) set('viri-from', tag);

  function send(path, title, event, from) {
    var o = { p: path, t: title, s: screen.width, r: from, e: event ? 'true' : '', rnd: Math.random().toString(36).slice(2, 7) };
    var url = END + '?' + Object.keys(o).filter(function (k) { return o[k] !== '' && o[k] != null; })
      .map(function (k) { return k + '=' + encodeURIComponent(o[k]); }).join('&');
    if (!live) { (window.nsCounted = window.nsCounted || []).push(url); return; }
    var off = ''; try { off = localStorage.getItem('skipgc'); } catch (e) {}
    if (off === 't' || navigator.webdriver) return;
    var i = new Image(); i.referrerPolicy = 'origin'; i.src = url;
  }

  var page = location.pathname.split('/').pop().replace(/\.html$/, ''), last = null;
  function view() {
    var path = '/night-school/' + (page === 'browse' || page === 'index' ? '' : page), title = document.title;
    if (page === 'browse') {
      var h = location.hash;
      if (h === '#join' || h === '#login') { path += 'account'; title = 'Night School: create account or sign in'; }
      else if (/^#course=\d+$/.test(h)) { path += 'course-' + h.slice(8); title = 'Night School: course page'; }
    }
    if (path === last) return;
    var first = last === null; last = path;
    send(path, title, false, first ? (tag || ref) : '');
  }
  function start() {
    view();
    if (tag) send('ns-from-' + tag + (pin ? '-' + pin : ''), 'Night School visit from ' + tag + (pin ? ', pin ' + pin : ''), true, tag);
    if (page === 'browse') {
      addEventListener('hashchange', view);
      document.addEventListener('click', function () { setTimeout(view, 60); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
