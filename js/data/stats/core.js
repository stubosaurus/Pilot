// AP Statistics data helpers (see docs/stats-plan.md). Classic script; loaded before js/data/stats/u*.js.
(function () {
  const Q = window.QUESTIONS = window.QUESTIONS || [], L = 'ABCD';
  Q.forEach(q => { if (q.c === 'ap-stats') { q.retired = true; q.u = Math.min(q.u, 4); } }); // old 9-unit (pre-2026) items, kept so old bookmarks resolve; unit clamped to the 5-unit course
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  const un = o => ({ c: 'ap-stats', u: o.u - 1, t: o.t, d: o.d || 2 });
  // MCQ: author the key anywhere; it moves to a position fixed by the id so keys stay balanced and stable.
  const mcq = o => {
    const to = (parseInt(String(o.id).replace(/\D+/g, '').slice(-3), 10) + o.u) % 4, ch = o.ch.filter((_, i) => i !== o.a), why = o.why.filter((_, i) => i !== o.a);
    ch.splice(to, 0, o.ch[o.a]); why.splice(to, 0, o.why[o.a]);
    Q.push(Object.assign(un(o), { id: o.id, type: 'mcq', s: o.s, q: o.q, ch, a: to, why,
      exp: `(${L[to]}) is correct: ${why[to]} ` + why.map((w, k) => k === to ? '' : `(${L[k]}) ${w}`).filter(Boolean).join(' ') }));
  };
  const num = o => Q.push(Object.assign(un(o), { id: o.id, type: 'num', q: o.q, ans: o.ans, exp: o.exp }));
  // FRQ kinds (10 points each): 'fq1' multi-focus Practices 1-2, 'fq2' Practices 3-4, 'fq3' inference, 'fq4' Practices 2-4. rubric: [[points, criterion, note]]
  const frq = o => Q.push(Object.assign(un(o), { id: o.id, type: 'frq', kind: o.kind, s: o.s, docs: o.docs, sg: o.g ? 'sta-g-' + o.g : undefined, q: o.q, rubric: o.rubric.map(r => [r[0], r[1], [], r[2] || '']), sample: o.sample }));
  const id = (u, n) => `sta${u}-m${String(n).padStart(3, '0')}`;
  // M(u, n, topic, d, q, ch, a, why); S(u, n, topic, d, stim, ...) uses a stimulus id; G uses figure sta-g-<name>
  const M = (u, n, t, d, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, q, ch, a, why });
  const S = (u, n, t, d, s, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, s, q, ch, a, why });
  const G = (u, n, t, d, g, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, s: 'sta-g-' + g, q, ch, a, why });
  // Stimuli: study summaries (text), data tables and original figures
  const stim = (sid, kind, title, body, credit) => { H.stims[sid] = Object.assign({ id: sid, kind, title, credit: credit || 'Hypothetical study (synthetic data) written by PolyFive for practice.' }, kind === 'table' ? { rows: body.rows, text: body.text || '' } : kind === 'image' ? { img: body.img, alt: body.alt } : { text: body }); };
  const fig = (name, title, alt) => stim('sta-g-' + name, 'image', title, { img: `img/ap-stats/${name}.svg`, alt }, 'Original diagram by PolyFive.');
  window.STA = { mcq, num, frq, M, S, G, stim, fig };
})();
