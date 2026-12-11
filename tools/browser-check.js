// Browser checks: axe (WCAG 2.2 AA) on routes and interactive states in both themes, 390px overflow,
// malformed-import test, 0 page errors. Dev-only; needs Playwright and axe-core:
//   AXE=/path/to/axe-core/axe.min.js node tools/browser-check.js
const submitNow = async p => { await p.waitForTimeout(100); const s = p.getByRole('button', { name: 'Submit now' }); if (await s.count()) await s.click(); };
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..'), axeSrc = fs.readFileSync(process.env.AXE || require.resolve('axe-core/axe.min.js'), 'utf8');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const routes = ['#/', '#/guides', '#/guides/ap-bio', '#/guides/ap-bio?u=2', '#/course/ap-bio', '#/practice', '#/unlimited', '#/bookmarks', '#/account', '#/cards/ap-bio?u=2', '#/dashboard', '#/archive', '#/leaderboard', '#/shop', '#/achievements', '#/profile', '#/legal/privacy', '#/course/ap-chem'];
// Interactive states: [name, start route, steps]
const states = [
  ['unlimited answered', '#/practice', async p => { await p.getByRole('button', { name: 'One at a time' }).click(); await p.waitForSelector('.q'); const c = p.locator('.choice'); if (await c.count()) await c.first().click(); else { await p.locator('#uin').fill('1'); await p.getByRole('button', { name: 'Check' }).click(); } }],
  ['test grading', '#/course/ap-bio', async p => { await p.getByRole('button', { name: 'Free-response practice' }).click(); await p.getByRole('button', { name: 'Submit test' }).click(); await submitNow(p); }],
  ['test review', '#/course/ap-bio', async p => { await p.getByRole('button', { name: /Quiz/ }).first().click(); await p.locator('.q .choice').first().click(); await p.getByRole('button', { name: 'Submit test' }).click(); await submitNow(p); }],
  ['report dialog', '#/practice', async p => { await p.getByRole('button', { name: 'One at a time' }).click(); await p.getByRole('button', { name: 'Report a problem with this question' }).first().click(); }],
  ['archive detail', '#/course/ap-bio', async p => { await p.getByRole('button', { name: /Quiz/ }).first().click(); await p.getByRole('button', { name: 'Submit test' }).click(); await submitNow(p); await p.evaluate(() => (location.hash = '#/archive')); await p.waitForTimeout(200); await p.locator('table.t a').first().click(); }],
  ['exam briefing', '#/course/ap-bio', async p => { await p.getByRole('button', { name: /full-length practice exam 2/ }).click(); }],
  ['full-length exam', '#/course/ap-bio', async p => { await p.getByRole('button', { name: /full-length practice exam 2/ }).click(); await p.getByRole('button', { name: 'Start exam' }).click(); await p.locator('.qnav summary').click(); }],
  ['submit review dialog', '#/course/ap-bio', async p => { await p.getByRole('button', { name: /Quiz/ }).first().click(); await p.getByRole('button', { name: 'Submit test' }).click(); }],
  ['flashcard chooser', '#/cards/ap-bio?u=2', async () => {}],
];
const fails = [], log = m => console.log(m);
(async () => {
  await new Promise(r => server.listen(0, r)); const base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch();
  const T = 5000; // fail fast on a missing control
  const page = async (w, errs) => { const ctx = await b.newContext({ bypassCSP: true, viewport: { width: w, height: 850 } }), p = await ctx.newPage(); p.setDefaultTimeout(T); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); return p; };
  const axe = async (p, tag) => { await p.addScriptTag({ content: axeSrc }); const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => `${v.id} (${v.nodes.length})`)); if (v.length) fails.push(`axe ${tag}: ${v.join(', ')}`); };
  // Let entrance motion finish (sections below the fold reveal when scrolled to), so contrast is measured on final colors.
  const settle = async p => { await p.waitForTimeout(150); await p.evaluate(() => { document.querySelectorAll('.rv-wait').forEach(e => e.classList.remove('rv-wait')); return Promise.all(document.getAnimations().filter(a => isFinite(a.effect?.getComputedTiming().endTime)).map(a => a.finished.catch(() => {}))); }); };
  for (const theme of ['default', 'toggled']) {
    const errs = [], p = await page(1280, errs);
    const go = async r => { await p.goto('about:blank'); await p.goto(base + r); await settle(p); if (theme === 'toggled') { await p.click('#themeBtn'); await p.click('#look [data-args="[false]"]'); await p.click('#look [data-click=lookClose]'); await settle(p); } };
    for (const r of routes) { await go(r); await axe(p, `${theme} ${r}`); }
    for (const [name, start, steps] of states) { await go(start); try { await steps(p); await settle(p); await axe(p, `${theme} ${name}`); } catch (e) { fails.push(`state ${name}: ${e.message.split('\n')[0]}`); } }
    if (errs.length) fails.push(`page errors (${theme}): ${errs.join(' | ')}`);
    log(`ok   axe ${theme}: ${routes.length} routes, ${states.length} states`);
  }
  { const errs = [], p = await page(1280, errs), bad = []; await p.goto(base + '#/'); await settle(p); await p.addScriptTag({ content: axeSrc });
    const pals = ['teal', 'blue', 'indigo', 'violet', 'plum', 'rose', 'coral', 'amber', 'olive', 'green', 'slate', 'graphite'];
    const cc = async tag => { const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['color-contrast'] })).violations.map(v => v.nodes.length)); if (v.length) bad.push(`${tag}: ${v} nodes`); };
    // Test states: exam with a flagged question and open navigator, rubric grading, result review; the resume banner shows on the routes.
    const testSteps = [['exam answering', () => { A.exam('ap-bio-2'); }, () => { A.begin(); const T = A.test; T.ans[T.qids[0]] = 0; T.flag = { [T.qids[1]]: true }; T.navOpen = true; render(); }],
      ['exam grading', () => { const T = A.test; T.sec = T.secs.length - 1; A.submit(true); }], ['exam review', () => A.finish()]];
    for (const mode of [true, false]) for (const pal of pals) { const tag = `${pal} ${mode ? 'light' : 'dark'}`; await p.evaluate(([pl, m]) => { A.palette(pl); A.mode(m); A.pending = { title: 'Contrast check', qids: ['x'], ans: {}, phase: 'answer' }; }, [pal, mode]);
      for (const r of ['#/', '#/course/ap-bio', '#/guides/ap-bio?u=2', '#/dashboard']) { await p.evaluate(h => { location.hash = h; }, r); await settle(p); await cc(`${tag} ${r}`); }
      await p.evaluate(() => { A.pending = null; });
      for (const [name, ...fs] of testSteps) { for (const f of fs) { await p.evaluate(f); await settle(p); } await cc(`${tag} ${name}`); } }
    if (bad.length || errs.length) fails.push(`palette contrast: ${bad.concat(errs).join(' | ')}`); log(`ok   contrast: ${pals.length} palettes x 2 modes x 4 routes (with resume banner) and 3 test states`); }
  { const errs = [], p = await page(390, errs);
    for (const r of routes) { await p.goto(base + r); await settle(p); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fails.push(`overflow at 390: ${r}`); }
    if (errs.length) fails.push(`page errors (390): ${errs.join(' | ')}`); log(`ok   overflow 390: ${routes.length} routes`); }
  for (const w of [768, 1440]) { const errs = [], p = await page(w, errs);
    for (const r of [...routes, '#/guides/apush?u=5', '#/evidence/apush']) { await p.goto(base + r); await settle(p); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fails.push(`overflow at ${w}: ${r}`); }
    if (errs.length) fails.push(`page errors (${w}): ${errs.join(' | ')}`); log(`ok   overflow ${w}: ${routes.length + 2} routes`); }
  { const errs = [], p = await page(390, errs); await p.goto(base + '#/'); await settle(p); await p.evaluate(() => { A.textSize('xl'); A.motion('reduce'); A.lookClose(); });
    for (const r of routes) { await p.goto(base + r); await settle(p); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth || document.documentElement.dataset.text !== 'xl')) fails.push(`overflow at 390 (text xl): ${r}`); }
    if (errs.length) fails.push(`page errors (390 xl): ${errs.join(' | ')}`); log(`ok   overflow 390 at largest text: ${routes.length} routes`); }
  { const errs = [], p = await page(1280, errs);
    await p.goto(base + '#/profile'); await settle(p);
    const bad = { favs: [{ course: 'nope' }, 7], tests: [{ id: 'x', qids: ['zz'] }, null], bookmarks: [1, 'missing'], courses: { x: 'y' }, units: 5, equipped: { avatar: '<img src=x onerror=alert(1)>' }, sparks: -50, daily: [] };
    await p.locator('input[type=file]').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(bad)) }); await settle(p);
    for (const r of routes) { await p.goto(base + r); await settle(p); }
    if (errs.length) fails.push(`malformed import: ${errs.join(' | ')}`); log('ok   malformed import, then all routes'); }
  { const errs = [], p = await page(1280, errs);
    await p.goto(base + '#/practice'); await settle(p); await p.getByRole('button', { name: 'Start timed test' }).click(); await settle(p);
    const c = p.locator('.q .choice').first(); await c.focus(); await p.keyboard.press('Space');
    const kept = await p.evaluate(() => document.activeElement.matches('.choice[aria-pressed=true]'));
    if (!kept || errs.length) fails.push(`keyboard focus lost after choosing an answer ${errs.join(' | ')}`); log('ok   keyboard focus kept after answer'); }
  await b.close(); server.close();
  if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); process.exit(1); }
  log('All browser checks passed');
})().catch(e => { console.error(e); process.exit(1); });
