// Unit 1 diagrams: Atomic Structure and Properties
const { C1, C2, C3, C4, G, L, INK, f, t, ln, rect, circ, path, arrow, box, atom, axes, poly, svg, frame } = require('./lib');
const D = {};
// Mass spectra (isotopic masses and abundances: IUPAC/CIAAW representative values)
const ms = (name, title, iso, xr, note) => { const A = axes({ x: 60, y: 30, w: 340, h: 190, xr, yr: [0, 100], xt: Array.from({ length: xr[1] - xr[0] + 1 }, (_, i) => xr[0] + i), yt: [0, 25, 50, 75, 100], xl: 'Mass-to-charge ratio (m/z)', yl: 'Relative abundance (%)', grid: true });
  let b = A.s; iso.forEach(([m, p, lab]) => { b += rect(A.X(m) - 5, A.Y(p), 10, A.Y(0) - A.Y(p), C1, C1) + t(A.X(m), A.Y(p) - 6, `${lab}: ${p}%`, { a: 'middle', size: 11, b: true }); });
  if (note) b += t(400, 50, note, { a: 'end', size: 11, c: C2 });
  D[name] = svg(title, b, 440, 290); };
ms('ms-chlorine', 'Mass spectrum of chlorine atoms: a peak at m/z 35 with 75.8% relative abundance and a peak at m/z 37 with 24.2%', [[35, 75.8, '^{35}Cl'], [37, 24.2, '^{37}Cl']], [33, 39], 'weighted average ≈ 35.45');
ms('ms-magnesium', 'Mass spectrum of magnesium: peaks at m/z 24 (79.0%), 25 (10.0%) and 26 (11.0%)', [[24, 79.0, '^{24}Mg'], [25, 10.0, '^{25}Mg'], [26, 11.0, '^{26}Mg']], [22, 28], 'weighted average ≈ 24.31');
// PES spectra (approximate binding energies, MJ/mol, from published photoelectron data; log scale, high energy on the left)
const pesData = { Na: [[104, 2, '1s'], [6.84, 2, '2s'], [3.67, 6, '2p'], [0.50, 1, '3s']], Mg: [[126, 2, '1s'], [9.07, 2, '2s'], [5.31, 6, '2p'], [0.74, 2, '3s']],
  O: [[52.6, 2, '1s'], [3.12, 2, '2s'], [1.31, 4, '2p']], N: [[39.6, 2, '1s'], [2.45, 2, '2s'], [1.40, 3, '2p']], Sc: [[433, 2, '1s'], [52.0, 2, '2s'], [43.1, 6, '2p'], [5.44, 2, '3s'], [3.24, 6, '3p'], [0.77, 1, '3d'], [0.63, 2, '4s']] };
const pes = (name, title, els, w = 440) => { const lx = v => Math.log10(v), x0 = 50, wd = w - 80, X = v => x0 + wd * (lx(1000) - lx(v)) / (lx(1000) - lx(0.3)), ph = els.length > 1 ? 104 : 190, hpx = els.length > 1 ? 13 : 24; let b = '', base = 0;
  els.forEach((el, k) => { const col = [C1, C2][k]; base = 36 + ph + k * (ph + 14); b += ln(x0, base, x0 + wd, base, G, 1.5); if (els.length > 1) b += t(x0 + wd, base - ph + 16, el, { a: 'end', size: 13, b: true, c: col });
    let last = -99; pesData[el].forEach(([e, n, lab]) => { const x = X(e); b += rect(x - 3, base - n * hpx, 6, n * hpx, col, col); const lxp = x - last < 22 ? x + 12 : x; last = x; b += t(lxp, base - n * hpx - 6, lab, { a: 'middle', size: 11, c: col }); }); });
  [1000, 100, 10, 1].forEach(v => { b += ln(X(v), base, X(v), base + 5, G, 1.2) + t(X(v), base + 18, v, { a: 'middle', size: 11 }); });
  b += t(x0 + wd / 2, base + 38, 'Binding energy (MJ/mol, log scale): higher energy on the left', { a: 'middle', size: 12 }) + t(18, (36 + base) / 2, 'Relative number of electrons', { a: 'middle', size: 12, rot: -90 });
  D[name] = svg(title, b, w, base + 50); };
