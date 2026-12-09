// AP Psychology data helpers (see docs/psych-plan.md). Classic script; loaded before js/data/psych/u*.js.
(function () {
  const Q = window.QUESTIONS = window.QUESTIONS || [], L = 'ABCD';
  Q.forEach(q => { if (q.c === 'ap-psych') q.retired = true; }); // early draft items, kept so old bookmarks resolve
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  const un = o => ({ c: 'ap-psych', u: o.u - 1, t: o.t, d: o.d || 2 });
  // MCQ: author the key anywhere; it moves to a position fixed by the id so keys stay balanced and stable.
  const mcq = o => {
    const to = (parseInt(String(o.id).replace(/\D+/g, '').slice(-3), 10) + o.u) % 4, ch = o.ch.filter((_, i) => i !== o.a), why = o.why.filter((_, i) => i !== o.a);
    ch.splice(to, 0, o.ch[o.a]); why.splice(to, 0, o.why[o.a]);
    Q.push(Object.assign(un(o), { id: o.id, type: 'mcq', s: o.s, q: o.q, ch, a: to, why,
      exp: `(${L[to]}) is correct: ${why[to]} ` + why.map((w, k) => k === to ? '' : `(${L[k]}) ${w}`).filter(Boolean).join(' ') }));
  };
  const num = o => Q.push(Object.assign(un(o), { id: o.id, type: 'num', q: o.q, ans: o.ans, exp: o.exp }));
  // FRQ kinds: 'aaq' (article analysis, 7 points) and 'ebq' (evidence-based, 7 points). rubric: [[points, criterion, note]]
  const frq = o => Q.push(Object.assign(un(o), { id: o.id, type: 'frq', kind: o.kind, s: o.s, docs: o.docs, sg: o.g ? 'psy-g-' + o.g : undefined, q: o.q, rubric: o.rubric.map(r => [r[0], r[1], [], r[2] || '']), sample: o.sample }));
  const id = (u, n) => `psy${u}-m${String(n).padStart(3, '0')}`;
  // M(u, n, topic, d, q, ch, a, why); S(u, n, topic, d, stim, ...) uses a stimulus id; G uses figure psy-g-<name>
  const M = (u, n, t, d, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, q, ch, a, why });
  const S = (u, n, t, d, s, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, s, q, ch, a, why });
  const G = (u, n, t, d, g, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, s: 'psy-g-' + g, q, ch, a, why });
  // Stimuli: study summaries (text), data tables and original figures
  const stim = (sid, kind, title, body, credit) => { H.stims[sid] = Object.assign({ id: sid, kind, title, credit: credit || 'Hypothetical study written by PolyFive for practice.' }, kind === 'table' ? { rows: body.rows, text: body.text || '' } : kind === 'image' ? { img: body.img, alt: body.alt } : { text: body }); };
  const fig = (name, title, alt) => stim('psy-g-' + name, 'image', title, { img: `img/ap-psych/${name}.svg`, alt }, 'Original diagram by PolyFive.');
  window.PSY = { mcq, num, frq, M, S, G, stim, fig };
})();
