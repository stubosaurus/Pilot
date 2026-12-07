// Page modules: home, course dashboard, legal pages, storage notice. Uses the shared API from app.js.
(() => {
const { R, A, esc, md, pct, render, defCfg } = window.APX;
const S = () => window.APX.S, app = document.getElementById('app');
const STATUS = { ready: ['Complete', 'ok'], draft: ['Early draft', 'draft'], planned: ['Coming soon', 'planned'] };
const qCount = id => QUESTIONS.filter(q => q.c === id).length;

// ---------- reusable components ----------
const badge = st => `<span class="badge ${STATUS[st][1]}">${STATUS[st][0]}</span>`;
const meter = (p, label) => `<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label)}"><i style="width:${p}%"></i></div>`;
const mastery = s => !s || s.a < 5 ? ['Not enough data', 'muted'] : pct(s.c, s.a) >= 85 ? ['Strong', 'good'] : pct(s.c, s.a) >= 60 ? ['Developing', 'warnc'] : ['Needs review', 'bad'];
const courseCard = c => `<li class="card ccard"><div class="row between"><h3><a href="#/course/${c.id}">${esc(c.name)}</a></h3>${badge(c.status)}</div>
  <p class="muted small">${esc(c.blurb)}</p><p class="small muted">${c.units.length} units · ${qCount(c.id)} practice questions</p></li>`;

// ---------- home ----------
R.home = () => {
  const bio = courseById('ap-bio'), ap = COURSES.filter(c => c.exam === 'AP'), sat = COURSES.filter(c => c.exam === 'SAT');
  app.innerHTML = `<section class="hero">
    <div><h1>Study for AP exams with clear guides and real practice.</h1>
    <p class="lead">Free study guides organized by the official course framework, practice questions with explanations, and progress tracking that stays on your device. No account needed.</p>
    <div class="row wrap"><a class="btn pri lg" href="#/course/ap-bio">Start AP Biology</a><a class="btn lg" href="#courses" onclick="event.preventDefault();document.getElementById('courses').scrollIntoView()">Browse courses</a></div></div>
    <figure class="hero-fig"><img src="img/ap-bio/cell-compare.svg" alt="Labeled diagram comparing a prokaryotic cell with a eukaryotic animal cell" width="720" height="440"><figcaption class="small muted">One of ${bio.figures} diagrams and micrographs in the AP Biology guide.</figcaption></figure>
  </section>
  <section aria-labelledby="how"><h2 id="how" class="sr-only">What you get</h2><ul class="features">
    <li class="card"><h3><span aria-hidden="true">📖</span> Study guides</h3><p class="muted">Every unit of the course framework, with labeled diagrams, worked examples, common mistakes, and self-check questions.</p></li>
    <li class="card"><h3><span aria-hidden="true">✎</span> Practice and quizzes</h3><p class="muted">Unit quizzes, custom tests, free-response questions with scoring rubrics, and explanations for every answer.</p></li>
    <li class="card"><h3><span aria-hidden="true">📈</span> Progress tracking</h3><p class="muted">See accuracy by unit so you know what to review next. Your data stays in your browser.</p></li>
  </ul></section>
  <section aria-labelledby="courses"><h2 id="courses">Courses</h2>
    <p class="muted">AP Biology is the first complete course. Other courses are early drafts and will be expanded one at a time.</p>
    <h3 class="sub">AP</h3><ul class="catalog">${ap.map(courseCard).join('')}</ul>
    <h3 class="sub">SAT</h3><ul class="catalog">${sat.map(courseCard).join('')}</ul></section>
  <section class="card note"><h2>Private by design</h2><p>No sign-up, no ads, no analytics, no cookies. Apexly never asks for your school login. <a class="link" href="#/legal/privacy">Read the privacy policy</a>.</p>
  <p class="small muted">Practice scores here are for studying only and do not predict your AP score.</p></section>`;
};

// ---------- course dashboard ----------
R.course = (args, id) => {
  const c = courseById(id); if (!c) return (location.hash = '#/');
  const cs = S().courses[c.id], us = S().units[c.id] || {}, n = qCount(c.id);
  const units = c.units.map((u, i) => {
    const s = us[i], [lab, cls] = mastery(s), qn = QUESTIONS.filter(q => q.c === c.id && q.u === i && q.type === 'mcq').length;
    return `<li class="card unit"><div class="unum" aria-hidden="true">${i + 1}</div><div class="ubody">
      <h3>Unit ${i + 1}: ${esc(u)}</h3><p class="small muted">${c.weights ? 'Exam weight ' + c.weights[i] + ' · ' : ''}${s ? `${s.c}/${s.a} correct (${pct(s.c, s.a)}%)` : 'Not started'} · <span class="${cls}">${lab}</span></p>
      ${meter(s ? pct(s.c, s.a) : 0, `Unit ${i + 1} accuracy`)}</div>
      <div class="uact"><a class="btn sm" href="#/guides/${c.id}?u=${i}">Read</a><button class="btn sm pri" ${qn ? '' : 'disabled'} onclick="A.quiz('${c.id}',${i})">Quiz${qn ? ` (${Math.min(10, qn)})` : ''}</button></div></li>`;
  }).join('');
  app.innerHTML = `<nav class="crumbs small" aria-label="Breadcrumb"><a href="#/">Home</a> › <span aria-current="page">${esc(c.name)}</span></nav>
  <div class="row between wrap"><div><h1>${esc(c.name)} ${badge(c.status)}</h1><p class="muted">${esc(c.blurb)}</p></div></div>
  ${c.status !== 'ready' ? '<div class="callout warn" role="note"><div class="callout-title">⚠️ Early draft</div><p>This course has a first-pass guide and a small question set. It has not yet been reviewed to the same standard as AP Biology, so check facts against official College Board materials.</p></div>' : ''}
  <div class="grid cgrid"><section aria-labelledby="units"><h2 id="units">Units</h2><ol class="units">${units}</ol></section>
  <aside class="stack"><div class="card"><h2>Your progress</h2>${cs ? `<div class="stat">${pct(cs.c, cs.a)}%</div><p class="muted small">${cs.c} of ${cs.a} answers correct</p>${meter(pct(cs.c, cs.a), 'Course accuracy')}` : '<p class="muted">Take a unit quiz to start tracking.</p>'}</div>
  <div class="card"><h2>Study</h2><a class="btn wide" href="#/guides/${c.id}">Open the full study guide</a></div>
  <div class="card"><h2>Practice</h2><button class="btn pri wide" ${n ? '' : 'disabled'} onclick="A.fullTest('${c.id}')">Mixed practice test (20)</button>
  <button class="btn wide" ${QUESTIONS.some(q => q.c === c.id && q.type === 'frq') ? '' : 'disabled'} onclick="A.frqSet('${c.id}')">Free-response practice</button>
  <button class="btn wide" onclick="A.pick('${c.id}');location.hash='#/practice'">Custom test</button><p class="small muted">${n} questions in the bank.</p></div></aside></div>`;
};
const go = (c, cfg, title) => { A.cfg = Object.assign(defCfg(c), cfg); A.generate(); Object.assign(A.test, { title, back: '#/course/' + c }); };
A.quiz = (c, u) => go(c, { units: [u], n: 10, time: 15 }, `${courseById(c).name}: Unit ${u + 1} quiz`);
A.fullTest = c => go(c, { n: 20, time: 30, type: 'mix' }, `${courseById(c).name}: mixed practice`);
A.frqSet = c => go(c, { n: 2, time: 25, type: 'frq' }, `${courseById(c).name}: free response`);

// ---------- legal pages ----------
R.legal = (args, id) => {
  const L = window.LEGAL?.[id]; if (!L) return (location.hash = '#/legal/privacy');
  const nav = Object.entries(window.LEGAL).map(([k, v]) => `<a href="#/legal/${k}" ${k === id ? 'aria-current="page"' : ''}>${esc(v.title)}</a>`).join('');
  app.innerHTML = `<div class="guide"><nav class="toc" aria-label="Policies">${nav}</nav><article class="legal"><h1>${esc(L.title)}</h1>${md(L.body).html}</article></div>`;
};

// ---------- storage notice (shown until the user chooses) ----------
window.APX.afterRender = () => {
  let b = document.getElementById('consent');
  if (window.APX.consent) { b?.remove(); return; }
  if (b) return;
  b = document.createElement('section'); b.id = 'consent'; b.setAttribute('aria-label', 'Storage choice');
  b.innerHTML = `<p><b>Save your progress on this device?</b> Apexly uses your browser's local storage only to remember your progress. No cookies, no tracking, nothing is sent to us. <a class="link" href="#/legal/cookies">Details</a></p>
  <div class="row wrap"><button class="btn pri" onclick="A.consent('save')">Save on this device</button><button class="btn" onclick="A.consent('none')">Don't save</button></div>`;
  document.body.append(b);
};
})();
