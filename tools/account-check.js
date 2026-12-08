// End-to-end account checks against the local dev backend (tools/dev-backend). Synthetic accounts only.
// Usage: start the dev backend (see tools/dev-backend/README.md), then: BASE=http://localhost:8790 AXE=<axe.min.js> node tools/account-check.js
const { chromium } = require('playwright'), fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8790', AXE = process.env.AXE && fs.readFileSync(process.env.AXE, 'utf8');
const id = Date.now().toString(36), EMAIL = `stu${id}@example.test`, PW = 'correct-horse-battery', PW2 = 'staple-horse-battery';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(), errs = [];
  const dev = async () => { const c = await b.newContext({ bypassCSP: true }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
    await p.goto(BASE + '/'); await p.evaluate(() => localStorage.setItem('apexly-consent', 'save')); await p.reload(); return p; };
  const axe = async (p, tag) => { if (!AXE) return; await p.addScriptTag({ content: AXE }); const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id)); ok(!v.length, `axe ${tag}${v.length ? ': ' + v.join(', ') : ''}`); };
  const mailLink = async (p, to) => p.evaluate(async to => (await (await fetch('/__dev/mail?to=' + encodeURIComponent(to))).json()).link, to);
  const go = async (p, h) => { await p.evaluate(h => (location.hash = h), h); await p.waitForTimeout(250); };

  // Device 1: guest progress first
  const d1 = await dev();
  await d1.evaluate(() => { APX.S.bookmarks.push('ap-bio-0'); APX.S.daily['2026-12-01'] = { a: 5, c: 4, s: 0 }; APX.save(); });
  ok(await d1.isVisible('#acctLink'), 'header shows account link when a backend is configured');
  await go(d1, '#/account?tab=new'); await axe(d1, 'create account form');
  // under-13 path: blocked client-side, nothing sent
  await d1.fill('#em', EMAIL); await d1.fill('#pw', PW); await d1.selectOption('#bm', '0'); await d1.selectOption('#by', String(new Date().getFullYear() - 10));
  await d1.click('#fNew button.pri'); await d1.waitForTimeout(200);
  ok(/not available for students under 13/.test(await d1.textContent('main')), 'under-13 signup is declined without sending data');
  ok(!(await mailLink(d1, EMAIL)), 'no account or email created for under-13');
  await go(d1, '#/account'); await go(d1, '#/account?tab=new');
  await d1.fill('#em', 'real.person@gmail.com'); await d1.fill('#pw', PW); await d1.selectOption('#bm', '5'); await d1.selectOption('#by', '2008');
  await d1.click('#fNew button.pri'); await d1.waitForTimeout(200);
  ok(/fictional addresses/.test(await d1.textContent('#fmsg')), 'dev mode rejects real-looking addresses');
  await d1.fill('#em', EMAIL); await d1.fill('#dn', 'Comet'); await d1.click('#fNew button.pri'); await d1.waitForTimeout(400);
  ok(/Check your email/.test(await d1.textContent('main')), 'signup asks to confirm email');
  await d1.goto(await mailLink(d1, EMAIL)); await d1.waitForTimeout(1200);
  ok(/Your account/.test(await d1.textContent('h1')), 'confirmation link signs in');
  await axe(d1, 'account page');
  // guest progress migrated
  const remote = async p => p.evaluate(async () => { const s = JSON.parse(localStorage.getItem('apexly-session')); const c = window.PF_CONFIG.backend;
    return (await (await fetch(`/rest/v1/user_state?user_id=eq.${s.user.id}`, { headers: { apikey: c.anonKey, Authorization: 'Bearer ' + s.access_token } })).json())[0]; });
  let r = await remote(d1); ok(r && r.state.bookmarks.includes('ap-bio-0') && r.state.daily['2026-12-01'].a === 5, 'guest progress migrated to the account');

  // Device 2: sign in, receives progress, makes a change
  const d2 = await dev(); await go(d2, '#/account'); await axe(d2, 'sign-in form');
  await d2.fill('#em', EMAIL); await d2.fill('#pw', 'wrong-password-123'); await d2.click('#fIn button.pri'); await d2.waitForTimeout(300);
  ok(/incorrect/.test(await d2.textContent('#fmsg')), 'wrong password is rejected');
  await d2.fill('#pw', PW); await d2.click('#fIn button.pri'); await d2.waitForTimeout(1200);
  ok(await d2.evaluate(() => APX.S.bookmarks.includes('ap-bio-0') && APX.S.name === 'Student' || APX.S.bookmarks.includes('ap-bio-0')), 'second device receives synced progress');
  await d2.evaluate(() => { APX.S.bookmarks.push('ap-bio-1'); APX.S.palette = 'indigo'; APX.save(); }); await d2.waitForTimeout(2500);
  r = await remote(d2); ok(r.state.bookmarks.includes('ap-bio-1') && r.state.palette === 'indigo', 'changes push to the account (bookmark, theme)');
  await d1.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await d1.waitForTimeout(800);
  ok(await d1.evaluate(() => APX.S.bookmarks.includes('ap-bio-1') && APX.S.palette === 'indigo'), 'first device pulls the newer state when it becomes visible');

  // Concurrent edits merge instead of overwriting
  await d1.evaluate(() => { APX.S.miss.push('ap-bio-2'); APX.save(); }); await d2.evaluate(() => { APX.S.miss.push('ap-bio-3'); APX.save(); }); await d1.waitForTimeout(3500);
  r = await remote(d1); ok(r.state.miss.includes('ap-bio-2') && r.state.miss.includes('ap-bio-3'), 'concurrent edits from two devices are merged');

  // Password recovery
  await d2.click('[data-click="acctOut"]'); await d2.waitForTimeout(600);
  ok(await d2.evaluate(() => !localStorage.getItem('apexly-session') && !APX.S.bookmarks.length), 'sign out clears the session and this browser\'s copy');
  await go(d2, '#/account?tab=forgot'); await d2.fill('#em', EMAIL); await d2.click('#fForgot button.pri'); await d2.waitForTimeout(400);
  { const d3 = await dev(); await d3.goto(await mailLink(d2, EMAIL)); await d3.waitForTimeout(1000);
    ok(await d3.evaluate(() => !localStorage.getItem('apexly-session')) && /different browser/.test(await d3.textContent('#app')), 'link opened in another browser does not sign in (login CSRF)'); }
  await go(d2, '#/account?tab=forgot'); await d2.fill('#em', EMAIL); await d2.click('#fForgot button.pri'); await d2.waitForTimeout(400);
  await d2.goto(await mailLink(d2, EMAIL)); await d2.waitForTimeout(1000);
  ok(/new password/i.test(await d2.textContent('h1')), 'recovery link opens the new-password form');
  await d2.fill('#np', PW2); await d2.click('#fReset button.pri'); await d2.waitForTimeout(600);
  await d2.click('[data-click="acctOut"]'); await d2.waitForTimeout(500); await go(d2, '#/account');
  await d2.fill('#em', EMAIL); await d2.fill('#pw', PW2); await d2.click('#fIn button.pri'); await d2.waitForTimeout(1000);
  ok(/Your account/.test(await d2.textContent('h1')), 'new password works after recovery');

  // Delete account
  await d2.click('[data-click="acctDelete"]'); await d2.waitForTimeout(200); await d2.click('dialog button[value="ok"]'); await d2.waitForTimeout(800);
  const gone = await d2.evaluate(async e => { const c = window.PF_CONFIG.backend; const r = await fetch('/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: c.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e, password: 'staple-horse-battery' }) }); return r.status; }, EMAIL);
  ok(gone === 400, 'deleted account can no longer sign in');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); console.log(fails ? `${fails} account checks failed` : 'All account checks passed'); process.exit(fails ? 1 : 0);
})();
