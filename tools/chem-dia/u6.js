// Unit 6 diagrams: Thermochemistry
const { C1, C2, C3, C4, G, f, t, ln, rect, circ, path, arrow, dbl, axes, curve, poly, svg } = require('./lib');
const D = {};
// Energy level bar with label
const lvl = (x1, x2, y, lab, c = C1, size = 11.5) => ln(x1, y, x2, y, c, 3) + t((x1 + x2) / 2, y - 7, lab, { a: 'middle', size });

// Exothermic and endothermic energy diagrams
{ let b = '';
  const panel = (x, title, up) => { const yR = up ? 160 : 80, yP = up ? 80 : 160; let s = t(x + 105, 22, title, { a: 'middle', size: 12, b: true });
    s += ln(x + 20, 40, x + 20, 190, G, 1.4) + t(x + 12, 115, 'Potential energy', { a: 'middle', size: 10.5, rot: -90 });
    s += lvl(x + 34, x + 104, yR, 'reactants') + lvl(x + 120, x + 190, yP, 'products', C2) + ln(x + 104, yR, x + 120, yP, G, 1, true);
    s += dbl(x + 196, yR, x + 196, yP, up ? C2 : C3) + t(x + 196, 212, up ? 'ΔH > 0' : 'ΔH < 0', { a: 'middle', size: 12, b: true, c: up ? C2 : C3 });
    s += t(x + 105, 236, up ? 'energy absorbed from surroundings' : 'energy released to surroundings', { a: 'middle', size: 10.5, c: G });
    s += t(x + 105, 250, up ? 'surroundings cool' : 'surroundings warm', { a: 'middle', size: 10.5, c: G }); return s; };
  b += panel(10, 'Exothermic', false) + panel(250, 'Endothermic', true);
  D['exo-endo'] = svg('Energy diagrams. Exothermic: products lie below reactants, enthalpy change negative, energy released and the surroundings warm. Endothermic: products lie above reactants, enthalpy change positive, energy absorbed and the surroundings cool.', b, 480, 262); }

// Thermal equilibrium: hot metal in cool water
{ const a = axes({ x: 70, y: 40, w: 330, h: 180, xr: [0, 120], yr: [20, 100], xt: [0, 30, 60, 90, 120], yt: [20, 40, 60, 80, 100], xl: 'Time (s)', yl: 'Temperature (°C)', grid: true });
  const Tf = 25.2, M = x => Tf + (95 - Tf) * Math.exp(-x / 14), W = x => Tf - (Tf - 22) * Math.exp(-x / 14);
  let b = t(240, 22, 'Hot copper placed in cool water', { a: 'middle', size: 12, b: true }) + a.s + path(curve(M, 0, 120, a.X, a.Y), C2, 2.4) + path(curve(W, 0, 120, a.X, a.Y), C1, 2.4);
  b += t(a.X(8), a.Y(88), 'metal (50.0 g)', { size: 11, c: C2, b: true }) + t(a.X(12), a.Y(33), 'water (100.0 g)', { size: 11, c: C1, b: true }) + t(a.X(70), a.Y(Tf) - 8, 'both reach 25.2 °C', { size: 11, c: G });
  D['thermal-equilibrium'] = svg('Temperature versus time after hot copper at 95 degrees Celsius is placed in cool water at 22 degrees. The metal cools quickly and the water warms slightly until both reach the same final temperature, 25.2 degrees Celsius.', b, 440, 280); }

// Coffee-cup calorimeter
{ let b = t(220, 22, 'A coffee-cup calorimeter', { a: 'middle', size: 12, b: true });
  b += path('M140 90 L152 250 L248 250 L260 90', G, 1.6, '#f6f7f9') + path('M150 96 L160 240 L240 240 L250 96', G, 1.4, '#fff') + path('M156 150 L161 238 L239 238 L244 150 Z', 'none', 0, '#cfe0f3');
  b += rect(132, 80, 136, 12, '#e4e7eb', G, { rx: 3 });
  b += rect(214, 34, 8, 196, '#fff', G, { rx: 4 }) + circ(218, 228, 7, '#d9534f', G, 1) + ln(218, 120, 218, 222, '#d9534f', 3);
  b += path('M184 40 L184 220 M172 220 L196 220', C1, 2);
  b += ln(222, 60, 300, 60, G, 1) + t(304, 64, 'thermometer', { size: 11 });
  b += ln(184, 64, 110, 64, G, 1) + t(106, 68, 'stirrer', { a: 'end', size: 11 });
  b += ln(268, 86, 300, 92, G, 1) + t(304, 96, 'lid', { size: 11 });
  b += ln(254, 140, 300, 130, G, 1) + t(304, 126, 'two nested foam cups', { size: 11 }) + t(304, 139, '(insulation)', { size: 11 });
  b += ln(200, 200, 300, 196, G, 1) + t(304, 192, 'solution: the reaction', { size: 11 }) + t(304, 205, 'happens here', { size: 11 });
  b += t(220, 278, 'q(reaction) = −q(solution) = −m c ΔT (assuming no heat is lost)', { a: 'middle', size: 11, b: true, c: C1 });
  D['calorimeter'] = svg('A coffee-cup calorimeter: two nested foam cups with a lid, a thermometer and a stirrer, holding the solution in which the reaction occurs. The heat of reaction equals the negative of the heat gained by the solution, m c delta T, if no heat is lost.', b, 440, 292); }

