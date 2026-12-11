// Unit 8 diagrams: Acids and Bases
const { C1, C2, C3, C4, G, t, ln, rect, circ, path, arrow, box, axes, curve, svg } = require('./lib');
const D = {};
const Kw = 1e-14;
// pH of a mixture by charge balance. Acid system: total C, Ka list, z0 = charge of the fully protonated form; na = [Na+], cl = [Cl-].
function pHof(C, Ka, z0, na, cl) {
  const bal = pH => { const h = 10 ** -pH; let terms = [1], d = 1, p = 1; Ka.forEach(k => { p *= k / h; terms.push(p); }); d = terms.reduce((s, v) => s + v, 0);
    const q = C * terms.reduce((s, v, i) => s + v * (z0 - i), 0) / d; return h + na + q - Kw / h - cl; };
  let lo = 0, hi = 14; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (bal(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
// Titration curve: analyte (Va mL, Ca M) with titrant Ct M; acidTitrant: HCl titrates a base system
const titr = (Va, Ca, Ka, z0, Ct, acidTitrant) => v => { const V = Va + v, C = Ca * Va / V, x = Ct * v / V; return acidTitrant ? pHof(C, Ka, z0, 0, x) : pHof(C, Ka, z0, x, 0); };
const tAxes = (xmax, xl) => axes({ x: 70, y: 40, w: 340, h: 200, xr: [0, xmax], yr: [0, 14], xt: xmax > 40 ? [0, 10, 20, 30, 40, 50] : [0, 10, 20, 30, 40], yt: [0, 2, 4, 6, 8, 10, 12, 14], xl, yl: 'pH', grid: true });
const dot = (a, x, y, c = C2) => circ(a.X(x), a.Y(y), 4, c, '#fff', 1.2);

// pH scale with typical values
{ let b = t(240, 22, 'The pH scale at 25 °C (typical values)', { a: 'middle', size: 12, b: true });
  for (let i = 0; i < 14; i++) b += rect(30 + i * 30, 76, 30, 26, `hsl(${i * 17},55%,60%)`, '#fff', { sw: 0.5 });
  for (let i = 0; i <= 14; i++) b += t(30 + i * 30, 118, String(i), { a: 'middle', size: 10.5 });
  b += t(90, 48, 'more acidic', { a: 'middle', size: 11, c: C2, b: true }) + t(240, 48, 'neutral', { a: 'middle', size: 11, c: G, b: true }) + t(400, 48, 'more basic', { a: 'middle', size: 11, c: C1, b: true });
  const am = 30 + 11.5 * 30; b += ln(am, 76, am, 64, G, 1) + t(am - 4, 66, 'household ammonia ≈ 11.5', { a: 'end', size: 10.5 });
  [[8.1, 'seawater ≈ 8.1'], [7.4, 'blood ≈ 7.4'], [7, 'pure water 7.00'], [5, 'black coffee ≈ 5'], [2.4, 'lemon juice ≈ 2.4'], [1.5, 'stomach acid ≈ 1.5']].forEach(([p, l], k) => { const x = 30 + p * 30, y = 144 + k * 17; b += ln(x, 124, x, y - 4, G, 1) + t(x + 4, y, l, { size: 10.5 }); });
  b += t(240, 266, 'Each unit is a factor of 10 in [H_3O^+]: pH 3 is 10 times as acidic as pH 4.', { a: 'middle', size: 11, b: true, c: C1 });
  D['ph-scale'] = svg('The pH scale from 0 to 14 at 25 degrees Celsius, acidic on the left and basic on the right, neutral at 7. Typical values: stomach acid about 1.5, lemon juice about 2.4, black coffee about 5, pure water 7.00, blood about 7.4, seawater about 8.1 and household ammonia about 11.5. Each pH unit is a factor of ten in hydronium ion concentration.', b, 480, 278); }

// Strong versus weak acid at the particle level
{ let b = t(240, 22, 'Strong acid versus weak acid (same concentration)', { a: 'middle', size: 12, b: true });
  const beaker = x => path(`M${x} 40 L${x + 6} 210 L${x + 174} 210 L${x + 180} 40`, G, 1.8, '#fff') + path(`M${x + 2} 58 L${x + 6} 208 L${x + 174} 208 L${x + 178} 58 Z`, 'none', 0, '#eef4fb');
  const sp = (x, y, l, c, tc = '#fff') => rect(x - 19, y - 9, 38, 18, c, '#333', { rx: 9, sw: 0.8 }) + t(x, y + 3.5, l, { a: 'middle', size: 9, b: true, c: tc });
  b += beaker(30) + beaker(270);
  [[65, 80], [165, 80], [125, 120], [65, 160], [165, 160]].forEach(([x, y]) => { b += sp(x, y, 'H₃O⁺', C2); });
  [[115, 80], [75, 120], [175, 120], [115, 160], [115, 195]].forEach(([x, y]) => { b += sp(x, y, 'Cl⁻', C3); });
  [[300, 80], [360, 90], [420, 84], [320, 130], [390, 130], [440, 170], [310, 186], [380, 186]].forEach(([x, y]) => { b += sp(x, y, 'HF', '#c9d1db', '#111'); });
  b += sp(350, 160, 'H₃O⁺', C2) + sp(432, 130, 'F⁻', C3);
  b += t(120, 234, 'HCl: ionizes completely', { a: 'middle', size: 11.5, b: true }) + t(120, 250, '[H_3O^+] = initial [HCl]', { a: 'middle', size: 11, c: G });
  b += t(360, 234, 'HF: ionizes only slightly', { a: 'middle', size: 11.5, b: true }) + t(360, 250, 'mostly HF molecules; [H_3O^+] ≪ initial [HF]', { a: 'middle', size: 11, c: G });
  D['strong-weak-acid'] = svg('Two beakers at the same acid concentration. In hydrochloric acid every HCl molecule has ionized into hydronium and chloride ions. In hydrofluoric acid most particles are intact HF molecules, with only one hydronium ion and one fluoride ion.', b, 480, 262); }

// Strong acid - strong base titration
{ const a = tAxes(50, 'Volume of 0.100 M NaOH added (mL)'), F = titr(25, 0.1, [1e6], 0, 0.1, false);
  let b = t(240, 22, '25.00 mL of 0.100 M HCl titrated with 0.100 M NaOH', { a: 'middle', size: 12, b: true }) + a.s + path(curve(F, 0, 50, a.X, a.Y, 500), C1, 2.4);
  b += dot(a, 25, 7) + t(a.X(25) + 8, a.Y(7) + 4, 'equivalence point: pH 7.00', { size: 10.5, c: C2, b: true });
  b += t(a.X(1), a.Y(1) - 8, 'pH 1.00', { size: 10.5, c: G }) + t(a.X(49), a.Y(12.4) + 18, 'excess OH⁻', { a: 'end', size: 10.5, c: G });
  D['titration-strong'] = svg('Titration curve for 25.00 milliliters of 0.100 molar hydrochloric acid with 0.100 molar sodium hydroxide. The pH starts at 1.00, rises slowly, jumps steeply near 25.00 milliliters with the equivalence point at pH 7.00, then levels off above 12 as hydroxide is in excess.', b, 480, 296); }

// Weak acid - strong base titration
{ const Ka = 1.8e-5, a = tAxes(50, 'Volume of 0.100 M NaOH added (mL)'), F = titr(25, 0.1, [Ka], 0, 0.1, false);
  let b = t(240, 22, '25.00 mL of 0.100 M CH_3COOH titrated with 0.100 M NaOH', { a: 'middle', size: 12, b: true }) + a.s;
  b += rect(a.X(2.5), a.Y(14), a.X(22.5) - a.X(2.5), a.Y(0) - a.Y(14), 'rgba(47,125,79,0.08)', 'none', { sw: 0 }) + t(a.X(12.5), a.Y(13.2), 'buffer region', { a: 'middle', size: 10.5, c: C3 });
  b += path(curve(F, 0, 50, a.X, a.Y, 500), C1, 2.4) + dot(a, 12.5, F(12.5), C3) + dot(a, 25, F(25));
  b += t(a.X(13), a.Y(3.3), 'half-equivalence:', { size: 10.5, c: C3, b: true }) + t(a.X(13), a.Y(3.3) + 13, 'pH = pK_{a} = 4.74', { size: 10.5, c: C3, b: true });
  b += t(a.X(25) + 8, a.Y(F(25)) + 4, 'equivalence: pH ' + F(25).toFixed(2), { size: 10.5, c: C2, b: true }) + t(a.X(25) + 8, a.Y(F(25)) + 18, '(A⁻ is a weak base)', { size: 10.5, c: G });
  b += t(a.X(1), a.Y(1.2), 'starts near pH 2.9', { size: 10.5, c: G });
  D['titration-weak'] = svg('Titration curve for 25.00 milliliters of 0.100 molar acetic acid with 0.100 molar sodium hydroxide. The pH starts at 2.87, rises through a gently sloped buffer region where pH equals pKa, 4.74, at 12.50 milliliters, jumps near the equivalence point at 25.00 milliliters, where the pH is 8.72 because acetate is a weak base, then levels off.', b, 480, 296); }

// Weak base - strong acid titration
{ const Kb = 1.8e-5, a = tAxes(50, 'Volume of 0.100 M HCl added (mL)'), F = titr(25, 0.1, [Kw / Kb], 1, 0.1, true);
  let b = t(240, 22, '25.00 mL of 0.100 M NH_3 titrated with 0.100 M HCl', { a: 'middle', size: 12, b: true }) + a.s + path(curve(F, 0, 50, a.X, a.Y, 500), C1, 2.4);
  b += dot(a, 12.5, F(12.5), C3) + t(a.X(12.5), a.Y(F(12.5)) + 22, 'pH = pK_{a}(NH_4^+) = 9.26', { a: 'middle', size: 10.5, c: C3, b: true });
  b += dot(a, 25, F(25)) + t(a.X(25) + 8, a.Y(F(25)) + 4, 'equivalence: pH ' + F(25).toFixed(2), { size: 10.5, c: C2, b: true }) + t(a.X(25) + 8, a.Y(F(25)) + 18, '(NH_4^+ is a weak acid)', { size: 10.5, c: G });
  b += t(a.X(1.5), a.Y(11.6), 'pH 11.13', { size: 10.5, c: G });
  D['titration-base'] = svg('Titration curve for 25.00 milliliters of 0.100 molar ammonia with 0.100 molar hydrochloric acid. The pH starts at 11.13 and falls; at the half-equivalence point it equals the pKa of ammonium, 9.26; at the equivalence point, 25.00 milliliters, it is 5.28 because ammonium is a weak acid; then it levels off near 1.', b, 480, 296); }

// Diprotic acid titration (hypothetical pKa values 3.00 and 7.00)
{ const a = tAxes(50, 'Volume of 0.100 M NaOH added (mL)'), F = titr(20, 0.1, [1e-3, 1e-7], 0, 0.1, false);
  let b = t(240, 22, '20.00 mL of 0.100 M H_2A (pK_{a1} 3.00, pK_{a2} 7.00) with 0.100 M NaOH', { a: 'middle', size: 12, b: true }) + a.s + path(curve(F, 0, 50, a.X, a.Y, 500), C1, 2.4);
  b += dot(a, 20, F(20)) + dot(a, 40, F(40)) + t(a.X(20) + 8, a.Y(F(20)) + 14, '1st equivalence', { size: 10.5, c: C2, b: true }) + t(a.X(40) - 8, a.Y(F(40)) - 10, '2nd equivalence', { a: 'end', size: 10.5, c: C2, b: true });
  b += dot(a, 10, F(10), C3) + dot(a, 30, F(30), C3) + t(a.X(10), a.Y(F(10)) - 12, 'pH ≈ pK_{a1}', { a: 'middle', size: 10.5, c: C3 }) + t(a.X(30), a.Y(F(30)) + 22, 'pH = pK_{a2}', { a: 'middle', size: 10.5, c: C3 });
  D['titration-diprotic'] = svg('Titration curve of a diprotic acid with two buffer regions and two equivalence points, at 20.00 and 40.00 milliliters of base. Halfway to the first equivalence point the pH is near pKa1, 3.00; halfway between the two equivalence points the pH equals pKa2, 7.00.', b, 480, 296); }

// Buffer action
{ let b = t(240, 22, 'How a CH_3COOH / CH_3COO^− buffer resists pH change', { a: 'middle', size: 12, b: true });
  b += box(240, 66, 250, 40, 'buffer: weak acid HA|and its conjugate base A^−', { b: true });
  b += arrow(180, 88, 110, 120, C2, 1.8) + arrow(300, 88, 370, 120, C1, 1.8);
  b += box(110, 150, 200, 44, 'add H_3O^+ (strong acid)|A^− + H_3O^+ → HA + H_2O', { fill: '#fbefe9', s: C2 }) + box(370, 150, 200, 44, 'add OH^− (strong base)|HA + OH^− → A^− + H_2O', { fill: '#eef3f9', s: C1 });
  b += t(110, 194, 'strong acid becomes weak acid', { a: 'middle', size: 10.5, c: G }) + t(370, 194, 'strong base becomes weak base', { a: 'middle', size: 10.5, c: G });
  b += t(240, 226, 'The ratio [A^−]/[HA] changes only a little, so pH changes only a little.', { a: 'middle', size: 11, b: true, c: C3 });
  D['buffer-action'] = svg('A buffer contains a weak acid and its conjugate base. Added hydronium ions react with the conjugate base to form the weak acid; added hydroxide ions react with the weak acid to form the conjugate base and water. A strong acid or base is replaced by a weak one, so the ratio of base to acid, and the pH, change only slightly.', b, 480, 240); }

// Species distribution versus pH for acetic acid
{ const pKa = 4.74, a = axes({ x: 70, y: 40, w: 340, h: 180, xr: [0, 10], yr: [0, 1], xt: [0, 2, 4, 6, 8, 10], yt: [0, 0.25, 0.5, 0.75, 1], yf: v => (v * 100) + '%', xl: 'pH', yl: 'Fraction of acid present', grid: true });
  const HA = p => 1 / (1 + 10 ** (p - pKa)), A = p => 1 - HA(p);
  let b = t(240, 22, 'Acetic acid and acetate at different pH (pK_{a} = 4.74)', { a: 'middle', size: 12, b: true }) + a.s + path(curve(HA, 0, 10, a.X, a.Y), C2, 2.4) + path(curve(A, 0, 10, a.X, a.Y), C1, 2.4);
  b += ln(a.X(pKa), a.Y(0), a.X(pKa), a.Y(1), G, 1.2, true) + t(a.X(pKa) + 4, a.Y(0.5) - 8, 'pH = pK_{a}: equal amounts', { size: 10.5, c: G });
  b += t(a.X(1), a.Y(0.92), 'CH_3COOH', { size: 11, c: C2, b: true }) + t(a.X(9), a.Y(0.92), 'CH_3COO^−', { a: 'end', size: 11, c: C1, b: true });
  b += t(a.X(0.3), a.Y(0.15), 'pH < pK_{a}: mostly HA', { size: 10.5, c: G }) + t(a.X(9.7), a.Y(0.15), 'pH > pK_{a}: mostly A^−', { a: 'end', size: 10.5, c: G });
  D['species-ph'] = svg('Fractions of acetic acid and acetate ion versus pH. Below the pKa, 4.74, the acid form dominates; above it the base form dominates; at pH equal to pKa the two are present in equal amounts.', b, 480, 280); }

module.exports = D;
