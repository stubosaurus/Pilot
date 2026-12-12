// Study guides: markdown renderer, guide pages, search. Uses the shared API from app.js.
(() => {
const { R, A, on, ic, esc, pct, commit, save, day, int } = window.APX;
const st = () => window.APX.S, $ = s => document.querySelector(s), app = $('#app');
// ---------- guides ----------
window.GUIDES = window.GUIDES || {};
const evName = e => esc(window.HIST?.evidence.find(x => x.id === e)?.name || e);
// Evidence-bank links ([[ev-id]]) are pulled out of the sentence and shown as chips after the block, so they never read as stray words.
const evA = e => `<a class="evl" href="#/evidence/apush?e=${e}">${evName(e)}</a>`;
const EVR = /(^|\S+)((?:[ ,]*\[\[ev-[a-z0-9-]+\]\])+),?/g, LEAD = /^(|see|and|or|with|compare|use|cite|also|the|a|an|of|in|by|to|from|for|-)$/i;
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*\*(.+?)\*\*\*/g, '<b><i>$1</i></b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(>"])\*([^*\s][^*]*?)\*(?=[\s).,;:!?'’<]|$)/g, '$1<i>$2</i>');
// Evidence-bank links ([[ev-id]]): a trailing citation is moved out of the sentence and shown as chips after the block,
// so it never reads as stray words; a link used as a noun ("See [[ev-x]] and [[ev-y]].") stays in place as a chip.
const inl = s => { const ev = []; s = String(s).replace(EVR, (m, w, links) => LEAD.test(w.replace(/\W/g, '')) ? m : (links.replace(/\[\[(ev-[a-z0-9-]+)\]\]/g, (_, e) => (ev.push(e), '')), w));
  const h = fmt(s).replace(/\[\[(ev-[a-z0-9-]+)\]\]/g, (_, e) => evA(e));
  return ev.length ? `${h} <span class="evs"><span class="sr-only">Evidence entries:</span>${[...new Set(ev)].map(evA).join('')}</span>` : h; };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// Markdown subset: # unit/section (TOC), ## subsection (TOC), ### heading, - / 1. lists (2-space nesting),
