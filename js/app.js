(() => {
// ================= state =================
const KEY = 'apexly-state-v1';
const DEF = { last: {}, name: 'Student', sparks: 0, earned: 0, daily: {}, courses: {}, streak: { days: 0, last: null }, run: 0, bestRun: 0,
  favs: [], bookmarks: [], miss: [], evs: [], evcol: {}, reports: {}, tests: [], owned: [], equipped: { theme: '', title: '' }, palette: '',
  inv: { freeze: 0, double: 0, hint: 0 }, doubleLeft: 0, ach: {}, guides: {}, frq: 0, perfect: 0, challenge: null, light: true, text: 'md', motion: 'auto', game: true, unlimitedRun: 0, units: {}, gread: {} };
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
  const known = id => typeof id === 'string' && (QUESTIONS.some(q => q.id === id) || /^ush\d/.test(id));
  if (!['md', 'lg', 'xl'].includes(r.text)) r.text = 'md'; if (!['auto', 'reduce'].includes(r.motion)) r.motion = 'auto';
  const evId = x => typeof x === 'string' && /^ev-[a-z0-9-]{1,80}$/.test(x); r.evs = [...new Set(r.evs.filter(evId))];
  r.evcol = Object.fromEntries(Object.entries(r.evcol).filter(([k, v]) => k.length <= 40 && Array.isArray(v)).slice(0, 30).map(([k, v]) => [k, [...new Set(v.filter(evId))]]));
  r.courses = statMap(r.courses); r.daily = statMap(r.daily);
  r.units = Object.fromEntries(Object.entries(r.units).filter(([c, v]) => courseById(c) && isObj(v)).map(([c, v]) => [c, statMap(v)]));
  r.favs = r.favs.map(validCfg).filter(Boolean).slice(0, 4);
  r.bookmarks = [...new Set(r.bookmarks.filter(known))]; r.miss = [...new Set(r.miss.filter(id => known(id) && QUESTIONS.find(q => q.id === id)?.type !== 'frq'))].slice(-200);
  r.tests = r.tests.filter(t => isObj(t) && Number.isFinite(t.id) && Array.isArray(t.qids) && t.qids.every(known) && isObj(t.cfg) && (t.cfg.course === 'mixed' || validCfg(t.cfg)))
    .map(t => Object.assign({ title: 'Practice test', date: '', ans: {}, rub: {}, res: {}, score: 0, max: 0, got: 0 }, t)).slice(0, 100);
  r.owned = r.owned.filter(x => typeof x === 'string'); if (r.equipped.title === 'Grinder') r.equipped.title = 'Steady Learner'; r.reports = Object.fromEntries(Object.entries(r.reports).filter(([, v]) => typeof v === 'string'));
  if (!(typeof r.last.h === 'string' && /^#\/(guides|cards|evidence|timeline)\/[\w?=&.-]{1,120}$/.test(r.last.h) && typeof r.last.l === 'string')) r.last = {};
  r.gread = Object.fromEntries(Object.entries(r.gread).filter(([, v]) => Array.isArray(v)).map(([c, v]) => [c, v.filter(Number.isInteger)]));
  for (const k of ['sparks', 'earned', 'doubleLeft', 'run', 'bestRun']) r[k] = Math.max(0, r[k]);
  return r;
}
let S = shape(consent === 'none' ? {} : load(ls.get(KEY)));
const persist = () => { if (consent === 'save') ls.set(KEY, JSON.stringify(S)); };
const save = () => { persist(); chrome(); window.APX?.onSave?.(); };
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (d = new Date()) => d.toLocaleDateString('en-CA');
const addDays = (s, n) => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + n); return day(d); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qById = id => QUESTIONS.find(q => q.id === id);
const toast = m => { const d = document.createElement('div'); d.innerHTML = m; $('#toast').append(d); setTimeout(() => d.remove(), 3500); };
const pct = (c, a) => a ? Math.round(100 * c / a) : 0;
const ICONS = { play: '<path d="M8 5.5v13l10-6.5z"/>', pause: '<path d="M9 5.5v13M15 5.5v13"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.6 1.7-1.6H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5z"/><circle cx="7.5" cy="11.5" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="8" r="1.2"/>', star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>', flag: '<path d="M5 21V4h12l-2 4.5L17 13H5"/>', book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>', chart: '<path d="M4 4v16h16M8 16v-5M12 16V7M16 16v-8"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', file: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>', layers: '<path d="M12 3 2 8l10 5 10-5zM2 13l10 5 10-5"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>', flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"/>' };
const ic = n => `<svg class="i i-${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;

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
  else { const i = S.miss.indexOf(q.id); if (i >= 0) S.miss.splice(i, 1); if (!ok) { S.miss.push(q.id); if (S.miss.length > 200) S.miss.shift(); } }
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
// Self-scoring starts with every rubric item unchecked; no points are awarded without the student's confirmation.
const autoRubric = q => q.rubric.map(() => false);
// Tentative keyword hints: the matched keyword and the exact sentence of the response that contains it.
function rubricHints(q, text) {
  const raw = String(text || ''), sents = raw.split(/(?<=[.!?])\s+|\n+/).filter(s => s.trim());
  return q.rubric.map(r => { if (!Array.isArray(r[2])) return null; const k = r[2].find(k => raw.toLowerCase().includes(k.toLowerCase())); return k ? { k, s: sents.find(s => s.toLowerCase().includes(k.toLowerCase())) || '' } : null; });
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
  const got = [];
  for (let more = true; more;) { more = false; for (const [id, , name, , fn, rew] of ACH) if (!S.ach[id] && fn()) { S.ach[id] = day(); S.sparks += rew; S.earned += rew; got.push([name, rew]); more = true; } }
  // One quiet toast per batch, so rewards never stack over the result.
  if (got.length && S.game) toast(got.length === 1 ? `Achievement: <b>${got[0][0]}</b> · +${got[0][1]} Sparks` : `${got.length} achievements: ${got.map(g => `<b>${g[0]}</b>`).join(', ')} · +${got.reduce((a, g) => a + g[1], 0)} Sparks`);
}
const commit = () => { checkAch(); save(); };

// ================= shop =================
const SHOP = [
  ['ti-grinder', 'Title', 'Steady Learner', 300, { title: 'Steady Learner' }], ['ti-scholar', 'Title', 'Scholar', 800, { title: 'Scholar' }], ['ti-five', 'Title', '5 Club', 1500, { title: '5 Club' }], ['ti-1600', 'Title', '1600 Bound', 1500, { title: '1600 Bound' }],
];
const POWER = [
  ['double', 'layers', 'Double Sparks', 'Doubles Sparks earned on your next 25 rewards.', 400],
  ['hint', 'target', '50/50 Hint', 'Removes two wrong choices in Unlimited mode.', 60],
];
// Color themes: each palette is a hue and chroma; css/style.css derives every light and dark token from them.
const PALETTES = [['teal', 'Teal', 185, .1], ['blue', 'Blue', 255, .13], ['indigo', 'Indigo', 275, .13], ['violet', 'Violet', 300, .13], ['plum', 'Plum', 335, .11], ['rose', 'Rose', 12, .13], ['coral', 'Coral', 40, .12], ['amber', 'Amber', 75, .1], ['olive', 'Olive', 115, .08], ['green', 'Green', 150, .1], ['slate', 'Slate', 245, .035], ['graphite', 'Graphite', 0, 0]];
const OLD = { ocean: 'teal', emerald: 'green', violet: 'violet', sunset: 'coral', rose: 'rose', gold: 'amber' };
const palette = () => PALETTES.some(p => p[0] === S.palette) ? S.palette : OLD[S.equipped.theme] || 'teal';
function applyLook() {
  document.documentElement.dataset.palette = palette();
  document.documentElement.dataset.theme = S.light ? 'light' : 'dark';
  document.documentElement.dataset.text = S.text; document.documentElement.dataset.motion = S.motion;
}

// ================= chrome =================
function chrome() {
  applyLook();
  const lg = $('#logo'); if (!lg.dataset.b) { lg.innerHTML = BRAND.mark + `<span>${esc(BRAND.name)}</span>`; lg.setAttribute('aria-label', BRAND.name + ' home'); lg.dataset.b = 1; const fb = $('#fbrand'); if (fb) fb.innerHTML = BRAND.mark + `<span>${esc(BRAND.name)}</span>`; }
  document.querySelectorAll('[data-game]').forEach(a => { a.hidden = !S.game; });
  const r = (location.hash.split('/')[1] || '').split('?')[0], sec = { course: 'guides', test: 'practice', unlimited: 'practice' }[r] || r;
  document.querySelectorAll('nav .links>a,.more>div a').forEach(a => { const on = a.getAttribute('href') === '#/' + sec; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.querySelector('.more')?.classList.toggle('on', !!document.querySelector('.more>div a.on'));
}
$('#themeBtn').innerHTML = ic('palette') + '<span>Theme</span>';
$('#themeBtn').onclick = () => A.look();
const lookHTML = () => `<h2 id="lookT">Appearance</h2><p class="muted small">Changes apply right away and are saved in this browser if you allowed storage.</p>
  <span class="f" id="lookM">Mode</span><div class="seg" role="group" aria-labelledby="lookM">${[[true, 'Light'], [false, 'Dark']].map(([v, l]) => `<button type="button" aria-pressed="${S.light === v}" class="${S.light === v ? 'on' : ''}" ${on('click','mode',v)}>${l}</button>`).join('')}</div>
  <span class="f" id="lookP">Color</span><div class="swgrid" role="group" aria-labelledby="lookP">${PALETTES.map(([id, n, h, c]) => `<button type="button" class="sw" style="--h:${h};--c:${c}" aria-pressed="${palette() === id}" ${on('click','palette',id)}><span class="swd" aria-hidden="true">${palette() === id ? ic('check') : ''}</span><span>${n}</span></button>`).join('')}</div>
  <span class="f" id="lookS">Text size</span><div class="seg" role="group" aria-labelledby="lookS">${[['md', 'Standard'], ['lg', 'Large'], ['xl', 'Larger']].map(([v, l]) => `<button type="button" aria-pressed="${S.text === v}" class="${S.text === v ? 'on' : ''}" ${on('click','textSize',v)}>${l}</button>`).join('')}</div>
  <span class="f" id="lookA">Motion</span><div class="seg" role="group" aria-labelledby="lookA">${[['auto', 'Device setting'], ['reduce', 'Reduce']].map(([v, l]) => `<button type="button" aria-pressed="${S.motion === v}" class="${S.motion === v ? 'on' : ''}" ${on('click','motion',v)}>${l}</button>`).join('')}</div>
  <div class="row" style="justify-content:flex-end;margin-top:24px"><button type="button" class="btn pri" data-click="lookClose">Done</button></div>`;
const toTop = $('#toTop'); toTop.hidden = false; addEventListener('scroll', () => { toTop.classList.toggle('show', scrollY > 1200); document.body.classList.toggle('scrolled', scrollY > 4); }, { passive: true });

// ================= question pool =================
function pool(cfg) {
  return QUESTIONS.filter(q => q.c === cfg.course && !q.retired && (!cfg.units?.length || cfg.units.includes(q.u)) && (cfg.diff === 'all' || q.d === +cfg.diff) &&
    (cfg.type === 'mix' || (cfg.type === 'frq' ? q.type === 'frq' : q.type !== 'frq')) && (!cfg.kind || q.kind === cfg.kind));
}
const defCfg = c => ({ course: c, n: 10, time: 15, type: 'mcq', diff: 'all', units: [] });
function int(v, lo, hi, d) { v = Math.round(+v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; }
function validCfg(x) { const c = courseById(x?.course); if (!c) return null; return { course: c.id, n: int(x.n, 1, 50, 10), time: int(x.time, 1, 180, 15), type: ['mcq', 'mix', 'frq'].includes(x.type) ? x.type : 'mcq', diff: ['all', '1', '2', '3'].includes(String(x.diff)) ? String(x.diff) : 'all', units: Array.isArray(x.units) ? [...new Set(x.units.map(u => int(u, 0, c.units.length - 1, 0)))] : [] }; }
const cfgLabel = c => `${c.n} qs · ${c.time} min · ${{ mcq: 'MCQ', mix: 'MCQ+FRQ', frq: 'FRQ' }[c.type]}`;

// ================= renderers =================
const R = {};
const A = window.A = {};
// Unfinished tests are saved as you go (only when storage is allowed) and can be resumed after a reload.
const TKEY = 'apexly-test';
const saveTest = () => { if (consent !== 'save') return; const T = A.test; if (T && T.phase !== 'done') ls.set(TKEY, JSON.stringify(T)); else ls.del(TKEY); };
A.pending = (() => { try { const t = JSON.parse(ls.get(TKEY)); return t && Array.isArray(t.qids) && t.qids.length && ['brief', 'answer', 'grade'].includes(t.phase) && t.ans && typeof t.ans === 'object' ? t : null; } catch { return null; } })();
A.resume = () => { if (A.pending) A.test = A.pending; A.pending = null; location.hash === '#/test' ? render() : (location.hash = '#/test'); };
A.discardTest = () => { A.pending = null; if (A.test?.phase !== 'done') A.test = null; clearInterval(timer); ls.del(TKEY); render(); };
A.look = () => { const d = document.createElement('dialog'); d.className = 'dlg look'; d.id = 'look'; d.setAttribute('aria-labelledby', 'lookT'); d.innerHTML = lookHTML(); const back = document.activeElement; document.body.append(d); d.showModal(); Motion.dlg(d); d.addEventListener('close', () => { d.remove(); back?.focus?.(); }); };
const relook = sel => { const d = $('#look'); if (!d) return; d.innerHTML = lookHTML(); Motion.segs(d); d.querySelector(sel)?.focus(); };
A.palette = id => { Motion.theming(); S.palette = id; save(); relook(`[data-args='["${id}"]']`); };
A.mode = v => { Motion.theming(); S.light = v; save(); relook(`[data-args='[${v}]']`); };
A.textSize = v => { S.text = v; save(); relook(`[data-args='["${v}"]']`); };
A.motion = v => { S.motion = v; save(); Motion.sync(); relook(`[data-args='["${v}"]']`); };
A.lookClose = () => { const d = $('#look'); d && Motion.close(d); };
// Delegated events (CSP without 'unsafe-inline'): data-click/change/input="action", data-args='[JSON]'.
// Arg tokens: $v value, $n numeric value, $c checked, $f first file, $el element.
const on = (t, name, ...args) => `data-${t}="${name}"` + (args.length ? ` data-args='${JSON.stringify(args).replace(/&/g, '&amp;').replace(/'/g, '&#39;')}'` : '');
const ARG = { $v: el => el.value, $n: el => +el.value, $c: el => el.checked, $f: el => el.files[0], $el: el => el };
const ACT = {
  chart: m => { A.chartMode = m; render(); }, range: r => { A.range = r; render(); }, filter: x => { A.filter = x; render(); },
  ans: (id, v) => { A.test.ans[id] = v; clearTimeout(A.st); A.st = setTimeout(saveTest, 400); }, utext: v => { A.U.text = v; }, hash: v => { location.hash = v; },
  pickGo: id => { A.pick(id); location.hash = '#/practice'; },
  skip: () => document.getElementById('app').focus(),
  top: () => { scrollTo({ top: 0, behavior: Motion.reduced() ? 'auto' : 'smooth' }); document.getElementById('app').focus({ preventScroll: true }); },
  reload: () => location.reload(), rerender: () => render(), jump: id => Motion.jump(id),
};
['click', 'change', 'input'].forEach(t => document.addEventListener(t, e => {
  const el = e.target.closest?.(`[data-${t}]`); if (!el) return;
  if (el.hasAttribute('data-prevent')) e.preventDefault();
  const args = JSON.parse(el.dataset.args || '[]').map(a => typeof a === 'string' && ARG[a] ? ARG[a](el) : a);
  const run = () => (ACT[el.dataset[t]] || A[el.dataset[t]])(...args);
  // Starting practice before the large course files have arrived: show the wait on the button, then continue.
  if (t === 'click' && !lazyDone && NEEDS.has(el.dataset.click)) { Motion.busy(el, 'Loading…'); lazyAll().then(() => { Motion.idle(el); run(); }, () => { Motion.idle(el); toast('The questions did not load. Check your connection, then reload the page.'); }); return; }
  run();
}));
const NEEDS = new Set(['quiz', 'missTest', 'bmTest', 'challenge', 'exam', 'startCfg', 'generate', 'unlimited', 'retake']);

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
      <div class="list" role="group" aria-label="Courses">${list.map(x => `<button class="item ${x.id === c.course ? 'on' : ''}" aria-pressed="${x.id === c.course}" ${on('click','pick',x.id)}><span>${x.name}${x.status === 'ready' ? '' : ' <span class="muted small">(draft)</span>'}</span><span class="muted small">${QUESTIONS.filter(q => q.c === x.id && !q.retired).length} questions</span></button>`).join('') || '<p class="muted small">No courses match.</p>'}</div></div>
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
  const mcq = QUESTIONS.filter(q => q.type === 'mcq' && !q.retired), ids = [];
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
  if (T.phase === 'done') { ls.del(TKEY); return reviewTest(T, head); }
  A.pending = null; saveTest();
  if (T.phase === 'brief') return briefing(T, head);
  const [lo, hi] = secRange(T), vis = qs.slice(lo, hi), done = vis.filter(q => !isBlank(T.ans[q.id])).length, sec = T.secs && T.phase === 'answer' ? T.secs[T.sec] : null;
  const bar = T.phase === 'answer' ? `<div class="tbar"><span class="small num"><b data-num="tb-done">${done}</b> of ${vis.length} answered${sec ? ' in this section' : ''}</span><div class="meter" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(done, vis.length)}"><i data-bar="tb" data-sync="tb-done" style="width:${pct(done, vis.length)}%"></i></div>${T.end ? `<span class="clock" aria-label="Time remaining">${ic('clock')}<span id="clock"></span></span>` : '<span class="muted small">Untimed</span>'}<button class="btn sm pri" ${on('click','submit')}>${sec && !lastSec(T) ? 'End section' : 'Submit'}</button></div>
    <details class="qnav" ${T.navOpen ? 'open' : ''}><summary ${on('click','navT')}>Question navigator <span class="muted small">(${vis.length - done} unanswered${Object.values(T.flag || {}).filter(Boolean).length ? `, ${Object.values(T.flag).filter(Boolean).length} flagged` : ''})</span></summary><ol class="plain">${vis.map((q, j) => { const i = lo + j, a = !isBlank(T.ans[q.id]), f = T.flag?.[q.id]; return `<li><button class="qn-b ${a ? 'ans' : ''} ${f ? 'flg' : ''}" aria-label="Question ${i + 1}, ${a ? 'answered' : 'unanswered'}${f ? ', flagged' : ''}" ${on('click','goQ',i)}>${i + 1}${f ? '<span aria-hidden="true">⚑</span>' : ''}${a ? '' : '<span aria-hidden="true" class="un">○</span>'}</button></li>`; }).join('')}</ol><p class="small muted">○ unanswered · ⚑ flagged</p></details>` : '';
  app.innerHTML = head + bar + (sec ? `<h2 class="sech" tabindex="-1">${esc(sec.name)} <span class="muted small">(section ${T.sec + 1} of ${T.secs.length}, ${sec.min} min)</span></h2>` : '') + `<p class="muted">${T.phase === 'grade' ? 'Score each response against its rubric. Nothing is pre-checked: read the guidance and the model response, check only the points your answer clearly earns, then finish. Keyword hints are tentative.' : `${vis.length} questions · answer, then ${sec && !lastSec(T) ? 'end the section' : 'submit'}.`}</p>` +
    vis.map((q, j) => qCard(q, lo + j, T)).join('') +
    `<button class="btn pri" style="width:100%" ${on('click',T.phase === 'grade' ? 'finish' : 'submit')}>${T.phase === 'grade' ? 'Finish grading' : sec && !lastSec(T) ? 'End section and continue' : 'Submit test'}</button>`;
  if (T.phase === 'answer' && T.end) {
    const tick = () => { const s = Math.max(0, Math.round((T.end - Date.now()) / 1000)); const el = $('#clock'); if (!el) return clearInterval(timer); el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) { clearInterval(timer); toast(lastSec(T) ? "Time is up. Your test was submitted." : `Time is up for ${T.secs[T.sec].name}. The next section has started.`); A.submit(true); } };
    tick(); timer = setInterval(tick, 1000);
  }
};
function qTools(q) { const b = S.bookmarks.includes(q.id); return `<span><button class="icon ${b ? 'on' : ''}" title="Bookmark" aria-label="${b ? 'Remove bookmark' : 'Bookmark this question'}" aria-pressed="${b}" ${on('click','bm',q.id)}>${ic('star')}</button><button class="icon" title="Report a problem" aria-label="Report a problem with this question" ${on('click','report',q.id)}>${ic('flag')}</button></span>`; }
function qCard(q, i, T) {
  const a = T.ans[q.id], c = courseById(q.c);
  let body = '';
  if (q.type === 'mcq') body = q.ch.map((ch, k) => `<button aria-pressed="${a === k}" class="choice ${a === k ? 'sel' : ''}" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('click','choose',q.id,k)}><span class="dot">${'ABCDEF'[k]}</span>${esc(ch)}</button>`).join('');
  else if (q.type === 'num') body = `<input aria-label="Your answer to question ${i + 1}" inputmode="decimal" placeholder="Enter a number or fraction" value="${esc(a ?? '')}" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('input','ans',q.id,'$v')}>`;
  else {
    body = `<textarea aria-label="Your response to question ${i + 1}" placeholder="Write your response…" ${T.phase !== 'answer' ? 'disabled' : ''} ${on('input','ans',q.id,'$v')}>${esc(a ?? '')}</textarea>`;
    if (T.phase === 'grade') body += rubricBox(q, T.rub[q.id], ['rub', q.id], T.ans[q.id]);
  }
  const fl = T.flag?.[q.id], flag = T.phase === 'answer' ? `<button class="btn sm ${fl ? 'on' : ''}" aria-pressed="${!!fl}" ${on('click','flagQ',q.id)}>${fl ? '⚑ Flagged' : 'Flag for review'}</button>` : '';
  return `<div class="q" id="q${i}" tabindex="-1"><div class="row between"><div><b class="qn" aria-hidden="true">${i + 1}</b><b class="sr-only">Question ${i + 1}</b> <span class="muted small">${esc(c.units[q.u])}${q.type === 'frq' ? ' · Free response, ' + maxPts(q) + ' points' : q.type === 'num' ? ' · Grid-in' : ''}</span></div><span class="row">${flag}${qTools(q)}</span></div>${qText(q)}${body}</div>`;
}
// Stimulus (passage, image, table) and DBQ documents for history items; plain prompt otherwise.
const paras = t => String(t || '').split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
// Table stimuli give rows, or a markdown pipe table in text (APUSH).
function tableParts(s) {
  if (s.rows) return [s.rows, s.text || ''];
  const L = String(s.text || '').split('\n'), rows = [], rest = [];
  for (const l of L) { if (/^\s*\|/.test(l)) { if (!/^\s*\|[\s:|-]+\|?\s*$/.test(l)) rows.push(l.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim())); } else rest.push(l); }
  return [rows, rest.join('\n').trim()];
}
function stimHTML(s, n) {
  if (!s) return '';
  const [rows, ttext] = s.kind === 'table' ? tableParts(s) : [];
  const head = `${n ? `<b>Document ${n}</b> ` : ''}${s.title ? `<span class="small">${esc(s.title)}</span>` : ''}`;
  const body = s.kind === 'image' ? `<figure><img src="${esc(s.img)}" alt="${esc(s.alt || '')}" loading="lazy">${s.text ? `<figcaption class="small muted">${esc(s.text)}</figcaption>` : ''}</figure>`
    : s.kind === 'table' ? `<div class="tw"><table class="t">${rows.map((r, i) => `<tr>${r.map(x => i ? `<td>${esc(x)}</td>` : `<th scope="col">${esc(x)}</th>`).join('')}</tr>`).join('')}</table></div>${ttext ? paras(ttext) : ''}`
    : `<blockquote>${paras(s.text)}</blockquote>`;
  return `<div class="stim">${head ? `<div>${head}</div>` : ''}${body}${s.credit ? `<div class="faint small">${esc(s.credit)}</div>` : ''}</div>`;
}
// FRQ prompt: scenario first, then each labeled part on its own line. Parts are found in order (a), (b), ... so units like "(g)" are not split.
function frqParts(text) {
  const s = String(text || ''), parts = []; let pos = -1, up = null;
  for (let i = 0; i < 12; i++) {
    const L = 'abcdefghijkl'[i], re = up === null ? new RegExp('(^|\\s)\\(([' + L + L.toUpperCase() + '])\\)\\s') : new RegExp('(^|\\s)\\((' + (up ? L.toUpperCase() : L) + ')\\)\\s');
    const m = re.exec(s.slice(pos + 1)); if (!m) break; const at = pos + 1 + m.index + m[1].length; if (up === null) up = m[2] === m[2].toUpperCase(); parts.push(at); pos = at;
  }
  if (parts.length < 2) return null;
  return { scen: s.slice(0, parts[0]).trim(), parts: parts.map((p, i) => s.slice(p, parts[i + 1] ?? s.length).trim().replace(/^\(([a-lA-L])\)\s*/, (_, l) => l + '\u0001')).map(x => x.split('\u0001')) };
}
const frqHTML = q => { const f = frqParts(q.q); if (!f) return q.kind ? paras(q.q) : `<p>${esc(q.q)}</p>`;
  return `${f.scen ? `<div class="scen">${paras(f.scen)}</div>` : ''}<ol class="parts plain">${f.parts.map(([l, x]) => `<li><b class="pl">Part (${esc(l)})</b> ${esc(x)}</li>`).join('')}</ol>`; };
