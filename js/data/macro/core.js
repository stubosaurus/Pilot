// AP Macroeconomics data helpers (see docs/macro-plan.md). Classic script; loaded before js/data/macro/u*.js.
(function () {
  const Q = window.QUESTIONS = window.QUESTIONS || [], L = 'ABCD';
  Q.forEach(q => { if (q.c === 'ap-macro') q.retired = true; }); // early draft items, kept so old bookmarks resolve
  const un = o => ({ c: 'ap-macro', u: o.u - 1, t: o.t, d: o.d || 2 });
  // MCQ: author the key anywhere; it is moved to a position fixed by the id so keys stay balanced and stable.
  const mcq = o => {
    const to = (parseInt(String(o.id).replace(/\D+/g, '').slice(-3), 10) + o.u) % 4, ch = o.ch.filter((_, i) => i !== o.a), why = o.why.filter((_, i) => i !== o.a);
    ch.splice(to, 0, o.ch[o.a]); why.splice(to, 0, o.why[o.a]);
    Q.push(Object.assign(un(o), { id: o.id, type: 'mcq', s: o.s, q: o.q, ch, a: to, why,
      exp: `(${L[to]}) is correct: ${why[to]} ` + why.map((w, k) => k === to ? '' : `(${L[k]}) ${w}`).filter(Boolean).join(' ') }));
  };
  const num = o => Q.push(Object.assign(un(o), { id: o.id, type: 'num', q: o.q, ans: o.ans, exp: o.exp }));
  const frq = o => Q.push(Object.assign(un(o), { id: o.id, type: 'frq', kind: o.kind, sg: o.g ? 'mac-g-' + o.g : undefined, q: o.q, rubric: o.rubric.map(r => [r[0], r[1], [], r[2] || '']), sample: o.sample }));
  // Compact authoring: M(u, n, topic, d, q, ch, a, why) -> id mac{u}-m{nnn}
  const M = (u, n, t, d, q, ch, a, why) => mcq({ id: `mac${u}-m${String(n).padStart(3, '0')}`, u, t, d, q, ch, a, why });
  // Graph MCQ: G(u, n, topic, d, graph, q, ch, a, why) uses stimulus mac-g-<graph>
  const G = (u, n, t, d, g, q, ch, a, why) => mcq({ id: `mac${u}-m${String(n).padStart(3, '0')}`, u, t, d, s: 'mac-g-' + g, q, ch, a, why });
  // Original graphs (tools/macro-graphs.js) registered as image stimuli
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  [['ppc', 'Production possibilities curve', 'A bowed-out PPC for capital goods (horizontal) and consumer goods (vertical). Points A and B lie on the curve, point C lies inside it and point D lies outside it.'],
   ['market-supply', 'Supply shift in a market', 'Supply shifts left from S1 to S2 along a fixed demand curve D. The price rises from P1 to P2 and the quantity falls from Q1 to Q2.'],
   ['adas-gap', 'AD-AS model with an output gap', 'AD crosses SRAS at price level PL1 and real GDP Y1, which is to the left of the vertical LRAS at full-employment output Yf.'],
   ['adas-shift', 'Shift in aggregate demand', 'The economy starts at full employment where AD1, SRAS and LRAS meet at PL1 and Y1. AD shifts right to AD2, giving a new short-run equilibrium at PL2 and Y2, to the right of LRAS.'],
   ['money-market', 'Money market', 'A vertical money supply shifts right from MS1 to MS2 along a downward-sloping money demand curve MD. The nominal interest rate falls from i1 to i2.'],
   ['loanable-funds', 'Loanable funds market', 'Demand for loanable funds shifts right from D1 to D2 along an upward-sloping supply curve S. The real interest rate rises from r1 to r2 and the quantity rises from Q1 to Q2.'],
   ['phillips', 'Phillips curves', 'A downward-sloping short-run Phillips curve SRPC and a vertical long-run Phillips curve LRPC at 5 percent unemployment. Point A is at 5 percent unemployment and 2 percent inflation; point B is on the SRPC at 3 percent unemployment and 4 percent inflation.'],
   ['forex-dollar', 'Foreign exchange market for U.S. dollars', 'Euros per dollar on the vertical axis and quantity of dollars on the horizontal axis. Demand for dollars shifts right from D$1 to D$2 along supply S$, raising the exchange rate from e1 to e2.'],
   ['business-cycle', 'Business cycle', 'Real GDP over time rises and falls around a rising dashed long-run trend line. Point A is a peak, point B is a trough, point C lies on a rising section between B and A, and point D lies on a falling section after A.'],
   ['adas-inflationary', 'AD-AS model with an output gap', 'AD crosses SRAS at price level PL1 and real GDP Y1, which is to the right of the vertical LRAS at full-employment output Yf.'],
   ['lras-growth', 'Shift in long-run aggregate supply', 'A vertical LRAS1 at Yf1 shifts right to LRAS2 at Yf2.'],
   ['srpc-shift', 'Shift in the short-run Phillips curve', 'A vertical LRPC at the natural rate of unemployment Un. The short-run Phillips curve shifts right (up) from SRPC1 to SRPC2.'],
   ['lf-supply', 'Loanable funds market', 'Supply of loanable funds shifts right from S1 to S2 along a downward-sloping demand curve D. The real interest rate falls from r1 to r2 and the quantity rises from Q1 to Q2.'],
   ['adas-decrease', 'Decrease in aggregate demand', 'The economy starts at long-run equilibrium where AD1, SRAS and LRAS meet at PL1 and Y1. AD shifts left to AD2, giving a new short-run equilibrium at a lower price level PL2 and lower output Y2, to the left of LRAS.'],
   ['forex-supply', 'Foreign exchange market for U.S. dollars', 'Euros per dollar on the vertical axis and quantity of dollars on the horizontal axis. The supply of dollars shifts right from S$1 to S$2 along demand D$, lowering the exchange rate from e1 to e2.']
  ].forEach(([id, title, alt]) => { H.stims['mac-g-' + id] = { id: 'mac-g-' + id, kind: 'image', title, img: `img/ap-macro/${id}.svg`, alt, credit: 'Original graph by PolyFive.' }; });
  window.MAC = { mcq, num, frq, M, G };
})();
