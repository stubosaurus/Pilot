// APUSH MCQ quality report: answer-length bias (correct choice longest) per unit. Usage: node tools/apush-quality.js [--list]
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = global; global.QUESTIONS = [];
const dir = path.join(root, 'js/data/apush');
for (const f of fs.readdirSync(dir).sort((a, b) => (a === 'core.js' ? -1 : b === 'core.js' ? 1 : 0))) new Function(fs.readFileSync(path.join(dir, f), 'utf8'))();
const Q = QUESTIONS.filter(q => q.c === 'apush' && !q.retired && q.type === 'mcq');
const longest = q => { const L = q.ch.map(c => c.length), m = Math.max(...L); return L[q.a] === m && L.filter(x => x === m).length === 1; };
const shortest = q => { const L = q.ch.map(c => c.length), m = Math.min(...L); return L[q.a] === m && L.filter(x => x === m).length === 1; };
const ratio = q => q.ch[q.a].length / Math.max(...q.ch.filter((_, i) => i !== q.a).map(c => c.length));
const by = {};
for (const q of Q) { const b = by[q.u + 1] ||= { n: 0, longest: 0, far: 0 }; b.n++; if (longest(q)) b.longest++; if (shortest(q)) b.short = (b.short || 0) + 1; if (ratio(q) > 1.5) b.far++; }
for (const [u, b] of Object.entries(by)) console.log(`U${u}: ${b.n} MCQ, correct is longest in ${b.longest} (${Math.round(100 * b.longest / b.n)}%), shortest in ${b.short || 0}, >1.5x next longest in ${b.far}`);
const all = Q.filter(longest).length; console.log(`all: ${all}/${Q.length} (${Math.round(100 * all / Q.length)}%); chance is ~25%`);
if (process.argv[2] === '--list') for (const q of Q) if (ratio(q) > 1.5) console.log(q.id, Math.round(ratio(q) * 10) / 10);
