// Sets the WxH field of every "!fig ap-chem/<name>.svg" line in docs/ap-chem-drafts to the SVG's real size. Usage: node tools/chem-fixsizes.js
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '..', 'docs', 'ap-chem-drafts'); let n = 0, miss = [];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) { const p = path.join(dir, f);
  const s = fs.readFileSync(p, 'utf8').replace(/^(!fig ap-chem\/([\w-]+)\.svg \| [^\n]*? \|\| [^\n]*? \|\| )(\d*x\d*)( \|\| )/gm, (m, a, name, wh, b) => {
    const svg = path.join(__dirname, '..', 'img', 'ap-chem', name + '.svg'); if (!fs.existsSync(svg)) { miss.push(name); return m; }
    const head = fs.readFileSync(svg, 'utf8').slice(0, 300), w = /width="(\d+)"/.exec(head)[1], h = /height="(\d+)"/.exec(head)[1]; n++; return a + `${w}x${h}` + b; });
  fs.writeFileSync(p, s); }
if (miss.length) { console.error('missing diagrams: ' + miss.join(', ')); process.exit(1); }
console.log(n + ' figure sizes set');