pes('pes-sodium', 'Photoelectron spectrum of sodium: peaks for 1s (2 electrons, about 104 MJ/mol), 2s (2, about 6.84), 2p (6, about 3.67) and 3s (1, about 0.50)', ['Na']);
pes('pes-na-mg', 'Photoelectron spectra of sodium and magnesium compared: every magnesium peak lies at a higher binding energy, and its 3s peak is twice as tall', ['Na', 'Mg']);
pes('pes-scandium', 'Photoelectron spectrum of scandium with seven peaks: 1s, 2s, 2p, 3s, 3p, a small 3d peak of 1 electron and a 4s peak of 2 electrons at the lowest binding energy', ['Sc'], 480);
// First ionization energy versus atomic number, Z = 1 to 20 (kJ/mol, NIST values rounded)
{ const ie = [1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251, 1521, 419, 590], sym = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
  const A = axes({ x: 60, y: 20, w: 360, h: 210, xr: [0, 21], yr: [0, 2500], xt: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], yt: [0, 500, 1000, 1500, 2000, 2500], xl: 'Atomic number (Z)', yl: 'First ionization energy (kJ/mol)', ylx: 14, grid: true });
  let b = A.s + path(poly(ie.map((v, i) => [i + 1, v]), A.X, A.Y), C1, 2);
  ie.forEach((v, i) => { b += circ(A.X(i + 1), A.Y(v), 3.2, C1, C1); if (i === 0) b += t(A.X(1) - 8, A.Y(v) - 6, 'H', { a: 'middle', size: 11 }); else if ([2, 3, 5, 8, 10, 11, 13, 16, 18, 19].includes(i + 1)) b += t(A.X(i + 1), A.Y(v) + ([3, 11, 19, 5, 13, 8, 16].includes(i + 1) ? 16 : -8), sym[i], { a: 'middle', size: 11, c: [5, 8, 13, 16].includes(i + 1) ? C2 : INK, b: [5, 8, 13, 16].includes(i + 1) }); });
  b += t(410, 40, 'Dips at B, O, Al, S', { a: 'end', size: 11, c: C2 });
  D['ie-trend'] = svg('Graph of first ionization energy against atomic number for hydrogen through calcium: peaks at the noble gases He, Ne and Ar, sharp drops at the alkali metals Li, Na and K, and small dips at B, O, Al and S', b, 440, 290); }
// Successive ionization energies of Mg (kJ/mol, NIST rounded), log scale bars
{ const v = [738, 1451, 7733, 10543, 13630], lg = Math.log10, A = axes({ x: 70, y: 20, w: 330, h: 200, xr: [0.4, 5.6], yr: [2.5, 4.3], xt: [1, 2, 3, 4, 5], yt: [3, 4], xf: n => 'IE' + ['₁', '₂', '₃', '₄', '₅'][n - 1], yf: n => n === 3 ? '1,000' : '10,000', xl: 'Electron removed', yl: 'Energy (kJ/mol, log scale)', ylx: 20, grid: true });
  let b = A.s; v.forEach((e, i) => { b += rect(A.X(i + 1) - 18, A.Y(lg(e)), 36, A.Y(2.5) - A.Y(lg(e)), i < 2 ? C1 : C2, i < 2 ? C1 : C2) + t(A.X(i + 1), A.Y(lg(e)) - 6, e.toLocaleString('en-US'), { a: 'middle', size: 11, b: true }); });
  b += t(A.X(1.5), 70, 'valence (3s)', { a: 'middle', size: 11, c: C1 }) + t(A.X(3.5), 50, 'core (2p): huge jump', { a: 'middle', size: 11, c: C2 });
  D['mg-successive-ie'] = svg('Bar graph of the first five ionization energies of magnesium on a log scale: 738 and 1,451 kJ/mol for the two valence electrons, then a jump to 7,733 kJ/mol for the first core electron', b, 440, 290); }
