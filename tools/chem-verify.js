#!/usr/bin/env node
// Independent recomputation of AP Chemistry numeric keys. Each check computes the answer from the item's givens;
// the keyed choice must match within 1% and no distractor may. FRQ checks: the sample response must contain the value.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), R = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(R('js/data/courses.js') + ';window.COURSE_META = COURSE_META;', ctx);
for (const f of ctx.COURSE_META['ap-chem'].files) vm.runInContext(R(f), ctx);
const byId = Object.fromEntries(ctx.QUESTIONS.filter(q => q.c === 'ap-chem').map(q => [q.id, q]));
const sup = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
const num = s => { s = String(s).replace(/,(?=\d{3})/g, '').replace(/−/g, '-'); const m = s.match(/-?\d+(?:\.\d+)?(?:\s*×\s*10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/); if (!m) return NaN;
  let v = parseFloat(m[0]); if (m[1]) v *= Math.pow(10, (m[1][0] === '⁻' ? -1 : 1) * +[...m[1].replace(/[⁻⁺]/, '')].map(c => sup[c]).join('')); return v; };
const close = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(Math.abs(b), 1e-300);
let fails = 0, n = 0; const bad = m => { fails++; console.log('FAIL ' + m); };
const C = {}; // chem constants and molar masses (IUPAC, 2 decimals unless the item gives others)
const NA = 6.022e23, R_ = 8.314, RL = 0.08206, F = 96485, h = 6.626e-34, c = 2.998e8;
// v(id, value, tol): MCQ key check
const v = (id, val, tol = 0.01) => { n++; const q = byId[id]; if (!q) return bad(id + ' missing');
  const k = num(q.ch[q.a]); if (!close(k, val, tol)) bad(`${id}: key "${q.ch[q.a]}" vs computed ${val.toPrecision(4)}`);
  q.ch.forEach((ch, i) => { if (i !== q.a && close(num(ch), val, tol / 2)) bad(`${id}: distractor "${ch}" also matches ${val.toPrecision(4)}`); }); };
// fv(id, value, digits): FRQ sample must contain the value rounded to the given significant figures
const fv = (id, val, d = 3) => { n++; const q = byId[id]; if (!q) return bad(id + ' missing'); const s = Number(val.toPrecision(d));
  const e = Math.floor(Math.log10(Math.abs(s))), forms = [String(s), s.toFixed(Math.max(0, d - 1 - e)), `${(s / 10 ** e).toFixed(d - 1)} × 10`].concat(Math.abs(s) >= 1000 ? [s.toLocaleString('en-US')] : []);
  if (!forms.some(f => q.sample.replace(/−/g, '-').includes(f))) bad(`${id}: sample lacks ${forms[1]} (computed ${val})`); };
// Unit 1
v('chm1-m001', 9.01 / 18.02); v('chm1-m002', 0.250 * NA); v('chm1-m003', 1.20e24 / NA * 4.003); v('chm1-m006', 0.150 * 5 * NA);
v('chm1-m007', 55.85 / NA); v('chm1-m010', 10.013 * 0.199 + 11.009 * 0.801, 0.0005);
v('chm1-m013', 100 * (108.905 - 107.87) / (108.905 - 106.905), 0.005); v('chm1-m019', 100 * 6 * 16.00 / 164.10, 0.002);
v('chm1-m021', (5.00 - 2.44) / 18.02 / (2.44 / 120.37), 0.03); v('chm1-m022', 50.0 * 2 * 55.85 / 159.70);
v('chm1-m024', 100 * 1.60 / 40.08 * 100.09 / 5.00); v('chm1-m028', 100 * 20.0 / 35.0);
fv('chm1-f02', (20.754 - 19.854) / 18.02 / ((19.854 - 18.254) / 129.84), 3); fv('chm1-f04', 1.285, 4);
// Unit 2
v('chm2-m010', 436); fv('chm2-f06', 2.00 * 436, 3);
// Unit 3
{ const R = 0.08206, h = 6.626e-34, c = 2.998e8;
v('chm3-m025', 2.00 * 10.0 / (R * 300.15)); v('chm3-m026', 0.500 * R * 323.15 / 0.750); v('chm3-m027', 1.00 * 2 * 1.5);
v('chm3-m029', 0.10 / 0.50 * 1.50); v('chm3-m030', 750 - 19.8, 0.002); v('chm3-m032', 2.00 * R * 298.15);
v('chm3-m035', 600.15 / 300.15); v('chm3-m038', Math.sqrt(32.0 / 2.0)); v('chm3-m041', 400.15 / 300.15);
v('chm3-m049', 10.0 / 40.00 / 0.5000); v('chm3-m050', 0.2000 * 0.150 * 101.10); v('chm3-m051', 1.20 * 25.0 / 150.0);
v('chm3-m052', 0.45); v('chm3-m053', (0.020 + 0.020) / 0.200); v('chm3-m055', 0.0500 * 0.400 * 4); v('chm3-m062', 3.6 / 8.0);
v('chm3-m079', h * c / 400e-9); v('chm3-m080', c / 0.122); v('chm3-m081', h * 1e15 * NA / 1000); v('chm3-m082', h * c / 4.09e-19 * 1e9);
v('chm3-m084', h * c / (300e3 / NA) * 1e9); v('chm3-m085', 0.500 / 1.25e4); v('chm3-m088', 0.250 / 0.0169);
fv('chm3-f02', (752 - 21.1) / 760 * 0.1205 / (R * 296.15), 3); fv('chm3-f03', 0.388 / 1.51e4, 3); fv('chm3-f08', h * c / 434e-9, 3); }
if (require.main === module) { console.log(`chem-verify: ${n} checks, ${fails} failures`); process.exit(fails ? 1 : 0); }
