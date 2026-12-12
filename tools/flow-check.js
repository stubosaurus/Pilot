// Regression checks for scoring, omissions, progress aggregation, rubric self-scoring, exam flow,
// guide anchors, search snippets, flashcards, evidence filters, theme persistence, storage consent, resuming an unfinished test and Guppies.
// Dev-only (needs Playwright): node tools/flow-check.js
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
let fails = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) fails++; };

(async () => {
  await new Promise(r => server.listen(0, r)); const base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch(), errs = [];
  const fresh = async (w = 1280, h = 900, consent = 'save') => {
    const ctx = await b.newContext({ viewport: { width: w, height: h } }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '#/'); if (consent) await p.evaluate(c => { localStorage.setItem('apexly-consent', c); }, consent);
    await p.reload(); await p.waitForTimeout(500); return p;
  };
  const go = async (p, h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(450); };
  const S = p => p.evaluate(() => JSON.parse(JSON.stringify(APX.S)));
  const today = p => p.evaluate(() => APX.day());

  // 1. Omissions: a 10-question quiz with one correct answer.
  { const p = await fresh();
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).nth(1).click(); await p.waitForTimeout(300);
    const first = await p.evaluate(() => { const id = A.test.qids[0]; return QUESTIONS.find(q => q.id === id).a; });
    await p.locator('.q').first().locator('.choice').nth(first).click();
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.waitForTimeout(200);
    ok(/9 unanswered/.test(await p.locator('dialog p').innerText()), 'submit warns about 9 unanswered questions');
    await p.getByRole('button', { name: 'Submit now' }).click(); await p.waitForTimeout(300);
    const sum = await p.locator('.score .muted.small').first().innerText();
    ok(/1 attempted · 1 correct · 0 incorrect · 9 unanswered/.test(sum), 'result separates attempted, correct, incorrect, unanswered: ' + sum);
    const s = await S(p), d = await today(p);
    ok(s.daily[d].a === 1 && s.daily[d].c === 1, 'daily activity counts 1 attempt, not 10');
    ok(s.units['ap-bio'][1].a === 1, 'unit aggregation counts only attempted');
    ok(s.miss.length === 0, 'blanks are not added to the mistake queue');
    ok(s.tests[0].blank.length === 9 && s.tests[0].score === 1 && s.tests[0].max === 10, 'exam score counts blanks as zero (1/10)');
    await p.getByRole('button', { name: /^Unanswered/ }).click(); ok(await p.locator('.q').count() === 9, 'Unanswered filter shows 9 questions');
    await p.getByRole('button', { name: /^Incorrect/ }).click(); ok(await p.locator('.q').count() === 0, 'Incorrect filter shows 0 questions');
    ok(!/self-assessed free responses/.test(await p.locator('main').innerText()), 'MCQ-only result has no free-response boilerplate');
    await go(p, '#/dashboard'); ok(/Attempted today: 1/.test(await p.locator('main').innerText()), 'dashboard says 1 attempted today');
    await p.close(); }

  // 2. One wrong answer goes to the mistake queue; a blank does not.
  { const p = await fresh();
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).nth(1).click(); await p.waitForTimeout(300);
    const [id, a] = await p.evaluate(() => { const id = A.test.qids[0]; return [id, QUESTIONS.find(q => q.id === id).a]; });
    await p.locator('.q').first().locator('.choice').nth((a + 1) % 4).click();
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.getByRole('button', { name: 'Submit now' }).click(); await p.waitForTimeout(300);
    const s = await S(p); ok(s.miss.length === 1 && s.miss[0] === id, 'mistake queue holds exactly the wrong answer');
    await p.close(); }

  // 3. Rubric self-scoring starts unchecked; hints are tentative and quote the response.
  { const p = await fresh();
    await p.evaluate(() => { A.test = { cfg: { course: 'ap-bio', n: 1, time: 10, type: 'frq' }, qids: ['bio4-ap-bio-4'], ans: {}, phase: 'answer', end: null, title: 'FRQ' }; location.hash = '#/test'; }); await p.waitForTimeout(300);
    const txt = 'Secondary active transport uses the sodium gradient maintained by the sodium-potassium pump.';
    await p.locator('textarea').fill(txt); await p.getByRole('button', { name: 'Submit test' }).click(); await p.waitForTimeout(300);
    ok(await p.locator('.rubric input:checked').count() === 0, 'no rubric item is pre-checked');
    const hints = await p.locator('.rubric .hint').allInnerTexts();
    ok(hints.length > 0 && hints.every(h => /^Tentative match/.test(h) && h.includes(txt)), 'hints are labeled tentative and quote the exact response text');
    ok(await p.locator('.parts li').count() === 4, 'FRQ prompt shows 4 labeled parts');
    await p.getByRole('button', { name: 'Finish grading' }).click(); await p.waitForTimeout(300);
    ok((await S(p)).tests[0].score === 0, 'no points without explicit confirmation');
    await p.close(); }

  // 4. Exam briefing, navigator, flags, review before submit.
  { const p = await fresh();
    await go(p, '#/course/ap-stats'); await p.getByRole('button', { name: /full-length practice exam 1/ }).click(); await p.waitForTimeout(300);
    const brief = await p.locator('main').innerText();
    ok(/Before you start/.test(brief) && /42 questions/.test(brief) && /3 hr/.test(brief) && /Saving/.test(brief), 'exam briefing shows sections, timing and save behavior');
    await p.getByRole('button', { name: 'Start exam' }).click(); await p.waitForTimeout(300);
    ok(/^89:5\d|^90:00/.test(await p.locator('#clock').innerText()), 'Section I timer starts at 90 minutes');
    await p.locator('.qnav summary').click(); ok(await p.locator('.qnav ol button').count() === 42, 'navigator lists the 42 Section I questions');
    ok(await p.locator('textarea').count() === 0, 'free-response questions are hidden during Section I');
    await p.locator('#q4').getByRole('button', { name: 'Flag for review' }).click();
    ok(/flagged/.test(await p.locator('.qnav ol button').nth(4).getAttribute('aria-label')), 'flag shows in navigator label');
    await p.locator('.qnav ol button').nth(10).click(); ok(await p.evaluate(() => document.activeElement.id) === 'q10', 'navigator moves focus to the question');
    await p.getByRole('button', { name: 'End section and continue' }).click(); await p.waitForTimeout(200);
    ok(/42 unanswered/.test(await p.locator('dialog p').innerText()) && /cannot return/.test(await p.locator('dialog p').innerText()), 'ending a section warns about unanswered questions and no return');
    await p.getByRole('button', { name: 'Stay in this section' }).click(); ok(await p.evaluate(() => A.test.sec) === 0, 'staying keeps Section I open');
    await p.evaluate(() => { A.test.end = Date.now(); }); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => A.test.sec) === 1 && /^89:5\d|^90:00/.test(await p.locator('#clock').innerText()), 'Section I time running out starts Section II with its own 90-minute clock');
    ok(await p.locator('.q').count() === 4 && await p.locator('textarea').count() === 4, 'Section II shows only the 4 free-response questions');
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.waitForTimeout(200);
    ok(/46 unanswered/.test(await p.locator('dialog p').innerText()) && /1 flagged/.test(await p.locator('dialog p').innerText()), 'final review lists unanswered and flagged across sections');
    await p.getByRole('button', { name: 'Go back and review' }).click(); ok(await p.evaluate(() => A.test.phase) === 'answer', 'review keeps the exam open');
    await p.close(); }

  // 5. Guide anchors, topic menu, direct links and reading position.
  { const p = await fresh(390, 844);
    await go(p, '#/guides/apush?u=5&s=t6-8'); await p.waitForTimeout(1500);
    const top = await p.evaluate(() => document.getElementById('t6-8').getBoundingClientRect().top);
    ok(top >= -2 && top < 120, `direct topic link lands on the heading after images load (top ${Math.round(top)}px)`);
    await go(p, '#/guides/apush?u=5'); await p.locator('details.otp summary').click();
    await p.locator('details.otp a').nth(3).click(); await p.waitForTimeout(200);
    ok(/[?&]s=t6-4/.test(await p.evaluate(() => location.hash)), 'On this page link records the topic in the URL');
    ok(!(await p.locator('details.otp').evaluate(d => d.open)), 'topic menu closes after choosing');
    const y = await p.evaluate(() => scrollY); await go(p, '#/dashboard'); await go(p, '#/guides/apush?u=5'); await p.waitForTimeout(200);
    ok(Math.abs(await p.evaluate(() => scrollY) - y) < 40, 'reading position restored when returning to the unit');
    await p.close(); }

  // 6. Search snippets separate table cells.
  { const p = await fresh();
    await go(p, '#/guides/ap-stats?u=0'); await p.locator('#gq').fill('relative frequency'); await p.waitForTimeout(300);
    const sn = (await p.locator('#gres p.small').allInnerTexts()).join(' | ');
    ok(/ · /.test(sn) && !/Bus84|FrequencyRelative/.test(sn), 'search snippets separate table cells and headings');
    await p.close(); }

  // 7. Flashcards: session size and cleared count.
  { const p = await fresh();
    await go(p, '#/cards/ap-bio?u=1'); ok(await p.getByRole('button', { name: '10 cards' }).count() === 1, 'flashcards offer a 10-card session');
    ok(/Cleared means/.test(await p.locator('main').innerText()), 'flashcards explain what cleared means');
    await p.getByRole('button', { name: '10 cards' }).click(); await p.getByRole('button', { name: 'Show answer' }).click(); await p.getByRole('button', { name: 'Got it' }).click(); await p.waitForTimeout(900);
    ok(/9 left · 1 of 10 cleared/.test(await p.locator('main').innerText()), 'cleared count updates (9 left, 1 of 10)');
    await p.close(); }

  // 8. Evidence bank filters keep entry detail; collections are optional.
  { const p = await fresh();
    await go(p, '#/evidence/apush'); await p.waitForTimeout(800);
    await p.selectOption('#evu', '5'); await p.waitForTimeout(300);
    const units = await p.locator('.evlist summary .muted').allInnerTexts();
    ok(units.length > 0 && units.every(u => /Unit 6$/.test(u)), 'unit filter shows only Unit 6 entries');
    ok(!(await p.locator('details.evcolnew').evaluate(d => d.open)), 'collection creation is collapsed by default');
    await p.locator('.evlist details').first().locator('summary').click();
    const det = await p.locator('.evlist details').first().innerText();
    ok(/Significance/.test(det) && /Context/.test(det), 'entry keeps context and significance');
    await p.close(); }

  // 9. Theme persistence and storage consent.
  { const p = await fresh();
    await p.evaluate(() => A.palette('blue')); await p.reload(); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.documentElement.dataset.palette) === 'blue', 'theme persists after reload with storage allowed');
    await p.evaluate(() => A.consent('none')); await p.waitForTimeout(100);
    ok(await p.evaluate(() => localStorage.getItem('apexly-state-v1')) === null, 'choosing not to save removes stored progress');
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).first().click(); await p.locator('.q .choice').first().click();
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.getByRole('button', { name: 'Submit now' }).click(); await p.waitForTimeout(200);
    ok(await p.evaluate(() => localStorage.getItem('apexly-state-v1')) === null, 'no progress is written while storage is off');
    await p.close(); }

  // 11. Rendered text never shows undefined/NaN: every evidence entry and timeline event opened.
  { const p = await fresh(); await go(p, '#/evidence/apush'); await p.waitForTimeout(800);
    const n = await p.evaluate(async () => { for (let k = 0; k < 12 && document.querySelector('[data-click=evMore]'); k++) { document.querySelector('[data-click=evMore]').click(); await new Promise(r => setTimeout(r, 80)); }
      document.querySelectorAll('.evlist details').forEach(d => d.open = true); return [document.querySelectorAll('.evlist details').length, (document.querySelector('main').innerText.match(/undefined|NaN|\[object/g) || []).length]; });
    ok(n[0] >= 500 && n[1] === 0, `all ${n[0]} evidence entries render without undefined or NaN`);
    await go(p, '#/timeline/apush'); ok(await p.evaluate(() => { document.querySelectorAll('main details').forEach(d => d.open = true); return !/undefined|NaN|\[object/.test(document.querySelector('main').innerText); }), 'timeline renders without undefined or NaN');
    await p.close(); }

  // 12. Student journey: continue studying, leaving a test in-app, unlimited reload, bookmarks, Bio section links.
  { const p = await fresh();
    await go(p, '#/'); ok(/How to start/.test(await p.locator('main').innerText()), 'new visitor home explains how to start');
    ok(await p.locator('.gclist .gcourse').count() === 6 && await p.locator('.gunits a[href="#/guides/ap-bio?u=2"]').count() === 1, 'home lists 6 study guides with direct unit links');
    await go(p, '#/guides/ap-bio?u=2'); await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(1200);
    await go(p, '#/'); const href = await p.getByRole('link', { name: /Continue studying/ }).getAttribute('href');
    ok(/^#\/guides\/ap-bio\?u=2&s=/.test(href), 'Continue studying opens the guide section last in view: ' + href);
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).nth(1).click(); await p.waitForTimeout(300);
    await p.locator('.q:has(.choice)').first().locator('.choice').nth(1).click(); await go(p, '#/dashboard');
    ok(await p.locator('.resume').count() === 1, 'leaving a test inside the site shows the resume banner');
    await p.locator('.resume').getByRole('button', { name: 'Resume' }).click(); await p.waitForTimeout(300);
    ok(await p.evaluate(() => Object.keys(A.test.ans).length) === 1, 'resume returns to the same test with the answer');
    const [qid, a] = await p.evaluate(() => { const id = A.test.qids.find(i => QTOPIC[i] && QUESTIONS.find(q => q.id === i).type === 'mcq'); return [id, id && QUESTIONS.find(q => q.id === id).a]; });
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.getByRole('button', { name: 'Submit now' }).click(); await p.waitForTimeout(300);
    if (qid) ok(await p.locator(`a[href*="&h="]`).count() > 0, 'Bio results link to a specific guide section');
    await p.locator('.q').first().getByRole('button', { name: 'Bookmark this question' }).click(); await go(p, '#/bookmarks');
    ok(await p.locator('.q').count() === 1 && /Show answer and explanation/.test(await p.locator('main').innerText()), 'bookmarks page lists the saved question with its answer');
    await go(p, '#/practice'); await p.getByRole('button', { name: 'One at a time' }).click(); await p.waitForTimeout(300); await p.reload(); await p.waitForTimeout(700);
    ok(/^#\/unlimited/.test(await p.evaluate(() => location.hash)) && await p.locator('.q').count() === 1, 'one-at-a-time practice survives a reload');
    await p.close(); }

  // 10. An unfinished test survives a reload and can be resumed or discarded.
  { const p = await fresh();
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).nth(1).click(); await p.waitForTimeout(300);
    await p.locator('.q').nth(1).locator('.choice').nth(2).click(); await p.waitForTimeout(600);
    const ids = await p.evaluate(() => A.test.qids);
    await p.reload(); await p.waitForTimeout(500); await go(p, '#/dashboard');
    ok(await p.locator('.resume').count() === 1, 'resume banner appears after reload');
    await p.locator('.resume').getByRole('button', { name: 'Resume' }).click(); await p.waitForTimeout(400);
    const st = await p.evaluate(() => ({ q: A.test.qids, a: A.test.ans, sel: document.querySelectorAll('.q')[1].querySelectorAll('.choice')[2].getAttribute('aria-pressed') || document.querySelectorAll('.q')[1].querySelectorAll('.choice')[2].className }));
    ok(JSON.stringify(st.q) === JSON.stringify(ids) && st.a[ids[1]] === 2, 'resumed test keeps question order and answer');
    ok(/true|sel/.test(st.sel), 'resumed test shows the saved choice as selected');
    await p.getByRole('button', { name: 'Submit test' }).click(); await p.getByRole('button', { name: 'Submit now' }).click(); await p.waitForTimeout(300);
    ok(await p.evaluate(() => localStorage.getItem('apexly-test')) === null, 'submitting clears the saved test');
    await go(p, '#/course/ap-bio'); await p.getByRole('button', { name: /^Quiz/ }).nth(1).click(); await p.waitForTimeout(300);
    await p.locator('.q .choice').first().click(); await p.waitForTimeout(600); await p.reload(); await p.waitForTimeout(500);
    await p.locator('.resume').getByRole('button', { name: 'Discard' }).click(); await p.waitForTimeout(200);
    ok(await p.locator('.resume').count() === 0 && await p.evaluate(() => localStorage.getItem('apexly-test')) === null, 'Discard removes the banner and saved test');
    await p.close(); }

  // 12. Motion: number tweens end exactly, survive interruption, hide moving digits; reduced motion is instant.
  { const p = await fresh();
    await go(p, '#/cards/ap-bio?u=1'); await p.getByRole('button', { name: '10 cards' }).click();
    const got = async () => { await p.getByRole('button', { name: 'Show answer' }).click(); await p.getByRole('button', { name: 'Got it' }).click(); };
    await got(); await p.waitForTimeout(40);
    const mid = await p.evaluate(() => { const e = document.querySelector('[data-num="fcd"]'); return { hid: e.getAttribute('aria-hidden'), sr: e.nextElementSibling?.className === 'sr-only' && e.nextElementSibling.textContent }; });
    ok(mid.hid === 'true' && mid.sr === '1', 'moving digits are hidden from screen readers, which get the final value');
    await got(); await p.waitForTimeout(900);
    const end = await p.evaluate(() => { const e = document.querySelector('[data-num="fcd"]'); return [e.textContent, e.hasAttribute('aria-hidden'), document.querySelectorAll('.fcount .sr-only').length, document.querySelector('[data-num="fcl"]').textContent]; });
    ok(end[0] === '2' && !end[1] && end[2] === 0 && end[3] === '8', 'interrupted counter ends on the exact value (2 cleared, 8 left): ' + end);
    ok(Math.abs(parseFloat(await p.locator('.fcbar i').evaluate(e => getComputedStyle(e).width)) / parseFloat(await p.locator('.fcbar').evaluate(e => getComputedStyle(e).width)) - .2) < .02, 'progress bar ends in sync with the counter (20%)');
    await p.close(); }
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '#/'); await p.evaluate(() => localStorage.setItem('apexly-consent', 'save')); await p.reload(); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.documentElement.classList.contains('rm')), 'reduced motion preference is applied');
    await go(p, '#/cards/ap-bio?u=1'); await p.getByRole('button', { name: '10 cards' }).click();
    await p.getByRole('button', { name: 'Show answer' }).click(); await p.getByRole('button', { name: 'Got it' }).click();
    ok(await p.locator('[data-num="fcd"]').evaluate(e => e.textContent === '1' && !e.hasAttribute('aria-hidden')), 'reduced motion updates numbers immediately');
    await ctx.close(); }

  // 13. Scroll progress line, dialog focus return, diagram step-through.
  { const p = await fresh();
    await go(p, '#/guides/ap-bio?u=2'); await p.waitForTimeout(400);
    const sx = () => p.locator('.sprog i').evaluate(e => { const m = getComputedStyle(e).transform; return m === 'none' ? 0 : +m.slice(7).split(',')[0]; });
    const s0 = await sx(); await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(300); const s1 = await sx();
    ok(s0 < .05 && s1 > .95, `scroll progress follows the page (${s0.toFixed(2)} → ${s1.toFixed(2)})`);
    await p.evaluate(() => scrollTo(0, 0));
    const tour = p.locator('.fsteps').first(); await tour.getByRole('button', { name: 'Next' }).click(); await p.waitForTimeout(100);
    ok(await tour.locator('.fs-b').nth(0).getAttribute('aria-pressed') === 'true' && /RNA polymerase|glycolysis|ligand/i.test(await tour.locator('.fs-text').innerText()), 'diagram step-through selects a step and explains it');
    await tour.getByRole('button', { name: 'Next' }).click(); await p.waitForTimeout(100);
    ok(await tour.locator('.fs-b').nth(1).getAttribute('aria-pressed') === 'true' && await tour.locator('.fs-b[aria-pressed="true"]').count() === 1, 'Next moves to step 2 only');
    await p.locator('#themeBtn').click(); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    ok(await p.evaluate(() => !document.querySelector('dialog[open]') && document.activeElement?.id === 'themeBtn'), 'Appearance dialog closes on Escape and returns focus');
    await p.close(); }

  // 14. Loading: failed loads say so and retry; slow course data shows a status.
  { const p = await fresh();
    await p.route('**/js/guides/ap-bio.js', r => r.abort()); await go(p, '#/guides/ap-bio?u=1'); await p.waitForTimeout(300);
    ok(await p.locator('main [role="alert"], main .loadfail').count() > 0 || /did not load/.test(await p.locator('main').innerText()), 'a failed guide load says so');
    await p.unroute('**/js/guides/ap-bio.js'); await p.getByRole('button', { name: 'Try again' }).click(); await p.waitForTimeout(800);
    ok(await p.locator('main h1').count() === 1 && !/did not load/.test(await p.locator('main').innerText()), 'Try again loads the guide');
    await p.close(); }
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.route('**/js/data/stats/core.js', async r => { await new Promise(x => setTimeout(x, 1200)); r.continue(); });
    await p.goto(base + '#/course/ap-stats', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(300);
    ok(await p.locator('main [data-loading][role="status"]').count() === 1, 'slow course data shows a loading status');
    await p.waitForTimeout(2000); ok(await p.locator('main [data-loading]').count() === 0 && /Statistics/.test(await p.locator('main h1').innerText()), 'course page renders after the slow load');
    await ctx.close(); }

  // 15. Guppies: one-time Sparks migration, earning rules, purchase persistence, game features off.
  { const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(base + '#/'); await p.evaluate(() => { localStorage.setItem('apexly-consent', 'save'); localStorage.setItem('apexly-state-v1', JSON.stringify({ sparks: 5000, earned: 6000, owned: ['ti-scholar'], equipped: { theme: '', title: 'Scholar' }, inv: { freeze: 0, double: 1, hint: 0 }, doubleLeft: 0 })); });
    await p.reload(); await p.waitForTimeout(600);
    let s = await S(p); ok(s.cos.wallet.bal === 5400 && s.sparks === 5400 && s.equipped.title === 'Scholar', 'Sparks move to Guppies 1:1 with 400 back per unused Double Sparks; owned title kept');
    await p.reload(); await p.waitForTimeout(500); s = await S(p); ok(s.cos.wallet.bal === 5400, 'migration runs only once');
    const pays = await p.evaluate(() => { const m = QUESTIONS.filter(q => q.type === 'mcq'), a = m.find(q => q.d !== 3), w = m[40]; return [APX.pay(a, 1), APX.pay(w, 0), APX.pay(a, 1)]; });
    ok(pays.join() === '10,1,0', 'correct pays 10, wrong pays 1, a repeat pays nothing: ' + pays);
    await go(p, '#/shop'); ok(await p.locator('.pfs-tile').count() > 0, 'shop mounts on #/shop');
    await p.evaluate(() => { document.querySelector('[data-pfs=chip][data-k=anim]').click(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { document.querySelector('.pfs-tile[data-id="an-ocean"] .pfs-hit').click(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { document.querySelector('[data-pfs=buy][data-id="an-ocean"]').click(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { document.querySelector('[data-pfs=confirm]').click(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { document.querySelector('[data-pfs=equip][data-id="an-ocean"]').click(); }); await p.waitForTimeout(400);
    s = await S(p); ok(s.cos.wallet.bal === 5411 - 2200 && s.cos.eq.theme === 'an-ocean', 'buying a theme deducts its price and equips it');
    await p.reload(); await p.waitForTimeout(600);
    ok(await p.evaluate(() => document.documentElement.dataset.cosTheme) === 'an-ocean', 'equipped theme survives a reload');
    await p.waitForTimeout(800); const nb = await p.locator('#navBal [data-bal]').innerText(); ok(nb.replace(/\D/g, '') === '3211', 'nav balance shows Guppies: ' + nb);
    await go(p, '#/profile'); await p.evaluate(() => { document.querySelector('[data-click=game]').click(); }); await p.waitForTimeout(900);
    ok(await p.evaluate(() => document.getElementById('navBal').hidden && !document.documentElement.dataset.cosTheme && !document.querySelector('canvas.pf-fx')), 'game features off hide the balance and the theme');
  }
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + [...new Set(errs)].join('; ') : ''));
  await b.close(); server.close(); console.log(fails ? `${fails} check(s) failed` : 'All flow checks passed'); process.exit(fails ? 1 : 0);
})();
