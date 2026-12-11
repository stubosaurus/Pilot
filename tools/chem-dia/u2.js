// Unit 2 diagrams: Compound Structure and Properties
const { C1, C2, C3, C4, G, INK, f, t, ln, rect, circ, path, arrow, dbl, box, atom, axes, curve, svg, frame } = require('./lib');
const D = {};
// Morse-type potential energy curves (shape illustrative; minima at measured bond lengths and bond energies)
const morse = (De, re, a) => r => De * (Math.pow(1 - Math.exp(-a * (r - re)), 2) - 1);
{ const A = axes({ x: 70, y: 24, w: 340, h: 200, xr: [0, 300], yr: [-500, 300], xt: [0, 50, 100, 150, 200, 250, 300], yt: [-400, -200, 0, 200], xl: 'Internuclear distance (pm)', yl: 'Potential energy (kJ/mol)', grid: true, ylx: 22 });
  let b = A.s + ln(A.X(0), A.Y(0), A.X(300), A.Y(0), G, 1, true);
  b += path(curve(morse(436, 74, 0.0194), 42, 300, A.X, A.Y), C1, 2.5);
  b += ln(A.X(74), A.Y(-436), A.X(74), A.Y(-500), C2, 1.2, true) + t(A.X(74) + 4, A.Y(-470), 'bond length 74 pm', { size: 11, c: C2 });
  b += dbl(A.X(160), A.Y(0) - 1, A.X(160), A.Y(-436) + 1, C3) + ln(A.X(74), A.Y(-436), A.X(170), A.Y(-436), C3, 1, true) + t(A.X(166), A.Y(-218), 'bond energy', { size: 11, c: C3 }) + t(A.X(166), A.Y(-218) + 14, '436 kJ/mol', { size: 11, c: C3 });
  b += t(A.X(48), A.Y(240), 'repulsion of nuclei', { size: 11, c: G }) + t(A.X(210), A.Y(40), 'atoms far apart: PE → 0', { size: 11, c: G, a: 'middle' });
  D['pe-h2'] = svg('Potential energy of two hydrogen atoms versus internuclear distance. Energy falls to a minimum of minus 436 kilojoules per mole at 74 picometers, the bond length, then rises steeply at shorter distances because the nuclei repel.', b, 440, 290); }
{ const A = axes({ x: 70, y: 24, w: 340, h: 200, xr: [50, 300], yr: [-900, 300], xt: [50, 100, 150, 200, 250, 300], yt: [-800, -600, -400, -200, 0, 200], xl: 'Carbon–carbon distance (pm)', yl: 'Potential energy (kJ/mol)', grid: true, ylx: 22 });
  let b = A.s; [[345, 154, 0.019, C1, 'C–C single'], [611, 134, 0.020, C3, 'C=C double'], [837, 120, 0.021, C2, 'C≡C triple']].forEach(([De, re, a, c, lab], i) => {
    b += path(curve(morse(De, re, a), re - 34 + i * 2, 300, A.X, A.Y), c, 2.4) + circ(A.X(re), A.Y(-De), 3, c, c) + t(A.X(re) + 8, A.Y(-De) + 4, `${lab}: ${re} pm, ${De} kJ/mol`, { size: 11, c }); });
  b += t(240, 280, 'Higher bond order → shorter, stronger bond (average values)', { a: 'middle', size: 11, c: G });
  D['pe-bond-order'] = svg('Potential energy curves for carbon–carbon single, double and triple bonds. The triple bond has the shortest bond length, 120 picometers, and the deepest minimum, about 837 kilojoules per mole; the double bond 134 picometers and 611; the single bond 154 picometers and 345.', b, 440, 290); }
