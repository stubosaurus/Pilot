// Prints the AP Psychology exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-psych-exams.js
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-psych'].files) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const Q = QUESTIONS.filter(q => q.c === 'ap-psych' && !q.retired && +q.id.slice(-3) <= 62); // exams draw on the first 62 items per unit so rebuilds stay identical
const counts = [15, 15, 15, 15, 15]; // 75 MCQ; each unit is 15-25% of the exam
const spread = (xs, n, k) => Array.from({ length: n }, (_, i) => xs[(Math.floor(i * xs.length / n) + k) % xs.length]);
const frqs = [['psy1-f01', 'psy3-f02'], ['psy2-f01', 'psy5-f02'], ['psy4-f01', 'psy2-f02']], offs = [0, 2, 1]; // exams 1-2 unchanged; offset 1 fits between them
const out = [0, 1, 2].map(k => ({ id: 'ap-psych-' + (k + 1), course: 'ap-psych', title: 'AP Psychology: full-length practice exam ' + (k + 1), time: 160,
  mcq: counts.flatMap((n, u) => spread(Q.filter(q => q.type === 'mcq' && q.u === u).map(q => q.id), n, offs[k])), frq: frqs[k], note: '75 multiple choice (90 min), 1 article analysis and 1 evidence-based question (70 min)' }));
{ const used = new Set(out.flatMap(x => x.mcq)), Q4 = QUESTIONS.filter(q => q.c === 'ap-psych' && !q.retired && q.type === 'mcq' && +q.id.slice(-3) <= 65 && !used.has(q.id)); // exam 4: the items no other exam uses (first 65 per unit)
  out.push({ id: 'ap-psych-4', course: 'ap-psych', title: 'AP Psychology: full-length practice exam 4', time: 160, mcq: counts.flatMap((n, u) => spread(Q4.filter(q => q.u === u).map(q => q.id), n, 0)), frq: ['psy3-f03', 'psy1-f04'], note: out[0].note }); }
const all = out.flatMap(x => x.mcq); if (new Set(all).size !== all.length) { console.error('overlap'); process.exit(1); }
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
