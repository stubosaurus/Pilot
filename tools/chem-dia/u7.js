// Unit 7 diagrams: Equilibrium
const { C1, C2, C3, C4, G, t, ln, rect, circ, path, arrow, dbl, box, axes, curve, svg } = require('./lib');
const D = {};
const ion = (x, y, lab, fill, tc = '#fff', r = 11) => circ(x, y, r, fill, '#333', 1) + t(x, y + 3.5, lab, { a: 'middle', size: 9, c: tc, b: true });

// Approach to equilibrium: N2O4 <=> 2NO2
{ const a = axes({ x: 70, y: 40, w: 330, h: 180, xr: [0, 60], yr: [0, 0.12], xt: [0, 10, 20, 30, 40, 50, 60], yt: [0, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12], yf: v => v.toFixed(2), xl: 'Time (s)', yl: 'Concentration (M)', grid: true });
  const N = x => 0.08 + 0.02 * Math.exp(-x / 7), P = x => 0.04 * (1 - Math.exp(-x / 7));
  let b = t(240, 22, 'N_2O_4(g) ⇌ 2NO_2(g): approaching equilibrium', { a: 'middle', size: 12, b: true }) + a.s + path(curve(N, 0, 60, a.X, a.Y), C1, 2.4) + path(curve(P, 0, 60, a.X, a.Y), C2, 2.4);
  b += ln(a.X(30), a.Y(0.12), a.X(30), a.Y(0), G, 1.2, true) + t(a.X(31), a.Y(0.112), 'equilibrium: concentrations', { size: 10.5, c: G }) + t(a.X(31), a.Y(0.104), 'constant, not equal', { size: 10.5, c: G });
  b += t(a.X(50), a.Y(0.08) - 8, '[N_2O_4]', { a: 'middle', size: 11, c: C1, b: true }) + t(a.X(50), a.Y(0.04) - 8, '[NO_2]', { a: 'middle', size: 11, c: C2, b: true });
  D['eq-approach'] = svg('Concentration versus time for dinitrogen tetroxide forming nitrogen dioxide. The N2O4 concentration falls from 0.100 M and levels off at 0.080 M; the NO2 concentration rises from zero and levels off at 0.040 M. After about 30 seconds both are constant but not equal: the system is at equilibrium.', b, 440, 290); }

// Forward and reverse rates become equal
{ const a = axes({ x: 70, y: 40, w: 330, h: 180, xr: [0, 60], yr: [0, 1], xt: [0, 20, 40, 60], yt: [], xl: 'Time', yl: 'Rate', grid: false });
  const F = x => 0.4 + 0.6 * Math.exp(-x / 9), R = x => 0.4 * (1 - Math.exp(-x / 9));
  let b = t(240, 22, 'Rates at equilibrium', { a: 'middle', size: 12, b: true }) + a.s + path(curve(F, 0, 60, a.X, a.Y), C1, 2.4) + path(curve(R, 0, 60, a.X, a.Y), C2, 2.4);
  b += t(a.X(6), a.Y(0.86), 'forward rate', { size: 11, c: C1, b: true }) + t(a.X(6), a.Y(0.06), 'reverse rate', { size: 11, c: C2, b: true });
  b += t(a.X(42), a.Y(0.4) - 12, 'forward = reverse', { a: 'middle', size: 11, c: G }) + t(a.X(42), a.Y(0.4) + 20, '(dynamic equilibrium)', { a: 'middle', size: 10.5, c: G });
  D['eq-rates'] = svg('Rate versus time. The forward rate starts high and decreases as reactants are used; the reverse rate starts at zero and increases as products form. The two rates become equal and stay equal: dynamic equilibrium.', b, 440, 280); }

