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
// Unit 4
v('chm4-m004', 10.00 - 5.60); v('chm4-m021', 2.0 * 5); v('chm4-m022', 4.41 / 44.10 * 3 * 44.01); v('chm4-m024', 7.09 / 70.90 * 2 / 3 * 133.33);
v('chm4-m025', 2.70 - 7.09 / 70.90 * 2 / 3 * 26.98, 0.02); v('chm4-m026', 100 * 7.50 / (7.09 / 70.90 * 2 / 3 * 133.33), 0.005); v('chm4-m027', 0.654 / 65.38 * 22.4);
v('chm4-m028', 2 * 25.0 * 0.0800 / 0.100); v('chm4-m029', 3 * 0.150); v('chm4-m031', 0.480 / 32.00 * 2 / 3 * 122.55); v('chm4-m032', 20.00 * 0.1250 / 25.00);
v('chm4-m033', 30.00 * 0.1000 / 2 / 20.00); v('chm4-m036', 15.00 * 0.02000 * 5 / 25.00);
fv('chm4-f01', 0.0500 * 0.150 / 2 * 461.0, 3); fv('chm4-f01', 1.62 / (0.0500 * 0.150 / 2 * 461.0) * 100, 3); fv('chm4-f02', 0.03340 * 0.2500 / 0.01000, 4);
fv('chm4-f02', 0.03340 * 0.2500 * 60.05 / 10.05 * 100, 4); fv('chm4-f03', 0.01820 * 0.01500 * 5 * 55.85 / 0.5000 * 100, 4); fv('chm4-f07', 0.243 / 24.31 * 22.4, 3);
// Unit 5
v('chm5-m001', 0.040 * 2); v('chm5-m002', 0.30 * 1.5); v('chm5-m003', 0.200 / 40); v('chm5-m008', 2.0e-3 / (0.10 ** 2 * 0.10)); v('chm5-m009', 2.0 * 0.30 ** 2 * 0.20);
v('chm5-m015', 0.800 / 16); v('chm5-m016', 0.693 / 30); v('chm5-m019', 0.500 * Math.exp(-1)); v('chm5-m021', 100 / 8); v('chm5-m032', 50 + 30);
fv('chm5-f01', 1.2e-4 / 1e-6, 2); fv('chm5-f01', 120 * 0.030 ** 2 * 0.030, 2); fv('chm5-f02', 0.800 * Math.exp(-Math.LN2 / 20 * 90), 3); fv('chm5-f02', Math.LN2 / 20 * 0.400, 3);
fv('chm5-f07', 0.693 / 0.0410, 3); fv('chm5-f07', 0.600 * Math.exp(-0.0410 * 30), 3); fv('chm5-f07', Math.log(10) / 0.0410, 3);
// Unit 6
v('chm6-m007', -80); v('chm6-m008', 92.2); v('chm6-m011', 100.0 * 4.18 * 3.2 / (50.0 * 69.8)); v('chm6-m014', 250 * 4.18 * 25.0 / 1000); v('chm6-m016', -100.0 * 4.18 * 6.70 / 0.0500 / 1000);
v('chm6-m019', 25.0); v('chm6-m022', 36.0 / 18.02 * 6.01); v('chm6-m026', 1.00 / 2.02 * 286); v('chm6-m027', -184.4); v('chm6-m029', 0.250 * 2220);
v('chm6-m030', 2642 - 3466); v('chm6-m031', 436 + 242 - 2 * 431); v('chm6-m032', 945 + 3 * 436 - 6 * 391, 0.02); v('chm6-m037', -393.5 + 2 * -285.8 + 74.8); v('chm6-m038', 2 * -393.5 + 2 * 110.5);
v('chm6-m040', -393.5 + 283.0); v('chm6-m041', -30); v('chm6-m042', -790 + 2 * 297); v('chm6-m044', 60);
fv('chm6-f02', 10.0 / 46.07 * 1366.7, 3); fv('chm6-f02', 10.0 / 46.07 * 1366.7e3 / (4.18 * 60.0), 3); fv('chm6-f03', (18.02 * 2.09 * 10 + 6010 + 18.02 * 4.18 * 100 + 40700 + 18.02 * 2.01 * 10) / 1000, 3);
fv('chm6-f06', -393.5 - 571.6 + 890.3, 3);
// Unit 7
v('chm7-m002', 0.040 ** 2 / 0.080); v('chm7-m010', 0.40 ** 2 / (0.10 * 0.20)); v('chm7-m014', 0.100 ** 2 / 0.150, 0.005);
v('chm7-m015', 0.10 ** 2 / (0.50 * 0.20 ** 3)); v('chm7-m016', 0.20 * 0.25 / 0.50); v('chm7-m017', 8 ** 2 / (4 * 2));
v('chm7-m018', 1.56 ** 2 / 0.22 ** 2, 0.02); v('chm7-m023', 1 / 4.0); v('chm7-m024', 3.0 ** 2); v('chm7-m025', Math.sqrt(16));
v('chm7-m026', 2.0 * 5.0); v('chm7-m027', (1 / 0.50) ** 2); v('chm7-m028', Math.sqrt(1.0e-6 * 0.100), 0.02); v('chm7-m030', 0.200 / 9, 0.02);
v('chm7-m032', 2 * Math.sqrt(4.0e-4 / 4)); v('chm7-m034', 36 / 9); v('chm7-m046', (1.3e-5) ** 2, 0.02); v('chm7-m047', Math.cbrt(8.0e-9 / 4), 0.04);
v('chm7-m052', 1.8e-10 / 0.10);
fv('chm7-f01', 0.500 * Math.sqrt(50) / (2 + Math.sqrt(50)), 3); fv('chm7-f01', 0.780 ** 2 / (0.210 * 0.110), 3); fv('chm7-f02', Math.cbrt(1.0e-11), 2);
fv('chm7-f02', 4.0e-11 / 0.010 ** 2, 2); fv('chm7-f03', 0.080 ** 2 / 0.160, 2); fv('chm7-f05', 4.0e-31 * 2.5e12, 2); fv('chm7-f05', Math.sqrt(2.5e12), 2);
fv('chm7-f06', Math.cbrt(1.6e-8), 2);
// Unit 8
const pH = x => -Math.log10(x);
v('chm8-m007', pH(0.0050)); v('chm8-m008', 14 + Math.log10(0.040)); v('chm8-m009', 1e-5); v('chm8-m010', pH(2.5e-4), 0.002);
v('chm8-m011', pH(1.50 / 35.0), 0.005); v('chm8-m013', pH(Math.sqrt(1.8e-6)), 0.003); v('chm8-m014', 100 * Math.sqrt(1.8e-6) / 0.100, 0.04);
v('chm8-m015', 1e-6 / 0.049, 0.03); v('chm8-m016', 14 + Math.log10(Math.sqrt(1.8e-5 * 0.15)), 0.002); v('chm8-m017', 1e-14 / 6.8e-4, 0.03);
v('chm8-m018', 14 + Math.log10(Math.sqrt(1e-14 / 1.8e-5 * 0.10)), 0.002); v('chm8-m022', 4.74 + Math.log10(2 / 3), 0.002); v('chm8-m027', 15.00 * 0.120 / 20.00);
v('chm8-m030', 14 + Math.log10(Math.sqrt(1e-14 / 1.8e-5 * 0.0500)), 0.002); v('chm8-m033', 10 ** -3.85, 0.02); v('chm8-m039', 10 ** 2);
v('chm8-m045', 4.74 + Math.log10(0.09 / 0.11), 0.002); v('chm8-m047', 4.74 + Math.log10(2), 0.002); v('chm8-m049', 1 / 10 ** 0.30, 0.01);
fv('chm8-f01', pH(Math.sqrt(1.8e-6)), 3); fv('chm8-f01', 14 + Math.log10(Math.sqrt(1e-14 / 1.8e-5 * 0.0500)), 3);
fv('chm8-f02', pH(Math.sqrt(6.0e-9)), 3); fv('chm8-f02', 14 + Math.log10(Math.sqrt(1e-14 / 3.0e-8 * 0.20)), 4); fv('chm8-f02', 10 ** (7.00 - 7.52), 2);
fv('chm8-f03', 9.26 + Math.log10(1.5), 3); fv('chm8-f03', 9.26 + Math.log10(0.130 / 0.120), 3); fv('chm8-f04', pH(0.0600), 3); fv('chm8-f08', 10 ** -9.5, 2);
// Unit 9
const RT = 8.314 * 298;
v('chm9-m006', 2 * 69.9 - (2 * 130.7 + 205.0)); v('chm9-m011', -92.2 + 298 * 0.1981); v('chm9-m014', 178300 / 160.7, 0.005);
v('chm9-m015', -394.4 - 2 * 237.1 + 50.8); v('chm9-m021', Math.exp(-10000 / RT), 0.03);
v('chm9-m022', -RT * Math.log(1000) / 1000, 0.01); v('chm9-m025', -RT * Math.log(1e-5) / 1000, 0.03); v('chm9-m028', 25 - 298 * 0.100, 0.02);
v('chm9-m030', 742 - 592); v('chm9-m034', 0.34 + 0.44); v('chm9-m038', -2 * F * 1.10 / 1000, 0.005); v('chm9-m039', -2 * F * 0.46 / 1000, 0.01);
v('chm9-m042', 96500 / F); v('chm9-m044', 1.10 - 0.0592 / 2 * Math.log10(0.010), 0.005); v('chm9-m047', 2.00 * 1800 / F / 2 * 63.55, 0.005);
v('chm9-m048', 5.00 / 107.87 * F / 1.50, 0.005); v('chm9-m049', 0.500 * 965 / F); v('chm9-m050', 1.00 / 26.98 * 3 * F / 10.0, 0.005);
fv('chm9-f01', 2 * 192.8 - 191.6 - 3 * 130.7, 4); fv('chm9-f01', -92.2 + 298 * 0.1981, 3); fv('chm9-f01', Math.exp(33200 / RT), 2);
fv('chm9-f02', 1.10 - 0.0296 * 2, 3); fv('chm9-f03', 5.00 * 3600 / F * 22.99, 3); fv('chm9-f03', 5.00 * 3600 / F / 2 * 22.4, 3);
fv('chm9-f04', 178.3 - 298 * 0.1607, 4); fv('chm9-f05', 0.46 - 0.0296 * 4, 2); fv('chm9-f07', Math.exp(-13800 / (8.314 * 310)), 2);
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
