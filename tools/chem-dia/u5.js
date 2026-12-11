// Unit 5 diagrams: Kinetics
const { C1, C2, C3, C4, G, f, t, ln, rect, path, arrow, dbl, atom, axes, curve, poly, svg } = require('./lib');
const D = {};
const dot = (x, y, c = C1) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.2" fill="${c}"/>`;

// Concentration versus time for A -> 2B
{ const a = axes({ x: 70, y: 40, w: 330, h: 190, xr: [0, 60], yr: [0, 2], xt: [0, 10, 20, 30, 40, 50, 60], yt: [0, 0.5, 1, 1.5, 2], yf: v => v.toFixed(1), xl: 'Time (s)', yl: 'Concentration (M)', grid: true });
  const k = 0.04, A = x => Math.exp(-k * x), B = x => 2 * (1 - Math.exp(-k * x));
  let b = t(240, 22, 'A → 2B: concentrations over time', { a: 'middle', size: 12, b: true }) + a.s + path(curve(A, 0, 60, a.X, a.Y), C1, 2.4) + path(curve(B, 0, 60, a.X, a.Y), C2, 2.4);
  const s = -k * A(15); b += ln(a.X(3), a.Y(A(15) + s * (3 - 15)), a.X(30), a.Y(A(15) + s * 15), G, 1.4, true) + dot(a.X(15), a.Y(A(15)), G);
  b += t(a.X(60) - 4, a.Y(A(60)) - 8, '[A]', { a: 'end', size: 12, b: true, c: C1 }) + t(a.X(60) - 4, a.Y(B(60)) + 18, '[B]', { a: 'end', size: 12, b: true, c: C2 });
  b += t(a.X(21), a.Y(0.78), 'tangent slope = −instantaneous rate of A', { size: 10.5, c: G });
  D['conc-time'] = svg('Concentration versus time for A forming 2B. The concentration of A falls from 1.0 molar along a curve that levels off; the concentration of B rises toward 2.0 molar, always twice as fast as A falls. A dashed tangent at 15 seconds shows that the instantaneous rate is the slope at one moment.', b, 440, 290); }

// Integrated rate law plots for a first-order reaction
{ const k = 0.0231, ts = [0, 15, 30, 45, 60, 75, 90, 105, 120], A0 = 0.8; let b = t(240, 20, 'The same first-order data plotted three ways', { a: 'middle', size: 12, b: true });
  const P = [['[A] vs t', v => A0 * Math.exp(-k * v), [0, 0.85], 'curved'], ['ln[A] vs t', v => Math.log(A0) - k * v, [-3.2, 0], 'linear → first order'], ['1/[A] vs t', v => 1 / (A0 * Math.exp(-k * v)), [0, 22], 'curved']];
  P.forEach(([lab, fx, yr, note], i) => { const x0 = 40 + i * 152, a = axes({ x: x0, y: 40, w: 116, h: 110, xr: [0, 125], yr, xl: '', yl: '' });
    b += a.s + t(x0 + 58, 172, lab, { a: 'middle', size: 11.5, b: true }) + t(x0 + 58, 188, note, { a: 'middle', size: 10.5, c: i === 1 ? C3 : G, b: i === 1 });
    if (i === 1) b += ln(a.X(0), a.Y(fx(0)), a.X(120), a.Y(fx(120)), C3, 1.4);
    ts.forEach(v => { b += dot(a.X(v), a.Y(fx(v)), i === 1 ? C3 : C1); }); });
  D['integrated-plots'] = svg('First-order data plotted three ways. Concentration versus time and one over concentration versus time are curved; the natural log of concentration versus time is a straight line, which identifies the reaction as first order. The slope of that line is negative k.', b, 480, 200); }