// Shell model with core charge: Na vs Cl (not to scale)
{ let b = ''; [[110, 'Na', 11, [2, 8, 1], '+1'], [330, 'Cl', 17, [2, 8, 7], '+7']].forEach(([cx, el, z, sh, zc]) => { const cy = 135;
    sh.forEach((n, k) => { const r = 32 + k * 30; b += circ(cx, cy, r, 'none', k === sh.length - 1 ? C2 : G, 1.2, k < sh.length - 1);
      for (let j = 0; j < n; j++) { const a = -Math.PI / 2 + 2 * Math.PI * j / n + k * 0.3; b += circ(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.2, k === sh.length - 1 ? C2 : C1, '#fff', 1); } });
    b += circ(cx, cy, 16, '#f4d7c6', C2, 1.5) + t(cx, cy + 4, `+${z}`, { a: 'middle', size: 12, b: true }) + t(cx, 248, `${el}: ${sh.join(', ')} electrons by shell`, { a: 'middle', size: 12, b: true }) + t(cx, 266, `core charge ≈ ${z} − ${z - sh[sh.length - 1]} = ${zc}`, { a: 'middle', size: 12, c: C2 }); });
  D['shell-na-cl'] = svg('Shell model of sodium and chlorine atoms (not to scale): both have valence electrons in the third shell, but chlorine has a +17 nucleus shielded by 10 core electrons, a core charge of about +7, versus +1 for sodium', b, 440, 285); }
// Aufbau filling order (diagonal rule): subshells with equal n + l lie on one diagonal, filled from upper right to lower left
{ const rows = [['1s'], ['2s', '2p'], ['3s', '3p', '3d'], ['4s', '4p', '4d', '4f'], ['5s', '5p', '5d', '5f'], ['6s', '6p', '6d'], ['7s', '7p']], cx = j => 60 + j * 62, cy = i => 30 + i * 34; let b = '';
  rows.forEach((r, i) => r.forEach((s, j) => { b += box(cx(j), cy(i), 46, 24, s, { size: 12 }); }));
  for (let sum = 1; sum <= 8; sum++) { const cells = []; for (let l = 0; l <= 3; l++) { const n = sum - l; if (n > l && n <= 7 && rows[n - 1][l]) cells.push([n - 1, l]); } if (!cells.length) continue;
    const top = cells[cells.length - 1], bot = cells[0], ux = 62, uy = -34;
    b += arrow(cx(top[1]) + 0.45 * ux, cy(top[0]) + 0.45 * uy, cx(bot[1]) - 0.42 * ux, cy(bot[0]) - 0.42 * uy, C2, 1.4); }
  b += t(320, 70, 'Fill order:', { size: 12, b: true }) + ['1s 2s 2p 3s', '3p 4s 3d 4p', '5s 4d 5p 6s', '4f 5d 6p 7s …'].map((s, i) => t(320, 90 + i * 18, s, { size: 12 })).join('') + t(320, 180, 'Follow each arrow', { size: 11, c: G }) + t(320, 195, 'from its upper right', { size: 11, c: G }) + t(320, 210, 'end to its lower left.', { size: 11, c: G });
  D['aufbau'] = svg('Aufbau filling-order chart: subshells arranged in rows by shell with diagonal arrows giving the order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p', b, 440, 270); }
