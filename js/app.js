(() => {
// ================= state =================
const KEY = 'apexly-state-v1';
const DEF = { name: 'Student', sparks: 0, earned: 0, daily: {}, courses: {}, streak: { days: 0, last: null }, run: 0, bestRun: 0,
  favs: [], bookmarks: [], reports: {}, tests: [], owned: ['theme-ocean', 'av-owl'], equipped: { theme: 'ocean', avatar: '🦉', title: '' },
  inv: { freeze: 0, double: 0, hint: 0 }, doubleLeft: 0, ach: {}, guides: {}, frq: 0, perfect: 0, challenge: null, light: true, game: true, unlimitedRun: 0, units: {}, gread: {} };
// Storage consent: 'save' = localStorage, 'none' = memory only, null = not chosen yet (nothing written until chosen).
const CKEY = 'apexly-consent', ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
let consent = ls.get(CKEY);
// Strip characters that could break out of HTML/attribute/JS contexts from any stored or imported data.
const clean = v => typeof v === 'string' ? v.replace(/[<>"`\\]/g, '').slice(0, 5000) : typeof v === 'number' ? (Number.isFinite(v) ? v : 0) : Array.isArray(v) ? v.slice(0, 5000).map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).slice(0, 5000).map(([k, x]) => [clean(k), clean(x)])) : typeof v === 'boolean' || v === null ? v : null;
const load = t => { try { const o = clean(JSON.parse(t || '{}')); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
// Keep only fields whose type matches DEF, and drop entries that would break renderers (bad courses, unknown question ids).
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const statMap = o => Object.fromEntries(Object.entries(o).filter(([, v]) => isObj(v) && Number.isFinite(v.a) && Number.isFinite(v.c)));
function shape(o, d = DEF) {
  const r = structuredClone(d); if (!isObj(o)) return r;
  for (const k in d) { const v = o[k], t = d[k];
    if (Array.isArray(t)) { if (Array.isArray(v)) r[k] = v; }
    else if (isObj(t)) { if (isObj(v)) r[k] = Object.keys(t).length ? shape(v, t) : v; }
    else if (t === null) { if (v === null || typeof v === 'string') r[k] = v; }
    else if (typeof v === typeof t) r[k] = v; }
  if (d !== DEF) return r;
  const known = id => typeof id === 'string' && QUESTIONS.some(q => q.id === id);
  r.courses = statMap(r.courses); r.daily = statMap(r.daily);
  r.units = Object.fromEntries(Object.entries(r.units).filter(([c, v]) => courseById(c) && isObj(v)).map(([c, v]) => [c, statMap(v)]));
  r.favs = r.favs.map(validCfg).filter(Boolean).slice(0, 4);
  r.bookmarks = r.bookmarks.filter(known);
  r.tests = r.tests.filter(t => isObj(t) && Number.isFinite(t.id) && Array.isArray(t.qids) && t.qids.every(known) && isObj(t.cfg) && (t.cfg.course === 'mixed' || validCfg(t.cfg)))
    .map(t => Object.assign({ title: 'Practice test', date: '', ans: {}, rub: {}, res: {}, score: 0, max: 0, got: 0 }, t)).slice(0, 100);
  r.owned = r.owned.filter(x => typeof x === 'string'); if (r.equipped.title === 'Grinder') r.equipped.title = 'Steady Learner'; r.reports = Object.fromEntries(Object.entries(r.reports).filter(([, v]) => typeof v === 'string'));
  r.gread = Object.fromEntries(Object.entries(r.gread).filter(([, v]) => Array.isArray(v)).map(([c, v]) => [c, v.filter(Number.isInteger)]));
  for (const k of ['sparks', 'earned', 'doubleLeft', 'run', 'bestRun']) r[k] = Math.max(0, r[k]);
  return r;
}
let S = shape(consent === 'none' ? {} : load(ls.get(KEY)));
const persist = () => { if (consent === 'save') ls.set(KEY, JSON.stringify(S)); };
const save = () => { persist(); chrome(); };
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (d = new Date()) => d.toLocaleDateString('en-CA');
const addDays = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return day(d); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qById = id => QUESTIONS.find(q => q.id === id);
const toast = m => { const d = document.createElement('div'); d.innerHTML = m; $('#toast').append(d); setTimeout(() => d.remove(), 3500); };
const pct = (c, a) => a ? Math.round(100 * c / a) : 0;
const ICONS = { book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>', chart: '<path d="M4 4v16h16M8 16v-5M12 16V7M16 16v-8"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', file: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>', layers: '<path d="M12 3 2 8l10 5 10-5zM2 13l10 5 10-5"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>', flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>' };
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;

// ================= economy =================
function touchStreak() {
  const t = day(), l = S.streak.last;
  if (l === t) return;
  if (l === addDays(t, -1)) S.streak.days++;
  else S.streak.days = 1;
  S.streak.last = t;
}
function earn(base, why) {
  let amt = base;
  if (S.doubleLeft > 0) { amt *= 2; S.doubleLeft--; }
  amt = Math.round(amt);
  S.sparks += amt; S.earned += amt;
  const d = S.daily[day()] ||= { a: 0, c: 0, s: 0 }; d.s = (d.s || 0) + amt;
  return amt;
}
// record one graded item. frac = 0..1 credit
function record(q, frac) {
  touchStreak();
  const d = S.daily[day()] ||= { a: 0, c: 0, s: 0 };
  const cs = S.courses[q.c] ||= { a: 0, c: 0 };
  const ok = frac >= 0.999;
  const us = (S.units[q.c] ||= {})[q.u] ||= { a: 0, c: 0 };
  d.a++; cs.a++; us.a++; if (ok) { d.c++; cs.c++; us.c++; }
  if (q.type === 'frq') S.frq++;
  let got = 0;
  if (frac > 0) {
    const base = q.type === 'frq' ? 6 * q.rubric.reduce((s, r) => s + r[0], 0) * frac : [0, 8, 10, 14][q.d];
    S.run = ok ? S.run + 1 : 0;
    got = earn(base + (ok ? Math.min(S.run - 1, 10) * 0.5 : 0));
  } else S.run = 0;
  S.bestRun = Math.max(S.bestRun, S.run);
  return got;
}

// ================= grading =================
function autoRubric(q, text) {
  const t = (text || '').toLowerCase().replace(/\s+/g, ' ');
  return q.rubric.map(r => r[2].some(k => t.includes(k.toLowerCase())));
}
const numOk = (q, v) => { if (v == null || v === '') return false; let x = String(v).trim(); if (x.includes('/')) { const [a, b] = x.split('/'); x = a / b; } return Math.abs(+x - q.ans) <= Math.max(1e-6, Math.abs(q.ans) * 5e-4); };
const maxPts = q => q.type === 'frq' ? q.rubric.reduce((s, r) => s + r[0], 0) : 1;

// ================= achievements =================
const totals = () => Object.values(S.daily).reduce((t, d) => (t.a += d.a, t.c += d.c, t), { a: 0, c: 0 });
const ACH = [
  ['first', 'check', 'First Step', 'Answer your first question', () => totals().a >= 1, 25],
  ['c50', 'target', 'Getting Warm', 'Answer 50 questions correctly', () => totals().c >= 50, 100],
  ['c250', 'book', 'Bookworm', 'Answer 250 questions correctly', () => totals().c >= 250, 300],
  ['c1000', 'layers', 'Scholar', 'Answer 1,000 questions correctly', () => totals().c >= 1000, 1000],
  ['run5', 'chart', 'On Fire', 'Get 5 correct in a row', () => S.bestRun >= 5, 50],
  ['run15', 'chart', 'Unstoppable', 'Get 15 correct in a row', () => S.bestRun >= 15, 200],
  ['read4', 'book', 'Curious', 'Read 4 units of a study guide', () => Object.values(S.gread).some(v => v.filter(k => k > 0).length >= 4), 75],
  ['read8', 'book', 'Cover to Cover', 'Read every unit of a finished course', () => COURSES.some(c => c.status === 'ready' && c.units.every((_, i) => S.gread[c.id]?.includes(i + 1))), 250],
  ['exam1', 'clock', 'Exam Day', 'Finish a full-length practice exam', () => S.tests.some(t => t.qids.length >= 60), 500],
  ['test1', 'file', 'Test Taker', 'Finish a generated test', () => S.tests.length >= 1, 50],
  ['test10', 'file', 'Exam Veteran', 'Finish 10 tests', () => S.tests.length >= 10, 300],
  ['perfect', 'check', 'Flawless', 'Score 100% on a test with 5+ questions', () => S.perfect >= 1, 200],
  ['frq5', 'pen', 'Free Responder', 'Complete 5 FRQs', () => S.frq >= 5, 100],
  ['all', 'layers', 'Renaissance', 'Practice every unit of a finished course', () => COURSES.some(c => c.status === 'ready' && c.units.every((_, i) => S.units[c.id]?.[i])), 500],
  ['guide', 'book', 'Reader', 'Open 3 study guides', () => Object.keys(S.guides).length >= 3, 50],
  ['challenge', 'target', 'Daily Challenger', 'Complete a daily challenge', () => !!S.challenge, 50],
];
function checkAch() {
  let n = 0;
  for (const [id, , name, , fn, rew] of ACH) if (!S.ach[id] && fn()) { S.ach[id] = day(); S.sparks += rew; S.earned += rew; if (S.game) toast(`Achievement unlocked: <b>${name}</b> · +${rew} Sparks`); n++; }
  if (n) checkAch();
}
const commit = () => { checkAch(); save(); };

// ================= shop =================
const SHOP = [
  ['theme-ocean', 'Theme', 'Ocean', 0, { theme: 'ocean' }, '#2563eb'],
  ['theme-emerald', 'Theme', 'Emerald', 400, { theme: 'emerald' }, '#059669'],
  ['theme-violet', 'Theme', 'Violet', 500, { theme: 'violet' }, '#7c3aed'],
  ['theme-sunset', 'Theme', 'Sunset', 600, { theme: 'sunset' }, '#ea580c'],
  ['theme-rose', 'Theme', 'Rose', 600, { theme: 'rose' }, '#e11d48'],
  ['theme-gold', 'Theme', 'Gold', 1500, { theme: 'gold' }, '#ca8a04'],
  ['av-owl', 'Avatar', 'Owl', 0, { avatar: '🦉' }], ['av-fox', 'Avatar', 'Fox', 200, { avatar: '🦊' }], ['av-cat', 'Avatar', 'Cat', 200, { avatar: '🐱' }],
  ['av-rocket', 'Avatar', 'Rocket', 400, { avatar: '🚀' }], ['av-brain', 'Avatar', 'Big Brain', 600, { avatar: '🧠' }], ['av-dragon', 'Avatar', 'Dragon', 1200, { avatar: '🐉' }], ['av-crown', 'Avatar', 'Crown', 3000, { avatar: '👑' }],
  ['ti-grinder', 'Title', 'Steady Learner', 300, { title: 'Steady Learner' }], ['ti-scholar', 'Title', 'Scholar', 800, { title: 'Scholar' }], ['ti-five', 'Title', '5 Club', 1500, { title: '5 Club' }], ['ti-1600', 'Title', '1600 Bound', 1500, { title: '1600 Bound' }],
];
const POWER = [
  ['double', 'layers', 'Double Sparks', 'Doubles Sparks earned on your next 25 rewards.', 400],
  ['hint', 'target', '50/50 Hint', 'Removes two wrong choices in Unlimited mode.', 60],
];
function applyLook() {
  document.documentElement.dataset.accent = S.equipped.theme;
  document.documentElement.dataset.theme = S.light ? 'light' : 'dark';
}

// ================= chrome =================
function chrome() {
  applyLook();
  const lg = $('#logo'); if (!lg.dataset.b) { lg.innerHTML = BRAND.mark + `<span>${esc(BRAND.name)}</span>`; lg.setAttribute('aria-label', BRAND.name + ' home'); lg.dataset.b = 1; const fb = $('#fbrand'); if (fb) fb.innerHTML = BRAND.mark + `<span>${esc(BRAND.name)}</span>`; }
  $('#themeBtn').textContent = S.light ? 'Dark mode' : 'Light mode';
  document.querySelectorAll('[data-game]').forEach(a => { a.hidden = !S.game; });
  const r = (location.hash.split('/')[1] || '').split('?')[0], sec = { course: 'guides', test: 'practice', unlimited: 'practice' }[r] || r;
  document.querySelectorAll('nav .links>a').forEach(a => { const on = a.getAttribute('href') === '#/' + sec; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}
$('#themeBtn').onclick = () => { S.light = !S.light; save(); };
const toTop = $('#toTop'); addEventListener('scroll', () => { toTop.hidden = scrollY < 1200; document.body.classList.toggle('scrolled', scrollY > 4); }, { passive: true });

// ================= question pool =================
function pool(cfg) {
  return QUESTIONS.filter(q => q.c === cfg.course && (!cfg.units?.length || cfg.units.includes(q.u)) && (cfg.diff === 'all' || q.d === +cfg.diff) &&
    (cfg.type === 'mix' || (cfg.type === 'frq' ? q.type === 'frq' : q.type !== 'frq')));
}
const defCfg = c => ({ course: c, n: 10, time: 15, type: 'mcq', diff: 'all', units: [] });
function int(v, lo, hi, d) { v = Math.round(+v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; }
function validCfg(x) { const c = courseById(x?.course); if (!c) return null; return { course: c.id, n: int(x.n, 1, 50, 10), time: int(x.time, 1, 180, 15), type: ['mcq', 'mix', 'frq'].includes(x.type) ? x.type : 'mcq', diff: ['all', '1', '2', '3'].includes(String(x.diff)) ? String(x.diff) : 'all', units: Array.isArray(x.units) ? [...new Set(x.units.map(u => int(u, 0, c.units.length - 1, 0)))] : [] }; }
const cfgLabel = c => `${c.n} qs · ${c.time} min · ${{ mcq: 'MCQ', mix: 'MCQ+FRQ', frq: 'FRQ' }[c.type]}`;

// ================= renderers =================
const R = {};
const A = window.A = {};
// Delegated events (CSP without 'unsafe-inline'): data-click/change/input="action", data-args='[JSON]'.
// Arg tokens: $v value, $n numeric value, $c checked, $f first file, $el element.
const on = (t, name, ...args) => `data-${t}="${name}"` + (args.length ? ` data-args='${JSON.stringify(args).replace(/&/g, '&amp;').replace(/'/g, '&#39;')}'` : '');
const ARG = { $v: el => el.value, $n: el => +el.value, $c: el => el.checked, $f: el => el.files[0], $el: el => el };
const ACT = {
  chart: m => { A.chartMode = m; render(); }, range: r => { A.range = r; render(); }, filter: x => { A.filter = x; render(); },
  ans: (id, v) => { A.test.ans[id] = v; }, utext: v => { A.U.text = v; }, hash: v => { location.hash = v; },
  pickGo: id => { A.pick(id); location.hash = '#/practice'; },
  skip: () => document.getElementById('app').focus(),
  top: () => { scrollTo(0, 0); document.getElementById('app').focus({ preventScroll: true }); },
};
['click', 'change', 'input'].forEach(t => document.addEventListener(t, e => {
  const el = e.target.closest?.(`[data-${t}]`); if (!el) return;
  if (el.hasAttribute('data-prevent')) e.preventDefault();
  const args = JSON.parse(el.dataset.args || '[]').map(a => typeof a === 'string' && ARG[a] ? ARG[a](el) : a);
  (ACT[el.dataset[t]] || A[el.dataset[t]])(...args);
}));

// ---------- dashboard ----------
R.dashboard = () => {
  const t = S.daily[day()] || { a: 0, c: 0 }, tot = totals();
  const range = A.range || 30, chartMode = A.chartMode || 'heat';
  const sum = n => { let a = 0; for (let i = 0; i < n; i++) a += (S.daily[addDays(day(), -i)] || {}).a || 0; return a; };
  const chDone = S.challenge === day();
  const favs = S.favs.map((f, i) => `<li><button class="link-btn" ${on('click','startCfg',i)}>${esc(courseById(f.course)?.name || 'Practice')}</button> <span class="muted small">${cfgLabel(f)}</span></li>`).join('');
  const mastery = COURSES.filter(c => S.courses[c.id]).map(c => { const s = S.courses[c.id]; return `<li><div class="row between small"><a class="link" href="#/course/${c.id}">${esc(c.name)}</a><span class="muted">${s.c} of ${s.a} correct · ${pct(s.c, s.a)}%</span></div><div class="bar" role="progressbar" aria-label="${esc(c.name)} accuracy" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(s.c, s.a)}"><i style="width:${pct(s.c, s.a)}%"></i></div></li>`; }).join('');
  app.innerHTML = `<h1>Your progress</h1><p class="muted">Everything here is stored only in this browser.</p>
  <dl class="stats"><div><dt>Answered today</dt><dd>${t.a}</dd></div><div><dt>Accuracy today</dt><dd>${t.a ? pct(t.c, t.a) + '%' : '–'}</dd></div><div><dt>Study streak</dt><dd>${S.streak.days} day${S.streak.days === 1 ? '' : 's'}</dd></div><div><dt>All time</dt><dd>${tot.a} <span class="muted small">${tot.a ? pct(tot.c, tot.a) + '% correct' : ''}</span></dd></div></dl>
  <div class="grid cgrid">
    <section class="card" aria-labelledby="cm"><h2 id="cm">Courses</h2>${mastery ? `<ul class="plain mastery">${mastery}</ul><p class="small muted">Open a course to see accuracy by unit.</p>` : `<p class="muted">Nothing to track yet. A good first session:</p><ol class="startlist"><li><a class="link" href="#/guides/ap-bio">Read Unit 1 of the AP Biology guide</a></li><li><a class="link" href="#/course/ap-bio">Take a unit quiz</a> to see where you stand</li><li>Review the explanations for anything you missed</li></ol>`}</section>
    <div class="stack">
      <section class="card" aria-labelledby="dc"><h2 id="dc">Daily challenge</h2><p class="muted small">Five mixed questions, the same for everyone today.${chDone ? ' Done for today.' : S.game ? ' Worth 100 bonus Sparks.' : ''}</p><button class="btn ${chDone ? '' : 'pri'}" data-click="challenge">${chDone ? 'Play again' : 'Start challenge'}</button></section>
      <section class="card" aria-labelledby="sp"><h2 id="sp">Saved presets</h2>${favs ? `<ul class="plain">${favs}</ul>` : '<p class="muted small">Save a session setup on the Practice page to start it here in one click.</p>'}</section>
    </div>
  </div>
  <section class="card" style="margin-top:20px" aria-labelledby="qa"><div class="row between wrap"><h2 id="qa">Questions answered</h2><div class="seg" role="group" aria-label="Chart type"><button class="${chartMode === 'heat' ? 'on' : ''}" aria-pressed="${chartMode === 'heat'}" ${on('click','chart','heat')}>Calendar</button><button class="${chartMode === 'line' ? 'on' : ''}" aria-pressed="${chartMode === 'line'}" ${on('click','chart','line')}>Line</button></div></div>
    <p class="small muted">This week ${sum(7)} · Last 30 days ${sum(30)} · All time ${tot.a}</p>
    ${chartMode === 'heat' ? heatmap() : countLine()}</section>
  <section class="card" style="margin-top:20px" aria-labelledby="ao"><div class="row between wrap"><h2 id="ao">Accuracy over time</h2><div class="seg" role="group" aria-label="Range"><button class="${range === 30 ? 'on' : ''}" aria-pressed="${range === 30}" ${on('click','range',30)}>30 days</button><button class="${range === 90 ? 'on' : ''}" aria-pressed="${range === 90}" ${on('click','range',90)}>90 days</button></div></div>${accChart(range)}</section>`;
};
function heatmap() {
  let cells = ''; const start = addDays(day(), -(25 * 7 + new Date().getDay()));
  const max = Math.max(1, ...Object.values(S.daily).map(d => d.a));
  for (let i = 0; i < 26 * 7; i++) { const d = addDays(start, i); if (d > day()) { cells += '<i style="opacity:0"></i>'; continue; } const a = (S.daily[d] || {}).a || 0; cells += `<i title="${d}: ${a} answered" style="${a ? `background:var(--good);opacity:${0.25 + 0.75 * a / max}` : ''}"></i>`; }
  return `<div class="heat">${cells}</div>`;
}
function countLine() {
  const days = [...Array(30)].map((_, i) => addDays(day(), i - 29)), v = days.map(d => (S.daily[d] || {}).a || 0), max = Math.max(5, ...v);
  const pts = v.map((y, i) => `${i * 1000 / 29},${180 - 170 * y / max}`).join(' ');
  return `<svg viewBox="0 0 1000 190" width="100%" height="160" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="var(--acc2)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="row between muted small"><span>${days[0]}</span><span>today</span></div>`;
}
function gauge(p, a) {
  const r = 90, len = Math.PI * r, f = len * p / 100;
  return `<svg viewBox="0 0 240 150" width="100%" height="220"><path d="M30 130 A90 90 0 0 1 210 130" fill="none" stroke="var(--line)" stroke-width="14" stroke-linecap="round"/>
  <path d="M30 130 A90 90 0 0 1 210 130" fill="none" stroke="var(--acc2)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${f} ${len}"/>
  <text x="120" y="122" text-anchor="middle" font-size="44" font-weight="700" fill="var(--text)">${a ? p + '%' : '—'}</text></svg>`;
}
function accChart(n) {
  const days = [...Array(n)].map((_, i) => addDays(day(), i - n + 1)), W = 1000, H = 200;
  const X = i => 40 + i * (W - 50) / (n - 1), Y = p => 10 + (H - 20) * (1 - p / 100);
  const pts = [], avg = [];
  days.forEach((d, i) => {
    const x = S.daily[d]; if (x?.a) pts.push([X(i), Y(pct(x.c, x.a))]);
    let a = 0, c = 0; for (let k = 0; k < 7; k++) { const y = S.daily[addDays(d, -k)]; if (y) { a += y.a; c += y.c; } }
    if (a) avg.push([X(i), Y(100 * c / a)]);
  });
  let a7 = 0, c7 = 0; for (let k = 0; k < 7; k++) { const y = S.daily[addDays(day(), -k)]; if (y) { a7 += y.a; c7 += y.c; } }
  const grid = [0, 25, 50, 75, 100].map(p => `<line x1="40" x2="${W}" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="0" y="${Y(p) + 4}" font-size="12" fill="var(--muted)">${p}%</text>`).join('');
  return `<div class="chips"><span>7-day accuracy ${a7 ? pct(c7, a7) + '%' : '—'}</span><span>${pts.length} active days</span><span style="border-color:var(--acc2)">● Daily</span><span style="border-color:var(--warn)">— 7-day avg</span></div>
  <svg viewBox="0 0 ${W} ${H}" width="100%" height="220">${grid}
  ${pts.length > 1 ? `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--acc2)" stroke-width="2"/>` : ''}
  ${avg.length > 1 ? `<polyline points="${avg.join(' ')}" fill="none" stroke="var(--warn)" stroke-width="2"/>` : ''}
  ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--acc2)"/>`).join('')}</svg>
  ${pts.length ? '' : '<p class="muted small">No answers in this range yet.</p>'}`;
}

// ---------- practice ----------
R.practice = (args) => {
  if (args.c) { try { A.cfg = validCfg(JSON.parse(atob(args.c))); } catch { } history.replaceState(null, '', '#/practice'); }
  A.cfg ||= defCfg(COURSES[0].id);
  const c = A.cfg, course = courseById(c.course), f = A.filter || 'All', s = (A.search || '').toLowerCase();
  const list = COURSES.filter(x => (f === 'All' || x.exam === f) && x.name.toLowerCase().includes(s));
  const avail = pool(c).length, isFav = S.favs.some(x => JSON.stringify(x) === JSON.stringify(c));
  const seg = (k, opts) => `<div class="seg" role="group" aria-labelledby="qt">${opts.map(([v, l]) => `<button aria-pressed="${c[k] == v}" class="${c[k] == v ? 'on' : ''}" ${on('click','set',String(k),String(v))}>${l}</button>`).join('')}</div>`;
  app.innerHTML = `<h1>Practice</h1><p class="muted">Choose a course, set up a session, then take a timed test or practice one question at a time.</p>
  <div class="grid cgrid pgrid">
    <div class="card"><div class="row between wrap" style="margin-bottom:12px"><h2 style="margin:0">Courses</h2><div class="seg" role="group" aria-label="Filter courses">${['All', 'AP', 'SAT'].map(x => `<button class="${f === x ? 'on' : ''}" aria-pressed="${f === x}" ${on('click','filter',x)}>${x}</button>`).join('')}</div></div>
      <label class="sr-only" for="csearch">Search courses</label><input id="csearch" type="search" placeholder="Search courses" value="${esc(A.search || '')}" ${on('input','csearch','$el')} style="margin-bottom:8px">
      <div class="list" role="group" aria-label="Courses">${list.map(x => `<button class="item ${x.id === c.course ? 'on' : ''}" aria-pressed="${x.id === c.course}" ${on('click','pick',x.id)}><span>${x.name}${x.status === 'ready' ? '' : ' <span class="muted small">(draft)</span>'}</span><span class="muted small">${QUESTIONS.filter(q => q.c === x.id).length} questions</span></button>`).join('') || '<p class="muted small">No courses match.</p>'}</div></div>
    <div class="card"><h2 style="margin:0">${course.name}</h2><p class="muted small" style="margin:4px 0 0">Session settings</p>
      <div class="grid g2" style="gap:12px"><div><label class="f" for="cn">Number of questions</label><input id="cn" type="number" min="1" max="50" value="${c.n}" ${on('change','set','n','$n')}></div>
      <div><label class="f" for="ct">Time limit (minutes)</label><input id="ct" type="number" min="1" max="180" value="${c.time}" ${on('change','set','time','$n')}></div></div>
      <span class="f" id="qt">Question type</span>${seg('type', [['mcq', 'MCQ'], ['mix', 'MCQ + FRQ'], ['frq', 'FRQ']])}
      <div class="grid g2" style="gap:12px"><div><label class="f" for="cd">Difficulty</label><select id="cd" ${on('change','set','diff','$v')}>${[['all', 'All difficulties'], [1, 'Easy'], [2, 'Medium'], [3, 'Hard']].map(([v, l]) => `<option value="${v}" ${c.diff == v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div><span class="f" id="cu">Units</span><details class="dd"><summary class="ddsum" aria-labelledby="cu cus"><span id="cus">${c.units.length ? c.units.length + ' selected' : 'All units'}</span></summary><div>${course.units.map((u, i) => `<label><input type="checkbox" ${c.units.includes(i) ? 'checked' : ''} ${on('change','unit',i,'$c')}>${u}</label>`).join('')}</div></details></div></div>
      <p class="small ${avail ? 'muted' : 'bad'}" role="status">${avail} matching question${avail === 1 ? '' : 's'} in the bank${avail && avail < c.n ? ` (the test will use all ${avail})` : ''}.</p>
      <div class="grid g2" style="gap:12px"><button class="btn pri" ${avail ? '' : 'disabled'} data-click="generate">Start timed test</button><button class="btn" ${avail ? '' : 'disabled'} data-click="unlimited">One at a time</button></div>
      <div class="row wrap" style="margin-top:14px;gap:16px"><button class="link-btn" aria-pressed="${isFav}" data-click="fav">${isFav ? 'Remove saved preset' : 'Save as preset'}</button><button class="link-btn" data-click="share">Copy share link</button><a class="link" href="#/guides/${course.id}">Read the study guide</a></div>
    </div></div>`;
};
A.pick = id => { A.cfg = defCfg(id); render(); };
A.csearch = el => { const p = el.selectionStart; A.search = el.value; render(); const i = $('#csearch'); i.focus(); i.setSelectionRange(p, p); };
A.set = (k, v) => { A.cfg[k] = v; A.cfg = validCfg(A.cfg) || defCfg(COURSES[0].id); render(); };
A.unit = (i, on) => { const u = A.cfg.units; on ? u.push(i) : u.splice(u.indexOf(i), 1); u.sort(); render(); document.querySelector('details.dd').open = true; };
A.fav = () => { const j = JSON.stringify(A.cfg), i = S.favs.findIndex(x => JSON.stringify(x) === j); if (i >= 0) S.favs.splice(i, 1); else { if (S.favs.length >= 4) S.favs.shift(); S.favs.push(structuredClone(A.cfg)); toast('Saved as a preset'); } save(); render(); };
A.share = () => { const u = location.href.split('#')[0] + '#/practice?c=' + btoa(JSON.stringify(A.cfg)); navigator.clipboard?.writeText(u); toast('Share link copied'); };
A.startCfg = i => { A.cfg = structuredClone(S.favs[i]); A.generate(); };

// ---------- test ----------
A.generate = () => {
  const qs = shuffle(pool(A.cfg)).slice(0, A.cfg.n);
  A.test = { cfg: structuredClone(A.cfg), qids: qs.map(q => q.id), ans: {}, phase: 'answer', end: Date.now() + A.cfg.time * 60000, title: courseById(A.cfg.course).name };
  location.hash = '#/test';
};
A.challenge = () => {
  let seed = [...day()].reduce((s, ch) => s * 31 + ch.charCodeAt(0) >>> 0, 7);
  const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32;
  const mcq = QUESTIONS.filter(q => q.type === 'mcq'), ids = [];
  while (ids.length < 5) { const q = mcq[Math.floor(rnd() * mcq.length)]; if (!ids.includes(q.id)) ids.push(q.id); }
  A.test = { cfg: { course: 'mixed', n: 5, time: 8, type: 'mcq' }, qids: ids, ans: {}, phase: 'answer', end: Date.now() + 8 * 60000, title: 'Daily Challenge', challenge: true };
  location.hash = '#/test';
};
let timer;
R.test = () => {
  const T = A.test; if (!T) return (location.hash = '#/practice');
  clearInterval(timer);
  const qs = T.qids.map(qById);
  const head = `<div class="pagehead" style="margin-bottom:16px"><a class="link small" href="${T.back || '#/practice'}">${T.back ? 'Back to course' : 'Back to practice'}</a><h1 style="margin-top:6px">${esc(T.title)}</h1></div>`;
  if (T.phase === 'done') return reviewTest(T, head);
  const done = qs.filter(q => T.ans[q.id] != null && T.ans[q.id] !== '').length;
  const bar = T.phase === 'answer' ? `<div class="tbar"><span class="small num"><b>${done}</b> of ${qs.length} answered</span><div class="meter" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(done, qs.length)}"><i style="width:${pct(done, qs.length)}%"></i></div><span class="clock" aria-label="Time remaining">${ic('clock')}<span id="clock"></span></span><button class="btn sm pri" ${on('click','submit')}>Submit</button></div>` : '';
  app.innerHTML = head + bar + `<p class="muted">${T.phase === 'grade' ? 'Self-grade your free responses. Rubric points we detected are pre-checked; adjust them honestly, then finish.' : `${qs.length} questions · answer, then submit.`}</p>` +
    qs.map((q, i) => qCard(q, i, T)).join('') +
    `<button class="btn pri" style="width:100%" ${on('click',T.phase === 'grade' ? 'finish' : 'submit')}>${T.phase === 'grade' ? 'Finish grading' : 'Submit test'}</button>`;
  if (T.phase === 'answer') {
    const tick = () => { const s = Math.max(0, Math.round((T.end - Date.now()) / 1000)); const el = $('#clock'); if (!el) return clearInterval(timer); el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) { clearInterval(timer); toast("Time is up. Your test was submitted."); A.submit(); } };
    tick(); timer = setInterval(tick, 1000);
  }
};
function qTools(q) { const b = S.bookmarks.includes(q.id); return `<span><button class="icon ${b ? 'on' : ''}" title="Bookmark" aria-label="${b ? 'Remove bookmark' : 'Bookmark this question'}" aria-pressed="${b}" ${on('click','bm',q.id)}>${b ? '★' : '☆'}</button><button class="icon" title="Report a problem" aria-label="Report a problem with this question" ${on('click','report',q.id)}>⚠</button></span>`; }
function qCard(q, i, T) {
  const a = T.ans[q.id], c = courseById(q.c);
  let body = '';
  if (q.type === 'mcq') body = q.ch.map((ch, k) => `<button aria-pressed="${a === k}" class="choice ${a === k ? 'sel' : ''}" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('click','choose',q.id,k)}><span class="dot">${'ABCDEF'[k]}</span>${esc(ch)}</button>`).join('');
  else if (q.type === 'num') body = `<input aria-label="Your answer to question ${i + 1}" inputmode="decimal" placeholder="Enter a number or fraction" value="${esc(a ?? '')}" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('input','ans',q.id,'$v')}>`;
  else {
    body = `<textarea aria-label="Your response to question ${i + 1}" placeholder="Write your response…" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('input','ans',q.id,'$v')}>${esc(a ?? '')}</textarea>`;
    if (T.phase === 'grade') body += rubricBox(q, T.rub[q.id], ['rub', q.id]);
  }
  return `<div class="q"><div class="row between"><div><b class="qn" aria-hidden="true">${i + 1}</b><b class="sr-only">Question ${i + 1}</b> <span class="muted small">${esc(c.units[q.u])}${q.type === 'frq' ? ' · Free response, ' + maxPts(q) + ' points' : q.type === 'num' ? ' · Grid-in' : ''}</span></div>${qTools(q)}</div><p>${esc(q.q)}</p>${body}</div>`;
}
function rubricBox(q, checks, cb) {
  return `<div class="exp"><b>Rubric</b>${q.rubric.map((r, k) => `<label style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" style="width:auto" ${checks[k] ? 'checked' : ''} ${on('change',...cb,k,'$c')}> <span><b>${r[0]} pt</b> · ${esc(r[1])}</span></label>`).join('')}<div class="muted small" style="margin-top:6px"><b>Sample response:</b> ${esc(q.sample)}</div></div>`;
}
A.choose = (id, k) => { A.test.ans[id] = k; render(); };
A.rub = (id, k, v) => { A.test.rub[id][k] = v; };
A.submit = () => {
  const T = A.test; clearInterval(timer);
  const frqs = T.qids.map(qById).filter(q => q.type === 'frq');
  if (frqs.length) { T.rub = {}; frqs.forEach(q => T.rub[q.id] = autoRubric(q, T.ans[q.id])); T.phase = 'grade'; render(); scrollTo(0, 0); }
  else A.finish();
};
A.finish = () => {
  const T = A.test; let score = 0, max = 0, got = 0; T.res = {};
  for (const id of T.qids) {
    const q = qById(id), m = maxPts(q); let p;
    if (q.type === 'mcq') p = T.ans[id] === q.a ? 1 : 0;
    else if (q.type === 'num') p = numOk(q, T.ans[id]) ? 1 : 0;
    else p = q.rubric.reduce((s, r, k) => s + (T.rub[id][k] ? r[0] : 0), 0);
    T.res[id] = p; score += p; max += m;
    got += record(q, p / m);
  }
  if (T.challenge && S.challenge !== day()) { S.challenge = day(); got += earn(100); }
  if (score === max && T.qids.length >= 5) S.perfect++;
  Object.assign(T, { score, max, got, phase: 'done', date: new Date().toISOString(), id: Date.now() });
  S.tests.unshift({ id: T.id, date: T.date, title: T.title, cfg: T.cfg, qids: T.qids, ans: T.ans, rub: T.rub, res: T.res, score, max, got });
  S.tests = S.tests.slice(0, 100);
  commit(); render(); scrollTo(0, 0);
};
function reviewTest(T, head) {
  const qs = T.qids.map(qById);
  const right = qs.filter(q => T.res[q.id] === maxPts(q)).length;
  app.innerHTML = head + `<div class="card score"><div class="ring" style="--p:${pct(T.score, T.max)}"><b>${pct(T.score, T.max)}%</b></div><div><div class="stat">${T.score} / ${T.max} <span class="muted" style="font-size:1rem;font-weight:500">points</span></div><div class="muted small">${right} of ${qs.length} fully correct · ${S.game ? T.got + ' Sparks earned · ' : ''}${new Date(T.date).toLocaleString()}</div></div>
  <div class="row wrap"><button class="btn" ${on('click','retake',T.id)}>Retake</button><a class="btn pri" href="${T.back || '#/practice'}">${T.back ? 'Back to course' : 'New test'}</a></div></div>` +
    qs.map((q, i) => {
      const a = T.ans[q.id], c = courseById(q.c); let body = '';
      if (q.type === 'mcq') body = q.ch.map((ch, k) => `<div class="choice ${k === q.a ? 'right' : a === k ? 'wrong' : ''}"><span class="dot">${'ABCDEF'[k]}</span><span>${esc(ch)}${k === q.a ? ' <b class="ctag">Correct answer</b>' : ''}${a === k ? ' <b class="ctag">Your answer</b>' : ''}</span></div>`).join('');
      else if (q.type === 'num') body = `<div class="choice ${numOk(q, a) ? 'right' : 'wrong'}">Your answer: ${esc(a || '—')} · Correct: ${q.ans}</div>`;
      else body = `<div class="choice" style="white-space:pre-wrap">${esc(a || '(blank)')}</div>` + `<div class="exp"><b>${T.res[q.id]}/${maxPts(q)} pts</b>${q.rubric.map((r, k) => `<div>${T.rub?.[q.id]?.[k] ? 'Earned' : 'Missed'}: ${esc(r[1])}</div>`).join('')}<div class="muted small" style="margin-top:6px"><b>Sample:</b> ${esc(q.sample)}</div></div>`;
      return `<div class="q"><div class="row between"><div><b class="qn" aria-hidden="true">${i + 1}</b><b class="sr-only">Question ${i + 1}</b> <b class="${T.res[q.id] === maxPts(q) ? 'good' : 'bad'}">${T.res[q.id] === maxPts(q) ? 'Correct' : T.res[q.id] ? 'Partly correct' : 'Incorrect'}</b> <span class="muted small">${esc(c.units[q.u])}</span></div>${qTools(q)}</div><p>${esc(q.q)}</p>${body}${q.exp ? `<div class="exp"><b>Explanation</b><p>${esc(q.exp)}</p></div>` : ''}${guideLink(q)}</div>`;
    }).join('');
}
A.retake = id => { const t = S.tests.find(x => x.id === id); A.test = { cfg: t.cfg, qids: shuffle(t.qids), ans: {}, phase: 'answer', end: Date.now() + (t.cfg.time || 15) * 60000, title: t.title }; location.hash === '#/test' ? render() : (location.hash = '#/test'); };

// ---------- unlimited ----------
A.unlimited = () => { A.U = { cfg: structuredClone(A.cfg), q: null, done: false, used: [], hidden: [] }; location.hash = '#/unlimited'; };
function nextQ() {
  const U = A.U, p = pool(U.cfg); let c = p.filter(q => !U.used.includes(q.id));
  if (!c.length) { U.used = []; c = p; }
  U.q = c[Math.floor(Math.random() * c.length)]; U.used.push(U.q.id); Object.assign(U, { done: false, sel: null, text: '', hidden: [], rub: null, got: 0 });
}
R.unlimited = () => {
  const U = A.U; if (!U) return (location.hash = '#/practice');
  if (!U.q) nextQ();
  const q = U.q, c = courseById(q.c);
  let body = '';
  if (q.type === 'mcq') body = q.ch.map((ch, k) => `<button class="choice ${U.done ? (k === q.a ? 'right' : U.sel === k ? 'wrong' : '') : ''} ${U.hidden.includes(k) ? 'gone' : ''}" ${U.done || U.hidden.includes(k) ? 'disabled' : ''} ${on('click','uPick',k)}><span class="dot">${'ABCDEF'[k]}</span>${esc(ch)}</button>`).join('');
  else if (q.type === 'num') body = `<input id="uin" aria-label="Your answer" inputmode="decimal" placeholder="Enter a number" value="${esc(U.text)}" ${U.done ? 'disabled' : ''} ${on('input','utext','$v')}><button class="btn pri" style="margin-top:10px" ${U.done ? 'disabled' : ''} data-click="uNum">Check</button>`;
  else {
    body = `<textarea id="uin" aria-label="Your response" ${U.rub ? 'disabled' : ''} ${on('input','utext','$v')} placeholder="Write your response…">${esc(U.text)}</textarea>`;
    body += U.rub ? rubricBox(q, U.rub, ['uRub']) + (U.done ? '' : '<button class="btn pri" style="margin-top:10px" data-click="uFrqDone">Confirm score</button>') : '<button class="btn pri" style="margin-top:10px" data-click="uFrq">Submit response</button>';
  }
  const res = U.done ? `<div class="exp" role="status"><b class="${U.ok ? 'good' : 'bad'}">${U.ok ? 'Correct!' : U.partial ? 'Partial credit' : 'Not quite.'}</b> ${U.got && S.game ? `+${U.got} Sparks` : ''} ${q.exp ? esc(q.exp) : ''}</div>${guideLink(q)}` : '';
  app.innerHTML = `<div style="max-width:760px;margin:0 auto"><h1>${c.name}</h1><div class="row between wrap"><a class="link small" href="#/practice">Back to practice</a><span class="muted small">${S.keys === false ? '' : 'Shortcuts: <kbd>1</kbd>–<kbd>4</kbd> choose A–D · <kbd>Enter</kbd> next · <kbd>S</kbd> skip · <kbd>B</kbd> bookmark · <kbd>H</kbd> hint · '}<button class="btn sm" aria-pressed="${S.keys !== false}" data-click="keys">Keyboard shortcuts: ${S.keys === false ? 'off' : 'on'}</button></span></div>
  <div class="card" style="margin-top:14px"><p class="small muted" style="margin-top:0">${S.run} correct in a row${S.game ? ` · next correct earns ${Math.min(S.run, 10) * 0.5} bonus Sparks` : ''}${S.doubleLeft ? ` · Double Sparks active (${S.doubleLeft} left)` : ''}</p>
  <div class="q"><div class="row between"><div><b>Question</b> <span class="muted small">${esc(c.units[q.u])} · ${['', 'Easy', 'Medium', 'Hard'][q.d]}</span></div>${qTools(q)}</div><p>${esc(q.q)}</p>${body}${res}</div>
  <div class="row">${q.type === 'mcq' && !U.done && S.game ? `<button class="btn" ${S.inv.hint && !U.hidden.length ? '' : 'disabled'} data-click="uHint">50/50 hint (${S.inv.hint} left)</button>` : ''}
  <button class="btn pri" style="flex:1" data-click="uNext">${U.done ? 'Next question →' : 'Skip question'}</button></div></div></div>`;
};
const uDone = (frac) => { const U = A.U; U.done = true; U.pts = Math.round(frac * maxPts(U.q)); U.ok = frac >= 0.999; U.partial = frac > 0 && !U.ok; U.got = record(U.q, frac); commit(); render(); };
A.uPick = k => { const U = A.U; if (U.done) return; U.sel = k; uDone(k === U.q.a ? 1 : 0); };
A.uNum = () => uDone(numOk(A.U.q, A.U.text) ? 1 : 0);
A.uFrq = () => { A.U.rub = autoRubric(A.U.q, A.U.text); render(); };
A.uRub = (k, v) => { A.U.rub[k] = v; };
A.uFrqDone = () => { const q = A.U.q; uDone(q.rubric.reduce((s, r, k) => s + (A.U.rub[k] ? r[0] : 0), 0) / maxPts(q)); };
A.uNext = () => { if (!A.U.done) { S.run = 0; save(); } nextQ(); render(); };
A.keys = () => { S.keys = S.keys === false; save(); render(); };
A.uHint = () => { const U = A.U, q = U.q; if (!S.inv.hint) return; S.inv.hint--; U.hidden = shuffle(q.ch.map((_, i) => i).filter(i => i !== q.a)).slice(0, 2); save(); render(); };
document.addEventListener('keydown', e => {
  if (S.keys === false || e.ctrlKey || e.metaKey || e.altKey || !location.hash.startsWith('#/unlimited') || !A.U?.q || /INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName) && e.key === 'Enter' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  const U = A.U, k = e.key.toLowerCase();
  if (/^[1-6]$/.test(k) && U.q.type === 'mcq' && !U.done && +k <= U.q.ch.length && !U.hidden.includes(+k - 1)) A.uPick(+k - 1);
  else if (k === 'enter' && U.done) { e.preventDefault(); A.uNext(); }
  else if (k === 's') A.uNext();
  else if (k === 'b') A.bm(U.q.id);
  else if (k === 'h') A.uHint();
});

// ---------- bookmarks / report ----------
A.bm = id => { const i = S.bookmarks.indexOf(id); i >= 0 ? S.bookmarks.splice(i, 1) : S.bookmarks.push(id); save(); render(); };
// Accessible in-page dialog (native confirm/prompt are blocked in some embeds).
function dialog({ title, body = '', input = false, ok = 'OK', danger = false }, cb) {
  const d = document.createElement('dialog'); d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dlgT');
  d.innerHTML = `<form method="dialog"><h2 id="dlgT">${esc(title)}</h2>${body ? `<p>${esc(body)}</p>` : ''}${input ? '<label class="f" for="dlgI">Describe the problem</label><textarea id="dlgI" maxlength="1000" required></textarea>' : ''}
  <div class="row wrap" style="margin-top:14px;justify-content:flex-end"><button class="btn" value="cancel" formnovalidate>Cancel</button><button class="btn ${danger ? 'danger' : 'pri'}" value="ok">${esc(ok)}</button></div></form>`;
  const back = document.activeElement; document.body.append(d); d.showModal();
  d.addEventListener('close', () => { const v = d.returnValue === 'ok' ? (input ? d.querySelector('textarea').value.trim() : true) : null; d.remove(); back?.focus?.(); if (v) cb(v); });
}
A.report = id => dialog({ title: 'Report a problem with this question', body: 'Your report is saved only in this browser (nothing is sent anywhere). You can copy your reports later from Privacy & your data.', input: true, ok: 'Save report' }, r => { S.reports[id] = r.slice(0, 1000); save(); toast('Thanks, report saved in this browser.'); });
R.bookmarks = () => {
  const qs = S.bookmarks.map(qById).filter(Boolean);
  app.innerHTML = `<div class="row between"><h1>Bookmarks</h1>${qs.length ? '<button class="btn pri" data-click="bmTest">Practice bookmarks as a test</button>' : ''}</div>` +
    (qs.length ? qs.map(q => `<div class="q"><div class="row between"><b>${courseById(q.c).name}</b>${qTools(q)}</div><p>${esc(q.q)}</p>${q.exp ? `<div class="exp"><b>Explanation</b><p>${esc(q.exp)}</p></div>` : ''}</div>`).join('') : '<p class="muted">Bookmark questions with ☆ during practice.</p>');
};
A.bmTest = () => { A.test = { cfg: { course: 'mixed', n: S.bookmarks.length, time: S.bookmarks.length * 2, type: 'mix' }, qids: shuffle(S.bookmarks), ans: {}, phase: 'answer', end: Date.now() + S.bookmarks.length * 120000, title: 'Bookmarked questions' }; location.hash = '#/test'; };

// ---------- guides ----------
window.GUIDES = window.GUIDES || {};
const inl = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*\*(.+?)\*\*\*/g, '<b><i>$1</i></b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(>"])\*([^*\s][^*]*?)\*(?=[\s).,;:!?'’<]|$)/g, '$1<i>$2</i>');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// Markdown subset: # unit/section (TOC), ## subsection (TOC), ### heading, - / 1. lists (2-space nesting),
// | tables |, > [!key|example|warn|tip] Title callouts, ??? question + ": answer" lines, **bold**, *italic*, `code`.
function md(src, toc = [], depth = 0) {
  const lines = src.replace(/\r/g, '').split('\n'); let html = '', i = 0;
  const CALL = { key: ['Key facts'], example: ['Worked example'], warn: ['Common pitfall'], tip: ['Exam tip'], note: ['Note'] };
  while (i < lines.length) {
    const raw = lines[i], l = raw.trim();
    if (!l) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3}) (.+)$/))) {
      const lvl = m[1].length, txt = m[2], um = txt.match(/^Unit (\d+)\b/);
      const id = um ? 'u' + (um[1] - 1) : slug(txt) + '-' + toc.length;
      if (lvl < 3 && !depth) toc.push([id, txt, lvl]);
      html += `<h${lvl + 1} id="${id}">${inl(txt)}</h${lvl + 1}>`; i++; continue;
    }
    if (l.startsWith('> ')) {
      const head = l.match(/^> \[!(\w+)\]\s*(.*)$/); const inner = [];
      if (head) i++;
      while (i < lines.length && lines[i].trim().startsWith('>')) { inner.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
      const [def] = CALL[head?.[1]] || CALL.note;
      html += `<div class="callout ${head?.[1] || 'note'}"><div class="callout-title">${inl((head?.[2] || def).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, ''))}</div>${md(inner.join('\n'), toc, depth + 1).html}</div>`; continue;
    }
    if ((m = l.match(/^!fig ([\w/.-]+\.(?:svg|jpg|png))\s*\|\s*(.+)$/))) { html += `<figure class="fig"><img src="img/${m[1]}" alt="${esc(m[2])}" loading="lazy"><figcaption>${inl(m[2])}</figcaption></figure>`; i++; continue; }
    if (l.startsWith('??? ')) {
      const q = l.slice(4), ans = []; i++;
      while (i < lines.length && lines[i].trim().startsWith(': ')) { ans.push(lines[i].trim().slice(2)); i++; }
      html += `<details class="ty"><summary>${inl(q)}</summary><div>${md(ans.join('\n'), toc, depth + 1).html}</div></details>`; continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { const r = lines[i].trim(); if (!/^\|[\s:|-]+\|$/.test(r)) rows.push(r.slice(1, -1).split('|').map(s => s.trim())); i++; }
      html += '<div class="tw" tabindex="0" role="region" aria-label="Table"><table>' + rows.map((r, k) => '<tr>' + r.map(c => k ? `<td>${inl(c)}</td>` : `<th>${inl(c)}</th>`).join('') + '</tr>').join('') + '</table></div>'; continue;
    }
    if (/^(\s*)([-*]|\d+\.) /.test(raw)) {
      const items = [];
      while (i < lines.length && /^(\s*)([-*]|\d+\.) /.test(lines[i])) { const mm = lines[i].match(/^(\s*)([-*]|\d+\.) (.*)$/); items.push([mm[1].length >= 2 ? 1 : 0, /\d/.test(mm[2]), mm[3]]); i++; }
      const ord = items[0][1]; let out = ord ? '<ol>' : '<ul>', open = false;
      items.forEach(([lv, , t], k) => {
        if (lv && !open) { out = out.replace(/<\/li>$/, ''); out += '<ul>'; open = true; }
        if (!lv && open) { out += '</ul></li>'; open = false; }
        out += `<li>${inl(t)}</li>`;
      });
      if (open) out += '</ul></li>';
      html += out + (ord ? '</ol>' : '</ul>'); continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |> |\?\?\? |!fig |\||\s*([-*]|\d+\.) )/.test(lines[i].trim())) { para.push(lines[i].trim()); i++; }
    html += `<p>${inl(para.join(' '))}</p>`;
  }
  return { html, toc };
}
const loadGuide = id => GUIDES[id] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/guides/${id}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
// Guides render one unit per page (part 0 = overview, part k = unit k). A search index over ## / ### sections is built on first use.
const gcache = {};
function guideParts(id) {
  if (gcache[id]) return gcache[id];
  const src = GUIDES[id], units = [...src.matchAll(/^# Unit \d+\b.*$/gm)].map(m => m.index), last = units.at(-1);
  const tm = last == null ? null : /^# (?!Unit \d).*$/m.exec(src.slice(last + 1)), cuts = tm ? [...units, last + 1 + tm.index] : units;
  const parts = [src.slice(0, cuts[0] ?? src.length), ...cuts.map((st, k) => { const p = src.slice(st, cuts[k + 1] ?? src.length); return k < units.length ? p.replace(/^# .*\n/, '') : p; })];
  const P = parts.map(p => { const g = md(p); return { html: g.html, toc: g.toc, min: Math.max(1, Math.round(p.split(/\s+/).length / 230)) }; });
  P.nU = units.length; return (gcache[id] = P);
}
function guideIndex(id) {
  const P = guideParts(id); if (P.idx) return P.idx;
  const idx = [];
  P.forEach((p, u) => { let cur = null; for (const el of new DOMParser().parseFromString(p.html, 'text/html').body.children) {
    if (/^H[23]$/.test(el.tagName) && el.id) idx.push(cur = { u, id: el.id, t: el.textContent, x: '' }); else if (cur) cur.x += ' ' + el.textContent.replace(/\s+/g, ' '); } });
  return (P.idx = idx);
}
// Part index -> URL and label (0 overview, 1..nU units, nU+1 exam review).
const gHref = (id, P, i) => `#/guides/${id}${!i ? '' : i > P.nU ? '?x=1' : '?u=' + (i - 1)}`;
const gLabel = (c, P, i) => !i ? 'Overview' : i > P.nU ? 'Exam review and sources' : `Unit ${i}: ${c.units[i - 1] || ''}`;
A.gsearch = (id, v) => {
  const box = $('#gres'), q = v.trim().toLowerCase(); if (!box) return;
  if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  const P = guideParts(id), c = courseById(id), terms = q.split(/\s+/), hits = guideIndex(id).map(e => { const t = e.t.toLowerCase(), all = t + e.x.toLowerCase(); return terms.every(w => all.includes(w)) ? [terms.every(w => t.includes(w)) ? 0 : 1, e] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0]);
  const top = hits.slice(0, 15), snip = e => { const x = e.x.trim(), i = x.toLowerCase().indexOf(terms[0]); return i < 0 ? x.slice(0, 150) : (i > 60 ? '…' : '') + x.slice(Math.max(0, i - 60), i + 110) + '…'; };
  box.hidden = false;
  box.innerHTML = top.length ? `<p class="small muted">${hits.length} section${hits.length === 1 ? '' : 's'} match${hits.length === 1 ? 'es' : ''}${hits.length > 15 ? '; showing the first 15' : ''}</p><ul class="plain">${top.map(([, e]) => `<li><a href="${gHref(id, P, e.u)}${e.u ? '&' : '?'}s=${e.id}"><b>${esc(e.t)}</b></a> <span class="muted small">${esc(gLabel(c, P, e.u).split(':')[0])}</span><p class="small muted">${esc(snip(e))}</p></li>`).join('')}</ul>` : '<p class="small muted">No sections match. Try a shorter or different term.</p>';
};
R.guides = (args, id) => {
  if (id) {
    const c = courseById(id); if (!c) return (location.hash = '#/guides');
    if (!GUIDES[id]) { app.innerHTML = '<p class="muted">Loading guide…</p>'; loadGuide(id).then(() => R.guides(args, id), () => (app.innerHTML = '<p class="bad">Could not load this guide.</p>')); return; }
    const P = guideParts(id), k = args.x && P.length > P.nU + 1 ? P.nU + 1 : args.u == null ? 0 : int(args.u, 0, P.nU - 1, 0) + 1, cur = P[k];
    if (!S.guides[id]) S.guides[id] = day();
    const rd = S.gread[id] ||= []; if (!rd.includes(k)) { rd.push(k); commit(); }
    const href = i => gHref(id, P, i), lab = i => esc(gLabel(c, P, i));
    const sub = cur.toc.filter(([, , lv]) => lv <= (k ? 2 : 1)).map(([i, t]) => `<li><a href="#${i}" ${on('click','goto',String(i))} data-prevent>${esc(t)}</a></li>`).join('');
    const nav = P.map((_, i) => `<li${i === k ? ' class="cur"' : ''}><a href="${href(i)}"${i === k ? ' aria-current="page"' : ''}>${lab(i)}${rd.includes(i) && i !== k ? ' <span class="sr-only">(visited)</span><span class="seen" aria-hidden="true">✓</span>' : ''}</a>${i === k && sub ? `<ul>${sub}</ul>` : ''}</li>`).join('');
    const units = c.units.map((u, i) => `<li><a class="card" href="${href(i + 1)}"><span class="mk${rd.includes(i + 1) ? ' done' : ''}" aria-hidden="true">${i + 1}</span><span><b>Unit ${i + 1}: ${esc(u)}</b><span class="small">${c.weights ? c.weights[i] + ' of exam · ' : ''}${P[i + 1] ? P[i + 1].min + ' min read' : 'Not written yet'}${rd.includes(i + 1) ? ' · visited' : ''}</span></span></a></li>`).join('');
    const nRead = c.units.filter((_, i) => rd.includes(i + 1)).length;
    const pager = `<nav class="pager" aria-label="Units">${k ? `<a href="${href(k - 1)}"><span class="muted small">Previous</span>${lab(k - 1)}</a>` : '<span></span>'}${k < P.length - 1 ? `<a class="next" href="${href(k + 1)}"><span class="muted small">Next</span>${lab(k + 1)}</a>` : ''}</nav>`;
    app.innerHTML = `<div class="guide"><nav class="toc" aria-label="${esc(c.name)} guide"><a class="small toc-back" href="#/course/${id}">${ic('back')} ${esc(c.name)} course page</a><div class="tprog small"><div class="row between"><span>Units visited</span><b class="num">${nRead} of ${c.units.length}</b></div><div class="meter" role="progressbar" aria-label="Units visited" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(nRead, c.units.length)}"><i style="width:${pct(nRead, c.units.length)}%"></i></div></div><ol class="plain gnav">${nav}</ol></nav>
    <article><header class="ghead"><p class="crumb"><a href="#/guides">Study guides</a> / <a href="#/course/${id}">${esc(c.name)}</a></p>
      <h1>${k ? lab(k) : `${esc(c.name)} study guide`}</h1>
      <p class="muted small">${k ? `${c.weights?.[k - 1] ? c.weights[k - 1] + ' of the exam · ' : ''}About ${cur.min} minutes to read` : `${c.units.length} units · About ${P.reduce((a, p) => a + p.min, 0)} minutes in total`}</p>
      <div class="row wrap gtools"><label class="sr-only" for="gq">Search the ${esc(c.name)} guide</label><input id="gq" type="search" placeholder="Search the whole guide" autocomplete="off" ${on('input','gsearch',id,'$v')}>
      <label class="sr-only" for="gu">Go to unit</label><select id="gu" class="mobile-only" ${on('change','hash','$v')}>${P.map((_, i) => `<option value="${href(i)}" ${i === k ? 'selected' : ''}>${lab(i)}</option>`).join('')}</select></div>
      <div id="gres" class="gres" hidden></div>
      ${k && k <= P.nU ? `<div class="row wrap"><button class="btn pri" ${QUESTIONS.some(q => q.c === id && q.u === k - 1 && q.type === 'mcq') ? '' : 'disabled'} ${on('click','quiz',id,k - 1)}>Quiz yourself on this unit</button></div>` : ''}</header>
    ${k ? '' : `<section aria-labelledby="ul"><h2 id="ul">Units</h2><ol class="plain gcards">${units}${P.length > P.nU + 1 ? `<li><a class="card" href="${href(P.nU + 1)}"><span class="mk" aria-hidden="true">${ic('file')}</span><span><b>Exam review and sources</b><span class="small">FRQ strategy, worked FRQs, lab skills, mixed review</span></span></a></li>` : ''}</ol></section>`}
    ${cur.html}${pager}</article></div>`;
    if (args.s) setTimeout(() => { const el = document.getElementById(args.s); if (el) { el.scrollIntoView(); el.classList.add('hit'); } }, 30);
    return;
  }
  const ap = COURSES.filter(c => c.exam === 'AP' && c.status !== 'ready'), sat = COURSES.filter(c => c.exam === 'SAT'), bio = courseById('ap-bio');
  app.innerHTML = `<div class="pagehead"><h1>Study guides</h1><p class="muted">Guides follow the official course framework, one unit per page, with diagrams, worked examples and self-checks.</p></div>
  <section class="feature"><div class="shead"><h2><a class="link" href="#/guides/ap-bio">AP Biology</a></h2><a class="link small" href="#/course/ap-bio">Course overview</a></div><p class="muted">${esc(bio.blurb)}</p><ol class="plain gcards">${bio.units.map((u, i) => { const v = S.gread['ap-bio']?.includes(i + 1); return `<li><a class="card" href="#/guides/ap-bio?u=${i}"><span class="mk${v ? ' done' : ''}" aria-hidden="true">${i + 1}</span><span><b>${esc(u)}</b><span class="small">${bio.weights[i]} of exam${v ? ' · visited' : ''}</span></span></a></li>`; }).join('')}</ol></section>
  <section style="margin-top:56px"><h2>In development</h2><p class="muted small">Early drafts that have not been reviewed yet. Check facts against official College Board materials.</p><ul class="plain cgrid2">${[...ap, ...sat].map(c => `<li><a class="card ccard" href="#/guides/${c.id}"><b>${esc(c.name)}</b><span class="small muted">Early draft</span></a></li>`).join('')}</ul></section>`;
};
A.goto = id => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

// ---------- Review in guide ----------
function guideLink(q) { return `<div class="row wrap" style="margin-top:10px"><a class="link small" href="#/guides/${q.c}?u=${q.u}">Review this unit in the guide</a></div>`; }

// ---------- archive ----------
R.archive = (args, id) => {
  if (id) { const t = S.tests.find(x => x.id === +id); if (!t) return (location.hash = '#/archive'); A.test = Object.assign(structuredClone(t), { phase: 'done' }); return R.test(); }
  app.innerHTML = `<div class="pagehead"><h1>Test archive</h1><p class="muted">Full-length practice exams and every test you have taken.</p></div><section class="card" aria-labelledby="fx"><h2 id="fx">Full-length exams</h2><ul class="plain exl">${examList()}</ul><p class="small muted">Exam format and timing; raw score, not a scaled AP score.</p></section><h2 style="margin-top:36px">Your tests</h2><p class="muted">Select a test to review it.</p>` + (S.tests.length ? `<div class="card"><table class="t"><tr><th>Date</th><th>Test</th><th>Config</th><th>Score</th>${S.game ? '<th>Sparks</th>' : ''}</tr>${S.tests.map(t => `<tr><td>${new Date(t.date).toLocaleDateString()}</td><td><a class="link" href="#/archive/${+t.id}">${esc(t.title)}</a></td><td class="muted">${t.cfg.course === 'mixed' ? 'mixed' : cfgLabel(t.cfg)}</td><td>${t.score}/${t.max} (${pct(t.score, t.max)}%)</td>${S.game ? `<td class="spark">+${t.got}</td>` : ''}</tr>`).join('')}</table></div>` : '<p class="muted">No tests yet. Generate one from Practice.</p>');
};

// ---------- leaderboard (vs. practice bots) ----------
const gameOff = () => { app.innerHTML = `<div class="pagehead"><h1>Game features are off</h1><p class="muted">Sparks, the shop, achievements and the practice leaderboard are hidden. Your study progress is unaffected.</p></div><button class="btn pri" data-click="game">Turn game features on</button>`; };
A.game = () => { S.game = !S.game; save(); render(); };
R.leaderboard = () => {
  if (!S.game) return gameOff();
  const now = new Date(), mon = addDays(day(), -((now.getDay() + 6) % 7));
  let mine = 0; for (let i = 0; i < 7; i++) mine += (S.daily[addDays(mon, i)] || {}).s || 0;
  const frac = ((now.getDay() + 6) % 7 + now.getHours() / 24) / 7;
  const bots = [['NewtonBot', 2600], ['CurieBot', 2100], ['DarwinBot', 1650], ['LovelaceBot', 1200], ['TuringBot', 800], ['KeynesBot', 450], ['AustenBot', 200]];
  const rows = bots.map(([n, w]) => ({ n: n + ' <span class="muted small">(practice bot)</span>', v: Math.round(w * frac) })).concat({ n: `${S.equipped.avatar} ${esc(S.name)} (you)`, v: mine, me: 1 }).sort((a, b) => b.v - a.v);
  app.innerHTML = `<h1>Leaderboard</h1><p class="muted">Sparks earned this week (since Monday) against pace-setting practice bots. Bots earn at a steady rate through the week; beat them all to top the board.</p>
  <div class="card"><table class="t"><tr><th>#</th><th>Player</th><th>Weekly ✦</th></tr>${rows.map((r, i) => `<tr class="${r.me ? 'me' : ''}"><td class="num">${i + 1}</td><td>${r.n}</td><td class="spark">${r.v.toLocaleString()}</td></tr>`).join('')}</table></div>`;
};

// ---------- shop ----------
R.shop = () => {
  if (!S.game) return gameOff();
  const sec = cat => `<h2 style="margin-top:28px">${cat}s</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px">${SHOP.filter(i => i[1] === cat).map(([id, , name, cost, eff, color]) => {
    const own = S.owned.includes(id), eq = Object.entries(eff).every(([k, v]) => S.equipped[k] === v);
    return `<div class="card it">${color ? `<div class="swatch" style="background:${color}"></div>` : eff.avatar ? `<div class="avatar">${eff.avatar}</div>` : `<div><span class="tag" style="font-size:14px">${name}</span></div>`}<b>${name}</b>
    ${own ? `<button class="btn sm ${eq ? 'pri' : ''}" ${on('click','equip',id)}>${eq ? 'Equipped' : 'Equip'}</button>` : `<button class="btn sm" ${S.sparks < cost ? 'disabled' : ''} ${on('click','buy',id)}>✦ ${cost}</button>`}</div>`;
  }).join('')}</div>`;
  app.innerHTML = `<div class="row between"><div><h1>Shop</h1><p class="muted">Spend Sparks earned from practice on cosmetics and power-ups.</p></div><div class="pill" style="font-size:18px"><span class="spark">✦</span> ${S.sparks.toLocaleString()}</div></div>
  <div class="card small"><b>How to earn:</b> 8 / 10 / 14 ✦ per correct easy / medium / hard MCQ, 6 ✦ per FRQ rubric point, +0.5 ✦ per answer in your current correct streak (max +5), +100 ✦ for the daily challenge, and achievement rewards.</div>
  <h2 style="margin-top:28px">Power-ups</h2><div class="grid g3" style="gap:12px">${POWER.map(([id, icn, n, d, cost]) => `<div class="card it"><div class="mk">${ic(icn)}</div><b>${n} <span class="muted small">(own ${S.inv[id]}${id === 'double' && S.doubleLeft ? `, ${S.doubleLeft} active` : ''})</span></b><span class="muted small">${d}</span><button class="btn sm" ${S.sparks < cost ? 'disabled' : ''} ${on('click','buyP',id)}>✦ ${cost}</button>${id === 'double' && S.inv.double ? '<button class="btn sm pri" data-click="useDouble">Activate</button>' : ''}</div>`).join('')}</div>
  ${sec('Theme')}${sec('Avatar')}${sec('Title')}`;
};
A.buy = id => { const it = SHOP.find(i => i[0] === id); if (S.sparks < it[3]) return; S.sparks -= it[3]; S.owned.push(id); A.equip(id); toast(`Purchased <b>${it[2]}</b>`); };
A.equip = id => { Object.assign(S.equipped, SHOP.find(i => i[0] === id)[4]); commit(); render(); };
A.buyP = id => { const p = POWER.find(i => i[0] === id); if (S.sparks < p[4]) return; S.sparks -= p[4]; S.inv[id]++; toast(`Bought <b>${p[2]}</b>`); commit(); render(); };
A.useDouble = () => { S.inv.double--; S.doubleLeft += 25; toast('Double Sparks active for 25 rewards'); save(); render(); };

// ---------- achievements ----------
R.achievements = () => {
  if (!S.game) return gameOff();
  const n = ACH.filter(a => S.ach[a[0]]).length;
  app.innerHTML = `<h1>Achievements</h1><p class="muted">${n} / ${ACH.length} unlocked</p><div class="bar" style="margin-bottom:20px"><i style="width:${100 * n / ACH.length}%"></i></div>
  <div class="grid g2" style="gap:12px">${ACH.map(([id, icn, name, desc, , rew]) => `<div class="card ach ${S.ach[id] ? '' : 'locked'}"><div class="ic">${ic(S.ach[id] ? icn : 'lock')}</div><div style="flex:1"><b>${name}</b><div class="muted small">${desc}</div></div><div class="small">${S.ach[id] ? `<span class="good">✓ ${S.ach[id]}</span>` : `<span class="spark">+${rew} ✦</span>`}</div></div>`).join('')}</div>`;
};

// ---------- profile ----------
R.profile = () => {
  const t = totals();
  const mode = consent === 'save' ? 'Saved in this browser (local storage)' : consent === 'none' ? 'Not saved: kept in memory for this tab only' : 'Not chosen yet: nothing saved until you choose';
  app.innerHTML = `<h1>Privacy &amp; your data</h1><p class="muted">${BRAND.name} has no accounts and sends nothing to a server. Everything below lives only in this browser.</p>
  <div class="grid g2" style="margin-top:16px"><div class="stack">
  <section class="card" aria-labelledby="st"><h2 id="st">Storage choice</h2><p><b>Current:</b> ${mode}</p>
  <div class="row wrap"><button class="btn ${consent === 'save' ? 'pri' : ''}" aria-pressed="${consent === 'save'}" data-click="consent" data-args='["save"]'>Save on this device</button><button class="btn ${consent === 'none' ? 'pri' : ''}" aria-pressed="${consent === 'none'}" data-click="consent" data-args='["none"]'>Don't save</button></div>
  <p class="small muted">Choosing "Don't save" erases stored progress from this browser; your current session keeps working until you close the tab.</p></section>
  <section class="card" aria-labelledby="gf"><h2 id="gf">Game features</h2><p class="small muted">Sparks, the shop, achievements and the practice leaderboard. Turning them off hides them; your study progress is kept.</p><button class="btn" aria-pressed="${S.game}" data-click="game">Game features: ${S.game ? 'on' : 'off'}</button></section>
  <section class="card" aria-labelledby="dn"><h2 id="dn">Display name</h2><label class="f" for="dname">Name shown in the app (use a nickname, not your real full name)</label><input id="dname" maxlength="24" autocomplete="off" value="${esc(S.name)}" ${on('change','rename','$v')}></section>
  <section class="card" aria-labelledby="dm"><h2 id="dm">Manage your data</h2><p class="small muted">Stored: display name, scores and answers, test history, bookmarks, question reports, streaks, achievements, and appearance settings.</p><div class="row wrap"><button class="btn" data-click="exportData">Download my data (JSON)</button><label class="btn">Import data<input type="file" accept=".json,application/json" class="sr-only" ${on('change','importData','$f')}></label><button class="btn danger" data-click="reset">Delete all my data</button></div>
  <p class="small muted">See the <a class="link" href="#/legal/privacy">privacy policy</a> and <a class="link" href="#/legal/cookies">storage policy</a>.</p></section>
  <section class="card" aria-labelledby="rp"><h2 id="rp">Your question reports</h2>${Object.keys(S.reports).length ? `<p class="small muted">Saved only in this browser. Copy them to send through the contact details on the <a class="link" href="#/legal/about">About</a> page.</p><ul class="plain replist">${Object.entries(S.reports).map(([id, r]) => `<li><b class="small">${esc(id)}</b> <span class="small muted">${esc((qById(id)?.q || '').slice(0, 80))}</span><p>${esc(r)}</p></li>`).join('')}</ul><div class="row wrap"><button class="btn" data-click="copyReports">Copy reports</button><button class="btn danger" data-click="clearReports">Delete reports</button></div>` : '<p class="small muted">None yet. Use "Report a problem" on any question to flag a mistake.</p>'}</section></div>
  <section class="card" aria-labelledby="sx"><h2 id="sx">Stats</h2><table class="t"><tr><td>Questions answered</td><td>${t.a}</td></tr><tr><td>Accuracy</td><td>${pct(t.c, t.a)}%</td></tr><tr><td>Tests taken</td><td>${S.tests.length}</td></tr><tr><td>Best run</td><td>${S.bestRun}</td></tr><tr><td>Total Sparks earned</td><td>${S.earned.toLocaleString()}</td></tr><tr><td>Reported questions</td><td>${Object.keys(S.reports).length}</td></tr></table></section></div>`;
};
A.rename = v => { S.name = v.trim().slice(0, 24) || 'Student'; save(); };
A.copyReports = () => { const t = Object.entries(S.reports).map(([id, r]) => id + ': ' + r).join('\n\n'); (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('Reports copied.'), () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.download = 'polyfive-reports.txt'; a.click(); }); };
A.clearReports = () => dialog({ title: 'Delete all question reports?', ok: 'Delete', danger: true }, () => { S.reports = {}; save(); render(); });
A.exportData = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'polyfive-progress.json'; a.click(); };
A.importData = f => f && f.size < 5e6 && f.text().then(t => { const o = load(t); if (!Object.keys(o).length) return toast('That file is not valid.'); S = shape(o); save(); render(); toast('Progress imported'); });
A.reset = () => dialog({ title: `Delete all your ${BRAND.name} data?`, body: 'This erases progress, test history, bookmarks, and your storage choice from this browser. It cannot be undone.', ok: 'Delete everything', danger: true }, () => { ls.del(KEY); ls.del(CKEY); consent = null; S = structuredClone(DEF); A.test = A.U = null; toast('All data deleted from this browser.'); render(); });
A.consent = v => { consent = v; ls.set(CKEY, v); if (v === 'save') persist(); else ls.del(KEY); render(); };

// ================= router =================
function render() {
  const [path, qs] = location.hash.slice(2).split('?'), [r, id] = (path || 'home').split('/');
  const args = Object.fromEntries(new URLSearchParams(qs || ''));
  (R[r] || R.home || R.dashboard)(args, id);
  chrome(); window.APX.afterRender?.();
}
window.render = render;
// Shared API for page modules (js/pages/*.js), which register renderers on R and actions on A.
window.APX = { R, A, on, ic, render, save, commit, esc, md, pct, pool, defCfg, shuffle, toast, loadGuide, get S() { return S; }, get consent() { return consent; } };
app.addEventListener('animationend', () => app.classList.remove('enter'));
window.addEventListener('hashchange', () => { app.classList.remove('enter'); render(); void app.offsetWidth; app.classList.add('enter'); scrollTo(0, 0); document.querySelector('details.more')?.removeAttribute('open'); app.focus({ preventScroll: true });
  const h = app.querySelector('h1'); document.title = (h ? h.textContent.trim() + ' · ' : '') + BRAND.name; });
document.addEventListener('DOMContentLoaded', () => { checkAch(); render(); });
})();
