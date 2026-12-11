// Unit 4 diagrams: Chemical Reactions
const { C1, C2, C3, C4, G, EL, t, ln, rect, circ, path, arrow, box, atom, svg, frame } = require('./lib');
const D = {};
const rad = d => d * Math.PI / 180;
const water = (x, y, a) => { let o = ''; [-52, 52].forEach(d => { const r = rad(a + d); o += ln(x, y, x + Math.cos(r) * 13, y + Math.sin(r) * 13, G, 1.5) + atom(x + Math.cos(r) * 13, y + Math.sin(r) * 13, 5, '', 'H'); }); return atom(x, y, 8.5, '', 'O') + o; };
const h2 = (x, y) => atom(x - 6, y, 7, 'H') + atom(x + 6, y, 7, 'H');
const o2 = (x, y) => atom(x - 8, y, 9, 'O') + atom(x + 8, y, 9, 'O');
const ion = (x, y, lab, el, r = 11) => lab.replace(/[_^{}]/g, '').length > 3 ? circ(x, y, r, EL[el][0], '#333', 1) + t(x, y + 3.5, lab, { a: 'middle', size: 9.5, c: EL[el][1] }) : atom(x, y, r, lab, el);

// Physical versus chemical change
{ let b = '';
  b += t(120, 20, 'Physical change: boiling water', { a: 'middle', size: 12, b: true }) + t(360, 20, 'Chemical change: 2H_2 + O_2 → 2H_2O', { a: 'middle', size: 12, b: true });
  b += frame(15, 34, 95, 120, 'liquid') + frame(135, 34, 95, 120, 'gas') + arrow(112, 94, 133, 94, C2, 2);
  [[36, 134, 30], [76, 134, 150], [56, 108, 80], [32, 84, 200], [84, 92, 260], [58, 62, 10]].forEach(([x, y, a]) => { b += water(x, y, a); });
  [[160, 60, 40], [205, 125, 200], [175, 135, 120]].forEach(([x, y, a]) => { b += water(x, y, a); });
  b += frame(255, 34, 95, 120, 'before') + frame(375, 34, 95, 120, 'after') + arrow(352, 94, 373, 94, C2, 2);
  b += h2(285, 62) + h2(320, 128) + o2(300, 96);
  b += water(400, 70, 70) + water(440, 120, 250);
  b += t(120, 196, 'Molecules stay intact; only the', { a: 'middle', size: 10.5, c: G }) + t(120, 209, 'distances and forces between them change', { a: 'middle', size: 10.5, c: G });
  b += t(362, 196, 'H–H and O=O bonds break; O–H bonds form.', { a: 'middle', size: 10.5, c: G }) + t(362, 209, 'Every atom is conserved in new combinations.', { a: 'middle', size: 10.5, c: G });
  D['phys-chem-change'] = svg('Physical versus chemical change. Left: boiling water; the same water molecules move from a crowded liquid to a spread-out gas. Right: two hydrogen molecules and one oxygen molecule become two water molecules; bonds break and form, and the atoms are conserved.', b, 480, 222); }

