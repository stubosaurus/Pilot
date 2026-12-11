// Unit 3 diagrams: Properties of Substances and Mixtures
const { C1, C2, C3, C4, G, L, INK, f, t, ln, rect, circ, path, arrow, dbl, box, atom, axes, curve, poly, svg, frame, smooth } = require('./lib');
const D = {};
const rad = d => d * Math.PI / 180;
// Water molecule: O at (x, y); the H atoms point along angle a (degrees), 104.5° apart
const water = (x, y, a, s = 1) => { let o = ''; [-52, 52].forEach(d => { const r = rad(a + d); o += ln(x, y, x + Math.cos(r) * 13 * s, y + Math.sin(r) * 13 * s, G, 1.5) + atom(x + Math.cos(r) * 13 * s, y + Math.sin(r) * 13 * s, 5 * s, '', 'H'); }); return atom(x, y, 8.5 * s, '', 'O') + o; };
const hb = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, C4, 1.6, '3 3');

// IMF types with particle sketches
{ let b = t(230, 20, 'Intermolecular forces, from weakest to strongest (typical)', { a: 'middle', size: 12, b: true });
  const panel = (x, title, sub, body) => rect(x, 34, 104, 170, '#fbfcfe', '#d5dbe2', { rx: 6 }) + t(x + 52, 54, title, { a: 'middle', size: 11, b: true }) + body + sub.map((s, i) => t(x + 52, 168 + i * 13, s, { a: 'middle', size: 10, c: G })).join('');
  const blob = (x, y, dl, dr) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="12" fill="#eef3f9" stroke="${C1}" stroke-width="1.2"/>` + t(x - 12, y + 4, dl, { a: 'middle', size: 11, c: C2, b: true }) + t(x + 12, y + 4, dr, { a: 'middle', size: 11, c: C1, b: true });
  b += panel(10, 'London dispersion', ['temporary dipoles;', 'all molecules; grows', 'with electron count'], blob(34, 100, 'δ−', 'δ+') + blob(90, 100, 'δ−', 'δ+') + ln(56, 100, 68, 100, C4, 1.6, '2 2') + t(62, 132, 'e.g. Br₂, CH₄', { a: 'middle', size: 10 }));
  b += panel(124, 'Dipole–dipole', ['permanent dipoles', 'line up + to −', '(in addition to LDF)'], blob(148, 100, 'δ+', 'δ−') + blob(204, 100, 'δ+', 'δ−') + ln(170, 100, 182, 100, C4, 1.6, '2 2') + t(176, 132, 'e.g. HCl, CH₂O', { a: 'middle', size: 10 }));
  b += panel(238, 'Hydrogen bond', ['H on N, O or F →', 'lone pair on N, O, F', 'of another molecule'], water(266, 96, 30) + water(306, 112, 200) + hb(278, 106, 297, 110) + t(290, 140, 'e.g. H₂O, NH₃, HF', { a: 'middle', size: 10 }));
  b += panel(352, 'Ion–dipole', ['ion attracts the', 'oppositely charged', 'end of polar molecules'], atom(404, 100, 11, 'Na^+', 'Na') + water(404, 72, 270, 0.8) + water(378, 112, 150, 0.8) + water(430, 112, 30, 0.8) + t(404, 140, 'e.g. NaCl(aq)', { a: 'middle', size: 10 }));
  b += arrow(30, 222, 430, 222, G, 1.6) + t(230, 240, 'Strength generally increases → (but LDF in large molecules can exceed the others)', { a: 'middle', size: 10.5, c: G });
  D['imf-types'] = svg('Four intermolecular forces: London dispersion between temporary dipoles; dipole–dipole between permanent dipoles; hydrogen bonding between a hydrogen on nitrogen, oxygen or fluorine and a lone pair on another such atom; ion–dipole between an ion and polar water molecules. Strength generally increases in that order.', b, 460, 250); }
// Hydrogen bonding in water
{ let b = t(220, 20, 'Hydrogen bonds between water molecules', { a: 'middle', size: 12, b: true });
  const cx = 200, cy = 128, sc = 1.25, dO = 44; b += water(cx, cy, 90, sc);
  [90 - 52, 90 + 52].forEach(a => { const r = rad(a), x = cx + Math.cos(r) * dO * 1.45, y = cy + Math.sin(r) * dO * 1.45; b += water(x, y, a, sc) + hb(cx + Math.cos(r) * 17, cy + Math.sin(r) * 17, x - Math.cos(r) * 11, y - Math.sin(r) * 11); });
  [270 - 55, 270 + 55].forEach(a => { const r = rad(a), x = cx + Math.cos(r) * dO * 1.45, y = cy + Math.sin(r) * dO * 1.45, back = a + 180, hr = rad(back); b += water(x, y, back + 52, sc) + hb(x + Math.cos(hr) * 17, y + Math.sin(hr) * 17, cx - Math.cos(hr) * 11, cy - Math.sin(hr) * 11); });
  b += t(320, 116, 'dashed: hydrogen bond', { size: 11, c: C4 }) + t(320, 132, '(much weaker than the', { size: 11, c: G }) + t(320, 146, 'O–H covalent bond)', { size: 11, c: G });
  b += t(220, 228, 'Each H on one molecule is attracted to a lone pair on the O of a neighbor.', { a: 'middle', size: 11 });
  D['h-bond-water'] = svg('Five water molecules. The central molecule donates its two hydrogens to the oxygens of two molecules below it and accepts hydrogens from two molecules above it; each dashed hydrogen bond runs from a hydrogen to an oxygen lone-pair region.', b, 460, 244); }
// Boiling points of hydrides of groups 14-17 (approximate literature values, °C)
{ const A = axes({ x: 66, y: 26, w: 260, h: 210, xr: [1.4, 5.3], yr: [-180, 120], xt: [2, 3, 4, 5], yt: [-150, -100, -50, 0, 50, 100], xf: v => 'Period ' + v, yl: 'Normal boiling point (°C)', grid: true, ylx: 22 });
  const S = [['Group 16', C2, [['H₂O', 100], ['H₂S', -60], ['H₂Se', -41], ['H₂Te', -2]]], ['Group 17', C3, [['HF', 20], ['HCl', -85], ['HBr', -67], ['HI', -35]]], ['Group 15', C4, [['NH₃', -33], ['PH₃', -88], ['AsH₃', -62], ['SbH₃', -17]]], ['Group 14', C1, [['CH₄', -162], ['SiH₄', -112], ['GeH₄', -88], ['SnH₄', -52]]]];
  let b = A.s; S.forEach(([g, c, pts], k) => { b += path(poly(pts.map((p, i) => [i + 2, p[1]]), A.X, A.Y), c, 2); pts.forEach((p, i) => { b += circ(A.X(i + 2), A.Y(p[1]), 3.2, c, c); if (i === 0) b += t(A.X(2) - 6, A.Y(p[1]) + 4, p[0], { a: 'end', size: 10.5, c }); });
    b += ln(340, 60 + k * 22, 356, 60 + k * 22, c, 2) + t(362, 64 + k * 22, g, { size: 11, c }); });
  b += t(340, 170, 'H₂O, HF and NH₃ are', { size: 11 }) + t(340, 184, 'far above the trend:', { size: 11 }) + t(340, 198, 'hydrogen bonding.', { size: 11 }) + t(340, 222, 'Within each group,', { size: 11, c: G }) + t(340, 236, 'bp rises with size (LDF).', { size: 11, c: G });
  D['bp-hydrides'] = svg('Boiling points of the hydrides of groups 14 to 17 by period. Within each group the boiling point rises from period 3 to period 5 because London dispersion forces grow with molecular size. Water, hydrogen fluoride and ammonia in period 2 lie far above the trend because of hydrogen bonding; methane, with no hydrogen bonding, follows the trend.', b, 470, 290); }
// Boiling points of halogens (LDF)
{ const data = [['F₂', -188, 18], ['Cl₂', -34, 34], ['Br₂', 59, 70], ['I₂', 184, 106]]; const A = axes({ x: 70, y: 26, w: 300, h: 200, xr: [0, 4], yr: [-200, 200], yt: [-200, -100, 0, 100, 200], yl: 'Normal boiling point (°C)', grid: true, ylx: 22 });
  let b = A.s + ln(A.X(0), A.Y(0), A.X(4), A.Y(0), G, 1); data.forEach(([n, bp, e], i) => { const x = A.X(i + 0.5); b += rect(x - 22, Math.min(A.Y(bp), A.Y(0)), 44, Math.abs(A.Y(bp) - A.Y(0)), [C1, C3, C2, C4][i], 'none') + t(x, 248, n, { a: 'middle', size: 12, b: true }) + t(x, 262, e + ' electrons', { a: 'middle', size: 10, c: G }) + t(x, bp > 0 ? A.Y(bp) - 6 : A.Y(0) - 6, bp + ' °C', { a: 'middle', size: 10.5 }); });
  b += t(220, 286, 'Nonpolar molecules: more electrons → more polarizable → stronger London forces', { a: 'middle', size: 11, c: G });
  D['bp-halogens'] = svg('Boiling points of the halogens: fluorine minus 188 degrees Celsius, chlorine minus 34, bromine 59, iodine 184. Boiling point rises with the number of electrons because larger electron clouds are more polarizable and have stronger London dispersion forces.', b, 440, 300); }
// Particle views of solid, liquid, gas
{ let b = ''; const P = (x, title, pts, note) => frame(x, 30, 130, 130) + t(x + 65, 22, title, { a: 'middle', size: 12, b: true }) + pts.map(([px, py]) => circ(x + px, 30 + py, 8, '#9fc0e8', C1, 1)).join('') + note.map((s, i) => t(x + 65, 178 + i * 13, s, { a: 'middle', size: 10.5, c: G })).join('');
  const sol = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) sol.push([17 + c * 19.5, 17 + r * 19.5]);
  const liq = [[14, 120], [32, 118], [50, 121], [68, 117], [86, 120], [104, 119], [118, 106], [20, 102], [38, 100], [57, 103], [75, 99], [94, 102], [111, 88], [27, 84], [46, 83], [64, 85], [83, 82], [101, 75], [16, 66], [35, 66], [55, 67], [74, 64], [92, 60], [21, 48], [44, 49]];
  const gas = [[22, 24], [96, 20], [60, 58], [110, 74], [30, 98], [84, 112], [50, 118], [112, 116]];
  b += P(15, 'Solid', sol, ['particles touching; fixed', 'positions; vibrate only']) + P(165, 'Liquid', liq, ['particles touching; move', 'past each other; no order']) + P(315, 'Gas', gas, ['far apart; fast, random,', 'straight-line motion']);
  [[315 + 22, 54, 30, -10], [315 + 96, 50, -20, 18], [315 + 60, 88, 26, 14], [315 + 30, 128, 20, -16], [315 + 110, 104, -10, 24]].forEach(([x, y, dx, dy]) => { b += arrow(x + dx * 0.35, y + dy * 0.35, x + dx, y + dy, C2, 1.4); });
  D['phases-particles'] = svg('Particle views of three phases. Solid: particles touching in a regular array, vibrating in place. Liquid: particles still touching but disordered and moving past one another. Gas: few particles far apart, moving fast in straight lines.', b, 460, 212); }
// Gas law graphs
{ let b = ''; const sm = (x, xl, yl, title, fn, x0, x1, xr, yr, note) => { const A = axes({ x, y: 40, w: 110, h: 120, xr, yr, xl, yl, ylx: x - 14 }); return A.s + t(x + 55, 26, title, { a: 'middle', size: 12, b: true }) + path(curve(fn, x0, x1, A.X, A.Y), C1, 2.4) + (note ? t(x + 55, 216, note, { a: 'middle', size: 10.5, c: G }) : ''); };
  b += sm(40, 'Volume', 'Pressure', 'Boyle (n, T fixed)', v => 1 / v, 0.12, 1, [0, 1], [0, 9], 'P ∝ 1/V');
  b += sm(190, 'Temperature (K)', 'Volume', 'Charles (n, P fixed)', T => T, 0, 1, [0, 1], [0, 1.1], 'V ∝ T (kelvins)');
  b += sm(340, 'Moles of gas', 'Pressure', 'n vs P (V, T fixed)', n => n, 0, 1, [0, 1], [0, 1.1], 'P ∝ n');
  b += t(250, 240, 'All three follow from PV = nRT with two variables held constant.', { a: 'middle', size: 11 });
  D['gas-law-graphs'] = svg('Three graphs from the ideal gas law: pressure falls as volume rises at constant moles and temperature (a hyperbola); volume rises in proportion to kelvin temperature at constant pressure (a straight line through the origin); pressure rises in proportion to moles at constant volume and temperature.', b, 480, 254); }
// Maxwell-Boltzmann speed distributions (computed from the Maxwell distribution)
const mb = (M, T) => v => { const a = M / (2 * 8.314 * T); return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v) * 1000; };
{ const A = axes({ x: 66, y: 24, w: 330, h: 200, xr: [0, 2000], yr: [0, 2.2], xt: [0, 500, 1000, 1500, 2000], yl: 'Fraction of molecules', xl: 'Molecular speed (m/s)', ylx: 30 });
  let b = A.s; [[300, C1], [1000, C2]].forEach(([T, c]) => { const fn = mb(0.028, T); b += path(curve(fn, 0, 2000, A.X, A.Y, 200), c, 2.4); const vp = Math.sqrt(2 * 8.314 * T / 0.028); b += ln(A.X(vp), A.Y(fn(vp)), A.X(vp), A.Y(0), c, 1, true) + t(A.X(vp) + 6, A.Y(fn(vp)) - 6, `N₂ at ${T} K`, { size: 11, c, b: true }); });
  b += t(230, 290, 'Higher T: average speed and kinetic energy rise; the curve flattens and spreads. Area is the same.', { a: 'middle', size: 10.5, c: G });
  D['mb-temperature'] = svg('Maxwell–Boltzmann speed distributions for nitrogen at 300 kelvins and 1000 kelvins. The 300 kelvin curve is tall and narrow with its peak near 420 meters per second; the 1000 kelvin curve is lower and broader with its peak near 770 meters per second. The areas under both curves are equal.', b, 460, 300); }
{ const A = axes({ x: 66, y: 24, w: 330, h: 200, xr: [0, 2500], yr: [0, 2.6], xt: [0, 500, 1000, 1500, 2000, 2500], yl: 'Fraction of molecules', xl: 'Molecular speed (m/s)', ylx: 30 });
  let b = A.s; [[0.044, 'CO₂ (44 g/mol)', C4], [0.028, 'N₂ (28 g/mol)', C1], [0.004, 'He (4 g/mol)', C3]].forEach(([M, lab, c]) => { const fn = mb(M, 300); b += path(curve(fn, 0, 2500, A.X, A.Y, 220), c, 2.4); const vp = Math.sqrt(2 * 8.314 * 300 / M); b += t(A.X(vp) + 8, A.Y(fn(vp)) - 4, lab, { size: 11, c, b: true }); });
  b += t(230, 290, 'Same temperature → same average kinetic energy; lighter molecules move faster.', { a: 'middle', size: 10.5, c: G });
  D['mb-mass'] = svg('Maxwell–Boltzmann speed distributions at 300 kelvins for carbon dioxide, nitrogen and helium. Carbon dioxide has the narrowest curve at the lowest speeds; helium has a broad curve extending to the highest speeds, because at the same temperature all three have the same average kinetic energy.', b, 460, 300); }
// Real gas deviation (qualitative curves)
{ const A = axes({ x: 66, y: 24, w: 330, h: 190, xr: [0, 1000], yr: [0, 2], xt: [0, 200, 400, 600, 800, 1000], yt: [0, 0.5, 1, 1.5, 2], yl: 'PV / nRT', xl: 'Pressure (atm)', grid: true, ylx: 30 });
  let b = A.s + ln(A.X(0), A.Y(1), A.X(1000), A.Y(1), G, 2, true) + t(A.X(1000) - 4, A.Y(1) - 6, 'ideal gas', { a: 'end', size: 11, c: G });
  b += path(curve(p => 1 + 0.0005 * p, 0, 1000, A.X, A.Y), C3, 2.4) + t(A.X(170), A.Y(1.42), 'H₂-like: volume', { size: 11, c: C3 }) + t(A.X(170), A.Y(1.42) + 14, 'of particles dominates', { size: 11, c: C3 });
  b += path(curve(p => 1 - 0.0016 * p + 0.0000022 * p * p, 0, 1000, A.X, A.Y), C2, 2.4) + t(A.X(160), A.Y(0.55), 'CH₄-like: attractions', { size: 11, c: C2 }) + t(A.X(160), A.Y(0.55) + 14, 'lower P at moderate pressure', { size: 11, c: C2 });
  b += t(230, 284, 'Shapes are illustrative. Real gases behave most ideally at low pressure and high temperature.', { a: 'middle', size: 10.5, c: G });
  D['real-gas'] = svg('PV over nRT versus pressure. An ideal gas is a horizontal line at 1. A gas with strong attractions dips below 1 at moderate pressures, because attractions reduce collisions with the walls; at very high pressure every real gas rises above 1 because the particles\' own volume is no longer negligible.', b, 460, 296); }
// Partial pressure and mole fraction (particle view)
{ let b = frame(20, 36, 170, 150) + t(105, 26, 'Mixture: 6 N₂, 3 O₂, 1 Ar', { a: 'middle', size: 12, b: true });
  const pos = [[40, 60], [80, 70], [130, 56], [165, 80], [50, 110], [110, 110], [150, 140], [40, 160], [90, 160], [130, 170]];
  pos.forEach(([x, y], i) => { b += i < 6 ? atom(x, y, 9, '', 'N') + atom(x + 12, y, 9, '', 'N') : i < 9 ? atom(x, y, 9, '', 'O') + atom(x + 12, y, 9, '', 'O') : atom(x + 6, y, 10, 'Ar', 'Ar'); });
  b += t(320, 56, 'P_{total} = 2.00 atm', { a: 'middle', size: 13, b: true });
  [['N₂', 0.6, C1], ['O₂', 0.3, C2], ['Ar', 0.1, C3]].forEach(([g, x, c], i) => { const y = 82 + i * 34; b += t(230, y + 14, g, { size: 12, b: true }) + rect(262, y, 140 * x, 20, c, 'none') + t(262 + 140 * x + 6, y + 14, `X = ${x.toFixed(1)}, P = ${(2 * x).toFixed(2)} atm`, { size: 11 }); });
  b += t(320, 196, 'P_{A} = X_{A} × P_{total}; partial pressures add to P_{total}', { a: 'middle', size: 11, c: G });
  D['partial-pressure'] = svg('A container holding six nitrogen molecules, three oxygen molecules and one argon atom at a total pressure of 2.00 atmospheres. Mole fractions 0.6, 0.3 and 0.1 give partial pressures of 1.20, 0.60 and 0.20 atmospheres, which add to the total.', b, 500, 212); }
// Vapor pressure curves (Clausius-Clapeyron from normal boiling point and enthalpy of vaporization)
{ const A = axes({ x: 70, y: 24, w: 320, h: 200, xr: [0, 110], yr: [0, 1000], xt: [0, 20, 40, 60, 80, 100], yt: [0, 200, 400, 600, 760, 1000], xl: 'Temperature (°C)', yl: 'Vapor pressure (mm Hg)', grid: true, ylx: 24 });
  let b = A.s + ln(A.X(0), A.Y(760), A.X(110), A.Y(760), G, 1.3, true) + t(A.X(2), A.Y(760) - 5, '1 atm', { size: 10.5, c: G });
  [['diethyl ether', 34.6, 26.5, C2], ['ethanol', 78.4, 38.6, C3], ['water', 100, 40.7, C1]].forEach(([n, bp, H, c]) => { const fn = T => 760 * Math.exp(-H * 1000 / 8.314 * (1 / (T + 273.15) - 1 / (bp + 273.15))); let x1 = 0; while (x1 < 110 && fn(x1) < 1000) x1 += 0.5;
    b += path(curve(fn, 0, Math.min(x1, 110), A.X, A.Y), c, 2.4) + circ(A.X(bp), A.Y(760), 3.5, c, c) + t(n === 'ethanol' ? A.X(bp) - 5 : A.X(bp) + 5, n === 'ethanol' ? A.Y(760) - 7 : A.Y(760) + 16, `${n} ${bp} °C`, { size: 10.5, c, b: true, a: n === 'ethanol' ? 'end' : 'start' }); });
  b += t(230, 286, 'Weaker IMFs → higher vapor pressure → lower normal boiling point (where VP = 1 atm)', { a: 'middle', size: 10.5, c: G });
  D['vapor-pressure'] = svg('Vapor pressure versus temperature for diethyl ether, ethanol and water. Each curve rises steeply with temperature and crosses 760 millimeters of mercury at the normal boiling point: 34.6, 78.4 and 100 degrees Celsius. Ether, with the weakest intermolecular forces, has the highest vapor pressure at every temperature.', b, 460, 296); }
// Particle representation of solutions
{ let b = t(220, 20, 'Particle views of aqueous solutions (water molecules mostly omitted)', { a: 'middle', size: 12, b: true });
  b += frame(20, 36, 180, 150);
  const hyd = (x, y, cat, angs) => angs.map(a => { const r = rad(a), d = cat ? 17 : 26, wx = x + Math.cos(r) * d, wy = y + Math.sin(r) * d; return water(wx, wy, cat ? a : a + 180 + 52, 0.8); }).join('') + (cat ? atom(x, y, 9, 'Na^+', 'Na') : atom(x, y, 12, 'Cl^-', 'Cl'));
  b += hyd(66, 82, true, [45, 135, 225, 315]) + hyd(146, 136, false, [0, 90, 180, 270]) + atom(166, 62, 9, 'Na^+', 'Na') + atom(56, 158, 12, 'Cl^-', 'Cl');
  b += t(110, 204, 'NaCl(aq): separated ions, each', { a: 'middle', size: 11 }) + t(110, 218, 'surrounded by oriented water', { a: 'middle', size: 11 });
  b += frame(240, 36, 180, 150);
  [[280, 80], [370, 70], [320, 140], [280, 150], [380, 140], [330, 70]].forEach(([x, y]) => { b += `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#f3e3b4" stroke="#8a6d1d" stroke-width="1.2"/>`; });
  b += t(330, 204, 'C₁₂H₂₂O₁₁(aq): intact sucrose', { a: 'middle', size: 11 }) + t(330, 218, 'molecules; no ions', { a: 'middle', size: 11 });
  b += t(220, 244, 'Ions: H atoms of water face anions (δ+ toward −); O atoms face cations (δ− toward +).', { a: 'middle', size: 11, c: G });
  D['solution-particles'] = svg('Two particle views. Sodium chloride solution: separate sodium and chloride ions, with water molecules oriented oxygen-first toward sodium ions and hydrogen-first toward chloride ions. Sucrose solution: intact sucrose molecules and no ions.', b, 440, 258); }
