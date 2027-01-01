/* Night School accounts. Separate from the VIRI community accounts: its own
   Supabase project, so a course account can never reach community data.
   While url and key are empty the pages behave as the mock-up. */
(function(){
  var CFG = window.NS_CONFIG || { url: '', key: '' };
  if (!CFG.url || !CFG.key) return;

  // the newsletter list lives in the main VIRI project (public key, as in db.js)
  var NEWS = { url: 'https://eohnjymuirxhkjqghumo.supabase.co', key: 'sb_publishable_03rO0S5GYdP843tBt1mRwQ_C3Vd2PHV' };
  var PROGRESS = /^viri-(week-\d|wkd-\d|fifteen|last|weekend-plan|focus-plan|wander)$/;
  var base = location.href.split(/[?#]/)[0].replace(/[^\/]*$/, '');
  var params = new URLSearchParams(location.search);
  var client;

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function keys() { try { return Object.keys(localStorage).filter(function (k) { return PROGRESS.test(k); }); } catch (e) { return []; } }
  function snapshot() { var o = {}; keys().forEach(function (k) { o[k] = ls(k); }); return o; }

  // hide the mock link once accounts are real
  var hide = document.querySelector('#su-check a.su-go'); if (hide) hide.style.display = 'none';

  var ready = new Promise(function (done, fail) {
    if (window.supabase) return done();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = done; s.onerror = fail; document.head.appendChild(s);
  }).then(function () {
    client = window.supabase.createClient(CFG.url, CFG.key);
    client.auth.onAuthStateChange(function (event) { if (event === 'PASSWORD_RECOVERY') newPassword(); });
    return client;
  });

  /* keep the flags the pages already read in step with the real session */
  function adopt(user) {
    var m = user.user_metadata || {}, saved = m.progress || {}, changed = ls('viri-mock-signed') === null;
    ls('viri-mock-signed', '1');
    if (m.first_name) ls('viri-mock-name', m.first_name);
    Object.keys(saved).forEach(function (k) { if (PROGRESS.test(k) && ls(k) === null) { ls(k, saved[k]); changed = true; } });
    if (m.newsletter && !m.newsletter_added) subscribe(user.email);
    return changed;
  }
  function subscribe(email) {
    fetch(NEWS.url + '/rest/v1/rpc/subscribe', {
      method: 'POST', headers: { apikey: NEWS.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_email: email, p_source: 'night-school' })
    }).then(function (r) { if (r.ok) client.auth.updateUser({ data: { newsletter_added: true } }); }).catch(function () {});
  }

  var last = '';
  function save() {
    if (!client || !ls('viri-mock-signed')) return;
    var now = JSON.stringify(snapshot());
    if (now === last) return;
    last = now;
    client.auth.updateUser({ data: { progress: JSON.parse(now) } }).then(function (r) { if (r.error) last = ''; });
  }
  var timer;
  document.addEventListener('click', function () { clearTimeout(timer); timer = setTimeout(save, 1500); });
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });

  ready.then(function () { return client.auth.getSession(); }).then(function (r) {
    var session = r.data.session;
    if (session) {
      var changed = adopt(session.user), start = params.get('start');
      if (params.get('reset')) return;
      if (start === 'weekend' || start === 'month') location.replace(base + 'welcome.html#' + start);
      else if (changed) location.reload();
    } else if (ls('viri-mock-signed')) {
      ls('viri-mock-signed', null); location.reload();
    }
  }).catch(function () {});

  function say(form, text) {
    var p = form.querySelector('.ns-msg');
    if (!p) { p = document.createElement('p'); p.className = 'su-fine ns-msg'; p.setAttribute('role', 'alert'); form.appendChild(p); }
    p.textContent = text;
  }
  function course() { var n = ''; try { n = sessionStorage.getItem('viri-next') || ''; } catch (e) {} return /^weekend/.test(n) ? 'weekend' : 'month'; }

  // show the login form with the address filled in, and say why
  function already(email) {
    ['join', 'login', 'forgot', 'check'].forEach(function (x) { document.getElementById('su-' + x).hidden = x !== 'login'; });
    var login = document.getElementById('su-login');
    login.querySelector('[type=email]').value = email;
    document.querySelector('#su-forgot [type=email]').value = email;
    var p = login.querySelector('.ns-have');
    if (!p) { p = document.createElement('p'); p.className = 'ns-have'; p.setAttribute('role', 'alert'); login.insertBefore(p, login.querySelector('label')); }
    p.textContent = 'You already have a VIRI account with this email. Log in below, or reset your password if you don’t remember it.';
    say(login, '');
    login.querySelector('[type=password]').focus();
  }

  // capture phase on window, so this runs instead of the mock handlers
  window.addEventListener('submit', function (e) {
    var f = e.target;
    if (!/^su-(join|login|forgot)$/.test(f.id)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var button = f.querySelector('button.su-go');
    function val(sel) { var i = f.querySelector(sel); return i ? i.value.trim() : ''; }
    var email = val('[type=email]').toLowerCase(), pass = (f.querySelector('[type=password]') || {}).value;
    button.disabled = true; say(f, '');
    ready.then(function () {
      if (f.id === 'su-join') {
        var boxes = f.querySelectorAll('[type=checkbox]');
        return client.auth.signUp({ email: email, password: pass, options: {
          emailRedirectTo: base + 'browse.html?start=' + course(),
          data: { first_name: val('[autocomplete=given-name]'), last_name: val('[autocomplete=family-name]'),
                  adult_confirmed_at: new Date().toISOString(), newsletter: boxes[1].checked } } })
          .then(function (r) {
            // an address that already has an account: no email goes out, and the
            // server says so with an empty identities list (or a plain error)
            var u = r.data && r.data.user;
            if ((r.error && (r.error.code === 'user_already_exists' || /already (been )?registered/i.test(r.error.message))) ||
                (!r.error && u && u.identities && !u.identities.length)) return already(email);
            if (r.error) return say(f, r.error.message);
            document.getElementById('su-to').textContent = email;
            ['join', 'login', 'forgot', 'check'].forEach(function (x) { document.getElementById('su-' + x).hidden = x !== 'check'; });
            f.reset();
          });
      }
      if (f.id === 'su-login') {
        return client.auth.signInWithPassword({ email: email, password: pass }).then(function (r) {
          if (r.error) return say(f, /confirm/i.test(r.error.message) ? 'Open the link we emailed you first, then log in.' : 'That email and password do not match.');
          adopt(r.data.user);
          location.href = typeof window.after === 'function' ? window.after() : 'desk.html';
        });
      }
      return client.auth.resetPasswordForEmail(email, { redirectTo: base + 'browse.html?reset=1' }).then(function () {
        document.getElementById('su-sent').textContent = 'If that email has an account, the link is on its way.';
      });
    }).catch(function () { say(f, 'We could not connect. Please try again.'); })
      .then(function () { button.disabled = false; });
  }, true);

  function newPassword() {
    if (document.getElementById('ns-reset')) return;
    var g = document.createElement('div');
    g.id = 'ns-reset'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', 'Choose a new password');
    g.style.cssText = 'position:fixed;inset:0;z-index:999;background:#f4eee2;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Jost,sans-serif;color:#253140';
    g.innerHTML = '<form style="width:100%;max-width:340px;text-align:center"><h2>Choose a new password</h2><input type="password" required minlength="8" autocomplete="new-password" aria-label="New password" style="width:100%;box-sizing:border-box;padding:12px;font-size:16px"><button style="margin-top:14px;background:#345578;color:#fbf8f1;border:0;border-radius:40px;padding:13px 30px;font-size:16px">Save password</button><p role="alert"></p></form>';
    document.body.appendChild(g);
    g.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation();
      client.auth.updateUser({ password: g.querySelector('input').value }).then(function (r) {
        if (r.error) g.querySelector('p').textContent = r.error.message;
        else location.replace(base + 'desk.html');
      });
    });
  }

  var out = document.getElementById('out');
  if (out) {
    var del = document.createElement('button'); del.type = 'button'; del.textContent = 'Delete my account';
    del.className = 'del-acct';
    ready.then(function () { return client.auth.getSession(); }).then(function (r) { if (r.data.session) document.getElementById('desk').appendChild(del); });
    del.onclick = function () {
      if (!confirm('Delete your account and saved progress? This cannot be undone.')) return;
      client.rpc('delete_my_account').then(function (r) {
        if (r.error) return alert('That did not work. Email info@vitalityritual.org and we will delete it.');
        keys().forEach(function (k) { ls(k, null); }); ls('viri-mock-signed', null); ls('viri-mock-name', null);
        client.auth.signOut().catch(function () {}).then(function () { location.href = 'browse.html#guides'; });
      });
    };
  }

  // a new first name has to reach the account, or the next visit puts the old one back
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#rename')) return;
    var name = ls('viri-mock-name');
    if (name) ready.then(function () { return client.auth.updateUser({ data: { first_name: name } }); }).catch(function () {});
  });

  // signing out: save, end the session, and leave nothing behind on a shared computer
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#out')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    ready.then(function () {
      return client.auth.updateUser({ data: { progress: snapshot() } }).then(function () { return client.auth.signOut(); });
    }).catch(function () {}).then(function () {
      keys().forEach(function (k) { ls(k, null); });
      ls('viri-mock-signed', null); ls('viri-mock-name', null);
      location.href = 'browse.html#guides';
    });
  }, true);
})();
