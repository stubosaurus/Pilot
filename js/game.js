// Optional game features: leaderboard, shop, achievements. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, pct, day, addDays, totals, cfgLabel, save, commit, render, toast, ACH } = window.APX;
const st = () => window.APX.S, app = document.getElementById('app');
// ---------- leaderboard (vs. practice bots) ----------
const gameOff = () => { app.innerHTML = `<div class="pagehead"><h1>Game features are off</h1><p class="muted">Guppies, the shop, achievements and the practice leaderboard are hidden. Your study progress is unaffected.</p></div><button class="btn pri" data-click="game">Turn game features on</button>`; };
A.game = () => { st().game = !st().game; save(); render(); };
R.leaderboard = () => {
  if (!st().game) return gameOff();
  const now = new Date(), mon = addDays(day(), -((now.getDay() + 6) % 7));
  let mine = 0; for (let i = 0; i < 7; i++) mine += (st().daily[addDays(mon, i)] || {}).s || 0;
  const frac = ((now.getDay() + 6) % 7 + now.getHours() / 24) / 7;
  const bots = [['NewtonBot', 2600], ['CurieBot', 2100], ['DarwinBot', 1650], ['LovelaceBot', 1200], ['TuringBot', 800], ['KeynesBot', 450], ['AustenBot', 200]];
  const rows = bots.map(([n, w]) => ({ n: n + ' <span class="muted small">(practice bot)</span>', v: Math.round(w * frac) })).concat({ n: `${esc(st().name)} (you)${st().equipped.title ? ` <span class="tag">${esc(st().equipped.title)}</span>` : ''}`, v: mine, me: 1 }).sort((a, b) => b.v - a.v);
  app.innerHTML = `<h1>Weekly pace</h1><p class="muted">Your Guppies this week (since Monday) next to fixed pace markers. There are no other students here: PolyFive has no accounts, so the named rows are bots that earn at a steady, preset rate through the week.</p>
  <div class="card"><table class="t"><tr><th style="width:48px">#</th><th>Name</th><th class="r">Weekly Guppies</th></tr>${rows.map((r, i) => `<tr class="${r.me ? 'me' : ''}"><td class="num">${i + 1}</td><td>${r.n}</td><td class="spark r">${r.v.toLocaleString()}</td></tr>`).join('')}</table></div>`;
};

// ---------- achievements ----------
R.achievements = () => {
  if (!st().game) return gameOff();
  const n = ACH.filter(a => st().ach[a[0]]).length;
  app.innerHTML = `<h1>Achievements</h1><p class="muted"><span data-num="ach" data-from="0">${n}</span> / ${ACH.length} unlocked</p><div class="bar" style="margin-bottom:20px"><i data-bar="ach" data-from="0" data-sync="ach" style="width:${100 * n / ACH.length}%"></i></div>
  <div class="grid g2" style="gap:12px">${ACH.map(([id, icn, name, desc, , rew]) => `<div class="card ach ${st().ach[id] ? '' : 'locked'}"><div class="ic">${ic(st().ach[id] ? icn : 'lock')}</div><div style="flex:1"><b>${name}</b><div class="muted small">${desc}</div></div><div class="small">${st().ach[id] ? `<span class="good">${ic('check')} ${st().ach[id]}</span>` : `<span class="spark">+${rew} Guppies</span>`}</div></div>`).join('')}</div>`;
};

})();