// Paper chromatography
{ let b = rect(40, 30, 120, 220, '#fffdf6', G, { sw: 1.4 }) + ln(40, 220, 160, 220, G, 1, true) + t(166, 224, 'origin (start)', { size: 10.5, c: G }) + ln(40, 56, 160, 56, C1, 1, true) + t(166, 60, 'solvent front', { size: 10.5, c: C1 });
  b += `<rect x="30" y="232" width="140" height="22" fill="#d7e7f7" opacity="0.8"/>` + t(100, 270, 'solvent (mobile phase)', { a: 'middle', size: 10.5, c: G });
  b += circ(70, 220, 4, G, G) + circ(130, 220, 4, G, G);
  b += circ(70, 92, 7, C2, C2) + circ(70, 168, 7, C3, C3) + circ(130, 92, 7, C2, C2) + t(70, 214, 'mix A', { a: 'middle', size: 10 }) + t(130, 214, 'dye B', { a: 'middle', size: 10 });
  b += dbl(28, 220, 28, 168, C3, 1.2) + dbl(16, 220, 16, 56, C1, 1.2);
  b += t(200, 100, 'Mix A contains two components; one matches dye B.', { size: 11 });
  b += t(200, 126, 'R_{f} = distance of spot ÷ distance of solvent front', { size: 11, b: true });
  b += t(200, 146, 'upper spot: 128 mm ÷ 164 mm = 0.78', { size: 11 }) + t(200, 162, 'lower spot: 52 mm ÷ 164 mm = 0.32', { size: 11 });
  b += t(200, 176, 'With a nonpolar solvent and polar paper, the', { size: 11, c: G }) + t(200, 191, 'lower spot is more attracted to the paper:', { size: 11, c: G }) + t(200, 206, 'it is the more polar component.', { size: 11, c: G });
  D['chromatography'] = svg('A paper chromatogram. Mixture A separates into an upper spot with Rf 0.78 and a lower spot with Rf 0.32; dye B gives one spot level with A\'s upper spot. With a nonpolar solvent and polar paper, the lower, slower spot is the more polar component.', b, 470, 282); }
