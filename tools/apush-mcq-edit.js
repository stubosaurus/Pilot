// MCQ length-bias workflow. Dump: node tools/apush-mcq-edit.js dump <unit>  (items whose key is the longest choice)
// Apply: node tools/apush-mcq-edit.js apply <unit> <patch.json>  (patch: [[old, new], ...]; each old must occur exactly once in u<unit>-mcq.js)
// Or per question: [["ush6-m001", {"old choice": "new choice"}], ...] edits only that question's choice array.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const [cmd, unit, patch] = process.argv.slice(2), file = path.join(root, `js/data/apush/u${unit}-mcq.js`);
if (cmd === 'dump') {
  global.window = global; global.QUESTIONS = [];
  new Function(fs.readFileSync(path.join(root, 'js/data/apush/core.js'), 'utf8'))();
  new Function(fs.readFileSync(file, 'utf8'))();
  for (const q of QUESTIONS.filter(q => q.c === 'apush' && q.type === 'mcq')) {
    const L = q.ch.map(c => c.length), m = Math.max(...L.filter((_, i) => i !== q.a));
    if (L[q.a] >= m) console.log(`${q.id} K${L[q.a]} | ` + q.ch.map((c, i) => (i === q.a ? '*' : '') + c).join(' | '));
  }
} else if (cmd === 'apply') {
  let s = fs.readFileSync(file, 'utf8'); const bad = [];
  const esc = t => "'" + JSON.stringify(t).slice(1, -1).replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
  global.window = global; global.QUESTIONS = [];
  new Function(fs.readFileSync(path.join(root, 'js/data/apush/core.js'), 'utf8'))(); new Function(s)();
  for (const [a, b] of JSON.parse(fs.readFileSync(patch, 'utf8'))) {
    if (typeof b === 'object') {
      const q = QUESTIONS.find(x => x.id === a); if (!q) { bad.push('no id ' + a); continue; }
      const arrs = [...new Set(q.ch)].map(esc), re = /\[('(?:[^'\\]|\\.)*'(?:, '(?:[^'\\]|\\.)*'){3})\]/g;
      const hits = [...s.matchAll(re)].filter(m => arrs.every(x => m[0].includes(x)));
      if (hits.length !== 1) { bad.push(`${hits.length} arrays for ${a}`); continue; }
      let arr = hits[0][0]; for (const [o, n] of Object.entries(b)) { if (!arr.includes(esc(o))) { bad.push(`${a}: no choice ${o}`); continue; } arr = arr.replace(esc(o), () => esc(n)); }
      s = s.slice(0, hits[0].index) + arr + s.slice(hits[0].index + hits[0][0].length); continue;
    }
    const qa = JSON.stringify(a).slice(1, -1).replace(/'/g, "\\'").replace(/\\"/g, '"'), qb = JSON.stringify(b).slice(1, -1).replace(/'/g, "\\'").replace(/\\"/g, '"');
    const n = s.split("'" + qa + "'").length - 1;
    if (n !== 1) { bad.push(`${n}x: ${a}`); continue; }
    s = s.replace("'" + qa + "'", () => "'" + qb + "'");
  }
  fs.writeFileSync(file, s); console.log(bad.length ? 'NOT APPLIED:\n' + bad.join('\n') : 'all applied');
}
