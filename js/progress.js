// Progress dashboard and test archive. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, pct, day, addDays, totals, cfgLabel, save, commit, render, earn, toast, SHOP, POWER, ACH } = window.APX;
const st = () => window.APX.S, app = document.getElementById('app');
// ---------- dashboard ----------
// Next learning action: missed questions, then the weakest practiced unit, then a read-but-unpracticed unit, then the next unread unit.
window.nextStep = () => {
  const miss = st().miss.length;
    if (miss >= 5) return [`Retry your ${Math.min(miss, 20)} most recent missed questions`, `<button class="btn pri" data-click="missTest">Retry missed questions</button>`];
    const weak = []; for (const c of COURSES) for (const [u, s] of Object.entries(st().units[c.id] || {})) if (s.a >= 5 && pct(s.c, s.a) < 70) weak.push([pct(s.c, s.a), c, +u, s]);
    weak.sort((a, b) => a[0] - b[0]);
    if (weak.length) { const [p, c, u, s] = weak[0]; return [`Review ${esc(c.name)} Unit ${u + 1}: ${esc(c.units[u])}. You have ${p}% correct over ${s.a} questions.`, `<a class="btn pri" href="#/guides/${c.id}?u=${u}">Reread the unit</a> <button class="btn" ${on('click','quiz',c.id,u)}>Quiz this unit</button>`]; }
    for (const c of COURSES) for (const k of st().gread[c.id] || []) if (k >= 1 && k <= c.units.length && !(st().units[c.id] || {})[k - 1]) return [`You read ${esc(c.name)} Unit ${k}: ${esc(c.units[k - 1])} but have not practiced it yet.`, `<button class="btn pri" ${on('click','quiz',c.id,k - 1)}>Quiz this unit</button>`];
    const c = COURSES.find(c => st().courses[c.id] || (st().gread[c.id] || []).length) || courseById('ap-bio'), u = c.units.findIndex((_, i) => !(st().gread[c.id] || []).includes(i + 1));
    return u < 0 ? [`You have visited every ${esc(c.name)} unit. Try a full-length practice exam.`, `<a class="btn pri" href="#/course/${c.id}">Open ${esc(c.name)}</a>`] : [`Start ${esc(c.name)} Unit ${u + 1}: ${esc(c.units[u])}.`, `<a class="btn pri" href="#/guides/${c.id}?u=${u}">Read the unit</a>`];
  };