// Precipitation: AgNO3 + NaCl
{ let b = t(240, 20, 'Mixing AgNO_3(aq) and NaCl(aq)', { a: 'middle', size: 12, b: true });
  b += frame(15, 34, 120, 130, 'AgNO_3(aq)') + frame(145, 34, 120, 130, 'NaCl(aq)') + arrow(270, 99, 300, 99, C2, 2) + frame(305, 34, 160, 130, 'after mixing');
  [[40, 60], [100, 95], [55, 140]].forEach(([x, y]) => { b += ion(x, y, 'Ag^+', 'Ag'); });
  [[95, 58], [42, 102], [105, 140]].forEach(([x, y]) => { b += ion(x, y, 'NO_3^-', 'N', 15); });
  [[170, 62], [235, 100], [180, 140]].forEach(([x, y]) => { b += ion(x, y, 'Na^+', 'Na'); });
  [[232, 60], [172, 102], [238, 140]].forEach(([x, y]) => { b += ion(x, y, 'Cl^-', 'Cl'); });
  [[330, 58], [400, 62], [445, 95]].forEach(([x, y]) => { b += ion(x, y, 'Na^+', 'Na'); });
  [[365, 56], [440, 56], [335, 98]].forEach(([x, y]) => { b += ion(x, y, 'NO_3^-', 'N', 15); });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = 362 + i * 21, y = 132 + j * 21, ag = (i + j) % 2 === 0; b += ag ? ion(x, y, 'Ag^+', 'Ag', 10) : ion(x, y, 'Cl^-', 'Cl', 10); }
  b += t(240, 200, 'Ag^+ and Cl^- form solid AgCl; Na^+ and NO_3^- are spectator ions, unchanged in solution.', { a: 'middle', size: 11, c: G });
  b += t(240, 218, 'Net ionic equation: Ag^+(aq) + Cl^-(aq) → AgCl(s)', { a: 'middle', size: 12, b: true, c: C1 });
  D['precip-particles'] = svg('Particle view of mixing silver nitrate and sodium chloride solutions. Before mixing, each beaker holds separated ions. After mixing, silver and chloride ions have joined in a solid lattice at the bottom, while sodium and nitrate ions remain dissolved as spectator ions.', b, 480, 232); }

// Limiting reactant
{ let b = t(240, 20, '2H_2 + O_2 → 2H_2O: which reactant runs out?', { a: 'middle', size: 12, b: true });
  b += frame(30, 34, 170, 130, 'before') + frame(280, 34, 170, 130, 'after') + arrow(208, 99, 272, 99, C2, 2);
  [[60, 60], [150, 64], [75, 140], [165, 138]].forEach(([x, y]) => { b += h2(x, y); });
  [[110, 100], [60, 102], [160, 100]].forEach(([x, y]) => { b += o2(x, y); });
  [[310, 64, 60], [390, 60, 120], [320, 135, 250], [400, 132, 300]].forEach(([x, y, a]) => { b += water(x, y, a); });
  b += o2(365, 100) + t(365, 84, 'left over', { a: 'middle', size: 10, c: C2 });
  b += t(115, 202, '4 H_2 and 3 O_2', { a: 'middle', size: 11, c: G }) + t(365, 202, '4 H_2O and 1 O_2', { a: 'middle', size: 11, c: G });
  b += t(240, 226, '4 H_2 need only 2 O_2, so H_2 is limiting and 1 O_2 is in excess.', { a: 'middle', size: 11.5, b: true, c: C1 });
  D['limiting-reactant'] = svg('Particle diagram of a limiting reactant. Before: four hydrogen molecules and three oxygen molecules. After: four water molecules and one unreacted oxygen molecule. Hydrogen is the limiting reactant.', b, 480, 240); }

