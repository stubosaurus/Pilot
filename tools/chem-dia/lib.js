// Drawing helpers for AP Chemistry diagrams (tools/chem-diagrams.js). All output is original SVG on a white card.
const C1 = '#1d3f6e', C2 = '#b4532a', C3 = '#2f7d4f', C4 = '#6b4c9a', G = '#5f6670', L = '#e8eef6', INK = '#111', FONT = 'Arial, Helvetica, sans-serif';
const EL = { H: ['#ffffff', INK], C: ['#4a4a4a', '#fff'], N: ['#3b6fd4', '#fff'], O: ['#e0533d', '#fff'], Cl: ['#3fa34d', '#fff'], F: ['#9ccf63', INK], Na: ['#8e6bbf', '#fff'], S: ['#e6c229', INK], Br: ['#8b2d1c', '#fff'], I: ['#5b2a86', '#fff'], He: ['#cfe8f5', INK], Ne: ['#cfe8f5', INK], Ar: ['#cfe8f5', INK], X: ['#bfc7d1', INK], Cu: ['#c8783a', '#fff'], Zn: ['#9aa3ad', INK], Ag: ['#c0c6cc', INK], Fe: ['#a35a2a', '#fff'], Mg: ['#58a36b', '#fff'], K: ['#7a4fb0', '#fff'], Ca: ['#4f9a8a', '#fff'], P: ['#e88b2e', INK], B: ['#e5a3a3', INK], Li: ['#b07fd6', INK], Xe: ['#7fb3d6', INK], Pb: ['#575d66', '#fff'] };
const f = n => +(+n).toFixed(1);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Chemistry markup in labels: _2 or _{12} subscript, ^2+ or ^{3-} superscript; - in a charge becomes a minus sign
function rich(s, size) {
  const sm = Math.round(size * 0.72); let out = '', i = 0; s = String(s);
  const span = (txt, shift) => `<tspan font-size="${sm}" baseline-shift="${shift}">${esc(txt).replace(/-/g, '−')}</tspan>`;
  while (i < s.length) {
    const r = s.slice(i); let m;
    if ((m = r.match(/^_\{([^}]*)\}/)) || (m = r.match(/^_(\d+)/))) { out += span(m[1], 'sub'); i += m[0].length; continue; }
    if ((m = r.match(/^\^\{([^}]*)\}/)) || (m = r.match(/^\^(\d*[+\-−]|\d+|°)/))) { out += span(m[1], 'super'); i += m[0].length; continue; }
    out += esc(s[i]); i++;
  }
  return out;
}
const t = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${o.size || 12}" fill="${o.c || INK}" text-anchor="${o.a || 'start'}"${o.b ? ' font-weight="bold"' : ''}${o.it ? ' font-style="italic"' : ''}${o.rot ? ` transform="rotate(${o.rot} ${f(x)} ${f(y)})"` : ''}>${rich(s, o.size || 12)}</text>`;
const ln = (x1, y1, x2, y2, c = C1, w = 2, dash) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash === true ? '5 4' : dash}"` : ''}/>`;
const rect = (x, y, w, h, fill = L, s = C1, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${o.rx ? ` rx="${o.rx}"` : ''} fill="${fill}" stroke="${s}" stroke-width="${o.sw || 1}"${o.dash ? ' stroke-dasharray="4 3"' : ''}/>`;
const circ = (x, y, r, fill = L, s = C1, w = 1.2, dash) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${s}" stroke-width="${w}"${dash ? ' stroke-dasharray="3 3"' : ''}/>`;
const path = (d, s = C1, w = 2, fill = 'none', dash) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash === true ? '5 4' : dash}"` : ''} stroke-linejoin="round"/>`;
const arrow = (x1, y1, x2, y2, c = C2, w = 2, dash) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ''} marker-end="url(#a${c.slice(1)})"/>`;
const dbl = (x1, y1, x2, y2, c = C1, w = 1.6) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" marker-end="url(#a${c.slice(1)})" marker-start="url(#s${c.slice(1)})"/>`;
const box = (x, y, w, h, s, o = {}) => rect(x - w / 2, y - h / 2, w, h, o.fill || '#eef3f9', o.s || C1, { rx: 6, sw: 1.5 }) + String(s).split('|').map((l, i, a) => t(x, y + 4 + (i - (a.length - 1) / 2) * 15, l, { a: 'middle', size: o.size || 12, b: o.b })).join('');
// Atom or ion sphere with its symbol: atom(x, y, r, 'O') or atom(x, y, r, 'Na^+', 'Na')
const atom = (x, y, r, lab, el) => { const k = el || String(lab).replace(/[\^_].*$/, ''), [fill, tc] = EL[k] || EL.X; return circ(x, y, r, fill, '#333', 1) + (r >= 7 ? t(x, y + Math.min(r * 0.42, 5), lab, { a: 'middle', size: Math.max(8, Math.min(13, r * 0.95)), c: tc }) : ''); };
// Axes: returns { X, Y, s } mapping data to pixels; o = { x, y, w, h, xr, yr, xt, yt, xl, yl, grid, xf, yf }
function axes(o) {
  const X = v => o.x + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w, Y = v => o.y + o.h - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h; let s = '';
  if (o.grid) { (o.yt || []).forEach(v => { s += ln(o.x, Y(v), o.x + o.w, Y(v), '#e3e7ec', 1); }); (o.xt || []).forEach(v => { s += ln(X(v), o.y, X(v), o.y + o.h, '#e3e7ec', 1); }); }
  s += ln(o.x, o.y + o.h, o.x + o.w, o.y + o.h, G, 1.5) + ln(o.x, o.y, o.x, o.y + o.h, G, 1.5);
  (o.xt || []).forEach(v => { s += ln(X(v), o.y + o.h, X(v), o.y + o.h + 5, G, 1.2) + t(X(v), o.y + o.h + 18, o.xf ? o.xf(v) : v, { a: 'middle', size: 11 }); });
  (o.yt || []).forEach(v => { s += ln(o.x - 5, Y(v), o.x, Y(v), G, 1.2) + t(o.x - 8, Y(v) + 4, o.yf ? o.yf(v) : v, { a: 'end', size: 11 }); });
  if (o.xl) s += t(o.x + o.w / 2, o.y + o.h + 38, o.xl, { a: 'middle', size: 12 });
  if (o.yl) s += t(o.ylx || o.x - 44, o.y + o.h / 2, o.yl, { a: 'middle', size: 12, rot: -90 });
  return { X, Y, s };
}
const curve = (fx, x0, x1, X, Y, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return `${i ? 'L' : 'M'}${f(X(x))} ${f(Y(fx(x)))}`; }).join(' ');
const poly = (pts, X, Y) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(X(x))} ${f(Y(y))}`).join(' ');
const COLORS = [C1, C2, C3, C4, G];
const defs = () => '<defs>' + COLORS.concat(INK).map(c => `<marker id="a${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${c}"/></marker><marker id="s${c.slice(1)}" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10 0 L0 5 L10 10 z" fill="${c}"/></marker>`).join('') + '</defs>';
const svg = (title, body, w = 440, h = 300) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}" font-family="${FONT}"><title>${esc(title)}</title>${defs()}<rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>\n`;
// Container with particles: beaker or box outline
const frame = (x, y, w, h, lab) => rect(x, y, w, h, '#fbfcfe', G, { rx: 4, sw: 1.5 }) + (lab ? t(x + w / 2, y + h + 18, lab, { a: 'middle', size: 12, b: true }) : '');
// Energy profile through points [[x, E], ...] drawn as a smooth curve (Catmull-Rom to cubic Bezier)
function smooth(pts, X, Y) { const P = pts.map(([x, y]) => [X(x), Y(y)]); let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; }
  return d; }
module.exports = { C1, C2, C3, C4, G, L, INK, EL, f, esc, t, ln, rect, circ, path, arrow, dbl, box, atom, axes, curve, poly, svg, frame, smooth };
