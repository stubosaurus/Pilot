// Prints the AP Statistics exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-stats-exams.js
// Revised exam: 42 MCQ (incl. one 3-question probability set and one 3-question regression set) + 4 ten-point FRQs.
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-stats'].files) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const Q = QUESTIONS.filter(q => q.c === 'ap-stats' && !q.retired && q.type === 'mcq' && !q.s && +q.id.slice(-3) <= 40); // discrete items from the first 40 per unit, so rebuilds stay identical
const counts = [11, 6, 9, 7, 3]; // + 3 + 3 set items = 42, close to the CED unit weights
const spread = (xs, n, k) => Array.from({ length: n }, (_, i) => xs[(Math.floor(i * xs.length / n) + k) % xs.length]);
const sets = [[['sta2-m021', 'sta2-m022', 'sta2-m023'], ['sta5-m023', 'sta5-m024', 'sta5-m025']], [['sta2-m001', 'sta2-m002', 'sta2-m003'], ['sta5-m042', 'sta5-m043', 'sta5-m044']]];
const frqs = [['sta1-f01', 'sta5-f01', 'sta3-f01', 'sta2-f01'], ['sta1-f02', 'sta1-f03', 'sta4-f01', 'sta3-f02']]; // sta1-f04, sta2-f02, sta4-f02, sta4-f03: practice only
const out = [0, 1].map(k => ({ id: 'ap-stats-' + (k + 1), course: 'ap-stats', title: 'AP Statistics: full-length practice exam ' + (k + 1), time: 180,
  mcq: counts.flatMap((n, u) => [...spread(Q.filter(q => q.u === u).map(q => q.id), n, k), ...(u === 1 ? sets[k][0] : u === 4 ? sets[k][1] : [])]), frq: frqs[k],
  note: '42 multiple choice (90 min), 4 free-response questions (90 min): Practices 1-2, Practices 3-4, inference, Practices 2-4' }));
const all = out.flatMap(x => x.mcq); if (new Set(all).size !== all.length || out.some(x => x.mcq.length !== 42 || x.mcq.some(id => !QUESTIONS.some(q => q.id === id)))) { console.error('overlap, count or id error'); process.exit(1); }
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
