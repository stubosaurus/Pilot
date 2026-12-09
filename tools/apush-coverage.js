// Regenerates the per-topic table in docs/apush-coverage.md from the data. Usage: node tools/apush-coverage.js
const fs = require('fs'), vm = require('vm');
global.window = global;
vm.runInThisContext(fs.readFileSync('js/data/courses.js', 'utf8'));
for (const f of COURSE_META.apush.files) vm.runInThisContext(fs.readFileSync(f, 'utf8'));
global.GUIDES = {}; vm.runInThisContext(fs.readFileSync('js/guides/apush.js', 'utf8'));
const H = window.HIST, Q = window.QUESTIONS.filter(q => q.c === 'apush');
const guide = Object.values(GUIDES).join('\n'), sec = {};
guide.split(/^## /m).slice(1).forEach(s => { const m = s.match(/^(\d+\.\d+)/); if (m) sec[m[1]] = s; });
const has = (x, t) => [].concat(x || []).includes(t);
const p = 'docs/apush-coverage.md', md = fs.readFileSync(p, 'utf8').split('\n');
let n = 0, done = 0;
const out = md.map(l => {
  const m = l.match(/^\| (\d+\.\d+) \| ([^|]+) \|/); if (!m) return l;
  const t = m[1], s = sec[t] || '';
  const words = s.split(/\s+/).filter(Boolean).length;
  const mcq = Q.filter(q => q.type === 'mcq' && has(q.t, t)).length, frq = Q.filter(q => q.type !== 'mcq' && has(q.t, t)).length;
  const cards = Object.values(H.cards).filter(c => has(c.t, t)).length, ev = Object.values(H.evidence).filter(e => has(e.t, t)).length;
  const vis = (s.match(/^!(img|fig) /gm) || []).length + Object.values(H.images || {}).filter(i => i.t === t && !s.includes(i.f)).length;
  const skill = /^(Contextualizing|Comparison|Causation|Continuity)/.test(m[2].trim());
  const ok = words >= 500 && mcq >= 1 && (ev >= 1 || skill); n++; if (ok) done++;
  return `| ${t} | ${m[2].trim()} | ${words} | ${mcq} | ${frq} | ${cards} | ${ev} | ${vis} | ${ok ? (skill && !ev ? 'drafted (skill topic)' : 'drafted (self-checked)') : 'partial'} |`;
});
fs.writeFileSync(p, out.join('\n'));
console.log(`topics ${n}, drafted ${done}, partial ${n - done}`);
