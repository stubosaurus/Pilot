// Generates the original AP Macroeconomics graphs in img/ap-macro/ (deterministic). Usage: node tools/macro-graphs.js
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'img', 'ap-macro');
const W = 440, H = 320, X0 = 60, Y0 = 280, SX = 340, SY = 250;
const px = x => (X0 + SX * x).toFixed(1), py = y => (Y0 - SY * y).toFixed(1);
const C1 = '#1d3f6e', C2 = '#b4532a', G = '#666';
const line = (a, b, c = C1, dash) => `<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" stroke="${c}" stroke-width="2.5"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
const guide = (x, y) => `<path d="M${px(0)} ${py(y)} H${px(x)} V${py(0)}" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="3 3"/>`;
const t = (x, y, s, c = '#111', a = 'start', size = 13) => `<text x="${typeof x === 'number' ? px(x) : x}" y="${typeof y === 'number' ? py(y) : y}" fill="${c}" font-size="${size}" text-anchor="${a}">${s}</text>`;
const dot = (x, y, c = '#111') => `<circle cx="${px(x)}" cy="${py(y)}" r="4" fill="${c}"/>`;
const arrow = (a, b, c = C2) => `<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" stroke="${c}" stroke-width="2" marker-end="url(#ah)"/>`;
const axes = (yl, xl) => `<line x1="${X0}" y1="${py(1.02)}" x2="${X0}" y2="${Y0}" stroke="#111" stroke-width="1.5"/><line x1="${X0}" y1="${Y0}" x2="${px(1.02)}" y2="${Y0}" stroke="#111" stroke-width="1.5"/>` +
  `<text x="18" y="${py(0.5)}" font-size="13" text-anchor="middle" transform="rotate(-90 18 ${py(0.5)})">${yl}</text>` + t(0.5, Y0 + 32, xl, '#111', 'middle').replace(`y="${py(Y0 + 32)}"`, `y="${Y0 + 32}"`);
const svg = (title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title}" font-family="Arial, Helvetica, sans-serif"><title>${title}</title>` +
  `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${C2}"/></marker></defs><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>\n`;
const yt = (y, s) => `<text x="${X0 - 6}" y="${(+py(y) + 4).toFixed(1)}" font-size="12" text-anchor="end">${s}</text>`;
const xt = (x, s) => `<text x="${px(x)}" y="${Y0 + 16}" font-size="12" text-anchor="middle">${s}</text>`;
const G_ = {};
// 1. PPC with points
{ const pts = [...Array(41)].map((_, i) => { const a = i / 40 * Math.PI / 2; return [0.85 * Math.sin(a), 0.85 * Math.cos(a)]; });
  G_['ppc'] = svg('Production possibilities curve with points A, B, C and D', axes('Consumer goods', 'Capital goods') +
    `<polyline points="${pts.map(p => px(p[0]) + ',' + py(p[1])).join(' ')}" fill="none" stroke="${C1}" stroke-width="2.5"/>` +
    dot(0.3, 0.795) + t(0.32, 0.83, 'A') + dot(0.6, 0.6) + t(0.62, 0.63, 'B') + dot(0.35, 0.4) + t(0.37, 0.43, 'C') + dot(0.75, 0.75) + t(0.77, 0.78, 'D') + t(0.74, 0.12, 'PPC', C1)); }
// 2. AD-AS recessionary gap
G_['adas-gap'] = svg('AD-AS graph with short-run equilibrium to the left of LRAS', axes('Price level (PL)', 'Real GDP') +
  line([0.62, 0.02], [0.62, 0.98]) + t(0.63, 0.95, 'LRAS', C1) + line([0.1, 0.15], [0.9, 0.85]) + t(0.9, 0.87, 'SRAS', C1) + line([0.1, 0.85], [0.8, 0.2]) + t(0.8, 0.15, 'AD', C1) +
  guide(0.488, 0.49) + dot(0.488, 0.49) + yt(0.49, 'PL1') + xt(0.488, 'Y1') + xt(0.62, 'Yf'));
// 3. AD shift from long-run equilibrium
G_['adas-shift'] = svg('AD-AS graph: aggregate demand shifts from AD1 to AD2', axes('Price level (PL)', 'Real GDP') +
  line([0.5, 0.02], [0.5, 0.98]) + t(0.51, 0.95, 'LRAS', C1) + line([0.1, 0.1], [0.9, 0.9]) + t(0.9, 0.92, 'SRAS', C1) + line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'AD1', C1) +
  line([0.3, 0.9], [1.0, 0.2], C2, 1) + t(0.95, 0.27, 'AD2', C2) + arrow([0.72, 0.28], [0.84, 0.28]) + guide(0.5, 0.5) + dot(0.5, 0.5) + guide(0.6, 0.6) + dot(0.6, 0.6, C2) +
  yt(0.5, 'PL1') + yt(0.6, 'PL2') + xt(0.5, 'Y1') + xt(0.62, 'Y2'));
