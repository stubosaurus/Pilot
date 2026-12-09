// AP Macroeconomics data helpers (see docs/macro-plan.md). Classic script; loaded before js/data/macro/u*.js.
(function () {
  const Q = window.QUESTIONS = window.QUESTIONS || [], L = 'ABCD';
  Q.forEach(q => { if (q.c === 'ap-macro') q.retired = true; }); // early draft items, kept so old bookmarks resolve
  const un = o => ({ c: 'ap-macro', u: o.u - 1, t: o.t, d: o.d || 2 });
  // MCQ: author the key anywhere; it is moved to a position fixed by the id so keys stay balanced and stable.
  const mcq = o => {
    const to = (parseInt(String(o.id).replace(/\D+/g, '').slice(-3), 10) + o.u) % 4, ch = o.ch.filter((_, i) => i !== o.a), why = o.why.filter((_, i) => i !== o.a);
    ch.splice(to, 0, o.ch[o.a]); why.splice(to, 0, o.why[o.a]);
    Q.push(Object.assign(un(o), { id: o.id, type: 'mcq', q: o.q, ch, a: to, why,
      exp: `(${L[to]}) is correct: ${why[to]} ` + why.map((w, k) => k === to ? '' : `(${L[k]}) ${w}`).filter(Boolean).join(' ') }));
  };
  const num = o => Q.push(Object.assign(un(o), { id: o.id, type: 'num', q: o.q, ans: o.ans, exp: o.exp }));
  const frq = o => Q.push(Object.assign(un(o), { id: o.id, type: 'frq', kind: o.kind, q: o.q, rubric: o.rubric.map(r => [r[0], r[1], [], r[2] || '']), sample: o.sample }));
  // Compact authoring: M(u, n, topic, d, q, ch, a, why) -> id mac{u}-m{nnn}
  const M = (u, n, t, d, q, ch, a, why) => mcq({ id: `mac${u}-m${String(n).padStart(3, '0')}`, u, t, d, q, ch, a, why });
  window.MAC = { mcq, num, frq, M };
})();
