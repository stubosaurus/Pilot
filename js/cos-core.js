// PolyFive Cosmetics + Guppies core: storage, schema, economy and transactions. No DOM.
// Works in the browser (window.PFCore) and in Node (require) so the rules can be unit-tested.
// Everything here is client-side and trusted only for a guest. See INTEGRATION.md for what a server must re-check.
(function (root) {
'use strict';
const SCHEMA = 1;

// ---------- economy constants (one place to tune) ----------
const ECON = {
  correct: 10,        // default reward for a correct MCQ (tier-0 base)
  incorrect: 1,       // a wrong but genuine attempt; flat, never multiplied
  challenge: 30,      // daily challenge, once per calendar day
  frqPerPoint: 0.5,   // FRQ pays base x 0.5 per rubric point earned, then multipliers
  cap: 1500,          // tier-0 daily cap (practice + challenge; achievements are one-time and uncapped)
  repeatDays: 30,     // a question pays its correct reward at most once per this many days
  ceiling: 19.99,     // hard stop: no single answer may pay 2x the default correct reward
};
// [value, price] per tier; tier 0 is free.
const UPG = {
  cap:  { name: 'Daily earning cap', desc: 'Raise the most Guppies you can earn from practice in one day.', fmt: v => v.toLocaleString('en-US') + '/day', tiers: [[1500, 0], [1600, 1000], [1700, 2000], [1800, 3500], [1900, 5000], [2000, 7500]] },
  mult: { name: 'Guppy multiplier', desc: 'Multiplies every correct-answer reward. Stacks with your study streak.', fmt: v => '×' + v.toFixed(2), tiers: [[1, 0], [1.02, 750], [1.04, 1500], [1.06, 2500], [1.08, 4000], [1.10, 6000]] },
  hard: { name: 'Hard-question bonus', desc: 'Extra multiplier on correct answers to hard questions.', fmt: v => '×' + v.toFixed(2), tiers: [[1, 0], [1.05, 750], [1.10, 1500], [1.15, 3000], [1.20, 5000]] },
  base: { name: 'Base Guppies', desc: 'What a correct answer is worth before multipliers.', fmt: v => v + ' Guppies', tiers: [[10, 0], [10.5, 1500], [11, 3000], [11.5, 5000], [12, 8000]] },
};
const STREAK = [1, 1, 1.02, 1.04, 1.06, 1.08, 1.10]; // by streak day; day 6+ stays at 1.10
const streakMult = d => STREAK[Math.min(Math.max(d, 1), 6)];
// Worst case: 12 x 1.10 x 1.20 x 1.10 = 17.42 per hard correct answer, below 2 x 10 = 20.
const MAX_HARD = UPG.base.tiers.at(-1)[0] * UPG.mult.tiers.at(-1)[0] * UPG.hard.tiers.at(-1)[0] * STREAK.at(-1);

const RARITY = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };
const SLOTS = ['theme', 'name', 'icon', 'frame', 'banner', 'title', 'badges'];
const TYPE_SLOT = { anim: 'theme', theme: 'theme', name: 'name', icon: 'icon', frame: 'frame', banner: 'banner', title: 'title', badge: 'badges' };
const DEFAULT_EQ = () => ({ theme: '', name: '', icon: 'ic-fin', frame: '', banner: '', title: '', badges: [] });
const FREE = new Set(['ic-fin']); // owned by everyone from the start

// ---------- dates (local calendar day, never UTC) ----------
const dayOf = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);