// Heating curve of water (18.0 g, from -20 to 120 C)
{ const m = 18.0, ci = 2.09, cw = 4.184, cs = 2.01, fus = 6010 * m / 18.02, vap = 40700 * m / 18.02;
  const q1 = m * ci * 20, q2 = q1 + fus, q3 = q2 + m * cw * 100, q4 = q3 + vap, q5 = q4 + m * cs * 20;
  const a = axes({ x: 70, y: 40, w: 360, h: 190, xr: [0, q5 / 1000], yr: [-20, 120], xt: [0, 10, 20, 30, 40, 50, 60], yt: [-20, 0, 20, 40, 60, 80, 100, 120], xl: 'Heat added (kJ)', yl: 'Temperature (°C)', grid: true });
  const pts = [[0, -20], [q1, 0], [q2, 0], [q3, 100], [q4, 100], [q5, 120]].map(([x, y]) => [x / 1000, y]);
  let b = t(250, 22, 'Heating curve for 18.0 g (1.00 mol) of water', { a: 'middle', size: 12, b: true }) + a.s + path(poly(pts, a.X, a.Y), C1, 2.6);
  b += t(a.X(q1 / 1000) + 4, a.Y(0) + 16, 'ice melts: 6.00 kJ', { size: 10.5, c: C2 });
  b += t(a.X(q3 / 1000) + 30, a.Y(100) - 8, 'water boils: 40.7 kJ', { size: 10.5, c: C2 });
  b += t(a.X(q2 / 1000) + 44, a.Y(55), 'liquid warms', { size: 10.5, c: G }) + t(a.X(q4 / 1000) - 6, a.Y(114), 'steam', { a: 'end', size: 10.5, c: G });
  b += t(250, 284, 'Flat segments: T is constant; the energy overcomes intermolecular forces.', { a: 'middle', size: 10.5, c: G });
  D['heating-curve'] = svg('Heating curve for 1.00 mole of water from minus 20 to 120 degrees Celsius. Temperature rises while ice warms, stays at 0 degrees while ice melts (about 6.00 kilojoules), rises while liquid warms, stays at 100 degrees while water boils (about 40.7 kilojoules, the longest segment), then rises as steam warms.', b, 480, 296); }

// Bond enthalpy: break then form
{ let b = t(240, 22, 'Bond enthalpies: CH_4 + 2O_2 → CO_2 + 2H_2O(g)', { a: 'middle', size: 12, b: true });
  b += ln(40, 40, 40, 236, G, 1.4) + t(28, 140, 'Potential energy', { a: 'middle', size: 10.5, rot: -90 });
  b += lvl(60, 170, 170, 'CH_4 + 2O_2') + lvl(150, 330, 52, 'C + 4H + 4O (separated atoms)', C4) + lvl(310, 440, 218, 'CO_2 + 2H_2O', C2);
  b += arrow(76, 166, 76, 58, C2, 2) + t(84, 104, 'break bonds:', { size: 10.5, c: C2 }) + t(84, 117, '+2642 kJ', { size: 10.5, c: C2, b: true });
  b += arrow(430, 56, 430, 212, C3, 2) + t(422, 126, 'form bonds:', { a: 'end', size: 10.5, c: C3 }) + t(422, 139, '−3466 kJ', { a: 'end', size: 10.5, c: C3, b: true });
  b += dbl(250, 170, 250, 218, C1) + t(258, 200, 'ΔH ≈ −824 kJ', { size: 11.5, b: true, c: C1 });
  D['bond-enthalpy-steps'] = svg('Bond enthalpy diagram for burning methane. Breaking all reactant bonds raises the energy by 2642 kilojoules to separated atoms; forming all product bonds lowers it by 3466 kilojoules. The net enthalpy change is about minus 824 kilojoules, exothermic, because more energy is released forming bonds than is absorbed breaking them.', b, 480, 246); }

