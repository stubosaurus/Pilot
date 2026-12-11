// History course tools: evidence bank (#/evidence/<course>) and interactive timelines (#/timeline/<course>?u=N).
// Data comes from window.HIST (js/data/apush/*.js, loaded on demand). Saved evidence and collections live in state (evs, evcol).
(() => {
const { R, A, on, ic, esc, int, save } = window.APX;
const X = window.APX, app = document.getElementById('app'), H = () => window.HIST;
const F = { q: '', u: '', th: '', type: '', sk: '', col: '', n: 50 };
const ents = id => (H()?.evidence || []).filter(e => e.c === id);
const has = (s, q) => String(s || '').toLowerCase().includes(q);
const match = (e, f) => (!f.q || [e.name, e.def, e.ctx, e.sig, e.date, ...(e.essays || [])].some(s => has(s, f.q.toLowerCase()))) && (f.u === '' || e.u === +f.u) &&
  (!f.th || e.th?.includes(f.th)) && (!f.type || e.type === f.type) && (!f.sk || e.sk?.includes(f.sk)) &&
  (!f.col || (f.col === '*' ? X.S.evs : X.S.evcol[f.col] || []).includes(e.id));
const chips = th => (th || []).map(t => `<span class="thc th-${t}">${esc(H().THEMES[t] || t)}</span>`).join('');
const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`;
const sel = (id, label, key, all, list) => `<label class="sr-only" for="${id}">${label}</label><select id="${id}" ${on('change','evf',key,'$v')}>${opt('', all, F[key])}${list.map(([v, l]) => opt(v, l, F[key])).join('')}</select>`;
const unitOpts = c => c.units.map((u, i) => [i, `Unit ${i + 1}: ${u}`]);
const guideHref = (id, e) => `#/guides/${id}?u=${e.u}${e.t?.[0] ? `&s=t${e.t[0].replace('.', '-')}` : ''}`;
const figs = e => Object.values(H().images || {}).filter(im => im.ev === e.id).map(im => `<figure class="fig evfig"><img src="img/${esc(im.f)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"><figcaption>${esc(im.cap)}<span class="fig-credit">${esc(im.credit)}${im.url ? ` <a href="${esc(im.url)}" target="_blank" rel="noopener">Source</a>` : ''}</span></figcaption></figure>`).join('');
const years = e => e.y2 ? `${e.y}–${e.y2}` : String(e.y);

function detail(id, e, all) {
  const saved = X.S.evs.includes(e.id), byId = x => all.find(y => y.id === x);
  const row = (k, v) => v && v !== 'undefined' ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  const cols = Object.keys(X.S.evcol);
  return `<p>${esc(e.def)}</p>${figs(e)}<dl class="evd">${row('Context', (e.ctx ? esc(e.ctx) : ''))}${row('Significance', (e.sig ? esc(e.sig) : ''))}${row('Causes', (e.causes ? esc(e.causes) : ''))}${row('Effects', (e.effects ? esc(e.effects) : ''))}
  ${row('Themes', chips(e.th))}${row('Use it in an essay', (e.use ? esc(e.use) : ''))}${row('Essay topics', (e.essays || []).map(esc).join(' · '))}
  ${row('Related', (e.rel || []).map(byId).filter(Boolean).map(r => `<a href="#/evidence/${id}?e=${r.id}">${esc(r.name)}</a>`).join(' · '))}
  ${row('Build an argument', `<ol class="argq"><li><b>Claim:</b> which essay topic above, or which prompt you are answering, does this support?</li><li><b>Evidence:</b> name it with its date (${esc(e.date)}) and one specific detail from the description.</li><li><b>Significance:</b> explain how it caused, changed or compares with something, using the significance above in your own words.</li><li><b>Limits:</b> what does it not show? ${(e.rel || []).length ? `Check a related entry for a different region, group or outcome: ${(e.rel || []).slice(0, 2).map(byId).filter(Boolean).map(r => `<a href="#/evidence/${id}?e=${r.id}">${esc(r.name)}</a>`).join(' or ')}.` : 'Look for a group or region it leaves out.'}</li></ol><p class="small muted">Practice with Unit ${e.u + 1}: <button class="link-btn" ${on('click','frqKind',id,'saq',e.u)}>short-answer question</button> · <button class="link-btn" ${on('click','frqKind',id,'leq',e.u)}>long essay</button> · <button class="link-btn" ${on('click','frqKind',id,'dbq',e.u)}>DBQ</button></p>`)}
  ${row('Sources', (e.src || []).map(s => s.url ? `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.t)}</a>` : esc(s.t)).join(' · '))}</dl>
  <div class="row wrap"><button type="button" class="btn sm" aria-pressed="${saved}" ${on('click','evSave',e.id)}>${ic('star')} ${saved ? 'Saved' : 'Save'}</button>
  ${cols.length ? `<label class="sr-only" for="ac-${e.id}">Add ${esc(e.name)} to a collection</label><select id="ac-${e.id}" class="sm" ${on('change','evAdd',e.id,'$v')}>${opt('', 'Add to collection…', '')}${cols.map(c => opt(c, (X.S.evcol[c].includes(e.id) ? 'Remove from ' : 'Add to ') + c, '')).join('')}</select>` : ''}
  <a class="btn sm" href="${guideHref(id, e)}">${ic('book')} Study guide</a>${e.y ? `<a class="btn sm" href="#/timeline/${id}?u=${e.u}&e=${e.id}">${ic('clock')} Timeline</a>` : ''}</div>`;
}