R.dashboard = () => {
  const t = st().daily[day()] || { a: 0, c: 0 }, tot = totals();
  const range = A.range || 30, chartMode = A.chartMode || 'heat';
  const sum = n => { let a = 0; for (let i = 0; i < n; i++) a += (st().daily[addDays(day(), -i)] || {}).a || 0; return a; };
  const chDone = st().challenge === day(), miss = st().miss.length;
  const favs = st().favs.map((f, i) => `<li><button class="link-btn" ${on('click','startCfg',i)}>${esc(courseById(f.course)?.name || 'Practice')}</button> <span class="muted small">${cfgLabel(f)}</span></li>`).join('');
  const visited = c => c.units.filter((_, i) => (st().gread[c.id] || []).includes(i + 1)).length;
  const mastery = COURSES.filter(c => st().courses[c.id] || visited(c)).map(c => { const s = st().courses[c.id] || { a: 0, c: 0 }; return `<li><div class="row between small wrap"><a class="link" href="#/course/${c.id}">${esc(c.name)}</a><span class="muted">Guide: ${visited(c)} of ${c.units.length} units visited · Practice: ${s.a ? `${s.c} of ${s.a} correct (${pct(s.c, s.a)}%)` : 'no attempts yet'}</span></div><div class="bar" role="progressbar" aria-label="${esc(c.name)} accuracy" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(s.c, s.a)}"><i data-bar="cacc-${c.id}" data-from="0" style="width:${pct(s.c, s.a)}%"></i></div></li>`; }).join('');
  const next = window.nextStep();
  app.innerHTML = `<h1>Your progress</h1><p class="muted">Everything here is stored only in this browser.</p>
  <section class="nextstep" aria-labelledby="ns"><h2 id="ns">Next step</h2><p>${next[0]}</p><div class="row wrap">${next[1]}</div>${st().last.h ? `<p class="small cont">Or continue where you left off: <a class="link" href="${esc(st().last.h)}">${esc(st().last.l)}</a></p>` : ''}</section>
  <p class="metaline"><span>Attempted today: <b data-num="today" data-from="0">${t.a}</b></span><span>Accuracy today: <b data-num="todayp" data-from="0">${t.a ? pct(t.c, t.a) + '%' : '–'}</b></span><span>Study streak: <b><span data-num="streak" data-from="0">${st().streak.days}</span> day${st().streak.days === 1 ? '' : 's'}</b></span><span>All time: <b data-num="all" data-from="0">${tot.a}</b>${tot.a ? ` (${pct(tot.c, tot.a)}% correct)` : ''}</span></p>
  <div class="grid cgrid">
    <section class="card" aria-labelledby="cm"><h2 id="cm">Courses</h2>${mastery ? `<ul class="plain mastery">${mastery}</ul><p class="small muted">Open a course to see accuracy by unit.</p>` : `<p class="muted">Nothing to track yet. A good first session:</p><ol class="startlist"><li><a class="link" href="#/guides/ap-bio">Read Unit 1 of the AP Biology guide</a></li><li><a class="link" href="#/course/ap-bio">Take a unit quiz</a> to see where you stand</li><li>Review the explanations for anything you missed</li></ol>`}</section>
    <div class="stack">
      <section class="card" aria-labelledby="rm"><h2 id="rm">Review mistakes</h2>${miss ? `<p class="muted small">${miss} question${miss === 1 ? '' : 's'} you missed and have not yet answered correctly. A correct answer clears it.</p><button class="btn" data-click="missTest">Retry ${Math.min(miss, 20)} missed</button>` : '<p class="muted small">Questions you miss appear here until you answer them correctly.</p>'}</section>
      <section class="card" aria-labelledby="dc"><h2 id="dc">Daily challenge</h2><p class="muted small">Five mixed questions, the same for everyone today.${chDone ? ' Done for today.' : st().game ? ' Worth 100 bonus Sparks.' : ''}</p><button class="btn ${chDone ? '' : 'pri'}" data-click="challenge">${chDone ? 'Play again' : 'Start challenge'}</button></section>
      <section class="card" aria-labelledby="sp"><h2 id="sp">Saved presets</h2>${favs ? `<ul class="plain">${favs}</ul>` : '<p class="muted small">Save a session setup on the Practice page to start it here in one click.</p>'}</section>
    </div>
  </div>
  <section class="card" style="margin-top:20px" aria-labelledby="qa"><div class="row between wrap"><h2 id="qa">Questions attempted</h2><div class="seg" role="group" aria-label="Chart type"><button class="${chartMode === 'heat' ? 'on' : ''}" aria-pressed="${chartMode === 'heat'}" ${on('click','chart','heat')}>Calendar</button><button class="${chartMode === 'line' ? 'on' : ''}" aria-pressed="${chartMode === 'line'}" ${on('click','chart','line')}>Line</button></div></div>
    <p class="small muted">This week ${sum(7)} · Last 30 days ${sum(30)} · All time ${tot.a}</p>
    ${chartMode === 'heat' ? heatmap() : countLine()}</section>
  <section class="card" style="margin-top:20px" aria-labelledby="ao"><div class="row between wrap"><h2 id="ao">Accuracy over time</h2><div class="seg" role="group" aria-label="Range"><button class="${range === 30 ? 'on' : ''}" aria-pressed="${range === 30}" ${on('click','range',30)}>30 days</button><button class="${range === 90 ? 'on' : ''}" aria-pressed="${range === 90}" ${on('click','range',90)}>90 days</button></div></div>${accChart(range)}</section>`;
};
function heatmap() {
  let cells = ''; const start = addDays(day(), -(25 * 7 + new Date().getDay()));
  const max = Math.max(1, ...Object.values(st().daily).map(d => d.a));
  for (let i = 0; i < 26 * 7; i++) { const d = addDays(start, i); if (d > day()) { cells += '<i style="opacity:0"></i>'; continue; } const a = (st().daily[d] || {}).a || 0; cells += `<i title="${d}: ${a} answered" style="${a ? `background:var(--good);opacity:${0.25 + 0.75 * a / max}` : ''}"></i>`; }
  return `<div class="heat">${cells}</div>`;
}
function countLine() {
  const days = [...Array(30)].map((_, i) => addDays(day(), i - 29)), v = days.map(d => (st().daily[d] || {}).a || 0), max = Math.max(5, ...v);
  const pts = v.map((y, i) => `${i * 1000 / 29},${180 - 170 * y / max}`).join(' ');
  return `<svg viewBox="0 0 1000 190" width="100%" height="160" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="var(--acc2)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><div class="row between muted small"><span>${days[0]}</span><span>today</span></div>`;
}
function gauge(p, a) {
  const r = 90, len = Math.PI * r, f = len * p / 100;
  return `<svg viewBox="0 0 240 150" width="100%" height="220"><path d="M30 130 A90 90 0 0 1 210 130" fill="none" stroke="var(--line)" stroke-width="14" stroke-linecap="round"/>
  <path d="M30 130 A90 90 0 0 1 210 130" fill="none" stroke="var(--acc2)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${f} ${len}"/>
  <text x="120" y="122" text-anchor="middle" font-size="44" font-weight="700" fill="var(--text)">${a ? p + '%' : '—'}</text></svg>`;
}
function accChart(n) {
  const days = [...Array(n)].map((_, i) => addDays(day(), i - n + 1)), W = 1000, H = 200;
  const X = i => 40 + i * (W - 50) / (n - 1), Y = p => 10 + (H - 20) * (1 - p / 100);
  const pts = [], avg = [];
  days.forEach((d, i) => {
    const x = st().daily[d]; if (x?.a) pts.push([X(i), Y(pct(x.c, x.a)), d, x.c, x.a]);
    let a = 0, c = 0; for (let k = 0; k < 7; k++) { const y = st().daily[addDays(d, -k)]; if (y) { a += y.a; c += y.c; } }
    if (a) avg.push([X(i), Y(100 * c / a)]);
  });
  let a7 = 0, c7 = 0; for (let k = 0; k < 7; k++) { const y = st().daily[addDays(day(), -k)]; if (y) { a7 += y.a; c7 += y.c; } }
  const grid = [0, 25, 50, 75, 100].map(p => `<line x1="40" x2="${W}" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)" stroke-dasharray="4 4"/><text x="0" y="${Y(p) + 4}" font-size="12" fill="var(--muted)">${p}%</text>`).join('');
  const lbl = p => `${p[2]}: ${pct(p[3], p[4])}% correct (${p[3]} of ${p[4]})`;
  // Keyboard: focus the chart, then Left/Right read one day at a time. Hover or tap a point for the same readout. The table below has every value.
  return `<div class="chips"><span>7-day accuracy ${a7 ? pct(c7, a7) + '%' : '—'}</span><span>${pts.length} active days</span><span style="border-color:var(--acc2)">● Daily</span><span style="border-color:var(--warn)">— 7-day avg</span></div>
  <svg class="accsvg" viewBox="0 0 ${W} ${H}" width="100%" height="220" ${pts.length ? `tabindex="0" role="group" aria-label="Daily accuracy chart. Use the left and right arrow keys to read each day."` : 'aria-hidden="true"'}>${grid}
  ${pts.length > 1 ? `<polyline class="draw" data-once="acc${n}" pathLength="1" points="${pts.map(p => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="var(--acc2)" stroke-width="2"/>` : ''}
  ${avg.length > 1 ? `<polyline class="draw" data-once="avg${n}" pathLength="1" points="${avg.join(' ')}" fill="none" stroke="var(--warn)" stroke-width="2"/>` : ''}
  ${pts.map((p, i) => `<g class="pt" data-i="${i}" data-l="${lbl(p)}"><circle cx="${p[0]}" cy="${p[1]}" r="10" fill="transparent"/><circle class="dotp" cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--acc2)"/><title>${lbl(p)}</title></g>`).join('')}</svg>
  ${pts.length ? `<p class="small muted accread" aria-live="polite">Hover, tap or use the arrow keys on the chart to read a day.</p><details class="model"><summary>Show the data as a table</summary><table class="t"><tr><th>Date</th><th class="r">Correct</th><th class="r">Answered</th><th class="r">Accuracy</th></tr>${pts.map(p => `<tr><td class="num">${p[2]}</td><td class="r num">${p[3]}</td><td class="r num">${p[4]}</td><td class="r num">${pct(p[3], p[4])}%</td></tr>`).join('')}</table></details>` : '<p class="muted small">No answers in this range yet.</p>'}`;
}


const accShow = (svg, i) => { const g = svg.querySelectorAll('.pt'); i = Math.max(0, Math.min(g.length - 1, i)); g.forEach((x, k) => x.classList.toggle('cur', k === i)); svg.dataset.cur = i;
  const r = svg.parentNode.querySelector('.accread'); if (r && g[i]) r.textContent = g[i].dataset.l; };
document.addEventListener('pointerover', e => { const g = e.target.closest?.('.accsvg .pt'); if (g) accShow(g.ownerSVGElement, +g.dataset.i); });
document.addEventListener('keydown', e => { const svg = e.target.closest?.('.accsvg'); if (!svg) return; const n = svg.querySelectorAll('.pt').length, c = svg.dataset.cur == null ? -1 : +svg.dataset.cur;
  const i = { ArrowRight: c + 1, ArrowLeft: c < 0 ? n - 1 : c - 1, Home: 0, End: n - 1 }[e.key]; if (i == null) return; e.preventDefault(); accShow(svg, i); });

// ---------- archive ----------
R.archive = (args, id) => {
  if (id) { const t = st().tests.find(x => x.id === +id); if (!t) return (location.hash = '#/archive'); A.test = Object.assign(structuredClone(t), { phase: 'done' }); return R.test(); }
  app.innerHTML = `<div class="pagehead"><h1>Test archive</h1><p class="muted">Full-length practice exams and every test you have taken.</p></div><section class="card" aria-labelledby="fx"><h2 id="fx">Full-length exams</h2><ul class="plain exl">${examList()}</ul><p class="small muted">Exam format and timing; raw score, not a scaled AP score.</p></section><h2 style="margin-top:36px">Your tests</h2><p class="muted">Select a test to review it.</p>` + (st().tests.length ? `<div class="card"><table class="t"><tr><th>Date</th><th>Test</th><th>Config</th><th>Score</th>${st().game ? '<th>Sparks</th>' : ''}</tr>${st().tests.map(t => `<tr><td>${new Date(t.date).toLocaleDateString()}</td><td><a class="link" href="#/archive/${+t.id}">${esc(t.title)}</a></td><td class="muted">${t.cfg.course === 'mixed' ? 'mixed' : cfgLabel(t.cfg)}</td><td>${t.score}/${t.max} (${pct(t.score, t.max)}%)</td>${st().game ? `<td class="spark">+${t.got}</td>` : ''}</tr>`).join('')}</table></div>` : '<p class="muted">No tests yet. Generate one from Practice.</p>');
};

})();
