// Generates original AP Chemistry diagrams and computed graphs in img/ap-chem/ (deterministic). Usage: node tools/chem-diagrams.js
// Unit files in tools/chem-dia/u<N>.js export { name: [title (accessible name), svg] }.
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'img', 'ap-chem'); fs.mkdirSync(out, { recursive: true });
let n = 0; const names = new Set();
for (let u = 1; u <= 9; u++) { const f = path.join(__dirname, 'chem-dia', `u${u}.js`); if (!fs.existsSync(f)) continue;
  for (const [k, svg] of Object.entries(require(f))) { if (names.has(k)) { console.error('duplicate diagram ' + k); process.exit(1); } names.add(k); fs.writeFileSync(path.join(out, k + '.svg'), svg); n++; } }
console.log(n + ' diagrams written to img/ap-chem/');
