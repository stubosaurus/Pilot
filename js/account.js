// Accounts and cross-device sync through the Supabase HTTP APIs (Auth + PostgREST), without an SDK.
// Off unless window.PF_CONFIG.backend is set (js/config.js). Guest mode (no account) always works.
// Data kept server-side: email (auth), display name, age band "13plus", and the same study-state document as localStorage.
(() => {
const { R, A, on, ic, esc, toast } = window.APX;
const X = window.APX, app = document.getElementById('app'), cfg = window.PF_CONFIG || {}, B = cfg.backend;
const SKEY = 'apexly-session', PKEY = 'apexly-pending', pending = type => { try { localStorage.setItem(PKEY, JSON.stringify({ type, t: Date.now() })); } catch (e) {} }, synthetic = e => /^[^@\s]+@([^@\s]+\.test|example\.(com|org|net))$/i.test(e);
let ses = null, rev = 0, dirty = false, status = '', timer = 0, busy = false;

// ---------- session storage: localStorage only when the student chose to save on this device ----------
const keep = () => { try { if (ses && X.consent === 'save') localStorage.setItem(SKEY, JSON.stringify(ses)); else localStorage.removeItem(SKEY); } catch (e) {} };
try { ses = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { ses = null; }
const setSes = s => { ses = s && { access_token: s.access_token, refresh_token: s.refresh_token, expires_at: Date.now() + (s.expires_in || 3600) * 1000, user: s.user && { id: s.user.id, email: s.user.email } }; keep(); };

// ---------- HTTP ----------
async function call(path, { method = 'GET', body, auth = true, prefer } = {}) {
  if (auth && ses && Date.now() > ses.expires_at - 60000) await refresh();
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(B.url + path, { method, signal: ctl.signal, headers: { apikey: B.anonKey, Authorization: 'Bearer ' + (auth && ses ? ses.access_token : B.anonKey), 'Content-Type': 'application/json', ...(prefer ? { Prefer: prefer } : {}) }, body: body && JSON.stringify(body) });
    const data = r.status === 204 ? null : await r.json().catch(() => null);
    if (r.status === 401 && auth && ses) { setSes(null); render(); }
    if (!r.ok) throw Object.assign(new Error((data && (data.error_description || data.msg || data.message)) || 'Request failed'), { status: r.status });
    return data;
  } finally { clearTimeout(t); }
}
async function refresh() {
  const r = await fetch(B.url + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: B.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: ses.refresh_token }) }).catch(() => null);
  if (r && r.ok) setSes(await r.json()); else if (r) { setSes(null); }
}

// ---------- sync ----------
const pull = async () => (await call(`/rest/v1/user_state?select=state,rev,updated_at&user_id=eq.${ses.user.id}`))[0] || null;
// Merge two state documents without double counting: numbers take the larger value, lists union, objects merge.
function merge(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    const key = x => x && typeof x === 'object' && 'id' in x ? 'id:' + x.id : JSON.stringify(x), m = new Map();
    for (const x of [...a, ...b]) if (!m.has(key(x))) m.set(key(x), x);
    return [...m.values()];
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') { const o = { ...a }; for (const k of Object.keys(b)) o[k] = k in a ? merge(a[k], b[k]) : b[k]; return o; }
  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  return b ?? a;
}
async function push() {
  if (!ses || busy) return; busy = true; status = 'Saving…'; paint();
  try {
    for (let i = 0; i < 3; i++) {
      const rows = rev ? await call(`/rest/v1/user_state?user_id=eq.${ses.user.id}&rev=eq.${rev}`, { method: 'PATCH', body: { state: X.S }, prefer: 'return=representation' })
        : await call('/rest/v1/user_state', { method: 'POST', body: { user_id: ses.user.id, state: X.S }, prefer: 'return=representation' }).catch(e => { if (e.status === 409) return []; throw e; });
      if (rows.length) { rev = rows[0].rev; dirty = false; status = 'Saved to your account'; break; }
      const remote = await pull(); rev = remote ? remote.rev : 0; if (remote) X.replaceState(merge(remote.state, X.S)); // another device saved first
    }
  } catch (e) { status = 'Not saved yet (offline?). Will retry.'; dirty = true; }
  busy = false; paint();
}
X.onSave = () => { if (!ses) return; dirty = true; clearTimeout(timer); timer = setTimeout(push, 1500); };
async function startSync(fresh) {
  status = 'Syncing…'; paint();
  try {
    const remote = await pull(), local = X.hasData();
    if (!remote) { rev = 0; await push(); if (local) toast('This device\'s progress is now saved to your account'); }
    else if (!local || !fresh) { rev = remote.rev; X.replaceState(remote.state); status = 'Up to date'; }
    else return X.dialog({ title: 'Combine progress?', body: 'This browser has progress that is not in your account yet. Combine them (keeps the higher score for each item and all bookmarks, tests and mistakes), or use only your account\'s progress?', ok: 'Combine both', cancel: 'Use account only' },
      () => { rev = remote.rev; X.replaceState(merge(remote.state, X.S)); push(); render(); }, () => { rev = remote.rev; X.replaceState(remote.state); status = 'Up to date'; render(); });
  } catch (e) { status = 'Could not reach your account. Working offline.'; }
  render();
}
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !ses || busy) return;
  if (dirty) return push();
  const r = await pull().catch(() => null); if (r && r.rev > rev) { rev = r.rev; X.replaceState(r.state); render(); }
});