// Bond-type continuum by electronegativity difference (Pauling values)
{ let b = ''; const X = d => 40 + d / 3.2 * 360;
  for (let i = 0; i < 64; i++) { const d = i * 0.05; const k = d / 3.2; b += rect(X(d), 70, 360 / 64 + 0.6, 26, `rgb(${Math.round(232 - 60 * k)},${Math.round(238 - 150 * k)},${Math.round(246 - 190 * k)})`, 'none', { sw: 0 }); }
  b += rect(40, 70, 360, 26, 'none', G, { sw: 1.2 });
  [0, 0.5, 1, 1.5, 2, 2.5, 3].forEach(d => { b += ln(X(d), 96, X(d), 102, G, 1.2) + t(X(d), 116, d.toFixed(1), { a: 'middle', size: 11 }); });
  b += t(220, 136, 'Electronegativity difference (Pauling scale)', { a: 'middle', size: 12 });
  b += t(X(0.2), 60, 'nonpolar covalent', { a: 'middle', size: 11, b: true, c: C1 }) + t(X(1.25), 60, 'polar covalent', { a: 'middle', size: 11, b: true, c: C4 }) + t(X(2.75), 60, 'mostly ionic', { a: 'middle', size: 11, b: true, c: C2 });
  [[0, 'H–H', 0], [0.35, 'C–H', 1], [0.96, 'H–Cl', 0], [1.78, 'H–F', 1], [2.23, 'Na–Cl', 0], [3.05, 'Na–F', 1]].forEach(([d, lab, row]) => { const y = 160 + row * 34; b += ln(X(d), 98, X(d), y - 12, C1, 1, true) + t(X(d), y, `${lab} (${d.toFixed(2)})`, { a: d > 2.9 ? 'end' : 'middle', size: 11 }); });
  b += t(220, 236, 'There is no sharp boundary: bonds become gradually more ionic as the difference grows.', { a: 'middle', size: 11, c: G });
  b += t(220, 252, 'Metal–nonmetal compounds are usually ionic; properties decide in borderline cases.', { a: 'middle', size: 11, c: G });
  b += t(220, 30, 'Bond character is a continuum', { a: 'middle', size: 13, b: true });
  D['bond-continuum'] = svg('Bond type continuum: electronegativity difference from 0 to 3.2. H–H at 0 and C–H at 0.35 are nonpolar covalent; H–Cl at 0.96 and H–F at 1.78 are polar covalent; Na–Cl at 2.23 and Na–F at 3.05 are mostly ionic.', b, 440, 270); }
// Ionic lattice and why ionic solids are brittle
{ let b = ''; const grid = (x0, y0, shift) => { let s = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const plus = (r + c) % 2 === 0, x = x0 + c * 34 + (r >= 2 ? shift : 0), y = y0 + r * 34;
    s += plus ? atom(x, y, 10, 'Na^+', 'Na') : atom(x, y, 15, 'Cl^-', 'Cl'); } return s; };
  b += t(110, 26, 'Ions in a lattice', { a: 'middle', size: 12, b: true }) + grid(42, 56, 0);
  b += t(110, 200, 'Each ion is surrounded by', { a: 'middle', size: 11 }) + t(110, 214, 'oppositely charged neighbors', { a: 'middle', size: 11 });
  b += t(320, 26, 'After a layer shifts', { a: 'middle', size: 12, b: true }) + grid(238, 56, 34);
  b += arrow(232, 140, 268, 140, C2, 2) + t(320, 200, 'Like charges line up and repel:', { a: 'middle', size: 11 }) + t(320, 214, 'the crystal cleaves (brittle)', { a: 'middle', size: 11 });
  for (let c = 1; c < 5; c++) b += `<line x1="${238 + c * 34}" y1="${56 + 34 + 8}" x2="${238 + c * 34}" y2="${56 + 68 - 8}" stroke="${C2}" stroke-width="2"/>`;
  b += ln(212, 40, 212, 220, '#d5dbe2', 1);
  D['ionic-lattice'] = svg('Two-dimensional model of an ionic lattice of small sodium cations and larger chloride anions alternating in rows. When the bottom two rows shift by one ion, ions of like charge line up and repel, so the crystal cleaves: ionic solids are brittle.', b, 440, 232); }