// Q versus K direction
{ let b = t(240, 22, 'Comparing Q with K predicts the direction of change', { a: 'middle', size: 12, b: true });
  b += ln(30, 90, 450, 90, G, 2) + ln(240, 76, 240, 104, C1, 3) + t(240, 68, 'Q = K', { a: 'middle', size: 12, b: true, c: C1 }) + t(240, 122, 'at equilibrium:', { a: 'middle', size: 10.5, c: G }) + t(240, 136, 'no net change', { a: 'middle', size: 10.5, c: G });
  b += t(120, 68, 'Q < K', { a: 'middle', size: 12, b: true, c: C3 }) + arrow(70, 90, 200, 90, C3, 2.4) + t(120, 122, 'too few products:', { a: 'middle', size: 10.5, c: C3 }) + t(120, 136, 'net forward reaction →', { a: 'middle', size: 10.5, c: C3 });
  b += t(360, 68, 'Q > K', { a: 'middle', size: 12, b: true, c: C2 }) + arrow(410, 90, 280, 90, C2, 2.4) + t(360, 122, 'too many products:', { a: 'middle', size: 10.5, c: C2 }) + t(360, 136, '← net reverse reaction', { a: 'middle', size: 10.5, c: C2 });
  D['q-k-direction'] = svg('A number line for the reaction quotient Q with K marked in the middle. When Q is less than K there are too few products and the reaction proceeds forward; when Q is greater than K it proceeds in reverse; when Q equals K the system is at equilibrium.', b, 480, 156); }

// Particle representation of equilibrium: A2 + B2 <=> 2AB
{ let b = t(220, 22, 'A_2 + B_2 ⇌ 2AB at equilibrium', { a: 'middle', size: 12, b: true }) + rect(60, 36, 220, 200, '#fbfcfe', G, { rx: 4, sw: 1.5 });
  const A = '#3b6fd4', B = '#e0533d', mol = (x, y, c1, c2, rot = 0) => { const dx = 8 * Math.cos(rot), dy = 8 * Math.sin(rot); return circ(x - dx, y - dy, 8, c1, '#333', 1) + circ(x + dx, y + dy, 8, c2, '#333', 1); };
  [[90, 66, 0], [190, 80, 1], [120, 200, 0.5], [250, 170, 2]].forEach(([x, y, r]) => { b += mol(x, y, A, A, r); });
  [[230, 60, 0.3], [90, 150, 1.2]].forEach(([x, y, r]) => { b += mol(x, y, B, B, r); });
  [[150, 60, 0.4], [120, 110, 2.2], [180, 130, 0], [240, 115, 1], [80, 106, 2.6], [170, 205, 0.2], [220, 215, 1.4], [150, 160, 2]].forEach(([x, y, r]) => { b += mol(x, y, A, B, r); });
  b += circ(304, 70, 8, A, '#333', 1) + circ(320, 70, 8, A, '#333', 1) + t(334, 74, 'A_2: 4', { size: 11 });
  b += circ(304, 100, 8, B, '#333', 1) + circ(320, 100, 8, B, '#333', 1) + t(334, 104, 'B_2: 2', { size: 11 });
  b += circ(304, 130, 8, A, '#333', 1) + circ(320, 130, 8, B, '#333', 1) + t(334, 134, 'AB: 8', { size: 11 });
  b += t(300, 176, 'K = 8^2 ÷ (4 × 2) = 8', { size: 11.5, b: true, c: C1 }) + t(300, 194, '(volume cancels: 2 mol', { size: 10.5, c: G }) + t(300, 208, 'of gas on each side)', { size: 10.5, c: G });
  D['eq-particles'] = svg('A box at equilibrium containing 4 A2 molecules, 2 B2 molecules and 8 AB molecules. The equilibrium constant is 8 squared divided by 4 times 2, which is 8; the volume cancels because there are equal numbers of gas molecules on each side.', b, 440, 252); }