// ---------- links from email (confirmation, password recovery) arrive as #access_token=… ----------
if (B && /^#(access_token|error)=/.test(location.hash)) {
  const p = new URLSearchParams(location.hash.slice(1));
  history.replaceState(null, '', location.pathname + location.search + (p.get('error') ? '#/account?err=link' : p.get('type') === 'recovery' ? '#/account?reset=1' : '#/account?welcome=1'));
  // Accept tokens only for a flow started in this browser within the hour (blocks login CSRF with someone else's link).
  let pend = null; try { pend = JSON.parse(localStorage.getItem(PKEY) || 'null'); localStorage.removeItem(PKEY); } catch (e) {}
  const ok = pend && pend.type === p.get('type') && Date.now() - pend.t < 3600000;
  if (p.get('access_token') && !ok && !p.get('error')) history.replaceState(null, '', location.pathname + location.search + '#/account?err=other');
  if (p.get('access_token') && ok) { ses = { access_token: p.get('access_token'), refresh_token: p.get('refresh_token'), expires_at: Date.now() + (+p.get('expires_in') || 3600) * 1000, user: null };
    call('/auth/v1/user').then(u => { ses.user = { id: u.id, email: u.email }; keep(); startSync(true); }).catch(() => { setSes(null); render(); }); }
}

// ---------- UI ----------
const render = () => window.APX.render();
const paint = () => { const el = document.getElementById('syncst'); if (el) el.textContent = status; chromeLink(); };
function chromeLink() {
  const a = document.getElementById('acctLink'); if (!a) return; a.hidden = !B;
  a.innerHTML = ic('user') + `<span>${ses ? 'Account' : 'Sign in'}</span>`;
}
const field = (id, label, type, extra = '') => `<label class="f" for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${extra}>`;
const years = () => { const y = new Date().getFullYear(); return Array.from({ length: 90 }, (_, i) => y - i); };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const devNote = cfg.signup === 'dev' ? '<p class="note-draft">Development mode: use a fictional address ending in .test (for example, sam@example.test). Real registration is not open.</p>' : '';

