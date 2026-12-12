// Repo checks, no dependencies. Run: node tools/check.js
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), errs = [], ok = m => console.log('ok   ' + m), bad = m => errs.push(m);
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

// 1. Syntax of every JS file
const js = [];
(function walk(d) { for (const f of fs.readdirSync(path.join(root, d))) { const p = path.join(d, f); fs.statSync(path.join(root, p)).isDirectory() ? walk(p) : f.endsWith('.js') && js.push(p); } })('js');
for (const f of js) { try { execFileSync(process.execPath, ['--check', path.join(root, f)], { stdio: 'pipe' }); } catch (e) { bad(`syntax: ${f}: ${e.stderr}`); } }
try { execFileSync('node', [path.join(__dirname, 'chem-verify.js')], { encoding: 'utf8' }); } catch (e) { bad('chem-verify failures:\n' + (e.stdout || '')); }
try { execFileSync('node', [path.join(__dirname, 'guide-lint.js'), 'all', '--brief'], { encoding: 'utf8' }); } catch (e) { bad('guide-lint errors (run node tools/guide-lint.js all):\n' + (e.stdout || '').split('\n').filter(l => /ERR/.test(l)).slice(0, 20).join('\n')); }
if (errs.length) { console.error(errs.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
ok(`syntax checked ${js.length} files`);

// 2. Load data files in index.html order
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const data = [...read('index.html').matchAll(/<script src="(js\/data\/[^"]+)"/g)].map(m => m[1]);
for (const f of data) vm.runInContext(read(f), ctx, { filename: f });
for (const c of ctx.COURSES) for (const f of c.files || []) vm.runInContext(read(f), ctx, { filename: f });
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
  if (q.type === 'mcq' && !q.why && q.exp) { const k = 'ABCD'[q.a]; if (new RegExp(`\\(${k} is (wrong|incorrect)|[Cc]hoice ${k} (is (wrong|tempting|incorrect)|describes|ignores|reverses|confuses|misreads|forgets)|tempting answer ${k}\\b`).test(q.exp)) bad(`${tag}: explanation calls the key (${k}) wrong; letter reference is stale`); }
  if (q.type === 'mcq' && !q.why && !['ap-bio', 'apush', 'ap-macro', 'ap-psych'].includes(q.c) && [...'ABCD'].some(l => !String(q.exp || '').includes(`(${l})`))) bad(`${tag}: explanation must address every choice as (A)-(D)`);
  if (q.type === 'mcq' && q.why && new Set(q.why).size < q.why.length) bad(`${tag}: two choices share one explanation; make each specific`);
}
for (const q of QUESTIONS) if (byId.get(q.c)?.status === 'ready' && !((q.type === 'frq' ? q.sample : q.exp) || '').trim()) bad(`${q.id}: ready course item without explanation or sample`);
ok(`bank: ${QUESTIONS.length} questions`);
const bio = QUESTIONS.filter(q => q.c === 'ap-bio'), bioUnits = byId.get('ap-bio').units;
if (bio.length < 100) bad(`ap-bio has ${bio.length} questions (<100)`);
bioUnits.forEach((_, u) => { const n = bio.filter(q => q.u === u && q.type === 'mcq').length, f = bio.filter(q => q.u === u && q.type === 'frq').length; if (n < 20 || f < 2) bad(`ap-bio unit ${u + 1}: ${n} MCQ, ${f} FRQ`); });
for (const q of bio) if (q.type === 'frq') { const t = String(q.sample || '').toLowerCase().replace(/\s+/g, ' '); q.rubric.forEach((r, k) => { if (!r[2].some(w => t.includes(w.toLowerCase()))) bad(`${q.id}: sample misses rubric row ${k + 1}`); }); }
{ const kl = q => { const L = q.ch.map(c => c.length), o = Math.max(...L.filter((_, i) => i !== q.a)); return [L[q.a] > o, L[q.a] > 1.5 * o]; };
  bioUnits.forEach((_, u) => { const m = bio.filter(q => q.u === u && q.type === 'mcq' && !q.retired); m.forEach(q => { if (kl(q)[1]) bad(`${q.id}: key over 1.5x the longest distractor`); });
    const n = m.filter(q => kl(q)[0]).length; if (m.length >= 20 && n / m.length > 0.4) bad(`ap-bio unit ${u + 1}: key longest in ${n}/${m.length} MCQ (> 40%)`); }); }
// Older single-explanation banks: no give-away key length, no lopsided key position (per course)
for (const c of ['ap-chem', 'ap-phys1', 'ap-calc-ab', 'ap-stats', 'ap-world', 'ap-lang', 'sat-math', 'sat-rw']) {
  const m = QUESTIONS.filter(q => q.c === c && q.type === 'mcq' && !q.retired), kl = q => { const L = q.ch.map(x => x.length), o = Math.max(...L.filter((_, i) => i !== q.a)); return [L[q.a] > o, L[q.a] > 4 && L[q.a] > 1.5 * o]; };
  m.forEach(q => { if (kl(q)[1]) bad(`${q.id}: key over 1.5x the longest distractor`); });
  const n = m.filter(q => kl(q)[0]).length, pos = [0, 1, 2, 3].map(k => m.filter(q => q.a === k).length);
  if (m.length && n / m.length > 0.4) bad(`${c}: key longest in ${n}/${m.length} MCQ (> 40%)`);
  if (m.length >= 12 && Math.max(...pos) / m.length > 0.45) bad(`${c}: key positions lopsided ${pos.join('/')}`);
}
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
  for (const x of m[1].matchAll(/^!fig ([\w/.-]+)/gm)) if (!fs.existsSync(path.join(root, 'img', x[1]))) bad(`${f}: missing figure img/${x[1]}`);
  if (meta && meta.figures !== undefined && meta.figures !== figs) bad(`${f}: courses.js figures ${meta.figures} but guide has ${figs} !fig lines`);
  if (nums.length !== c.units.length || nums.some((n, i) => n !== i + 1)) bad(`${f}: unit headings [${nums}] vs ${c.units.length} units`);
}
ok(`guides: ${COURSES.length} checked`);

