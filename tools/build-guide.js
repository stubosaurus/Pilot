// Build a course guide from markdown drafts: node tools/build-guide.js apush
// Concatenates docs/<id>-drafts/intro.md, u1.md … uN.md (and outro.md if present) into js/guides/<id>.js.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), id = process.argv[2];
const dir = path.join(root, 'docs', `${id}-drafts`), parts = ['intro.md', ...[...Array(20)].map((_, i) => `u${i + 1}.md`), 'outro.md'].map(f => path.join(dir, f)).filter(f => fs.existsSync(f));
let md = parts.map(f => fs.readFileSync(f, 'utf8').trim()).join('\n\n');
// "!img <id>" expands from img/<id>/credits.json (centralized captions, alt text and attribution)
const credFile = path.join(root, 'img', id, 'credits.json'), cred = fs.existsSync(credFile) ? JSON.parse(fs.readFileSync(credFile, 'utf8')) : {}, chartFile = path.join(root, 'img', id, 'charts.json');
if (fs.existsSync(chartFile)) Object.assign(cred, JSON.parse(fs.readFileSync(chartFile, 'utf8')));
md = md.replace(/^!img ([\w-]+)\s*$/gm, (_, k) => {
  let c = cred[k]; if (!c) { console.error('Unknown image id ' + k); process.exit(1); }
  const lic = /^PD-USGov|^PD-USGov/i.test(c.license) ? 'Public domain (U.S. government work)' : /^PD/i.test(c.license) ? 'Public domain' : /^cc-zero|^cc0/i.test(c.license) ? 'CC0' : c.license.replace(/^cc-by-sa-/i, 'CC BY-SA ').replace(/^cc-by-/i, 'CC BY ');
  c = Object.assign({}, c, { license: lic });
  const credit = !c.commons ? (c.license === 'Original diagram' ? 'Original diagram by PolyFive. Based on: ' : 'Original chart by PolyFive. Data: ') + c.source : [c.author, c.date].filter(Boolean).join(', ') + (c.loc ? '. Library of Congress' : c.nara ? '. National Archives' : '') + '. ' + c.license + ', via Wikimedia Commons';
  return `!fig ${c.file} | ${c.caption} || ${c.alt} || ${c.w}x${c.h} || ${credit} || ${c.url}`;
});
if (/`|\$\{/.test(md)) { console.error('Drafts contain a backtick or ${, which would break String.raw'); process.exit(1); }
fs.writeFileSync(path.join(root, 'js', 'guides', `${id}.js`), `GUIDES['${id}'] = String.raw\`\n${md}\n\`;\n`);
console.log(`js/guides/${id}.js from ${parts.length} drafts, ${md.split(/\s+/).length} words`);