R.account = args => {
  chromeLink();
  if (!B) { app.innerHTML = `<h1>Account</h1><p class="muted">Accounts are not available yet. ${esc(window.BRAND?.name || 'PolyFive')} works fully without one: your progress stays in this browser, and you can export it from <a class="link" href="#/profile">Privacy &amp; your data</a>.</p>`; return; }
  if (ses && ses.user && args.reset) {
    app.innerHTML = `<h1>Choose a new password</h1><form class="card narrow" id="fReset">${field('np', 'New password (at least 10 characters)', 'password', 'minlength="10" required autocomplete="new-password"')}<div class="row" style="margin-top:16px"><button class="btn pri">Save password</button></div><p class="small muted" role="alert" id="fmsg"></p></form>`;
    return;
  }
  if (ses && ses.user) {
    app.innerHTML = `<h1>Your account</h1><p class="muted">Signed in as <b>${esc(ses.user.email)}</b>. <span id="syncst" aria-live="polite">${esc(status)}</span></p>
    <div class="grid g2" style="margin-top:24px;align-items:start">
      <section class="card" aria-labelledby="ap"><h2 id="ap">Profile</h2><form id="fName">${field('dn', 'Display name (a nickname, not your real name)', 'text', 'maxlength="24" required autocomplete="off" value="' + esc(X.S.name) + '"')}<div class="row" style="margin-top:12px"><button class="btn">Save name</button></div></form>
        <p class="small muted" style="margin-top:16px">Your progress, tests, bookmarks, flashcard and mistake lists, and appearance settings sync to this account. ${esc(window.BRAND?.name || 'PolyFive')} stores your email, display name and the fact that you confirmed you are 13 or older; nothing else about you.</p></section>
      <section class="card" aria-labelledby="am"><h2 id="am">Manage</h2><div class="stack">
        <button class="btn" data-click="acctSync">Sync now</button>
        <button class="btn" data-click="acctPw">Change password</button>
        <button class="btn" data-click="acctExport">Download account data (JSON)</button>
        <button class="btn" data-click="acctOut">Sign out</button>
        <button class="btn danger" data-click="acctDelete">Delete account</button></div>
        <p class="small muted" style="margin-top:12px">Signing out removes your progress from this browser; it stays in your account.</p></section></div>`;
    return;
  }
  const tab = args.tab === 'new' && cfg.signup ? 'new' : args.tab === 'forgot' ? 'forgot' : 'in';
  const tabs = `<div class="seg" role="group" aria-label="Account"><a class="${tab === 'in' ? 'on' : ''}" href="#/account" aria-current="${tab === 'in' ? 'page' : 'false'}">Sign in</a>${cfg.signup ? `<a class="${tab === 'new' ? 'on' : ''}" href="#/account?tab=new" aria-current="${tab === 'new' ? 'page' : 'false'}">Create account</a>` : ''}</div>`;
  const intro = `<h1>Account</h1><p class="muted">Optional. Everything works without an account; an account keeps your progress in sync across devices.${cfg.signup ? '' : ' Account registration is not open yet.'}</p>${args.welcome ? '<p class="good">Email confirmed. You are signed in.</p>' : ''}${args.err === 'other' ? '<p class="bad">That link was opened in a different browser, or came from someone else. If it is yours, your email is confirmed: sign in with your password here. To reset a password, request the link from this browser.</p>' : args.err ? '<p class="bad">That link is invalid or has expired. Request a new one.</p>' : ''}${devNote}`;
  const forms = {
    in: `<form class="card narrow" id="fIn" novalidate>${field('em', 'Email', 'email', 'required autocomplete="email"')}${field('pw', 'Password', 'password', 'required autocomplete="current-password"')}<div class="row wrap between" style="margin-top:16px"><button class="btn pri">Sign in</button><a class="link small" href="#/account?tab=forgot">Forgot password?</a></div><p class="small" role="alert" id="fmsg"></p></form>`,
    forgot: `<form class="card narrow" id="fForgot" novalidate><h2>Reset your password</h2>${field('em', 'Email', 'email', 'required autocomplete="email"')}<div class="row" style="margin-top:16px"><button class="btn pri">Email me a reset link</button></div><p class="small" role="alert" id="fmsg"></p></form>`,
    new: `<form class="card narrow" id="fNew" novalidate>${field('em', 'Email', 'email', 'required autocomplete="email"')}${field('pw', 'Password (at least 10 characters)', 'password', 'minlength="10" required autocomplete="new-password"')}${field('dn', 'Display name (a nickname, not your real name)', 'text', 'maxlength="24" autocomplete="off" placeholder="Student"')}
      <fieldset class="f"><legend>Date of birth</legend><p class="small muted">Used only to check your age. It is not stored.</p><div class="row wrap"><label class="sr-only" for="bm">Birth month</label><select id="bm" required><option value="">Month</option>${MONTHS.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select><label class="sr-only" for="by">Birth year</label><select id="by" required><option value="">Year</option>${years().map(y => `<option>${y}</option>`).join('')}</select></div></fieldset>
      <div class="row" style="margin-top:16px"><button class="btn pri">Create account</button></div><p class="small" role="alert" id="fmsg"></p></form>`
  };
  app.innerHTML = intro + tabs + forms[tab];
};

const msg = (t, bad = true) => { const m = document.getElementById('fmsg'); if (m) { m.className = 'small ' + (bad ? 'bad' : 'good'); m.textContent = t; } };
const val = id => (document.getElementById(id)?.value || '').trim();
const ageOK = () => { const m = +val('bm'), y = +val('by'), now = new Date(); if (val('bm') === '' || !y) return null; let a = now.getFullYear() - y; if (now.getMonth() < m) a--; return a >= 13; };
const redirect = () => location.origin + location.pathname;