// Metallic bonding and alloys
{ let b = frame(20, 40, 190, 150); const cat = (x, y, r = 14, el = 'Cu', lab = '+') => atom(x, y, r, lab, el);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) b += cat(44 + c * 36, 62 + r * 36);
  [[0, 0], [1, 1], [2, 0], [3, 2], [0, 2], [2, 1], [1, 2], [3, 0], [0, 1], [3, 1], [1, 0], [2, 2]].forEach(([c, r]) => { b += circ(62 + c * 36, 80 + r * 36, 3.2, C2, C2); });
  b += t(115, 28, 'Metal: cations in a sea of electrons', { a: 'middle', size: 12, b: true }) + t(115, 210, 'Delocalized electrons (orange) move', { a: 'middle', size: 11 }) + t(115, 224, 'freely: conductivity, malleability', { a: 'middle', size: 11 });
  D['metal-sea'] = svg('A metal modeled as a lattice of copper cations surrounded by a sea of delocalized valence electrons that move freely through the solid.', b, 230, 236); }
{ let b = frame(20, 40, 190, 150);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const zn = [[0, 3], [1, 1], [2, 4], [3, 2], [2, 0]].some(([a, d]) => a === r && d === c); b += atom(44 + c * 36, 62 + r * 36, zn ? 15 : 14, zn ? 'Zn' : 'Cu', zn ? 'Zn' : 'Cu'); }
  b += t(115, 28, 'Substitutional alloy (brass)', { a: 'middle', size: 12, b: true }) + t(115, 210, 'Zn atoms of similar size replace', { a: 'middle', size: 11 }) + t(115, 224, 'some Cu atoms in the lattice', { a: 'middle', size: 11 });
  b += frame(240, 40, 190, 150);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) b += atom(264 + c * 36, 62 + r * 36, 14, 'Fe', 'Fe');
  [[282, 80], [318, 116], [354, 152], [390, 80], [282, 152]].forEach(([x, y]) => { b += atom(x, y, 6, '', 'C'); });
  b += t(335, 28, 'Interstitial alloy (steel)', { a: 'middle', size: 12, b: true }) + t(335, 210, 'Much smaller C atoms sit in', { a: 'middle', size: 11 }) + t(335, 224, 'the holes between Fe atoms', { a: 'middle', size: 11 });
  D['alloys'] = svg('Two kinds of alloy. Substitutional, brass: zinc atoms of similar size take the place of some copper atoms. Interstitial, steel: much smaller carbon atoms occupy the spaces between iron atoms.', b, 450, 236); }
