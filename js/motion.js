// Shared motion layer (DESIGN.md "Motion"). Presentation only: app state is always updated first, and skipping any
// of this loses no information. Under reduced motion (OS setting or Appearance > Motion) every change is instant.
(() => {
const html = document.documentElement, mq = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => mq.matches || html.dataset.motion === 'reduce';
const sync = () => html.classList.toggle('rm', reduced());
mq.addEventListener?.('change', sync);
const easeOut = t => 1 - Math.pow(1 - t, 3); // same curve as --ease-out in CSS
// Duration grows with the logarithm of the change: 7→8 ≈ 210ms, 120→165 ≈ 365ms, 1,200→4,800 ≈ 570ms, capped at 800ms.
const dur = d => Math.round(Math.min(800, 180 + 110 * Math.log10(1 + Math.abs(d))));
let fresh = true; addEventListener('hashchange', () => { fresh = true; });
const app = () => document.getElementById('app');

// ---------- numbers: <b data-num="key">1,234</b>; data-from="0" counts up the first time a key is seen ----------
const shown = new Map(), runs = new Map();
const parse = s => { const m = /^([^\d-]*)(-?\d[\d,]*(?:\.\d+)?)([^]*)$/.exec(s); return m && { pre: m[1], v: +m[2].replace(/,/g, ''), dec: (m[2].split('.')[1] || '').length, g: m[2].includes(','), post: m[3] }; };
const fmt = (p, v) => p.pre + v.toLocaleString('en-US', { minimumFractionDigits: p.dec, maximumFractionDigits: p.dec, useGrouping: p.g }) + p.post;
function num(el) {
  const k = el.dataset.num, fin = el.textContent, p = parse(fin.trim()), old = runs.get(k);
  if (old) { cancelAnimationFrame(old.raf); old.end(); runs.delete(k); }
  if (!p) { shown.delete(k); return 0; }
  const prev = shown.get(k), from = prev ? prev.v : el.dataset.from != null ? +el.dataset.from : p.v;
  shown.set(k, { v: p.v, g: p.g });
  if (Math.abs(from - p.v) < 1e-9 || reduced()) return 0;
  const f = { ...p, g: p.g || !!prev?.g }, d = dur((p.v - from) * 10 ** p.dec);
  el.classList.add('tween'); el.textContent = fmt(f, from); const w0 = el.getBoundingClientRect().width; el.textContent = fin;
  el.style.minWidth = Math.ceil(Math.max(w0, el.getBoundingClientRect().width)) + 'px';
  // Screen readers get the final value once; the moving digits are hidden from them.
  const sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = fin; el.setAttribute('aria-hidden', 'true'); el.after(sr);
  const t0 = performance.now(), r = { raf: 0, end: () => { el.textContent = fin; el.removeAttribute('aria-hidden'); sr.remove(); } };
  const step = now => { const t = Math.min(1, (now - t0) / d), v = from + (p.v - from) * easeOut(t);
    if (t >= 1) { shown.set(k, { v: p.v, g: p.g }); r.end(); runs.delete(k); return; }
    shown.set(k, { v, g: f.g }); el.textContent = fmt(f, v); r.raf = requestAnimationFrame(step); };
  el.textContent = fmt(f, from); r.raf = requestAnimationFrame(step); runs.set(k, r);
  return d;
}
// Bars (data-bar, width %) and rings (data-ring, --p) move from their last shown position; data-sync="numKey" matches a number's timing.
const fills = new Map();
function fill(el, durs) {
  const ring = el.dataset.ring != null, k = ring ? el.dataset.ring : el.dataset.bar, prop = ring ? '--p' : 'width', unit = ring ? '' : '%';
  const to = parseFloat(el.style.getPropertyValue(prop)) || 0, prev = fills.get(k), now = performance.now();
  let from = prev ? prev.from + (prev.to - prev.from) * easeOut(Math.min(1, (now - prev.t0) / (prev.d || 1))) : el.dataset.from != null ? +el.dataset.from : to;
  const d = Math.abs(from - to) < .01 || reduced() ? 0 : durs.get(el.dataset.sync) || dur(to - from);
  fills.set(k, { from, to, t0: now, d });
  if (!d) return;
  el.style.transition = 'none'; el.style.setProperty(prop, from + unit); el.getBoundingClientRect();
  el.style.transition = `${prop} ${d}ms var(--ease-out)`; el.style.setProperty(prop, to + unit);
}

// ---------- one-time appearances, celebrations and toggled states ----------
const seen = new Set();
function burst(el) {
  const r = el.getBoundingClientRect(), box = document.createElement('div'); box.className = 'burst'; box.setAttribute('aria-hidden', 'true');
  box.style.left = r.left + r.width / 2 + 'px'; box.style.top = r.top + r.height / 2 + 'px';
  for (let i = 0; i < 10; i++) { const s = document.createElement('i'), a = i / 10 * 2 * Math.PI + Math.random() * .5, dist = 48 + Math.random() * 36; box.append(s);
    s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px),calc(-50% + ${Math.sin(a) * dist}px)) scale(1) rotate(${Math.round((Math.random() - .5) * 180)}deg)`, opacity: 0 }],
      { duration: 650 + Math.random() * 200, easing: 'cubic-bezier(.2,0,0,1)', fill: 'forwards' }); }
  document.body.append(box); setTimeout(() => box.remove(), 1000);
}
let pressed = new Map();
function pops(root, quiet) {
  const next = new Map();
  root.querySelectorAll('[aria-pressed][data-click]').forEach(el => { if (el.closest('.seg')) return; const k = el.dataset.click + (el.dataset.args || ''), v = el.getAttribute('aria-pressed'); next.set(k, v);
    if (!quiet && pressed.get(k) === 'false' && v === 'true') el.classList.add('popped'); });
  pressed = next;
}
// Segmented controls: one indicator slides to the selected option (follows .on / aria-pressed / aria-current).
const segPos = new Map();
function segs(root, quiet) {
  root.querySelectorAll('.seg').forEach((s, i) => {
    const on = s.querySelector(':scope>.on,:scope>[aria-pressed=true],:scope>[aria-current]'), k = i + ':' + (s.getAttribute('aria-labelledby') || s.getAttribute('aria-label') || '');
    let ind = s.querySelector(':scope>.seg-ind'); if (!on) { ind?.remove(); s.classList.remove('has-ind'); return; }
    if (!ind) { ind = document.createElement('span'); ind.className = 'seg-ind'; ind.setAttribute('aria-hidden', 'true'); s.prepend(ind); }
    s.classList.add('has-ind');
    const p = { x: on.offsetLeft, y: on.offsetTop, w: on.offsetWidth, h: on.offsetHeight }, prev = segPos.get(k); segPos.set(k, p);
    const put = q => Object.assign(ind.style, { width: q.w + 'px', height: q.h + 'px', transform: `translate(${q.x}px,${q.y}px)` });
    ind.style.transition = 'none'; put(prev && !quiet && !reduced() ? prev : p); ind.getBoundingClientRect(); ind.style.transition = ''; put(p);
  });
}
// Main navigation: a tonal indicator moves between the active links.
function nav(instant) {
  const L = document.querySelector('nav .links'); if (!L) return;
  let ind = L.querySelector(':scope>.nav-ind'); if (!ind) { ind = document.createElement('span'); ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true'); L.prepend(ind); instant = true; }
  const on = L.querySelector(':scope>a.on,:scope>.more.on>summary'); if (!on) { ind.style.opacity = 0; ind.dataset.off = 1; return; }
  const jump = instant || ind.dataset.off || reduced(); delete ind.dataset.off;
  if (jump) ind.style.transition = 'opacity var(--d-fast) var(--ease-std)';
  Object.assign(ind.style, { width: on.offsetWidth + 'px', height: on.offsetHeight + 'px', transform: `translate(${on.offsetLeft}px,${on.offsetTop}px)`, opacity: 1 });
  if (jump) { ind.getBoundingClientRect(); ind.style.transition = ''; }
}
addEventListener('resize', () => { nav(true); segs(app() || document, true); document.querySelectorAll('dialog .seg').forEach(d => segs(d.parentNode, true)); });

// ---------- home entrance and section reveals ----------
let io = null;
function reveal() {
  io?.disconnect(); io = null;
  if (reduced() || !('IntersectionObserver' in window)) return;
  const root = app(), hero = [...root.querySelectorAll('[data-hero]')];
  hero.forEach((el, i) => { el.style.animationDelay = i * 60 + 'ms'; el.classList.add('rise'); });
  const later = [];
  root.querySelectorAll('[data-reveal]').forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * .95) { el.style.animationDelay = Math.min(180 + i * 70, 260) + 'ms'; el.classList.add('rise'); } else { el.classList.add('rv-wait'); later.push(el); } });
  if (!later.length) return;
  io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.replace('rv-wait', 'rise'); }), { rootMargin: '0px 0px -6% 0px' });
  later.forEach(el => io.observe(el));
}

// ---------- scroll progress under the header (home and guides) ----------
function progress() {
  const h = document.querySelector('body>header'); if (!h || h.querySelector('.sprog')) return;
  const bar = document.createElement('div'); bar.className = 'sprog'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>'; h.append(bar);
  if (CSS.supports?.('animation-timeline: scroll()')) return; // CSS scroll-driven animation does the work
  const fillEl = bar.firstChild, se = document.scrollingElement || html; let max = 0, q = 0;
  const upd = () => { q = 0; fillEl.style.transform = `scaleX(${max > 0 ? Math.min(1, se.scrollTop / max) : 0})`; };
  const measure = () => { max = Math.max(0, se.scrollHeight - se.clientHeight); upd(); };
  addEventListener('scroll', () => { q ||= requestAnimationFrame(upd); }, { passive: true });
  addEventListener('resize', measure); new ResizeObserver(measure).observe(document.body); measure();
}

// ---------- images: reserve space (width/height attributes), fade in when loaded, explain failures ----------
function imgFail(img) {
  if (img.nextElementSibling?.classList.contains('img-fail')) return;
  img.classList.remove('img-wait'); img.classList.add('img-err');
  img.insertAdjacentHTML('afterend', `<p class="img-fail" role="note">This image did not load${img.alt ? ` (${img.alt.replace(/[<>&"]/g, '')})` : ''}. <button type="button" class="link-btn img-retry">Try again</button></p>`);
}
function imgs(root) {
  root.querySelectorAll('img').forEach(img => {
    if (img.dataset.mw) return; img.dataset.mw = 1;
    if (img.complete) { if (!img.naturalWidth && img.getAttribute('src')) imgFail(img); return; }
    if (!reduced()) img.classList.add('img-wait');
    img.addEventListener('load', () => img.classList.replace('img-wait', 'img-in'), { once: true });
    img.addEventListener('error', () => imgFail(img), { once: true });
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('.img-retry'); if (!b) return;
  const p = b.closest('.img-fail'), img = p.previousElementSibling; p.remove();
  img.classList.remove('img-err'); delete img.dataset.mw; img.src = img.getAttribute('src').split('?')[0] + '?retry=' + Date.now(); imgs(img.parentNode);
});

// ---------- loading states ----------
const skel = (label, kind = 'page') => `<div class="skel skel-${kind}" data-loading role="status"><span class="sr-only">${label}</span><div class="sk-body" aria-hidden="true">${kind === 'guide' ? '<div class="sk-side"><i class="sk sk-line"></i><i class="sk sk-line s"></i><i class="sk sk-line"></i><i class="sk sk-line s"></i></div>' : ''}<div class="sk-main"><i class="sk sk-h1"></i><i class="sk sk-line"></i><i class="sk sk-line s"></i><i class="sk sk-block"></i><i class="sk sk-line"></i><i class="sk sk-line m"></i></div></div><p class="small muted sk-label" aria-hidden="true"><span class="spin"></span>${label}</p></div>`;
const fail = (msg, act) => `<div class="loadfail" role="alert"><h1>${msg}</h1><p class="muted">Check your connection, then try again. Anything you entered is still saved in this browser.</p><button class="btn pri" data-click="${act}">Try again</button></div>`;
// Buttons: disabled at once (no double starts), spinner only if the wait passes 150ms, width kept.
function busy(el, label = 'Loading…') {
  if (!el || el.dataset.busy != null) return; el.dataset.busy = el.innerHTML; el.style.minWidth = el.offsetWidth + 'px'; el.disabled = true; el.setAttribute('aria-busy', 'true');
  el._bt = setTimeout(() => { el.classList.add('busy'); el.innerHTML = `<span class="spin" aria-hidden="true"></span><span>${label}</span>`; }, 150);
}
function idle(el) {
  if (!el || el.dataset.busy == null) return; clearTimeout(el._bt); el.innerHTML = el.dataset.busy; delete el.dataset.busy;
  el.disabled = false; el.removeAttribute('aria-busy'); el.classList.remove('busy'); el.style.minWidth = '';
}

// ---------- dialogs: fade in, close slightly faster (Escape and buttons), focus restored by the caller's close handler ----------
function close(d, v) { if (!d.open || d.classList.contains('closing')) return; if (reduced()) return d.close(v); d.classList.add('closing'); setTimeout(() => d.close(v), 120); }
function dlg(d) {
  d.addEventListener('cancel', e => { e.preventDefault(); close(d); });
  d.querySelector('form[method=dialog]')?.addEventListener('submit', e => { e.preventDefault(); close(d, e.submitter?.value); });
  segs(d, true);
}

// ---------- theme switching: colors cross-fade for 150ms only while the switch happens ----------
let tt; function theming() { if (reduced()) return; html.classList.add('theming'); clearTimeout(tt); tt = setTimeout(() => html.classList.remove('theming'), 220); }

// ---------- called by app.js after every render ----------
let logoDone = false;
function after(route) {
  sync();
  const root = app(); if (!root || root.querySelector('[data-loading]')) return; // still loading: the real content is the fresh view
  const quiet = fresh; fresh = false;
  document.body.classList.toggle('home', route === 'home'); document.body.classList.toggle('reading', route === 'guides' || route === 'home');
  const durs = new Map();
  root.querySelectorAll('[data-num]').forEach(el => durs.set(el.dataset.num, num(el)));
  root.querySelectorAll('[data-bar],[data-ring]').forEach(el => fill(el, durs));
  root.querySelectorAll('[data-appear]').forEach(el => { const k = el.dataset.appear; if (seen.has(k)) return; seen.add(k); if (!quiet && !reduced()) el.classList.add('appear'); });
  root.querySelectorAll('[data-once]').forEach(el => { const k = 'once:' + el.dataset.once; if (seen.has(k)) return; seen.add(k); if (!reduced()) el.classList.add('once'); });
  root.querySelectorAll('[data-celebrate]').forEach(el => { const k = 'cel:' + el.dataset.celebrate; if (seen.has(k)) return; seen.add(k);
    if (quiet || reduced()) return; el.classList.add('celebrate'); if (el.dataset.burst != null) setTimeout(() => el.isConnected && burst(el), 180); });
  pops(root, quiet); segs(root, quiet); imgs(root); nav(quiet && !logoDone);
  if (quiet) {
    if (route === 'home') reveal(); else { io?.disconnect(); io = null; }
    const e = new URLSearchParams(location.hash.split('?')[1] || '').get('e'); if (e) document.getElementById(e)?.closest('li')?.classList.add('hit');
    if (!logoDone) { logoDone = true; if (route === 'home' && !reduced()) document.querySelector('#logo .mark')?.classList.add('assemble'); }
  }
}
const jump = id => { const el = document.getElementById(id); if (!el) return; el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };
window.Motion = { reduced, sync, after, nav, segs, dlg, close, theming, busy, idle, skel, fail, burst, jump, dur, progress, get shown() { return shown; } };
sync(); progress();
})();