// ---------- storage adapters: { kind, persistent, read() -> object|null, write(doc) } ----------
const memoryAdapter = () => { let m = null; return { kind: 'memory', persistent: false, read: () => m && JSON.parse(m), write: d => { m = JSON.stringify(d); } }; };
// localStorage, gated by PolyFive's consent: 'save' persists; anything else keeps data in memory for this visit only.
function localAdapter({ key = 'polyfive-cosmetics-v1', consent = () => 'save', storage } = {}) {
  const mem = memoryAdapter(), ls = () => { try { return storage || root.localStorage || null; } catch (e) { return null; } };
  return { kind: 'local', get persistent() { return consent() === 'save' && !!ls(); },
    read() { if (consent() !== 'save') return mem.read(); try { const t = ls()?.getItem(key); return t ? JSON.parse(t) : null; } catch (e) { return mem.read(); } },
    write(d) { mem.write(d); if (consent() !== 'save') return; try { ls()?.setItem(key, JSON.stringify(d)); } catch (e) {} } };
}
// Host adapter: lets PolyFive keep the doc inside its own state (S.cos), so its consent rule and its account sync carry it.
const hostAdapter = (get, set) => ({ kind: 'host', persistent: true, read: () => get() || null, write: d => set(d) });

// ---------- schema ----------
// Grant ('gr:') and daily-challenge ('ch:') keys are permanent, so a one-time reward never repays and challenge days can be counted.
// Other keys only guard recent submissions (repeat answers are blocked separately by doc.paid for 30 days).
const keep = k => k.startsWith('gr:') || k.startsWith('ch:');
const trimSeen = a => [...a.filter(keep).slice(-3000), ...a.filter(k => !keep(k)).slice(-600)];
const num = (v, d = 0, lo = 0, hi = 1e9) => Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d;
const str = (v, d = '', max = 80) => typeof v === 'string' ? v.slice(0, max) : d;
const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
const uid = () => 'g' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
function fresh(now) {
  return { v: SCHEMA, gid: uid(), created: now, wallet: { bal: 0, frac: 0, life: 0, spent: 0 }, day: { d: '', earned: 0 },
    upg: { cap: 0, mult: 0, hard: 0, base: 0 }, streak: { days: 0, last: '', best: 0 }, paid: {}, seen: [],
    owned: {}, eq: DEFAULT_EQ(), favs: [], prefs: { anim: true, intensity: 0.7, focus: false },
    hist: [], ach: {}, mig: null, merged: [] };
}
// Coerce any stored or remote document to a valid shape. Unknown item ids are kept (a newer catalog may know them).
function sanitize(o, now) {
  const r = fresh(now); o = obj(o);
  if (typeof o.gid === 'string') r.gid = str(o.gid, r.gid, 40);
  r.created = num(o.created, now, 0, 9e15);
  const w = obj(o.wallet); r.wallet = { bal: Math.floor(num(w.bal)), frac: num(w.frac, 0, 0, 0.999999), life: num(w.life), spent: num(w.spent) };
  const d = obj(o.day); r.day = { d: str(d.d, '', 10), earned: num(d.earned) };
  const u = obj(o.upg); for (const k in UPG) r.upg[k] = Math.floor(num(u[k], 0, 0, UPG[k].tiers.length - 1));
  const s = obj(o.streak); r.streak = { days: Math.floor(num(s.days, 0, 0, 1e5)), last: str(s.last, '', 10), best: Math.floor(num(s.best, 0, 0, 1e5)) };
  for (const [k, v] of Object.entries(obj(o.paid)).slice(-5000)) if (typeof v === 'string') r.paid[str(k, '', 120)] = v.slice(0, 10);
  r.seen = Array.isArray(o.seen) ? trimSeen(o.seen.filter(x => typeof x === 'string')) : [];
  for (const [k, v] of Object.entries(obj(o.owned))) { const x = obj(v); r.owned[str(k, '', 60)] = { at: num(x.at, now, 0, 9e15), src: str(x.src, 'shop', 12), price: num(x.price) }; }
  const e = obj(o.eq); for (const k of SLOTS) r.eq[k] = k === 'badges' ? (Array.isArray(e.badges) ? e.badges.filter(x => typeof x === 'string').slice(0, 3) : []) : typeof e[k] === 'string' ? e[k].slice(0, 60) : r.eq[k];
  r.favs = Array.isArray(o.favs) ? [...new Set(o.favs.filter(x => typeof x === 'string'))].slice(0, 300) : [];
  const p = obj(o.prefs); r.prefs = { anim: p.anim !== false, intensity: num(p.intensity, 0.7, 0, 1), focus: p.focus === true };
  r.hist = Array.isArray(o.hist) ? o.hist.filter(h => h && typeof h.type === 'string').map(h => ({ t: num(h.t), type: str(h.type, '', 12), id: str(h.id, '', 60), amt: num(h.amt, 0, -1e9), bal: num(h.bal) })).slice(-300) : [];
  for (const [k, v] of Object.entries(obj(o.ach))) if (typeof v === 'string') r.ach[str(k, '', 40)] = v.slice(0, 10);
  r.mig = o.mig && typeof o.mig === 'object' ? { from: str(o.mig.from, '', 12), amount: num(o.mig.amount), at: num(o.mig.at), refund: num(o.mig.refund) } : null;
  r.merged = Array.isArray(o.merged) ? o.merged.filter(x => typeof x === 'string').slice(-50) : [];
  return r;
}

