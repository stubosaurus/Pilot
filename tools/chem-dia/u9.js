// Unit 9 diagrams: Thermodynamics and Electrochemistry
const { C1, C2, C3, C4, G, t, ln, rect, circ, path, arrow, dbl, box, axes, curve, svg, frame } = require('./lib');
const D = {};
const cos = (pts, X, Y) => { let d = `M${X(pts[0][0])} ${Y(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; for (let k = 1; k <= 24; k++) { const u = k / 24, e = (1 - Math.cos(Math.PI * u)) / 2; d += ` L${X(x0 + (x1 - x0) * u).toFixed(1)} ${Y(y0 + (y1 - y0) * e).toFixed(1)}`; } } return d; };

// Entropy of solid, liquid, gas
{ let b = t(240, 22, 'Entropy increases from solid to liquid to gas', { a: 'middle', size: 12, b: true });
  const P = '#3b6fd4'; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  b += frame(20, 40, 130, 130, 'solid') + frame(175, 40, 130, 130, 'liquid') + frame(330, 40, 130, 130, 'gas');
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) b += circ(40 + i * 22, 60 + j * 22, 8, P, '#333', 0.8);
  for (let i = 0; i < 25; i++) { const x = 190 + (i % 5) * 22 + (rnd() - 0.5) * 8, y = 92 + Math.floor(i / 5) * 17 + (rnd() - 0.5) * 6; b += circ(x, y, 8, P, '#333', 0.8); }
  [[350, 60], [430, 70], [390, 100], [345, 145], [440, 150], [400, 140]].forEach(([x, y]) => { b += circ(x, y, 8, P, '#333', 0.8); });
  b += arrow(40, 214, 440, 214, C2, 2.4) + t(240, 234, 'more positions and motions available: more ways to arrange the energy', { a: 'middle', size: 11, c: C2 });
  D['entropy-states'] = svg('Particle views of a solid, with particles in a fixed grid; a liquid, with particles touching but disordered; and a gas, with a few particles far apart. Entropy increases from solid to liquid to gas because the particles have more possible positions and motions.', b, 480, 246); }

// Delta G versus T for CaCO3 decomposition
{ const dH = 178.3, dS = 0.1607, a = axes({ x: 70, y: 40, w: 340, h: 190, xr: [0, 1600], yr: [-100, 200], xt: [0, 400, 800, 1200, 1600], yt: [-100, -50, 0, 50, 100, 150, 200], xl: 'Temperature (K)', yl: 'ΔG° (kJ/mol)', grid: true });
  let b = t(250, 22, 'CaCO_3(s) → CaO(s) + CO_2(g): ΔG° = ΔH° − TΔS°', { a: 'middle', size: 12, b: true }) + a.s;
  b += ln(a.X(0), a.Y(0), a.X(1600), a.Y(0), G, 1.6) + path(curve(T => dH - T * dS, 0, 1600, a.X, a.Y), C1, 2.6);
  b += circ(a.X(dH / dS), a.Y(0), 4.5, C2, '#fff', 1.2) + t(a.X(dH / dS) + 6, a.Y(0) - 10, 'T ≈ 1110 K', { size: 11, c: C2, b: true });
  b += t(a.X(80), a.Y(186), 'ΔH° = +178.3 kJ, ΔS° = +160.7 J/K', { size: 10.5, c: G });
  b += t(a.X(700), a.Y(150), 'not favorable (ΔG° > 0)', { size: 11, c: C2 }) + t(a.X(560), a.Y(-60), 'favorable (ΔG° < 0) above 1110 K', { size: 11, c: C3 });
  D['dg-temperature'] = svg('Standard free energy change versus temperature for the decomposition of calcium carbonate, assuming constant enthalpy and entropy changes. The line falls from plus 178 kilojoules at zero kelvin and crosses zero near 1110 kelvin; above that temperature the reaction is thermodynamically favorable.', b, 480, 290); }

// Thermodynamic vs kinetic control
{ const a = { X: x => 60 + x * 3.6, Y: y => 230 - y * 1.6 };
  let b = t(240, 22, 'Favorable but slow: C(diamond) → C(graphite)', { a: 'middle', size: 12, b: true });
  b += ln(50, 40, 50, 236, G, 1.4) + t(38, 140, 'Free energy', { a: 'middle', size: 10.5, rot: -90 });
  b += path(cos([[0, 70], [12, 70], [50, 125], [88, 62], [100, 62]], a.X, a.Y), C1, 2.6);
  b += t(a.X(6), a.Y(70) + 18, 'diamond', { a: 'middle', size: 11.5, b: true }) + t(a.X(94), a.Y(62) + 18, 'graphite', { a: 'middle', size: 11.5, b: true });
  b += dbl(a.X(20), a.Y(70), a.X(20), a.Y(125), C2) + t(a.X(20) - 6, a.Y(100), 'very large E_{a}', { a: 'end', size: 11, c: C2, b: true });
  b += ln(a.X(0), a.Y(70), a.X(100), a.Y(70), G, 1, true) + t(a.X(97), a.Y(62) + 38, 'ΔG° < 0 (graphite', { a: 'end', size: 11, c: C3, b: true }) + t(a.X(97), a.Y(62) + 52, 'slightly lower)', { a: 'end', size: 11, c: C3, b: true });
  b += t(240, 228 + 6, 'Thermodynamically favorable, kinetically controlled: no observable change.', { a: 'middle', size: 11, c: C1, b: true });
  D['kinetic-control'] = svg('Free energy profile for diamond turning into graphite. Graphite lies slightly lower, so the change is thermodynamically favorable, but a very large activation energy separates them, so at room temperature the rate is negligible: the process is under kinetic control.', b, 480, 246); }

// Delta G and K
{ const a = axes({ x: 70, y: 40, w: 340, h: 190, xr: [-10, 10], yr: [-60, 60], xt: [-10, -5, 0, 5, 10], yt: [-60, -40, -20, 0, 20, 40, 60], xl: 'log K', yl: 'ΔG° at 298 K (kJ/mol)', grid: true });
  const s = 8.314 * 298 * Math.log(10) / 1000;
  let b = t(250, 22, 'ΔG° = −RT ln K at 298 K', { a: 'middle', size: 12, b: true }) + a.s + path(curve(L => -s * L, -10, 10, a.X, a.Y), C1, 2.6) + circ(a.X(0), a.Y(0), 4.5, C2, '#fff', 1.2);
  b += t(a.X(-9.5), a.Y(16), 'K < 1, ΔG° > 0:', { size: 10.5, c: C2, b: true }) + t(a.X(-9.5), a.Y(16) + 13, 'reactants favored', { size: 10.5, c: C2 });
  b += t(a.X(9.5), a.Y(-8), 'K > 1, ΔG° < 0:', { a: 'end', size: 10.5, c: C3, b: true }) + t(a.X(9.5), a.Y(-8) + 13, 'products favored', { a: 'end', size: 10.5, c: C3 });
  b += t(a.X(0) + 8, a.Y(0) - 8, 'K = 1, ΔG° = 0', { size: 10.5, c: G });
  b += t(a.X(1), a.Y(44), 'about 5.7 kJ/mol per factor of 10 in K', { size: 10.5, c: G });
  D['dg-k'] = svg('Graph of standard free energy change against log K at 298 kelvin: a straight line with negative slope passing through zero at K equal to 1. Negative free energy changes correspond to K greater than 1, positive ones to K less than 1; each factor of ten in K corresponds to about 5.7 kilojoules per mole.', b, 480, 290); }

// Coupled reactions (biochemical standard values)
{ let b = t(240, 22, 'Coupling an unfavorable step to ATP hydrolysis', { a: 'middle', size: 12, b: true });
  b += box(240, 64, 420, 32, 'glucose + phosphate → glucose 6-phosphate     ΔG°′ = +13.8 kJ/mol', { fill: '#fbefe9', s: C2 });
  b += t(240, 100, '+', { a: 'middle', size: 16, b: true });
  b += box(240, 124, 420, 32, 'ATP + H_2O → ADP + phosphate     ΔG°′ = −30.5 kJ/mol', { fill: '#eaf5ee', s: C3 });
  b += ln(40, 152, 440, 152, G, 1.4);
  b += box(240, 180, 420, 32, 'glucose + ATP → glucose 6-phosphate + ADP     ΔG°′ = −16.7 kJ/mol', { fill: '#eef3f9', s: C1, b: true });
  b += t(240, 220, 'Free energy changes add; the sum is negative, so the coupled process is favorable.', { a: 'middle', size: 11, c: G });
  D['coupled-reactions'] = svg('Coupled reactions: phosphorylating glucose has a standard free energy change of plus 13.8 kilojoules per mole, and hydrolysing ATP has minus 30.5. Adding them gives the overall reaction with minus 16.7 kilojoules per mole, which is favorable.', b, 480, 234); }

// Galvanic cell Zn/Cu
{ let b = t(240, 22, 'A galvanic cell: Zn(s) | Zn^{2+}(aq) || Cu^{2+}(aq) | Cu(s)', { a: 'middle', size: 12, b: true });
  const beaker = (x, fill) => path(`M${x} 120 L${x + 6} 270 L${x + 134} 270 L${x + 140} 120`, G, 1.8, '#fff') + path(`M${x + 2} 140 L${x + 6} 268 L${x + 134} 268 L${x + 138} 140 Z`, 'none', 0, fill);
  b += beaker(40, '#eef1f4') + beaker(300, '#d9e8f7');
  b += rect(80, 100, 18, 150, '#9aa3ad', '#333', { rx: 2 }) + rect(382, 100, 18, 150, '#c8783a', '#333', { rx: 2 });
  b += path('M89 100 L89 62 L391 62 L391 100', '#333', 1.6) + circ(240, 62, 16, '#fff', '#333', 1.4) + t(240, 67, 'V', { a: 'middle', size: 13, b: true });
  b += arrow(120, 52, 200, 52, C1, 2) + arrow(280, 52, 360, 52, C1, 2) + t(160, 46, 'e⁻', { a: 'middle', size: 11, c: C1, b: true }) + t(320, 46, 'e⁻', { a: 'middle', size: 11, c: C1, b: true });
  b += path('M150 200 L150 112 L330 112 L330 200', '#b7c0ca', 16) + t(240, 98, 'salt bridge (KNO_3)', { a: 'middle', size: 10.5, c: G });
  b += arrow(300, 130, 260, 130, C4, 1.4) + t(282, 146, 'NO_3^−', { a: 'middle', size: 9.5, c: C4 }) + arrow(180, 130, 220, 130, C2, 1.4) + t(200, 146, 'K^+', { a: 'middle', size: 9.5, c: C2 });
  b += t(110, 290, 'anode (−): oxidation', { a: 'middle', size: 11, b: true }) + t(110, 306, 'Zn → Zn^{2+} + 2e^−', { a: 'middle', size: 11 });
  b += t(370, 290, 'cathode (+): reduction', { a: 'middle', size: 11, b: true }) + t(370, 306, 'Cu^{2+} + 2e^− → Cu', { a: 'middle', size: 11 });
  b += t(110, 230, 'Zn^{2+}(aq)', { a: 'middle', size: 10.5, c: G }) + t(340, 230, 'Cu^{2+}(aq)', { a: 'middle', size: 10.5, c: G });
  b += t(240, 326, 'E°_{cell} = +0.34 V − (−0.76 V) = +1.10 V', { a: 'middle', size: 12, b: true, c: C1 });
  D['galvanic-cell'] = svg('A zinc–copper galvanic cell. Zinc metal in zinc ion solution is the anode, where zinc is oxidized; copper metal in copper(II) solution is the cathode, where copper ions are reduced. Electrons flow through the wire and voltmeter from zinc to copper. In the salt bridge, nitrate ions move toward the anode compartment and potassium ions toward the cathode compartment. The standard cell potential is 1.10 volts.', b, 480, 340); }

// Electrolytic cell: molten NaCl
{ let b = t(240, 22, 'An electrolytic cell: electrolysis of molten NaCl', { a: 'middle', size: 12, b: true });
  b += path('M120 110 L126 260 L354 260 L360 110', G, 1.8, '#fff') + path('M122 130 L126 258 L354 258 L358 130 Z', 'none', 0, '#f4ead8');
  b += rect(160, 96, 16, 140, '#9aa3ad', '#333', { rx: 2 }) + rect(304, 96, 16, 140, '#9aa3ad', '#333', { rx: 2 });
  b += path('M168 96 L168 56 L312 56 L312 96', '#333', 1.6) + rect(214, 44, 52, 24, '#fff', '#333', { rx: 3 }) + t(240, 60, 'battery', { a: 'middle', size: 10.5 });
  b += t(208, 40, '−', { a: 'middle', size: 14, b: true }) + t(272, 40, '+', { a: 'middle', size: 14, b: true });
  b += arrow(206, 74, 176, 74, C1, 1.8) + arrow(304, 74, 274, 74, C1, 1.8) + t(190, 88, 'e⁻', { a: 'middle', size: 10.5, c: C1, b: true }) + t(290, 88, 'e⁻', { a: 'middle', size: 10.5, c: C1, b: true });
  [[200, 170, 'Na⁺', '#8e6bbf'], [240, 200, 'Cl⁻', '#3fa34d'], [270, 160, 'Na⁺', '#8e6bbf'], [210, 230, 'Cl⁻', '#3fa34d'], [270, 230, 'Na⁺', '#8e6bbf'], [240, 150, 'Cl⁻', '#3fa34d']].forEach(([x, y, l, c]) => { b += circ(x, y, 11, c, '#333', 1) + t(x, y + 3.5, l, { a: 'middle', size: 9, c: '#fff', b: true }); });
  b += t(100, 160, 'cathode (−)', { a: 'end', size: 11, b: true }) + t(100, 176, 'Na⁺ + e⁻ → Na', { a: 'end', size: 11 });
  b += t(380, 160, 'anode (+)', { size: 11, b: true }) + t(380, 176, '2Cl⁻ → Cl_2 + 2e⁻', { size: 11 });
  b += t(240, 288, 'An outside source forces a nonfavorable reaction: ΔG° > 0, E°_{cell} < 0.', { a: 'middle', size: 11, c: C1, b: true });
  D['electrolytic-cell'] = svg('Electrolysis of molten sodium chloride. A battery pushes electrons into the negative electrode, the cathode, where sodium ions are reduced to sodium metal, and pulls them from the positive electrode, the anode, where chloride ions are oxidized to chlorine gas. The external source drives a reaction that is not thermodynamically favorable.', b, 480, 300); }

// Cell potential vs Q (Zn/Cu)
{ const a = axes({ x: 70, y: 40, w: 340, h: 190, xr: [-6, 6], yr: [0.9, 1.3], xt: [-6, -4, -2, 0, 2, 4, 6], yt: [0.9, 1.0, 1.1, 1.2, 1.3], yf: v => v.toFixed(1), xl: 'log Q   (Q = [Zn^{2+}] / [Cu^{2+}])', yl: 'E_{cell} (V)', grid: true });
  let b = t(250, 22, 'Zn/Cu cell: E_{cell} falls as the reaction proceeds', { a: 'middle', size: 12, b: true }) + a.s + path(curve(L => 1.10 - 0.0592 / 2 * L, -6, 6, a.X, a.Y), C1, 2.6);
  b += circ(a.X(0), a.Y(1.10), 4.5, C2, '#fff', 1.2) + t(a.X(0) + 8, a.Y(1.10) - 8, 'Q = 1: E = E° = 1.10 V', { size: 10.5, c: C2, b: true });
  b += t(a.X(-5.7), a.Y(1.0), 'Q < 1: E > E°', { size: 10.5, c: G }) + t(a.X(5.7), a.Y(1.2), 'Q > 1: E < E°', { a: 'end', size: 10.5, c: G });
  b += t(250, 300 - 6, 'E reaches 0 only when Q = K (equilibrium: a "dead" battery).', { a: 'middle', size: 10.5, c: G });
  D['cell-q'] = svg('Cell potential of the zinc–copper cell versus log Q, where Q is the zinc ion concentration over the copper ion concentration. The potential equals 1.10 volts when Q is 1, is higher when Q is less than 1 and lower when Q is greater than 1, falling slowly as the reaction proceeds; it reaches zero only at equilibrium, when Q equals K.', b, 480, 304); }

// Faraday roadmap
{ let b = t(240, 22, 'Electrolysis calculations: from current to mass', { a: 'middle', size: 12, b: true });
  const xs = [56, 176, 296, 416], labs = ['current I (A)|and time t (s)', 'charge q (C)', 'mol e⁻', 'mol metal|→ mass (g)'];
  xs.forEach((x, i) => { b += box(x, 70, 92, 44, labs[i], { size: 11, fill: i === 3 ? '#eaf5ee' : '#eef3f9', s: i === 3 ? C3 : C1 }); });
  [['q = It', 103, 129], ['÷ 96,485 C/mol', 223, 249], ['÷ e⁻ per ion (n)', 343, 369]].forEach(([l, x1, x2]) => { b += arrow(x1, 70, x2, 70, C2, 1.8) + t((x1 + x2) / 2, 112, l, { a: 'middle', size: 10.5, c: C2 }); });
  b += t(240, 146, 'Example: Cu²⁺ + 2e⁻ → Cu at 2.00 A for 30.0 min deposits 1.19 g of Cu.', { a: 'middle', size: 11, c: C1, b: true });
  D['faraday-roadmap'] = svg('Flow chart for electrolysis: current times time gives charge in coulombs; dividing by the Faraday constant, 96,485 coulombs per mole, gives moles of electrons; dividing by the electrons per ion gives moles of metal, then mass. Example: 2.00 amperes for 30.0 minutes deposits 1.19 grams of copper.', b, 480, 160); }

module.exports = D;
