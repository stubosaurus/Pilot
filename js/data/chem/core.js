// AP Chemistry data helpers (docs/chem-plan.md). Classic script; loaded before js/data/chem/u*.js.
(function () {
  const Q = window.QUESTIONS = window.QUESTIONS || [], L = 'ABCD';
  Q.forEach(q => { if (q.c === 'ap-chem' && !/^ch[mx]\d/.test(q.id || '')) q.retired = true; }); // pre-2026 short-bank items, kept so old bookmarks resolve
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  H.SKILLS = Object.assign(H.SKILLS || {}, { cp1: 'Models and representations', cp2: 'Question and method', cp3: 'Representing data and phenomena', cp4: 'Model analysis', cp5: 'Mathematical routines', cp6: 'Argumentation' });
  // sk: science practice 1-6 (CED); stored as cp<N> so results can group by practice
  const un = o => ({ c: 'ap-chem', u: o.u - 1, t: o.t, d: o.d || 2, sk: 'cp' + (o.sk || 4) });
  // MCQ: author the key anywhere; it moves to a position fixed by the id so keys stay balanced and stable.
  const mcq = o => {
    const to = (parseInt(String(o.id).replace(/\D+/g, '').slice(-3), 10) + o.u * 3) % 4, ch = o.ch.filter((_, i) => i !== o.a), why = o.why.filter((_, i) => i !== o.a);
    ch.splice(to, 0, o.ch[o.a]); why.splice(to, 0, o.why[o.a]);
    Q.push(Object.assign(un(o), { id: o.id, type: 'mcq', s: o.s, q: o.q, ch, a: to, why, xo: o.xo,
      exp: `(${L[to]}) is correct: ${why[to]} ` + why.map((w, k) => k === to ? '' : `(${L[k]}) ${w}`).filter(Boolean).join(' ') }));
  };
  // FRQ kinds: 'long' (10 points) and 'short' (4 points). rubric: [[points, criterion, scoring note]]
  const frq = o => Q.push(Object.assign(un(o), { id: o.id, type: 'frq', kind: o.kind, s: o.s, docs: o.docs, sg: o.g ? 'chm-g-' + o.g : undefined, q: o.q, rubric: o.rubric.map(r => [r[0], r[1], [], r[2] || '']), sample: o.sample, xo: o.xo }));
  const id = (u, n) => `chm${u}-m${String(n).padStart(3, '0')}`;
  // M(u, n, topic, d, sk, q, ch, a, why); S(...) adds a stimulus id before q; G uses figure chm-g-<name>
  const M = (u, n, t, d, sk, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, sk, q, ch, a, why });
  const S = (u, n, t, d, sk, s, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, sk, s, q, ch, a, why });
  const G = (u, n, t, d, sk, g, q, ch, a, why) => mcq({ id: id(u, n), u, t, d, sk, s: 'chm-g-' + g, q, ch, a, why });
  const stim = (sid, kind, title, body, credit) => { H.stims[sid] = Object.assign({ id: sid, kind, title, credit: credit || 'Data written by PolyFive for practice (synthetic unless a source is named).' }, kind === 'table' ? { rows: body.rows, text: body.text || '' } : kind === 'image' ? { img: body.img, alt: body.alt } : { text: body }); };
  const fig = (name, title, alt) => stim('chm-g-' + name, 'image', title, { img: `img/ap-chem/${name}.svg`, alt }, 'Original diagram by PolyFive.');
  const cards = (u, list) => list.forEach(([f, b]) => H.cards.push({ c: 'ap-chem', u: u - 1, f, b }));
  window.CHM = { mcq, frq, M, S, G, stim, fig, cards };
})();