const qText = q => { const H = window.HIST?.stims || {}; return stimHTML(H[q.s]) + (q.docs || []).map((d, k) => stimHTML(H[d], k + 1)).join('') + (q.type === 'frq' ? frqHTML(q) : q.kind ? paras(q.q) : `<p>${esc(q.q)}</p>`); };
const sampleHTML = q => q.kind ? `<details class="model"><summary>Model response and scoring notes (not the scoring guide)</summary>${paras(q.sample)}${q.sg && window.HIST?.stims[q.sg] ? `<b>Model graph</b>${stimHTML(window.HIST.stims[q.sg])}` : ''}${q.notes ? `<b>Scoring notes</b>${paras(q.notes)}` : ''}</details>` : `<details class="model"><summary>Sample response (one way to earn the points; not the scoring guide)</summary><p>${esc(q.sample)}</p></details>`;
function rubricBox(q, checks, cb, text) {
  const hints = rubricHints(q, text);
  return `<div class="exp rubric"><b>Score your response</b><p class="small muted">Every item starts unchecked. Check an item only if your response clearly earns it. A tentative match only shows where your response uses a keyword; it is not proof the point is earned.</p>${q.rubric.map((r, k) => `<label style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" style="width:auto" ${checks[k] ? 'checked' : ''} ${on('change',...cb,k,'$c')}> <span><b>${r[0]} pt</b> · ${esc(r[1])}${typeof r[2] === 'string' ? `<span class="muted small" style="display:block">${esc(r[2])}</span>` : ''}${r[3] ? `<span class="muted small" style="display:block">${esc(r[3])}</span>` : ''}${hints[k] ? `<span class="hint small" style="display:block"><b>Tentative match</b> on "${esc(hints[k].k)}": <q>${esc(hints[k].s)}</q></span>` : ''}</span></label>`).join('')}${sampleHTML(q)}</div>`;
}
A.choose = (id, k) => { A.test.ans[id] = k; render(); };
A.navT = () => { A.test.navOpen = !A.test.navOpen; };
A.flagQ = id => { const T = A.test; (T.flag ||= {})[id] = !T.flag[id]; render(); };
A.goQ = i => { const el = document.getElementById('q' + i); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } };
A.begin = () => { const T = A.test; T.phase = 'answer'; T.sec = 0; T.end = T.untimed ? null : Date.now() + (T.secs ? T.secs[0].min : T.cfg.time) * 60000; render(); scrollTo(0, 0); };
// Sectioned exams: the visible range is the current section; earlier sections are closed.
const secRange = T => { if (!T.secs || T.phase !== 'answer') return [0, T.qids.length]; const lo = T.secs.slice(0, T.sec).reduce((n, s) => n + s.n, 0); return [lo, lo + T.secs[T.sec].n]; };
const lastSec = T => !T.secs || T.sec >= T.secs.length - 1;
A.nextSec = () => { const T = A.test; clearInterval(timer); T.sec++; T.end = Date.now() + T.secs[T.sec].min * 60000; T.navOpen = false; render(); scrollTo(0, 0); $('h2.sech')?.focus(); const L = document.getElementById('live'); if (L) L.textContent = T.secs[T.sec].name + ' started.'; };
A.rub = (id, k, v) => { A.test.rub[id][k] = v; saveTest(); };
const isBlank = v => v == null || String(v).trim() === '';
A.submit = force => {
  const T = A.test;
  if (T.phase === 'answer' && !lastSec(T)) {
    if (force === true) return A.nextSec();
    const [lo, hi] = secRange(T), un = T.qids.slice(lo, hi).map((id, j) => isBlank(T.ans[id]) ? lo + j + 1 : 0).filter(Boolean);
    return dialog({ title: 'End this section?', body: `${un.length ? `${un.length} unanswered in this section (question${un.length === 1 ? '' : 's'} ${un.slice(0, 12).join(', ')}${un.length > 12 ? ', …' : ''}). ` : ''}You cannot return to ${T.secs[T.sec].name} after you move on.`, ok: 'Start next section', cancel: 'Stay in this section' }, A.nextSec, () => un.length && A.goQ(un[0] - 1));
  }
  if (force !== true && T.phase === 'answer') {
    const qs = T.qids.map(qById), un = qs.map((q, i) => isBlank(T.ans[q.id]) ? i + 1 : 0).filter(Boolean), fl = qs.map((q, i) => T.flag?.[q.id] ? i + 1 : 0).filter(Boolean);
    if (un.length || fl.length) return dialog({ title: 'Review before submitting?', body: [un.length ? `${un.length} unanswered (question${un.length === 1 ? '' : 's'} ${un.slice(0, 12).join(', ')}${un.length > 12 ? ', …' : ''}). Unanswered questions score zero and are not counted as attempts.` : '', fl.length ? `${fl.length} flagged for review (${fl.slice(0, 12).join(', ')}${fl.length > 12 ? ', …' : ''}).` : ''].filter(Boolean).join(' '), ok: 'Submit now', cancel: 'Go back and review' }, () => A.submit(true), () => { const lo = secRange(T)[0], g = [...un, ...fl].find(n => n > lo); g && A.goQ(g - 1); });
  }
  clearInterval(timer);
  const frqs = T.qids.map(qById).filter(q => q.type === 'frq');
  if (frqs.length) { T.rub = {}; frqs.forEach(q => T.rub[q.id] = autoRubric(q, T.ans[q.id])); T.phase = 'grade'; render(); scrollTo(0, 0); }
  else A.finish();
};
A.finish = () => {
  const T = A.test; let score = 0, max = 0, got = 0; T.res = {}; T.blank = [];
  for (const id of T.qids) {
    const q = qById(id), m = maxPts(q); let p;
    if (q.type === 'mcq') p = T.ans[id] === q.a ? 1 : 0;
    else if (q.type === 'num') p = numOk(q, T.ans[id]) ? 1 : 0;
    else p = q.rubric.reduce((s, r, k) => s + (T.rub[id][k] ? r[0] : 0), 0);
    T.res[id] = p; score += p; max += m;
    // Unanswered items score zero but are not attempts: no progress record, no mistake-queue change.
    if (isBlank(T.ans[id])) { T.blank.push(id); S.run = 0; } else got += record(q, p / m);
  }
  if (T.challenge && S.challenge !== day()) { S.challenge = day(); got += earn(100); }
  if (score === max && T.qids.length >= 5) S.perfect++;
  Object.assign(T, { score, max, got, phase: 'done', date: new Date().toISOString(), id: Date.now() });
  S.tests.unshift({ id: T.id, date: T.date, title: T.title, cfg: T.cfg, qids: T.qids, ans: T.ans, rub: T.rub, res: T.res, blank: T.blank, score, max, got });
  S.tests = S.tests.slice(0, 100);
  commit(); render(); scrollTo(0, 0);
};
// Performance by unit, skill and section, with review suggestions (only for tests of 8+ questions).
function breakdown(T, qs) {
  if (qs.length < 8) return '';
  const c = courseById(qs[0].c), H = window.HIST, grp = key => { const m = {}; qs.forEach(q => { const k = key(q); if (k == null) return; const g = m[k] ||= { s: 0, n: 0, qs: [] }; g.s += T.res[q.id] || 0; g.n += maxPts(q); g.qs.push(q); }); return Object.entries(m); };
  const table = (title, rows, lab) => rows.length < 2 ? '' : `<div class="tw"><table class="t"><caption class="small" style="text-align:left;font-weight:600">${title}</caption><tr><th scope="col">Area</th><th scope="col" class="r">Points</th><th scope="col" class="r">Score</th></tr>${rows.map(([k, g]) => `<tr><td>${esc(lab(k))}</td><td class="r num">${g.s} / ${g.n}</td><td class="r num ${pct(g.s, g.n) < 60 ? 'bad' : ''}">${pct(g.s, g.n)}%</td></tr>`).join('')}</table></div>`;
  const units = grp(q => q.u), weak = units.filter(([, g]) => pct(g.s, g.n) < 70).sort((a, b) => pct(a[1].s, a[1].n) - pct(b[1].s, b[1].n)).slice(0, 3);
  const topics = k => [...new Set(units.find(([u]) => u === k)[1].qs.filter(q => q.t && (T.res[q.id] || 0) < maxPts(q)).map(q => q.t))].slice(0, 4);
  const rec = weak.map(([u]) => `<li><a href="#/guides/${c.id}?u=${u}">Unit ${+u + 1}: ${esc(c.units[u])}</a>${topics(u).length ? ': review ' + topics(u).map(t => `<a href="#/guides/${c.id}?u=${u}&s=t${t.replace('.', '-')}">${t} ${esc(H?.TOPICS?.[t] || '')}</a>`).join(', ') : ''}</li>`).join('');
  return `<section class="card" aria-labelledby="bdh"><h2 id="bdh">Performance breakdown</h2><div class="cgrid2">
  ${table('By unit', units, u => `Unit ${+u + 1}: ${c.units[u]}`)}${table('By section', grp(q => q.kind ? q.kind.toUpperCase() : q.type === 'frq' ? 'Free response' : 'Multiple choice'), k => k)}${table('By skill', grp(q => q.sk), k => H?.SKILLS[k] || k)}</div>
  ${rec ? `<h3 style="margin-top:16px">Review next</h3><ul>${rec}</ul>` : '<p class="small">No unit fell below 70%. Keep mixing timed practice with mistake review.</p>'}
  <p class="muted small">This is a raw practice score${qs.some(q => q.type === 'frq') ? ' with self-assessed free responses' : ''}. It is not a predicted AP score: the College Board sets the conversion to the 1–5 scale for each exam and does not publish it in advance.</p></section>`;
}
function reviewTest(T, head) {
  const qs = T.qids.map(qById);
  const blank = new Set(T.blank || qs.filter(q => isBlank(T.ans[q.id])).map(q => q.id)), st = q => blank.has(q.id) ? 'unanswered' : T.res[q.id] === maxPts(q) ? 'correct' : T.res[q.id] ? 'partial' : 'incorrect';
  const n = k => qs.filter(q => st(q) === k).length, F = T.filter || 'all';
  const show = qs.map((q, i) => [q, i]).filter(([q]) => F === 'all' || (F === 'incorrect' ? ['incorrect', 'partial'].includes(st(q)) : F === 'unanswered' ? st(q) === 'unanswered' : S.bookmarks.includes(q.id)));
  const fb = (k, l) => `<button class="btn sm ${F === k ? 'on' : ''}" aria-pressed="${F === k}" ${on('click','revFilter',k)}>${l}</button>`;
  app.innerHTML = head + `<div class="card score"><div class="ring" data-ring="r${T.id}" data-from="0" data-sync="p${T.id}" data-celebrate="t${T.id}"${pct(T.score, T.max) >= 80 ? ' data-burst' : ''} style="--p:${pct(T.score, T.max)}"><b data-num="p${T.id}" data-from="0">${pct(T.score, T.max)}%</b></div><div><div class="stat"><span data-num="s${T.id}" data-from="0">${T.score}</span> / ${T.max} <span class="muted" style="font-size:1rem;font-weight:500">points</span></div><div class="muted small">${qs.length - blank.size} attempted · ${n('correct')} correct${n('partial') ? ` · ${n('partial')} partly correct` : ''} · ${n('incorrect')} incorrect · ${blank.size} unanswered${blank.size ? ' (scored as zero)' : ''}</div><div class="muted small">${S.game && T.got ? T.got + ' Sparks earned · ' : ''}${new Date(T.date).toLocaleString()}</div></div>
  <div class="row wrap"><button class="btn" ${on('click','retake',T.id)}>Retake</button><a class="btn pri" href="${T.back || '#/practice'}">${T.back ? 'Back to course' : 'New test'}</a></div></div>` + breakdown(T, qs) +
    `<div class="row wrap revf" role="group" aria-label="Show questions">${fb('all', `All (${qs.length})`)}${fb('incorrect', `Incorrect (${n('incorrect') + n('partial')})`)}${fb('unanswered', `Unanswered (${blank.size})`)}${fb('bookmarked', `Bookmarked (${qs.filter(q => S.bookmarks.includes(q.id)).length})`)}</div>` +
    (show.length ? '' : '<p class="muted">No questions match this filter.</p>') +
    show.map(([q, i]) => {
      const a = T.ans[q.id], c = courseById(q.c); let body = '';
      if (q.type === 'mcq') body = q.ch.map((ch, k) => `<div class="choice ${k === q.a ? 'right' : a === k ? 'wrong' : ''}"><span class="dot">${'ABCDEF'[k]}</span><span>${esc(ch)}${k === q.a ? ' <b class="ctag">Correct answer</b>' : ''}${a === k ? ' <b class="ctag">Your answer</b>' : ''}</span></div>`).join('');
      else if (q.type === 'num') body = `<div class="choice ${numOk(q, a) ? 'right' : 'wrong'}">Your answer: ${esc(a || '—')} · Correct: ${q.ans}</div>`;
      else body = `<div class="choice" style="white-space:pre-wrap">${esc(a || '(blank)')}</div>` + `<div class="exp"><b>${T.res[q.id]}/${maxPts(q)} pts</b>${q.rubric.map((r, k) => `<div>${T.rub?.[q.id]?.[k] ? 'Earned' : 'Missed'}: ${esc(r[1])}</div>`).join('')}${sampleHTML(q)}</div>`;
      return `<div class="q"><div class="row between"><div><b class="qn" aria-hidden="true">${i + 1}</b><b class="sr-only">Question ${i + 1}</b> <b class="${st(q) === 'correct' ? 'good' : st(q) === 'unanswered' ? 'muted' : 'bad'}">${{ correct: '✓ Correct', partial: '◐ Partly correct', incorrect: '✗ Incorrect', unanswered: '○ Unanswered' }[st(q)]}</b> <span class="muted small">${esc(c.units[q.u])}</span></div>${qTools(q)}</div>${qText(q)}${body}${q.exp ? `<div class="exp"><b>Explanation</b><p>${esc(q.exp)}</p></div>` : ''}${guideLink(q)}</div>`;
    }).join('');
}
A.revFilter = k => { A.test.filter = k; render(); };
A.retake = id => { const t = S.tests.find(x => x.id === id); A.test = { cfg: t.cfg, qids: shuffle(t.qids), ans: {}, phase: 'answer', end: Date.now() + (t.cfg.time || 15) * 60000, title: t.title }; location.hash === '#/test' ? render() : (location.hash = '#/test'); };

