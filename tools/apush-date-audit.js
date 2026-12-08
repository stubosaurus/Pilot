// Flags APUSH named items that appear with different years across guide, evidence and questions. node tools/apush-date-audit.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const files = ['js/guides/apush.js', ...fs.readdirSync(path.join(root, 'js/data/apush')).map(f => 'js/data/apush/' + f)];
const seen = new Map();
for (const f of files) {
  const t = fs.readFileSync(path.join(root, f), 'utf8');
  // "Name (1854)" where Name is 1-6 capitalized words (allowing of/the/and/v.)
  for (const m of t.matchAll(/((?:[A-Z][\w'’.-]*(?: (?:of|the|and|v\.|on|for|de|in))*\s){0,5}[A-Z][\w'’.-]*) \((1[4-9]\d\d|20[0-2]\d)\)/g)) {
    const name = m[1].replace(/^(The|the|A|An|In|By|After|Before|During|Under) /, '').trim();
    if (name.length < 6) continue;
    const y = m[2], e = seen.get(name) || new Map(); e.set(y, (e.get(y) || []).concat(f.replace('js/data/apush/', '').replace('js/guides/', ''))); seen.set(name, e);
  }
}
let n = 0;
for (const [name, ys] of [...seen].sort()) if (ys.size > 1) { n++; console.log(name + ': ' + [...ys].map(([y, fs]) => `${y} [${[...new Set(fs)].join(',')}]`).join(' | ')); }
console.log(`${n} names with conflicting years`);
