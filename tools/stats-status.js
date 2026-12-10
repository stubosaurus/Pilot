// AP Statistics status vs docs/stats-plan.md targets. Usage: node tools/stats-status.js
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-stats']?.files || []) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const Q = (window.QUESTIONS || []).filter(q => q.c === 'ap-stats' && !q.retired), N = [13, 12, 15, 10, 5];
const src = fs.existsSync('js/guides/ap-stats.js') ? fs.readFileSync('js/guides/ap-stats.js', 'utf8') : '', topics = {}, tests = {};
let cur = null; for (const line of src.split('\n')) { const m = line.match(/^## (\d\.\d+) /); if (m) cur = m[1]; else if (/^# /.test(line)) cur = null; else if (cur) { topics[cur] = (topics[cur] || 0) + line.split(/\s+/).filter(Boolean).length; if (/^\?\?\? /.test(line)) tests[cur] = (tests[cur] || 0) + 1; } }
let short = 0; console.log('Unit   MCQ     topics(guide/CED)  topics with >=2 MCQ  cards');
for (let u = 0; u < 5; u++) {
  const m = Q.filter(q => q.u === u && q.type !== 'frq'), tp = Object.keys(topics).filter(k => k.startsWith(u + 1 + '.'));
  const cov = [...Array(N[u])].filter((_, i) => m.filter(q => q.t === `${u + 1}.${i + 1}`).length >= 2).length, cards = (window.HIST?.cards || []).filter(c => c.c === 'ap-stats' && c.u === u).length;
  short += Math.max(0, 40 - m.length) + (N[u] - cov) + Math.max(0, 15 - cards) + (N[u] - tp.length);
  console.log(`U${u + 1}    ${m.length}/40`.padEnd(14) + `${tp.length}/${N[u]}`.padEnd(19) + `${cov}/${N[u]}`.padEnd(21) + `${cards}/15`);
}
const kinds = ['fq1', 'fq2', 'fq3', 'fq4'].map(k => Q.filter(q => q.kind === k).length); short += kinds.reduce((s, n) => s + Math.max(0, 2 - n), 0);
const noTest = Object.keys(topics).filter(t => !tests[t]);
console.log(`FRQ by type (target 2 each): ${kinds.join(' ')}; guide words ${Object.values(topics).reduce((a, b) => a + b, 0)}; topics without self-tests: ${noTest.join(' ') || 'none'}; short of targets: ${short}`);
for (let u = 0; u < 5; u++) { const m = Q.filter(q => q.u === u && q.type === 'mcq'); if (!m.length) continue; const lg = m.filter(q => { const l = q.ch.map(c => c.length), x = Math.max(...l); return l[q.a] === x && l.filter(y => y === x).length === 1; }).length; console.log(`U${u + 1} key longest in ${lg}/${m.length} (${Math.round(100 * lg / m.length)}%)`); }
