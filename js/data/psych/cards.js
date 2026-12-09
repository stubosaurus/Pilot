// AP Psychology flashcards (u is 0-based).
(function () {
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  const add = (u, list) => list.forEach(([f, b]) => H.cards.push({ c: 'ap-psych', u, f, b }));
})();