// Le Chatelier: adding H2 to H2 + I2 <=> 2HI (K = 51)
{ const K = 51, h0 = 0.02188, i0 = 0.02188, hi0 = 0.15624, add = 0.0400;
  const g = y => (hi0 + 2 * y) ** 2 / ((h0 + add - y) * (i0 - y)) - K; let lo = 0, hi = i0 - 1e-9; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; } const y = lo;
  const a = axes({ x: 70, y: 40, w: 340, h: 190, xr: [0, 40], yr: [0, 0.2], xt: [0, 10, 20, 30, 40], yt: [0, 0.05, 0.10, 0.15, 0.20], yf: v => v.toFixed(2), xl: 'Time', yl: 'Concentration (M)', grid: true });
  const e = x => x < 10 ? 0 : 1 - Math.exp(-(x - 10) / 3);
  const H = x => x < 10 ? h0 : h0 + add - y * e(x), I = x => x < 10 ? i0 : i0 - y * e(x), HI = x => x < 10 ? hi0 : hi0 + 2 * y * e(x);
  let b = t(250, 22, 'Adding H_2 to H_2 + I_2 ⇌ 2HI at equilibrium', { a: 'middle', size: 12, b: true }) + a.s;
  b += path(curve(H, 0, 9.999, a.X, a.Y), C1, 2.4) + ln(a.X(10), a.Y(h0), a.X(10), a.Y(h0 + add), C1, 2.4) + path(curve(H, 10, 40, a.X, a.Y), C1, 2.4);
  b += path(curve(I, 0, 40, a.X, a.Y), C4, 2.4) + path(curve(HI, 0, 40, a.X, a.Y), C2, 2.4);
  b += t(a.X(2), a.Y(hi0) - 8, '[HI]', { size: 11, c: C2, b: true }) + t(a.X(2), a.Y(h0) - 8, '[H_2] = [I_2]', { size: 11, c: C1, b: true });
  b += t(a.X(36), a.Y(h0 + add - y) - 8, '[H_2]', { a: 'middle', size: 11, c: C1, b: true }) + t(a.X(36), a.Y(i0 - y) - 6, '[I_2]', { a: 'middle', size: 11, c: C4, b: true });
  b += t(a.X(11), a.Y(h0 + add) - 8, 'H_2 added', { size: 10.5, c: G }) + t(a.X(19), a.Y(0.125), 'shift right: [HI] rises,', { size: 10.5, c: G }) + t(a.X(19), a.Y(0.125) + 13, 'H_2 and I_2 are used up', { size: 10.5, c: G });
  D['lechat-conc'] = svg('Concentration versus time for hydrogen, iodine and hydrogen iodide at equilibrium. At time 10, hydrogen is added and its concentration jumps. The system then shifts right: hydrogen and iodine concentrations fall and hydrogen iodide rises until a new equilibrium with the same K is reached.', b, 480, 290); }

// Saturated solution: dynamic solubility equilibrium
{ let b = t(220, 22, 'A saturated solution of AgCl', { a: 'middle', size: 12, b: true });
  b += path('M90 50 L96 250 L264 250 L270 50', G, 1.8, '#fff') + path('M92 84 L96 248 L264 248 L268 84 Z', 'none', 0, '#e3eef9');
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const x = 116 + i * 16, yy = 226 + j * 14, ag = (i + j) % 2 === 0; b += circ(x, yy, 7, ag ? '#c0c6cc' : '#3fa34d', '#333', 0.8); }
  [[120, 110, 'Ag⁺'], [200, 140, 'Cl⁻'], [160, 180, 'Ag⁺'], [236, 104, 'Cl⁻'], [124, 166, 'Cl⁻'], [236, 176, 'Ag⁺']].forEach(([x, y, l]) => { b += l[0] === 'A' ? ion(x, y, l, '#c0c6cc', '#111') : ion(x, y, l, '#3fa34d'); });
  b += arrow(180, 216, 180, 196, C2, 1.8) + arrow(196, 196, 196, 216, C3, 1.8);
  b += t(290, 110, 'dissolving and', { size: 11, c: G }) + t(290, 124, 'precipitating go on', { size: 11, c: G }) + t(290, 138, 'at equal rates', { size: 11, c: G });
  b += ln(268, 232, 300, 232, G, 1) + t(304, 236, 'undissolved solid', { size: 11 });
  b += t(220, 278, 'AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)    K_{sp} = [Ag⁺][Cl⁻]', { a: 'middle', size: 12, b: true, c: C1 });
  D['saturated-solution'] = svg('A saturated solution of silver chloride: undissolved solid at the bottom and a few silver and chloride ions in solution. Ions leave and rejoin the solid at equal rates. Ksp equals the silver ion concentration times the chloride ion concentration.', b, 440, 292); }