// Titration apparatus
{ let b = t(210, 20, 'A titration setup', { a: 'middle', size: 12, b: true });
  b += rect(200, 34, 20, 190, '#eef3f9', G, { sw: 1.4 }) + rect(201, 70, 18, 153, '#cfe0f3', 'none');
  for (let i = 0; i <= 10; i++) { const y = 40 + i * 17; b += ln(200, y, i % 2 ? 207 : 212, y, G, 1); if (i % 2 === 0) b += t(196, y + 4, String(i * 5), { a: 'end', size: 9, c: G }); }
  b += path('M201 70 Q210 76 219 70', C1, 1.4);
  b += rect(194, 226, 32, 8, '#9aa3ad', G, { rx: 2 }) + rect(204, 234, 12, 10, '#eef3f9', G) + ln(210, 244, 210, 256, G, 2);
  b += path('M190 262 L190 280 L150 318 L270 318 L230 280 L230 262', G, 1.6, '#fff') + path('M163 306 L257 306 L270 318 L150 318 Z', 'none', 0, '#f6cfe0');
  b += ln(240, 120, 290, 100, G, 1) + t(294, 96, 'Buret: titrant of known', { size: 11 }) + t(294, 109, 'concentration', { size: 11 });
  b += ln(228, 230, 290, 214, G, 1) + t(294, 210, 'Stopcock: add titrant', { size: 11 }) + t(294, 223, 'dropwise near the endpoint', { size: 11 });
  b += ln(262, 300, 300, 290, G, 1) + t(304, 286, 'Flask: measured volume of', { size: 11 }) + t(304, 299, 'analyte + a few drops of indicator', { size: 11 });
  b += ln(196, 73, 120, 90, G, 1) + t(12, 96, 'Read the bottom of the', { size: 11 }) + t(12, 109, 'meniscus at eye level', { size: 11 });
  b += t(12, 150, 'Volume delivered =', { size: 11, b: true }) + t(12, 163, 'final − initial reading', { size: 11 });
  D['titration-setup'] = svg('A titration setup: a buret marked from 0 to 50 milliliters holds titrant of known concentration above an Erlenmeyer flask containing a measured volume of analyte and indicator. Labels note reading the bottom of the meniscus at eye level, the stopcock, and that volume delivered equals the final minus the initial reading.', b, 470, 330); }

// Conjugate acid-base pairs
{ let b = t(240, 20, 'Proton transfer: NH_3 + H_2O ⇌ NH_4^+ + OH^-', { a: 'middle', size: 12, b: true });
  const X = [70, 175, 315, 420], lab = ['NH_3', 'H_2O', 'NH_4^+', 'OH^-'], role = ['base', 'acid', 'conjugate acid', 'conjugate base'], col = [C1, C2, C1, C2];
  X.forEach((x, i) => { b += t(x, 92, lab[i], { a: 'middle', size: 20, b: true }) + t(x, 116, role[i], { a: 'middle', size: 11, c: col[i] }); });
  b += t(122, 90, '+', { a: 'middle', size: 18 }) + t(368, 90, '+', { a: 'middle', size: 18 }) + t(245, 90, '⇌', { a: 'middle', size: 20 });
  b += path('M175 64 Q122 36 74 64', C3, 1.6) + `<polygon points="74,64 84,58 80,68" fill="${C3}"/>` + t(124, 40, 'H^+ moves', { a: 'middle', size: 11, c: C3 });
  b += path('M70 126 Q192 176 315 126', C1, 1.5, 'none', '4 3') + t(240, 186, 'Blue: NH_3 and NH_4^+ are a conjugate pair (they differ by one H^+).', { a: 'middle', size: 10.5, c: C1 });
  b += path('M175 126 Q297 198 420 126', C2, 1.5, 'none', '4 3') + t(240, 202, 'Orange: H_2O and OH^- are a conjugate pair (they differ by one H^+).', { a: 'middle', size: 10.5, c: C2 });
  D['conjugate-pairs'] = svg('Ammonia reacts with water: water donates a proton to ammonia, forming ammonium and hydroxide. Ammonia and ammonium are one conjugate pair; water and hydroxide are the other. Each pair differs by one hydrogen ion.', b, 480, 214); }