// Lewis structure helper. atoms: [x, y, label, lone-pair sides 'nsew', formal charge]; bonds: [i, j, order]
const lew = (atoms, bonds, o = {}) => { let s = ''; const sz = o.size || 18;
  bonds.forEach(([i, j, n]) => { const [x1, y1] = atoms[i], [x2, y2] = atoms[j], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, gap = 13;
    for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 5; s += ln(x1 + ux * gap + px * off, y1 + uy * gap + py * off, x2 - ux * gap + px * off, y2 - uy * gap + py * off, INK, 1.6); } });
  atoms.forEach(([x, y, lab, lp = '', fc]) => { s += t(x, y + sz * 0.36, lab, { a: 'middle', size: sz, c: INK });
    const d = { n: [0, -15, 1, 0], s: [0, 15, 1, 0], e: [14, 0, 0, 1], w: [-14, 0, 0, 1] };
    for (const k of lp) { const [ox, oy, hx, hy] = d[k]; s += circ(x + ox + hx * 3.5, y + oy + hy * 3.5, 1.8, INK, INK, 0.5) + circ(x + ox - hx * 3.5, y + oy - hy * 3.5, 1.8, INK, INK, 0.5); }
    if (fc) s += t(x + 12, y - 12, fc, { size: 11, c: fc[0] === '0' ? G : C2, b: true }); });
  return s; };
{ let b = t(80, 26, 'H₂O', { a: 'middle', size: 13, b: true }) + lew([[80, 80, 'O', 'nw'], [52, 112, 'H'], [108, 112, 'H']], [[0, 1, 1], [0, 2, 1]]);
  b += t(80, 160, '8 valence e⁻', { a: 'middle', size: 11, c: G });
  b += t(220, 26, 'CO₂', { a: 'middle', size: 13, b: true }) + lew([[180, 90, 'O', 'ns'], [220, 90, 'C'], [260, 90, 'O', 'ns']], [[0, 1, 2], [1, 2, 2]]);
  b += t(220, 160, '16 valence e⁻', { a: 'middle', size: 11, c: G });
  b += t(360, 26, 'NH₄⁺', { a: 'middle', size: 13, b: true }) + lew([[360, 90, 'N'], [360, 56, 'H'], [326, 90, 'H'], [394, 90, 'H'], [360, 124, 'H']], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
  b += t(406, 60, '+', { size: 16, c: C2, b: true }) + path('M318 46 L312 46 L312 134 L318 134', INK, 1.2) + path('M402 46 L408 46 L408 134 L402 134', INK, 1.2);
  b += t(360, 160, '8 valence e⁻ (5 + 4 − 1)', { a: 'middle', size: 11, c: G });
  b += t(80, 200, 'HCN', { a: 'middle', size: 13, b: true }) + lew([[40, 262, 'H'], [80, 262, 'C'], [120, 262, 'N', 'e']], [[0, 1, 1], [1, 2, 3]]);
  b += t(80, 304, '10 valence e⁻', { a: 'middle', size: 11, c: G });
  b += t(220, 200, 'BF₃ (incomplete octet)', { a: 'middle', size: 13, b: true }) + lew([[220, 266, 'B'], [220, 234, 'F', 'new'], [186, 282, 'F', 'wsn'], [254, 282, 'F', 'esn']], [[0, 1, 1], [0, 2, 1], [0, 3, 1]], { size: 16 });
  b += t(220, 314, '24 valence e⁻; B has only 6', { a: 'middle', size: 11, c: G });
  b += t(360, 200, 'SF₄ (expanded octet)', { a: 'middle', size: 13, b: true }) + lew([[360, 252, 'S', 'n'], [322, 252, 'F', 'nsw'], [398, 252, 'F', 'nse'], [336, 286, 'F', 'wse'], [384, 286, 'F', 'wse']], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], { size: 16 });
  b += t(360, 314, '34 valence e⁻; S has 10', { a: 'middle', size: 11, c: G });
  D['lewis-examples'] = svg('Lewis diagrams: water with two lone pairs on oxygen; carbon dioxide with two carbon–oxygen double bonds; the ammonium ion in brackets with a positive charge; hydrogen cyanide with a carbon–nitrogen triple bond; boron trifluoride with only six electrons around boron; and an expanded-octet example.', b, 440, 326); }