// Orbital box diagrams for O, Fe and Fe3+
{ let b = ''; const row = (y, lab, subs) => { b += t(20, y + 17, lab, { size: 13, b: true }); let x = 120;
    subs.forEach(([name, n, e]) => { b += t(x + n * 13, y - 6, name, { a: 'middle', size: 11, c: G }); const fill = Array(n).fill(0); for (let i = 0; i < e; i++) fill[i % n]++;
      for (let k = 0; k < n; k++) { b += rect(x + k * 26, y, 26, 24, '#fff', C1); if (fill[k] >= 1) b += t(x + k * 26 + (fill[k] === 2 ? 8 : 13), y + 18, '↑', { a: 'middle', size: 15, c: C1, b: true }); if (fill[k] === 2) b += t(x + k * 26 + 18, y + 18, '↓', { a: 'middle', size: 15, c: C2, b: true }); }
      x += n * 26 + 14; }); };
  row(36, 'O', [['1s', 1, 2], ['2s', 1, 2], ['2p', 3, 4]]); row(106, 'Fe', [['[Ar]', 0, 0], ['4s', 1, 2], ['3d', 5, 6]]); row(176, 'Fe^3+', [['[Ar]', 0, 0], ['4s', 1, 0], ['3d', 5, 5]]);
  b += t(20, 236, 'Hund: fill each orbital of a subshell singly before pairing. Fe loses its two 4s electrons', { size: 11, c: G }) + t(20, 252, 'before any 3d electron, so Fe^3+ is [Ar] 3d^5 with five unpaired electrons.', { size: 11, c: G });
  D['orbital-boxes'] = svg('Orbital box diagrams: oxygen 1s2 2s2 2p4 with one paired and two unpaired 2p electrons; iron [Ar] 4s2 3d6; iron(III) [Ar] 3d5 with an empty 4s orbital and five unpaired 3d electrons', b, 440, 265); }
// Isoelectronic ions drawn to scale (Shannon ionic radii, coordination number 6, pm)
{ let b = '', x = 30; [['O^2-', 140, 8], ['F^-', 133, 9], ['Na^+', 102, 11], ['Mg^2+', 72, 12], ['Al^3+', 53.5, 13]].forEach(([s, r, z]) => { const R = r * 0.3; x += R;
    b += circ(x, 120, R, '#e8eef6', C1, 1.5) + t(x, 125, s, { a: 'middle', size: 13, b: true }) + t(x, 190, `${r} pm`, { a: 'middle', size: 11 }) + t(x, 207, `${z} p⁺`, { a: 'middle', size: 11, c: C2 }); x += R + 14; });
  b += t(220, 238, 'All have 10 electrons. More protons pull the same electron cloud closer.', { a: 'middle', size: 12 }) + t(220, 256, 'Radii: Shannon ionic radii (coordination number 6)', { a: 'middle', size: 11, c: G });
  D['isoelectronic'] = svg('Five isoelectronic ions drawn to scale: O2− 140 pm, F− 133 pm, Na+ 102 pm, Mg2+ 72 pm and Al3+ 53.5 pm; radius shrinks as the number of protons rises from 8 to 13', b, 440, 270); }
// Particle diagrams: pure substances and mixtures
{ let b = ''; const P = [[18, 'Element|(atoms)', [['Ar', 0]]], [124, 'Element|(molecules)', [['O', 'O']]], [230, 'Compound|(molecules)', [['O', 'H', 'H']]], [336, 'Mixture|(3 substances)', [['O', 'O'], ['Ar', 0], ['O', 'H', 'H']]]];
  const spots = [[20, 22], [52, 20], [78, 30], [26, 56], [58, 54], [80, 70], [30, 86], [62, 88]];
  P.forEach(([x0, lab, kinds]) => { b += frame(x0, 30, 96, 110) + lab.split('|').map((l, i) => t(x0 + 48, 158 + i * 15, l, { a: 'middle', size: 12, b: !i })).join('');
    spots.forEach(([sx, sy], i) => { const k = kinds[i % kinds.length], x = x0 + sx + 4, y = 30 + sy + 4;
      if (k[1] === 0) b += atom(x, y, 8, k[0]); else if (k.length === 2) b += atom(x - 5, y, 7.5, k[0]) + atom(x + 6, y, 7.5, k[1]); else b += atom(x + 7, y + 5, 5.5, 'H') + atom(x - 7, y + 5, 5.5, 'H') + atom(x, y - 1, 8, 'O'); }); });
  b += t(220, 200, 'Pure substances: one kind of particle, fixed composition.', { a: 'middle', size: 12 }) + t(220, 218, 'Mixture: two or more kinds of particles in variable proportions.', { a: 'middle', size: 12 });
  b += t(220, 250, 'Key: Ar atom (light blue), O (red), H (white)', { a: 'middle', size: 11, c: G });
  D['particle-pure-mixture'] = svg('Four particle diagrams: an element made of single argon atoms, an element made of O2 molecules, a compound made of H2O molecules, and a mixture containing O2, Ar and H2O particles', b, 440, 270); }
