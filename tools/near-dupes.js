// Lists MCQ and numeric pairs in one course whose stem + key share many words (Jaccard >= threshold). Usage: node tools/near-dupes.js <course> [threshold=0.5] [idPrefix]
global.window = global; const fs = require('fs'), vm = require('vm');
const [c = 'ap-psych', th = '0.5', pre = ''] = process.argv.slice(2);
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of ['questions.js', 'bank2.js', ...fs.readdirSync('js/data').filter(f => f.startsWith('bank-bio')).sort()]) vm.runInThisContext(fs.readFileSync('js/data/' + f, 'utf8'));
for (const f of (COURSE_META[c] || {}).files || []) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const tok = s => new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 || /^\d/.test(w)));
const qs = QUESTIONS.filter(q => q.c === c && (q.type === 'mcq' || q.type === 'num') && !q.retired).map(q => [q, tok(q.q + ' ' + (q.ch ? q.ch[q.a] : q.ans))]);
let n = 0;
qs.forEach(([a, A], i) => { if (!a.id.startsWith(pre)) return; qs.slice(pre ? 0 : i + 1).forEach(([b, B]) => { if (a === b) return; const k = [...A].filter(x => B.has(x)).length, j = k / (A.size + B.size - k); if (j >= +th) { n++; console.log(j.toFixed(2), a.id, b.id, '|', a.q.slice(0, 60), '||', b.q.slice(0, 60)); } }); });
console.log(`${n} pair(s) at >= ${th}`);