// ---------- the engine ----------
// opts: { adapter, catalog (array of items), legacy: () => ({ sparks, earned, owned:[], title, inv:{double}, doubleLeft }), clock: () => ms, onChange(doc, evt) }
function create(opts = {}) {
  const adapter = opts.adapter || memoryAdapter(), clock = opts.clock || Date.now, cat = new Map((opts.catalog || []).map(i => [i.id, i]));
  const listeners = new Set(); if (opts.onChange) listeners.add(opts.onChange);
  let doc; // loaded below, once every helper exists
  function load() {
    let raw = null; try { raw = adapter.read(); } catch (e) {}
    const d = sanitize(raw, clock());
    if (!(raw && raw.v) && !d.mig && opts.legacy) { migrateLegacy(d, opts.legacy()); try { adapter.write(d); } catch (e) {} }
    return d;
  }
  // One-time Sparks -> Guppies conversion at 1:1. doc.mig marks it done, so it can never run twice for this doc.
  function migrateLegacy(d, L) {
    if (!L) return;
    const sparks = num(L.sparks), refund = 400 * Math.floor(num(L.inv?.double)) + Math.round(400 * num(L.doubleLeft) / 25);
    d.wallet.bal = Math.floor(sparks + refund); d.wallet.frac = 0; d.wallet.life = num(L.earned, sparks);
    for (const id of L.owned || []) if (cat.has(id)) d.owned[id] = { at: clock(), src: 'legacy', price: cat.get(id).price || 0 };
    const t = [...cat.values()].find(i => i.type === 'title' && i.name === L.title); if (t && d.owned[t.id]) d.eq.title = t.id;
    d.mig = { from: 'sparks', amount: sparks, at: clock(), refund };
    log(d, 'migrate', '', sparks + refund);
  }
  const emit = evt => { try { adapter.write(doc); } catch (e) {} listeners.forEach(f => { try { f(doc, evt); } catch (e) {} }); return evt; };
  const today = () => dayOf(clock());
  const log = (d, type, id, amt) => { d.hist.push({ t: clock(), type, id, amt: Math.round(amt * 100) / 100, bal: d.wallet.bal }); if (d.hist.length > 300) d.hist.splice(0, d.hist.length - 300); };
  const rollDay = () => { const t = today(); if (doc.day.d !== t) doc.day = { d: t, earned: 0 }; };
  const tier = k => UPG[k].tiers[doc.upg[k]][0];
  const cap = () => tier('cap');
  // Fractions accumulate in wallet.frac; only whole Guppies reach the balance, so a x1.02 upgrade still pays off over time.
  function credit(amt) { const t = doc.wallet.frac + amt, whole = Math.floor(t + 1e-9); doc.wallet.frac = Math.max(0, t - whole); doc.wallet.bal += whole; doc.wallet.life += amt; return whole; }
  function touchStreak() {
    const t = today(), s = doc.streak; if (s.last === t) return;
    const gap = s.last ? dayDiff(s.last, t) : 99;
    s.days = gap >= 1 && gap <= 2 ? s.days + 1 : 1; // one rest day keeps the streak; a longer break restarts it, nothing else is lost
    s.last = t; s.best = Math.max(s.best, s.days);
  }
  const seen = k => doc.seen.includes(k), mark = k => { doc.seen.push(k); if (doc.seen.length > 600) doc.seen = trimSeen(doc.seen); };
  function prunePaid() { const t = today(); for (const [k, v] of Object.entries(doc.paid)) if (dayDiff(v, t) >= ECON.repeatDays) delete doc.paid[k]; }
  // Reward for one answer before the daily cap. Pure: no state change.
  function rewardFor({ correct, hard, frqPoints }) {
    const s = streakMult(Math.max(doc.streak.days, 1));
    if (frqPoints > 0) return tier('base') * ECON.frqPerPoint * frqPoints * tier('mult') * s;
    if (!correct) return ECON.incorrect;
    return Math.min(ECON.ceiling, tier('base') * tier('mult') * (hard ? tier('hard') : 1) * s);
  }
  // Practice hook. a = { qid, correct, hard, frqPoints, answered = true, key }. key identifies this submission (e.g. testId:qid).
  function answer(a = {}) {
    rollDay();
    const qid = str(a.qid, '', 120); if (!qid) return { got: 0, reason: 'no-question' };
    if (a.answered === false) return { got: 0, reason: 'unanswered' };
    const key = 'a:' + (a.key ? str(a.key, '', 160) : qid + ':' + today());
    if (seen(key)) return { got: 0, reason: 'duplicate' };
    mark(key); touchStreak(); prunePaid();
    const ok = !!a.correct || a.frqPoints > 0;
    let raw;
    if (ok) { if (doc.paid[qid]) return save({ got: 0, reason: 'repeat', type: 'earn' }); raw = rewardFor(a); doc.paid[qid] = today(); }
    else { const wk = 'w:' + qid + ':' + today(); if (seen(wk)) return save({ got: 0, reason: 'repeat', type: 'earn' }); mark(wk); raw = rewardFor(a); }
    return pay(raw, 'answer', qid);
  }
  function challenge() {
    rollDay(); const k = 'ch:' + today(); if (seen(k)) return { got: 0, reason: 'duplicate' };
    mark(k); return pay(ECON.challenge, 'challenge', today());
  }
  function pay(raw, type, id) {
    const room = Math.max(0, cap() - doc.day.earned), amt = Math.min(raw, room);
    doc.day.earned += amt; const whole = credit(amt); if (amt > 0) log(doc, type, id, amt);
    return save({ got: whole, exact: amt, capped: amt < raw, type: 'earn' });
  }
  // One-time grants (achievements). Not capped, never repeat for the same id.
  function grant(id, amt) { const k = 'gr:' + id; if (seen(k) || !(amt > 0)) return { got: 0, reason: 'duplicate' }; mark(k); const whole = credit(amt); log(doc, 'grant', id, amt); return save({ got: whole, type: 'earn' }); }
  const save = evt => emit(evt);

  // ---------- shop transactions ----------
  const owns = id => FREE.has(id) || !!doc.owned[id];
  function canBuy(id) {
    const it = cat.get(id);
    if (!it) return { ok: false, reason: 'unknown' };
    if (owns(id)) return { ok: false, reason: 'owned' };
    if (it.ach) return { ok: false, reason: 'achievement' };
    if (!(it.price > 0)) return { ok: false, reason: 'unpriced' };
    if (doc.wallet.bal < it.price) return { ok: false, reason: 'funds', need: it.price - doc.wallet.bal };
    return { ok: true, price: it.price };
  }
  function buy(id) {
    const c = canBuy(id); if (!c.ok) return c;
    doc.wallet.bal -= c.price; doc.wallet.spent += c.price; doc.owned[id] = { at: clock(), src: 'shop', price: c.price };
    log(doc, 'buy', id, -c.price); return save({ ok: true, type: 'buy', id, price: c.price });
  }
  function canUpgrade(k) {
    const u = UPG[k]; if (!u) return { ok: false, reason: 'unknown' };
    const n = doc.upg[k] + 1; if (n >= u.tiers.length) return { ok: false, reason: 'max' };
    const price = u.tiers[n][1]; if (doc.wallet.bal < price) return { ok: false, reason: 'funds', need: price - doc.wallet.bal, price };
    return { ok: true, price, tier: n };
  }
  function upgrade(k) {
    const c = canUpgrade(k); if (!c.ok) return c;
    doc.wallet.bal -= c.price; doc.wallet.spent += c.price; doc.upg[k] = c.tier; log(doc, 'upgrade', k + ':' + c.tier, -c.price);
    return save({ ok: true, type: 'upgrade', key: k, tier: c.tier, price: c.price });
  }
  function equip(id) {
    const it = cat.get(id); if (!it || !owns(id)) return { ok: false, reason: 'not-owned' };
    const slot = TYPE_SLOT[it.type];
    if (slot === 'badges') { const b = doc.eq.badges; if (!b.includes(id)) { b.push(id); if (b.length > 3) b.shift(); } }
    else doc.eq[slot] = id;
    return save({ ok: true, type: 'equip', id, slot });
  }
  function unequip(slotOrId) {
    if (SLOTS.includes(slotOrId)) { doc.eq[slotOrId] = slotOrId === 'badges' ? [] : DEFAULT_EQ()[slotOrId]; }
    else { const i = doc.eq.badges.indexOf(slotOrId); if (i >= 0) doc.eq.badges.splice(i, 1); else for (const k of SLOTS) if (doc.eq[k] === slotOrId) doc.eq[k] = DEFAULT_EQ()[k]; }
    return save({ ok: true, type: 'equip' });
  }
  // Consumables the host sells (e.g. PolyFive's 50/50 hint). The host grants the item only when ok is true.
  function spend(id, price) {
    if (!(price > 0)) return { ok: false, reason: 'unpriced' };
    if (doc.wallet.bal < price) return { ok: false, reason: 'funds', need: price - doc.wallet.bal };
    doc.wallet.bal -= price; doc.wallet.spent += price; log(doc, 'spend', str(id, '', 40), -price); return save({ ok: true, type: 'spend', id, price });
  }
  const resetLook = () => { doc.eq = DEFAULT_EQ(); return save({ ok: true, type: 'reset' }); };
  const isEquipped = id => doc.eq.badges.includes(id) || SLOTS.some(k => doc.eq[k] === id);
  function fav(id) { const i = doc.favs.indexOf(id); i >= 0 ? doc.favs.splice(i, 1) : doc.favs.push(id); return save({ type: 'fav', id, on: i < 0 }); }
  function setPref(k, v) { if (!(k in doc.prefs)) return; doc.prefs[k] = k === 'intensity' ? num(v, 0.7, 0, 1) : !!v; return save({ type: 'pref', k }); }
  // Achievement-exclusive items: stats = host-computed totals (see catalog `ach.key`). Returns newly unlocked items.
  function checkUnlocks(stats = {}) {
    const got = [];
    for (const it of cat.values()) if (it.ach && !doc.owned[it.id] && num(stats[it.ach.key]) >= it.ach.need) { doc.owned[it.id] = { at: clock(), src: 'ach', price: 0 }; doc.ach[it.id] = today(); got.push(it); }
    if (got.length) save({ type: 'unlock', items: got.map(i => i.id) });
    return got;
  }
  function rate() {
    const s = streakMult(Math.max(doc.streak.days, 1));
    return { base: tier('base'), mult: tier('mult'), hard: tier('hard'), streak: s, streakDays: doc.streak.days,
      perCorrect: Math.min(ECON.ceiling, tier('base') * tier('mult') * s), perHard: Math.min(ECON.ceiling, tier('base') * tier('mult') * tier('hard') * s), cap: cap() };
  }
  // Replace the whole doc (account switch, remote pull). Sanitized first; never merges by itself.
  function replace(d) { doc = sanitize(d, clock()); return save({ type: 'replace' }); }

  doc = load();
  return {
    get doc() { return doc; }, get catalog() { return cat; }, adapter,
    balance: () => doc.wallet.bal, today: () => { rollDay(); return { earned: doc.day.earned, cap: cap() }; },
    answer, challenge, grant, rewardFor, rate, canBuy, buy, spend, canUpgrade, upgrade, equip, unequip, resetLook, isEquipped, owns, fav, setPref, checkUnlocks, replace,
    on: f => (listeners.add(f), () => listeners.delete(f)), reload: () => { doc = load(); return save({ type: 'replace' }); },
  };
}