// APUSH: schema, references, duplicates, answer balance, counts toward docs/apush-plan.md targets
{ const H = ctx.HIST, us = QUESTIONS.filter(q => q.c === 'apush' && !q.retired), evIds = new Set(H.evidence.map(e => e.id)), norm = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const topicOk = (u, t) => new RegExp(`^${u + 1}\\.\\d{1,2}$`).test(t) && (!H.TOPICS || H.TOPICS[t]);
  const qtext = new Map(), pos = [0, 0, 0, 0];
  for (const q of us) { const tag = q.id;
    if (!/^ush\d-/.test(q.id)) bad(`${tag}: APUSH ids start with ush<unit>-`);
    if (!topicOk(q.u, q.t)) bad(`${tag}: topic ${q.t} not in unit ${q.u + 1}`);
    if (!H.SKILLS[q.sk]) bad(`${tag}: unknown skill ${q.sk}`);
    if (!q.th.length || q.th.some(t => !H.THEMES[t])) bad(`${tag}: themes ${q.th}`);
    if (q.s && !H.stims[q.s]) bad(`${tag}: missing stimulus ${q.s}`);
    (q.docs || []).forEach(d => H.stims[d] || bad(`${tag}: missing document ${d}`));
    (q.src || []).forEach(x => !x.startsWith('ev-') || evIds.has(x) || bad(`${tag}: unknown evidence ${x}`));
    const k = norm((q.s || '') + q.q); if (qtext.has(k)) bad(`${tag}: duplicate of ${qtext.get(k)}`); else qtext.set(k, tag);
    if (q.type === 'mcq') { if (q.ch.length !== 4 || q.why?.length !== 4 || q.why.some(w => String(w).trim().length < 20)) bad(`${tag}: needs 4 choices and 4 explanations`); else pos[q.a]++;
      if (new Set(q.ch.map(norm)).size !== 4) bad(`${tag}: repeated choice`); }
    if (q.type === 'frq') { if (!['saq', 'dbq', 'leq'].includes(q.kind)) bad(`${tag}: kind ${q.kind}`);
      const pts = q.rubric.reduce((s, r) => s + r[0], 0); if (pts !== { saq: 3, dbq: 7, leq: 6 }[q.kind]) bad(`${tag}: ${q.kind} worth ${pts} points`);
      if (q.kind === 'dbq' && (q.docs || []).length !== 7) bad(`${tag}: DBQ needs 7 documents`);
      if (String(q.sample || '').length < (q.kind === 'saq' ? 200 : 1500)) bad(`${tag}: model response too short`); } }
  for (const [k, im] of Object.entries(H.images || {})) { if (!im.alt || !im.cap || !im.credit || !fs.existsSync(path.join(root, 'img', im.f))) bad(`image ${k}: missing file, alt, caption or credit`); if (im.ev && !evIds.has(im.ev)) bad(`image ${k}: unknown evidence ${im.ev}`); }
  for (const s of Object.values(H.stims)) { if (!s.credit) bad(`stimulus ${s.id}: no source credit`); if (s.kind === 'image' && (!s.alt || !fs.existsSync(path.join(root, s.img)))) bad(`stimulus ${s.id}: image or alt missing`);
    if (s.kind === 'table' && !(Array.isArray(s.rows) ? s.rows.length > 1 : String(s.text || '').split('\n').filter(l => /^\s*\|/.test(l)).length > 2)) bad(`stimulus ${s.id}: table has no rows`); }
  for (const e of H.evidence) { for (const f of ['name', 'date', 'type', 'def', 'ctx', 'sig', 'use']) if (!String(e[f] || '').trim()) bad(`${e.id}: evidence missing ${f}`);
    if (!H.TYPES[e.type]) bad(`${e.id}: type ${e.type}`); if (!e.src?.length) bad(`${e.id}: no source`); (e.rel || []).forEach(r => evIds.has(r) || bad(`${e.id}: unknown related ${r}`)); (e.t || []).forEach(t => topicOk(e.u, t) || bad(`${e.id}: topic ${t}`)); }
  if (evIds.size !== H.evidence.length) bad('APUSH: duplicate evidence id');
  { const g = fs.readFileSync(path.join(root, 'js/guides/apush.js'), 'utf8'), miss = [...new Set([...g.matchAll(/\[\[(ev-[a-z0-9-]+)\]\]/g)].map(m => m[1]))].filter(i => !evIds.has(i)); if (miss.length) console.log(`note: ${miss.length} guide evidence links not yet written`); if (process.env.STRICT && miss.length) bad('guide links to unknown evidence: ' + miss.join(', ')); }
  const n = us.filter(q => q.type === 'mcq').length; if (n >= 40 && Math.min(...pos) < n * 0.18) bad(`APUSH answer positions unbalanced: ${pos}`);
  for (let u = 0; u < 9; u++) { const m = us.filter(q => q.type === 'mcq' && q.u === u), lg = m.filter(q => { const l = q.ch.map(c => c.length), x = Math.max(...l); return l[q.a] === x && l.filter(y => y === x).length === 1; }).length;
    if (m.length >= 20 && lg > m.length * 0.4) bad(`APUSH unit ${u + 1}: key is the longest choice in ${lg}/${m.length} MCQs (max 40%; tools/apush-quality.js)`);
    m.forEach(q => { const o = Math.max(...q.ch.filter((_, k) => k !== q.a).map(c => c.length)); if (q.ch[q.a].length > 1.5 * o) bad(`${q.id}: key over 1.5x the longest distractor`); }); }
  const kind = k => us.filter(q => q.kind === k).length;
  ok(`apush: ${n} MCQ, ${kind('saq')} SAQ, ${kind('dbq')} DBQ, ${kind('leq')} LEQ, ${H.evidence.length} evidence, ${H.cards.filter(x => x.c === "apush").length} extra cards, ${Object.keys(H.stims).filter(k => !/^(mac|psy)-/.test(k)).length} stimuli`); }
