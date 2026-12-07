// Repo checks, no dependencies. Run: node tools/check.js
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), errs = [], ok = m => console.log('ok   ' + m), bad = m => errs.push(m);
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

// 1. Syntax of every JS file
const js = [];
(function walk(d) { for (const f of fs.readdirSync(path.join(root, d))) { const p = path.join(d, f); fs.statSync(path.join(root, p)).isDirectory() ? walk(p) : f.endsWith('.js') && js.push(p); } })('js');
for (const f of js) { try { execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'pipe' }); } catch (e) { bad(`syntax: ${f}: ${e.stderr}`); } }
if (errs.length) { console.error(errs.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
ok(`syntax checked ${js.length} files`);

// 2. Load data files in index.html order
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const data = [...read('index.html').matchAll(/<script src="(js\/data\/[^"]+)"/g)].map(m => m[1]);
for (const f of data) vm.runInContext(read(f), ctx, { filename: f });
const { COURSES, QUESTIONS, COURSE_META } = ctx;

// 3. Bank check
const byId = new Map(COURSES.map(c => [c.id, c])), seen = new Set();
for (const q of QUESTIONS) {
  const c = byId.get(q.c), tag = q.id || '(no id)';
  if (!q.id) bad(`question without id in ${q.c}`);
  else if (seen.has(q.id)) bad(`duplicate id ${q.id}`); else seen.add(q.id);
  if (!c) { bad(`${tag}: unknown course ${q.c}`); continue; }
  if (!Number.isInteger(q.u) || q.u < 0 || q.u >= c.units.length) bad(`${tag}: unit ${q.u} out of range`);
  if (![1, 2, 3].includes(q.d)) bad(`${tag}: difficulty ${q.d}`);
  if (q.type === 'mcq' && (!Array.isArray(q.ch) || !(q.a >= 0 && q.a < q.ch.length))) bad(`${tag}: answer index out of range`);
  if (q.type === 'frq' && (!Array.isArray(q.rubric) || !q.rubric.length)) bad(`${tag}: FRQ without rubric`);
  if (q.type !== 'frq' && !String(q.exp || '').trim()) bad(`${tag}: empty explanation`);
}
for (const q of QUESTIONS) if (byId.get(q.c)?.status === 'ready' && !((q.type === 'frq' ? q.sample : q.exp) || '').trim()) bad(`${q.id}: ready course item without explanation or sample`);
ok(`bank: ${QUESTIONS.length} questions`);
const bio = QUESTIONS.filter(q => q.c === 'ap-bio'), bioUnits = byId.get('ap-bio').units;
if (bio.length < 100) bad(`ap-bio has ${bio.length} questions (<100)`);
bioUnits.forEach((_, u) => { const n = bio.filter(q => q.u === u && q.type === 'mcq').length, f = bio.filter(q => q.u === u && q.type === 'frq').length; if (n < 20 || f < 2) bad(`ap-bio unit ${u + 1}: ${n} MCQ, ${f} FRQ`); });
for (const q of bio) if (q.type === 'frq') { const t = String(q.sample || '').toLowerCase().replace(/\s+/g, ' '); q.rubric.forEach((r, k) => { if (!r[2].some(w => t.includes(w.toLowerCase()))) bad(`${q.id}: sample misses rubric row ${k + 1}`); }); }
for (const c of COURSES) if (c.released && c.released.units.length !== c.units.length) bad(`${c.id}: released.units length must equal units`);
ok(`ap-bio: ${bio.length} questions`);
for (const x of ctx.EXAMS || []) {
  const qs = [...x.mcq, ...x.frq].map(id => QUESTIONS.find(q => q.id === id));
  if (qs.some(q => !q || q.c !== x.course)) bad(`exam ${x.id}: unknown or wrong-course question id`);
  else if (x.mcq.some(id => QUESTIONS.find(q => q.id === id).type !== 'mcq') || x.frq.some(id => QUESTIONS.find(q => q.id === id).type !== 'frq')) bad(`exam ${x.id}: section type mismatch`);
  if (new Set([...x.mcq, ...x.frq]).size !== qs.length) bad(`exam ${x.id}: repeated question`);
}
{ const all = (ctx.EXAMS || []).flatMap(x => x.mcq); if (new Set(all).size !== all.length) bad('an MCQ appears in more than one exam'); }
ok(`exams: ${(ctx.EXAMS || []).length}`);

// 4. Guides: unit headings match courses.js, no backticks or ${ inside text
for (const c of COURSES) {
  const f = `js/guides/${c.id}.js`; if (!fs.existsSync(path.join(root, f))) { bad(`missing guide ${f}`); continue; }
  const src = read(f), m = src.match(/^GUIDES\[[^\]]+\] = String\.raw`([\s\S]*)`;\s*$/);
  if (!m) { bad(`${f}: unexpected wrapper`); continue; }
  if (/[`]|\$\{/.test(m[1])) bad(`${f}: backtick or \${ in guide text`);
  const nums = [...m[1].matchAll(/^# Unit (\d+) — /gm)].map(x => +x[1]);
  const figs = (m[1].match(/^!fig /gm) || []).length, meta = (COURSE_META || {})[c.id];
  if (meta && meta.figures !== undefined && meta.figures !== figs) bad(`${f}: courses.js figures ${meta.figures} but guide has ${figs} !fig lines`);
  if (nums.length !== c.units.length || nums.some((n, i) => n !== i + 1)) bad(`${f}: unit headings [${nums}] vs ${c.units.length} units`);
}
ok(`guides: ${COURSES.length} checked`);

if (errs.length) { console.error(errs.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
console.log('All checks passed');
