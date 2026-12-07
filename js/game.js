// Optional game features: leaderboard, shop, achievements. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, pct, day, addDays, totals, cfgLabel, save, commit, render, earn, toast, SHOP, POWER, ACH } = window.APX;
const st = () => window.APX.S, app = document.getElementById('app');
// ---------- leaderboard (vs. practice bots) ----------
const gameOff = () => { app.innerHTML = `<div class="pagehead"><h1>Game features are off</h1><p class="muted">Sparks, the shop, achievements and the practice leaderboard are hidden. Your study progress is unaffected.</p></div><button class="btn pri" data-click="game">Turn game features on</button>`; };
A.game = () => { st().game = !st().game; save(); render(); };
R.leaderboard = () => {
  if (!st().game) return gameOff();
  const now = new Date(), mon = addDays(day(), -((now.getDay() + 6) % 7));
  let mine = 0; for (let i = 0; i < 7; i++) mine += (st().daily[addDays(mon, i)] || {}).s || 0;
  const frac = ((now.getDay() + 6) % 7 + now.getHours() / 24) / 7;
  const bots = [['NewtonBot', 2600], ['CurieBot', 2100], ['DarwinBot', 1650], ['LovelaceBot', 1200], ['TuringBot', 800], ['KeynesBot', 450], ['AustenBot', 200]];
  const rows = bots.map(([n, w]) => ({ n: n + ' <span class="muted small">(practice bot)</span>', v: Math.round(w * frac) })).concat({ n: `${st().equipped.avatar} ${esc(st().name)} (you)`, v: mine, me: 1 }).sort((a, b) => b.v - a.v);
  app.innerHTML = `<h1>Leaderboard</h1><p class="muted">Sparks earned this week (since Monday) against pace-setting practice bots. Bots earn at a steady rate through the week; beat them all to top the board.</p>
  <div class="card"><table class="t"><tr><th>#</th><th>Player</th><th>Weekly ✦</th></tr>${rows.map((r, i) => `<tr class="${r.me ? 'me' : ''}"><td class="num">${i + 1}</td><td>${r.n}</td><td class="spark">${r.v.toLocaleString()}</td></tr>`).join('')}</table></div>`;
};

// ---------- shop ----------
R.shop = () => {
  if (!st().game) return gameOff();
  const sec = cat => `<h2 style="margin-top:28px">${cat}s</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px">${SHOP.filter(i => i[1] === cat).map(([id, , name, cost, eff, color]) => {
    const own = st().owned.includes(id), eq = Object.entries(eff).every(([k, v]) => st().equipped[k] === v);
    return `<div class="card it">${color ? `<div class="swatch" style="background:${color}"></div>` : eff.avatar ? `<div class="avatar">${eff.avatar}</div>` : `<div><span class="tag" style="font-size:14px">${name}</span></div>`}<b>${name}</b>
    ${own ? `<button class="btn sm ${eq ? 'pri' : ''}" ${on('click','equip',id)}>${eq ? 'Equipped' : 'Equip'}</button>` : `<button class="btn sm" ${st().sparks < cost ? 'disabled' : ''} ${on('click','buy',id)}>✦ ${cost}</button>`}</div>`;
  }).join('')}</div>`;
  app.innerHTML = `<div class="row between"><div><h1>Shop</h1><p class="muted">Spend Sparks earned from practice on cosmetics and power-ups.</p></div><div class="pill" style="font-size:18px"><span class="spark">✦</span> ${st().sparks.toLocaleString()}</div></div>
  <div class="card small"><b>How to earn:</b> 8 / 10 / 14 ✦ per correct easy / medium / hard MCQ, 6 ✦ per FRQ rubric point, +0.5 ✦ per answer in your current correct streak (max +5), +100 ✦ for the daily challenge, and achievement rewards.</div>
  <h2 style="margin-top:28px">Power-ups</h2><div class="grid g3" style="gap:12px">${POWER.map(([id, icn, n, d, cost]) => `<div class="card it"><div class="mk">${ic(icn)}</div><b>${n} <span class="muted small">(own ${st().inv[id]}${id === 'double' && st().doubleLeft ? `, ${st().doubleLeft} active` : ''})</span></b><span class="muted small">${d}</span><button class="btn sm" ${st().sparks < cost ? 'disabled' : ''} ${on('click','buyP',id)}>✦ ${cost}</button>${id === 'double' && st().inv.double ? '<button class="btn sm pri" data-click="useDouble">Activate</button>' : ''}</div>`).join('')}</div>
  ${sec('Theme')}${sec('Avatar')}${sec('Title')}`;
};
A.buy = id => { const it = SHOP.find(i => i[0] === id); if (st().sparks < it[3]) return; st().sparks -= it[3]; st().owned.push(id); A.equip(id); toast(`Purchased <b>${it[2]}</b>`); };
A.equip = id => { Object.assign(st().equipped, SHOP.find(i => i[0] === id)[4]); commit(); render(); };
A.buyP = id => { const p = POWER.find(i => i[0] === id); if (st().sparks < p[4]) return; st().sparks -= p[4]; st().inv[id]++; toast(`Bought <b>${p[2]}</b>`); commit(); render(); };
A.useDouble = () => { st().inv.double--; st().doubleLeft += 25; toast('Double Sparks active for 25 rewards'); save(); render(); };

// ---------- achievements ----------
R.achievements = () => {
  if (!st().game) return gameOff();
  const n = ACH.filter(a => st().ach[a[0]]).length;
  app.innerHTML = `<h1>Achievements</h1><p class="muted">${n} / ${ACH.length} unlocked</p><div class="bar" style="margin-bottom:20px"><i style="width:${100 * n / ACH.length}%"></i></div>
  <div class="grid g2" style="gap:12px">${ACH.map(([id, icn, name, desc, , rew]) => `<div class="card ach ${st().ach[id] ? '' : 'locked'}"><div class="ic">${ic(st().ach[id] ? icn : 'lock')}</div><div style="flex:1"><b>${name}</b><div class="muted small">${desc}</div></div><div class="small">${st().ach[id] ? `<span class="good">✓ ${st().ach[id]}</span>` : `<span class="spark">+${rew} ✦</span>`}</div></div>`).join('')}</div>`;
};

})();