// ---------- unlimited ----------
A.unlimited = () => { A.U = { cfg: structuredClone(A.cfg), q: null, done: false, used: [], hidden: [] }; location.hash = '#/unlimited?c=' + btoa(JSON.stringify(A.cfg)); };
function nextQ() {
  const U = A.U, p = pool(U.cfg); let c = p.filter(q => !U.used.includes(q.id));
  if (!c.length) { U.used = []; c = p; }
  U.q = c[Math.floor(Math.random() * c.length)]; U.used.push(U.q.id); Object.assign(U, { done: false, sel: null, text: '', hidden: [], rub: null, got: 0 });
}
R.unlimited = args => {
  // After a reload the session restarts from the settings in the link (questions already seen are not kept).
  if (!A.U && args.c) { try { const cfg = validCfg(JSON.parse(atob(args.c))); if (cfg) A.U = { cfg, q: null, done: false, used: [], hidden: [] }; } catch { } }
  const U = A.U; if (!U) return (location.hash = '#/practice');
  if (!U.q) nextQ();
  const q = U.q, c = courseById(q.c);
  let body = '';
  if (q.type === 'mcq') body = q.ch.map((ch, k) => `<button class="choice ${U.done ? (k === q.a ? 'right' : U.sel === k ? 'wrong' : '') : ''} ${U.hidden.includes(k) ? 'gone' : ''}" ${U.done || U.hidden.includes(k) ? 'disabled' : ''} ${on('click','uPick',k)}><span class="dot">${'ABCDEF'[k]}</span><span>${esc(ch)}${U.done && k === q.a ? ' <b class="ctag">✓ Correct answer</b>' : ''}${U.done && U.sel === k && k !== q.a ? ' <b class="ctag">✗ Your answer</b>' : ''}</span></button>`).join('');
  else if (q.type === 'num') body = `<input id="uin" aria-label="Your answer" inputmode="decimal" placeholder="Enter a number" value="${esc(U.text)}" ${U.done ? 'disabled' : ''} ${on('input','utext','$v')}><button class="btn pri" style="margin-top:10px" ${U.done ? 'disabled' : ''} data-click="uNum">Check</button>`;
  else {
    body = `<textarea id="uin" aria-label="Your response" ${U.rub ? 'disabled' : ''} ${on('input','utext','$v')} placeholder="Write your response…">${esc(U.text)}</textarea>`;
    body += U.rub ? rubricBox(q, U.rub, ['uRub'], U.text) + (U.done ? '' : '<button class="btn pri" style="margin-top:10px" data-click="uFrqDone">Confirm score</button>') : '<button class="btn pri" style="margin-top:10px" data-click="uFrq">Submit response</button>';
  }
  const res = U.done ? `<div class="exp" role="status" data-appear="r${U.used.length}-${q.id}"><b class="${U.ok ? 'good' : 'bad'}">${U.ok ? 'Correct' : U.partial ? 'Partial credit' : 'Not quite.'}</b> ${U.got && S.game ? `<span class="delta">+${U.got} Sparks</span>` : ''} ${q.exp ? esc(q.exp) : ''}</div>${guideLink(q)}` : '';
  app.innerHTML = `<div style="max-width:760px;margin:0 auto"><h1>${c.name}</h1><div class="row between wrap"><a class="link small" href="#/practice">Back to practice</a><span class="muted small">${S.keys === false ? '' : 'Shortcuts: <kbd>1</kbd>–<kbd>4</kbd> choose A–D · <kbd>Enter</kbd> next · <kbd>S</kbd> skip · <kbd>B</kbd> bookmark · <kbd>H</kbd> hint · '}<button class="btn sm" aria-pressed="${S.keys !== false}" data-click="keys">Keyboard shortcuts: ${S.keys === false ? 'off' : 'on'}</button></span></div>
  <div class="card" style="margin-top:14px"><p class="small muted" style="margin-top:0"><span data-num="run">${S.run}</span> correct in a row${S.game && Math.min(S.run, 10) * 0.5 > 0 ? ` · next correct earns ${Math.min(S.run, 10) * 0.5} bonus Sparks` : ''}${S.doubleLeft ? ` · Double Sparks active (${S.doubleLeft} left)` : ''}</p>
  <div class="q" data-appear="q${U.used.length}-${q.id}"><div class="row between"><div><b>Question</b> <span class="muted small">${esc(c.units[q.u])} · ${['', 'Easy', 'Medium', 'Hard'][q.d]}</span></div>${qTools(q)}</div>${qText(q)}${body}${res}</div>
  <div class="row">${q.type === 'mcq' && !U.done && S.game ? `<button class="btn" ${S.inv.hint && !U.hidden.length ? '' : 'disabled'} data-click="uHint">50/50 hint (${S.inv.hint} left)</button>` : ''}
  <button class="btn pri" style="flex:1" data-click="uNext">${U.done ? `Next question ${ic('arrow')}` : 'Skip question'}</button></div></div></div>`;
};
const uDone = (frac) => { const U = A.U; U.done = true; U.pts = Math.round(frac * maxPts(U.q)); U.ok = frac >= 0.999; U.partial = frac > 0 && !U.ok; U.got = record(U.q, frac); commit(); render(); const L = document.getElementById('live'); if (L) L.textContent = U.ok ? 'Correct.' : U.partial ? 'Partial credit.' : 'Not quite. The correct answer is shown.'; };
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
function dialog({ title, body = '', input = false, ok = 'OK', cancel = 'Cancel', danger = false }, cb, onCancel) {
  const d = document.createElement('dialog'); d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dlgT');
  d.innerHTML = `<form method="dialog"><h2 id="dlgT">${esc(title)}</h2>${body ? `<p>${esc(body)}</p>` : ''}${input ? '<label class="f" for="dlgI">Describe the problem</label><textarea id="dlgI" maxlength="1000" required></textarea>' : ''}
  <div class="row wrap" style="margin-top:14px;justify-content:flex-end"><button class="btn" value="cancel" formnovalidate>${esc(cancel)}</button><button class="btn ${danger ? 'danger' : 'pri'}" value="ok">${esc(ok)}</button></div></form>`;
  const back = document.activeElement; document.body.append(d); d.showModal(); Motion.dlg(d);
  d.addEventListener('close', () => { const v = d.returnValue === 'ok' ? (input ? d.querySelector('textarea').value.trim() : true) : null; d.remove(); back?.focus?.(); if (v) cb(v); else onCancel?.(); });
}
A.report = id => dialog({ title: 'Report a problem with this question', body: 'Your report is saved only in this browser (nothing is sent anywhere). You can copy your reports later from Privacy & your data.', input: true, ok: 'Save report' }, r => { S.reports[id] = r.slice(0, 1000); save(); toast('Thanks, report saved in this browser.'); });
R.bookmarks = () => {
  const qs = S.bookmarks.map(qById).filter(Boolean), by = {};
  for (const q of qs) (by[q.c] ||= []).push(q);
  const item = q => { const c = courseById(q.c); return `<li class="q"><div class="row between"><span class="muted small">${esc(c.name)} · Unit ${q.u + 1}: ${esc(c.units[q.u])}</span>${qTools(q)}</div>${qText(q)}
    <details class="model"><summary>Show answer and explanation</summary>${q.type === 'mcq' ? `<p><b>Correct answer:</b> ${'ABCDEF'[q.a]}. ${esc(q.ch[q.a])}</p>` : q.type === 'num' ? `<p><b>Answer:</b> ${esc(q.ans)}</p>` : ''}${q.exp ? `<p>${esc(q.exp)}</p>` : ''}${q.type === 'frq' && q.sample ? `<p><b>Sample response</b> (not the scoring guide)</p><p>${esc(q.sample)}</p>` : ''}${guideLink(q)}</details></li>`; };
  app.innerHTML = `<div class="pagehead"><h1>Bookmarks</h1><p class="muted">${qs.length ? `${qs.length} saved question${qs.length === 1 ? '' : 's'}, grouped by course. Saved in this browser${consent === 'save' ? '' : ' for this tab only (storage is off)'}.` : 'No bookmarks yet.'}</p></div>` +
    (qs.length ? `<div class="row wrap"><button class="btn pri" data-click="bmTest">Practice all ${qs.length} as a test</button></div>` + Object.entries(by).map(([c, l]) => `<section aria-labelledby="bm-${c}"><h2 id="bm-${c}">${esc(courseById(c).name)} <span class="muted small">(${l.length})</span></h2><ol class="plain">${l.map(item).join('')}</ol></section>`).join('')
      : `<p>Select the star on any question during practice or in your results to save it here. Use bookmarks for questions you want to see again before an exam.</p><div class="row wrap"><a class="btn pri" href="#/practice">Go to practice</a><a class="btn" href="#/archive">Open test history</a></div>`);
};
A.missTest = () => { const ids = shuffle(S.miss.slice(-20)); A.test = { cfg: { course: 'mixed', n: ids.length, time: ids.length * 2, type: 'mix' }, qids: ids, ans: {}, phase: 'answer', end: Date.now() + ids.length * 120000, title: 'Missed questions' }; location.hash = '#/test'; };
A.bmTest = () => { A.test = { cfg: { course: 'mixed', n: S.bookmarks.length, time: S.bookmarks.length * 2, type: 'mix' }, qids: shuffle(S.bookmarks), ans: {}, phase: 'answer', end: Date.now() + S.bookmarks.length * 120000, title: 'Bookmarked questions' }; location.hash = '#/test'; };