// Distillation
{ let b = t(230, 20, 'Simple distillation separates liquids by volatility', { a: 'middle', size: 12, b: true });
  b += path('M84 108 A 42 42 0 1 0 96 108 L 96 76 L 84 76 Z', G, 1.6, '#f6f8fb');
  b += `<path d="M58 150 A 32 22 0 0 0 122 150 Z" fill="#cfe0f5" opacity="0.9"/>` + t(90, 216, 'mixture boils', { a: 'middle', size: 10.5 }) + `<path d="M74 200 l8 -10 l8 10 l8 -10 l8 10" fill="none" stroke="${C2}" stroke-width="1.6"/>`;
  b += rect(84, 50, 12, 40, '#f6f8fb', G) + ln(90, 40, 90, 66, C2, 2) + t(100, 44, 'thermometer', { size: 10, c: G });
  b += path('M96 60 L 300 120', G, 14, 'none') + path('M96 60 L 300 120', '#eaf4fb', 10, 'none') + t(200, 78, 'condenser (cold water)', { a: 'middle', size: 10.5, c: C1, rot: 16 });
  b += arrow(130, 74, 180, 89, C2, 1.4) + path('M300 120 L 306 150', G, 3) + path('M280 160 L 284 210 L 330 210 L 334 160', G, 1.6, '#f6f8fb') + `<rect x="285" y="190" width="45" height="19" fill="#cfe0f5"/>` + t(307, 228, 'distillate', { a: 'middle', size: 10.5 });
  b += t(350, 150, 'The component with weaker', { size: 10.5 }) + t(350, 164, 'IMFs (higher vapor', { size: 10.5 }) + t(350, 178, 'pressure) vaporizes first,', { size: 10.5 }) + t(350, 192, 'condenses and collects.', { size: 10.5 });
  D['distillation'] = svg('Simple distillation: a heated flask of a liquid mixture connected through a water-cooled condenser to a collecting flask. The component with weaker intermolecular forces and higher vapor pressure vaporizes first and collects as the distillate.', b, 490, 240); }