// Resonance in nitrate and formal charge in CO2
{ let b = ''; const no3 = (cx, dbl) => { const P = [[cx, 66], [cx - 36, 126], [cx + 36, 126]], sides = ['new', 'ws', 'es'];
    return lew([[cx, 104, 'N', '', '+'], ...P.map((p, i) => [p[0], p[1], 'O', i === dbl ? (i === 0 ? 'ew' : i === 1 ? 'ws' : 'es') : (i === 0 ? 'new' : i === 1 ? 'wsn' : 'esn'), i === dbl ? '' : '−'])], P.map((_, i) => [0, i + 1, i === dbl ? 2 : 1]), { size: 16 }); };
  [0, 1, 2].forEach(k => { const cx = 80 + k * 152; b += no3(cx, k) + path(`M${cx - 50} 40 L${cx - 56} 40 L${cx - 56} 150 L${cx - 50} 150`, INK, 1.2) + path(`M${cx + 50} 40 L${cx + 56} 40 L${cx + 56} 150 L${cx + 50} 150`, INK, 1.2) + t(cx + 59, 46, '−', { size: 15, b: true }); if (k < 2) b += `<line x1="${cx + 70}" y1="104" x2="${cx + 92}" y2="104" stroke="${INK}" stroke-width="1.6" marker-end="url(#a111)" marker-start="url(#s111)"/>`; });
  b += t(230, 22, 'Three equivalent resonance structures of nitrate, NO₃⁻', { a: 'middle', size: 12, b: true });
  b += t(230, 184, 'The real ion is one structure, not a mixture that flips among the three:', { a: 'middle', size: 11, c: G });
  b += t(230, 199, 'all three N–O bonds are identical, with bond order 4/3 (1⅓).', { a: 'middle', size: 11, c: G });
  D['resonance-nitrate'] = svg('The three equivalent resonance structures of the nitrate ion, each with one nitrogen–oxygen double bond in a different position, joined by double-headed arrows. In the real ion all three bonds are identical, with bond order four thirds.', b, 460, 214); }
{ let b = t(220, 22, 'Choosing between Lewis structures of CO₂ with formal charge', { a: 'middle', size: 12, b: true });
  b += lew([[70, 76, 'O', 'ws', '0'], [120, 76, 'C', '', '0'], [170, 76, 'O', 'es', '0']], [[0, 1, 2], [1, 2, 2]]) + t(120, 120, 'Formal charges 0, 0, 0', { a: 'middle', size: 11, c: C3, b: true }) + t(120, 136, 'preferred', { a: 'middle', size: 11, c: C3 });
  b += lew([[270, 76, 'O', 'w', '+1'], [320, 76, 'C', '', '0'], [370, 76, 'O', 'nse', '−1']], [[0, 1, 3], [1, 2, 1]]) + t(320, 120, 'Formal charges +1, 0, −1', { a: 'middle', size: 11, c: C2, b: true }) + t(320, 136, 'less likely', { a: 'middle', size: 11, c: C2 });
  b += ln(220, 46, 220, 140, '#d5dbe2', 1);
  b += t(220, 170, 'Formal charge = valence e⁻ − nonbonding e⁻ − ½(bonding e⁻)', { a: 'middle', size: 12 });
  b += t(220, 190, 'Best structure: formal charges closest to zero,', { a: 'middle', size: 11, c: G }) + t(220, 205, 'with any negative charge on the more electronegative atom.', { a: 'middle', size: 11, c: G });
  D['formal-charge-co2'] = svg('Two Lewis structures of carbon dioxide. With two double bonds, every atom has formal charge zero, so it is preferred. With a triple and a single bond, the oxygens carry formal charges of plus one and minus one, so it is less likely.', b, 440, 218); }
// VSEPR shapes: ball-and-stick projections with wedge (toward viewer) and dash (away) bonds
const bond = (x1, y1, x2, y2, kind) => { if (kind === 'w') { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), px = -dy / L * 5, py = dx / L * 5; return `<path d="M${f(x1)} ${f(y1)} L${f(x2 + px)} ${f(y2 + py)} L${f(x2 - px)} ${f(y2 - py)} Z" fill="${G}"/>`; }
  return ln(x1, y1, x2, y2, G, kind === 'd' ? 2.4 : 3, kind === 'd' ? '2 3' : false); };
