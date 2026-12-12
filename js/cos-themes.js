// PolyFive cosmetic themes: token application + a procedural canvas engine for animated themes.
// Engine: time-based rAF (~60fps cap, adaptive quality), seeded simplex noise, smooth fields, crossfades, eased intensity, paused when hidden/offscreen.
(function (root) {
'use strict';
const TAU = Math.PI * 2;
const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- colour helpers ----------
function hexToOklch(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  const l = Math.cbrt(.4122214708 * c[0] + .5363325363 * c[1] + .0514459929 * c[2]), m = Math.cbrt(.2119034982 * c[0] + .6806995451 * c[1] + .1073969566 * c[2]), s = Math.cbrt(.0883024619 * c[0] + .2817188376 * c[1] + .6299787005 * c[2]);
  const L = .2104542553 * l + .793617785 * m - .0040720468 * s, a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, b = .0259040371 * l + .7827717662 * m - .808675766 * s;
  return { L, C: Math.hypot(a, b), H: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360 };
}

// ---------- token application ----------
const TOKEN_KEYS = ['--bg', '--surface', '--text', '--muted', '--acc', '--on-acc', '--h', '--c'];
// WCAG contrast helpers: nudge a colour toward the text colour until it meets the ratio on the background.
const rgbOf = h => (h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h).slice(1).match(/../g).map(x => parseInt(x, 16));
const lum = h => { const [r, g, b] = rgbOf(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (x, y) => { const [a, b] = [lum(x), lum(y)].sort((p, q) => q - p); return (a + .05) / (b + .05); };
const mixHex = (x, y, t) => { const a = rgbOf(x), b = rgbOf(y); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function ensure(fg, bg, toward, min) { let c = fg; for (let t = .06; ratio(c, bg) < min && t <= 1; t += .06) c = mixHex(fg, toward, t); return c; }
function tokens(tk) {
  let [mode, bg, surface, text, muted, acc, onAcc] = tk;
  // Muted text sits on tinted pills and accent links on the page background: keep both clear of 4.5:1 with margin.
  muted = ensure(muted, mixHex(bg, acc, .22), text, 4.6); acc = ensure(acc, bg, text, 4.7);
  if (ratio(onAcc, acc) < 4.5) onAcc = ratio('#ffffff', acc) >= ratio('#111111', acc) ? '#ffffff' : '#111111';
  const a = hexToOklch(acc);
  return { mode, vars: { '--bg': bg, '--surface': surface, '--text': text, '--muted': muted, '--acc': acc, '--on-acc': onAcc, '--h': a.H.toFixed(0), '--c': Math.min(.14, a.C).toFixed(3) } };
}
let prevMode = null;
function applyTokens(item, html) {
  html = html || document.documentElement;
  TOKEN_KEYS.forEach(k => html.style.removeProperty(k));
  if (!item) {
    html.removeAttribute('data-cos-theme');
    if (prevMode) { html.setAttribute('data-theme', prevMode); prevMode = null; }
    return;
  }
  const t = tokens(item.tk);
  if (!html.hasAttribute('data-cos-theme')) prevMode = html.getAttribute('data-theme');
  html.setAttribute('data-cos-theme', item.id);
  html.setAttribute('data-theme', t.mode);
  Object.entries(t.vars).forEach(([k, v]) => html.style.setProperty(k, v));
}

// ---------- procedural toolkit ----------
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mix3 = (o, a, b, t) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; };
const GR = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
// Seeded simplex noise (2D and 3D), continuous everywhere: no per-frame randomness anywhere in the scenes.
function noise(seed) {
  const r = rng(seed), P = [...Array(256).keys()], p = new Uint8Array(512), m = new Uint8Array(512);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [P[i], P[j]] = [P[j], P[i]]; }
  for (let i = 0; i < 512; i++) { p[i] = P[i & 255]; m[i] = (p[i] % 12) * 3; }
  const F2 = .5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6, G3 = 1 / 6;
  function n2(x, y) {
    const s = (x + y) * F2, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * G2, x0 = x - i + t, y0 = y - j + t;
    const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1, x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2, ii = i & 255, jj = j & 255;
    let n = 0, a, g;
    a = .5 - x0 * x0 - y0 * y0; if (a > 0) { g = m[ii + p[jj]]; a *= a; n += a * a * (GR[g] * x0 + GR[g + 1] * y0); }
    a = .5 - x1 * x1 - y1 * y1; if (a > 0) { g = m[ii + i1 + p[jj + j1]]; a *= a; n += a * a * (GR[g] * x1 + GR[g + 1] * y1); }
    a = .5 - x2 * x2 - y2 * y2; if (a > 0) { g = m[ii + 1 + p[jj + 1]]; a *= a; n += a * a * (GR[g] * x2 + GR[g + 1] * y2); }
    return 70 * n;
  }
  function n3(x, y, z) {
    const s = (x + y + z) / 3, i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s), t = (i + j + k) * G3;
    const x0 = x - i + t, y0 = y - j + t, z0 = z - k + t;
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) { if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; } else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; } else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; } }
    else if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; } else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; } else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3, x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3, x3 = x0 - .5, y3 = y0 - .5, z3 = z0 - .5;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0, a, g;
    a = .6 - x0 * x0 - y0 * y0 - z0 * z0; if (a > 0) { g = m[ii + p[jj + p[kk]]]; a *= a; n += a * a * (GR[g] * x0 + GR[g + 1] * y0 + GR[g + 2] * z0); }
    a = .6 - x1 * x1 - y1 * y1 - z1 * z1; if (a > 0) { g = m[ii + i1 + p[jj + j1 + p[kk + k1]]]; a *= a; n += a * a * (GR[g] * x1 + GR[g + 1] * y1 + GR[g + 2] * z1); }
    a = .6 - x2 * x2 - y2 * y2 - z2 * z2; if (a > 0) { g = m[ii + i2 + p[jj + j2 + p[kk + k2]]]; a *= a; n += a * a * (GR[g] * x2 + GR[g + 1] * y2 + GR[g + 2] * z2); }
    a = .6 - x3 * x3 - y3 * y3 - z3 * z3; if (a > 0) { g = m[ii + 1 + p[jj + 1 + p[kk + 1]]]; a *= a; n += a * a * (GR[g] * x3 + GR[g + 1] * y3 + GR[g + 2] * z3); }
    return 32 * n;
  }
  return { n2, n3 };
}
const off = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
// Low-resolution procedural field, written per pixel and upscaled with smoothing (the content is smooth, so nothing blurs real geometry).
function field(E, key, fw, fh) {
  fw = Math.max(2, Math.round(fw)); fh = Math.max(2, Math.round(fh));
  let f = E.f[key];
  if (!f || f.fw !== fw || f.fh !== fh) { const cv = off(fw, fh), cx = cv.getContext('2d'), img = cx.createImageData(fw, fh); f = E.f[key] = { cv, cx, img, d: img.data, fw, fh }; }
  return f;
}
function blit(c, f, x, y, w, h, op) {
  f.cx.putImageData(f.img, 0, 0);
  c.save(); c.globalCompositeOperation = op || 'lighter'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(f.cv, x, y, w, h); c.restore();
}
const spriteCache = {};
function glow(rgb, hard) { // soft radial sprite, cached
  const key = rgb + (hard || 0); if (spriteCache[key]) return spriteCache[key];
  const s = off(64, 64), x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(hard || .25, `rgba(${rgb},.55)`); g.addColorStop(.6, `rgba(${rgb},.12)`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return (spriteCache[key] = s);
}
const texCache = new Map();
function cached(key, make) {
  if (texCache.has(key)) return texCache.get(key);
  const v = make(); texCache.set(key, v); if (texCache.size > 8) texCache.delete(texCache.keys().next().value); return v;
}
// visibility of a density-gated element: smooth, so intensity changes fade elements in and out
const gate = (u, kn) => sstep(u - .08, u, .3 + .7 * kn);
const vgrad = (c, h, stops) => { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
function blob(c, pts) { // smooth closed curve through points (Catmull-Rom as cubic Béziers)
  const n = pts.length; c.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) c.moveTo(p1[0], p1[1]);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  c.closePath();
}

// ---------- scenes ----------
// make(E) -> { update?(t, dt), draw(ctx, t) }. E: { w, h, dpr, r (seeded rng), N (noise), kn (0..1 eased intensity), qf (quality divisor), thumb, small, f }
const S = {};

// Aurora: three folding curtains with luminous lower rims, sheared folds, slow irregular waves; distant stars; a treeline ridge in front.
S.aurora = (E) => {
  const { w, h, r } = E, { n2 } = E.N;
  let bg = null;
  const stars = [...Array(Math.round(w * h / 2100))].map(() => ({ x: r() * w, y: Math.pow(r(), 1.3) * h * .82, s: .35 + Math.pow(r(), 4) * 1.25, ph: r() * 99, rt: .12 + r() * .45, u: r(), warm: r() < .18 }));
  const ridge = new Path2D(); ridge.moveTo(0, h);
  for (let x = 0; x <= w + 3; x += 3) { const u = x / Math.max(w, 400); ridge.lineTo(x, h * (.95 - .045 * (.5 + .5 * n2(u * 2.4, 3.1)) - .02 * n2(u * 9, 8.4) - .006 * n2(u * 40, 2))); }
  ridge.lineTo(w, h); ridge.closePath();
  const C = [
    { b: .38, a: .62, amp: .07, f: 1.0, sp: .011, H: .46, sh: 1.2, s: r() * 60, col: [[40, 225, 190], [60, 200, 245], [150, 110, 255], [225, 90, 210]] },
    { b: .56, a: 1, amp: .09, f: 1.5, sp: .018, H: .36, sh: 1.5, s: r() * 60, col: [[70, 255, 160], [40, 235, 205], [130, 105, 255], [215, 80, 200]] },
    { b: .70, a: .5, amp: .06, f: 2.3, sp: .027, H: .25, sh: 1.8, s: r() * 60, col: [[95, 255, 175], [55, 240, 195], [125, 125, 255], [205, 95, 225]] },
  ];
  const LUT = 384, cols = C.map(() => ({ ey: null, H: null, q: null, sh: null, env: null, lut: new Float32Array(LUT + 1), lo: 0, sc: 1 }));
  const col = [0, 0, 0];
  return { draw(c, t) {
    const kn = E.kn;
    c.fillStyle = bg || (bg = vgrad(c, h, [[0, '#01060d'], [.55, '#041526'], [.9, '#082636'], [1, '#0a2a33']])); c.fillRect(0, 0, w, h);
    for (const s of stars) {
      const v = gate(s.u, kn); if (v <= 0) continue;
      c.globalAlpha = v * (.25 + .75 * s.s / 1.6) * (.6 + .4 * n2(s.ph, t * s.rt)); c.fillStyle = s.warm ? '#ffe8cc' : '#e2ecff';
      c.beginPath(); c.arc(s.x, s.y, s.s, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
    const div = (E.thumb ? 2.2 : 6) * E.qf, f = field(E, 'a', w / div, h * .9 / div), { d, fw, fh } = f, asp = fw / fh;
    for (let i = 0; i < C.length; i++) {
      const cv = C[i], k = cols[i]; if (!k.ey || k.ey.length !== fw) { k.ey = new Float32Array(fw); k.H = new Float32Array(fw); k.q = new Float32Array(fw); k.sh = new Float32Array(fw); k.env = new Float32Array(fw); }
      let qmin = 1e9, qmax = -1e9;
      for (let x = 0; x < fw; x++) {
        const u = x / fw * asp * .55 + t * .0035 * (i + 1);
        k.ey[x] = (cv.b + cv.amp * (.7 * n2(u * cv.f * .8 + cv.s, t * cv.sp) + .3 * n2(u * cv.f * 2.1, t * cv.sp * 2.2 + cv.s))) * fh;
        k.H[x] = cv.H * (.65 + .7 * (.5 + .5 * n2(u * 1.3 + cv.s, t * cv.sp * .8 + 5))) * fh;
        k.env[x] = sstep(-.6, .45, n2(u * .55 + cv.s * 2, t * cv.sp * .5 + 9));
        const q = k.q[x] = u * cv.f * 1.5 + .9 * n2(u * cv.f * 1.2 + 3, t * cv.sp * 1.4 + cv.s);
        k.sh[x] = cv.sh * n2(u * .9 + 7, t * cv.sp + 2);
        if (q - 2 < qmin) qmin = q - 2; if (q + 2 > qmax) qmax = q + 2;
      }
      k.lo = qmin; k.sc = LUT / (qmax - qmin);
      for (let j = 0; j <= LUT; j++) { // folds along the curtain: a 1D profile that pixels read through a height-dependent shear
        const q = qmin + j / k.sc, fo = .5 + .5 * n2(q, t * cv.sp * 1.1 + cv.s + 3), cr = 1 - Math.abs(n2(q * 1.6 + 1, t * cv.sp * 2.4 + cv.s));
        k.lut[j] = .18 + .82 * fo * fo + .2 * Math.pow(cr, 6);
      }
    }
    const A = 430 * (.5 + .5 * kn) * (E.thumb ? 1.7 : 1);
    for (let y = 0, o = 0; y < fh; y++) for (let x = 0; x < fw; x++, o += 4) {
      let R = 0, G = 0, B = 0;
      for (let i = 0; i < C.length; i++) {
        const k = cols[i], dd = (k.ey[x] - y) / k.H[x]; if (dd < -.18 || dd > 1.75) continue;
        let v = dd < 0 ? Math.exp(dd * 22) * .9 : Math.exp(-dd * 1.45) * (.45 + .55 * Math.exp(-dd * 10)) * sstep(1.75, .8, dd) * (1 + .6 * sstep(.6, 1.3, dd));
        let jx = (k.q[x] + clamp(dd, 0, 1.75) * k.sh[x] - k.lo) * k.sc; jx = jx < 0 ? 0 : jx > LUT - 1 ? LUT - 1 : jx;
        const j0 = jx | 0; v *= (k.lut[j0] + (k.lut[j0 + 1] - k.lut[j0]) * (jx - j0)) * k.env[x] * C[i].a;
        const s = clamp(dd, 0, 2), p = C[i].col;
        if (s < .45) mix3(col, p[0], p[1], s / .45); else if (s < 1.15) mix3(col, p[1], p[2], (s - .45) / .7); else mix3(col, p[2], p[3], (s - 1.15) / .85);
        R += col[0] * v; G += col[1] * v; B += col[2] * v;
      }
      d[o] = R / 255 * A; d[o + 1] = G / 255 * A; d[o + 2] = B / 255 * A; d[o + 3] = 255;
    }
    blit(c, f, 0, 0, w, h * .9);
    c.fillStyle = '#020a10'; c.fill(ridge);
  } };
};

// Ocean Depths: deforming caustic network near the surface, soft refracted shafts, marine snow at three depths, bubbles that accelerate and drift.
S.ocean = (E) => {
  const { w, h, r } = E, { n2, n3 } = E.N, area = w * h;
  let bg = null, sun = null;
  const layers = [{ n: area / 7000, s: [.45, 1], a: .32, v: 6 }, { n: area / 20000, s: [.9, 1.7], a: .42, v: 11 }, { n: area / 110000, s: [3, 6], a: .14, v: 20 }];
  const snow = []; layers.forEach((L, li) => { for (let i = 0; i < Math.max(2, L.n); i++) snow.push({ x: r() * w, y: r() * h, s: L.s[0] + r() * (L.s[1] - L.s[0]), a: L.a * (.6 + r() * .4), v: L.v * (.7 + r() * .6), id: r() * 99, u: r(), li }); });
  const bubbles = []; let next = .5, burst = 0, bx = 0;
  const LUT = 512, rays = new Float32Array(LUT + 1), pg = glow('225,245,255');
  return {
    update(t, dt) {
      for (const p of snow) { p.y += p.v * dt; p.x += (n2(p.id, t * .05) * 7 + 2) * dt; if (p.y > h + 12) { p.y -= h + 24; } if (p.x > w + 12) p.x -= w + 24; }
      next -= dt;
      if (next <= 0) {
        if (burst <= 0) { burst = r() < .35 ? 3 + (r() * 5 | 0) : 1; bx = r() * w; }
        const z = .4 + r() * .9; bubbles.push({ x: bx + (r() - .5) * 8, y: h + 10, r: (1.2 + r() * 3.6) * z, vy: 8, z, ph: r() * TAU, wf: 2 + r() * 2.5, id: r() * 99 });
        burst--; next = burst > 0 ? .12 + r() * .2 : (.8 + r() * 2.2) * (E.small ? 1.8 : 1) * (1.4 - .6 * E.kn);
      }
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i], term = 24 + b.r * 15;
        b.vy += (term - b.vy) * (1 - Math.exp(-dt * .9)); b.y -= b.vy * dt;
        b.x += (Math.sin(t * b.wf + b.ph) * b.r * 2.2 + n2(b.id, t * .2) * 6) * dt; b.r *= 1 + dt * .012;
        if (b.y < -20) bubbles.splice(i, 1);
      }
    },
    draw(c, t) {
      const kn = E.kn;
      c.fillStyle = bg || (bg = vgrad(c, h, [[0, '#0d5874'], [.28, '#073a56'], [.65, '#04213a'], [1, '#020f1d']])); c.fillRect(0, 0, w, h);
      if (!sun) { sun = c.createRadialGradient(w * .62, -h * .1, 0, w * .62, -h * .1, h * .9); sun.addColorStop(0, 'rgba(170,235,255,.35)'); sun.addColorStop(1, 'rgba(170,235,255,0)'); }
      c.fillStyle = sun; c.fillRect(0, 0, w, h);
      const div = (E.thumb ? 2.2 : 5) * E.qf, f = field(E, 'o', w / div, h / div), { d, fw, fh } = f;
      const sl = .38, smin = -sl * 1.1, smax = fw / fh + .1, sc = LUT / (smax - smin);
      for (let j = 0; j <= LUT; j++) { const s = smin + j / sc, a = .5 + .5 * n2(s * 3.1 + t * .03, t * .045), b = .5 + .5 * n2(s * 8.5 - t * .02, t * .09 + 7); rays[j] = a * a * a * (.35 + .65 * b); }
      const ca = .6 + .4 * kn;
      for (let y = 0, o = 0; y < fh; y++) {
        const Y = y / fh, depth = Math.exp(-Y * 2.4), rf = sstep(1.05, 0, Y) * .9, cz = Y < .46 ? sstep(.46, .02, Y) : 0;
        for (let x = 0; x < fw; x++, o += 4) {
          const X = x / fh; let jx = (X - Y * sl - smin) * sc; jx = jx < 0 ? 0 : jx > LUT - 1 ? LUT - 1 : jx;
          const j0 = jx | 0, ray = (rays[j0] + (rays[j0 + 1] - rays[j0]) * (jx - j0)) * rf;
          let cs = 0;
          if (cz > 0) {
            const px = X * 6, py = Y * 10.5, wx = n2(px * .55 + t * .09, py * .55), wy = n2(px * .55 + 7.3, py * .55 - t * .08);
            const c1 = 1 - Math.abs(n3(px + .85 * wx, py + .85 * wy, t * .28)), c2 = 1 - Math.abs(n3(px * 1.8 + 3.1 - .7 * wy, py * 1.8 + .7 * wx, t * .34 + 4));
            const p1 = c1 * c1 * c1, p2 = c2 * c2 * c2; cs = (p1 * p1 * 1.1 + p2 * p2 * p2 * .7) * cz;
          }
          const L = ray * 120 * depth + cs * 85 * (.35 + .65 * depth);
          d[o] = L * .62 * ca; d[o + 1] = L * .93 * ca; d[o + 2] = L * ca; d[o + 3] = 255;
        }
      }
      blit(c, f, 0, 0, w, h);
      c.globalCompositeOperation = 'lighter';
      for (const p of snow) {
        const v = gate(p.u, kn); if (v <= 0) continue; const s = p.s * (p.li === 2 ? 3.2 : 2.4);
        c.globalAlpha = p.a * v * (.75 + .25 * n2(p.id, t * .3)) * (.55 + .45 * (1 - p.y / h)); c.drawImage(pg, p.x - s, p.y - s, s * 2, s * 2);
      }
      c.globalCompositeOperation = 'source-over'; c.lineWidth = .8;
      for (const b of bubbles) {
        c.globalAlpha = .35 + .4 * b.z * .8; c.strokeStyle = 'rgba(200,240,255,.75)'; c.fillStyle = 'rgba(150,220,255,.07)';
        c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(b.x - b.r * .38, b.y - b.r * .38, b.r * .26, 0, TAU); c.fill();
      }
      c.globalAlpha = 1;
    },
  };
};

// Sakura: curved notched petals that tumble (spin + flip with glide), gusts from slow noise, three focal depths, soft sun and pink light.
const PETAL = (c, s) => { // a sakura petal, base at bottom, notched tip at top; unit ~ s
  c.beginPath(); c.moveTo(0, s * .5);
  c.bezierCurveTo(-s * .3, s * .38, -s * .34, -s * .04, -s * .17, -s * .24);
  c.quadraticCurveTo(-s * .09, -s * .33, 0, -s * .2);
  c.quadraticCurveTo(s * .09, -s * .33, s * .17, -s * .24);
  c.bezierCurveTo(s * .34, -s * .04, s * .3, s * .38, 0, s * .5); c.closePath();
};
function petalSprite(tip, base, blurDiv) {
  return cached('petal' + tip + base + blurDiv, () => {
    const S2 = 96, cv = off(S2, S2), x = cv.getContext('2d'); x.translate(S2 / 2, S2 / 2);
    const g = x.createLinearGradient(0, -S2 * .3, 0, S2 * .5); g.addColorStop(0, `rgb(${tip})`); g.addColorStop(.55, `rgb(${tip})`); g.addColorStop(1, `rgb(${base})`);
    PETAL(x, S2 * .9); x.fillStyle = g; x.fill();
    x.strokeStyle = 'rgba(205,95,135,.28)'; x.lineWidth = 1; x.stroke();
    x.beginPath(); x.moveTo(0, S2 * .4); x.quadraticCurveTo(S2 * .02, S2 * .05, 0, -S2 * .12); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 1.2; x.stroke();
    if (!blurDiv) return cv;
    const sm = off(S2 / blurDiv, S2 / blurDiv), sx = sm.getContext('2d'); sx.imageSmoothingQuality = 'high'; sx.drawImage(cv, 0, 0, sm.width, sm.height);
    const out = off(S2, S2), ox = out.getContext('2d'); ox.imageSmoothingQuality = 'high'; ox.drawImage(sm, 0, 0, S2, S2); return out;
  });
}
S.sakura = (E) => {
  const { w, h, r, dpr } = E, { n2 } = E.N, ar = E.thumb ? .5 : Math.max(.22, w * h / 1024000);
  let bg = null;
  const COL = [['252,206,221', '232,118,158'], ['255,222,232', '238,140,176'], ['255,236,242', '230,150,182'], ['248,190,210', '214,98,142']];
  const L = [{ n: 30, sz: [15, 21], a: .55, blur: 4, v: 15, z: .45 }, { n: 22, sz: [26, 36], a: .95, blur: 0, v: 26, z: 1 }, { n: 4, sz: [70, 100], a: .45, blur: 7, v: 48, z: 1.9 }];
  const P = [];
  L.forEach((l, li) => { for (let i = 0; i < Math.max(li === 2 ? 1 : 3, Math.round(l.n * ar)); i++) { const cc = COL[(r() * COL.length) | 0]; P.push({ x: r() * w, y: r() * h, sz: l.sz[0] + r() * (l.sz[1] - l.sz[0]), li, sp: petalSprite(cc[0], cc[1], l.blur), th: r() * TAU, om: (.3 + r() * .9) * (r() < .5 ? -1 : 1), ph: r() * TAU, of: 1.4 + r() * 2.6, sw: 6 + r() * 14, swf: .4 + r() * .7, swp: r() * TAU, v: l.v * (.75 + r() * .5), u: r(), id: r() * 99 }); } });
  return {
    update(t, dt) {
      const gust = sstep(.42, .85, n2(t * .045, 11)), wind = 10 + 18 * n2(t * .06, 3) + 95 * gust;
      for (const p of P) {
        const z = L[p.li].z, fl = Math.cos(p.ph);
        p.th += p.om * (1 + gust * 1.4) * dt; p.ph += p.of * (1 + gust) * dt;
        p.x += (wind * z * (.55 + .45 * n2(p.id, t * .1)) + Math.sin(t * p.swf + p.swp) * p.sw + fl * Math.sin(p.ph) * 18 * z) * dt;
        p.y += p.v * (1 - .35 * gust) * (.75 + .25 * Math.abs(fl)) * dt;
        if (p.y > h + 50) { p.y -= h + 100; p.x = r() * (w + 240) - 240; }
        if (p.x > w + 60) p.x -= w + 120; else if (p.x < -60) p.x += w + 120;
      }
    },
    draw(c, t) {
      const kn = E.kn;
      c.fillStyle = bg || (bg = vgrad(c, h, [[0, '#fde9ef'], [.55, '#fcf1f3'], [1, '#fbf3ee']])); c.fillRect(0, 0, w, h);
      const sx = w * (.8 + .03 * n2(t * .01, 1)), sy = h * .1, sun = c.createRadialGradient(sx, sy, 0, sx, sy, Math.max(w, h) * .6);
      sun.addColorStop(0, 'rgba(255,248,226,.95)'); sun.addColorStop(.25, 'rgba(255,236,214,.45)'); sun.addColorStop(1, 'rgba(255,236,214,0)'); c.fillStyle = sun; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) { // drifting pink light leaks
        const lx = w * (.15 + .7 * (.5 + .5 * n2(i * 7.1, t * .012))), ly = h * (.25 + .6 * (.5 + .5 * n2(i * 3.3 + 20, t * .01))), R = Math.max(w, h) * (.25 + .08 * i);
        const g = c.createRadialGradient(lx, ly, 0, lx, ly, R); g.addColorStop(0, `rgba(246,${150 + i * 18},${185 + i * 8},${.16 * (.6 + .4 * kn)})`); g.addColorStop(1, 'rgba(246,170,195,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      }
      for (const p of P) {
        const v = gate(p.u, kn); if (v <= 0) continue;
        const fl = Math.cos(p.ph), fx = (Math.abs(fl) < .14 ? .14 * (fl < 0 ? -1 : 1) : fl), fy = .78 + .22 * Math.cos(p.ph * .63 + p.id);
        const ct = Math.cos(p.th), st = Math.sin(p.th), s = p.sz * (E.small ? .8 : 1);
        c.globalAlpha = L[p.li].a * v * (.7 + .3 * Math.abs(fl));
        c.setTransform(dpr * ct * fx, dpr * st * fx, -dpr * st * fy, dpr * ct * fy, dpr * p.x, dpr * p.y);
        c.drawImage(p.sp, -s / 2, -s / 2, s, s);
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1;
    },
  };
};

// Celestial: a domain-warped nebula rendered once and cached, drifting on bounded noise paths; independently twinkling stars; rare shooting stars.
function nebulaTex(N, w, h) {
  return cached('neb' + w + 'x' + h, () => {
    const div = 5, pad = 1.16, fw = Math.ceil(w * pad / div), fh = Math.ceil(h * pad / div), cv = off(fw, fh), cx = cv.getContext('2d'), img = cx.createImageData(fw, fh), d = img.data, { n2 } = N;
    const fbm = (x, y) => n2(x, y) * .55 + n2(x * 2.03 + 3.1, y * 2.03 - 1.7) * .28 + n2(x * 4.1 - 5.3, y * 4.1 + 2.9) * .1;
    const lo = (x, y) => n2(x, y) * .7 + n2(x * 2.1 + 3.1, y * 2.1 - 1.7) * .3, sc = 1.7 / Math.min(fw, fh), c1 = [16, 20, 62], c2 = [96, 58, 168], c3 = [196, 72, 150], c4 = [40, 150, 176], o = [0, 0, 0];
    for (let y = 0, i = 0; y < fh; y++) for (let x = 0; x < fw; x++, i += 4) {
      const px = x * sc, py = y * sc, qx = lo(px, py), qy = lo(px + 5.2, py + 1.3), f = fbm(px + .45 * qx, py + .45 * qy), rx = qx, bd = py * .62 - px * .3 - .55 + .35 * qy;
      const den = sstep(-.2, .75, f) * (.3 + .7 * Math.exp(-bd * bd * 1.6)), lane = 1 - .35 * sstep(.35, .7, lo(px * 2.4 + 9, py * 2.4));
      mix3(o, c1, c2, sstep(-.3, .6, f));
      const m = sstep(.1, .8, rx) * den * .8, tq = sstep(.2, .85, qy) * den * .5;
      d[i] = (o[0] + c3[0] * m + c4[0] * tq) * lane; d[i + 1] = (o[1] + c3[1] * m + c4[1] * tq) * lane; d[i + 2] = (o[2] + c3[2] * m + c4[2] * tq) * lane;
      d[i + 3] = 255 * den * (.45 + .55 * sstep(-.1, .9, f)) * lane;
    }
    cx.putImageData(img, 0, 0); return { cv, pad };
  });
}
S.celestial = (E) => {
  const { w, h, r } = E, { n2 } = E.N, neb = nebulaTex(E.N, Math.round(w), Math.round(h));
  let bg = null;
  const stars = [...Array(Math.round(w * h / 1500))].map(() => { const b = Math.pow(r(), 5); return { x: r() * w * 1.06 - w * .03, y: r() * h * 1.06 - h * .03, s: .3 + b * 1.3, b, z: .3 + r() * .7, ph: r() * 99, rt: .2 + r() * .9, u: r(), tint: r() < .2 ? '#ffe3c4' : r() < .35 ? '#cfe0ff' : '#f2f4ff' }; });
  const sg = glow('225,232,255');
  let shoot = null, nextAt = 0;
  return { draw(c, t) {
    const kn = E.kn;
    c.fillStyle = bg || (bg = vgrad(c, h, [[0, '#04061a'], [1, '#0a0d26']])); c.fillRect(0, 0, w, h);
    const W = w * neb.pad, H = h * neb.pad, mx = (W - w) / 2, my = (H - h) / 2;
    c.imageSmoothingQuality = 'high';
    c.globalAlpha = .75 + .2 * kn; c.drawImage(neb.cv, -mx + mx * .8 * n2(t * .004, 1), -my + my * .8 * n2(t * .004, 9), W, H);
    c.globalCompositeOperation = 'screen'; c.globalAlpha = .22 + .12 * kn;
    c.save(); c.translate(w / 2 + mx * .9 * n2(t * .003, 4), h / 2 + my * .9 * n2(t * .003, 6)); c.scale(-1.25, 1.25); c.drawImage(neb.cv, -W / 2, -H / 2, W, H); c.restore();
    c.globalCompositeOperation = 'source-over';
    const ox = n2(t * .002, 21) * 14, oy = n2(t * .002, 33) * 10;
    for (const s of stars) {
      const v = gate(s.u, kn); if (v <= 0) continue;
      const tw = .55 + .45 * n2(s.ph, t * s.rt), x = s.x + ox * s.z, y = s.y + oy * s.z;
      c.globalAlpha = v * (.3 + .7 * s.s / 1.6) * tw; c.fillStyle = s.tint; c.beginPath(); c.arc(x, y, s.s, 0, TAU); c.fill();
      if (s.b > .35) { const g = 6 + s.b * 10; c.globalAlpha = v * tw * .35 * s.b; c.drawImage(sg, x - g, y - g, g * 2, g * 2); }
    }
    // shooting stars: scheduled from the seeded sequence; head eases, trail fades
    if (!E.thumb) {
      if (!nextAt) nextAt = t + 3 + r() * 6;
      if (!shoot && t >= nextAt && t - nextAt < 2) { const a = .35 + r() * .35, len = Math.min(w, h) * (.25 + r() * .2); shoot = { x: r() * w * .9, y: r() * h * .45, a, len, t0: t, dur: .9 + r() * .6 }; }
      else if (!shoot && t - nextAt >= 2) nextAt = t + 5 + r() * 12;
      if (shoot) {
        const p = (t - shoot.t0) / shoot.dur;
        if (p > 1.5) { shoot = null; nextAt = t + 7 + r() * 16; }
        else {
          const e = 1 - Math.pow(1 - Math.min(1, p), 3), hx = shoot.x + Math.cos(shoot.a) * shoot.len * e, hy = shoot.y + Math.sin(shoot.a) * shoot.len * e;
          const tl = shoot.len * Math.min(.55, p * .9) * (p > 1 ? Math.max(0, 1.5 - p) * 2 : 1), tx = hx - Math.cos(shoot.a) * tl, ty = hy - Math.sin(shoot.a) * tl;
          const fade = p < 1 ? Math.sin(Math.PI * Math.min(1, p * 1.4) / 2) : Math.max(0, 1.5 - p) * 2;
          const g = c.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, 'rgba(230,236,255,0)'); g.addColorStop(1, `rgba(240,244,255,${.85 * fade})`);
          c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 1.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx, ty); c.lineTo(hx, hy); c.stroke();
          if (p < 1) { c.globalAlpha = .7 * fade; c.drawImage(sg, hx - 7, hy - 7, 14, 14); }
        }
      }
    }
    c.globalAlpha = 1;
  } };
};

// Rainy Window: irregular drops that condense, merge and slide with stick-slip motion, refracting a bokeh city; trails clear the mist and refog.
S.rain = (E) => {
  const { w, h, r, dpr } = E, { n2 } = E.N, area = w * h, sm = E.small;
  const city = off(w, h), cx = city.getContext('2d');
  { const g = vgrad(cx, h, [[0, '#0b1119'], [.55, '#131c28'], [1, '#202733']]); cx.fillStyle = g; cx.fillRect(0, 0, w, h);
    const hz = cx.createRadialGradient(w * .5, h * 1.05, 0, w * .5, h * 1.05, h * .9); hz.addColorStop(0, 'rgba(255,170,90,.2)'); hz.addColorStop(1, 'rgba(255,170,90,0)'); cx.fillStyle = hz; cx.fillRect(0, 0, w, h);
    const pal = ['255,184,96', '255,214,150', '236,242,255', '255,86,70', '110,196,226', '255,150,80'];
    for (let i = 0; i < area / 8000; i++) {
      const y = h * (.25 + Math.pow(r(), .7) * .8), rad = (9 + r() * 34) * (.5 + y / h) * (sm ? .6 : 1), x = r() * w, a = .05 + r() * .2, col = pal[(r() * pal.length) | 0];
      const g = cx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a * .6})`); g.addColorStop(.62, `rgba(${col},${a * .85})`); g.addColorStop(.86, `rgba(${col},${a * .55})`); g.addColorStop(1, `rgba(${col},0)`);
      cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, rad, 0, TAU); cx.fill();
    } }
  const mist0 = off(w * dpr, h * dpr), m0 = mist0.getContext('2d'), mist = off(w * dpr, h * dpr), mc = mist.getContext('2d');
  m0.scale(dpr, dpr); m0.fillStyle = 'rgba(190,205,222,.06)'; m0.fillRect(0, 0, w, h);
  for (let i = 0; i < area / 520; i++) { const x = r() * w, y = r() * h, s = .35 + Math.pow(r(), 3) * 1.2; m0.fillStyle = 'rgba(10,14,20,.35)'; m0.beginPath(); m0.arc(x, y + s * .25, s, 0, TAU); m0.fill(); m0.fillStyle = 'rgba(220,232,245,.32)'; m0.beginPath(); m0.arc(x - s * .2, y - s * .25, s * .55, 0, TAU); m0.fill(); }
  mc.drawImage(mist0, 0, 0); mc.scale(dpr, dpr);
  const cars = [...Array(sm ? 2 : 5)].map((_, i) => ({ y: h * (.72 + r() * .22), x: r() * w, v: (14 + r() * 22) * (r() < .5 ? -1 : 1), rad: 10 + r() * 12, col: i % 2 ? '255,90,70' : '255,226,170' }));
  const D = [], cap = area / 4200;
  const mk = (x, y, rad) => ({ x, y, r: rad, o: [...Array(7)].map(() => (r() - .5) * .22), th: 7.5 + r() * 3, mv: false, id: r() * 99, dist: 0, leave: 10 + r() * 16, vy: 0 });
  for (let i = 0; i < cap * .7; i++) D.push(mk(r() * w, r() * h, 1 + Math.pow(r(), 1.8) * 7.5));
  let spawn = 0, refog = 0; const cityB = off(w, h), cb = cityB.getContext('2d'); cb.drawImage(city, 0, 0); cb.globalCompositeOperation = 'lighter'; cb.globalAlpha = .7; cb.drawImage(city, 0, 0); const brush = glow('0,0,0', .5);
  const pts = [...Array(7)].map(() => [0, 0]);
  return {
    update(t, dt) {
      spawn += dt * area / 26000 * (.5 + .7 * E.kn);
      while (spawn > 1 && D.length < cap) { spawn--; D.push(mk(r() * w, r() * h, .8 + Math.pow(r(), 3) * 3)); }
      if (spawn > 1) spawn = 1;
      for (let i = D.length - 1; i >= 0; i--) {
        const d = D[i];
        if (!d.mv) { d.r += dt * (d.r < 1.6 ? -.04 : .035); if (d.r < .5) { D.splice(i, 1); continue; } if (d.r > d.th) d.mv = true; continue; }
        const vt = (d.r - 4) * 15, slip = .3 + .7 * sstep(-.25, .45, n2(d.id, t * 1.1));
        d.vy += (vt * slip - d.vy) * (1 - Math.exp(-dt * 6)); const dy = d.vy * dt;
        d.y += dy; d.x += n2(d.id + 5, d.y * .02) * dy * .3; d.dist += dy; d.r -= dy * .012;
        mc.globalCompositeOperation = 'destination-out'; mc.globalAlpha = .07; mc.drawImage(brush, d.x - d.r * 1.3, d.y - d.r * 1.3, d.r * 2.6, d.r * 2.6); mc.globalAlpha = 1; mc.globalCompositeOperation = 'source-over';
        if (d.dist > d.leave && d.r > 2.2) { d.dist = 0; d.leave = 9 + r() * 18; const rr = .7 + r() * .9; d.r = Math.sqrt(Math.max(1, d.r * d.r - rr * rr * .6)); D.push(mk(d.x + (r() - .5) * 2, d.y - d.r * 1.1, rr)); }
        if (d.r < 4.2) d.mv = false;
        if (d.y > h + 20) D.splice(i, 1);
      }
      for (let i = 0; i < D.length; i++) { const a = D[i]; if (!a.mv) continue; for (let j = 0; j < D.length; j++) { if (i === j) continue; const b = D[j], dx = a.x - b.x, dy = a.y - b.y, rr = (a.r + b.r) * .78; if (dx * dx + dy * dy < rr * rr) { a.r = Math.sqrt(a.r * a.r + b.r * b.r); D.splice(j, 1); if (j < i) i--; break; } } }
      refog += dt; if (refog > .25) { refog = 0; mc.save(); mc.setTransform(1, 0, 0, 1, 0, 0); mc.globalAlpha = .035; mc.drawImage(mist0, 0, 0); mc.restore(); }
      for (const cr of cars) { cr.x += cr.v * dt; if (cr.x > w + 40) cr.x = -40; else if (cr.x < -40) cr.x = w + 40; }
    },
    draw(c, t) {
      const kn = E.kn;
      c.drawImage(city, 0, 0, w, h);
      c.globalCompositeOperation = 'lighter';
      for (const cr of cars) { const e = sstep(-40, 30, cr.x) * sstep(w + 40, w - 30, cr.x); c.globalAlpha = .45 * e * (.85 + .15 * n2(cr.x * .01, t)); const g = glow(cr.col, .55); c.drawImage(g, cr.x - cr.rad, cr.y - cr.rad, cr.rad * 2, cr.rad * 2); }
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = .55 + .45 * kn;
      c.drawImage(mist, 0, 0, w, h); c.globalAlpha = 1;
      for (const d of D) {
        const R = d.r, st = d.mv ? .22 : 0;
        if (R < 1.5) { c.fillStyle = 'rgba(8,12,18,.4)'; c.beginPath(); c.arc(d.x, d.y + R * .2, R, 0, TAU); c.fill(); c.fillStyle = 'rgba(225,236,248,.45)'; c.beginPath(); c.arc(d.x - R * .2, d.y - R * .25, R * .5, 0, TAU); c.fill(); continue; }
        for (let k = 0; k < 7; k++) { const a = k / 7 * TAU - Math.PI / 2, s = Math.sin(a), rad = R * (1 + d.o[k]); pts[k][0] = d.x + Math.cos(a) * rad * (s < 0 ? 1 - st * .35 : 1); pts[k][1] = d.y + s * rad * (s < 0 ? 1 + st * 1.4 : 1 + st * .1); }
        c.save(); blob(c, pts); c.clip();
        const sr = R * 7; c.translate(d.x, d.y); c.scale(1, -1); c.drawImage(cityB, d.x - sr, d.y + sr * .6 - sr, sr * 2, sr * 2, -R * 1.15, -R * 1.15, R * 2.3, R * 2.3); c.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = c.createRadialGradient(d.x - R * .15, d.y - R * .25, R * .2, d.x, d.y, R * 1.25); g.addColorStop(0, 'rgba(235,242,255,.16)'); g.addColorStop(.75, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(4,8,14,.3)');
        c.fillStyle = g; c.fill();
        const cg = c.createRadialGradient(d.x, d.y + R * .55, 0, d.x, d.y + R * .55, R * .7); cg.addColorStop(0, 'rgba(255,236,210,.28)'); cg.addColorStop(1, 'rgba(255,236,210,0)'); c.fillStyle = cg; c.fill(); c.restore();
        c.strokeStyle = 'rgba(6,10,16,.28)'; c.lineWidth = .6; blob(c, pts); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(d.x - R * .32, d.y - R * .42, R * .26, R * .15, -.5, 0, TAU); c.fill();
      }
    },
  };
};

// Bioluminescence: translucent jellyfish whose Bézier bells contract and relax, with verlet tentacles that trail behind; drifting plankton that flash.
S.biolum = (E) => {
  const { w, h, r } = E, { n2 } = E.N, area = w * h, sm = E.small || E.thumb;
  let bg = null;
  const HUE = [[90, 245, 220], [150, 170, 255], [230, 140, 255], [110, 255, 200]];
  const J = [...Array(sm ? 2 : Math.max(3, Math.min(6, Math.round(area / 260000))))].map((_, i) => {
    const z = .45 + r() * .6, S2 = (sm ? 50 : 140) * z * (E.thumb ? .9 : 1), x = (i % 2 ? .78 + r() * .2 : .02 + r() * .2) * w, y = h * (.15 + r() * .7);
    const nt = 10, T = [...Array(nt)].map((_, k) => { const ax = (k / (nt - 1) - .5) * .86, len = 16 + (r() * 8 | 0); return { ax, seg: S2 * (.07 + r() * .04), pts: [...Array(len)].map((_, j) => ({ x, y: y + j * 3, px: x, py: y + j * 3 })) }; });
    const arms = [...Array(4)].map((_, k) => ({ ax: (k / 3 - .5) * .3, seg: S2 * .085, w: 2.2, pts: [...Array(8)].map((_, j) => ({ x, y: y + j * 3, px: x, py: y + j * 3 })) }));
    return { x, y, vx: 0, vy: 0, z, S: S2, ang: (r() - .5) * .6, ph: r(), rate: .32 + r() * .22, c: 0, col: HUE[(r() * HUE.length) | 0], id: r() * 99, T, arms };
  });
  const PL = [...Array(Math.round(area / (sm ? 2400 : 3400)))].map(() => ({ x: r() * w, y: r() * h, s: .5 + r() * 1.1, id: r() * 99, nf: r() * 30, fl: -99, col: r() < .7 ? '120,255,215' : '120,180,255', u: r() }));
  const pgA = glow('120,255,215', .4), pgB = glow('120,180,255', .4);
  let acc = 0;
  const pulse = (p) => p < .28 ? 1 - Math.pow(1 - p / .28, 3) : 1 - sstep(0, 1, (p - .28) / .72);
  const sim = (j, t, dt) => {
    const prev = j.c; j.ph = (j.ph + dt * j.rate) % 1; j.c = pulse(j.ph);
    const thrust = Math.max(0, j.c - prev) * j.S * 2.4, dx = Math.sin(j.ang), dy = -Math.cos(j.ang);
    j.vx += dx * thrust; j.vy += dy * thrust + 2.2 * dt;
    j.vx *= Math.exp(-dt * 1.1); j.vy *= Math.exp(-dt * 1.1);
    let steer = n2(j.id, t * .05) * .5; const cxn = (j.x / w - .5) * 2, cyn = (j.y / h - .5) * 2;
    if (j.y < h * .12) steer += (j.ang > 0 ? 1 : -1) * .9; if (j.y > h * .85) steer -= j.ang * .9; steer -= cxn * .15 * (Math.abs(cxn) > .9 ? 3 : 0) * Math.sign(-dy || 1);
    j.ang += (clamp(steer, -1.1, 1.1) * .9 - j.ang) * dt * .35;
    j.x += j.vx * dt; j.y += j.vy * dt;
    if (j.x < -j.S) j.x += w + j.S * 2; else if (j.x > w + j.S) j.x -= w + j.S * 2;
    if (j.y > h + j.S * 2) j.y = -j.S; else if (j.y < -j.S * 2) j.y = h + j.S;
    const ca = Math.cos(j.ang), sa = Math.sin(j.ang), W = j.S * (1 - .16 * j.c);
    const chains = (list, drag) => { for (const tn of list) {
      const p0 = tn.pts[0]; p0.x = j.x + ca * tn.ax * W; p0.y = j.y + sa * tn.ax * W; p0.px = p0.x; p0.py = p0.y;
      for (let k = 1; k < tn.pts.length; k++) { const p = tn.pts[k], vx = (p.x - p.px) * .9, vy = (p.y - p.py) * .9; p.px = p.x; p.py = p.y;
        p.x += vx - dx * drag * dt * dt * 60 + n2(k * .35 - t * .9, j.id + tn.ax * 9) * .12; p.y += vy - dy * drag * dt * dt * 60 + .02; }
      for (let it = 0; it < 2; it++) for (let k = 1; k < tn.pts.length; k++) { const a = tn.pts[k - 1], b = tn.pts[k], ex = b.x - a.x, ey = b.y - a.y, dd = Math.hypot(ex, ey) || 1, df = (dd - tn.seg) / dd; b.x -= ex * df; b.y -= ey * df; }
    } };
    chains(j.T, 3); chains(j.arms, 2);
  };
  const bell = (c, W, H, c0) => {
    c.beginPath(); c.moveTo(-W / 2, 0);
    c.bezierCurveTo(-W / 2, -H * .78, -W * .27, -H, 0, -H); c.bezierCurveTo(W * .27, -H, W / 2, -H * .78, W / 2, 0);
    c.bezierCurveTo(W * .38, H * .1 * (1 + c0), W * .16, H * .04, 0, H * .05); c.bezierCurveTo(-W * .16, H * .04, -W * .38, H * .1 * (1 + c0), -W / 2, 0); c.closePath();
  };
  const strand = (c, tn, col, a, wd) => {
    const P = tn.pts, n = P.length; c.lineCap = 'round';
    for (let k = 1; k < n - 1; k++) {
      const m0x = (P[k - 1].x + P[k].x) / 2, m0y = (P[k - 1].y + P[k].y) / 2, m1x = (P[k].x + P[k + 1].x) / 2, m1y = (P[k].y + P[k + 1].y) / 2, f = 1 - k / n;
      c.strokeStyle = `rgba(${col},${a * f})`; c.lineWidth = wd * (.35 + .65 * f); c.beginPath(); c.moveTo(m0x, m0y); c.quadraticCurveTo(P[k].x, P[k].y, m1x, m1y); c.stroke();
    }
  };
  return {
    update(t, dt) {
      acc += dt; while (acc > 1 / 60) { acc -= 1 / 60; for (const j of J) sim(j, t, 1 / 60); }
      for (const p of PL) {
        p.x += (n2(p.x * .004, p.y * .004 + t * .04) * 7) * dt; p.y += (n2(p.x * .004 + 9, p.y * .004 - t * .04) * 6 - 1.2) * dt;
        if (p.y < -5) p.y += h + 10; if (p.x < -5) p.x += w + 10; else if (p.x > w + 5) p.x -= w + 10;
        if (t > p.nf) { p.fl = t; p.nf = t + 10 + ((p.id * 7919) % 25); }
      }
      for (const j of J) if (j.c > .6 && j.c < .95) for (const p of PL) { const dx = p.x - j.x, dy = p.y - j.y; if (dx * dx + dy * dy < j.S * j.S * 1.6 && t - p.fl > 2.5) p.fl = t - ((p.id * 13) % 1) * .3; }
    },
    draw(c, t) {
      const kn = E.kn;
      c.fillStyle = bg || (bg = vgrad(c, h, [[0, '#032528'], [.45, '#021516'], [1, '#010809']])); c.fillRect(0, 0, w, h);
      const lx = w * (.5 + .2 * n2(t * .01, 5)), lg = c.createRadialGradient(lx, -h * .3, 0, lx, -h * .3, h * 1.1); lg.addColorStop(0, 'rgba(60,170,170,.22)'); lg.addColorStop(1, 'rgba(60,170,170,0)'); c.fillStyle = lg; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'lighter';
      for (const p of PL) {
        const v = gate(p.u, kn); if (v <= 0) continue; const fl = Math.exp(-(t - p.fl) * 2.2), b = (.18 + .25 * (.5 + .5 * n2(p.id, t * .25)) + .9 * fl) * v, g = p.s * (2.5 + 4 * fl);
        c.globalAlpha = b * .55; c.drawImage(p.col[1] === '2' ? pgA : pgB, p.x - g, p.y - g, g * 2, g * 2);
        c.globalAlpha = Math.min(1, b * 1.2); c.fillStyle = `rgb(${p.col})`; c.fillRect(p.x - p.s * .5, p.y - p.s * .5, p.s, p.s);
      }
      c.globalCompositeOperation = 'source-over';
      for (const j of J) {
        const col = j.col.join(','), a = (.5 + .5 * j.z) * (.65 + .35 * kn), W = j.S * (1 - .16 * j.c), H = j.S * .6 * (1 + .14 * j.c);
        c.globalCompositeOperation = 'lighter';
        for (const tn of j.T) strand(c, tn, col, .8 * a, 1.4 * j.z);
        for (const tn of j.arms) strand(c, tn, col, .2 * a, tn.w * j.z * 1.6);
        c.save(); c.translate(j.x, j.y); c.rotate(j.ang);
        const gl = glow(col); const gs = j.S * 1.9; c.globalAlpha = (.22 + .26 * j.c) * a; c.drawImage(gl, -gs, -H * .5 - gs, gs * 2, gs * 2); c.globalAlpha = 1;
        const g = c.createRadialGradient(0, -H * .45, 0, 0, -H * .45, W * .72); g.addColorStop(0, `rgba(${col},${.04 * a})`); g.addColorStop(.6, `rgba(${col},${.12 * a})`); g.addColorStop(.92, `rgba(${col},${.32 * a})`); g.addColorStop(1, `rgba(${col},${.5 * a})`);
        bell(c, W, H, j.c); c.fillStyle = g; c.fill(); c.strokeStyle = `rgba(${col},${.12 * a})`; c.lineWidth = 5; c.stroke(); c.strokeStyle = `rgba(${col},${.55 * a})`; c.lineWidth = .9; c.stroke();
        const ig = c.createRadialGradient(0, -H * .42, 0, 0, -H * .42, W * .26); ig.addColorStop(0, `rgba(${col},${.3 * a * (.7 + .3 * j.c)})`); ig.addColorStop(1, `rgba(${col},0)`); c.fillStyle = ig; c.beginPath(); c.ellipse(0, -H * .42, W * .3, H * .3, 0, 0, TAU); c.fill();
        c.restore(); c.globalCompositeOperation = 'source-over';
      }
      c.globalAlpha = 1;
    },
  };
};

// Midnight Library: detailed shelves pre-rendered once, lit by two pendant lamps whose light breathes and sways; dust visible only in the light.
function shelvesTex(w, h, dpr, seed) {
  return cached(`lib${w}x${h}@${dpr}`, () => {
    const r = rng(seed), cv = off(w * dpr, h * dpr), c = cv.getContext('2d'); c.scale(dpr, dpr);
    c.fillStyle = vgrad(c, h, [[0, '#0d0906'], [1, '#160f0a']]); c.fillRect(0, 0, w, h);
    const BK = ['#5a1f1b', '#6b2a22', '#2b3d2a', '#1f3a33', '#23324f', '#3b2b4a', '#7a5a24', '#5b3a1e', '#4a4038', '#6e4a2f', '#3d1e2c', '#2d4a52', '#704b3b'];
    const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${Math.min(255, (n >> 16) * k) | 0},${Math.min(255, (n >> 8 & 255) * k) | 0},${Math.min(255, (n & 255) * k) | 0})`; };
    const book = (x, y, bw, bh, col, lean) => {
      c.save(); c.translate(x, y); if (lean) c.rotate(lean);
      const g = c.createLinearGradient(0, 0, bw, 0); g.addColorStop(0, shade(col, .55)); g.addColorStop(.3, shade(col, 1.15)); g.addColorStop(.55, shade(col, 1)); g.addColorStop(1, shade(col, .5));
      c.fillStyle = g; c.beginPath(); c.roundRect ? c.roundRect(0, -bh, bw, bh, [1.5, 1.5, 0, 0]) : c.rect(0, -bh, bw, bh); c.fill();
      const gold = r() < .55; c.fillStyle = gold ? 'rgba(214,170,92,.75)' : 'rgba(0,0,0,.35)';
      const b1 = bh * (.08 + r() * .05); c.fillRect(1, -bh + b1, bw - 2, 1.1); c.fillRect(1, -b1 - 2, bw - 2, 1.1);
      if (r() < .5) c.fillRect(1, -bh + b1 + 3, bw - 2, .7);
      if (r() < .4 && bw > 12) { c.fillStyle = 'rgba(230,214,180,.55)'; c.fillRect(bw * .2, -bh * .62, bw * .6, bh * .12); }
      else if (gold) { c.fillStyle = 'rgba(214,170,92,.5)'; for (let k = 0; k < 3; k++) c.fillRect(bw * .3, -bh * (.62 - k * .06), bw * .4, .7); }
      c.restore();
    };
    const caseAt = (x0, x1, depth, inner) => {
      const top = h * .03, gap = Math.max(90, Math.min(150, h / 6.2)), post = 12 * depth;
      c.fillStyle = vgrad(c, h, [[0, '#120c08'], [.5, '#1a120c'], [1, '#110b07']]); c.fillRect(x0, top, x1 - x0, h);
      c.fillStyle = 'rgba(0,0,0,.25)'; for (let x = x0 + 30; x < x1; x += 34) c.fillRect(x, top, 1, h);
      for (let y = top + gap; y < h + gap; y += gap) {
        let x = x0 + post + 2;
        while (x < x1 - post - 8) {
          if (r() < .06) { x += 10 + r() * 22; continue; }
          if (r() < .07) { let yy = y; const n = 2 + (r() * 3 | 0), bw2 = Math.min(70, x1 - post - x - 4); if (bw2 < 30) break; for (let k = 0; k < n; k++) { const th = 7 + r() * 6, col = BK[(r() * BK.length) | 0], g = c.createLinearGradient(0, yy - th, 0, yy); g.addColorStop(0, shade(col, 1.1)); g.addColorStop(1, shade(col, .55)); c.fillStyle = g; c.fillRect(x, yy - th, bw2 - k * 4, th); yy -= th; } x += bw2 + 2; continue; }
          const bw = 9 + r() * 15, bh = (gap - 14) * (.62 + r() * .33);
          if (x + bw > x1 - post - 2) break;
          const lean = r() < .05 && x + bw + 14 < x1 - post ? .16 + r() * .1 : 0;
          book(x, y - 10, bw, bh, BK[(r() * BK.length) | 0], lean); x += bw + (lean ? bh * .2 : .6 + r() * 1.2);
        }
        const ao = c.createLinearGradient(0, y - gap, 0, y - gap + 26); ao.addColorStop(0, 'rgba(0,0,0,.55)'); ao.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = ao; c.fillRect(x0, y - gap + 2, x1 - x0, 26);
        const bd = c.createLinearGradient(0, y - 10, 0, y); bd.addColorStop(0, '#5a3d26'); bd.addColorStop(.15, '#3f2a1a'); bd.addColorStop(1, '#24170e'); c.fillStyle = bd; c.fillRect(x0, y - 10, x1 - x0, 10);
        c.fillStyle = 'rgba(255,214,160,.16)'; c.fillRect(x0, y - 10, x1 - x0, 1);
        const sh = c.createLinearGradient(0, y, 0, y + 14); sh.addColorStop(0, 'rgba(0,0,0,.6)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sh; c.fillRect(x0, y, x1 - x0, 14);
      }
      const pg = c.createLinearGradient(0, 0, post, 0); pg.addColorStop(0, '#2a1b11'); pg.addColorStop(.4, '#4a3220'); pg.addColorStop(1, '#22160d');
      c.fillStyle = pg; c.fillRect(x0, top, post, h); c.save(); c.translate(x1, 0); c.scale(-1, 1); c.fillRect(0, top, post, h); c.restore();
      c.fillStyle = '#2e1f14'; c.fillRect(x0 - 4, top - 14, x1 - x0 + 8, 16); c.fillStyle = 'rgba(255,214,160,.12)'; c.fillRect(x0 - 4, top + 1, x1 - x0 + 8, 1);
      if (inner) { const s = c.createLinearGradient(inner > 0 ? x1 : x0, 0, inner > 0 ? x1 - 60 : x0 + 60, 0); s.addColorStop(0, 'rgba(0,0,0,.45)'); s.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = s; c.fillRect(Math.min(x0, x1 - 60), top, 60 + Math.max(0, x1 - x0 - 60), h); }
    };
    const bw = Math.max(150, Math.min(400, w * .26));
    caseAt(bw + 10, w - bw - 10, .8, 0);
    c.fillStyle = 'rgba(10,6,4,.55)'; c.fillRect(bw, 0, w - bw * 2, h);
    caseAt(-6, bw, 1, 1); caseAt(w - bw, w + 6, 1, -1);
    return cv;
  });
}
S.library = (E) => {
  const { w, h, r, dpr } = E, { n2 } = E.N, sm = E.small || E.thumb;
  const tex = shelvesTex(Math.round(w), Math.round(h), dpr, 5), bw = Math.max(150, Math.min(400, w * .26));
  const lamps = [{ x: bw * .62, y: h * (sm ? .2 : .24), id: 1, R: Math.max(w, h) * .42 }, { x: w - bw * .55, y: h * (sm ? .55 : .6), id: 2, R: Math.max(w, h) * .36 }];
  const LM = off(Math.ceil(w / 6), Math.ceil(h / 6)), lc = LM.getContext('2d');
  const dust = [...Array(Math.round(w * h / (sm ? 3000 : 5200)))].map(() => ({ x: r() * w, y: r() * h, s: .5 + r() * 1, id: r() * 99, u: r() }));
  const dg = glow('255,214,150', .35), ls = sm ? .55 : 1;
  const state = (L, t) => ({ f: 1 + .05 * n2(t * 1.7, L.id) + .025 * n2(t * 5.1, L.id + 4), ox: 7 * n2(t * .23, L.id + 8), oy: 2 * n2(t * .2, L.id + 12) });
  return {
    update(t, dt) {
      for (const p of dust) { p.x += (n2(p.id, t * .06) * 5) * dt; p.y += (n2(p.id + 5, t * .05) * 3.5 - 1.2) * dt; if (p.y < -4) p.y += h + 8; if (p.x < -4) p.x += w + 8; else if (p.x > w + 4) p.x -= w + 8; }
    },
    draw(c, t) {
      const kn = E.kn, Ls = lamps.map(L => ({ L, ...state(L, t) }));
      c.drawImage(tex, 0, 0, w, h);
      lc.setTransform(1 / 6, 0, 0, 1 / 6, 0, 0); lc.globalCompositeOperation = 'source-over'; lc.fillStyle = '#2a1d15'; lc.fillRect(0, 0, w, h); lc.globalCompositeOperation = 'lighter';
      for (const s of Ls) { const x = s.L.x + s.ox, y = s.L.y + s.oy + 18, R = s.L.R * s.f, g = lc.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,214,160,${.95 * s.f})`); g.addColorStop(.35, 'rgba(200,140,80,.5)'); g.addColorStop(1, 'rgba(200,140,80,0)'); lc.fillStyle = g; lc.fillRect(0, 0, w, h); }
      c.save(); c.imageSmoothingQuality = 'high'; c.globalCompositeOperation = 'multiply'; c.drawImage(LM, 0, 0, w, h);
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = .1 + .08 * kn; c.drawImage(LM, 0, 0, w, h); c.restore();
      for (const s of Ls) { // pendant lamps: cord, smooth shade, glowing bulb
        const x = s.L.x + s.ox, y = s.L.y + s.oy;
        c.strokeStyle = 'rgba(30,20,12,.9)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(s.L.x, 0); c.quadraticCurveTo(s.L.x + s.ox * .4, y * .5, x, y - 14); c.stroke();
        c.save(); c.translate(x, y); c.scale(ls, ls); c.translate(-x, -y);
        const gg = glow('255,206,140'); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55 * s.f; c.drawImage(gg, x - 46, y - 12, 92, 92); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
        const sg = c.createLinearGradient(x - 18, 0, x + 18, 0); sg.addColorStop(0, '#3b2a14'); sg.addColorStop(.45, '#a7803f'); sg.addColorStop(1, '#2c1e0e');
        c.fillStyle = sg; c.beginPath(); c.moveTo(x - 4, y - 15); c.bezierCurveTo(x - 6, y - 7, x - 20, y - 4, x - 19, y + 6); c.quadraticCurveTo(x, y + 9, x + 19, y + 6); c.bezierCurveTo(x + 20, y - 4, x + 6, y - 7, x + 4, y - 15); c.closePath(); c.fill();
        c.fillStyle = `rgba(255,236,196,${.85 * s.f})`; c.beginPath(); c.ellipse(x, y + 6.5, 14, 3, 0, 0, TAU); c.fill(); c.restore();
      }
      c.globalCompositeOperation = 'lighter';
      for (const p of dust) {
        const v = gate(p.u, kn); if (v <= 0) continue; let L = 0;
        for (const s of Ls) { const dx = p.x - s.L.x - s.ox, dy = p.y - s.L.y - 20, R = s.L.R * .55; L += Math.exp(-(dx * dx + dy * dy) / (R * R)) * s.f; }
        if (L < .03) continue; const g = p.s * 3.2;
        c.globalAlpha = Math.min(1, L) * v * (.55 + .45 * n2(p.id, t * .4)); c.drawImage(dg, p.x - g, p.y - g, g * 2, g * 2);
      }
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    },
  };
};

// Solar Eclipse: a perfectly smooth disk; boiling chromosphere, prominences, and layered corona streamers that twist and evolve.
S.eclipse = (E) => {
  const { w, h, r } = E, { n2, n3 } = E.N, m = Math.min(w, h);
  const thumb = E.thumb, cx = thumb ? w * .5 : E.small ? w * .78 : w * .8, cy = thumb ? h * .5 : E.small ? h * .38 : h * .28;
  const R = thumb ? m * .2 : E.small ? m * .17 : clamp(m * .12, 46, 140);
  const stars = [...Array(Math.round(w * h / 9000))].map(() => ({ x: r() * w, y: r() * h, s: .3 + r() * .7, a: .15 + r() * .35 }));
  const prom = [...Array(4)].map(() => ({ a: r() * TAU, sg: .05 + r() * .07, hk: .1 + r() * .14, id: r() * 50 }));
  let bg = null, lastC = -1;
  const corona = (t) => {
    const Rf = 3.1, div = Math.max(1.4, R / (thumb ? 34 : 17)) * E.qf, n = Math.ceil(2 * Rf * R / div), f = field(E, 'co', n, n), d = f.d, cO = [255, 228, 196], cI = [255, 246, 232];
    for (let y = 0, o = 0; y < n; y++) for (let x = 0; x < n; x++, o += 4) {
      const dx = (x + .5) / n * 2 * Rf - Rf, dy = (y + .5) / n * 2 * Rf - Rf, rr = Math.hypot(dx, dy);
      if (rr < .97 || rr > Rf) { d[o] = d[o + 1] = d[o + 2] = 0; d[o + 3] = 255; continue; }
      const ux = dx / rr, uy = dy / rr, tw = .6 * n3(ux * 1.1, uy * 1.1, t * .018) * (rr - 1) + .12 * n3(ux * 3 + 7, uy * 3, rr * .8 - t * .02) * (rr - 1), ca = Math.cos(tw), sa = Math.sin(tw), vx = ux * ca - uy * sa, vy = ux * sa + uy * ca;
      const big = .5 + .5 * n3(vx * 1.3 + 4, vy * 1.3, t * .012), s1 = .5 + .5 * n3(vx * 3.2, vy * 3.2, rr * .55 - t * .03), s2 = .5 + .5 * n3(vx * 5 + 9 + rr * .6, vy * 5, rr * 1.6 - t * .045);
      const fall = Math.exp(-(rr - 1) * (.85 + 1.7 * (1 - big))) * (.5 + .8 * s1 * s1 + .2 * s2) * sstep(Rf, Rf * .7, rr);
      const inner = Math.exp(-(rr - 1) * 9) * .9, v = fall * .85 + inner, k = sstep(1.9, 1, rr);
      d[o] = (cO[0] + (cI[0] - cO[0]) * k) * v; d[o + 1] = (cO[1] + (cI[1] - cO[1]) * k) * v * .97; d[o + 2] = (cO[2] + (cI[2] - cO[2]) * k) * v * .92; d[o + 3] = 255;
    }
    return f;
  };
  const band = (t) => { // limb: turbulent plasma and prominences, sampled finer
    const Rb = 1.32, div = Math.max(.9, R / 60) * E.qf, n = Math.ceil(2 * Rb * R / div), f = field(E, 'bd', n, n), d = f.d;
    for (let y = 0, o = 0; y < n; y++) for (let x = 0; x < n; x++, o += 4) {
      const dx = (x + .5) / n * 2 * Rb - Rb, dy = (y + .5) / n * 2 * Rb - Rb, rr = Math.hypot(dx, dy);
      if (rr < .975 || rr > Rb) { d[o] = d[o + 1] = d[o + 2] = 0; d[o + 3] = 255; continue; }
      const ux = dx / rr, uy = dy / rr, h1 = rr - 1;
      const pl = .5 + .5 * n3(ux * 13, uy * 13, t * .22 - h1 * 20), pl2 = .5 + .5 * n3(ux * 31 + 5, uy * 31, t * .35);
      let ring = Math.exp(-Math.max(0, h1) / .022) * (.55 + .5 * pl + .25 * pl2);
      let pr = 0; const ang = Math.atan2(uy, ux);
      for (const p of prom) {
        let da = ang - (p.a + .04 * n2(t * .02, p.id)); da -= TAU * Math.round(da / TAU);
        const hk = p.hk * (.75 + .25 * n2(t * .03, p.id + 3)), sw = .5 + .5 * n3(ux * 22 + p.id, uy * 22, t * .25 - h1 * 14);
        const lat = da + .6 * h1 * n2(h1 * 6 + t * .05, p.id);
        pr += Math.exp(-(lat / p.sg) * (lat / p.sg) * (1 + 5 * h1 / hk)) * sstep(hk, hk * .35, h1) * (.4 + .9 * sw);
      }
      d[o] = 255 * ring * 1.05 + 255 * pr * .9; d[o + 1] = 175 * ring + 70 * pr * .9; d[o + 2] = 95 * ring + 105 * pr * .9; d[o + 3] = 255;
    }
    return f;
  };
  return { draw(c, t) {
    const kn = E.kn;
    c.fillStyle = '#040405'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#d6d2cc'; for (const s of stars) { c.globalAlpha = s.a; c.fillRect(s.x, s.y, s.s, s.s); } c.globalAlpha = 1;
    if (!bg) { bg = c.createRadialGradient(cx, cy, R, cx, cy, R * 8); bg.addColorStop(0, 'rgba(255,190,120,.16)'); bg.addColorStop(.35, 'rgba(255,170,90,.05)'); bg.addColorStop(1, 'rgba(255,170,90,0)'); }
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const fc = (lastC < 0 || t - lastC > 1 / 30 || t < lastC) ? (lastC = t, corona(t)) : E.f.co;
    c.globalAlpha = .7 + .3 * kn; blit(c, fc, cx - 3.1 * R, cy - 3.1 * R, 6.2 * R, 6.2 * R);
    c.globalAlpha = 1; blit(c, band(t), cx - 1.32 * R, cy - 1.32 * R, 2.64 * R, 2.64 * R);
    c.fillStyle = '#030304'; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
    const rim = c.createRadialGradient(cx, cy, R * .9, cx, cy, R); rim.addColorStop(0, 'rgba(40,36,48,0)'); rim.addColorStop(1, 'rgba(40,36,48,.22)'); c.fillStyle = rim; c.fill();
  } };
};

// ---------- engine ----------
const clocks = {};
const toK = (v) => typeof v === 'number' ? clamp(v, 0, 1) : ({ low: .25, medium: .6, high: .95 }[v] ?? .7);
function mount(canvas, fx, opt = {}) {
  const make = S[fx], noop = { fx, stop() {}, setLive() {}, setIntensity() {}, swap() {}, live: false };
  if (!make || !canvas.getContext) return noop;
  let ctx = canvas.getContext('2d'); if (!ctx) return noop;
  let E = null, scene = null, w = 0, h = 0, dpr = 1, raf = 0, last = 0, live = !!opt.live, visible = true, dead = false, qf = 1, slow = false, cost = 4, n = 0;
  let t = clocks[fx] != null ? clocks[fx] : (opt.t0 || 30), kt = toK(opt.intensity), kn = kt;
  const build = () => {
    E = { w, h, dpr, r: rng(opt.seed || 7), N: noise((opt.seed || 7) * 31 + 5), kn, qf, thumb: false, small: w < 700, f: {} };
    scene = make(E);
    if (scene.update) for (let s = 0; s < 8; s += 1 / 30) scene.update(t - 8 + s, 1 / 30);
  };
  const size = (force) => {
    const rect = canvas.getBoundingClientRect(), nw = Math.max(1, Math.round(rect.width)), nh = Math.max(1, Math.round(rect.height));
    const nd = Math.min(qf > 1.3 ? 1.25 : 2, root.devicePixelRatio || 1);
    if (!force && nw === w && nh === h && nd === dpr && scene) return;
    const rebuild = nw !== w || nh !== h || nd !== dpr || !scene; w = nw; h = nh; dpr = nd;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (rebuild) build(); frame(0);
  };
  const frame = (dt) => {
    if (!scene) return; E.kn = kn; E.qf = qf;
    const a = performance.now();
    try { if (dt && scene.update) scene.update(t, dt); scene.draw(ctx, t); } catch (e) { console.error('[PFThemes]', fx, e); stop(); return; }
    cost = cost * .92 + (performance.now() - a) * .08;
    if (live && ++n > 45) { n = 0; if (cost > 10 && qf < 2) qf = Math.min(2, qf * 1.25); else if (cost > 22) slow = true; else if (cost < 4 && qf > 1) qf = Math.max(1, qf / 1.15); }
  };
  const loop = (now) => {
    if (dead) return; raf = requestAnimationFrame(loop);
    const el = now - last; if (el < (slow ? 31 : 14.5)) return; // cap at ~60fps (30 when the device struggles)
    const dt = Math.min(.05, el / 1000); last = now; t += dt; kn += (kt - kn) * (1 - Math.exp(-dt * 5)); frame(dt);
  };
  const go = () => { cancelAnimationFrame(raf); raf = 0; if (live && visible && !document.hidden && !dead) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const onVis = () => go();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (!dead) size(); }) : null;
  const io = opt.observe && typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); go(); }) : null;
  const reveal = (cv) => requestAnimationFrame(() => requestAnimationFrame(() => cv.classList.add('is-in')));
  function stop() {
    if (dead) return; dead = true; clocks[fx] = t; cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', onVis); ro && ro.disconnect(); io && io.disconnect();
    if (E) { Object.values(E.f).forEach(f => { f.cv.width = f.cv.height = 0; }); E.f = {}; } scene = null; E = null;
  }
  size(); ro && ro.observe(canvas); io && io.observe(canvas); document.addEventListener('visibilitychange', onVis); reveal(canvas); go();
  return {
    fx, stop,
    setLive(v) { live = !!v; go(); if (!live) frame(0); },
    setIntensity(v) { kt = toK(v); if (!live || document.hidden) { kn = kt; frame(0); } },
    swap(cv) { // move the running scene to a new canvas (the shop re-renders its panel): no restart, no fade
      if (dead || cv === canvas) return; ro && ro.unobserve(canvas); io && io.unobserve(canvas);
      canvas = cv; ctx = cv.getContext('2d'); cv.classList.add('is-in'); ro && ro.observe(cv); io && io.observe(cv); size(true);
    },
    get live() { return live; },
  };
}
const thumbCache = {};
function thumb(fx, wd = 240, ht = 150) {
  const key = fx + wd + 'x' + ht; if (thumbCache[key]) return thumbCache[key];
  if (!S[fx] || typeof document === 'undefined') return '';
  const c = off(wd * 2, ht * 2), ctx = c.getContext('2d'); if (!ctx) return '';
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const E = { w: wd, h: ht, dpr: 2, r: rng(7), N: noise(222), kn: .75, qf: .8, thumb: true, small: true, f: {} }, sc = S[fx](E);
  if (sc.update) for (let s = 0; s < 14; s += 1 / 30) sc.update(30 - 14 + s, 1 / 30);
  sc.draw(ctx, 30);
  let url = c.toDataURL('image/webp', .86); if (url.indexOf('image/webp') < 0) url = c.toDataURL('image/jpeg', .86);
  Object.values(E.f).forEach(f => { f.cv.width = f.cv.height = 0; }); c.width = c.height = 0;
  return (thumbCache[key] = url);
}

// ---------- site controller ----------
let site = null;
function reducedMotion() { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.getAttribute('data-motion') === 'reduce'; }
function retire(s) {
  s.canvas.classList.remove('is-in'); s.canvas.classList.add('is-out');
  const done = () => { s.handle.stop(); s.canvas.remove(); };
  if (reducedMotion()) done(); else setTimeout(done, 650);
}
// item: catalog theme/anim item or null. prefs: {anim, intensity, focus}. Same effect: retune in place. New effect: crossfade (~550ms).
function apply(item, prefs = {}) {
  const html = document.documentElement, isAnim = !!(item && item.type === 'anim');
  const inten = prefs.intensity == null ? .7 : prefs.intensity, live = prefs.anim !== false && !reducedMotion(), want = isAnim && !prefs.focus ? item.fx : null;
  applyTokens(item, html);
  html.toggleAttribute('data-cos-focus', !!prefs.focus);
  if (isAnim) { html.setAttribute('data-cos-fx', item.fx); html.style.setProperty('--cos-int', String(inten)); } else { html.removeAttribute('data-cos-fx'); html.style.removeProperty('--cos-int'); }
  if (site && site.fx === want) { site.handle.setIntensity(inten); site.handle.setLive(live); return; }
  if (site) { retire(site); site = null; }
  if (!want) return;
  const canvas = document.createElement('canvas'); canvas.className = 'pf-fx'; canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  site = { fx: want, canvas, handle: mount(canvas, want, { live, intensity: inten, seed: 11 }) };
}
function current() { return site; }

const api = { apply, mount, thumb, tokens, hexToOklch, scenes: Object.keys(S), reducedMotion, current };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PFThemes = api;
})(typeof window !== 'undefined' ? window : globalThis);