// Electromagnetic spectrum and transitions
{ let b = t(240, 20, 'Spectrum regions and the transitions they cause', { a: 'middle', size: 12, b: true });
  const R = [['Microwave', 'rotation', '#dfe9f6', 30, 140], ['Infrared', 'vibration', '#f6e2d6', 140, 250], ['Visible', 'electronic', '#e6f2e2', 250, 300], ['Ultraviolet', 'electronic', '#ece3f5', 300, 410]];
  R.forEach(([n, tr, c, x0, x1]) => { b += rect(x0, 40, x1 - x0, 40, c, '#b8c2cd') + t((x0 + x1) / 2, 64, n, { a: 'middle', size: 11, b: true }) + t((x0 + x1) / 2, 98, tr, { a: 'middle', size: 11, c: G }); });
  for (let i = 0; i < 12; i++) b += rect(250 + i * 50 / 12, 40, 50 / 12 + 0.3, 6, `hsl(${280 - i * 25},70%,55%)`, 'none');
  b += arrow(40, 124, 400, 124, C2, 1.6) + t(220, 142, 'increasing frequency and photon energy; decreasing wavelength', { a: 'middle', size: 11, c: C2 });
  b += t(85, 172, 'molecules spin', { a: 'middle', size: 10.5 }) + t(195, 172, 'bonds stretch and bend', { a: 'middle', size: 10.5 }) + t(330, 172, 'electrons jump between levels', { a: 'middle', size: 10.5 });
  D['em-spectrum'] = svg('The electromagnetic spectrum from microwave to ultraviolet. Microwaves change molecular rotation, infrared changes molecular vibration, and visible and ultraviolet light cause electronic transitions. Frequency and photon energy increase toward the ultraviolet end.', b, 440, 186); }