// First-order half-life
{ const a = axes({ x: 70, y: 40, w: 340, h: 180, xr: [0, 150], yr: [0, 0.8], xt: [0, 30, 60, 90, 120, 150], yt: [0, 0.2, 0.4, 0.6, 0.8], yf: v => v.toFixed(1), xl: 'Time (min)', yl: '[A] (M)', grid: true });
  const k = Math.LN2 / 30, A = x => 0.8 * Math.exp(-k * x); let b = t(240, 22, 'First order: every half-life is the same length', { a: 'middle', size: 12, b: true }) + a.s + path(curve(A, 0, 150, a.X, a.Y), C1, 2.4);
  [30, 60, 90].forEach((h, i) => { b += ln(a.X(0), a.Y(A(h)), a.X(h), a.Y(A(h)), C2, 1.2, true) + ln(a.X(h), a.Y(A(h)), a.X(h), a.Y(0), C2, 1.2, true) + t(a.X(h) + 4, a.Y(A(h)) - 6, ['0.400 M', '0.200 M', '0.100 M'][i], { size: 10.5, c: C2 }); });
  b += t(a.X(105), a.Y(0.6), 't½ = 0.693/k = 30 min,', { a: 'middle', size: 11, c: G }) + t(a.X(105), a.Y(0.6) + 15, 'whatever the starting amount', { a: 'middle', size: 11, c: G });
  D['half-life'] = svg('First-order decay from 0.800 molar. The concentration halves to 0.400 at 30 minutes, 0.200 at 60 minutes and 0.100 at 90 minutes: each half-life is 30 minutes, independent of concentration.', b, 440, 280); }

// Rate versus concentration for orders 0, 1, 2
{ const a = axes({ x: 70, y: 40, w: 270, h: 170, xr: [0, 1], yr: [0, 1], xl: '[A]', yl: 'Rate' });
  let b = t(230, 22, 'How rate depends on [A] for each order', { a: 'middle', size: 12, b: true }) + a.s;
  b += path(curve(() => 0.35, 0, 1, a.X, a.Y), C3, 2.2) + path(curve(x => 0.72 * x, 0, 1, a.X, a.Y), C1, 2.2) + path(curve(x => 0.95 * x * x, 0, 1, a.X, a.Y), C2, 2.2);
  b += t(a.X(1) + 6, a.Y(0.35) + 4, 'zero order: rate = k', { size: 10.5, c: C3 }) + t(a.X(1) + 6, a.Y(0.72) + 2, 'first order:', { size: 10.5, c: C1 }) + t(a.X(1) + 6, a.Y(0.72) + 15, 'rate = k[A]', { size: 10.5, c: C1 });
  b += t(a.X(1) + 6, a.Y(0.95) - 16, 'second order:', { size: 10.5, c: C2 }) + t(a.X(1) + 6, a.Y(0.95) - 3, 'rate = k[A]^2', { size: 10.5, c: C2 });
  D['rate-vs-conc'] = svg('Rate versus concentration of A. For zero order the rate is a horizontal line; for first order a straight line through the origin; for second order an upward-curving parabola.', b, 480, 260); }

// Collision orientation: Cl + NOCl -> Cl2 + NO
{ const nocl = (x, y, flip) => { const s = flip ? -1 : 1; return ln(x - 18 * s, y, x, y, G, 2) + ln(x, y, x + 16 * s, y - 12, G, 2) + atom(x - 18 * s, y, 11, 'Cl') + atom(x, y, 10, 'N') + atom(x + 16 * s, y - 12, 9, 'O'); };
  let b = t(240, 20, 'Cl + NOCl → Cl_2 + NO: orientation matters', { a: 'middle', size: 12, b: true });
  b += rect(10, 32, 225, 140, '#f2f8f3', C3, { rx: 6 }) + rect(245, 32, 225, 140, '#fbf1ee', C2, { rx: 6 });
  b += atom(40, 100, 11, 'Cl') + arrow(54, 100, 92, 100, C3, 2) + nocl(130, 100, false) + t(122, 56, 'effective', { a: 'middle', size: 12, b: true, c: C3 });
  b += t(122, 140, 'Cl strikes the Cl end:', { a: 'middle', size: 10.5, c: G }) + t(122, 154, 'a Cl–Cl bond can form', { a: 'middle', size: 10.5, c: G });
  b += atom(275, 100, 11, 'Cl') + arrow(289, 100, 327, 100, C2, 2) + nocl(370, 100, true) + t(357, 56, 'ineffective', { a: 'middle', size: 12, b: true, c: C2 });
  b += t(357, 140, 'Cl strikes the O end:', { a: 'middle', size: 10.5, c: G }) + t(357, 154, 'it bounces off, unchanged', { a: 'middle', size: 10.5, c: G });
  b += t(240, 196, 'A collision must have enough energy AND a suitable orientation to react.', { a: 'middle', size: 11, b: true, c: C1 });
  D['collision-orientation'] = svg('Orientation in the reaction of a chlorine atom with nitrosyl chloride. Left, effective: the chlorine atom strikes the chlorine end of NOCl, so a chlorine–chlorine bond can form. Right, ineffective: it strikes the oxygen end and bounces off.', b, 480, 208); }

