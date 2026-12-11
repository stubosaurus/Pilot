// Page modules: home, course dashboard, legal pages, storage notice. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, md, pct, render, defCfg } = window.APX;
const S = () => window.APX.S, app = document.getElementById('app');
const qCount = id => QUESTIONS.filter(q => q.c === id && !q.retired).length;

// ---------- reusable components ----------
const meter = (p, label) => `<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label)}"><i style="width:${p}%"></i></div>`;
const mastery = s => !s || s.a < 5 ? ['Not enough answers yet', 'muted'] : pct(s.c, s.a) >= 85 ? ['Strong', 'good'] : pct(s.c, s.a) >= 60 ? ['Developing', 'warnc'] : ['Needs review', 'bad'];
const draftNote = '<p class="note-draft">Draft. This course has not been reviewed by a subject expert yet, so check facts against official College Board materials.</p>';

// ---------- home ----------
const kpis = rows => `<dl class="kpis">${rows.map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const exams = c => (window.EXAMS || []).filter(x => x.course === c);
R.home = () => {
  const bio = courseById('ap-bio'), us = S().units['ap-bio'] || {}, others = COURSES.filter(c => c.status !== 'ready').sort((x, y) => !!y.files - !!x.files), started = !!S().courses['ap-bio'];
  app.innerHTML = `<section class="hero" aria-labelledby="ht">
    <div><h1 id="ht">AP study guides that explain, and practice that <em>sticks</em></h1>
    <p class="lead">Guides organized by the official course framework, exam-style questions with full explanations, and unit-by-unit tracking. Free, with no account.</p>
    <div class="row wrap"><a class="btn pri lg" href="#/course/ap-bio">${started ? 'Continue' : 'Start'} AP Biology ${ic('arrow')}</a><a class="btn lg" href="#/practice">Practice questions</a></div>
    ${kpis([[bio.units.length, 'Units'], [qCount('ap-bio'), 'Practice questions'], [bio.figures, 'Diagrams and photos'], [exams('ap-bio').length, 'Full-length exams']])}</div>
    <figure class="hero-fig"><img src="img/ap-bio/cell-compare.svg" alt="Labeled diagram comparing a prokaryotic cell with a eukaryotic animal cell" width="720" height="440"><figcaption class="small muted">From Unit 2 of the AP Biology guide.</figcaption></figure>
  </section>
  <section aria-labelledby="fb"><div class="shead"><h2 id="fb">AP Biology units</h2><a class="link" href="#/course/ap-bio">Course overview</a></div>
    <ol class="plain utiles">${bio.units.map((u, i) => { const s = us[i]; return `<li><a class="card utile" href="#/guides/ap-bio?u=${i}"><span class="mk${s && pct(s.c, s.a) >= 85 && s.a >= 5 ? ' done' : ''}">${i + 1}</span><h3>${esc(u)}</h3>${s ? meter(pct(s.c, s.a), `Unit ${i + 1} accuracy`) : ''}<span class="meta">${bio.weights[i]} of exam${s ? ` · ${pct(s.c, s.a)}% correct` : ''}</span></a></li>`; }).join('')}</ol></section>
  <section aria-labelledby="hw"><div class="shead"><h2 id="hw">How it works</h2></div><div class="steps">
    <div>${ic('book')}<h3>Read a unit</h3><p>Each AP Biology unit page covers every topic in the framework with labeled diagrams, worked examples, common mistakes, and self-check questions.</p></div>
    <div>${ic('target')}<h3>Practice</h3><p>Take a unit quiz, a full-length timed exam, or answer one question at a time. Every answer has an explanation, and free-response questions come with rubrics.</p></div>
    <div>${ic('chart')}<h3>Track progress</h3><p>See accuracy for each unit so you know what to review next. Your progress stays in your browser.</p></div></div></section>
  <section aria-labelledby="dv"><div class="shead"><h2 id="dv">More courses in development</h2><span class="small muted">Not yet reviewed by a subject expert</span></div>
    <ul class="plain cgrid2">${others.map(c => `<li><a class="card ccard" href="#/course/${c.id}"><b>${esc(c.name)}</b><span class="small muted">${c.files ? 'Full draft, awaiting expert review' : 'Early draft'}</span></a></li>`).join('')}</ul></section>
  <section class="privacy" aria-labelledby="pv">${ic('shield')}<div><h2 id="pv">Private by design</h2><p>No sign-up, ads, analytics, or cookies, and ${esc(BRAND.name)} never asks for a school login. <a class="link" href="#/legal/privacy">Read the privacy policy</a>.</p>
  <p class="small muted" style="margin:0">Practice scores are for studying only and do not predict your AP score.</p></div></section>`;
};

// ---------- course dashboard ----------
R.course = (args, id) => {
  const c = courseById(id); if (!c) return (location.hash = '#/');
  const cs = S().courses[c.id], us = S().units[c.id] || {}, n = qCount(c.id), seen = S().gread[c.id] || [];
  const units = c.units.map((u, i) => {
    const s = us[i], [lab, cls] = mastery(s), qn = QUESTIONS.filter(q => q.c === c.id && !q.retired && q.u === i && q.type === 'mcq').length;
    return `<li class="unit"><span class="mk${cls === 'good' ? ' done' : ''}" aria-hidden="true">${i + 1}</span><div class="ubody">
      <h3><a href="#/guides/${c.id}?u=${i}">Unit ${i + 1}: ${esc(u)}</a></h3><p class="small muted">${c.weights ? c.weights[i] + ' of exam · ' : ''}${seen.includes(i + 1) ? 'Guide visited · ' : ''}${s ? `${s.c} of ${s.a} correct (${pct(s.c, s.a)}%) · <span class="${cls}">${lab}</span>` : 'No practice yet'}</p>
      ${s ? meter(pct(s.c, s.a), `Unit ${i + 1} accuracy`) : ''}${c.released ? `<p class="small muted rel">Released FRQs: ${(c.released.units[i] || []).map(([y, q]) => `<a class="link" href="${c.released.url.replace('{y}', y)}" target="_blank" rel="noopener">20${y} Q${q}<span class="sr-only"> (College Board PDF, opens in a new tab)</span></a>`).join(', ')}</p>` : ''}</div>
      <div class="uact"><a class="btn sm" href="#/guides/${c.id}?u=${i}">Read</a><button class="btn sm" ${qn ? '' : 'disabled'} ${on('click','quiz',c.id,i)}>Quiz${qn ? ` (${Math.min(10, qn)})` : ''}</button></div></li>`;
  }).join('');
  const acc = cs ? pct(cs.c, cs.a) : 0, ex = exams(c.id);
  app.innerHTML = `<div class="chead"><div><h1>${esc(c.name)}</h1><p class="muted lead2" style="margin:0">${esc(c.blurb)}</p></div>
    <div class="row wrap"><a class="btn" href="#/guides/${c.id}">${ic('book')} Open the guide</a><button class="btn pri" ${n ? '' : 'disabled'} ${on('click','fullTest',c.id)}>${ic('target')} Mixed test</button></div>
    ${kpis([[c.units.length, 'Units'], [n, 'Questions in the bank'], [ex.length, 'Full-length exams'], [cs ? acc + '%' : '–', cs ? `Your accuracy (${cs.a} answered)` : 'Your accuracy']])}</div>
  ${c.status !== 'ready' ? draftNote : ''}
  <div class="grid cgrid"><section aria-labelledby="units"><div class="shead"><h2 id="units">Units</h2><span class="small muted">${seen.filter(x => x > 0 && x <= c.units.length).length} of ${c.units.length} guide units visited</span></div><ol class="units plain">${units}</ol></section>
  <aside class="stack side"><div class="card"><h2>${ic('chart')} Your progress</h2>${cs ? `<div class="row" style="gap:16px"><div class="ring" style="--p:${acc}"><b>${acc}%</b></div><p class="muted small" style="margin:0">${cs.c} of ${cs.a} answers correct across all units</p></div>` : '<p class="muted small" style="margin:0">Take a unit quiz to start tracking.</p>'}</div>
  <div class="card"><h2>${ic('target')} Practice</h2><button class="btn pri wide" ${n ? '' : 'disabled'} ${on('click','fullTest',c.id)}>Mixed test (20 questions)</button>
  <button class="btn wide" ${QUESTIONS.some(q => q.c === c.id && q.type === 'frq') ? '' : 'disabled'} ${on('click','frqSet',c.id)}>Free-response practice</button>
  ${['saq', 'dbq', 'leq', 'aaq', 'ebq', 'fq1', 'fq2', 'fq3', 'fq4'].filter(k => QUESTIONS.some(q => q.c === c.id && q.kind === k)).map(k => `<button class="btn wide" ${on('click','frqKind',c.id,k)}>${{ saq: 'Short-answer question', dbq: 'Document-based question', leq: 'Long essay question', aaq: 'Article analysis question', ebq: 'Evidence-based question', fq1: 'FRQ 1: Practices 1 and 2', fq2: 'FRQ 2: Practices 3 and 4', fq3: 'FRQ 3: Inference', fq4: 'FRQ 4: Practices 2, 3 and 4' }[k]}</button>`).join('')}
  <button class="btn wide" ${on('click','pickGo',c.id)}>Custom session</button></div>
  ${window.HIST?.evidence.some(e => e.c === c.id) ? `<div class="card"><h2>${ic('book')} History tools</h2><a class="btn wide" href="#/evidence/${c.id}">Evidence bank</a><a class="btn wide" href="#/timeline/${c.id}">Course timeline</a><p class="small muted" style="margin:8px 0 0">${window.HIST.evidence.filter(e => e.c === c.id).length} entries with context, significance and essay use. Save entries into collections for essay planning.</p></div>` : ''}
  ${ex.length ? `<div class="card"><h2>${ic('clock')} Full-length exams</h2><ul class="plain">${examList(c.id)}</ul><p class="small muted" style="margin:8px 0 0">Exam format and timing; raw score, not a scaled AP score.</p></div>` : ''}</aside></div>`;
};
const go = (c, cfg, title) => { A.cfg = Object.assign(defCfg(c), cfg); A.generate(); Object.assign(A.test, { title, back: '#/course/' + c }); };
A.quiz = (c, u) => go(c, { units: [u], n: 10, time: 15 }, `${courseById(c).name}: Unit ${u + 1} quiz`);
A.fullTest = c => go(c, { n: 20, time: 30, type: 'mix' }, `${courseById(c).name}: mixed practice`);
A.frqKind = (c, k) => go(c, { n: 1, time: { saq: 14, dbq: 60, leq: 40, aaq: 25, ebq: 45, fq1: 22, fq2: 22, fq3: 25, fq4: 22 }[k], type: 'frq', kind: k }, `${courseById(c).name}: ${{ saq: 'short-answer question', dbq: 'document-based question', leq: 'long essay question', aaq: 'article analysis question', ebq: 'evidence-based question', fq1: 'free-response question 1', fq2: 'free-response question 2', fq3: 'inference free-response question', fq4: 'free-response question 4' }[k]}`);
A.frqSet = c => go(c, { n: 2, time: 25, type: 'frq' }, `${courseById(c).name}: free response`);
A.exam = (id, untimed) => { const x = EXAMS.find(e => e.id === id), qids = [...x.mcq, ...x.frq]; A.test = { cfg: { course: x.course, n: qids.length, time: x.time, type: 'mix' }, qids, ans: {}, phase: 'answer', end: untimed ? null : Date.now() + x.time * 60000, title: x.title + (untimed ? ' (untimed)' : ''), back: '#/course/' + x.course }; location.hash = '#/test'; };
window.examList = c => EXAMS.filter(x => !c || x.course === c).map(x => `<li><button class="link-btn" ${on('click','exam',x.id)}>${esc(x.title)}</button> <button class="btn sm" ${on('click','exam',x.id,true)}>Untimed</button><span class="muted small" style="display:block">${x.mcq.length} multiple choice, ${x.frq.length} free response, ${Math.round(x.time / 6) / 10} hours${x.note ? ' · ' + esc(x.note) : ''}</span></li>`).join('');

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