const lone = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return `<ellipse cx="${f(mx)}" cy="${f(my)}" rx="13" ry="7.5" transform="rotate(${f(a)} ${f(mx)} ${f(my)})" fill="#dfe6f0" stroke="${C1}" stroke-width="1" stroke-dasharray="3 2"/>` + circ(mx - 2, my, 1.6, C1, C1, 0.5) + circ(mx + 2, my, 1.6, C1, C1, 0.5); };
// shape(cx, cy, ligands [[dx, dy, kind]], lone pairs [[dx, dy]], name, example, angle)
const shape = (cx, cy, lig, lp, name, ex, ang, cen = 'X', dy = 52, ns = 12) => { let s = ''; lp.forEach(([dx, dy]) => { s += lone(cx, cy, cx + dx, cy + dy); });
  lig.filter(l => l[2] === 'd').forEach(([dx, dy, k]) => { s += bond(cx, cy, cx + dx, cy + dy, k) + atom(cx + dx, cy + dy, 9, '', 'X'); });
  s += atom(cx, cy, 11, '', cen === 'X' ? 'C' : cen);
  lig.filter(l => l[2] !== 'd').forEach(([dx, dy, k]) => { s += bond(cx, cy, cx + dx, cy + dy, k) + atom(cx + dx, cy + dy, 9, '', 'X'); });
  return s + t(cx, cy + dy, name, { a: 'middle', size: ns, b: true }) + t(cx, cy + dy + 15, ex, { a: 'middle', size: 11 }) + t(cx, cy + dy + 29, ang, { a: 'middle', size: 11, c: G }); };
{ let b = t(230, 20, 'Electron domains → molecular geometry (2, 3 and 4 domains)', { a: 'middle', size: 12, b: true });
  b += shape(70, 70, [[-40, 0], [40, 0]], [], 'Linear', 'CO₂, BeCl₂', '180°');
  b += shape(230, 70, [[0, -36], [-32, 20], [32, 20]], [], 'Trigonal planar', 'BF₃, SO₃, CO₃²⁻', '120°');
  b += shape(390, 70, [[-32, 20], [32, 20]], [[0, -34]], 'Bent (3 domains)', 'SO₂, O₃', 'slightly < 120°');
  b += shape(70, 210, [[0, -38], [-32, 20], [24, 26, 'w'], [34, 8, 'd']], [], 'Tetrahedral', 'CH₄, NH₄⁺', '109.5°');
  b += shape(230, 210, [[-32, 20], [24, 26, 'w'], [34, 8, 'd']], [[0, -36]], 'Trigonal pyramidal', 'NH₃', '≈107°');
  b += shape(390, 210, [[-32, 20], [32, 20, 'w']], [[-16, -32], [18, -32]], 'Bent (4 domains)', 'H₂O', '≈104.5°');
  D['vsepr-basic'] = svg('VSEPR shapes for two, three and four electron domains: linear, 180 degrees; trigonal planar, 120 degrees; bent with one lone pair, slightly under 120 degrees; tetrahedral, 109.5 degrees; trigonal pyramidal, about 107 degrees; bent with two lone pairs, about 104.5 degrees. Lone pairs are drawn as shaded lobes.', b, 460, 310); }
{ let b = t(250, 20, 'Five and six electron domains (shape only; no hybridization required)', { a: 'middle', size: 12, b: true });
  const tbpL = [[0, -40], [0, 40], [-38, 6], [22, 16, 'w'], [26, -10, 'd']];
  b += shape(70, 82, tbpL, [], 'Trigonal bipyramidal', 'PCl₅', '90°, 120°', 'X', 60, 11);
  b += shape(190, 82, [[0, -40], [0, 40], [22, 16, 'w'], [26, -10, 'd']], [[-36, 6]], 'Seesaw', 'SF₄', '', 'X', 60, 11);
  b += shape(310, 82, [[0, -40], [0, 40], [-38, 6]], [[22, 16], [26, -12]], 'T-shaped', 'ClF₃', '≈90°', 'X', 60, 11);
  b += shape(430, 82, [[0, -40], [0, 40]], [[-36, 6], [24, 16], [26, -12]], 'Linear', 'XeF₂, I₃⁻', '180°', 'X', 60, 11);
  b += shape(110, 242, [[0, -40], [0, 40], [-38, 0], [38, 0], [-20, 14, 'w'], [20, -14, 'd']], [], 'Octahedral', 'SF₆', '90°', 'X', 60, 11);
  b += shape(250, 242, [[0, -40], [-38, 0], [38, 0], [-20, 14, 'w'], [20, -14, 'd']], [[0, 38]], 'Square pyramidal', 'BrF₅', '≈90°', 'X', 60, 11);
  b += shape(390, 242, [[-38, 0], [38, 0], [-20, 14, 'w'], [20, -14, 'd']], [[0, -36], [0, 36]], 'Square planar', 'XeF₄', '90°', 'X', 60, 11);
  D['vsepr-expanded'] = svg('VSEPR shapes for five and six electron domains: trigonal bipyramidal, seesaw with one equatorial lone pair, T-shaped with two, linear with three; octahedral, square pyramidal with one lone pair, and square planar with two lone pairs opposite each other.', b, 500, 360); }
