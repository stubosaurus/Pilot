// AP Psychology status vs docs/psych-plan.md targets. Usage: node tools/psych-status.js
global.window = global; const fs = require('fs'), vm = require('vm');
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META['ap-psych'].files || []) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
const Q = (window.QUESTIONS || []).filter(q => q.c === 'ap-psych' && !q.retired);
const T = { mcq: [60, 60, 60, 60, 60], frq: [2, 2, 2, 2, 2] };
const g = fs.readFileSync('js/guides/ap-psych.js', 'utf8'), topics = {};
let cur = null; for (const line of g.split('\n')) { const m = line.match(/^## (\d\.\d+) /); if (m) cur = m[1]; else if (/^# /.test(line)) cur = null; else if (cur) topics[cur] = (topics[cur] || 0) + line.split(/\s+/).filter(Boolean).length; }
let short = 0; console.log('Unit   MCQ      FRQ   guide topics>=400w');
for (let u = 0; u < 5; u++) {
  const m = Q.filter(q => q.u === u && q.type !== 'frq').length, f = Q.filter(q => q.u === u && q.type === 'frq').length;
  const tp = Object.keys(topics).filter(k => k.startsWith(u + 1 + '.')), ok = tp.filter(k => topics[k] >= 400).length;
  short += Math.max(0, T.mcq[u] - m) + Math.max(0, T.frq[u] - f);
  console.log(`U${u + 1}    ${m}/${T.mcq[u]}`.padEnd(14) + `${f}/${T.frq[u]}`.padEnd(7) + `${ok}/${tp.length}`);
}
const noQ = Object.keys(topics).filter(t => !Q.some(q => q.t === t));
console.log(`guide topics ${Object.keys(topics).length}/35, words ${Object.values(topics).reduce((a, b) => a + b, 0)}; topics without questions: ${noQ.length}; short of targets: ${short}`);
for (let u = 0; u < 5; u++) { const m = Q.filter(q => q.u === u && q.type === 'mcq'); if (!m.length) continue; const lg = m.filter(q => { const l = q.ch.map(c => c.length), x = Math.max(...l); return l[q.a] === x && l.filter(y => y === x).length === 1; }).length; console.log(`U${u + 1} key longest in ${lg}/${m.length} MCQ (${Math.round(100 * lg / m.length)}%; max 40%)`); }
console.log('cards per unit: ' + [0, 1, 2, 3, 4].map(u => (window.HIST?.cards || []).filter(c => c.c === 'ap-psych' && c.u === u).length).join(' ') + ' (target 15)');