// Periodic table blocks and common ion charges (periods 1-4)
{ let b = ''; const cw = 22, ch = 26, x0 = 22, y0 = 64; const sym = ['H', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', 'He', 'Li', 'Be', '', '', '', '', '', '', '', '', '', '', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', '', '', '', '', '', '', '', '', '', '', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];
  const blk = c => c < 2 ? ['#dbe7f7', 's'] : c < 12 ? ['#f6e3d3', 'd'] : ['#dcefe2', 'p'];
  sym.forEach((s, i) => { if (!s) return; const r = Math.floor(i / 18), c = i % 18, [fill] = s === 'He' ? ['#dbe7f7'] : blk(c); b += rect(x0 + c * cw, y0 + r * ch, cw, ch, fill, '#8a94a0') + t(x0 + c * cw + cw / 2, y0 + r * ch + 17, s, { a: 'middle', size: 10 }); });
  [[0, '+1'], [1, '+2'], [12, '+3'], [14, '−3'], [15, '−2'], [16, '−1'], [17, '0']].forEach(([c, q]) => { b += t(x0 + c * cw + cw / 2, y0 - 10, q, { a: 'middle', size: 11, b: true, c: C2 }); });
  b += t(x0, 30, 'Typical main-group ion charge:', { size: 11, c: C2 });
  [['#dbe7f7', 's block'], ['#f6e3d3', 'd block (transition metals; charges vary)'], ['#dcefe2', 'p block']].forEach(([c, l], i) => { b += rect(x0, 186 + i * 18, 12, 12, c, '#8a94a0') + t(x0 + 18, 196 + i * 18, l, { size: 11 }); });
  D['ptable-blocks'] = svg('Periodic table of periods 1 to 4 colored by s, p and d block, with typical main-group ion charges above the columns: +1, +2, +3, −3, −2, −1 and 0 for the noble gases', b, 440, 250); }
// Mole road map
{ let b = box(220, 140, 116, 44, 'Moles (n)', { b: true, size: 14, fill: '#f4e4d9', s: C2 });
  [[82, 45, 'Mass (g)', '× or ÷ molar mass'], [358, 45, 'Number of particles', '× or ÷ N_{A}'], [82, 235, 'Gas volume (L)', 'PV = nRT'], [358, 235, 'Solution volume (L)', '× or ÷ molarity']].forEach(([x, y, lab, how]) => {
    b += box(x, y, 136, 36, lab); const x1 = x + (220 - x) * 0.3, y1 = y + (140 - y) * 0.3, x2 = x + (220 - x) * 0.66, y2 = y + (140 - y) * 0.66; b += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C2}" stroke-width="1.6" marker-end="url(#ab4532a)" marker-start="url(#sb4532a)"/>`;
    b += t((x1 + x2) / 2 + (x < 220 ? -10 : 10), (y1 + y2) / 2 + 4, how, { a: x < 220 ? 'end' : 'start', size: 11 }); });
  b += t(220, 280, 'Every conversion goes through moles. Coefficients of a balanced', { a: 'middle', size: 11, c: G }) + t(220, 295, 'equation link the moles of different substances.', { a: 'middle', size: 11, c: G });
  D['mole-map'] = svg('Mole road map: mass, number of particles, gas volume and solution volume each convert to moles, using molar mass, Avogadro\'s number, the ideal gas law and molarity', b, 440, 305); }
module.exports = D;