// | tables |, > [!key|example|warn|tip] Title callouts, ??? question + ": answer" lines, **bold**, *italic*, `code`.
function md(src, toc = [], depth = 0) {
  if (!depth) md.tables = 0;
  const lines = src.replace(/\r/g, '').split('\n'); let html = '', i = 0;
  const CALL = { key: ['Key facts'], example: ['Worked example'], warn: ['Common pitfall'], tip: ['Exam tip'], note: ['Note'] };
  while (i < lines.length) {
    const raw = lines[i], l = raw.trim();
    if (!l) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3}) (.+)$/))) {
      const lvl = m[1].length, txt = m[2], um = txt.match(/^Unit (\d+)\b/);
      const tm = txt.match(/^(\d+)\.(\d+) /), id = um ? 'u' + (um[1] - 1) : tm ? `t${tm[1]}-${tm[2]}` : slug(txt) + '-' + toc.length;
      if (lvl < 3 && !depth) toc.push([id, txt, lvl]);
      html += `<h${lvl + 1} id="${id}">${inl(txt.replace(/\s*\(supplementary\)\s*$/i, ''))}${/\(supplementary\)\s*$/i.test(txt) ? ' <span class="supl">Supplementary</span>' : ''}</h${lvl + 1}>`; i++; continue;
    }
    if (l.startsWith('> ')) {
      const head = l.match(/^> \[!(\w+)\]\s*(.*)$/); const inner = [];
      if (head) i++;
      while (i < lines.length && lines[i].trim().startsWith('>')) { inner.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
      const [def] = CALL[head?.[1]] || CALL.note;
      html += `<div class="callout ${head?.[1] || 'note'}"><div class="callout-title">${inl((head?.[2] || def).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, ''))}</div>${md(inner.join('\n'), toc, depth + 1).html}</div>`; continue;
    }
    if ((m = l.match(/^!fig ([\w/.-]+\.(?:svg|jpg|png))\s*\|\s*(.+)$/))) {
      const [cap, alt, size, credit, url] = m[2].split(' || '), wh = /^(\d+)x(\d+)$/.exec(size || '');
      const src = credit ? `<span class="fig-credit">${esc(credit)}${/^https:\/\//.test(url || '') ? ` <a href="${esc(url)}" target="_blank" rel="noopener">Source</a>` : ''}</span>` : '';
      const dim = wh ? [wh[1], wh[2]] : window.FIGSIZE?.[m[1]], tour = window.FIGSTEPS?.[m[1]], img = `<img src="img/${m[1]}" alt="${esc(alt || cap)}" loading="lazy" decoding="async"${dim ? ` width="${dim[0]}" height="${dim[1]}"` : ''}>`;
      html += `<figure class="fig${tour ? ' tour' : ''}">${tour ? `<span class="figwrap">${img}<span class="fhl" hidden></span></span>` : img}<figcaption>${inl(cap)}${src} <a class="fig-full" href="img/${m[1]}" target="_blank" rel="noopener">Open full size<span class="sr-only"> (new tab)</span></a></figcaption>${tour ? tourHTML(m[1], tour) : ''}</figure>`; i++; continue;
    }
    if (l.startsWith('$$ ')) { // display math: consecutive rows; rows with " & " align on that point (calculation steps)
      const rows = []; while (i < lines.length && lines[i].trim().startsWith('$$ ')) { rows.push(lines[i].trim().slice(3)); i++; }
      const al = rows.some(r => r.includes(' & '));
      html += `<div class="mblock${al ? ' al' : ''}" tabindex="0" role="group" aria-label="Equation">${rows.map(r => al ? `<span class="ml">${r.includes(' & ') ? '\\(' + esc(r.split(' & ')[0]) + '\\)' : ''}</span><span class="mr">\\(${esc(r.includes(' & ') ? r.split(' & ').slice(1).join(' ') : r)}\\)</span>` : `<div class="mrow">\\(${esc(r)}\\)</div>`).join('')}</div>`; continue;
    }
    if (l.startsWith('??? ')) {
      const q = l.slice(4), ans = []; i++;
      while (i < lines.length && lines[i].trim().startsWith(': ')) { ans.push(lines[i].trim().slice(2)); i++; }
      html += `<details class="ty"><summary>${inl(q)}</summary><div>${md(ans.join('\n'), toc, depth + 1).html}</div></details>`; continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { const r = lines[i].trim(); if (!/^\|[\s:|-]+\|$/.test(r)) rows.push(r.slice(1, -1).split('|').map(s => s.trim())); i++; }
      // Each scrollable table region gets its own name (its column headings), so landmarks stay unique on long pages.
      const tn = ++md.tables, tl = (rows[0] || []).filter(Boolean).join(', ').replace(/[*_\[\]"<>]/g, '').slice(0, 80);
      html += `<div class="tw" tabindex="0" role="region" aria-label="Table ${tn}${tl ? ': ' + tl : ''}"><table>` + rows.map((r, k) => '<tr>' + r.map(c => k ? `<td>${inl(c)}</td>` : c ? `<th scope="col">${inl(c)}</th>` : '<td></td>').join('') + '</tr>').join('') + '</table></div>'; continue;
    }
    if (/^(\s*)([-*]|\d+\.) /.test(raw)) {
      const items = [];
      while (i < lines.length && /^(\s*)([-*]|\d+\.) /.test(lines[i])) { const mm = lines[i].match(/^(\s*)([-*]|\d+\.) (.*)$/); items.push([mm[1].length >= 2 ? 1 : 0, /\d/.test(mm[2]), mm[3]]); i++; }
      const ord = items[0][1]; let out = ord ? '<ol>' : '<ul>', open = false;
      items.forEach(([lv, , t], k) => {
        if (lv && !open) { out = out.replace(/<\/li>$/, ''); out += '<ul>'; open = true; }
        if (!lv && open) { out += '</ul></li>'; open = false; }
        out += `<li>${inl(t)}</li>`;
      });
      if (open) out += '</ul></li>';
      html += out + (ord ? '</ol>' : '</ul>'); continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3} |> |\?\?\? |!fig |\$\$ |\||\s*([-*]|\d+\.) )/.test(lines[i].trim())) { para.push(lines[i].trim()); i++; }
    html += `<p>${inl(para.join(' '))}</p>`;
  }
  return { html, toc };
}
// ---------- diagram step-throughs (js/data/fig-steps.js): user-started, pausable; every step is also readable as text ----------
const tourHTML = (key, t) => `<div class="fsteps" data-fig="${esc(key)}"><div class="row wrap fs-ctl"><button type="button" class="btn sm pri" data-fs="play">${ic('play')}<span>Step through the diagram</span></button><button type="button" class="btn sm" data-fs="prev" disabled>Previous</button><button type="button" class="btn sm" data-fs="next">Next</button></div>
  <ol class="plain fs-list">${t.steps.map((x, i) => `<li><button type="button" class="fs-b" data-fs="go" data-i="${i}" aria-pressed="false"><span class="fs-n">${i + 1}</span>${esc(x[0])}</button></li>`).join('')}</ol><p class="fs-text" aria-live="polite">Select a step to highlight it on the diagram.</p></div>`;
