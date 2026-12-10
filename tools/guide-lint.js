// Editorial lint for study guides. Usage: node tools/guide-lint.js [courseId|all] [--brief] [--topic N.M]
// Hard errors (exit 1): malformed headings, doubled words, unbalanced bold, orphan self-tests, prose evidence link
// glued to a capitalized word, duplicate sentences/paragraphs. Warnings need human judgment: repeated evidence links
// in one topic, near-duplicate sentences in one topic, thin subsections, stock phrasing, short topics.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const args = process.argv.slice(2), brief = args.includes('--brief'), ti = args.indexOf('--topic'), onlyTopic = ti >= 0 ? args[ti + 1] : null;
const want = args.find(a => !a.startsWith('--') && a !== onlyTopic) || 'all';
const ids = want === 'all' ? fs.readdirSync(path.join(root, 'js/guides')).map(f => f.replace(/\.js$/, '')) : [want];
const STOCK = /\b(plays? a (crucial|vital|key|pivotal) role|it is (important|worth) (to note|noting)|delve|tapestry|testament to|in today's world|a myriad of|navigat(e|ing) the complexities|ever-evolving|in conclusion|shed light on|underscores? the importance|rich history|landscape of)\b/i;
let errors = 0, warns = 0;
const words = s => s.replace(/\[\[[^\]]+\]\]|[*_>#|!]/g, ' ').split(/\s+/).filter(Boolean);
const norm = s => s.toLowerCase().replace(/\[\[[^\]]+\]\]/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const sentences = p => p.replace(/\[\[[^\]]+\]\]/g, '').split(/(?<=[.!?])\s+(?=[A-Z"(])/).map(s => s.trim()).filter(s => s.split(' ').length >= 8);
const jac = (a, b) => { const A = new Set(norm(a).split(' ')), B = new Set(norm(b).split(' ')); let i = 0; for (const w of A) if (B.has(w)) i++; return i / (A.size + B.size - i); };
for (const id of ids) {
  const f = path.join(root, 'js/guides', id + '.js'); if (!fs.existsSync(f)) { console.log(`${id}: no guide`); continue; }
  const src = fs.readFileSync(f, 'utf8').match(/String\.raw`([\s\S]*)`/)[1], lines = src.split('\n');
  const out = [], E = (n, m) => { errors++; out.push(`  ERR  L${n}: ${m}`); }, W = (n, m) => { warns++; if (!brief) out.push(`  warn L${n}: ${m}`); };
  const seenSent = new Map(), seenPara = new Map(), topics = []; let topic = null, sub = null, unit = 0;
  const closeSub = () => { if (sub && sub.prose < 12 && !/evidence|key terms|summary|self-test|figure|practice|vocab/i.test(sub.title)) W(sub.n, `thin subsection "${sub.title}" (${sub.prose} words)`); sub = null; };
  const closeTopic = () => { closeSub(); if (!topic) return; topics.push(topic);
    for (const [e, ns] of topic.ev) if (ns.length > 1) W(ns[1], `[[${e}]] cited ${ns.length}x in prose of ${topic.title.slice(0, 40)}`);
    const S = topic.sent; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (jac(S[i].s, S[j].s) > 0.6) W(S[j].n, `near-repeat of L${S[i].n}: "${S[j].s.slice(0, 70)}"`);
    topic = null; };
  let inCallout = false;
  lines.forEach((l, k) => {
    const n = k + 1; let m;
    if ((m = l.match(/^(#{1,6})([^#\s])/))) E(n, 'heading without space');
    if ((m = l.match(/^# (.*)/))) { closeTopic(); if (!/^Unit \d+ — /.test(m[1]) && !/^(Introduction|Overview|Exam|How|Appendix|Glossary|Final|Course|About|Review)/i.test(m[1])) W(n, `unit heading "${m[1]}" not "Unit N — Title"`); unit++; return; }
    if ((m = l.match(/^## (.*)/))) { closeTopic(); topic = { title: m[1], n, w: 0, ev: new Map(), sent: [], h3: new Set() }; return; }
    if ((m = l.match(/^###+ (.*)/))) { closeSub(); if (topic) { const t = m[1].toLowerCase(); if (topic.h3.has(t)) E(n, `duplicate subheading "${m[1]}" in topic`); if (topic.h3.has('connections') && !/exam|evidence|key terms|quick|summary|connect|practice|self-test|common/i.test(t)) W(n, `content subsection "${m[1]}" after Connections: possible appended second pass`); topic.h3.add(t); } sub = { title: m[1], n, prose: 0 }; return; }
    if (/^\|/.test(l) && !/^\|[\s|:-]+\|?\s*$/.test(l)) { const tw = words(l).length; if (sub) sub.prose += tw; if (topic) topic.w += tw; return; }
    if (/^(!fig|!img)/.test(l) || !l.trim()) return;
    if (/^\?\?\? /.test(l) && !/^: /.test(lines[k + 1] || '')) E(n, 'self-test question without ": answer" on next line');
    const body = l.replace(/^(> ?(\[![a-z]+(\|[a-z]+)?\])?|[-*] |\d+\. |\?\?\? |: )/, '');
    const isList = /^\s*([-*]|\d+\.) /.test(l) && /^- (\[\[ev-[^\]]+\]\],? ?)+$/.test(l);
    if ((m = body.match(/\b(\w{2,})\s+\1\b/i)) && !/^(that|had|is|ha|bye|no|so|very|far|again)$/i.test(m[1])) E(n, `doubled word "${m[0]}"`);
    if (((body.match(/\*\*/g) || []).length) % 2) E(n, 'unbalanced **');
    if (/\]\]\s*[A-Z][a-z]/.test(body) && !/\]\],? *$/.test(body)) W(n, 'evidence link followed directly by a capitalized word (missing punctuation?)');
    if (STOCK.test(body)) W(n, `stock phrase "${body.match(STOCK)[0]}"`);
    const wc = words(body).length; if (sub) sub.prose += wc;
    if (topic) {
      topic.w += wc;
      if (!isList && !/^Evidence/i.test(sub?.title || '')) for (const [, e] of body.matchAll(/\[\[(ev-[a-z0-9-]+)\]\]/g)) { if (!topic.ev.has(e)) topic.ev.set(e, []); topic.ev.get(e).push(n); }
      for (const s of sentences(body)) { topic.sent.push({ s, n }); const key = norm(s); if (key.length > 50) { if (seenSent.has(key)) E(n, `sentence repeats L${seenSent.get(key)}: "${s.slice(0, 70)}"`); else seenSent.set(key, n); } }
      const pk = norm(body); if (pk.length > 120) { if (seenPara.has(pk)) E(n, `paragraph repeats L${seenPara.get(pk)}`); else seenPara.set(pk, n); }
    }
  });
  closeTopic();
  const nums = topics.map(t => t.title.match(/^(\d+)\.(\d+)/)).filter(Boolean);
  for (let i = 1; i < nums.length; i++) { const [a, b] = [nums[i - 1], nums[i]]; if (+b[1] === +a[1] && +b[2] !== +a[2] + 1) W(0, `topic numbering jumps ${a[0]} -> ${b[0]}`); }
  const tw = topics.map(t => t.w).sort((a, b) => a - b), med = tw[tw.length >> 1] || 0;
  for (const t of topics) if (t.w < med * 0.4) W(t.n, `short topic "${t.title}" (${t.w} words; median ${med}) — check depth, not length`);
  const shown = onlyTopic ? out.filter(o => { const L = +o.match(/L(\d+)/)?.[1]; const t = topics.find(t => t.title.startsWith(onlyTopic)); const nx = topics[topics.indexOf(t) + 1]; return t && L >= t.n && (!nx || L < nx.n); }) : out;
  console.log(`${id}: ${topics.length} topics, median ${med} words`); if (shown.length) console.log(shown.join('\n'));
}
console.log(`\n${errors} errors, ${warns} warnings (warnings need human review; passing lint is not proof of quality)`);
process.exit(errors ? 1 : 0);
