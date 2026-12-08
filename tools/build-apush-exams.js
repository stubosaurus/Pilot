// Prints the APUSH exam entries for js/data/exams.js (deterministic, no overlap). Usage: node tools/build-apush-exams.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = global; global.QUESTIONS = [];
const files = [...fs.readdirSync(path.join(root, 'js/data/apush'))].sort((a, b) => (a === 'core.js' ? -1 : b === 'core.js' ? 1 : 0));
for (const f of files) new Function(fs.readFileSync(path.join(root, 'js/data/apush', f), 'utf8'))();
const Q = QUESTIONS.filter(q => q.c === 'apush' && !q.retired);
const counts = [3, 4, 7, 7, 7, 7, 8, 8, 4]; // 55 MCQ by period weight
const pick = (arr, k, n) => arr.filter((_, i) => i % 3 === k).slice(0, n);
const spread = (xs, n) => xs.length <= n ? xs : Array.from({ length: n }, (_, i) => xs[Math.floor(i * xs.length / n)]);
const out = [];
for (let k = 0; k < 3; k++) {
  const mcq = counts.flatMap((n, u) => pick(Q.filter(q => q.type === 'mcq' && q.u === u).map(q => q.id), k, n));
  const saqU = [[1, 4, 2], [2, 5, 7], [3, 6, 8]][k]; // units (0-based): one per SAQ slot
  const saq = saqU.map((u, i) => Q.filter(q => q.kind === 'saq' && q.u === u).map(q => q.id)[[0, 2, 4][k] + (i % 2)]);
  const dbq = Q.filter(q => q.kind === 'dbq').map(q => q.id), leq = Q.filter(q => q.kind === 'leq').map(q => q.id);
  const dpick = [dbq[0 + k], dbq[4 + k], dbq[8 + k]], d = dpick[k];
  const l = [leq[6 + k * 3 % 7], leq[12 + k], leq[19 + k]][k];
  out.push({ id: 'apush-' + (k + 1), course: 'apush', title: 'AP U.S. History: full-length practice exam ' + (k + 1), time: 195, mcq, frq: [...saq, d, l], note: '55 multiple choice, 3 short answer, 1 DBQ, 1 long essay' });
}
console.log(out.map(x => '  ' + JSON.stringify(x)).join(',\n'));
