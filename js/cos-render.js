// PolyFive cosmetic renderers: return HTML strings in the PolyFive style. No state lives here.
(function (root) {
'use strict';
const C = () => root.PFCatalog;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => C().items.find(i => i.id === id) || null;
const fmt = n => Math.floor(n).toLocaleString('en-US');

// ---------- Guppies ----------
// Guppies currency mark: one monochrome fan-tailed guppy silhouette (currentColor-free: fill comes from --gup so it stays legible on every theme).
const GUP_PATH = 'M23 12.4C22.2 9.4 19.6 7.4 16.4 7.4 13.4 7.4 11.4 9 10.3 10.9 8.9 8.9 6.6 7.1 3.6 6.6 2.4 8.3 1.8 10.2 1.8 12.2 1.8 14.2 2.4 16 3.6 17.6 6.6 17.2 8.9 15.4 10.3 13.4 11.6 15.4 13.6 16.6 16.4 16.6 19.8 16.6 22.4 15 23 12.4Z';
const gup = (cls = '') => `<svg class="pf-gup ${cls}" viewBox="1.4 6.2 22 12" aria-hidden="true" focusable="false"><path d="${GUP_PATH}"/></svg>`;
const money = (n, cls = '') => `<span class="pf-money ${cls}">${gup()}<b data-bal>${fmt(n)}</b><span class="sr-only"> Guppies</span></span>`;

// ---------- name styles ----------
const L = (dl = 0) => dl ? `calc(var(--nL) + ${dl})` : 'var(--nL)';
const col = ([h, c], dl = 0) => `oklch(${L(dl)} ${c} ${h})`;
function nameStyle(it) {
  if (!it) return '';
  const s = it.stops, dl = it.dl || 0;
  switch (it.fx) {
    case 'solid': return `--nc:${col(s[0], dl)}`;
    case 'outline': return `--nc:${col(s[0], dl)}`;
    case 'grad': case 'flow': { const st = it.fx === 'flow' ? [...s, s[0]] : s; return `--ng:linear-gradient(90deg,${st.map(x => col(x, dl)).join(',')})`; }
    case 'two': return `--ng:linear-gradient(90deg,${col(s[0], dl)} 0 50%,${col(s[1], dl)} 50% 100%)`;
    case 'metal': { const [h, c] = s[0]; return `--ng:linear-gradient(180deg,oklch(${L(dl + .14)} ${c * .7} ${h}) 0%,oklch(${L(dl + .03)} ${c} ${h}) 42%,oklch(${L(dl - .1)} ${c} ${h}) 58%,oklch(${L(dl + .07)} ${c * .8} ${h}) 100%)`; }
    case 'shimmer': case 'glint': return `--ng:linear-gradient(90deg,${(s.length > 1 ? s : [s[0], s[0]]).map(x => col(x, dl)).join(',')})`;
  }
  return '';
}
function name(text, id) {
  const it = id ? byId(id) : null;
  if (!it || it.type !== 'name') return `<span class="pf-name">${esc(text)}</span>`;
  return `<span class="pf-name pf-n-${it.fx}" style="${nameStyle(it)}" data-text="${esc(text)}">${esc(text)}</span>`;
}

// ---------- avatar + frame ----------
function avatar(iconId, frameId, size = 64) {
  const ic = byId(iconId) || byId('ic-fin'), fr = frameId ? byId(frameId) : null;
  return `<span class="pf-av${fr && fr.anim ? ' pf-av-anim' : ''}" style="--sz:${size}px" aria-hidden="true">` +
    `<span class="pf-av-in" style="background:linear-gradient(140deg,${ic.bg[0]},${ic.bg[1]})"><svg viewBox="0 0 64 64">${ic.svg}</svg></span>` +
    (fr ? `<svg class="pf-fr" viewBox="0 0 100 100">${fr.svg}</svg>` : '') + `</span>`;
}
const icon = (id, size = 48) => { const ic = byId(id); return ic ? `<span class="pf-icon" style="--sz:${size}px;background:linear-gradient(140deg,${ic.bg[0]},${ic.bg[1]})" aria-hidden="true"><svg viewBox="0 0 64 64">${ic.svg}</svg></span>` : ''; };
const frameOnly = (id, size = 64) => { const fr = byId(id); return fr ? `<span class="pf-av pf-av-empty${fr.anim ? ' pf-av-anim' : ''}" style="--sz:${size}px" aria-hidden="true"><span class="pf-av-in"></span><svg class="pf-fr" viewBox="0 0 100 100">${fr.svg}</svg></span>` : ''; };
const badge = (id, size = 20) => { const b = byId(id); return b ? `<svg class="pf-badge" viewBox="0 0 24 24" style="--sz:${size}px" role="img" aria-label="${esc(b.name)} badge"><title>${esc(b.name)}</title>${b.svg}</svg>` : ''; };
const title = id => { const t = byId(id); return t ? `<span class="pf-title">${esc(t.name)}</span>` : ''; };
const banner = (id, cls = '') => { const b = byId(id); return `<div class="pf-banner ${b && b.anim ? 'pf-banner-anim' : ''} ${cls}" style="${b ? 'background:' + esc(b.bg) : ''}"></div>`; };

// The one line used wherever a username appears: avatar, styled name, title, badges.
function nameTag(user, eq, opt = {}) {
  const sz = opt.size || 28;
  return `<span class="pf-tag">${opt.noAvatar ? '' : avatar(eq.icon, eq.frame, sz)}<span class="pf-tag-t"><span class="pf-tag-n">${name(user, eq.name)}${(eq.badges || []).map(b => badge(b, 16)).join('')}</span>${opt.noTitle || !eq.title ? '' : `<small>${title(eq.title)}</small>`}</span></span>`;
}
function profileCard(user, eq, opt = {}) {
  return `<div class="pf-card${opt.compact ? ' pf-card-sm' : ''}">${banner(eq.banner)}<div class="pf-card-b">${avatar(eq.icon, eq.frame, opt.compact ? 64 : 84)}` +
    `<div class="pf-card-n"><div class="pf-card-row">${name(user, eq.name)}<span class="pf-badges">${(eq.badges || []).map(b => badge(b, 20)).join('')}</span></div>${eq.title ? title(eq.title) : '<span class="pf-title pf-title-none">No title</span>'}</div></div></div>`;
}

// ---------- displayed-balance count-up (real balance is already updated; this only animates the number) ----------
const runs = new WeakMap(), shownVal = new WeakMap();
// Logarithmic duration: ~200-350ms for small changes, ~500-900ms for large ones.
function durationFor(delta) { const d = Math.abs(delta); return d ? Math.round(Math.min(900, 180 + 150 * Math.log10(1 + d))) : 0; }
function countUp(el, to, opt = {}) {
  if (!el) return;
  // Continue from the value on screen (mid-animation included), never from the last target.
  const from = shownVal.has(el) ? shownVal.get(el) : (Number(el.dataset.shown != null ? el.dataset.shown : String(el.textContent).replace(/[^\d.-]/g, '')) || 0);
  el.dataset.shown = to;
  const prev = runs.get(el); if (prev) { cancelAnimationFrame(prev); runs.delete(el); }
  const reduce = opt.reduce || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.getAttribute('data-motion') === 'reduce';
  if (reduce || Math.floor(from) === Math.floor(to)) { shownVal.set(el, to); el.textContent = fmt(to); return; }
  const dur = durationFor(to - from), t0 = performance.now(), up = to > from;
  const ease = up ? x => 1 - Math.pow(1 - x, 3) : x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const step = now => {
    const p = Math.min(1, (now - t0) / dur), v = from + (to - from) * ease(p);
    shownVal.set(el, v); el.textContent = fmt(v);
    if (p < 1) runs.set(el, requestAnimationFrame(step)); else { runs.delete(el); shownVal.set(el, to); }
  };
  runs.set(el, requestAnimationFrame(step));
}

// Generic preview for any item (used by tiles and the preview panel).
function preview(it, ctx = {}) {
  const user = ctx.user || 'You', eq = ctx.eq || {};
  switch (it.type) {
    case 'icon': return avatar(it.id, eq.frame, ctx.size || 64);
    case 'frame': return avatar(eq.icon || 'ic-fin', it.id, ctx.size || 64);
    case 'badge': return `<span class="pf-prev-badge">${badge(it.id, ctx.size ? ctx.size * .6 : 36)}</span>`;
    case 'banner': return banner(it.id, 'pf-banner-tile');
    case 'name': return `<span class="pf-prev-name">${name(ctx.nameText || user, it.id)}</span>`;
    case 'title': return `<span class="pf-prev-title">${title(it.id)}</span>`;
    case 'theme': case 'anim': return themeSwatch(it);
  }
  return '';
}
function themeSwatch(it) {
  const [mode, bg, surface, text, muted, acc] = it.tk;
  const img = it.type === 'anim' && root.PFThemes ? root.PFThemes.thumb(it.fx) : '';
  return `<span class="pf-sw" style="--sw-bg:${bg};--sw-s:${surface};--sw-t:${text};--sw-m:${muted};--sw-a:${acc};${img ? `background-image:url(${img})` : ''}" data-mode="${mode}"><span class="pf-sw-card"><i></i><i></i><b></b></span></span>`;
}

const api = { esc, byId, fmt, gup, money, name, nameStyle, avatar, icon, frameOnly, badge, title, banner, nameTag, profileCard, countUp, durationFor, preview, themeSwatch };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PFRender = api;
})(typeof window !== 'undefined' ? window : globalThis);
