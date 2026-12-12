// Generates original AP Statistics diagrams in img/ap-stats/ (deterministic, data from the guide's worked examples). Usage: node tools/stats-diagrams.js
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'img', 'ap-stats');
const W = 440, H = 300, C1 = '#1d3f6e', C2 = '#b4532a', C3 = '#2f7d4f', G = '#666', L = '#dfe8f3', FONT = 'Arial, Helvetica, sans-serif';
const svg = (title, body, h = H) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-label="${title}" font-family="${FONT}"><title>${title}</title>` +
  `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${C2}"/></marker></defs><rect width="${W}" height="${h}" fill="#fff"/>${body}</svg>\n`;
const f = n => +n.toFixed(1);
const t = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${o.size || 12}" fill="${o.c || '#111'}" text-anchor="${o.a || 'start'}"${o.b ? ' font-weight="bold"' : ''}>${s}</text>`;
const ln = (x1, y1, x2, y2, c = C1, w = 2, dash) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
const rect = (x, y, w, h, fill = L, s = C1) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${s}" stroke-width="1"/>`;
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C2}" stroke-width="2" marker-end="url(#ah)"/>`;
const box = (x, y, w, h, s, fill = '#eef3f9') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${C1}" stroke-width="1.5"/>` + s.split('|').map((l, i, a) => t(x, y + 4 + (i - (a.length - 1) / 2) * 14, l, { a: 'middle', size: 11 })).join('');
const npdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const curve = (fx, x0, x1, X, Y, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return `${i ? 'L' : 'M'}${f(X(x))} ${f(Y(fx(x)))}`; }).join(' ');
const area = (fx, a, b, X, Y, base, fill) => `<path d="${curve(fx, a, b, X, Y, 60)} L${f(X(b))} ${base} L${f(X(a))} ${base} Z" fill="${fill}" stroke="none"/>`;
const D = {};

// 1. Distribution shapes (relative frequencies; heights are illustrative)
{ const shapes = [['Symmetric', [1, 3, 6, 9, 6, 3, 1]], ['Skewed right', [9, 8, 5, 3, 2, 1, 1]], ['Skewed left', [1, 1, 2, 3, 5, 8, 9]]]; let b = '';
  shapes.forEach(([name, hs], k) => { const x0 = 20 + k * 140, bw = 16, base = 230;
    hs.forEach((h, i) => { b += rect(x0 + i * bw, base - h * 18, bw, h * 18); });
    b += ln(x0 - 4, base, x0 + 7 * bw + 4, base, G, 1.5) + t(x0 + 3.5 * bw, base + 22, name, { a: 'middle', b: true, size: 13 });
    if (k === 1) b += arrow(x0 + 70, 120, x0 + 112, 175) + t(x0 + 72, 112, 'long right tail', { size: 11, c: C2 });
    if (k === 2) b += arrow(x0 + 42, 120, x0 + 2, 175) + t(x0 + 8, 112, 'long left tail', { size: 11, c: C2 }); });
  b += t(220, 285, 'Skew is named for the direction of the long tail.', { a: 'middle', size: 12, c: G });
  D['shapes'] = svg('Three distribution shapes: symmetric, skewed right and skewed left', b); }