// 4. Money market
G_['money-market'] = svg('Money market: money supply shifts from MS1 to MS2', axes('Nominal interest rate (i)', 'Quantity of money') +
  line([0.4, 0.02], [0.4, 0.95]) + t(0.41, 0.95, 'MS1', C1) + line([0.6, 0.02], [0.6, 0.95], C2, 1) + t(0.61, 0.95, 'MS2', C2) + arrow([0.42, 0.85], [0.57, 0.85]) +
  line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'MD', C1) + guide(0.4, 0.6) + dot(0.4, 0.6) + guide(0.6, 0.4) + dot(0.6, 0.4, C2) + yt(0.6, 'i1') + yt(0.4, 'i2') + xt(0.4, 'M1') + xt(0.6, 'M2'));
// 5. Loanable funds
G_['loanable-funds'] = svg('Loanable funds market: demand shifts from D1 to D2', axes('Real interest rate (r)', 'Quantity of loanable funds') +
  line([0.1, 0.1], [0.9, 0.9]) + t(0.9, 0.92, 'S', C1) + line([0.1, 0.8], [0.8, 0.1]) + t(0.8, 0.05, 'D1', C1) + line([0.3, 0.8], [1.0, 0.1], C2, 1) + t(0.97, 0.13, 'D2', C2) +
  arrow([0.62, 0.22], [0.76, 0.22]) + guide(0.45, 0.45) + dot(0.45, 0.45) + guide(0.55, 0.55) + dot(0.55, 0.55, C2) + yt(0.45, 'r1') + yt(0.55, 'r2') + xt(0.45, 'Q1') + xt(0.56, 'Q2'));
// 6. Forex market for dollars
G_['forex-dollar'] = svg('Foreign exchange market for U.S. dollars: demand shifts from D1 to D2', axes('Euros per dollar', 'Quantity of dollars') +
  line([0.1, 0.1], [0.9, 0.9]) + t(0.9, 0.92, 'S$', C1) + line([0.1, 0.8], [0.8, 0.1]) + t(0.8, 0.05, 'D$1', C1) + line([0.3, 0.8], [1.0, 0.1], C2, 1) + t(0.96, 0.13, 'D$2', C2) +
  arrow([0.62, 0.22], [0.76, 0.22]) + guide(0.45, 0.45) + dot(0.45, 0.45) + guide(0.55, 0.55) + dot(0.55, 0.55, C2) + yt(0.45, 'e1') + yt(0.55, 'e2') + xt(0.45, 'Q1') + xt(0.56, 'Q2'));