// Maxwell-Boltzmann energy distribution with activation energy
{ const g = (E, T) => 2 / Math.sqrt(Math.PI) * Math.pow(T, -1.5) * Math.sqrt(E) * Math.exp(-E / T), Ea = 5;
  const a = axes({ x: 60, y: 40, w: 350, h: 180, xr: [0, 8], yr: [0, 0.5], xl: 'Kinetic energy of collisions', yl: 'Fraction of collisions' });
  let b = t(240, 22, 'Higher temperature: more collisions exceed E_{a}', { a: 'middle', size: 12, b: true }) + a.s;
  const shade = (T, c) => { const pts = []; for (let E = Ea; E <= 8.001; E += 0.1) pts.push([E, g(E, T)]); return path(poly([[Ea, 0], ...pts, [8, 0]], a.X, a.Y) + ' Z', 'none', 0, c); };
  b += shade(1.6, 'rgba(180,83,42,0.28)') + shade(1, 'rgba(29,63,110,0.45)');
  b += path(curve(E => g(E, 1), 0.001, 8, a.X, a.Y), C1, 2.2) + path(curve(E => g(E, 1.6), 0.001, 8, a.X, a.Y), C2, 2.2);
  b += ln(a.X(Ea), a.Y(0), a.X(Ea), a.Y(0.42), G, 1.4, true) + t(a.X(Ea) + 4, a.Y(0.42) + 4, 'E_{a}', { size: 12, b: true });
  b += t(a.X(0.95), a.Y(0.46), 'T_1', { size: 12, b: true, c: C1 }) + t(a.X(2.6), a.Y(0.27), 'T_2 > T_1', { size: 12, b: true, c: C2 });
  b += t(a.X(6.5), a.Y(0.16), 'shaded areas: collisions', { a: 'middle', size: 10.5, c: G }) + t(a.X(6.5), a.Y(0.16) + 13, 'with energy ≥ E_{a}', { a: 'middle', size: 10.5, c: G });
  D['mb-activation'] = svg('Distribution of collision energies at two temperatures with the activation energy marked. At the higher temperature the curve is lower and broader, and the shaded area beyond the activation energy, the fraction of collisions energetic enough to react, is much larger.', b, 440, 280); }

// Energy profiles: cosine easing between key points gives zero slope at plateaus, peaks and valleys (no overshoot)
const cos = (pts, X, Y) => { let d = ''; for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; for (let j = i ? 1 : 0; j <= 24; j++) { const u = j / 24, x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * (1 - Math.cos(Math.PI * u)) / 2; d += `${d ? 'L' : 'M'}${f(X(x))} ${f(Y(y))}`; } } return d; };
const profile = (title, alt, curves, notes, w = 460, h = 290) => { const a = axes({ x: 60, y: 40, w: w - 110, h: h - 100, xr: [0, 6], yr: [0, 160], xl: 'Reaction coordinate', yl: 'Potential energy' });
  let b = t(w / 2, 22, title, { a: 'middle', size: 12, b: true }) + a.s; curves.forEach(([pts, c, dash]) => { b += path(cos(pts, a.X, a.Y), c, 2.4, 'none', dash); }); return svg(alt, b + notes(a), w, h); };