// Hess's law cycle for carbon
{ let b = t(240, 22, "Hess's law: two paths from C(s) + O_2(g) to CO_2(g)", { a: 'middle', size: 12, b: true });
  b += ln(40, 40, 40, 236, G, 1.4) + t(28, 140, 'Enthalpy', { a: 'middle', size: 10.5, rot: -90 });
  const Y = v => 60 + (-v) * 0.42; b += lvl(60, 200, Y(0), 'C(s) + O_2(g)') + lvl(250, 420, Y(-110.5), 'CO(g) + ½O_2(g)', C4) + lvl(60, 440, Y(-393.5), 'CO_2(g)', C2);
  b += dbl(120, Y(0), 120, Y(-393.5), C1) + t(128, 150, 'ΔH = −393.5 kJ', { size: 11, b: true, c: C1 }) + t(128, 164, '(one step)', { size: 10.5, c: G });
  b += ln(200, Y(0), 250, Y(-110.5), G, 1, true) + dbl(270, Y(0) + 2, 270, Y(-110.5), C4) + t(278, 80, '−110.5 kJ', { size: 11, c: C4 });
  b += dbl(360, Y(-110.5), 360, Y(-393.5), C3) + t(368, 160, '−283.0 kJ', { size: 11, c: C3 });
  b += t(240, 248, 'Same start, same finish: −110.5 + (−283.0) = −393.5 kJ', { a: 'middle', size: 11, b: true, c: C1 });
  D['hess-cycle'] = svg("Hess's law diagram. Carbon and oxygen can form carbon dioxide directly, with enthalpy change minus 393.5 kilojoules, or in two steps: to carbon monoxide, minus 110.5 kilojoules, then to carbon dioxide, minus 283.0 kilojoules. The two-step total equals the one-step value.", b, 480, 260); }

// Enthalpy of reaction from enthalpies of formation
{ let b = t(240, 22, 'ΔH°_{rxn} from enthalpies of formation', { a: 'middle', size: 12, b: true });
  b += lvl(170, 310, 200, 'elements in standard states', C4) + lvl(30, 150, 110, 'reactants') + lvl(330, 450, 70, 'products', C2);
  b += arrow(90, 114, 168, 196, C1, 1.6) + t(70, 168, '−ΣΔH°_f(reactants)', { a: 'middle', size: 10.5, c: C1 }) + t(70, 182, '(reactants → elements)', { a: 'middle', size: 10, c: G });
  b += arrow(312, 196, 386, 76, C2, 1.6) + t(404, 150, '+ΣΔH°_f(products)', { a: 'middle', size: 10.5, c: C2 }) + t(404, 164, '(elements → products)', { a: 'middle', size: 10, c: G });
  b += arrow(150, 106, 328, 72, C3, 2) + t(240, 70, 'ΔH°_{rxn}', { a: 'middle', size: 12, b: true, c: C3 });
  b += t(240, 238, 'ΔH°_{rxn} = ΣΔH°_f(products) − ΣΔH°_f(reactants)', { a: 'middle', size: 12, b: true, c: C1 });
  D['formation-path'] = svg('Why the formation equation works: any reaction can be imagined as taking the reactants apart into their elements, which reverses their formation, then building the products from the elements. The enthalpy change is the sum of products’ enthalpies of formation minus the sum of reactants’.', b, 480, 252); }

// Energy of dissolution
{ let b = t(240, 22, 'Dissolving NH_4NO_3 in water (endothermic overall)', { a: 'middle', size: 12, b: true });
  b += ln(40, 40, 40, 236, G, 1.4) + t(28, 140, 'Potential energy', { a: 'middle', size: 10.5, rot: -90 });
  b += lvl(56, 156, 210, 'solid + water') + lvl(110, 250, 120, 'ions separated', C4) + lvl(200, 330, 56, 'water molecules separated', C4) + lvl(330, 450, 180, 'hydrated ions', C2);
  b += arrow(150, 206, 158, 126, C2, 1.6) + t(64, 160, '+ (break ion–ion)', { size: 10, c: C2 });
  b += arrow(210, 116, 228, 62, C2, 1.6) + t(178, 92, '+ (break H bonds)', { a: 'end', size: 10, c: C2 });
  b += arrow(330, 60, 346, 174, C3, 1.6) + t(348, 104, '− (form ion–dipole)', { size: 10, c: C3 });
  b += dbl(460, 210, 460, 180, C1) + ln(156, 210, 466, 210, G, 1, true) + t(452, 230, 'ΔH_{soln} > 0', { a: 'end', size: 11.5, b: true, c: C1 });
  D['dissolution-energy'] = svg('Energy steps in dissolving ammonium nitrate. Separating the ions of the solid and separating water molecules both absorb energy; forming ion–dipole attractions releases energy. Here the energy released is a little less than the energy absorbed, so dissolving is endothermic overall and the solution cools.', b, 480, 246); }

module.exports = D;