// ---------- guest -> account reconciliation (pure). Run server-side when accounts exist; the client version is for previews and tests. ----------
// Returns { doc, report }. Safe to call twice with the same guest: the second call changes nothing (guest gid is recorded in merged).
function reconcile(guestIn, accountIn, now = Date.now(), catalog = []) {
  const g = sanitize(guestIn, now), a = sanitize(accountIn, now), cat = new Map(catalog.map(i => [i.id, i]));
  const report = { already: false, added: [], duplicates: [], refunded: 0, upgradeRefund: 0, balanceAdded: 0 };
  if (a.merged.includes(g.gid) || a.gid === g.gid) return { doc: a, report: Object.assign(report, { already: true }) };
  for (const [id, o] of Object.entries(g.owned)) {
    if (a.owned[id]) { report.duplicates.push(id); if (o.src === 'shop') report.refunded += o.price || cat.get(id)?.price || 0; if (o.at < a.owned[id].at) a.owned[id].at = o.at; }
    else { a.owned[id] = o; report.added.push(id); }
  }
  for (const k in UPG) { const both = Math.min(g.upg[k], a.upg[k]); for (let t = 1; t <= both; t++) report.upgradeRefund += UPG[k].tiers[t][1]; a.upg[k] = Math.max(g.upg[k], a.upg[k]); }
  const add = g.wallet.bal + report.refunded + report.upgradeRefund; report.balanceAdded = add;
  const f = a.wallet.frac + g.wallet.frac; a.wallet.bal += add + Math.floor(f); a.wallet.frac = f % 1;
  a.wallet.life += g.wallet.life; a.wallet.spent += g.wallet.spent - report.refunded - report.upgradeRefund;
  if (g.day.d === a.day.d) a.day.earned = Math.min(a.day.earned + g.day.earned, UPG.cap.tiers[a.upg.cap][0]); else if (g.day.d > a.day.d) a.day = g.day;
  const sl = g.streak.last > a.streak.last ? g.streak : a.streak; a.streak = { days: sl.days, last: sl.last, best: Math.max(g.streak.best, a.streak.best) };
  for (const [k, v] of Object.entries(g.paid)) if (!a.paid[k] || a.paid[k] < v) a.paid[k] = v;
  a.seen = trimSeen([...new Set([...a.seen, ...g.seen])]);
  Object.assign(a.ach, Object.fromEntries(Object.entries(g.ach).filter(([k]) => !a.ach[k])));
  a.favs = [...new Set([...a.favs, ...g.favs])];
  const def = JSON.stringify(DEFAULT_EQ()); if (JSON.stringify(a.eq) === def) a.eq = g.eq;
  a.hist = [...a.hist, ...g.hist, { t: now, type: 'merge', id: g.gid, amt: add, bal: a.wallet.bal }].sort((x, y) => x.t - y.t).slice(-300);
  a.merged.push(g.gid);
  return { doc: a, report };
}

const api = { SCHEMA, ECON, UPG, STREAK, MAX_HARD, RARITY, SLOTS, TYPE_SLOT, DEFAULT_EQ, streakMult, dayOf, dayDiff, memoryAdapter, localAdapter, hostAdapter, sanitize, fresh, create, reconcile };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PFCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
