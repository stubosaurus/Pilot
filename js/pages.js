// Page modules: home, course dashboard, legal pages, storage notice. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, md, pct, render, defCfg } = window.APX;
const S = () => window.APX.S, app = document.getElementById('app');
const qCount = id => QUESTIONS.filter(q => q.c === id && !q.retired).length;

// ---------- reusable components ----------
const meter = (p, label) => `<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${esc(label)}"><i data-bar="${esc(label)}" data-from="0" style="width:${p}%"></i></div>`;
// Accuracy bands, not mastery: a band needs at least 5 answers and only describes the questions answered so far.
const mastery = s => !s || s.a < 5 ? ['too few answers to judge', 'muted'] : pct(s.c, s.a) >= 85 ? ['high so far', 'good'] : pct(s.c, s.a) >= 60 ? ['mixed so far', 'warnc'] : ['review suggested', 'bad'];
const draftNote = '<p class="note-draft">Draft. This course has not been reviewed by a subject expert yet, so check facts against official College Board materials.</p>';

// ---------- home ----------
const kpis = rows => `<p class="metaline">${rows.map(([v, l]) => /^Your/.test(l) ? `<span>${l}: <b>${v}</b></span>` : `<span><b>${v}</b> ${l.toLowerCase()}</span>`).join('')}</p>`;
const exams = c => (window.EXAMS || []).filter(x => x.course === c);
// Home is the start page: pick up where you left off, then every study guide with its units one click away.
R.home = () => {
  const st = S(), visited = c => c.units.filter((_, i) => (st.gread[c.id] || []).includes(i + 1)).length;
  const main = COURSES.filter(c => c.status === 'ready' || c.files), early = COURSES.filter(c => !main.includes(c));
  const lastC = (st.last.h || '').match(/^#\/\w+\/([\w-]+)/)?.[1], curC = main.find(c => c.id === lastC) || main.find(c => visited(c) || st.courses[c.id]) || main[0];
  const active = !!(st.last.h || Object.keys(st.daily).length || Object.keys(st.gread).length), t = st.daily[window.APX.day()] || { a: 0 }, next = window.nextStep();
  const unitRow = (c, i) => { const v = (st.gread[c.id] || []).includes(i + 1), s = (st.units[c.id] || {})[i];
    return `<li><a href="#/guides/${c.id}?u=${i}"><span class="mk${v ? ' done' : ''}" aria-hidden="true">${i + 1}</span><span class="un">Unit ${i + 1}: ${esc(c.units[i])}<span class="small muted">${c.weights?.[i] ? c.weights[i] + ' of exam' : ''}${v ? ' · visited' : ''}${s?.a ? ` · ${s.c} of ${s.a} correct` : ''}</span></span></a></li>`; };
  const course = c => { const v = visited(c), n = c.units.length, cur = c === curC;
    return `<li class="gcourse" style="--i:${main.indexOf(c)}"><div class="gc-head"><div><h3><a href="#/guides/${c.id}">${esc(c.name)}</a></h3><p class="small muted">${courseLabel(c)} · ${n} units · ${v ? `${v} of ${n} units visited` : 'not started'}</p></div>
      <div class="row wrap"><a class="btn sm ${cur ? 'pri' : ''}" href="#/guides/${c.id}">Open the guide</a><a class="btn sm" href="#/course/${c.id}">Practice and exams</a></div></div>
      <details class="gc-units"${cur ? ' open' : ''}><summary>${cur ? 'Units' : `Show the ${n} units`}</summary><ol class="plain gunits">${c.units.map((_, i) => unitRow(c, i)).join('')}</ol></details></li>`; };
  const nb = st.bookmarks.length, nm = st.miss.length;
  const loop = ['Read', 'Self-check', 'Practice', 'Review', 'Track'], P = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [120 + 84 * Math.cos(a), 116 + 84 * Math.sin(a)]; };
  const motif = `<svg class="loop" viewBox="-56 -8 352 256" role="img" aria-label="Study loop: read a unit, self-check, practice, review the explanations, track your progress"><path class="loop-edge" pathLength="1" d="M${loop.map((_, i) => P(i).map(v => v.toFixed(1)).join(' ')).join('L')}Z"/>${loop.map((l, i) => { const [x, y] = P(i), lx = x + (x > 125 ? 14 : x < 115 ? -14 : 0), ly = y + (i === 0 ? -16 : i > 2 ? 26 : 5); return `<g class="loop-node" style="--i:${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13"/><text class="loop-n" x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}">${i + 1}</text><text class="loop-l" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${x > 125 ? 'start' : x < 115 ? 'end' : 'middle'}">${l}</text></g>`; }).join('')}</svg>`;
  app.innerHTML = `<div class="hero"><div class="pagehead"><h1 data-hero>What are you studying today?</h1><p class="lead" data-hero>Free AP study guides organized by the official course framework, with practice questions that explain every answer. No account: your progress stays in this browser.</p>
    <div class="row wrap hero-act" data-hero><button class="btn ${active ? '' : 'pri'}" ${on('click','jump','sg')}>Explore courses ${ic('arrow')}</button><nav class="onpage small" aria-label="On this page"><span class="muted">Jump to</span> <button class="link-btn" ${on('click','jump','ed')}>Early drafts</button> <button class="link-btn" ${on('click','jump','tl')}>Practice and review</button></nav></div></div>
    <div class="hero-art" data-hero>${motif}</div></div>
  ${active ? `<section class="resume-home" data-reveal aria-labelledby="pk"><h2 id="pk">Pick up where you left off</h2>
    ${st.last.h ? `<div class="row wrap cont"><a class="btn pri" href="${esc(st.last.h)}">Continue studying ${ic('arrow')}</a><span>${esc(st.last.l)}</span></div>` : ''}
    <p class="small"><b>Suggested next:</b> ${next[0]}</p><div class="row wrap">${next[1].replace(/btn pri/g, 'btn sm').replace(/class="btn"/g, 'class="btn sm"')}</div>
    <p class="metaline"><span>Attempted today: <b data-num="today" data-from="0">${t.a}</b></span><span>Study streak: <b><span data-num="streak" data-from="0">${st.streak.days}</span> day${st.streak.days === 1 ? '' : 's'}</b></span><span>Missed questions to review: <b data-num="miss" data-from="0">${nm}</b></span><span><a class="link" href="#/dashboard">All progress</a></span></p></section>`
  : `<section class="resume-home" data-reveal aria-labelledby="pk"><h2 id="pk">How to start</h2><ol class="startsteps"><li><b>Open a study guide</b> below and read one unit.</li><li><b>Take the unit quiz</b> from the end of the unit to see what stuck.</li><li><b>Read the explanations</b>; each one links back to the section it tests. Missed questions wait for you on the Progress page.</li></ol></section>`}
  <section data-reveal aria-labelledby="sg"><div class="shead"><h2 id="sg">Study guides</h2><a class="link" href="#/guides">All guides</a></div>
    <ol class="plain gclist">${main.map(course).join('')}</ol></section>
  <section data-reveal aria-labelledby="ed"><div class="shead"><h2 id="ed">Early drafts</h2><span class="small muted">Shorter guides with fewer questions; not being expanded right now</span></div>
    <p class="drafts">${early.map(c => `<a class="link" href="#/guides/${c.id}">${esc(c.name)}</a>`).join('')}</p></section>
  <section data-reveal aria-labelledby="tl"><div class="shead"><h2 id="tl">Practice and review</h2></div><ul class="plain tools">
    <li><a href="#/practice">${ic('target')}<span><b>Build a practice session</b><span class="small muted">Pick a course, units and question type; timed test or one question at a time</span></span>${ic('arrow')}</a></li>
    <li><a href="#/archive">${ic('file')}<span><b>Full-length exams and test history</b><span class="small muted">Timed by section, like the real exam; reopen any finished test</span></span>${ic('arrow')}</a></li>
    <li><a href="#/bookmarks">${ic('star')}<span><b>Bookmarks</b><span class="small muted">${nb ? `${nb} saved question${nb === 1 ? '' : 's'}` : 'Questions you starred'}</span></span>${ic('arrow')}</a></li>
    <li><a href="#/evidence/apush">${ic('book')}<span><b>APUSH evidence bank and timeline</b><span class="small muted">Events, people and sources to use in SAQ, DBQ and LEQ answers</span></span>${ic('arrow')}</a></li></ul></section>
  <p class="small muted homefoot">No sign-up, ads, analytics or cookies. Practice scores are for studying only and do not predict AP scores. Courses are drafts until a subject expert reviews them. <a class="link" href="#/legal/privacy">Privacy policy</a></p>`;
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
    ${kpis([[c.units.length, 'Units'], [n, 'Questions in the bank'], [ex.length, 'Full-length exams'], [cs ? acc + '%' : '–', cs ? `Your accuracy (${cs.a} attempted)` : 'Your accuracy']])}</div>
  ${c.status !== 'ready' ? draftNote : ''}
  <div class="grid cgrid"><section aria-labelledby="units"><div class="shead"><h2 id="units">Units</h2><span class="small muted">${seen.filter(x => x > 0 && x <= c.units.length).length} of ${c.units.length} guide units visited</span></div><ol class="units plain">${units}</ol></section>
  <aside class="stack side"><div class="card"><h2>${ic('chart')} Your progress</h2>${cs ? `<div class="row" style="gap:16px"><div class="ring" data-ring="c-${id}" data-from="0" data-sync="cp-${id}" style="--p:${acc}"><b data-num="cp-${id}" data-from="0">${acc}%</b></div><p class="muted small" style="margin:0">${cs.c} of ${cs.a} answers correct across all units</p></div>` : '<p class="muted small" style="margin:0">Take a unit quiz to start tracking.</p>'}</div>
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
// An optional unit (from an evidence entry) narrows the pool when that unit has a question of this kind.
A.frqKind = (c, k, u) => go(c, { n: 1, units: u != null && QUESTIONS.some(q => q.c === c && q.kind === k && q.u === +u) ? [+u] : [], time: { saq: 14, dbq: 60, leq: 40, aaq: 25, ebq: 45, fq1: 22, fq2: 22, fq3: 25, fq4: 22 }[k], type: 'frq', kind: k }, `${courseById(c).name}: ${{ saq: 'short-answer question', dbq: 'document-based question', leq: 'long essay question', aaq: 'article analysis question', ebq: 'evidence-based question', fq1: 'free-response question 1', fq2: 'free-response question 2', fq3: 'inference free-response question', fq4: 'free-response question 4' }[k]}`);
A.frqSet = c => go(c, { n: 2, time: 25, type: 'frq' }, `${courseById(c).name}: free response`);
// Official section structure of each exam (College Board course pages and CEDs; see docs/exam-specs.md).
const EXAM_SPEC = {
  'ap-bio': [['Section I: Multiple choice', '60 questions', 90, '50%', 60], ['Section II: Free response', '6 questions (2 long, 4 short)', 90, '50%', 6]],
  apush: [['Section I, Part A: Multiple choice', '55 questions', 55, '40%', 55], ['Section I, Part B: Short answer', '3 questions', 40, '20%', 3], ['Section II: Document-based question', '1 question (includes 15-minute reading period)', 60, '25%', 1], ['Section II: Long essay', '1 question', 40, '15%', 1]],
  'ap-macro': [['Section I: Multiple choice', '60 questions', 70, '66%', 60], ['Section II: Free response', '3 questions (1 long, 2 short; includes 10-minute reading period)', 60, '33%', 3]],
  'ap-psych': [['Section I: Multiple choice', '75 questions', 90, '66.7%', 75], ['Section II: Free response', 'Article analysis and evidence-based question', 70, '33.3%', 2]],
  'ap-stats': [['Section I: Multiple choice', '42 questions', 90, '50%', 42], ['Section II: Free response', '4 questions', 90, '50%', 4]]
};
// Timed exams run each section on its own clock, as the real exam does; null if the spec does not match this exam's size.
const examSecs = (x, qids) => { const sp = EXAM_SPEC[x.course]; return sp && sp.reduce((n, s) => n + s[4], 0) === qids.length ? sp.map(s => ({ name: s[0], n: s[4], min: s[2] })) : null; };
const hm = m => `${Math.floor(m / 60) ? Math.floor(m / 60) + ' hr' : ''}${m % 60 ? ' ' + (m % 60) + ' min' : ''}`.trim();
window.briefing = (T, head) => {
  const sp = EXAM_SPEC[T.cfg.course] || [], x = EXAMS.find(e => e.id === T.exam) || { mcq: [], frq: [] }, nm = x.mcq.length, nf = x.frq.length;
  app.innerHTML = head + `<section class="card" aria-labelledby="bT"><h2 id="bT">Before you start</h2>
  ${sp.length ? `<div class="tw"><table class="t"><caption class="small" style="text-align:left">Structure of the real exam</caption><tr><th scope="col">Section</th><th scope="col">Questions</th><th scope="col" class="r">Time</th><th scope="col" class="r">Weight</th></tr>${sp.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td><td class="r num">${hm(s[2])}</td><td class="r num">${s[3]}</td></tr>`).join('')}</table></div>` : ''}
  <ul><li>This practice exam: ${nm} multiple-choice and ${nf} free-response questions, ${T.untimed ? 'untimed. The real exam times each section separately; budget your time by the table above.' : T.secs ? `${T.secs.length} timed sections, ${hm(T.cfg.time)} in all, each with its own clock as in the table above. When a section ends (you submit it or its time runs out) you move to the next and cannot return. Reading periods are included in section time, not separate. There are no breaks.` : `one timer for the total of ${hm(T.cfg.time)}.`}</li>
  <li>Scoring: multiple choice is graded automatically. After you submit, you score each free response yourself against its rubric; nothing is pre-checked. Unanswered questions score zero.</li>
  <li>Navigation: use the question navigator to jump between questions and flag any to revisit. Before submitting you will see which are unanswered or flagged.</li>
  <li>Saving: ${APX.consent === 'save' ? 'answers are saved in this browser as you go. If you reload or leave, you can resume from the banner at the top of any page; the timer keeps running while you are away.' : 'storage is off, so answers are kept only while this tab stays open; reloading loses this attempt.'}</li></ul>
  <button class="btn pri" ${on('click','begin')}>Start exam</button></section>`;
};
A.exam = (id, untimed) => { const x = EXAMS.find(e => e.id === id), qids = [...x.mcq, ...x.frq]; A.test = { cfg: { course: x.course, n: qids.length, time: x.time, type: 'mix' }, qids, ans: {}, phase: 'brief', exam: id, untimed: !!untimed, secs: untimed ? null : examSecs(x, qids), end: null, title: x.title + (untimed ? ' (untimed)' : ''), back: '#/course/' + x.course }; location.hash = '#/test'; };
window.examList = c => EXAMS.filter(x => !c || x.course === c).map(x => `<li><button class="link-btn" ${on('click','exam',x.id)}>${esc(x.title)}</button> <button class="btn sm" ${on('click','exam',x.id,true)}>Untimed</button><span class="muted small" style="display:block">${x.mcq.length} multiple choice, ${x.frq.length} free response, ${hm(x.time)}${x.note ? ' · ' + esc(x.note) : ''}</span></li>`).join('');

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