// 2. Boxplot of the commute example: 8, 12, 15, 15, 18, 20, 22, 25, 30, 55 (Q1 15, median 19, Q3 25, fences 0 and 40)
{ const X = v => 40 + v * 6.5, y = 130; let b = ln(X(0), 210, X(60), 210, G, 1.5);
  for (let v = 0; v <= 60; v += 10) b += ln(X(v), 210, X(v), 216, G, 1.5) + t(X(v), 232, v, { a: 'middle', size: 11 });
  b += t(X(30), 256, 'Commute time (minutes)', { a: 'middle', size: 12 });
  b += ln(X(8), y, X(15), y) + ln(X(25), y, X(30), y) + ln(X(8), y - 12, X(8), y + 12) + ln(X(30), y - 12, X(30), y + 12) + rect(X(15), y - 25, X(25) - X(15), 50) + ln(X(19), y - 25, X(19), y + 25, C2, 3);
  b += t(X(55), y + 5, '*', { a: 'middle', size: 22, b: true, c: C2 }) + t(X(55), y - 18, 'outlier 55', { a: 'middle', size: 11, c: C2 });
  b += t(X(8), y - 34, 'min 8', { a: 'middle', size: 11 }) + t(X(15), y - 34, 'Q1 15', { a: 'middle', size: 11 }) + t(X(19), y + 44, 'median 19', { a: 'middle', size: 11, c: C2 }) + t(X(25), y - 34, 'Q3 25', { a: 'middle', size: 11 }) + t(X(30), y + 62, 'largest non-outlier 30', { a: 'middle', size: 11 });
  b += ln(X(40), 70, X(40), 175, G, 1, true) + t(X(40), 62, 'upper fence 40', { a: 'middle', size: 11, c: G });
  D['boxplot'] = svg('Boxplot of ten commute times with an outlier at 55 minutes', b, 270); }

// 3. Normal curve and the empirical rule
{ const X = z => 220 + z * 60, Y = d => 230 - d * 420; let b = '';
  b += area(npdf, -3, 3, X, Y, 230, '#f3f6fb') + area(npdf, -2, 2, X, Y, 230, '#dbe6f4') + area(npdf, -1, 1, X, Y, 230, '#b9cfe9');
  b += `<path d="${curve(npdf, -3.5, 3.5, X, Y)}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + ln(X(-3.6), 230, X(3.6), 230, G, 1.5);
  ['−3σ', '−2σ', '−1σ', 'μ', '+1σ', '+2σ', '+3σ'].forEach((s, i) => { b += ln(X(i - 3), 230, X(i - 3), 236, G, 1.5) + t(X(i - 3), 250, s, { a: 'middle', size: 12 }); });
  b += t(X(0), 150, '68%', { a: 'middle', b: true, size: 14 }) + ln(X(-2), 262, X(2), 262, C1, 1.5) + t(X(0), 278, 'about 95% within 2σ', { a: 'middle', size: 11 }) + t(X(0), 40, 'about 99.7% within 3σ', { a: 'middle', size: 11, c: G });
  D['normal-empirical'] = svg('Normal curve showing about 68%, 95% and 99.7% of values within 1, 2 and 3 standard deviations of the mean', b, 290); }

// 4. Central limit theorem: skewed population versus sampling distribution of x-bar (n = 36)
{ let b = ''; const gam = x => x <= 0 ? 0 : x * Math.exp(-x); // a right-skewed density (gamma, shape 2, mean 2)
  const X1 = x => 30 + x * 26, Y1 = d => 210 - d * 300; b += `<path d="${curve(gam, 0, 7, X1, Y1)}" fill="#eef3f9" stroke="${C1}" stroke-width="2"/>` + ln(25, 210, 215, 210, G, 1.5);
  b += ln(X1(2), 80, X1(2), 210, C2, 1.5, true) + t(X1(2) + 4, 90, 'mean', { size: 11, c: C2 }) + t(120, 250, 'Population: strongly skewed right', { a: 'middle', size: 12, b: true });
  const sd = Math.sqrt(2 / 36), X2 = x => 330 + (x - 2) * 26, Y2 = d => 210 - d * 70, nd = x => npdf((x - 2) / sd) / sd;
  b += `<path d="${curve(nd, 2 - 4 * sd, 2 + 4 * sd, X2, Y2)}" fill="#e8f4ea" stroke="${C3}" stroke-width="2"/>` + ln(240, 210, 425, 210, G, 1.5) + ln(X2(2), 70, X2(2), 210, C2, 1.5, true);
  b += t(330, 250, 'Sample means (n = 36): about normal', { a: 'middle', size: 12, b: true }) + t(330, 268, 'same center, SD = σ/√n', { a: 'middle', size: 11, c: G });
  b += t(220, 30, 'Central limit theorem', { a: 'middle', size: 14, b: true });
  D['clt'] = svg('A right-skewed population beside the approximately normal sampling distribution of the sample mean for samples of size 36', b, 285); }

// 5. Confidence intervals from 20 samples (95%): 19 capture p, 1 misses (illustrative, deterministic)
{ let b = ''; const p = 0.5, X = v => 220 + (v - p) * 900;
  const c = [0.02, -0.03, 0.05, -0.01, 0.07, -0.06, 0.01, 0.03, -0.04, 0.08, -0.02, 0.0, 0.04, -0.07, 0.11, -0.05, 0.02, -0.01, 0.06, -0.03];
  c.forEach((d, i) => { const y = 40 + i * 11, lo = p + d - 0.09, hi = p + d + 0.09, miss = lo > p || hi < p;
    b += ln(X(lo), y, X(hi), y, miss ? C2 : C1, 2.5) + `<circle cx="${f(X(p + d))}" cy="${y}" r="2.5" fill="${miss ? C2 : C1}"/>`; });
  b += ln(X(p), 28, X(p), 262, C3, 2, true) + t(X(p), 278, 'true proportion p', { a: 'middle', size: 12, c: C3 }) + t(X(p + 0.11), 40 + 14 * 11 - 6, 'this interval misses p', { a: 'middle', size: 11, c: C2 });
  D['ci-capture'] = svg('Twenty 95% confidence intervals from different random samples; 19 capture the true proportion and one misses it', b, 290); }

// 6. One-sided test: p-value area beyond z = 2.32 under the standard normal null distribution
{ const X = z => 220 + z * 55, Y = d => 220 - d * 400; let b = area(npdf, 2.32, 3.8, X, Y, 220, '#f4c9b5');
  b += `<path d="${curve(npdf, -3.8, 3.8, X, Y)}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + ln(X(-3.9), 220, X(3.9), 220, G, 1.5);
  [-3, -2, -1, 0, 1, 2, 3].forEach(z => { b += ln(X(z), 220, X(z), 226, G, 1.5) + t(X(z), 240, z, { a: 'middle', size: 11 }); });
  b += ln(X(2.32), 120, X(2.32), 220, C2, 2) + t(X(2.32), 112, 'observed z = 2.32', { a: 'middle', size: 11, c: C2 }) + arrow(X(3.3), 160, X(2.75), 212) + t(X(3.3), 152, 'p-value ≈ 0.010', { a: 'middle', size: 11, c: C2 });
  b += t(X(0), 262, 'Null distribution of z (assuming H0: p = 0.30 is true)', { a: 'middle', size: 12 });
  D['p-value'] = svg('Standard normal null distribution with the area to the right of z = 2.32 shaded as the p-value of about 0.010', b, 275); }

