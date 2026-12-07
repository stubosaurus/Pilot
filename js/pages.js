// Page modules: home, course dashboard, legal pages, storage notice. Uses the shared API from app.js.
(() => {
const { R, A, on, esc, md, pct, render, defCfg } = window.APX;
const S = () => window.APX.S, app = document.getElementById('app');
const qCount = id => QUESTIONS.filter(q => q.c === id).length;

// ---------- reusable components ----------
const meter = (p, label) => `<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label)}"><i style="width:${p}%"></i></div>`;
const mastery = s => !s || s.a < 5 ? ['Not enough answers yet', 'muted'] : pct(s.c, s.a) >= 85 ? ['Strong', 'good'] : pct(s.c, s.a) >= 60 ? ['Developing', 'warnc'] : ['Needs review', 'bad'];
const draftNote = '<p class="note-draft">Early draft. This course has not been reviewed yet, so check facts against official College Board materials.</p>';

// ---------- home ----------
R.home = () => {
  const bio = courseById('ap-bio'), us = S().units['ap-bio'] || {}, others = COURSES.filter(c => c.status !== 'ready');
  app.innerHTML = `<section class="hero">
    <div><h1>Clear AP study guides, real practice, and progress you can see</h1>
    <p class="lead">Guides organized by the official course framework, practice questions with full explanations, and unit-by-unit tracking. Free, with no account.</p>
    <div class="row wrap"><a class="btn pri lg" href="#/course/ap-bio">Start AP Biology</a><a class="btn lg" href="#/practice">Practice questions</a></div></div>
    <figure class="hero-fig"><img src="img/ap-bio/cell-compare.svg" alt="Labeled diagram comparing a prokaryotic cell with a eukaryotic animal cell" width="720" height="440"><figcaption class="small muted">From Unit 2 of the AP Biology guide.</figcaption></figure>
  </section>
  <section class="flagship" aria-labelledby="fb"><div class="row between wrap"><h2 id="fb">AP Biology</h2><a class="link" href="#/course/ap-bio">Course overview</a></div>
    <p class="muted">${esc(bio.blurb)} ${qCount('ap-bio')} practice questions.</p>
    <ol class="plain ulist two">${bio.units.map((u, i) => { const s = us[i]; return `<li><a href="#/guides/ap-bio?u=${i}">Unit ${i + 1}: ${esc(u)}</a><span class="muted small">${bio.weights[i]} of exam${s ? ` · ${pct(s.c, s.a)}% correct` : ''}</span></li>`; }).join('')}</ol></section>
  <section class="how" aria-labelledby="hw"><h2 id="hw">How it works</h2><div class="cols3">
    <div><h3>Read a unit</h3><p class="muted">Each AP Biology unit page covers every topic in the framework with labeled diagrams, worked examples, common mistakes, and self-check questions.</p></div>
    <div><h3>Practice</h3><p class="muted">Take a unit quiz, build a timed test, or answer one question at a time. Every answer comes with an explanation, and free-response questions come with scoring rubrics.</p></div>
    <div><h3>Track progress</h3><p class="muted">See accuracy for each unit so you know what to review next. Your progress stays in your browser.</p></div></div></section>
  <section aria-labelledby="dv"><h2 id="dv">More courses in development</h2><p class="muted">These are early drafts. They will be finished one course at a time, starting with AP United States History.</p>
    <ul class="plain cols">${others.map(c => `<li><a class="link" href="#/course/${c.id}">${esc(c.name)}</a></li>`).join('')}</ul></section>
  <section class="privacy" aria-labelledby="pv"><h2 id="pv">Private by design</h2><p>No sign-up, ads, analytics, or cookies, and ${esc(BRAND.name)} never asks for a school login. <a class="link" href="#/legal/privacy">Read the privacy policy</a>.</p>
  <p class="small muted">Practice scores are for studying only and do not predict your AP score.</p></section>`;
};

// ---------- course dashboard ----------
R.course = (args, id) => {
  const c = courseById(id); if (!c) return (location.hash = '#/');
  const cs = S().courses[c.id], us = S().units[c.id] || {}, n = qCount(c.id), seen = S().gread[c.id] || [];
  const units = c.units.map((u, i) => {
    const s = us[i], [lab, cls] = mastery(s), qn = QUESTIONS.filter(q => q.c === c.id && q.u === i && q.type === 'mcq').length;
    return `<li class="unit"><div class="ubody">
      <h3><a href="#/guides/${c.id}?u=${i}">Unit ${i + 1}: ${esc(u)}</a></h3><p class="small muted">${c.weights ? c.weights[i] + ' of exam · ' : ''}${seen.includes(i + 1) ? 'Guide visited · ' : ''}${s ? `${s.c} of ${s.a} correct (${pct(s.c, s.a)}%) · <span class="${cls}">${lab}</span>` : 'No practice yet'}</p>
      ${s ? meter(pct(s.c, s.a), `Unit ${i + 1} accuracy`) : ''}</div>
      <div class="uact"><a class="btn sm" href="#/guides/${c.id}?u=${i}">Read</a><button class="btn sm" ${qn ? '' : 'disabled'} ${on('click','quiz',c.id,i)}>Quiz${qn ? ` (${Math.min(10, qn)})` : ''}</button></div></li>`;
  }).join('');
  app.innerHTML = `<h1>${esc(c.name)}</h1><p class="muted lead2">${esc(c.blurb)}</p>
  ${c.status !== 'ready' ? draftNote : ''}
  <div class="grid cgrid"><section aria-labelledby="units"><h2 id="units">Units</h2><ol class="units plain">${units}</ol></section>
  <aside class="stack"><div class="card"><h2>Your progress</h2>${cs ? `<p class="stat">${pct(cs.c, cs.a)}%</p><p class="muted small">${cs.c} of ${cs.a} answers correct</p>${meter(pct(cs.c, cs.a), 'Course accuracy')}` : '<p class="muted small">Take a unit quiz to start tracking.</p>'}</div>
  <div class="card"><h2>Practice</h2><button class="btn pri wide" ${n ? '' : 'disabled'} ${on('click','fullTest',c.id)}>Mixed test (20 questions)</button>
  <button class="btn wide" ${QUESTIONS.some(q => q.c === c.id && q.type === 'frq') ? '' : 'disabled'} ${on('click','frqSet',c.id)}>Free-response practice</button>
  <button class="btn wide" ${on('click','pickGo',c.id)}>Custom session</button><p class="small muted">${n} questions in the bank</p></div>
  ${examList(c.id) ? `<div class="card"><h2>Full-length exams</h2><ul class="plain">${examList(c.id)}</ul><p class="small muted">Exam format and timing; raw score, not a scaled AP score.</p></div>` : ''}
  <div class="card"><h2>Study guide</h2><p class="small muted">One page per unit, with search.</p><a class="btn wide" href="#/guides/${c.id}">Open the guide</a></div></aside></div>`;
};
const go = (c, cfg, title) => { A.cfg = Object.assign(defCfg(c), cfg); A.generate(); Object.assign(A.test, { title, back: '#/course/' + c }); };
A.quiz = (c, u) => go(c, { units: [u], n: 10, time: 15 }, `${courseById(c).name}: Unit ${u + 1} quiz`);
A.fullTest = c => go(c, { n: 20, time: 30, type: 'mix' }, `${courseById(c).name}: mixed practice`);
A.frqSet = c => go(c, { n: 2, time: 25, type: 'frq' }, `${courseById(c).name}: free response`);
A.exam = id => { const x = EXAMS.find(e => e.id === id), qids = [...x.mcq, ...x.frq]; A.test = { cfg: { course: x.course, n: qids.length, time: x.time, type: 'mix' }, qids, ans: {}, phase: 'answer', end: Date.now() + x.time * 60000, title: x.title, back: '#/course/' + x.course }; location.hash = '#/test'; };
window.examList = c => EXAMS.filter(x => !c || x.course === c).map(x => `<li><button class="link-btn" ${on('click','exam',x.id)}>${esc(x.title)}</button> <span class="muted small">${x.mcq.length} multiple choice, ${x.frq.length} free response, ${x.time / 60} hours</span></li>`).join('');

// ---------- legal pages ----------
R.legal = (args, id) => {
  const L = window.LEGAL?.[id]; if (!L) return (location.hash = '#/legal/privacy');
  const B = t => t.replaceAll('{BRAND}', BRAND.name);
  const nav = Object.entries(window.LEGAL).map(([k, v]) => `<li><a href="#/legal/${k}" ${k === id ? 'aria-current="page"' : ''}>${esc(B(v.title))}</a></li>`).join('');
  app.innerHTML = `<div class="guide"><nav class="toc" aria-label="Policies"><ul class="plain gnav">${nav}</ul></nav><article class="legal"><h1>${esc(B(L.title))}</h1>${md(B(L.body)).html}</article></div>`;
};

// ---------- storage notice (shown until the user chooses) ----------
window.APX.afterRender = () => {
  let b = document.getElementById('consent');
  if (window.APX.consent) { b?.remove(); document.body.style.paddingBottom = ''; return; }
  if (b) return;
  b = document.createElement('section'); b.id = 'consent'; b.setAttribute('aria-label', 'Storage choice');
  b.innerHTML = `<p><b>Save your progress on this device?</b> ${esc(BRAND.name)} can use your browser's local storage to remember your progress. No cookies or tracking, and nothing is sent to us. <a class="link" href="#/legal/cookies">Details</a></p>
  <div class="row wrap"><button class="btn pri" data-click="consent" data-args='["save"]'>Save on this device</button><button class="btn" data-click="consent" data-args='["none"]'>Don't save</button></div>`;
  document.querySelector('header').after(b);
  document.body.style.paddingBottom = b.offsetHeight + 32 + 'px';
};
})();