// ---------- Review in guide ----------
// Topic-numbered courses link to the topic; AP Biology uses the generated section map (tools/bio-topics.js); otherwise the unit.
const hslug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
function guideLink(q) { const T = q.t && window.HIST?.TOPICS?.[q.t], H = window.QTOPIC?.[q.id], u = `#/guides/${q.c}?u=${q.u}`;
  return `<div class="row wrap" style="margin-top:10px">${q.t ? `<a class="link small" href="${u}&s=t${String(q.t).replace('.', '-')}">Review topic ${esc(q.t)}${T ? ' ' + esc(T) : ''} in the guide</a>` : H ? `<a class="link small" href="${u}&h=${hslug(H)}">Review the guide section: ${esc(H)}</a>` : `<a class="link small" href="${u}">Review Unit ${q.u + 1} in the guide</a>`}</div>`; }

// ---------- profile ----------
R.profile = () => {
  const t = totals();
  const mode = consent === 'save' ? 'Saved in this browser (local storage)' : consent === 'none' ? 'Not saved: kept in memory for this tab only' : 'Not chosen yet: nothing saved until you choose';
  app.innerHTML = `<h1>Privacy &amp; your data</h1><p class="muted">${BRAND.name} has no accounts and sends nothing to a server. Everything below lives only in this browser.</p>
  <div class="grid g2" style="margin-top:24px;align-items:start"><div class="stack">
  <section class="card" aria-labelledby="st"><h2 id="st">Storage choice</h2><p><b>Current:</b> ${mode}</p>
  <div class="row wrap"><button class="btn ${consent === 'save' ? 'pri' : ''}" aria-pressed="${consent === 'save'}" data-click="consent" data-args='["save"]'>Save on this device</button><button class="btn ${consent === 'none' ? 'pri' : ''}" aria-pressed="${consent === 'none'}" data-click="consent" data-args='["none"]'>Don't save</button></div>
  <p class="small muted">Choosing "Don't save" erases stored progress from this browser; your current session keeps working until you close the tab.</p></section>
  <section class="card" aria-labelledby="gf"><h2 id="gf">Game features</h2><p class="small muted">Sparks, the shop, achievements and the practice leaderboard. Turning them off hides them; your study progress is kept.</p><button class="btn" aria-pressed="${S.game}" data-click="game">Game features: ${S.game ? 'on' : 'off'}</button></section>
  <section class="card" aria-labelledby="dn"><h2 id="dn">Display name</h2><label class="f" for="dname">Name shown in the app (use a nickname, not your real full name)</label><input id="dname" maxlength="24" autocomplete="off" value="${esc(S.name)}" ${on('change','rename','$v')}></section>
  <section class="card" aria-labelledby="dm"><h2 id="dm">Manage your data</h2><p class="small muted">Stored: display name, scores and answers, test history, bookmarks, missed questions, question reports, streaks, achievements, and appearance settings.</p><div class="row wrap"><button class="btn" data-click="exportData">Download my data (JSON)</button><label class="btn">Import data<input type="file" accept=".json,application/json" class="sr-only" ${on('change','importData','$f')}></label><button class="btn danger" data-click="reset">Delete all my data</button></div>
  <p class="small muted">See the <a class="link" href="#/legal/privacy">privacy policy</a> and <a class="link" href="#/legal/cookies">storage policy</a>.</p></section>
  <section class="card" aria-labelledby="rp"><h2 id="rp">Your question reports</h2>${Object.keys(S.reports).length ? `<p class="small muted">Saved only in this browser. Copy them to send through the contact details on the <a class="link" href="#/legal/about">About</a> page.</p><ul class="plain replist">${Object.entries(S.reports).map(([id, r]) => `<li><b class="small">${esc(id)}</b> <span class="small muted">${esc((qById(id)?.q || '').slice(0, 80))}</span><p>${esc(r)}</p></li>`).join('')}</ul><div class="row wrap"><button class="btn" data-click="copyReports">Copy reports</button><button class="btn danger" data-click="clearReports">Delete reports</button></div>` : '<p class="small muted">None yet. Use "Report a problem" on any question to flag a mistake.</p>'}</section></div>
  <section class="card" aria-labelledby="sx"><h2 id="sx">Stats</h2><table class="t"><tr><td>Questions answered</td><td>${t.a}</td></tr><tr><td>Accuracy</td><td>${t.a ? pct(t.c, t.a) + '%' : '–'}</td></tr><tr><td>Tests taken</td><td>${S.tests.length}</td></tr><tr><td>Best run</td><td>${S.bestRun}</td></tr><tr><td>Total Sparks earned</td><td>${S.earned.toLocaleString()}</td></tr><tr><td>Reported questions</td><td>${Object.keys(S.reports).length}</td></tr></table></section></div>`;
};
A.rename = v => { S.name = v.trim().slice(0, 24) || 'Student'; save(); };
A.copyReports = () => { const t = Object.entries(S.reports).map(([id, r]) => id + ': ' + r).join('\n\n'); (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('Reports copied.'), () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.download = 'polyfive-reports.txt'; a.click(); }); };
A.clearReports = () => dialog({ title: 'Delete all question reports?', ok: 'Delete', danger: true }, () => { S.reports = {}; save(); render(); });
A.exportData = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'polyfive-progress.json'; a.click(); };
A.importData = f => f && f.size < 5e6 && f.text().then(t => { const o = load(t); if (!Object.keys(o).length) return toast('That file is not valid.'); S = shape(o); save(); render(); toast('Progress imported'); });
A.reset = () => dialog({ title: `Delete all your ${BRAND.name} data?`, body: 'This erases progress, test history, bookmarks, and your storage choice from this browser. It cannot be undone.', ok: 'Delete everything', danger: true }, () => { ls.del(KEY); ls.del(CKEY); ls.del('apexly-session'); ls.del(TKEY); A.pending = null; consent = null; S = structuredClone(DEF); A.test = A.U = null; toast('All data deleted from this browser.'); render(); });
A.consent = v => { consent = v; ls.set(CKEY, v); if (v === 'save') persist(); else { ls.del(KEY); ls.del('apexly-session'); ls.del(TKEY); } render(); };