// Common-ion effect
{ let b = t(240, 22, 'The common-ion effect: AgCl in two solutions', { a: 'middle', size: 12, b: true });
  const beaker = (x, lab, l2) => path(`M${x} 44 L${x + 6} 214 L${x + 174} 214 L${x + 180} 44`, G, 1.8, '#fff') + path(`M${x + 2} 70 L${x + 6} 212 L${x + 174} 212 L${x + 178} 70 Z`, 'none', 0, '#e3eef9') + rect(x + 30, 200, 120, 12, '#d7dbe0', G, { rx: 2 }) + t(x + 90, 236, lab, { a: 'middle', size: 11.5, b: true }) + t(x + 90, 252, l2, { a: 'middle', size: 11, c: G });
  b += beaker(30, 'pure water', 's = 1.3 × 10^{−5} M') + beaker(270, '0.10 M NaCl', 's = 1.8 × 10^{−9} M');
  [[70, 110], [150, 150]].forEach(([x, y]) => { b += ion(x, y, 'Ag⁺', '#c0c6cc', '#111'); }); [[110, 130], [180, 100]].forEach(([x, y]) => { b += ion(x, y, 'Cl⁻', '#3fa34d'); });
  [[300, 96], [350, 130], [400, 96], [430, 150], [320, 170], [380, 180], [420, 112]].forEach(([x, y]) => { b += ion(x, y, 'Cl⁻', '#3fa34d'); });
  [[324, 120], [370, 98], [406, 164], [300, 140], [440, 180], [350, 176]].forEach(([x, y]) => { b += ion(x, y, 'Na⁺', '#8e6bbf'); });
  b += t(240, 280, 'Extra Cl⁻ makes Q > K_{sp}, so the equilibrium shifts left and less AgCl dissolves.', { a: 'middle', size: 11, c: C1, b: true });
  D['common-ion'] = svg('Two beakers of solid silver chloride. In pure water the molar solubility is 1.3 times 10 to the minus 5 molar and a few silver and chloride ions are present. In 0.10 molar sodium chloride the many chloride ions push the equilibrium left, and the solubility drops to 1.8 times 10 to the minus 9 molar, with almost no silver ions in solution.', b, 480, 292); }

// pH and solubility: Mg(OH)2 in acid
{ let b = t(240, 22, 'Why Mg(OH)_2 dissolves better in acid', { a: 'middle', size: 12, b: true });
  b += box(240, 62, 330, 34, 'Mg(OH)_2(s) ⇌ Mg^{2+}(aq) + 2OH^−(aq)', { b: true });
  b += arrow(240, 80, 240, 104, G, 1.6) + box(240, 124, 330, 34, 'added H^+ removes OH^−: H^+ + OH^− → H_2O');
  b += arrow(240, 142, 240, 166, G, 1.6) + box(240, 186, 330, 34, '[OH^−] falls, so Q < K_{sp}');
  b += arrow(240, 204, 240, 228, G, 1.6) + box(240, 248, 330, 34, 'more Mg(OH)_2 dissolves (shift right)', { fill: '#eaf5ee', s: C3 });
  b += t(240, 288, 'Salts with basic anions (OH⁻, F⁻, CO₃²⁻) are more soluble at low pH; AgCl is not.', { a: 'middle', size: 10.5, c: G });
  D['solubility-ph'] = svg('Flow chart: magnesium hydroxide is in equilibrium with magnesium ions and hydroxide ions. Added acid removes hydroxide ions as water, so Q falls below Ksp and more solid dissolves. Salts whose anions are bases are more soluble at low pH; silver chloride is not, because chloride is a negligible base.', b, 480, 300); }

module.exports = D;