// AP Macroeconomics, AP Psychology and AP Statistics: schema, duplicates, answer-length balance (docs/macro-plan.md, docs/psych-plan.md, docs/stats-plan.md)
for (const C of [{ c: 'ap-macro', p: 'mac', n: 6, pts: { long: 10, short: 5 }, label: 'Macro' }, { c: 'ap-psych', p: 'psy', n: 5, pts: { aaq: 7, ebq: 7 }, label: 'Psych' }, { c: 'ap-stats', p: 'sta', n: 5, pts: { fq1: 10, fq2: 10, fq3: 10, fq4: 10 }, label: 'Stats' }, { c: 'ap-chem', p: 'chm', n: 9, pts: { long: 10, short: 4 }, label: 'Chem' }]) {
  const ms = QUESTIONS.filter(q => q.c === C.c && !q.retired), norm = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), seen = new Map(), ids = new Set();
  if (!ms.some(q => q.id.startsWith(C.p))) continue; // course not rebuilt yet (only legacy items loaded)
  for (const q of ms) { const tag = q.id;
    if (!new RegExp(`^${C.p}[1-${C.n}]-(m\\d{3}|f\\d{2})$`).test(q.id) || +q.id[C.p.length] !== q.u + 1) bad(`${tag}: ids are ${C.p}<unit>-m### or ${C.p}<unit>-f##`);
    if (ids.has(q.id)) bad(`${tag}: duplicate id`); ids.add(q.id);
    if (!new RegExp(`^${q.u + 1}\\.[1-9]\\d?$`).test(q.t)) bad(`${tag}: topic ${q.t} not in unit ${q.u + 1}`);
    const k = norm(q.q); if (seen.has(k)) bad(`${tag}: duplicate of ${seen.get(k)}`); else seen.set(k, tag);
    if (q.s && !ctx.HIST.stims[q.s]) bad(`${tag}: missing stimulus ${q.s}`);
    if (q.type === 'mcq') { if (q.ch.length !== 4 || q.why?.length !== 4 || q.why.some(w => String(w).trim().length < 20)) bad(`${tag}: needs 4 choices and 4 explanations`);
      if (new Set(q.ch.map(c => c.toLowerCase().replace(/\s+/g, ' ').trim())).size !== 4) bad(`${tag}: repeated choice`); // symbols matter in math choices
      const o = Math.max(...q.ch.filter((_, k) => k !== q.a).map(c => c.length)); if (q.ch[q.a].length > 1.5 * o) bad(`${tag}: key over 1.5x the longest distractor`); }
    if (q.type === 'frq') { const pts = q.rubric.reduce((s, r) => s + r[0], 0); if (pts !== C.pts[q.kind]) bad(`${tag}: ${q.kind} worth ${pts} points`); if (String(q.sample || '').length < 300) bad(`${tag}: model response too short`); } }
  for (let u = 0; u < C.n; u++) { const m = ms.filter(q => q.type === 'mcq' && q.u === u), lg = m.filter(q => { const l = q.ch.map(c => c.length), x = Math.max(...l); return l[q.a] === x && l.filter(y => y === x).length === 1; }).length;
    if (m.length >= 20 && lg > m.length * 0.4) bad(`${C.label} unit ${u + 1}: key is the longest choice in ${lg}/${m.length} MCQs (max 40%)`); }
  ok(`${C.c}: ${ms.filter(q => q.type !== 'frq').length} MCQ/numeric, ${ms.filter(q => q.type === 'frq').length} FRQ, ${ctx.HIST.cards.filter(x => x.c === C.c).length} cards, ${Object.keys(ctx.HIST.stims).filter(k => k.startsWith(C.p + '-')).length} figures`); }