// 7. Segmented bar chart: sport participation by grade (60% / 40% and 40% / 60%)
{ let b = ''; const top = 40, h = 200, Yp = v => top + h * (1 - v);
  [['9th grade', 0.60], ['12th grade', 0.40]].forEach(([g, s], i) => { const x = 110 + i * 130;
    b += rect(x, Yp(1), 80, h * (1 - s), '#eef3f9') + rect(x, Yp(s), 80, h * s, '#9fbbe0') + t(x + 40, Yp(s / 2) + 4, `${Math.round(s * 100)}% play`, { a: 'middle', size: 12, b: true }) + t(x + 40, Yp((1 + s) / 2) + 4, `${Math.round((1 - s) * 100)}% do not`, { a: 'middle', size: 11 }) + t(x + 40, top + h + 20, g, { a: 'middle', size: 12 }); });
  b += ln(90, top, 90, top + h, G, 1.5); [0, 0.25, 0.5, 0.75, 1].forEach(v => { b += ln(85, Yp(v), 90, Yp(v), G, 1.5) + t(80, Yp(v) + 4, `${v * 100}%`, { a: 'end', size: 11 }); });
  b += t(390, 120, 'Different heights', { a: 'middle', size: 11, c: C2 }) + t(390, 135, 'of the shaded part', { a: 'middle', size: 11, c: C2 }) + t(390, 150, 'show association', { a: 'middle', size: 11, c: C2 });
  D['segmented-bar'] = svg('Segmented bar chart: 60% of 9th graders and 40% of 12th graders in the sample play a sport', b, 275); }