// Energy levels: absorption and emission
{ let b = t(220, 20, 'A photon is absorbed or emitted only if its energy matches a gap', { a: 'middle', size: 12, b: true });
  const lev = [[1, 220], [2, 120], [3, 84], [4, 66]]; lev.forEach(([n, y]) => { b += ln(60, y, 380, y, INK, 1.6) + t(392, y + 4, `n = ${n}`, { size: 11 }); });
  b += t(52, 60, 'Energy', { a: 'end', size: 11, rot: -90 }) + arrow(36, 230, 36, 50, G, 1.4);
  b += arrow(130, 218, 130, 123, C1, 2.2) + t(138, 170, 'absorption:', { size: 11, c: C1 }) + t(138, 184, 'atom gains ΔE', { size: 11, c: C1 });
  b += arrow(280, 86, 280, 217, C2, 2.2) + t(288, 170, 'emission: photon', { size: 11, c: C2 }) + t(288, 184, 'carries away ΔE', { size: 11, c: C2 });
  b += t(220, 256, 'E_{photon} = hν = ΔE between levels; larger gap → higher frequency, shorter wavelength', { a: 'middle', size: 11, c: G });
  D['energy-levels'] = svg('Energy-level diagram with levels n equals 1 to 4. An upward arrow shows absorption of a photon whose energy equals the gap; a downward arrow shows emission of a photon carrying away the energy difference. Larger gaps correspond to higher frequency and shorter wavelength.', b, 440, 270); }