// Molecular polarity: bond dipoles that cancel or add
{ let b = '';   b += t(80, 24, 'CO₂: nonpolar', { a: 'middle', size: 12, b: true }) + ln(42, 80, 118, 80, G, 3) + atom(80, 80, 12, 'C') + atom(36, 80, 13, 'O') + atom(124, 80, 13, 'O');
  b += arrow(70, 58, 40, 58) + arrow(90, 58, 120, 58) + t(80, 124, 'Equal dipoles point in', { a: 'middle', size: 11 }) + t(80, 138, 'opposite directions: cancel', { a: 'middle', size: 11 });
  b += t(230, 24, 'H₂O: polar', { a: 'middle', size: 12, b: true }) + ln(230, 64, 200, 96, G, 3) + ln(230, 64, 260, 96, G, 3) + lone(230, 64, 216, 36) + lone(230, 64, 244, 36) + atom(230, 64, 13, 'O') + atom(198, 98, 9, 'H') + atom(262, 98, 9, 'H');
  b += arrow(204, 112, 222, 92) + arrow(256, 112, 238, 92) + arrow(296, 100, 296, 50, C4, 2.6) + t(302, 78, 'net', { size: 11, c: C4 });
  b += t(230, 124, 'Bent shape: dipoles add to', { a: 'middle', size: 11 }) + t(230, 138, 'a net dipole toward O', { a: 'middle', size: 11 });
  b += t(380, 24, 'CCl₄ vs CHCl₃', { a: 'middle', size: 12, b: true }) + t(380, 60, 'CCl₄: four identical C–Cl', { a: 'middle', size: 11 }) + t(380, 74, 'dipoles cancel (nonpolar)', { a: 'middle', size: 11 }) + t(380, 100, 'CHCl₃: one C–H replaces', { a: 'middle', size: 11 }) + t(380, 114, 'a C–Cl, so they no longer', { a: 'middle', size: 11 }) + t(380, 128, 'cancel (polar)', { a: 'middle', size: 11 });
  b += t(230, 170, 'Dipole arrows point toward the more electronegative atom.', { a: 'middle', size: 11, c: G }) + t(230, 185, 'A molecule is polar when its bond dipoles do not cancel.', { a: 'middle', size: 11, c: G });
  D['polarity'] = svg('Molecular polarity. In linear carbon dioxide the two carbon–oxygen bond dipoles are equal and opposite, so they cancel. In bent water the two oxygen–hydrogen dipoles add to a net dipole toward oxygen. Carbon tetrachloride is nonpolar but chloroform is polar.', b, 460, 198); }