// 8. Scatterplot with least-squares line and residuals (practice hours and scores; y-hat = 53.786 + 3.881x)
{ const xs = [1, 2, 3, 4, 5, 6, 7, 8], ys = [58, 62, 65, 70, 71, 78, 80, 86], a = 53.786, s = 3.881, X = x => 50 + x * 42, Y = y => 250 - (y - 50) * 5; let b = '';
  b += ln(50, 250, 420, 250, G, 1.5) + ln(50, 250, 50, 40, G, 1.5);
  for (let x = 0; x <= 8; x += 2) b += ln(X(x), 250, X(x), 256, G, 1.5) + t(X(x), 270, x, { a: 'middle', size: 11 });
  for (let y = 50; y <= 90; y += 10) b += ln(44, Y(y), 50, Y(y), G, 1.5) + t(40, Y(y) + 4, y, { a: 'end', size: 11 });
  b += ln(X(0.5), Y(a + s * 0.5), X(8.5), Y(a + s * 8.5), C2, 2);
  xs.forEach((x, i) => { b += ln(X(x), Y(ys[i]), X(x), Y(a + s * x), C3, 1.5, true) + `<circle cx="${f(X(x))}" cy="${f(Y(ys[i]))}" r="4" fill="${C1}"/>`; });
  b += t(X(5) + 8, Y(72) + 14, 'residual −2.19', { size: 11, c: C3 }) + t(X(2.4), Y(84), 'ŷ = 53.79 + 3.881x', { size: 12, c: C2, b: true });
  b += t(235, 292, 'Hours of practice', { a: 'middle', size: 12 }) + `<text x="14" y="145" font-size="12" text-anchor="middle" transform="rotate(-90 14 145)">Test score</text>`;
  D['regression-residuals'] = svg('Scatterplot of test score against hours of practice for 8 students, with the least-squares line and dashed vertical residuals', b, 300); }

// 9. Randomized block design (fertilizer example)
{ const b = box(220, 30, 200, 34, '40 garden plots', '#dfe8f3') + box(110, 100, 150, 38, 'Block 1: 20 plots|in full sun') + box(330, 100, 150, 38, 'Block 2: 20 plots|in shade') +
    box(60, 180, 100, 30, 'Random', '#fbeee7') + box(280, 180, 100, 30, 'Random', '#fbeee7') +
    box(60, 250, 110, 34, '10: Fertilizer A') + box(165, 250, 110, 34, '10: Fertilizer B') + box(280, 250, 110, 34, '10: Fertilizer A') + box(385, 250, 110, 34, '10: Fertilizer B') +
    ln(220, 47, 110, 81, G, 1.5) + ln(220, 47, 330, 81, G, 1.5) + ln(110, 119, 60, 165, G, 1.5) + ln(330, 119, 280, 165, G, 1.5) +
    arrow(60, 195, 60, 230) + arrow(80, 195, 160, 230) + arrow(280, 195, 280, 230) + arrow(300, 195, 380, 230) + t(220, 292, 'Compare growth within each block, then combine.', { a: 'middle', size: 11, c: G });
  D['block-design'] = svg('Randomized block design: 40 plots split into sun and shade blocks; fertilizers A and B randomly assigned to 10 plots each within each block', b, 300); }