app.addEventListener('submit', async e => {
  const f = e.target; if (!['fIn', 'fNew', 'fForgot', 'fReset', 'fName'].includes(f.id)) return; e.preventDefault();
  const btn = f.querySelector('button.pri, button'); btn.disabled = true;
  try {
    if (f.id === 'fIn') {
      if (!val('em') || !val('pw')) return msg('Enter your email and password.');
      try { setSes(await call('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email: val('em'), password: val('pw') } })); }
      catch (e) { if (e.status === 400) return msg('Email or password is incorrect, or the account is not confirmed yet.'); throw e; }
      toast('Signed in'); await startSync(true);
    } else if (f.id === 'fNew') {
      const em = val('em'), pw = document.getElementById('pw').value, ok = ageOK();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return msg('Enter a valid email address.');
      if (cfg.signup === 'dev' && !synthetic(em)) return msg('Development mode accepts only fictional addresses ending in .test.');
      if (pw.length < 10) return msg('Use a password of at least 10 characters.');
      if (ok === null) return msg('Choose your birth month and year.');
      if (!ok) { f.outerHTML = '<div class="card narrow"><h2>Thanks for your interest</h2><p>Accounts are not available for students under 13 yet. You can keep using every part of the site without an account; your progress stays in this browser.</p></div>'; return; }
      pending('signup'); await call('/auth/v1/signup', { method: 'POST', auth: false, body: { email: em, password: pw, data: { age_band: '13plus', display_name: val('dn') || 'Student' }, redirect_to: redirect() } });
      f.outerHTML = `<div class="card narrow"><h2>Check your email</h2><p>If this address can be registered, we sent a confirmation link to <b>${esc(em)}</b>. Open it on this device to finish.</p>${cfg.signup === 'dev' ? `<button class="btn" ${on('click', 'devMail', em)}>Open development mailbox</button>` : ''}</div>`;
    } else if (f.id === 'fForgot') {
      if (!val('em')) return msg('Enter your email.');
      pending('recovery'); await call('/auth/v1/recover', { method: 'POST', auth: false, body: { email: val('em'), redirect_to: redirect() } });
      msg('If an account uses that address, a reset link is on its way.', false);
      if (cfg.signup === 'dev') f.insertAdjacentHTML('beforeend', `<button type="button" class="btn" ${on('click', 'devMail', val('em'))}>Open development mailbox</button>`);
    } else if (f.id === 'fReset') {
      const pw = document.getElementById('np').value; if (pw.length < 10) return msg('Use at least 10 characters.');
      await call('/auth/v1/user', { method: 'PUT', body: { password: pw } }); toast('Password changed'); location.hash = '#/account';
    } else if (f.id === 'fName') {
      const n = val('dn').slice(0, 24); if (!n) return msg('Enter a display name.');
      await call(`/rest/v1/profiles?id=eq.${ses.user.id}`, { method: 'PATCH', body: { display_name: n } }); X.S.name = n; X.save(); toast('Name saved');
    }
  } catch (err) { msg(err.status === 429 ? 'Too many attempts. Wait a minute and try again.' : err.message || 'Something went wrong.'); }
  finally { btn.disabled = false; }
});

A.devMail = async em => { const m = await fetch(B.url + '/__dev/mail?to=' + encodeURIComponent(em)).then(r => r.json()).catch(() => null); if (m && m.link) location.href = m.link; else toast('No message yet'); };
A.acctSync = () => (dirty ? push() : startSync(false));
A.acctPw = () => { location.hash = '#/account?reset=1'; };
A.acctExport = async () => {
  try {
    const [profile, row] = await Promise.all([call(`/rest/v1/profiles?id=eq.${ses.user.id}`), pull()]);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ email: ses.user.email, profile: profile[0], state: row && row.state, exported: new Date().toISOString() }, null, 2)], { type: 'application/json' }));
    a.download = 'polyfive-account.json'; a.click();
  } catch (e) { toast('Could not download your data'); }
};
A.acctOut = async () => {
  if (dirty) await push();
  await call('/auth/v1/logout', { method: 'POST' }).catch(() => {});
  setSes(null); rev = 0; status = ''; X.replaceState({}); toast('Signed out'); location.hash = '#/account'; render();
};
A.acctDelete = () => X.dialog({ title: 'Delete your account?', body: 'This permanently deletes your account, profile and synced progress. Progress in this browser stays until you delete it on Privacy & your data. This cannot be undone.', ok: 'Delete account', danger: true }, async () => {
  try { await call('/rest/v1/rpc/delete_my_account', { method: 'POST', body: {} }); setSes(null); rev = 0; toast('Account deleted'); location.hash = '#/account'; render(); }
  catch (e) { toast('Could not delete the account. Try again.'); }
});

window.APX.afterRender = (prev => () => { prev?.(); chromeLink(); })(window.APX.afterRender);
if (B && ses && ses.user) startSync(false);
})();