D['energy-profile'] = profile('One-step exothermic reaction', 'Energy profile for a one-step exothermic reaction. The curve rises from the reactants to a single peak, the transition state, then falls to products below the reactants. The activation energy is the rise from reactants to the peak; the enthalpy change is the drop from reactants to products.',
  [[[[0, 60], [1, 60], [2.6, 130], [4.2, 25], [6, 25]], C1]], a => {
    let s = ln(a.X(0.2), a.Y(60), a.X(5.6), a.Y(60), G, 1, true) + dbl(a.X(1.6), a.Y(60), a.X(1.6), a.Y(131), C2) + t(a.X(1.6) - 6, a.Y(97), 'E_{a}', { a: 'end', size: 12, b: true, c: C2 });
    s += dbl(a.X(5.2), a.Y(60), a.X(5.2), a.Y(25), C3) + t(a.X(5.2) + 6, a.Y(42), 'ΔH < 0', { size: 12, b: true, c: C3 });
    s += t(a.X(2.6), a.Y(130) - 10, 'transition state', { a: 'middle', size: 11 }) + t(a.X(0.5), a.Y(60) - 8, 'reactants', { a: 'middle', size: 11 }) + t(a.X(4.4), a.Y(25) - 8, 'products', { a: 'middle', size: 11 });
    return s; });
D['multistep-profile'] = profile('Two-step mechanism: step 1 is rate determining', 'Energy profile for a two-step mechanism. The curve rises to a high first peak, dips into a valley where the intermediate exists, rises to a lower second peak, then falls to products. The first step has the larger activation energy, so it is the slow, rate-determining step.',
  [[[[0, 50], [0.8, 50], [2, 130], [3, 75], [4, 100], [5.2, 20], [6, 20]], C1]], a => {
    let s = dbl(a.X(1.25), a.Y(50), a.X(1.25), a.Y(131), C2) + t(a.X(1.25) - 6, a.Y(92), 'E_{a1}', { a: 'end', size: 12, b: true, c: C2 });
    s += ln(a.X(2.6), a.Y(75), a.X(3.8), a.Y(75), G, 1, true) + dbl(a.X(3.6), a.Y(75), a.X(3.6), a.Y(98), C4) + t(a.X(3.6) - 6, a.Y(90), 'E_{a2}', { a: 'end', size: 12, b: true, c: C4 });
    s += t(a.X(3), a.Y(75) + 18, 'intermediate', { a: 'middle', size: 11 }) + t(a.X(2), a.Y(130) - 10, 'TS 1', { a: 'middle', size: 11 }) + t(a.X(4), a.Y(100) - 10, 'TS 2', { a: 'middle', size: 11 });
    s += t(a.X(0.4), a.Y(50) - 8, 'reactants', { a: 'middle', size: 11 }) + t(a.X(5.4), a.Y(20) - 8, 'products', { a: 'middle', size: 11 });
    return s; });
D['catalyst-profile'] = profile('A catalyst provides a lower-energy pathway', 'Energy profiles with and without a catalyst. The uncatalyzed path has one high peak. The catalyzed path, dashed, has two lower peaks with an intermediate between them. Both start at the same reactant energy and end at the same product energy, so the enthalpy change is unchanged.',
  [[[[0, 50], [0.8, 50], [3, 140], [5.2, 15], [6, 15]], C1], [[[0, 50], [0.8, 50], [2, 98], [3, 70], [4, 88], [5.2, 15], [6, 15]], C2, '6 4']], a => {
    let s = t(a.X(3), a.Y(140) - 10, 'uncatalyzed', { a: 'middle', size: 11, c: C1, b: true }) + t(a.X(3), a.Y(70) + 20, 'catalyzed', { a: 'middle', size: 11, c: C2, b: true });
    s += t(a.X(0.4), a.Y(50) - 8, 'reactants', { a: 'middle', size: 11 }) + t(a.X(5.4), a.Y(15) - 8, 'products', { a: 'middle', size: 11 });
    s += t(a.X(5), a.Y(130), 'Same reactants, same products,', { a: 'middle', size: 10.5, c: G }) + t(a.X(5), a.Y(130) + 13, 'same ΔH; lower E_{a}', { a: 'middle', size: 10.5, c: G });
    return s; });

module.exports = D;