// 10. t-distribution (df = 4) versus standard normal, with 95% critical values
{ const X = z => 220 + z * 48, Y = d => 220 - d * 420, tp = x => 0.375 * Math.pow(1 + x * x / 4, -2.5); let b = '';
  b += area(tp, 2.776, 4.2, X, Y, 220, '#f4c9b5') + area(tp, -4.2, -2.776, X, Y, 220, '#f4c9b5');
  b += `<path d="${curve(npdf, -4.2, 4.2, X, Y)}" fill="none" stroke="${C1}" stroke-width="2" stroke-dasharray="6 4"/>` + `<path d="${curve(tp, -4.2, 4.2, X, Y)}" fill="none" stroke="${C2}" stroke-width="2.5"/>` + ln(X(-4.3), 220, X(4.3), 220, G, 1.5);
  [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach(z => { b += ln(X(z), 220, X(z), 226, G, 1.5) + t(X(z), 240, z, { a: 'middle', size: 11 }); });
  b += ln(X(1.96), 150, X(1.96), 220, C1, 1.5, true) + t(X(1.96) - 4, 205, 'z* = 1.96', { a: 'end', size: 11, c: C1 }) + ln(X(2.776), 120, X(2.776), 220, C2, 1.5) + t(X(2.776) + 4, 112, 't* = 2.776', { size: 11, c: C2 });
  b += t(X(-3.9), 60, 'dashed: standard normal', { size: 11, c: C1 }) + t(X(-3.9), 76, 'solid: t, df = 4', { size: 11, c: C2 }) + t(X(-3.9), 92, 'shaded: 2.5% in each tail', { size: 11, c: G });
  b += t(220, 266, 'Heavier tails push the 95% critical value outward.', { a: 'middle', size: 12, c: G });
  D['t-vs-normal'] = svg('A t-distribution with 4 degrees of freedom drawn over the standard normal curve; the t curve is lower in the middle with heavier tails, and its 95% critical value 2.776 lies outside z* = 1.96', b, 280); }

// 11. Type I error, Type II error and power for the walking test: H0 p = 0.30, n = 150, alpha = 0.05 (one-sided); illustrative true p = 0.38
{ const n = 150, p0 = 0.30, p1 = 0.38, s0 = Math.sqrt(p0 * (1 - p0) / n), s1 = Math.sqrt(p1 * (1 - p1) / n), c = p0 + 1.645 * s0;
  const Phi = z => { const k = 1 / (1 + 0.2316419 * Math.abs(z)), q = npdf(z) * k * (0.31938153 + k * (-0.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429)))); return z >= 0 ? 1 - q : q; };
  const pow = 1 - Phi((c - p1) / s1), X = v => 30 + (v - 0.18) * 1380, Y = d => 200 - d * 13, f0 = v => npdf((v - p0) / s0) / s0, f1 = v => npdf((v - p1) / s1) / s1; let b = '';
  b += area(f1, 0.24, c, X, Y, 200, '#dbe6f4') + area(f1, c, 0.46, X, Y, 200, '#cfe7d6') + area(f0, c, 0.44, X, Y, 200, '#f4c9b5');
  b += `<path d="${curve(f0, 0.18, 0.44, X, Y)}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + `<path d="${curve(f1, 0.24, 0.46, X, Y)}" fill="none" stroke="${C3}" stroke-width="2.5"/>` + ln(X(0.18), 200, X(0.46), 200, G, 1.5);
  [0.20, 0.25, 0.30, 0.35, 0.40, 0.45].forEach(v => { b += ln(X(v), 200, X(v), 206, G, 1.5) + t(X(v), 220, v.toFixed(2), { a: 'middle', size: 11 }); });
  b += ln(X(c), 40, X(c), 200, C2, 2) + t(X(c), 32, `reject H0 if p-hat > ${c.toFixed(3)}`, { a: 'middle', size: 11, c: C2 });
  b += t(X(p0) - 22, 72, 'if H0 true (p = 0.30)', { a: 'end', size: 11, c: C1 }) + t(X(p1) + 30, 60, 'if p = 0.38', { size: 11, c: C3 });
  b += t(X(0.345), 196, 'β', { a: 'middle', size: 13, b: true, c: C1 }) + t(X(0.375), 178, `power ≈ ${pow.toFixed(2)}`, { size: 12, b: true, c: C3 }) + arrow(X(0.40), 238, X(0.372), 204) + t(X(0.40), 252, 'α = 0.05 (Type I error)', { a: 'middle', size: 11, c: C2 });
  b += t(220, 276, 'Sampling distributions of p-hat for n = 150', { a: 'middle', size: 12, c: G });
  D['errors-power'] = svg(`Sampling distributions of p-hat under H0 p = 0.30 and under p = 0.38 for n = 150, with the rejection cutoff ${c.toFixed(3)}; alpha 0.05 shaded under the null curve, beta and power about ${pow.toFixed(2)} under the alternative`, b, 290);
  console.log(`errors-power: cutoff ${c.toFixed(4)}, beta ${(1 - pow).toFixed(3)}, power ${pow.toFixed(3)}`); }

// 12. Chi-square distribution with df = 2 and the p-value beyond 6.89 (study-place example)
{ const cp = x => 0.5 * Math.exp(-x / 2), X = x => 40 + x * 30, Y = d => 220 - d * 340; let b = area(cp, 6.89, 12, X, Y, 220, '#f4c9b5');
  b += `<path d="${curve(cp, 0, 12, X, Y)}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + ln(X(0), 220, X(12.2), 220, G, 1.5) + ln(X(0), 220, X(0), 40, G, 1.5);
  for (let x = 0; x <= 12; x += 2) b += ln(X(x), 220, X(x), 226, G, 1.5) + t(X(x), 240, x, { a: 'middle', size: 11 });
  b += ln(X(6.89), 120, X(6.89), 220, C2, 2) + t(X(6.89), 112, 'χ² = 6.89', { a: 'middle', size: 11, c: C2 }) + arrow(X(9.6), 160, X(8.1), 212) + t(X(9.6), 152, `p-value ≈ ${Math.exp(-6.89 / 2).toFixed(3)}`, { a: 'middle', size: 11, c: C2 });
  b += t(X(1.2), 70, 'df = 2: right-skewed, starts at 0', { size: 11, c: C1 }) + t(220, 266, 'Chi-square statistic (area to the right is the p-value)', { a: 'middle', size: 12, c: G });
  D['chi-square'] = svg('Chi-square distribution with 2 degrees of freedom; the area to the right of 6.89 is shaded as the p-value of about 0.032', b, 280); }