R.evidence = (args, id) => {
  const c = courseById(id), all = ents(id); if (!c || !all.length) return (location.hash = id ? '#/course/' + id : '#/guides');
  if (args.u != null && !F.init) F.u = String(int(args.u, 0, c.units.length - 1, 0)); F.init = 1;
  const h = H(), list = all.filter(e => match(e, F) || e.id === args.e).sort((a, b) => a.u - b.u || (a.y ?? 9999) - (b.y ?? 9999));
  const cols = Object.keys(X.S.evcol);
  app.innerHTML = `<p class="crumb"><a href="#/course/${id}">${esc(c.name)}</a></p><h1>Evidence bank</h1>
  <p class="muted">${all.length} entries: specific events, people, laws, cases and sources you can use in SAQ, DBQ and LEQ answers. Open an entry for context, significance and how to use it.</p>
  <div class="card evf"><div class="row wrap">
    <label class="sr-only" for="evq">Search evidence</label><input id="evq" type="search" placeholder="Search" autocomplete="off" value="${esc(F.q)}" ${on('input','evf','q','$v')}>
    ${sel('evu', 'Unit', 'u', 'All units', unitOpts(c))}${sel('evth', 'Theme', 'th', 'All themes', Object.entries(h.THEMES))}
    ${sel('evt', 'Type', 'type', 'All types', Object.entries(h.TYPES))}${sel('evk', 'Reasoning', 'sk', 'Any reasoning', [['cause', 'Causation'], ['comp', 'Comparison'], ['cc', 'Continuity and change']])}
    ${sel('evc', 'Collection', 'col', 'All entries', [['*', `Saved (${X.S.evs.length})`], ...cols.map(k => [k, `${k} (${X.S.evcol[k].length})`])])}</div>
    <details class="evcolnew" ${cols.length ? 'open' : ''}><summary class="small">Organize entries into collections (optional)</summary><form class="row wrap" id="evnew" style="margin-top:8px"><label class="sr-only" for="evcn">New collection name</label><input id="evcn" maxlength="40" placeholder="New collection, e.g. DBQ: Reconstruction" autocomplete="off"><button class="btn sm">Create collection</button></form></details></div>
  <p class="muted small" role="status">${list.length} shown</p>
  <ul class="plain evlist">${list.slice(0, Math.max(F.n, list.indexOf(list.find(e => e.id === args.e)) + 1)).map(e => `<li><details id="${e.id}" ${e.id === args.e ? 'open' : ''}><summary><b>${esc(e.name)}</b> <span class="muted small">${esc(e.date)} · ${esc(h.TYPES[e.type] || e.type)} · Unit ${e.u + 1}</span>${X.S.evs.includes(e.id) ? ` <span class="small acc">${ic('star')}<span class="sr-only">Saved</span></span>` : ''}</summary>${detail(id, e, all)}</details></li>`).join('')}</ul>
  ${list.length > F.n ? `<button class="btn" data-click="evMore">Show more</button>` : ''}`;
  if (args.e) setTimeout(() => document.getElementById(args.e)?.scrollIntoView({ block: 'start' }));
};
A.evf = (k, v) => { F[k] = v; F.n = 50; X.render(); };
A.evMore = () => { F.n += 50; X.render(); };
A.evSave = eid => { const s = X.S.evs, i = s.indexOf(eid); i < 0 ? s.push(eid) : s.splice(i, 1); save(); X.render(); };
A.evAdd = (eid, col) => { const l = X.S.evcol[col]; if (!l) return; const i = l.indexOf(eid); i < 0 ? l.push(eid) : l.splice(i, 1); save(); X.render(); };
app.addEventListener('submit', e => { if (e.target.id !== 'evnew') return; e.preventDefault(); const n = document.getElementById('evcn').value.replace(/[<>"`\\]/g, '').trim().slice(0, 40);
  if (n && !X.S.evcol[n] && Object.keys(X.S.evcol).length < 30) { X.S.evcol[n] = []; F.col = n; save(); X.render(); } });

// ---------- timelines ----------
const T = { q: '', th: '', type: '', n: 120 };
R.timeline = (args, id) => {
  const c = courseById(id), all = ents(id).filter(e => Number.isFinite(e.y)); if (!c || !all.length) return (location.hash = id ? '#/course/' + id : '#/guides');
  const u = args.u == null || args.u === '' ? null : int(args.u, 0, c.units.length - 1, 0), h = H();
  const list = all.filter(e => (u == null || e.u === u) && (!T.th || e.th?.includes(T.th)) && (!T.type || e.type === T.type) && (!T.q || [e.name, e.def].some(s => has(s, T.q.toLowerCase())))).sort((a, b) => a.y - b.y || a.name.localeCompare(b.name));
  const shown = list.slice(0, Math.max(T.n, list.findIndex(e => e.id === args.e) + 1));
  let last = null;
  const item = e => { const yr = Math.floor(e.y / 10) * 10, head = yr !== last ? `<li class="tld"><h2 class="small">${yr}s</h2></li>` : ''; last = yr;
    return head + `<li class="tli"><span class="tly">${years(e)}</span><details id="${e.id}" ${e.id === args.e ? 'open' : ''}><summary><b>${esc(e.name)}</b><span class="tlc">${chips(e.th)}</span></summary>
    <p>${esc(e.def)}</p>${figs(e)}${e.sig ? `<p class="small"><b>Significance:</b> ${(e.sig ? esc(e.sig) : '')}</p>` : ''}${e.effects ? `<p class="small"><b>Led to:</b> ${(e.effects ? esc(e.effects) : '')}</p>` : ''}
    <div class="row wrap"><a class="btn sm" href="#/evidence/${id}?e=${e.id}">${ic('file')} Evidence entry</a><a class="btn sm" href="${guideHref(id, e)}">${ic('book')} Study guide</a></div></details></li>`; };
  const tsel = (idd, label, key, all2, l) => `<label class="sr-only" for="${idd}">${label}</label><select id="${idd}" ${on('change','tlf',key,'$v')}>${opt('', all2, T[key])}${l.map(([v, x]) => opt(v, x, T[key])).join('')}</select>`;
  app.innerHTML = `<p class="crumb"><a href="#/course/${id}">${esc(c.name)}</a></p><h1>${u == null ? 'Course timeline' : `Unit ${u + 1} timeline`}</h1>
  <p class="muted">${u == null ? `Every dated event across all ${c.units.length} units, to trace connections between periods.` : `${esc(c.units[u])}. Open an event for its significance and links.`}</p>
  <div class="card evf"><div class="row wrap"><label class="sr-only" for="tlu">Unit</label><select id="tlu" ${on('change','hash','$v')}>${opt(`#/timeline/${id}`, 'All units (course timeline)', u == null ? `#/timeline/${id}` : '')}${c.units.map((x, i) => opt(`#/timeline/${id}?u=${i}`, `Unit ${i + 1}: ${x}`, u === i ? `#/timeline/${id}?u=${i}` : '')).join('')}</select>
  <label class="sr-only" for="tlq">Search the timeline</label><input id="tlq" type="search" placeholder="Search" autocomplete="off" value="${esc(T.q)}" ${on('input','tlf','q','$v')}>
  ${tsel('tlth', 'Theme', 'th', 'All themes', Object.entries(h.THEMES))}${tsel('tlt', 'Type', 'type', 'All types', Object.entries(h.TYPES))}</div></div>
  <p class="muted small" role="status">${list.length} events</p><ol class="plain tl">${shown.map(item).join('')}</ol>
  ${list.length > shown.length ? `<button class="btn" data-click="tlMore">Show more</button>` : ''}`;
  if (args.e) setTimeout(() => document.getElementById(args.e)?.scrollIntoView({ block: 'center' }));
};
A.tlf = (k, v) => { T[k] = v; T.n = 120; X.render(); };
A.tlMore = () => { T.n += 120; X.render(); };
})();
