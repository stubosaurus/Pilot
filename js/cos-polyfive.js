// PolyFive glue for the Guppies economy, shop and cosmetic themes (js/cos-*.js). Loads after account.js.
// The engine's document lives in S.cos, so storage consent, export/import and account sync carry it.
(() => {
const X = window.APX, { PFCore: Core, PFCatalog: Cat, PFThemes: Th, PFRender: R, PFShop: Shop } = window;
if (!X || !Core || !Cat || !Th || !R || !Shop) return;
const S = () => X.S, app = document.getElementById('app'), html = document.documentElement;
const HINT = 60;
let E = null, shop = null, tryEq = null;

const legacy = () => { const s = S(); return { sparks: s.sparks, earned: s.earned, owned: s.owned, title: s.equipped.title, inv: s.inv, doubleLeft: s.doubleLeft }; };
// Keep the old fields as read-only mirrors of the wallet for code that still reads them.
function mirror() {
  const s = S(), d = E && E.doc; if (!d) return;
  s.sparks = d.wallet.bal; s.earned = Math.round(d.wallet.life); s.doubleLeft = 0; if (s.inv) s.inv.double = 0;
  const t = d.eq.title && E.catalog.get(d.eq.title); s.equipped.title = t ? t.name : '';
}
function boot() {
  E = Core.create({ adapter: Core.hostAdapter(() => { const c = S().cos; return c && c.v ? c : null; }, d => { S().cos = d; }), catalog: Cat.items, legacy });
  S().cos = E.doc; mirror();
  E.on((doc, evt) => { mirror(); X.save(); paint(evt); });
  const m = E.doc.mig;
  if (m && Date.now() - m.at < 5000 && (m.amount || m.refund)) X.toast(`Your ${R.fmt(m.amount)} Sparks are now Guppies${m.refund ? `, plus ${R.fmt(m.refund)} back for retired Double Sparks` : ''}.`);
}
// S was replaced (import, reset, account pull): reload the engine from the new S.cos.
const sync = () => { if (E && S().cos !== E.doc) { const c = S().cos; E.reload(); if (!(c && c.v)) S().cos = E.doc; mirror(); } };

// ---------- look ----------
const eq = () => tryEq || E.doc.eq;
function look() {
  if (!E) return; sync();
  const on = S().game, e = eq(), th = on && e.theme ? E.catalog.get(e.theme) : null, p = E.doc.prefs;
  html.toggleAttribute('data-cos-anim', !p.anim); if (!p.anim) html.setAttribute('data-cos-anim', 'off');
  Th.apply(th, { anim: p.anim && S().motion !== 'reduce', intensity: p.intensity, focus: p.focus });
}
function paint(evt) {
  const host = document.getElementById('navBal'); if (!host || !E) return;
  if (!host.querySelector('[data-bal]')) host.innerHTML = R.money(E.balance());
  R.countUp(host.querySelector('[data-bal]'), E.balance());
  if (evt && evt.type === 'earn' && evt.got > 0 && S().game) Shop.earnFx(evt.got, host);
}

// ---------- earning ----------
const addWeek = n => { if (n > 0) { const d = S().daily[X.day()] ||= { a: 0, c: 0, s: 0 }; d.s = (d.s || 0) + n; } return n; };
X.pay = (q, frac) => {
  if (!E) return 0;
  const r = q.type === 'frq'
    ? E.answer({ qid: q.id, correct: frac > 0, frqPoints: q.rubric.reduce((s, x) => s + x[0], 0) * frac })
    : E.answer({ qid: q.id, correct: frac >= 0.999, hard: q.d === 3 });
  return addWeek(r.got || 0);
};
X.onChallenge = () => E ? addWeek(E.challenge().got || 0) : 0;
X.onGrant = (id, amt) => { if (E) E.grant(id, amt); };
X.onLook = look;
X.onReplace = sync;

// ---------- stats for achievement items ----------
function stats() {
  const s = S(), t = X.totals();
  return { answered: t.a, correct: t.c, perfect: s.perfect, exams: s.tests.filter(x => x.qids.length >= 60).length, bestRun: s.bestRun, frq: s.frq,
    challenges: E.doc.seen.filter(k => k.startsWith('ch:')).length, tests: s.tests.length, streakBest: E.doc.streak.best };
}
function unlocks() { if (!E || !S().game) return; E.checkUnlocks(stats()).forEach(it => X.toast(`Unlocked: <b>${X.esc(it.name)}</b>`)); }

// ---------- shop page ----------
const stop = () => { if (shop) { shop.destroy(); shop = null; } if (tryEq) { tryEq = null; look(); } };
X.R.shop = () => {
  stop();
  if (!S().game) { app.innerHTML = `<div class="pagehead"><h1>Game features are off</h1><p class="muted">Guppies, the shop, achievements and the practice leaderboard are hidden. Your study progress is unaffected.</p></div><button class="btn pri" data-click="game">Turn game features on</button>`; return; }
  const h = S().inv.hint || 0;
  app.innerHTML = `<div id="shopRoot"></div><section class="card pf-hintbuy" aria-labelledby="hintH"><div><h2 id="hintH">50/50 Hint</h2><p class="small muted">Removes two wrong choices in Unlimited mode. You have ${h}.</p></div><button class="btn" data-click="buyHint">Buy for ${R.gup()}${HINT}</button></section>`;
  shop = Shop.mount(document.getElementById('shopRoot'), { engine: E, user: S().name, stats, toast: X.toast, onTry: e => { tryEq = e; look(); } });
};
X.A.buyHint = () => { const r = E.spend('hint', HINT); if (!r.ok) return X.toast(`You need ${R.fmt(r.need || HINT)} more Guppies.`); S().inv.hint = (S().inv.hint || 0) + 1; X.save(); X.toast('Bought a 50/50 Hint.'); X.render(); };

X.afterRender = (prev => () => {
  prev?.();
  if (shop && !(location.hash.split('/')[1] || '').startsWith('shop')) stop();
  const nb = document.getElementById('navBal'); if (nb) nb.hidden = !S().game;
  paint(); unlocks();
})(X.afterRender);

boot(); look(); paint();
})();
