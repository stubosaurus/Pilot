// Prints the APUSH exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-apush-exams.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = global; global.QUESTIONS = [];
const files = [...fs.readdirSync(path.join(root, 'js/data/apush'))].sort((a, b) => (a === 'core.js' ? -1 : b === 'core.js' ? 1 : 0));
for (const f of files) new Function(fs.readFileSync(path.join(root, 'js/data/apush', f), 'utf8'))();
const Q = QUESTIONS.filter(q => q.c === 'apush' && !q.retired);
const counts = [3, 4, 7, 7, 7, 7, 8, 8, 4]; // 55 MCQ by period weight
const pick = (arr, k, n) => arr.filter((_, i) => i % 3 === k).slice(0, n);
const spread = (xs, n) => xs.length <= n ? xs : Array.from({ length: n }, (_, i) => xs[Math.floor(i * xs.length / n)]);
const frqs = [['ush2-s01', 'ush5-s02', 'ush3-s01', 'ush3-d01', 'ush3-l01'], ['ush3-s03', 'ush6-s04', 'ush8-s03', 'ush5-d02', 'ush5-l02'], ['ush4-s05', 'ush7-s06', 'ush9-s05', 'ush8-d01', 'ush8-l01']]; // pinned: 3 SAQ, 1 DBQ, 1 LEQ per exam
const out = [];
for (let k = 0; k < 3; k++) {
  const mcq = counts.flatMap((n, u) => pick(Q.filter(q => q.type === 'mcq' && q.u === u).map(q => q.id), k, n));
  out.push({ id: 'apush-' + (k + 1), course: 'apush', title: 'AP U.S. History: full-length practice exam ' + (k + 1), time: 195, mcq, frq: frqs[k], note: '55 multiple choice, 3 short answer, 1 DBQ, 1 long essay' });
}
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