// Sigma and pi bonds in ethene
{ let b = t(230, 20, 'σ and π bonds in ethene, C₂H₄', { a: 'middle', size: 12, b: true });
  const lobe = (x, y, up) => `<ellipse cx="${x}" cy="${y + (up ? -26 : 26)}" rx="14" ry="24" fill="${up ? '#cfe0f5' : '#f5dccf'}" stroke="${up ? C1 : C2}" stroke-width="1.2" opacity="0.9"/>`;
  b += lobe(180, 120, true) + lobe(180, 120, false) + lobe(280, 120, true) + lobe(280, 120, false);
  b += `<path d="M180 94 C 205 72, 255 72, 280 94" fill="none" stroke="${C1}" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M180 146 C 205 168, 255 168, 280 146" fill="none" stroke="${C2}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  b += `<ellipse cx="230" cy="120" rx="40" ry="10" fill="#d9ecdf" stroke="${C3}" stroke-width="1.4"/>`;
  b += ln(180, 120, 140, 96, G, 3) + ln(180, 120, 140, 144, G, 3) + ln(280, 120, 320, 96, G, 3) + ln(280, 120, 320, 144, G, 3);
  b += atom(180, 120, 12, 'C') + atom(280, 120, 12, 'C') + atom(136, 94, 9, 'H') + atom(136, 146, 9, 'H') + atom(324, 94, 9, 'H') + atom(324, 146, 9, 'H');
  b += t(230, 216, 'σ bond (green): head-on overlap on the C–C axis; stronger.', { a: 'middle', size: 11, c: C3 });
  b += t(230, 232, 'π bond (dashed): side-by-side overlap of p orbitals above and below the axis;', { a: 'middle', size: 11, c: C1 });
  b += t(230, 247, 'weaker, and it locks the molecule flat: no rotation about C=C.', { a: 'middle', size: 11, c: C1 });
  b += t(372, 70, 'p orbital lobes', { size: 11, c: G, a: 'middle' }) + t(372, 84, '(above and below)', { size: 11, c: G, a: 'middle' });
  D['sigma-pi'] = svg('Ethene: each carbon is sp2 hybridized and bonded to two hydrogens and the other carbon by sigma bonds. Unhybridized p orbitals on the two carbons overlap side by side above and below the carbon–carbon axis to form a pi bond, which prevents rotation.', b, 460, 262); }
// Geometric (cis/trans) isomers
{ let b = t(220, 20, 'Geometric isomers of 1,2-dichloroethene', { a: 'middle', size: 12, b: true });
  const iso = (cx, cis, name, note) => { let s = ln(cx - 22, 90, cx + 22, 90, G, 3) + ln(cx - 22, 84, cx + 22, 84, G, 2) ; const L = [[-22, 90, -50, 58, 'Cl'], [-22, 90, -50, 122, 'H'], [22, 90, 50, 58, cis ? 'Cl' : 'H'], [22, 90, 50, 122, cis ? 'H' : 'Cl']];
    L.forEach(([x1, y1, x2, y2, el]) => { s += ln(cx + x1, y1, cx + x2, y2, G, 3); });
    s += atom(cx - 22, 88, 11, 'C') + atom(cx + 22, 88, 11, 'C'); L.forEach(([, , x2, y2, el]) => { s += atom(cx + x2, y2, el === 'Cl' ? 13 : 9, el === 'Cl' ? 'Cl' : '', el === 'Cl' ? 'Cl' : 'H'); });
    return s + t(cx, 160, name, { a: 'middle', size: 12, b: true }) + t(cx, 176, note, { a: 'middle', size: 11, c: G }); };
  b += iso(110, true, 'cis', 'Cl atoms on the same side: polar') + iso(330, false, 'trans', 'Cl atoms opposite: nonpolar');
  b += t(220, 204, 'The π bond blocks rotation, so these are different compounds with different properties.', { a: 'middle', size: 11 });
  D['cis-trans'] = svg('Cis and trans isomers of 1,2-dichloroethene. In the cis isomer both chlorines are on the same side of the double bond and the molecule is polar; in the trans isomer they are on opposite sides and the dipoles cancel. The pi bond prevents rotation that would interconvert them.', b, 440, 216); }
module.exports = D;