// ================= router =================
// Large courses (COURSE_META files) load on demand; ordered, parallel downloads. Started after the first render.
let lazyDone = !COURSES.some(c => c.files), lazyP = null;
const lazyAll = () => lazyP ||= Promise.all(COURSES.filter(c => c.files).flatMap(c => c.files).map(src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = no; document.head.append(s); }))).then(() => { lazyDone = true; }, e => { lazyP = null; throw e; });
function render() {
  // Keep keyboard focus across re-renders: refocus the same control, or main if it is gone.
  const ae = document.activeElement, inApp = ae && ae !== app && app.contains(ae);
  const fid = inApp && ae.id, fact = inApp && ae.dataset.click, fargs = inApp && ae.dataset.args;
  const [path, qs] = location.hash.slice(2).split('?'), [r, id] = (path || 'home').split('/');
  const args = Object.fromEntries(new URLSearchParams(qs || ''));
  if (!lazyDone && path && r !== 'home') { app.innerHTML = Motion.skel('Loading course data…', r === 'guides' && id ? 'guide' : 'page'); lazyAll().then(render, () => { app.innerHTML = Motion.fail('Course data did not load', 'reload'); }); return; }
  (R[r] || R.home || R.dashboard)(args, id);
  if (['cards', 'evidence', 'timeline'].includes(r) && courseById(id)) { S.last = { h: location.hash.replace(/[?&]e=[^&]*/, ''), l: `${courseById(id).name} · ${app.querySelector('h1')?.textContent.trim() || r}` }; persist(); }
  const open = A.pending || (A.test && A.test.phase !== 'done' ? A.test : null);
  if (open && r !== 'test') app.insertAdjacentHTML('afterbegin', `<div class="note-draft resume" role="region" aria-label="Unfinished test"><b>Unfinished test:</b> ${esc(open.title || 'Practice test')}${open.end ? ' (the timer keeps running)' : ''}. <button class="btn sm pri" data-click="resume">Resume</button> <button class="btn sm" data-click="discardTest">Discard</button></div>`);
  chrome(); window.APX.afterRender?.(); TeX.scan(app); Motion.after(r);
  if (inApp) { const el = (fid && document.getElementById(fid)) || (fact && [...app.querySelectorAll(`[data-click="${CSS.escape(fact)}"]`)].find(x => x.dataset.args === fargs)); (el && !el.disabled ? el : app).focus({ preventScroll: true }); }
}
window.render = render;
// Shared API for page modules (js/pages/*.js), which register renderers on R and actions on A.
window.APX = { R, A, on, ic, render, save, commit, esc, pct, pool, defCfg, shuffle, toast, day, int, addDays, totals, cfgLabel, earn, SHOP, POWER, ACH, get S() { return S; }, get consent() { return consent; },
  dialog, shape, load, replaceState: o => { S = shape(load(JSON.stringify(o))); persist(); chrome(); }, hasData: () => totals().a > 0 || S.bookmarks.length > 0 || S.tests.length > 0 || S.miss.length > 0 };
app.addEventListener('animationend', () => app.classList.remove('enter'));
window.addEventListener('hashchange', () => { app.classList.remove('enter'); render(); void app.offsetWidth; app.classList.add('enter'); scrollTo(0, 0); document.querySelector('details.more')?.removeAttribute('open'); app.focus({ preventScroll: true });
  const h = app.querySelector('h1'); document.title = (h ? h.textContent.trim() + ' · ' : '') + BRAND.name; });
document.addEventListener('DOMContentLoaded', () => { checkAch(); render(); if (!lazyDone) setTimeout(() => lazyAll().catch(() => {}), 1500); });
})();