const tours = new WeakMap();
const tourAt = (box, i, preview) => {
  const fig = box.closest('figure'), t = window.FIGSTEPS[box.dataset.fig], img = fig.querySelector('img'), hl = fig.querySelector('.fhl'), st = tours.get(box) || {};
  if (i == null || i < 0) { hl.hidden = true; return; }
  const [x, y, w, h] = t.steps[i][1], cw = img.clientWidth - 16, ch = img.clientHeight - 16, sx = cw / t.w, sy = ch / t.h;
  Object.assign(hl.style, { left: img.offsetLeft + 9 + x * sx + 'px', top: img.offsetTop + 9 + y * sy + 'px', width: w * sx + 'px', height: h * sy + 'px' }); hl.hidden = false;
  if (preview) return;
  st.i = i; tours.set(box, st);
  box.querySelectorAll('.fs-b').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  box.querySelector('.fs-text').innerHTML = `<b>${i + 1}. ${esc(t.steps[i][0])}.</b> ${esc(t.steps[i][2])}`;
  box.querySelector('[data-fs=prev]').disabled = i === 0; box.querySelector('[data-fs=next]').disabled = i === t.steps.length - 1;
};
const tourStop = box => { const st = tours.get(box); if (!st?.timer) return; clearInterval(st.timer); st.timer = 0; const b = box.querySelector('[data-fs=play]'); b.innerHTML = `${ic('play')}<span>${st.i === window.FIGSTEPS[box.dataset.fig].steps.length - 1 ? 'Replay' : 'Play'}</span>`; b.setAttribute('aria-pressed', 'false'); };
document.addEventListener('click', e => {
  const b = e.target.closest?.('.fsteps [data-fs]'); if (!b) return;
  const box = b.closest('.fsteps'), n = window.FIGSTEPS[box.dataset.fig].steps.length, st = tours.get(box) || {}, a = b.dataset.fs;
  if (a === 'play') {
    if (st.timer) return tourStop(box);
    tourAt(box, st.i == null || st.i >= n - 1 ? 0 : st.i + 1); const s2 = tours.get(box);
    b.innerHTML = `${ic('pause')}<span>Pause</span>`; b.setAttribute('aria-pressed', 'true');
    s2.timer = setInterval(() => { const s3 = tours.get(box); if (!box.isConnected) return clearInterval(s3.timer); if (document.hidden) return; if (s3.i >= n - 1) return tourStop(box); tourAt(box, s3.i + 1); }, 4500);
    return;
  }
  tourStop(box);
  if (a === 'go') tourAt(box, +b.dataset.i); else tourAt(box, Math.max(0, Math.min(n - 1, (st.i ?? -1) + (a === 'next' ? 1 : -1))));
});
// Hovering or focusing a step label previews its highlight; leaving returns to the selected step.
const tourHover = e => { const b = e.target.closest?.('.fs-b'); if (!b) return; const box = b.closest('.fsteps'); tourAt(box, e.type === 'pointerout' || e.type === 'focusout' ? tours.get(box)?.i : +b.dataset.i, true); };
['pointerover', 'pointerout', 'focusin', 'focusout'].forEach(t => document.addEventListener(t, tourHover));
addEventListener('resize', () => document.querySelectorAll('.fsteps').forEach(box => { const i = tours.get(box)?.i; if (i != null) tourAt(box, i, true); }));
const loadGuide = id => GUIDES[id] ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/guides/${id}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });
// Guides render one unit per page (part 0 = overview, part k = unit k). A search index over ## / ### sections is built on first use.
const gcache = {};
function guideParts(id) {
  if (gcache[id]) return gcache[id];
  const src = GUIDES[id], units = [...src.matchAll(/^# Unit \d+\b.*$/gm)].map(m => m.index), last = units.at(-1);
  const tm = last == null ? null : /^# (?!Unit \d).*$/m.exec(src.slice(last + 1)), cuts = tm ? [...units, last + 1 + tm.index] : units;
  const parts = [src.slice(0, cuts[0] ?? src.length), ...cuts.map((st, k) => { const p = src.slice(st, cuts[k + 1] ?? src.length); return k < units.length ? p.replace(/^# .*\n/, '') : p; })];
  // Unit pages drop the '# Unit' heading (the page h1 names the unit), so their headings move up one level: topics are h2.
  const P = parts.map((p, k) => { const g = md(p), html = k >= 1 && k <= units.length ? g.html.replace(/<(\/?)h([3-6])\b/g, (_, s, n) => `<${s}h${n - 1}`) : g.html; return { html, toc: g.toc, min: Math.max(1, Math.round(p.split(/\s+/).length / 230)),
    cards: [...p.matchAll(/^\?\?\? (.+)\n((?:[ \t]*: .*(?:\n|$))+)/gm)].map(m => ({ q: inl(m[1]), a: md(m[2].split('\n').map(x => x.trim().replace(/^: /, '')).join('\n')).html })) }; });
  P.nU = units.length; return (gcache[id] = P);
}
// Text for search snippets: table cells joined with " · ", rows, headings and list items ended as sentences.
function plainText(el) {
  const c = el.cloneNode(true); c.querySelectorAll('td,th').forEach(x => x.append(' · ')); c.querySelectorAll('tr,li,p,h3,h4,h5,dt,dd,figcaption,summary,blockquote').forEach(x => x.append('. '));
  return TeX.plain(c.textContent).replace(/\s+/g, ' ').replace(/\s*·\s*\./g, '.').replace(/([.!?:;])(\s*\.)+/g, '$1').replace(/\s+\./g, '.').trim();
}
function guideIndex(id) {
  const P = guideParts(id); if (P.idx) return P.idx;
  const idx = [];
  P.forEach((p, u) => { let cur = null; for (const el of new DOMParser().parseFromString(p.html, 'text/html').body.children) {
    if (/^H[23]$/.test(el.tagName) && el.id) idx.push(cur = { u, id: el.id, t: TeX.plain(el.textContent), x: '' }); else if (cur) cur.x += ' ' + plainText(el); } });
  return (P.idx = idx);
}
// Part index -> URL and label (0 overview, 1..nU units, nU+1 exam review).
const gHref = (id, P, i) => `#/guides/${id}${!i ? '' : i > P.nU ? '?x=1' : '?u=' + (i - 1)}`;
const gLabel = (c, P, i) => !i ? 'Overview' : i > P.nU ? 'Exam review and sources' : `Unit ${i}: ${c.units[i - 1] || ''}`;
A.gsearch = (id, v) => {
  const box = $('#gres'), q = v.trim().toLowerCase(); if (!box) return;
  if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  const P = guideParts(id), c = courseById(id), terms = q.split(/\s+/), hits = guideIndex(id).map(e => { const t = e.t.toLowerCase(), all = t + e.x.toLowerCase(); return terms.every(w => all.includes(w)) ? [terms.every(w => t.includes(w)) ? 0 : 1, e] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0]);
  const top = hits.slice(0, 15), snip = e => { const x = e.x.trim(), i = x.toLowerCase().indexOf(terms[0]); return i < 0 ? x.slice(0, 150) : (i > 60 ? '…' : '') + x.slice(Math.max(0, i - 60), i + 110) + '…'; };
  box.hidden = false;
  box.innerHTML = top.length ? `<p class="small muted">${hits.length} section${hits.length === 1 ? '' : 's'} match${hits.length === 1 ? 'es' : ''}${hits.length > 15 ? '; showing the first 15' : ''}</p><ul class="plain">${top.map(([, e]) => `<li><a href="${gHref(id, P, e.u)}${e.u ? '&' : '?'}s=${e.id}"><b>${esc(e.t)}</b></a> <span class="muted small">${esc(gLabel(c, P, e.u).split(':')[0])}</span><p class="small muted">${esc(snip(e))}</p></li>`).join('')}</ul>` : '<p class="small muted">No sections match. Try a shorter or different term.</p>';
};
R.guides = (args, id) => {
  if (id) {
    const c = courseById(id); if (!c) return (location.hash = '#/guides');
    if (!GUIDES[id]) { app.innerHTML = Motion.skel('Loading the guide…', 'guide'); loadGuide(id).then(() => window.APX.render(), () => { app.innerHTML = Motion.fail('This guide did not load', 'rerender'); }); return; }
    const P = guideParts(id), k = args.x && P.length > P.nU + 1 ? P.nU + 1 : args.u == null ? 0 : int(args.u, 0, P.nU - 1, 0) + 1, cur = P[k];
    if (!st().guides[id]) st().guides[id] = day();
    const rd = st().gread[id] ||= []; if (!rd.includes(k)) { rd.push(k); commit(); }
    const href = i => gHref(id, P, i), lab = i => esc(gLabel(c, P, i));
    const tl = cur.toc.filter(([, , lv]) => lv <= (k ? 2 : 1)), tHref = i => `${href(k)}${href(k).includes('?') ? '&' : '?'}s=${i}`;
    const sub = tl.map(([i, t]) => `<li><a href="${tHref(i)}" ${on('click','goto',String(i))} data-prevent>${esc(t)}</a></li>`).join('');
    const otp = k && tl.length > 1 ? `<details class="otp mobile-only"><summary>On this page <span class="muted small">(${tl.length} sections)</span></summary><ol class="plain">${sub}</ol></details>` : '';
    const nav = P.map((_, i) => `<li${i === k ? ' class="cur"' : ''}><a href="${href(i)}"${i === k ? ' aria-current="page"' : ''}>${lab(i)}${rd.includes(i) && i !== k ? ' <span class="sr-only">(visited)</span><span class="seen">' + ic('check') + '</span>' : ''}</a>${i === k && sub ? `<ul>${sub}</ul>` : ''}</li>`).join('');
    const units = c.units.map((u, i) => `<li><a class="card" href="${href(i + 1)}"><span class="mk${rd.includes(i + 1) ? ' done' : ''}" aria-hidden="true">${i + 1}</span><span><b>Unit ${i + 1}: ${esc(u)}</b><span class="small">${c.weights ? c.weights[i] + ' of exam · ' : ''}${P[i + 1] ? P[i + 1].min + ' min read' : 'Not written yet'}${rd.includes(i + 1) ? ' · visited' : ''}</span></span></a></li>`).join('');
    const nRead = c.units.filter((_, i) => rd.includes(i + 1)).length;
    const pager = `<nav class="pager" aria-label="Units">${k ? `<a href="${href(k - 1)}"><span class="muted small">Previous</span>${lab(k - 1)}</a>` : '<span></span>'}${k < P.length - 1 ? `<a class="next" href="${href(k + 1)}"><span class="muted small">Next</span>${lab(k + 1)}</a>` : ''}</nav>`;
    app.innerHTML = `<div class="guide"><nav class="toc" aria-label="${esc(c.name)} guide"><a class="small toc-back" href="#/course/${id}">${ic('back')} ${esc(c.name)} course page</a><div class="tprog small"><div class="row between"><span>Units visited</span><b class="num">${nRead} of ${c.units.length}</b></div><div class="meter" role="progressbar" aria-label="Units visited" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct(nRead, c.units.length)}"><i style="width:${pct(nRead, c.units.length)}%"></i></div></div><ol class="plain gnav">${nav}</ol></nav>
    <article><header class="ghead"><p class="crumb"><a href="#/guides">Study guides</a> / <a href="#/course/${id}">${esc(c.name)}</a></p>
      <h1>${k ? lab(k) : `${esc(c.name)} study guide`}</h1>
      <p class="muted small">${k ? `${c.weights?.[k - 1] ? c.weights[k - 1] + ' of the exam · ' : ''}About ${cur.min} minutes to read` : `${c.units.length} units · About ${P.reduce((a, p) => a + p.min, 0)} minutes in total`}${c.reviewed ? ` · Last reviewed against the CED ${esc(c.reviewed)}` : ''}</p>
      <div class="row wrap gtools"><label class="sr-only" for="gq">Search the ${esc(c.name)} guide</label><input id="gq" type="search" placeholder="Search the whole guide" autocomplete="off" ${on('input','gsearch',id,'$v')}>
      <label class="sr-only" for="gu">Go to unit</label><select id="gu" class="mobile-only" ${on('change','hash','$v')}>${P.map((_, i) => `<option value="${href(i)}" ${i === k ? 'selected' : ''}>${lab(i)}</option>`).join('')}</select></div>
      ${otp}<div id="gres" class="gres" hidden></div>
      ${k && k <= P.nU ? `<div class="row wrap"><button class="btn pri" ${QUESTIONS.some(q => q.c === id && q.u === k - 1 && q.type === 'mcq') ? '' : 'disabled'} ${on('click','quiz',id,k - 1)}>Quiz yourself on this unit</button>${cur.cards.length || histCards(id, k - 1).length ? `<a class="btn" href="#/cards/${id}?u=${k - 1}">${ic('layers')} Flashcards (${cur.cards.length + histCards(id, k - 1).length})</a>` : ''}${(window.HIST?.evidence || []).some(e => e.c === id && e.u === k - 1) ? `<a class="btn" href="#/timeline/${id}?u=${k - 1}">${ic('clock')} Timeline</a><a class="btn" href="#/evidence/${id}?u=${k - 1}">${ic('book')} Evidence bank</a>` : ''}</div>` : ''}</header>
    ${k ? '' : `<section aria-labelledby="ul"><h2 id="ul">Units</h2><ol class="plain gcards">${units}${P.length > P.nU + 1 ? `<li><a class="card" href="${href(P.nU + 1)}"><span class="mk" aria-hidden="true">${ic('file')}</span><span><b>Exam review and sources</b><span class="small">FRQ strategy, worked FRQs, lab skills, mixed review</span></span></a></li>` : ''}</ol></section>`}
    ${cur.html}${pager}</article></div>`;
    if (k) { lastBase = `${c.name} · ${gLabel(c, P, k)}`; st().last = { h: pageKey(), l: lastBase }; save(); }
    anchorGuide(args.s || (args.h && [...app.querySelectorAll('article h2[id]')].find(x => x.id.replace(/-\d+$/, '') === args.h)?.id));
    return;
  }
  const ap = COURSES.filter(c => c.exam === 'AP' && c.status !== 'ready'), sat = COURSES.filter(c => c.exam === 'SAT'), bio = courseById('ap-bio');
  app.innerHTML = `<div class="pagehead"><h1>Study guides</h1><p class="muted">Guides follow the official course framework, one unit per page, with diagrams, worked examples and self-checks.</p></div>
  <section class="feature"><div class="shead"><h2><a class="link" href="#/guides/ap-bio">AP Biology</a></h2><a class="link small" href="#/course/ap-bio">Course overview</a></div><p class="muted">${esc(bio.blurb)}</p><ol class="plain gcards">${bio.units.map((u, i) => { const v = st().gread['ap-bio']?.includes(i + 1); return `<li><a class="card" href="#/guides/ap-bio?u=${i}"><span class="mk${v ? ' done' : ''}" aria-hidden="true">${i + 1}</span><span><b>${esc(u)}</b><span class="small">${bio.weights[i]} of exam${v ? ' · visited' : ''}</span></span></a></li>`; }).join('')}</ol></section>
  <section style="margin-top:56px"><h2>In development</h2><p class="muted small">Not yet reviewed by a subject expert. Check facts against official College Board materials.</p><ul class="plain cgrid2">${[...ap, ...sat].sort((x, y) => !!y.files - !!x.files).map(c => `<li><a class="card ccard" href="#/guides/${c.id}"><b>${esc(c.name)}</b><span class="small muted">${courseLabel(c)}</span></a></li>`).join('')}</ul></section>`;
};
// Topic links: jump without re-rendering, record the topic in the URL (direct links), close the mobile menu.
A.goto = id => { const el = document.getElementById(id); if (!el) return; el.scrollIntoView(); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  history.replaceState(null, '', location.hash.replace(/[?&]s=[^&]*/, '') + (location.hash.includes('?') ? '&' : '?') + 's=' + id); const d = document.querySelector('details.otp'); if (d) d.open = false; };
// Reading position per guide page (memory only, this tab) and anchor re-check after images above the target load.
const readPos = {}, pageKey = () => location.hash.replace(/[?&]s=[^&]*/, '');
// "Continue studying" remembers the guide section in view (saved with progress when storage is allowed).
let lastBase = '', lastT;
const trackSection = () => { const L = st().last; if (!lastBase || !L.h || L.h.split('&s=')[0] !== pageKey()) return;
  const h = [...app.querySelectorAll('article h2[id]')].filter(x => x.getBoundingClientRect().top < 160).pop();
  const nh = h ? pageKey() + '&s=' + h.id : pageKey(); if (nh !== L.h) { st().last = { h: nh, l: h ? `${lastBase} · ${h.textContent.trim()}` : lastBase }; save(); } };
addEventListener('scroll', () => { if (location.hash.startsWith('#/guides/')) { readPos[pageKey()] = scrollY; clearTimeout(lastT); lastT = setTimeout(trackSection, 700); } }, { passive: true });
function anchorGuide(s) {
  if (!s) { const y = readPos[pageKey()]; if (y) requestAnimationFrame(() => scrollTo(0, y)); return; }
  const go = () => document.getElementById(s)?.scrollIntoView(); go(); requestAnimationFrame(go);
  let moved = false; const mark = () => { moved = true; }; ['wheel', 'touchmove', 'keydown', 'mousedown'].forEach(e => addEventListener(e, mark, { once: true, passive: true }));
  const el = document.getElementById(s); if (!el) return; el.classList.add('hit');
  const imgs = [...app.querySelectorAll('article img')].filter(i => !i.complete && (i.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
  Promise.all(imgs.map(i => new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }))).then(() => { if (!moved && document.getElementById(s) === el) go(); });
}

// ---------- flashcards from the guide's self-check questions, plus history evidence entries and extra cards ----------
const histCards = (id, u) => { const H = window.HIST; if (!H) return [];
  return [...H.evidence.filter(e => e.c === id && e.u === u).map(e => ({ q: `${esc(e.name)} <span class="muted">(${esc(e.date)})</span>`, a: `${esc(e.def)}<p class="small"><b>Significance:</b> ${esc(e.sig)}</p>` })),
    ...H.cards.filter(x => x.c === id && x.u === u).map(x => ({ q: esc(x.f), a: esc(x.b) }))]; };
R.cards = (args, id) => {
  const c = courseById(id); if (!c) return (location.hash = '#/guides');
  if (!GUIDES[id]) { app.innerHTML = Motion.skel('Loading flashcards…'); loadGuide(id).then(() => window.APX.render(), () => { app.innerHTML = Motion.fail('These flashcards did not load', 'rerender'); }); return; }
  const P = guideParts(id), u = int(args.u, 0, P.nU - 1, 0), cards = [...P[u + 1].cards, ...histCards(id, u)];
  const back = `<a class="small toc-back" href="#/guides/${id}?u=${u}">${ic('back')} Unit ${u + 1}: ${esc(c.units[u])}</a>`;
  const how = '<p class="small muted">Show the answer, then choose <b>Got it</b> to clear the card or <b>Again</b> to send it to the end of this session. Cleared means only that you marked it Got it this session; nothing is saved between sessions.</p>';
  let d = A.deck;
  if (!d || d.id !== id || d.u !== u) {
    const sizes = [10, 20].filter(n => n < cards.length);
    app.innerHTML = `${back}<h1>Unit ${u + 1} flashcards</h1><p class="muted">${cards.length} cards in this unit. How many for this session?</p><div class="row wrap">${sizes.map(n => `<button class="btn" ${on('click','cardStart',id,u,n)}>${n} cards</button>`).join('')}<button class="btn pri" ${on('click','cardStart',id,u,cards.length)}>All ${cards.length}</button></div>${how}`;
    return;
  }
  if (!d.left.length) {
    app.innerHTML = `${back}<div class="donehead"><span class="donemark" data-celebrate="fc${d.t}"${d.again.size ? '' : ' data-burst'} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7.5" pathLength="1"/></svg></span><h1>Session done</h1></div><p class="muted">${d.total} card${d.total === 1 ? '' : 's'} cleared; ${d.again.size} needed another look.</p>
    <div class="row wrap">${d.again.size ? `<button class="btn pri" id="crestart" ${on('click','cardRetry')}>Review the ${d.again.size} marked Again</button>` : ''}<button class="btn ${d.again.size ? '' : 'pri'}" ${d.again.size ? '' : 'id="crestart"'} data-click="cardsRestart">New session</button><button class="btn" ${on('click','quiz',id,u)}>Quiz yourself on this unit</button></div>`;
    return;
  }
  const x = cards[d.left[0]];
  app.innerHTML = `${back}<h1>Unit ${u + 1} flashcards</h1><p class="muted small fcount" aria-live="polite"><span data-num="fcl">${d.left.length}</span> left · <span data-num="fcd">${d.done}</span> of ${d.total} cleared</p><div class="meter fcbar" aria-hidden="true"><i data-bar="fc" data-sync="fcd" style="width:${d.total ? 100 * d.done / d.total : 0}%"></i></div>
  <div class="card fcard" data-appear="fc${d.t}-${d.n || 0}"><div class="fq">${x.q}</div>${d.shown ? `<div class="fa" data-appear="fa${d.t}-${d.n || 0}">${x.a}</div>` : ''}</div>
  <div class="row wrap fbtns">${d.shown ? `<button class="btn" id="cagain" data-click="cardAgain">Again</button><button class="btn pri" id="cgot" data-click="cardGot">Got it</button>` : `<button class="btn pri" id="cshow" data-click="cardShow">Show answer</button>`}</div>`;
};
const cardGo = f => { const d = A.deck; if (!d) return; f(d); window.APX.render(); const b = $(d.shown ? '#cgot' : '#cshow') || $('#crestart'); b?.focus(); };
A.cardStart = (id, u, n) => { const P = guideParts(id), N = P[u + 1].cards.length + histCards(id, u).length, all = Array.from({ length: N }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, n); A.deck = { id, u, left: all, total: all.length, shown: false, again: new Set(), done: 0, t: Date.now() }; window.APX.render(); $('#cshow')?.focus(); };
A.cardRetry = () => { const d = A.deck; d.t = Date.now(); d.left = [...d.again]; d.total = d.left.length; d.again = new Set(); d.done = 0; d.shown = false; window.APX.render(); $('#cshow')?.focus(); };
A.cardShow = () => cardGo(d => (d.shown = true));
A.cardGot = () => cardGo(d => { d.left.shift(); d.done++; d.shown = false; d.n = (d.n || 0) + 1; });
A.cardAgain = () => cardGo(d => { const i = d.left.shift(); d.again.add(i); d.left.push(i); d.shown = false; d.n = (d.n || 0) + 1; });
A.cardsRestart = () => { A.deck = null; window.APX.render(); app.querySelector('.btn')?.focus(); };
Object.assign(window.APX, { md, loadGuide });
})();