// 7. Phillips curve
G_['phillips'] = svg('Phillips curve with SRPC, LRPC at 5 percent unemployment, and points A and B', axes('Inflation rate (%)', 'Unemployment rate (%)') +
  line([0.5, 0.02], [0.5, 0.98]) + t(0.51, 0.95, 'LRPC', C1) + `<path d="M${px(0.1)} ${py(0.92)} Q${px(0.3)} ${py(0.2)} ${px(0.95)} ${py(0.1)}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + t(0.9, 0.15, 'SRPC', C1) +
  dot(0.5, 0.281) + t(0.52, 0.30, 'A') + dot(0.3, 0.485) + t(0.32, 0.51, 'B') + yt(0.281, '2') + yt(0.485, '4') + xt(0.3, '3') + xt(0.5, '5') + xt(0.8, '8'));
// 8. Market supply decrease
G_['market-supply'] = svg('Market graph: supply shifts from S1 to S2', axes('Price (P)', 'Quantity (Q)') +
  line([0.1, 0.1], [0.9, 0.9]) + t(0.9, 0.92, 'S1', C1) + line([0.0, 0.3], [0.7, 1.0], C2, 1) + t(0.62, 0.97, 'S2', C2) + arrow([0.62, 0.62], [0.47, 0.75]) + line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'D', C1) +
  guide(0.5, 0.5) + dot(0.5, 0.5) + guide(0.35, 0.65) + dot(0.35, 0.65, C2) + yt(0.5, 'P1') + yt(0.65, 'P2') + xt(0.5, 'Q1') + xt(0.35, 'Q2'));
// 9. Business cycle around a long-run trend
{ const f = x => 0.2 + 0.5 * x + 0.13 * Math.sin(2 * Math.PI * (x - 0.05) / 0.45), xs = [...Array(95)].map((_, i) => 0.03 + i * 0.01);
  G_['business-cycle'] = svg('Business cycle: real GDP fluctuates around a rising long-run trend, with points A, B, C and D', axes('Real GDP', 'Time') +
    line([0.03, 0.215], [0.97, 0.685], G, 1) + t(0.7, 0.8, 'Long-run trend', G) + `<polyline points="${xs.map(x => px(x) + ',' + py(f(x))).join(' ')}" fill="none" stroke="${C1}" stroke-width="2.5"/>` +
    dot(0.6125, f(0.6125)) + t(0.6125, f(0.6125) + 0.05, 'A', '#111', 'middle') + dot(0.3875, f(0.3875)) + t(0.3875, f(0.3875) - 0.08, 'B', '#111', 'middle') +
    dot(0.5, f(0.5)) + t(0.47, f(0.5) + 0.02, 'C', '#111', 'end') + dot(0.725, f(0.725)) + t(0.75, f(0.725) + 0.02, 'D')); }
// 10. AD-AS inflationary gap
G_['adas-inflationary'] = svg('AD-AS graph with short-run equilibrium to the right of LRAS', axes('Price level (PL)', 'Real GDP') +
  line([0.4, 0.02], [0.4, 0.98]) + t(0.41, 0.95, 'LRAS', C1) + line([0.1, 0.15], [0.9, 0.85]) + t(0.9, 0.87, 'SRAS', C1) + line([0.2, 0.9], [0.95, 0.25]) + t(0.95, 0.2, 'AD', C1) +
  guide(0.58, 0.57) + dot(0.58, 0.57) + yt(0.57, 'PL1') + xt(0.58, 'Y1') + xt(0.4, 'Yf'));
// 11. LRAS shift (economic growth)
G_['lras-growth'] = svg('Long-run aggregate supply shifts right from LRAS1 to LRAS2', axes('Price level (PL)', 'Real GDP') +
  line([0.4, 0.02], [0.4, 0.95]) + t(0.41, 0.95, 'LRAS1', C1) + line([0.65, 0.02], [0.65, 0.95], C2, 1) + t(0.66, 0.95, 'LRAS2', C2) + arrow([0.42, 0.75], [0.62, 0.75]) +
  xt(0.4, 'Yf1') + xt(0.65, 'Yf2'));
// 12. SRPC shift
{ const c = d => `<path d="M${px(0.05 + d)} ${py(0.85)} Q${px(0.22 + d)} ${py(0.2)} ${px(0.75 + d)} ${py(0.1)}" fill="none" stroke="${d ? C2 : C1}" stroke-width="2.5"${d ? ' stroke-dasharray="6 4"' : ''}/>`;
  G_['srpc-shift'] = svg('Short-run Phillips curve shifts right from SRPC1 to SRPC2; LRPC is vertical', axes('Inflation rate (%)', 'Unemployment rate (%)') +
    line([0.45, 0.02], [0.45, 0.98]) + t(0.46, 0.95, 'LRPC', C1) + c(0) + c(0.2) + t(0.02, 0.9, 'SRPC1', C1) + t(0.24, 0.9, 'SRPC2', C2) + arrow([0.3, 0.45], [0.46, 0.5]) + xt(0.45, 'Un')); }
// 13. Loanable funds supply increase
G_['lf-supply'] = svg('Loanable funds market: supply shifts from S1 to S2', axes('Real interest rate (r)', 'Quantity of loanable funds') +
  line([0.1, 0.1], [0.8, 0.8]) + t(0.8, 0.82, 'S1', C1) + line([0.3, 0.1], [1.0, 0.8], C2, 1) + t(0.98, 0.82, 'S2', C2) + arrow([0.55, 0.7], [0.72, 0.7]) + line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'D', C1) +
  guide(0.5, 0.5) + dot(0.5, 0.5) + guide(0.6, 0.4) + dot(0.6, 0.4, C2) + yt(0.5, 'r1') + yt(0.4, 'r2') + xt(0.5, 'Q1') + xt(0.6, 'Q2'));
// 14. Forex: supply of dollars increases
G_['forex-supply'] = svg('Foreign exchange market for U.S. dollars: supply shifts from S1 to S2', axes('Euros per dollar', 'Quantity of dollars') +
  line([0.1, 0.1], [0.8, 0.8]) + t(0.8, 0.82, 'S$1', C1) + line([0.3, 0.1], [1.0, 0.8], C2, 1) + t(0.97, 0.82, 'S$2', C2) + arrow([0.55, 0.7], [0.72, 0.7]) + line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'D$', C1) +
  guide(0.5, 0.5) + dot(0.5, 0.5) + guide(0.6, 0.4) + dot(0.6, 0.4, C2) + yt(0.5, 'e1') + yt(0.4, 'e2') + xt(0.5, 'Q1') + xt(0.6, 'Q2'));
// 15. AD decrease from long-run equilibrium
G_['adas-decrease'] = svg('AD-AS graph: aggregate demand shifts left from AD1 to AD2', axes('Price level (PL)', 'Real GDP') +
  line([0.5, 0.02], [0.5, 0.98]) + t(0.51, 0.95, 'LRAS', C1) + line([0.1, 0.1], [0.9, 0.9]) + t(0.9, 0.92, 'SRAS', C1) + line([0.1, 0.9], [0.9, 0.1]) + t(0.9, 0.05, 'AD1', C1) +
  line([0.0, 0.8], [0.72, 0.08], C2, 1) + t(0.62, 0.05, 'AD2', C2) + arrow([0.72, 0.3], [0.58, 0.3]) + guide(0.5, 0.5) + dot(0.5, 0.5) + guide(0.4, 0.4) + dot(0.4, 0.4, C2) +
  yt(0.5, 'PL1') + yt(0.4, 'PL2') + xt(0.5, 'Y1') + xt(0.4, 'Y2'));
for (const [k, s] of Object.entries(G_)) fs.writeFileSync(path.join(out, k + '.svg'), s);
console.log(Object.keys(G_).length + ' graphs written to img/ap-macro/');
