// Build a course guide from markdown drafts: node tools/build-guide.js apush
// Concatenates docs/<id>-drafts/intro.md, u1.md … uN.md (and outro.md if present) into js/guides/<id>.js.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), id = process.argv[2];
const dir = path.join(root, 'docs', `${id}-drafts`), parts = ['intro.md', ...[...Array(20)].map((_, i) => `u${i + 1}.md`), 'outro.md'].map(f => path.join(dir, f)).filter(f => fs.existsSync(f));
const md = parts.map(f => fs.readFileSync(f, 'utf8').trim()).join('\n\n');
if (/`|\$\{/.test(md)) { console.error('Drafts contain a backtick or ${, which would break String.raw'); process.exit(1); }
fs.writeFileSync(path.join(root, 'js', 'guides', `${id}.js`), `GUIDES['${id}'] = String.raw\`\n${md}\n\`;\n`);
console.log(`js/guides/${id}.js from ${parts.length} drafts, ${md.split(/\s+/).length} words`);
