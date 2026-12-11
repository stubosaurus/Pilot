#!/usr/bin/env node
// Splits worked-example callouts in docs/ap-chem-drafts into paragraphs: a blank "> " line before Method, Steps, Answer and Check lines.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'docs', 'ap-chem-drafts'); let n = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
  const L = fs.readFileSync(path.join(dir, f), 'utf8').split('\n'), out = [];
  L.forEach((l, i) => { if (/^> \*\*(Method|Steps|Answer|Check)[^*]*:\*\*/.test(l) && out.length && out[out.length - 1] !== '>') { out.push('>'); n++; } out.push(l); });
  fs.writeFileSync(path.join(dir, f), out.join('\n'));
}
console.log(n + ' paragraph breaks added');
