// PolyFive Shop UI: Shop, Upgrades and Inventory tabs. Self-contained: mount(el, opts) with its own delegated events.
// opts: { engine (PFCore), user (display name), stats() -> host totals for unlocks, onTry(eq|null) to preview a look site-wide, toast(msg) }
(function (root) {
'use strict';
const R = () => root.PFRender, T = () => root.PFThemes, Core = () => root.PFCore, Cat = () => root.PFCatalog;
const esc = s => R().esc(s), fmt = n => R().fmt(n);
const reduce = () => (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.getAttribute('data-motion') === 'reduce';

const CHIPS = [['featured', 'Featured'], ['all', 'All'], ['anim', 'Animated themes'], ['theme', 'Static themes'], ['namecolor', 'Name colors'], ['namefx', 'Name effects'], ['icon', 'Profile icons'], ['frame', 'Avatar frames'], ['banner', 'Banners'], ['title', 'Titles'], ['badge', 'Badges'], ['favs', 'Favorites']];
const INV_CHIPS = [['owned', 'All owned'], ['equipped', 'Equipped'], ['anim', 'Animated themes'], ['theme', 'Static themes'], ['name', 'Name styles'], ['icon', 'Icons'], ['frame', 'Frames'], ['banner', 'Banners'], ['title', 'Titles'], ['badge', 'Badges']];
const NAME_FX = new Set(['flow', 'shimmer', 'glint', 'metal']);
const TYPE_LABEL = Object.fromEntries([['anim', 'Animated theme'], ['theme', 'Static theme'], ['name', 'Name style'], ['icon', 'Profile icon'], ['frame', 'Avatar frame'], ['banner', 'Banner'], ['title', 'Title'], ['badge', 'Badge']]);
const RANK = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };
const ORDER = ['anim', 'theme', 'name', 'icon', 'frame', 'banner', 'title', 'badge'];

function weekKey(t) { const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return Math.floor(d / 6048e5); }
// Same picks for everyone in a given week; no timers, no "last chance".
function featured(items, t) {
  let s = weekKey(t) * 2654435761 >>> 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const pool = items.filter(i => i.price > 0), pick = [];
  for (const ty of ['anim', 'theme', 'name', 'frame', 'icon', 'banner']) { const c = pool.filter(i => i.type === ty); if (c.length) pick.push(c[Math.floor(rnd() * c.length)]); }
  return pick;
}

function mount(el, opts) {
  const E = opts.engine, user = opts.user || 'You', items = [...E.catalog.values()];
  const ui = { tab: 'shop', chip: 'featured', inv: 'owned', q: '', sort: 'default', rar: '', hideOwned: false, sel: null, trying: null, dlg: null, sheet: false, open: {} };
  let prevHandle = null, unsub = null, lastFocus = null;

  // ---------- data ----------
  const st = id => E.owns(id) ? (E.isEquipped(id) ? 'equipped' : 'owned') : 'locked';
  function list() {
    let L;
    if (ui.tab === 'inventory') {
      L = items.filter(i => E.owns(i.id));
      if (ui.inv === 'equipped') L = L.filter(i => E.isEquipped(i.id)); else if (ui.inv !== 'owned') L = L.filter(i => i.type === ui.inv);
    } else {
      const c = ui.chip;
      L = c === 'featured' ? featured(items, Date.now()) : c === 'all' ? items : c === 'favs' ? items.filter(i => E.doc.favs.includes(i.id))
        : c === 'namecolor' ? items.filter(i => i.type === 'name' && !NAME_FX.has(i.fx)) : c === 'namefx' ? items.filter(i => i.type === 'name' && NAME_FX.has(i.fx)) : items.filter(i => i.type === c);
      if (ui.hideOwned) L = L.filter(i => !E.owns(i.id));
    }
    if (ui.rar) L = L.filter(i => i.rarity === ui.rar);
    const q = ui.q.trim().toLowerCase();
    if (q) L = L.filter(i => (i.name + ' ' + TYPE_LABEL[i.type] + ' ' + i.rarity + ' ' + (i.group || '') + ' ' + (i.desc || '')).toLowerCase().includes(q));
    const by = { price: (a, b) => (a.price || 1e9) - (b.price || 1e9), 'price-d': (a, b) => (b.price || 0) - (a.price || 0), rarity: (a, b) => RANK[b.rarity] - RANK[a.rarity], name: (a, b) => a.name.localeCompare(b.name) }[ui.sort];
    if (by) L = [...L].sort(by); else if (ui.chip !== 'featured' || ui.tab === 'inventory') L = [...L].sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type) || RANK[a.rarity] - RANK[b.rarity] || (a.price || 0) - (b.price || 0));
    return L;
  }
  const eqWith = it => { const e = JSON.parse(JSON.stringify(E.doc.eq)); if (!it) return e; const slot = Core().TYPE_SLOT[it.type]; if (slot === 'badges') { if (!e.badges.includes(it.id)) e.badges = [...e.badges, it.id].slice(-3); } else e[slot] = it.id; return e; };

  // ---------- pieces ----------
  const rarity = r => `<span class="pfs-rar pfs-r-${r}">${r[0].toUpperCase() + r.slice(1)}</span>`;
  function priceTag(it) {
    const s = st(it.id);
    if (s === 'equipped') return '<span class="pfs-state pfs-eqd">Equipped</span>';
    if (s === 'owned') return '<span class="pfs-state">Owned</span>';
    if (it.ach) return `<span class="pfs-state pfs-lock">${lockIco}Earned</span>`;
    return `<span class="pfs-price${E.balance() < it.price ? ' pfs-short' : ''}">${R().gup()}${fmt(it.price)}</span>`;
  }
  const lockIco = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="7" width="10" height="7" rx="1.6" fill="currentColor"/></svg>';
  const star = on => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L10 14.3l-4.6 2.5.9-5.2L2.5 8l5.2-.7z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  function tile(it) {
    const s = st(it.id), fav = E.doc.favs.includes(it.id);
    const label = `${it.name}, ${TYPE_LABEL[it.type]}, ${it.rarity}, ${s === 'locked' ? (it.ach ? 'earned by achievement' : fmt(it.price) + ' Guppies') : s}`;
    return `<div role="listitem" class="pfs-tile pfs-t-${it.type}${ui.sel === it.id ? ' is-sel' : ''}" data-id="${it.id}">
      <button class="pfs-hit" data-pfs="sel" data-id="${it.id}" aria-label="${esc(label)}" aria-pressed="${ui.sel === it.id}">
        <span class="pfs-art">${R().preview(it, { user, eq: E.doc.eq, size: 56 })}</span>
        <span class="pfs-meta"><span class="pfs-nm">${esc(it.name)}</span><span class="pfs-sub">${rarity(it.rarity)}${priceTag(it)}</span></span>
      </button>
      <button class="pfs-fav${fav ? ' on' : ''}" data-pfs="fav" data-id="${it.id}" aria-label="${fav ? 'Remove from' : 'Add to'} favorites: ${esc(it.name)}" aria-pressed="${fav}">${star(fav)}</button>
    </div>`;
  }
  function grid() {
    const L = list();
    if (!L.length) return `<div role="listitem" class="pfs-empty">${ui.tab === 'inventory' ? (ui.inv === 'equipped' ? 'Nothing equipped here yet.' : 'Nothing here yet. Items you buy or earn show up in your inventory.') : ui.chip === 'favs' ? 'Tap the star on any item to keep it here.' : 'No items match. Try another search or filter.'}</div>`;
    return L.map(tile).join('');
  }
  function themeMock(it) {
    const [mode, bg, surface, text, muted, acc, onAcc] = it.tk;
    return `<div class="pfs-mock" data-mode="${mode}" style="--m-bg:${bg};--m-s:${surface};--m-t:${text};--m-mu:${muted};--m-a:${acc};--m-oa:${onAcc}">
      ${it.type === 'anim' ? '<canvas class="pfs-mock-fx" aria-hidden="true"></canvas>' : ''}
      <div class="pfs-mock-nav"><b>PolyFive</b><span>Practice</span><span>Guides</span><span class="pfs-mock-bal">${R().gup()}1,240</span></div>
      <div class="pfs-mock-page"><div class="pfs-mock-card"><small>Unit 4 · Practice</small><p>Which factor most directly increases the rate of an elementary reaction?</p><div class="pfs-mock-opt is-on">Raising the temperature</div><div class="pfs-mock-opt">Adding more solvent</div><button tabindex="-1">Check answer</button></div></div>
    </div>`;
  }
  function panel() {
    const it = ui.sel && E.catalog.get(ui.sel);
    if (!it) return `<div class="pfs-pv-empty"><p class="pfs-pv-h">Your look</p>${R().profileCard(user, E.doc.eq)}<p class="pfs-hint">Select anything to preview it here before you buy. Previews are free.</p></div>`;
    const s = st(it.id), isTheme = it.type === 'theme' || it.type === 'anim', can = E.canBuy(it.id);
    let action;
    if (s === 'equipped') action = `<button class="btn" data-pfs="unequip" data-id="${it.id}">Unequip</button>`;
    else if (s === 'owned') action = `<button class="btn pri" data-pfs="equip" data-id="${it.id}">Equip</button>`;
    else if (it.ach) { const v = opts.stats ? Number(opts.stats()[it.ach.key]) || 0 : 0, p = Math.min(1, v / it.ach.need); action = `<div class="pfs-ach">${lockIco}<div><b>${esc(it.ach.text)}</b><div class="pfs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${it.ach.need}" aria-valuenow="${Math.min(v, it.ach.need)}" aria-label="Progress"><i style="width:${p * 100}%"></i></div><small>${fmt(Math.min(v, it.ach.need))} of ${fmt(it.ach.need)} · can't be bought</small></div></div>`; }
    else action = `<button class="btn pri pfs-buy${can.ok ? '' : ' is-short'}" data-pfs="buy" data-id="${it.id}">Buy for ${R().gup()}${fmt(it.price)}</button>${can.ok ? '' : `<p class="pfs-need" role="status">You need ${fmt(can.need)} more Guppies. Practice questions earn them.</p>`}`;
    const trying = ui.trying === it.id;
    return `<div class="pfs-pv-in">
      <button class="pfs-close" data-pfs="close" aria-label="Close preview">×</button>
      <div class="pfs-pv-top"><span class="pfs-kind">${TYPE_LABEL[it.type]}</span>${rarity(it.rarity)}</div>
      <h2 class="pfs-pv-name">${esc(it.name)}</h2>
      ${it.desc ? `<p class="pfs-desc">${esc(it.desc)}</p>` : ''}
      <div class="pfs-stage">${isTheme ? themeMock(it) : it.type === 'banner' || it.type === 'title' || it.type === 'badge' || it.type === 'frame' || it.type === 'icon' || it.type === 'name' ? R().profileCard(user, eqWith(it)) : ''}</div>
      <div class="pfs-act">${action}${isTheme || it.type === 'name' ? `<button class="btn ghost" data-pfs="try" data-id="${it.id}" aria-pressed="${trying}">${trying ? 'End site preview' : 'Preview on site'}</button>` : ''}</div>
      ${isTheme ? prefsBlock(it) : ''}
    </div>`;
  }
  function prefsBlock(it) {
    const p = E.doc.prefs;
    return `<details class="pfs-prefs"${it.type === 'anim' ? ' open' : ''}><summary>Motion and focus</summary>
      <label class="pfs-sw-row"><input type="checkbox" data-pfs-pref="anim" ${p.anim ? 'checked' : ''}><span>Animate themes, frames and names</span></label>
      ${it.type === 'anim' ? `<label class="pfs-range"><span>Effect intensity</span><input type="range" min="0" max="1" step=".05" value="${p.intensity}" data-pfs-pref="intensity" aria-label="Effect intensity"></label>` : ''}
      <label class="pfs-sw-row"><input type="checkbox" data-pfs-pref="focus" ${p.focus ? 'checked' : ''}><span>Focus Mode: keep the colors, hide decorative effects</span></label>
      <p class="pfs-hint">Your device's reduce-motion setting always wins: animated themes show a still image.</p></details>`;
  }

  // ---------- upgrades ----------
  function upgrades() {
    const U = Core().UPG, r = E.rate(), d = E.today(), pct = Math.min(100, d.earned / d.cap * 100);
    const rows = Object.entries(U).map(([k, u]) => {
      const lvl = E.doc.upg[k], max = u.tiers.length - 1, cur = u.tiers[lvl][0], nx = u.tiers[lvl + 1], c = E.canUpgrade(k), open = ui.open[k];
      return `<section class="pfs-up${lvl === max ? ' is-max' : ''}" data-up="${k}">
        <div class="pfs-up-h"><div><h3>${esc(u.name)}</h3><p>${esc(u.desc)}</p></div><span class="pfs-lvl">Level ${lvl} of ${max}</span></div>
        <div class="pfs-seg" aria-hidden="true">${u.tiers.slice(1).map((_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div>
        <div class="pfs-up-cmp"><span><small>Now</small><b>${u.fmt(cur)}</b></span>${nx ? `<span class="pfs-arrow" aria-hidden="true">→</span><span><small>Next</small><b>${u.fmt(nx[0])}</b></span>` : '<span class="pfs-maxed">Max level reached</span>'}</div>
        <div class="pfs-up-act">${nx ? `<button class="btn${c.ok ? ' pri' : ''}" data-pfs="upg" data-k="${k}">Upgrade for ${R().gup()}${fmt(nx[1])}</button>${c.ok ? '' : `<small class="pfs-need">${fmt(c.need)} more Guppies needed</small>`}` : ''}
          <button class="pfs-more" data-pfs="tiers" data-k="${k}" aria-expanded="${!!open}">${open ? 'Hide levels' : 'All levels'}</button></div>
        ${open ? `<ol class="pfs-tiers">${u.tiers.map(([v, p], i) => `<li class="${i <= lvl ? 'done' : ''}"><span>Level ${i}</span><b>${u.fmt(v)}</b><span>${i === 0 ? 'Free' : fmt(p)}</span></li>`).join('')}</ol>` : ''}
      </section>`;
    }).join('');
    return `<div class="pfs-upg">
      <div class="pfs-rate">
        <div class="pfs-rate-main"><small>Per correct answer</small><b data-rate="c">${r.perCorrect.toFixed(1)}</b><span>${R().gup()}</span><small class="pfs-rate-h">Hard question: <b data-rate="h">${r.perHard.toFixed(1)}</b></small></div>
        <div class="pfs-break" aria-label="How your rate is calculated"><span><small>Base</small>${r.base}</span><i>×</i><span><small>Multiplier</small>${r.mult.toFixed(2)}</span><i>×</i><span><small>Streak, day ${Math.max(1, r.streakDays)}</small>${r.streak.toFixed(2)}</span><i>×</i><span><small>Hard only</small>${r.hard.toFixed(2)}</span></div>
        <div class="pfs-cap"><div class="pfs-cap-t"><span>Earned today</span><b>${fmt(d.earned)} / ${fmt(d.cap)}</b></div><div class="pfs-bar"><i style="width:${pct}%"></i></div><small>Wrong answers still earn 1. The daily challenge earns 30. Achievements don't count toward the cap.</small></div>
      </div>
      <p class="pfs-hint">Upgrades are optional and permanent. Every cosmetic is affordable without them. Your study streak adds up to ×1.10 by day 6; missing a single day keeps it.</p>
      ${rows}</div>`;
  }

  // ---------- dialogs ----------
  function dialog() {
    const d = ui.dlg; if (!d) return '';
    let h, body, ok;
    if (d.kind === 'buy') { const it = E.catalog.get(d.id); h = `Buy ${esc(it.name)}?`; body = `<div class="pfs-dlg-art">${R().preview(it, { user, eq: E.doc.eq, size: 72 })}</div><dl class="pfs-dlg-sum"><dt>Price</dt><dd>${R().gup()}${fmt(it.price)}</dd><dt>Balance after</dt><dd>${R().gup()}${fmt(E.balance() - it.price)}</dd></dl><p class="pfs-hint">Yours to keep. Equipping and switching are always free.</p>`; ok = 'Buy'; }
    else { const u = Core().UPG[d.k], n = E.doc.upg[d.k] + 1, [v, p] = u.tiers[n]; h = `Upgrade ${esc(u.name.toLowerCase())}?`; body = `<dl class="pfs-dlg-sum"><dt>New level</dt><dd>${u.fmt(u.tiers[n - 1][0])} → <b>${u.fmt(v)}</b></dd><dt>Price</dt><dd>${R().gup()}${fmt(p)}</dd><dt>Balance after</dt><dd>${R().gup()}${fmt(E.balance() - p)}</dd></dl><p class="pfs-hint">Upgrades are permanent.</p>`; ok = 'Upgrade'; }
    return `<div class="pfs-scrim" data-pfs="cancel"></div><div class="pfs-dlg" role="dialog" aria-modal="true" aria-labelledby="pfs-dlg-h"><h2 id="pfs-dlg-h">${h}</h2>${body}<div class="pfs-dlg-a"><button class="btn" data-pfs="cancel">Cancel</button><button class="btn pri" data-pfs="confirm">${ok}</button></div></div>`;
  }

  // ---------- render ----------
  function shell() {
    const d = E.today();
    el.innerHTML = `<div class="pfs">
      <header class="pfs-head"><div><h1>Shop</h1><p>Spend the Guppies you earn from practice on looks for your profile and the whole site. Items are permanent, and equipping is free.</p></div>
        <div class="pfs-wallet"><span class="pfs-wallet-l">Balance</span>${R().money(E.balance(), 'pfs-bal')}<span class="pfs-today">${fmt(d.earned)} of ${fmt(d.cap)} earned today</span></div></header>
      <div class="pfs-tabs" role="tablist">${[['shop', 'Shop'], ['upgrades', 'Upgrades'], ['inventory', 'Inventory']].map(([k, l]) => `<button role="tab" aria-selected="${ui.tab === k}" data-pfs="tab" data-k="${k}">${l}</button>`).join('')}</div>
      <div class="pfs-main"></div><div class="pfs-dlg-host"></div><div class="pfs-trybar" hidden></div></div>`;
    renderMain();
  }
  function tools() {
    const chips = ui.tab === 'inventory' ? INV_CHIPS : CHIPS, cur = ui.tab === 'inventory' ? ui.inv : ui.chip;
    return `<div class="pfs-chips" role="group" aria-label="Categories">${chips.map(([k, l]) => `<button class="pfs-chip" data-pfs="chip" data-k="${k}" aria-pressed="${cur === k}">${l}</button>`).join('')}</div>
      <div class="pfs-tools"><label class="pfs-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13.5 13.5L18 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input type="search" placeholder="Search items" value="${esc(ui.q)}" data-pfs-in="q" aria-label="Search items"></label>
        <select data-pfs-in="sort" aria-label="Sort">${[['default', 'Sort: Default'], ['price', 'Price: low to high'], ['price-d', 'Price: high to low'], ['rarity', 'Rarity'], ['name', 'Name']].map(([k, l]) => `<option value="${k}"${ui.sort === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <select data-pfs-in="rar" aria-label="Rarity"><option value="">All rarities</option>${Cat().RARITIES.map(([k, l]) => `<option value="${k}"${ui.rar === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        ${ui.tab === 'shop' ? `<label class="pfs-check"><input type="checkbox" data-pfs-in="hideOwned"${ui.hideOwned ? ' checked' : ''}> Hide owned</label>` : `<button class="btn ghost" data-pfs="reset">Reset to default look</button>`}</div>`;
  }
  function renderMain() {
    const m = el.querySelector('.pfs-main');
    if (ui.tab === 'upgrades') { stopPreview(); m.innerHTML = upgrades(); return; }
    m.innerHTML = `${ui.tab === 'shop' && ui.chip === 'featured' && !ui.q ? '<p class="pfs-feat-note">This week\'s picks. They change every Monday, and every item stays in the shop.</p>' : ''}${tools()}
      <div class="pfs-layout"><div class="pfs-grid" role="list">${grid()}</div><aside class="pfs-pv${ui.sheet ? ' is-open' : ''}" aria-label="Preview">${panel()}</aside></div>`;
    afterPanel();
  }
  function renderGrid() { const g = el.querySelector('.pfs-grid'); if (g) g.innerHTML = grid(); }
  function renderPanel() { const p = el.querySelector('.pfs-pv'); if (!p) return; p.innerHTML = panel(); p.classList.toggle('is-open', ui.sheet); afterPanel(); }
  function renderAll() { if (ui.tab === 'upgrades') return renderMain(); renderGrid(); renderPanel(); }
  function stopPreview() { if (prevHandle) { prevHandle.stop(); prevHandle = null; } }
  function afterPanel() {
    const cv = el.querySelector('.pfs-mock-fx'), it = ui.sel && E.catalog.get(ui.sel), p = E.doc.prefs, live = p.anim && !p.focus && !reduce();
    if (cv && it && prevHandle && prevHandle.fx === it.fx) { prevHandle.swap(cv); prevHandle.setIntensity(p.intensity); prevHandle.setLive(live); return; }
    stopPreview();
    if (cv && it && T()) prevHandle = T().mount(cv, it.fx, { live, intensity: p.intensity, observe: true, seed: 3 });
  }
  function renderDialog() {
    const h = el.querySelector('.pfs-dlg-host'); h.innerHTML = dialog();
    if (ui.dlg) { const b = h.querySelector('[data-pfs=confirm]'); b && b.focus(); } else if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function renderTry() {
    const bar = el.querySelector('.pfs-trybar'), it = ui.trying && E.catalog.get(ui.trying);
    bar.hidden = !it; bar.innerHTML = it ? `<span>Previewing <b>${esc(it.name)}</b> across the site. Nothing is bought or changed.</span><button class="btn" data-pfs="try" data-id="${it.id}">End preview</button>` : '';
    opts.onTry && opts.onTry(it ? eqWith(it) : null);
  }
  function wallet(evt) {
    const b = el.querySelector('.pfs-bal [data-bal]'); R().countUp(b, E.balance());
    const t = el.querySelector('.pfs-today'), d = E.today(); if (t) t.textContent = `${fmt(d.earned)} of ${fmt(d.cap)} earned today`;
  }

  // ---------- effects ----------
  function burst(id) {
    if (reduce()) return; const art = el.querySelector(`.pfs-tile[data-id="${id}"] .pfs-art, .pfs-stage`); if (!art) return;
    const b = document.createElement('span'); b.className = 'pfs-burst'; b.innerHTML = '<i></i>'.repeat(10); art.appendChild(b); setTimeout(() => b.remove(), 900);
  }
  function shake(node) { if (!node || reduce()) return; node.classList.remove('pfs-shake'); void node.offsetWidth; node.classList.add('pfs-shake'); }
  const say = m => opts.toast ? opts.toast(m) : null;

  // ---------- events ----------
  function act(a, t) {
    const id = t.dataset.id;
    switch (a) {
      case 'tab': ui.tab = t.dataset.k; ui.sel = null; ui.sheet = false; el.querySelectorAll('.pfs-tabs [role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.k === ui.tab)); renderMain(); break;
      case 'chip': if (ui.tab === 'inventory') ui.inv = t.dataset.k; else ui.chip = t.dataset.k; el.querySelectorAll('.pfs-chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === t.dataset.k)); renderGrid(); { const n = el.querySelector('.pfs-feat-note'); if (n) n.hidden = ui.chip !== 'featured'; } break;
      case 'sel': ui.sel = ui.sel === id && !ui.sheet ? null : id; ui.sheet = !!ui.sel; el.querySelectorAll('.pfs-tile').forEach(n => { const on = n.dataset.id === ui.sel; n.classList.toggle('is-sel', on); n.querySelector('.pfs-hit').setAttribute('aria-pressed', on); }); renderPanel(); break;
      case 'close': ui.sheet = false; ui.sel = null; renderAll(); break;
      case 'fav': E.fav(id); break;
      case 'buy': { const c = E.canBuy(id); if (c.ok) { lastFocus = t; ui.dlg = { kind: 'buy', id }; renderDialog(); } else { shake(t); const n = el.querySelector('.pfs-need'); if (n) { n.textContent = ''; setTimeout(() => n.textContent = `You need ${fmt(c.need || 0)} more Guppies. Practice questions earn them.`, 30); } } break; }
      case 'upg': { const c = E.canUpgrade(t.dataset.k); if (c.ok) { lastFocus = t; ui.dlg = { kind: 'upg', k: t.dataset.k }; renderDialog(); } else shake(t); break; }
      case 'cancel': ui.dlg = null; renderDialog(); break;
      case 'confirm': {
        const d = ui.dlg; ui.dlg = null; renderDialog();
        if (d.kind === 'buy') { const r = E.buy(d.id); if (r.ok) { burst(d.id); say(`${E.catalog.get(d.id).name} is yours.`); } else say(r.reason === 'owned' ? 'You already own that.' : 'Not enough Guppies.'); }
        else { const before = E.rate(), r = E.upgrade(d.k); if (r.ok) { say(`${Core().UPG[d.k].name} is now level ${r.tier}.`); animateRate(before); } }
        break;
      }
      case 'equip': E.equip(id); break;
      case 'unequip': E.unequip(id); break;
      case 'reset': E.resetLook(); say('Back to the default look.'); break;
      case 'try': ui.trying = ui.trying === id ? null : id; renderTry(); renderPanel(); break;
      case 'tiers': ui.open[t.dataset.k] = !ui.open[t.dataset.k]; renderMain(); break;
    }
  }
  function animateRate(before) {
    if (reduce()) return; const r = E.rate();
    [['c', before.perCorrect, r.perCorrect], ['h', before.perHard, r.perHard]].forEach(([k, a, b]) => { const n = el.querySelector(`[data-rate="${k}"]`); if (!n || a === b) return; const t0 = performance.now(); const step = now => { const p = Math.min(1, (now - t0) / 450); n.textContent = (a + (b - a) * (1 - Math.pow(1 - p, 3))).toFixed(1); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); n.closest('.pfs-rate-main').classList.add('pfs-pop'); setTimeout(() => n.closest('.pfs-rate-main')?.classList.remove('pfs-pop'), 500); });
    el.querySelectorAll('.pfs-seg i.on:last-child, .pfs-seg i.on').forEach(i => i.classList.add('pfs-grow'));
  }
  const onClick = e => { const t = e.target.closest('[data-pfs]'); if (t && el.contains(t)) act(t.dataset.pfs, t); };
  const onInput = e => {
    const t = e.target;
    if (t.dataset.pfsIn) { const k = t.dataset.pfsIn; ui[k] = t.type === 'checkbox' ? t.checked : t.value; renderGrid(); }
    else if (t.dataset.pfsPref) { const k = t.dataset.pfsPref; E.setPref(k, t.type === 'checkbox' ? t.checked : +t.value); }
  };
  const onKey = e => { if (e.key === 'Escape') { if (ui.dlg) { ui.dlg = null; renderDialog(); } else if (ui.sheet) { ui.sheet = false; ui.sel = null; renderAll(); } } else if (e.key === 'Tab' && ui.dlg) { const f = [...el.querySelectorAll('.pfs-dlg button')]; if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
  el.addEventListener('click', onClick); el.addEventListener('input', onInput); el.addEventListener('change', onInput); el.addEventListener('keydown', onKey);
  unsub = E.on((doc, evt) => {
    wallet(evt);
    if (!evt || evt.type === 'pref') { afterPanel(); return; }
    if (ui.tab === 'upgrades') renderMain(); else renderAll();
    if (ui.trying) renderTry();
  });
  shell();
  return {
    destroy() { stopPreview(); unsub && unsub(); if (ui.trying) { ui.trying = null; opts.onTry && opts.onTry(null); } el.removeEventListener('click', onClick); el.removeEventListener('input', onInput); el.removeEventListener('change', onInput); el.removeEventListener('keydown', onKey); el.innerHTML = ''; },
    select(id) { ui.tab = 'shop'; ui.chip = 'all'; ui.sel = id; ui.sheet = true; shell(); },
    tab(k) { act('tab', { dataset: { k } }); },
  };
}

// Floating "+N" with a swimming guppy, anchored to an element (e.g. the nav balance). Text stays for screen readers via the caller's toast.
function earnFx(n, anchor) {
  if (!anchor || !(n > 0)) return;
  const r = anchor.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'pf-earn' + (reduce() ? ' pf-earn-still' : ''); d.setAttribute('aria-hidden', 'true');
  d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = (r.bottom + 4) + 'px';
  d.innerHTML = `<span class="pf-earn-fish">${R().gup()}</span><b>+${Math.floor(n)}</b>`;
  document.body.appendChild(d); setTimeout(() => d.remove(), reduce() ? 1200 : 1000);
  const fish = anchor.querySelector('.pf-gup');
  if (fish && !reduce()) { fish.classList.remove('pf-gup-swim'); void fish.getBoundingClientRect(); fish.classList.add('pf-gup-swim'); fish.addEventListener('animationend', () => fish.classList.remove('pf-gup-swim'), { once: true }); }
}

const api = { mount, earnFx, featured, weekKey };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PFShop = api;
})(typeof window !== 'undefined' ? window : globalThis);