// Zinc in copper(II) sulfate
{ let b = t(240, 20, 'Zinc metal in a solution of Cu^{2+}', { a: 'middle', size: 12, b: true });
  b += rect(20, 40, 210, 170, '#eef5fb', G, { rx: 4, sw: 1.5 }) + rect(60, 30, 30, 160, '#c3c8cf', G, { sw: 1.2 }) + t(75, 205, 'Zn', { a: 'middle', size: 12, b: true });
  b += atom(98, 70, 9, 'Cu') + atom(98, 88, 9, 'Cu') + t(130, 56, 'Cu deposits', { size: 10, c: G });
  b += ion(190, 82, 'Cu^{2+}', 'Cu', 14) + arrow(176, 82, 110, 80, C2, 1.5, true);
  b += atom(98, 150, 9, 'Zn') + arrow(110, 150, 168, 160, C1, 1.5) + ion(186, 162, 'Zn^{2+}', 'Zn', 14);
  b += path('M82 145 Q70 118 82 92', C3, 1.6) + `<polygon points="82,92 77,102 87,100" fill="${C3}"/>` + t(30, 122, '2e^-', { size: 11, c: C3, b: true });
  [[150, 120], [200, 125], [140, 190], [200, 190]].forEach(([x, y]) => { b += ion(x, y, 'SO_4^{2-}', 'S', 17); });
  b += t(250, 70, 'Oxidation (electrons lost):', { size: 11.5, b: true, c: C1 }) + t(250, 88, 'Zn(s) → Zn^{2+}(aq) + 2e^-', { size: 12 });
  b += t(250, 120, 'Reduction (electrons gained):', { size: 11.5, b: true, c: C2 }) + t(250, 138, 'Cu^{2+}(aq) + 2e^- → Cu(s)', { size: 12 });
  b += t(250, 170, 'Overall:', { size: 11.5, b: true }) + t(250, 188, 'Zn(s) + Cu^{2+}(aq) → Zn^{2+}(aq) + Cu(s)', { size: 12 });
  b += t(250, 210, 'Sulfate ions are spectators.', { size: 10.5, c: G });
  D['zn-cu-redox'] = svg('A zinc strip in copper(II) sulfate solution. Zinc atoms lose two electrons and enter the solution as zinc ions; the electrons pass through the metal to copper(II) ions, which gain them and deposit as copper atoms on the strip. Sulfate ions are spectators.', b, 480, 226); }

// Stoichiometry roadmap
{ let b = t(240, 20, 'Stoichiometry roadmap: A → B', { a: 'middle', size: 12, b: true });
  const Y = 112, X = [60, 180, 300, 420];
  ['Mass of A|(g)', 'Moles of A', 'Moles of B', 'Mass of B|(g)'].forEach((s, i) => { b += box(X[i], Y, 96, 40, s, { b: i === 1 || i === 2, fill: i === 1 || i === 2 ? '#e7f2ea' : '#eef3f9', s: i === 1 || i === 2 ? C3 : C1, size: 11.5 }); });
  b += arrow(108, Y, 130, Y, C2, 1.8) + arrow(228, Y, 250, Y, C2, 1.8) + arrow(348, Y, 370, Y, C2, 1.8);
  b += t(120, Y + 34, '÷ molar mass A', { a: 'middle', size: 10, c: C2 }) + t(240, Y - 28, '× (b mol B / a mol A)', { a: 'middle', size: 10, c: C2, b: true }) + t(360, Y - 28, '× molar mass B', { a: 'middle', size: 10, c: C2 });
  b += box(120, 50, 150, 34, 'Gas or solution of A', { size: 11 }) + arrow(150, 67, 172, 90, C1, 1.4) + t(52, 82, 'n = PV/RT or n = MV', { size: 10, c: C1 });
  b += box(360, 178, 150, 34, 'Gas or solution of B', { size: 11 }) + arrow(310, 134, 336, 160, C1, 1.4) + t(346, 150, 'V = nRT/P or V = n/M', { size: 10, c: C1 });
  b += t(130, 192, 'The coefficient ratio is the only', { a: 'middle', size: 10.5, c: G }) + t(130, 205, 'bridge from one substance to another.', { a: 'middle', size: 10.5, c: G });
  D['stoich-roadmap'] = svg('Stoichiometry roadmap. Mass of A is divided by molar mass to give moles of A; moles of A times the mole ratio b over a gives moles of B; moles of B times molar mass gives mass of B. Gas or solution volumes enter or leave through n equals PV over RT or n equals M times V.', b, 480, 220); }

module.exports = D;