// 13. Scatterplot forms with computed r (deterministic pseudo-random data)
{ let seed = 17; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, nrm = () => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return (s - 3) / 0.707; };
  const corr = (xs, ys) => { const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0, syy = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; syy += (ys[i] - my) ** 2; }); return sxy / Math.sqrt(sxx * syy); };
  const xs = Array.from({ length: 30 }, (_, i) => i / 29 * 10), sets = [
    ['Strong positive linear', xs.map(x => 1 + 0.8 * x + 0.6 * nrm())], ['Weak negative linear', xs.map(x => 8 - 0.35 * x + 1.8 * nrm())],
    ['Strong curved', xs.map(x => 0.32 * (x - 5) ** 2 + 0.5 + 0.35 * nrm())], ['No association', xs.map(() => 4.5 + 1.8 * nrm())]];
  let b = ''; sets.forEach(([name, ys], k) => { const ox = 30 + (k % 2) * 210, oy = 20 + Math.floor(k / 2) * 148, X = x => ox + 10 + x * 16, Y = y => oy + 110 - Math.max(0, Math.min(10, y)) * 9.5, r = corr(xs, ys);
    b += rect(ox, oy, 180, 116, '#fff', '#c9d3df') + xs.map((x, i) => `<circle cx="${f(X(x))}" cy="${f(Y(ys[i]))}" r="3" fill="${C1}"/>`).join('');
    b += t(ox + 90, oy + 132, `${name}, r = ${r.toFixed(2).replace('-', '−')}`, { a: 'middle', size: 11, b: true }); });
  b += t(220, 322, 'The curved pattern is strong, yet its r is near 0.', { a: 'middle', size: 12, c: C2 });
  D['scatter-forms'] = svg('Four scatterplots with their correlations: strong positive linear, weak negative linear, a strong U-shaped curve with r near 0, and no association', b, 334);
  console.log('scatter-forms r:', sets.map(([n, ys]) => `${n} ${corr(xs, ys).toFixed(3)}`).join('; ')); }

fs.mkdirSync(out, { recursive: true });
for (const [k, v] of Object.entries(D)) fs.writeFileSync(path.join(out, k + '.svg'), v);
console.log(`${Object.keys(D).length} diagrams written to img/ap-stats/`);