for (const [id, m] of Object.entries(COURSE_META || {})) { const w = { one: 1, two: 2, three: 3, four: 4, five: 5 }, x = String(m.blurb || '').match(/\b(\d+|one|two|three|four|five) (?:full-length )?(?:practice )?exams?\b/i), n = (ctx.EXAMS || []).filter(e => e.course === id).length;
  if (x && (w[x[1].toLowerCase()] || +x[1]) !== n) bad(`${id}: blurb says ${x[0]} but exams.js has ${n}`); }
for (const b of ['apush', 'macro', 'psych', 'stats', 'chem']) { // exams.js must equal what each builder prints, so a growing bank cannot silently change an exam
  const out = JSON.parse('[' + execFileSync('node', [path.join(__dirname, `build-${b}-exams.js`)], { cwd: path.join(__dirname, '..'), encoding: 'utf8' }) + ']');
  out.forEach(x => { if (JSON.stringify(x) !== JSON.stringify((ctx.EXAMS || []).find(e => e.id === x.id))) bad(`exam ${x.id}: differs from tools/build-${b}-exams.js output`); });
}
try { execFileSync('node', [path.join(__dirname, 'guide-lint.js'), 'all', '--brief'], { encoding: 'utf8' }); } catch (e) { bad('guide-lint errors (run node tools/guide-lint.js all):\n' + (e.stdout || '').split('\n').filter(l => /ERR/.test(l)).slice(0, 20).join('\n')); }
if (errs.length) { console.error(errs.map(e => 'FAIL ' + e).join('\n')); process.exit(1); }
console.log('All checks passed');
