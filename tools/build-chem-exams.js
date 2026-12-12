// Prints the AP Chemistry exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-chem-exams.js
// Exams draw disjoint sets of practice-bank items (the Macro precedent), not exam-only items; see docs/chem-plan.md (Decisions).
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-chem'].files) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const cap = { 1: 59, 2: 60, 3: 90, 4: 52, 5: 53, 6: 44, 7: 54, 8: 56, 9: 51 }; // bank as of 2026-12-12; later items are left out so rebuilds stay identical
const Q = QUESTIONS.filter(q => q.c === 'ap-chem' && q.type === 'mcq' && !q.retired && +q.id.slice(-3) <= cap[+q.id.slice(3, 4)]);
const counts = [5, 6, 13, 5, 6, 5, 6, 9, 5]; // 60 MCQ by CED unit weights (midpoints, scaled to 60)
const spread = (xs, n, k) => Array.from({ length: n }, (_, i) => xs[(Math.floor(i * xs.length / n) + k) % xs.length]);
const frqs = [['chm3-f01', 'chm7-f01', 'chm8-f01', 'chm1-f05', 'chm2-f04', 'chm5-f05', 'chm9-f04'],
  ['chm2-f01', 'chm5-f01', 'chm9-f02', 'chm3-f05', 'chm4-f04', 'chm6-f04', 'chm8-f04'],
  ['chm3-f02', 'chm6-f01', 'chm8-f03', 'chm1-f06', 'chm4-f05', 'chm7-f04', 'chm9-f05']];
const out = [0, 1, 2].map(k => ({ id: 'ap-chem-' + (k + 1), course: 'ap-chem', title: 'AP Chemistry: full-length practice exam ' + (k + 1), time: 195,
  mcq: counts.flatMap((n, u) => spread(Q.filter(q => q.u === u).map(q => q.id), n, k)), frq: frqs[k],
  note: '60 multiple choice (90 min), 3 long and 4 short free-response questions (105 min); drawn from the practice bank' }));
const all = out.flatMap(x => x.mcq).concat(frqs.flat()); if (new Set(all).size !== all.length) { console.error('overlap'); process.exit(1); }
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
