// Math and chemistry typesetting without dependencies. Inline math is written \( ... \); guides add display rows that start with "$$ ".
// Subset: \frac{a}{b}, \sqrt{x}, x^{2}, x_{i}, \text{...}, \cancel{...}, \ce{H2SO4}, \ce{SO4^2-}, \ce{A + B <=> C}, Greek letters and common symbols.
// TeX.scan(root) typesets every text node under root that contains \( ; TeX.plain(s) gives a linear text version (search snippets, labels).
(function () {
  const SYM = { Delta: 'Δ', delta: 'δ', alpha: 'α', beta: 'β', gamma: 'γ', lambda: 'λ', nu: 'ν', mu: 'μ', pi: 'π', sigma: 'σ', Sigma: 'Σ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', chi: 'χ', omega: 'ω', Omega: 'Ω',
    times: '×', cdot: '·', approx: '≈', pm: '±', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', to: '→', rightarrow: '→', leftarrow: '←', rightleftharpoons: '⇌', eqm: '⇌', circ: '°', degree: '°',
    infty: '∞', propto: '∝', sum: '∑', ll: '≪', gg: '≫', minus: '−', ln: 'ln', log: 'log', ',': ' ', ';': ' ', quad: ' ', qquad: '  ', ' ': '\u00a0', '%': '%', '{': '{', '}': '}', '#': '#', approxeq: '≅', Rightarrow: '⇒', uparrow: '↑', downarrow: '↓', dots: '…', ldots: '…' };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SUBD = '₀₁₂₃₄₅₆₇₈₉', SUPD = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻' };
  // Chemistry: digits after an element, ) or ] are subscripts; ^2- or ^{2-} is a charge; <=> -> <- are arrows; leading and spaced digits are coefficients.
  function ce(s, plain) {
    let out = '', i = 0;
    const sub = d => plain ? [...d].map(c => SUBD[c]).join('') : `<sub>${d}</sub>`, sup = c => { c = c.replace(/-/g, '−'); return plain ? [...c].map(x => SUPD[x === '−' ? '-' : x] || x).join('') : `<sup>${esc(c)}</sup>`; };
    while (i < s.length) {
      const r = s.slice(i);
      let m;
      if ((m = r.match(/^<=>/))) { out += ' ⇌ '; i += 3; continue; }
      if ((m = r.match(/^->/))) { out += ' → '; i += 2; continue; }
      if ((m = r.match(/^<-/))) { out += ' ← '; i += 2; continue; }
      if ((m = r.match(/^\^\{([^}]*)\}/)) || (m = r.match(/^\^(\d*[+\-−])/))) { out += sup(m[1]); i += m[0].length; continue; }
      if ((m = r.match(/^\d+/)) && i && /[A-Za-z)\]]/.test(s[i - 1])) { out += sub(m[0]); i += m[0].length; continue; }
      if ((m = r.match(/^[+\-](?=$|[\s(\]),])/)) && i && /[A-Za-z0-9)\]]/.test(s[i - 1])) { out += sup(m[0]); i += 1; continue; }
      if (r[0] === '#') { out += '≡'; i++; continue; } // bonds: A-B single, A=B double, A#B triple
      if (r[0] === '-' && /^-[A-Z(\[]/.test(r)) { out += '–'; i++; continue; }
      if ((m = r.match(/^\s+/))) { out += ' '; i += m[0].length; continue; }
      out += plain ? s[i] : esc(s[i]); i++;
    }
    return out.replace(/ {2,}/g, ' ').trim();
  }
  // Recursive descent over the TeX subset.
  function parse(src, plain) {
    let i = 0;
    const group = () => { // {…} or a single token
      while (src[i] === ' ') i++;
      if (src[i] === '{') { let d = 0, j = i; for (; j < src.length; j++) { if (src[j] === '{' && src[j - 1] !== '\\') d++; else if (src[j] === '}' && src[j - 1] !== '\\' && !--d) break; } const g = src.slice(i + 1, j); i = j + 1; return g; }
      if (src[i] === '\\') { const m = src.slice(i).match(/^\\([A-Za-z]+|.)/); i += m[0].length; return m[0]; }
      return src[i++] || '';
    };
    const P = s => parse(s, plain);
    let out = '';
    while (i < src.length) {
      const c = src[i];
      if (c === '\\') {
        const m = src.slice(i).match(/^\\([A-Za-z]+|.)/); if (!m) { i++; continue; } i += m[0].length; const n = m[1];
        if (/^[A-Za-z]+$/.test(n) && src[i] === ' ' && n in SYM) i++; // like TeX, a space after a symbol command is not printed
        if (n === 'frac' || n === 'dfrac' || n === 'tfrac') { const a = P(group()), b = P(group()); out += plain ? `(${a})/(${b})` : `<span class="mfrac"><span class="mn">${a}</span><span class="sr-only"> divided by </span><span class="md">${b}</span></span>`; }
        else if (n === 'sqrt') { const a = P(group()); out += plain ? `√(${a})` : `<span class="msqrt"><span aria-hidden="true">√</span><span class="sr-only">square root of </span><span class="mrad">${a}</span></span>`; }
        else if (n === 'text' || n === 'mathrm' || n === 'unit') { const t = group(); out += plain ? t : `<span class="mtx">${esc(t)}</span>`; }
        else if (n === 'cancel') { const a = P(group()); out += plain ? a : `<span class="mcancel">${a}</span>`; }
        else if (n === 'ce') out += ce(group(), plain);
        else if (n === 'left' || n === 'right' || n === 'displaystyle') { /* sizing is automatic */ }
        else if (n === 'overline' || n === 'bar') { const a = P(group()); out += plain ? a + '̅' : `<span class="mbar">${a}</span>`; }
        else out += n in SYM ? SYM[n] : (plain ? n : esc(n));
      } else if (c === '^' || c === '_') { i++; const a = P(group()).replace(/-/g, '−'); out += plain ? (c === '^' ? (/^[\d+−-]+$/.test(a) ? [...a].map(x => SUPD[x] || x).join('') : a.length < 2 ? a : `^(${a})`) : (/^\d+$/.test(a) ? [...a].map(x => SUBD[x]).join('') : `_${a}`)) : c === '^' ? `<sup>${a}</sup>` : `<sub>${a}</sub>`; }
      else if (c === '{') { out += P(group()); }
      else if (c === '-') { out += '−'; i++; }
      else if (c === '*') { out += '×'; i++; }
      else { out += plain ? c : esc(c); i++; }
    }
    return out;
  }
  const html = s => `<span class="math">${parse(s.trim(), false).replace(/ {2,}/g, ' ')}</span>`;
  const plain = s => String(s).replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => parse(m.trim(), true).replace(/ {2,}/g, ' ')).replace(/^\$\$ /gm, '').replace(/ & /g, ' ');
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|OPTION|TITLE)$/;
  function scan(root) {
    if (!root || !root.textContent.includes('\\(')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.data.includes('\\(') && !SKIP.test(n.parentNode.nodeName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) {
      const t = document.createElement('template');
      t.innerHTML = esc(n.data).replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => html(m.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')));
      n.replaceWith(t.content);
    }
  }
  window.TeX = { html, plain, scan, ce: s => ce(s, false) };
})();