// Absorbance spectrum and Beer-Lambert calibration
{ const A = axes({ x: 66, y: 24, w: 320, h: 190, xr: [400, 700], yr: [0, 1], xt: [400, 450, 500, 550, 600, 650, 700], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], xl: 'Wavelength (nm)', yl: 'Absorbance', grid: true, ylx: 26 });
  const fn = w => 0.86 * Math.exp(-Math.pow((w - 630) / 38, 2)) + 0.08 * Math.exp(-Math.pow((w - 420) / 40, 2));
  let b = A.s + path(curve(fn, 400, 700, A.X, A.Y), C1, 2.4) + ln(A.X(630), A.Y(0.86), A.X(630), A.Y(0), C2, 1.2, true) + t(A.X(630) + 6, A.Y(0.86) - 4, 'λ_{max} ≈ 630 nm', { size: 11, c: C2, b: true });
  b += t(230, 286, 'A blue solution absorbs orange-red light most strongly; measure at λ_{max}.', { a: 'middle', size: 10.5, c: G });
  D['absorbance-spectrum'] = svg('Absorbance spectrum of a blue dye solution from 400 to 700 nanometers, with a single strong peak at about 630 nanometers, the wavelength of maximum absorbance.', b, 460, 296); }
{ const A = axes({ x: 70, y: 24, w: 310, h: 190, xr: [0, 50], yr: [0, 1], xt: [0, 10, 20, 30, 40, 50], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], xl: 'Concentration (μmol/L)', yl: 'Absorbance', grid: true, ylx: 26 });
  const pts = [[0, 0], [10, 0.172], [20, 0.338], [30, 0.512], [40, 0.676]];
  let b = A.s + path(curve(c => 0.0169 * c, 0, 50, A.X, A.Y), C1, 2) + pts.map(([x, y]) => circ(A.X(x), A.Y(y), 4, C1, C1)).join('');
  const u = 0.420 / 0.0169; b += ln(A.X(0), A.Y(0.42), A.X(u), A.Y(0.42), C2, 1.3, true) + ln(A.X(u), A.Y(0.42), A.X(u), A.Y(0), C2, 1.3, true) + circ(A.X(u), A.Y(0.42), 5, '#fff', C2, 2) + t(A.X(u) + 8, A.Y(0.42) + 16, 'unknown: A = 0.420', { size: 11, c: C2, b: true }) + t(A.X(u) + 8, A.Y(0.42) + 30, '→ c ≈ 24.9 μmol/L', { size: 11, c: C2 });
  b += t(A.X(30), A.Y(0.85), 'best-fit line: A = 0.0169 c', { size: 11, c: C1 });
  b += t(230, 286, 'Beer–Lambert law, A = εbc: with b and λ fixed, A is proportional to c.', { a: 'middle', size: 10.5, c: G });
  D['beer-calibration'] = svg('A Beer–Lambert calibration curve: absorbance of standards at 0, 10, 20, 30 and 40 micromoles per liter lies on a straight line through the origin with slope 0.0169. An unknown with absorbance 0.420 corresponds to about 24.9 micromoles per liter.', b, 460, 296); }
module.exports = D;
