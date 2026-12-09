// APUSH status vs docs/apush-plan.md targets (per unit). node tools/apush-status.js
const fs = require('fs'), vm = require('vm'), p = require('path'), r = p.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const dir = p.join(r, 'js/data/apush');
for (const f of fs.readdirSync(dir).sort((a, b) => (a === 'core.js' ? -1 : b === 'core.js' ? 1 : a < b ? -1 : 1))) vm.runInContext(fs.readFileSync(p.join(dir, f), 'utf8'), ctx);
const H = ctx.HIST, Q = (ctx.QUESTIONS || []).filter(q => q.c === 'apush' && !q.retired);
// Per-unit minimums from docs/apush-plan.md (index 0 = Unit 1)
const T = { mcq: [40, 45, 55, 55, 55, 55, 55, 55, 40], saq: [5, 6, 6, 6, 6, 6, 6, 6, 5], dbq: [0, 0, 2, 3, 2, 2, 3, 2, 0], leq: [3, 3, 4, 4, 4, 4, 4, 4, 3], ev: [35, 40, 40, 40, 40, 40, 40, 40, 35], card: [10, 10, 10, 10, 10, 10, 10, 10, 10] };
const n = (u, k) => k === 'ev' ? H.evidence.filter(e => e.u === u).length : k === 'card' ? H.cards.filter(c => c.c === 'apush' && c.u === u).length : Q.filter(q => q.u === u && (k === 'mcq' ? q.type === 'mcq' : q.kind === k)).length;
let short = 0;
console.log('unit  ' + Object.keys(T).map(k => k.padStart(9)).join(''));
for (let u = 0; u < 9; u++) console.log(`U${u + 1}    ` + Object.keys(T).map(k => { const v = n(u, k), ok = v >= T[k][u]; if (!ok) short += T[k][u] - v; return `${v}/${T[k][u]}${ok ? ' ' : '!'}`.padStart(9); }).join(''));
for (let u = 1; u <= 9; u++) { const f = p.join(r, 'docs/apush-drafts', `u${u}.md`), md = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const heads = [...md.matchAll(/^## (\d+\.\d+)/gm)].map(m => m[1]), miss = Object.keys(H.TOPICS).filter(k => k.startsWith(u + '.') && !heads.includes(k));
  if (miss.length) console.log(`U${u} guide missing topics ${miss.join(',')}`); }
const ex = (() => { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(p.join(r, 'js/data/exams.js'), 'utf8'), c); return c.window.EXAMS.filter(x => x.course === 'apush').length; })();
console.log(`exams ${ex}/3${ex < 3 ? '!' : ''}  total short of targets: ${short}`);
