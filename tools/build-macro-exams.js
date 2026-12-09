// Prints the AP Macroeconomics exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-macro-exams.js
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-macro'].files) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const cap = { 1: 35, 2: 45, 3: 65, 4: 64, 5: 63, 6: 47 }; // items added after the exams were built (commit ccfafc1) are left out so rebuilds stay identical
const Q = QUESTIONS.filter(q => q.c === 'ap-macro' && !q.retired && !(+q.id.slice(3, 4) in cap && +q.id.slice(-3) > cap[+q.id.slice(3, 4)]));
const counts = [5, 9, 13, 12, 14, 7]; // 60 MCQ by CED unit weights (midpoints)
const spread = (xs, n, k) => Array.from({ length: n }, (_, i) => xs[(Math.floor(i * xs.length / n) + k) % xs.length]);
const frqs = [['mac3-f01', 'mac4-f02', 'mac6-f03'], ['mac5-f01', 'mac2-f01', 'mac4-f03'], ['mac4-f01', 'mac6-f02', 'mac5-f02']];
const out = [0, 1, 2].map(k => ({ id: 'ap-macro-' + (k + 1), course: 'ap-macro', title: 'AP Macroeconomics: full-length practice exam ' + (k + 1), time: 130,
  mcq: counts.flatMap((n, u) => spread(Q.filter(q => q.type === 'mcq' && q.u === u).map(q => q.id), n, k)), frq: frqs[k], note: '60 multiple choice, 1 long and 2 short free-response questions' }));
{ const used = new Set(out.flatMap(x => x.mcq)), Q4 = QUESTIONS.filter(q => q.c === 'ap-macro' && !q.retired && q.type === 'mcq' && +q.id.slice(-3) <= ({ 1: 40, 2: 55, 3: 73, 4: 70, 5: 72, 6: 54 })[+q.id.slice(3, 4)] && !used.has(q.id)); // exam 4: items no other exam uses (pinned to the bank of 2026-12-09)
  out.push({ id: 'ap-macro-4', course: 'ap-macro', title: 'AP Macroeconomics: full-length practice exam 4', time: 130, mcq: counts.flatMap((n, u) => spread(Q4.filter(q => q.u === u).map(q => q.id), n, 0)), frq: ['mac6-f01', 'mac2-f03', 'mac3-f02'], note: out[0].note }); }
const all = out.flatMap(x => x.mcq); if (new Set(all).size !== all.length) { console.error('overlap'); process.exit(1); }
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
