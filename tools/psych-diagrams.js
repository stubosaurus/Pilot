// Generates original AP Psychology diagrams in img/ap-psych/ (deterministic). Usage: node tools/psych-diagrams.js
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'img', 'ap-psych');
const W = 440, H = 320, C1 = '#1d3f6e', C2 = '#b4532a', G = '#666', FONT = 'Arial, Helvetica, sans-serif';
const svg = (title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title}" font-family="${FONT}"><title>${title}</title>` +
  `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${C2}"/></marker></defs><rect width="${W}" height="${H}" fill="#fff"/>${body}</svg>\n`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" fill="${o.c || '#111'}" text-anchor="${o.a || 'start'}"${o.b ? ' font-weight="bold"' : ''}>${s}</text>`;
const ln = (x1, y1, x2, y2, c = C1, w = 2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C2}" stroke-width="2" marker-end="url(#ah)"/>`;
const box = (x, y, w, h, s, fill = '#eef3f9') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${C1}" stroke-width="1.5"/>` + s.split('|').map((l, i, a) => t(x, y + 4 + (i - (a.length - 1) / 2) * 14, l, { a: 'middle', size: 12 })).join('');
const D = {};

// 1. Divisions of the nervous system
{
  const body = box(220, 28, 150, 30, 'Nervous system', '#dfe8f3') +
    box(100, 100, 170, 42, 'Central (CNS)|brain and spinal cord') + box(320, 100, 170, 42, 'Peripheral (PNS)|nerves to the body') +
    box(215, 180, 150, 42, 'Somatic|voluntary muscles, senses') + box(375, 180, 110, 42, 'Autonomic|involuntary') +
    box(170, 272, 150, 44, 'Sympathetic|arouses: fight or flight', '#fbeee7') + box(345, 272, 150, 44, 'Parasympathetic|calms: rest and digest', '#e8f4ea') +
    ln(220, 43, 100, 79, G, 1.5) + ln(220, 43, 320, 79, G, 1.5) + ln(320, 121, 215, 159, G, 1.5) + ln(320, 121, 375, 159, G, 1.5) + ln(375, 201, 170, 250, G, 1.5) + ln(375, 201, 345, 250, G, 1.5);
  D['nervous-system'] = svg('Divisions of the nervous system', body);
}

// 2. Neuron
{ let b = '';
  [[-150], [-110], [-70], [110], [150], [190]].forEach(([a]) => { const r = a * Math.PI / 180, x2 = 85 + 62 * Math.cos(r), y2 = 160 + 62 * Math.sin(r);
    b += ln(85, 160, x2.toFixed(1), y2.toFixed(1), C1, 3) + ln(x2.toFixed(1), y2.toFixed(1), (x2 + 14 * Math.cos(r - 0.5)).toFixed(1), (y2 + 14 * Math.sin(r - 0.5)).toFixed(1), C1, 2) + ln(x2.toFixed(1), y2.toFixed(1), (x2 + 14 * Math.cos(r + 0.5)).toFixed(1), (y2 + 14 * Math.sin(r + 0.5)).toFixed(1), C1, 2); });
  b += `<circle cx="85" cy="160" r="30" fill="#dfe8f3" stroke="${C1}" stroke-width="2.5"/><circle cx="85" cy="160" r="10" fill="${C1}"/>`;
  b += ln(115, 160, 350, 160, C1, 4);
  for (let x = 130; x < 330; x += 42) b += `<rect x="${x}" y="150" width="34" height="20" rx="9" fill="#f3d9b1" stroke="#a8742a" stroke-width="1.5"/>`;
  [[-35], [0], [35]].forEach(([a]) => { const r = a * Math.PI / 180, x2 = 350 + 45 * Math.cos(r), y2 = 160 + 45 * Math.sin(r); b += ln(350, 160, x2.toFixed(1), y2.toFixed(1), C1, 2.5) + `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="${C2}"/>`; });
  b += t(30, 70, 'Dendrites', { b: 1 }) + t(30, 255, 'Cell body (soma)', { b: 1 }) + t(30, 270, 'with nucleus', { size: 11, c: G }) +
    t(200, 130, 'Myelin sheath', { b: 1, a: 'middle' }) + t(206, 196, 'Axon', { b: 1, a: 'middle' }) + t(172 + 0, 212, 'gaps = nodes of Ranvier', { size: 11, c: G, a: 'middle' }) +
    t(395, 100, 'Axon', { b: 1, a: 'middle' }) + t(395, 114, 'terminals', { b: 1, a: 'middle' }) + arrow(120, 280, 340, 280) + t(230, 300, 'Direction of the signal', { a: 'middle', c: C2 });
  D['neuron'] = svg('Structure of a neuron: dendrites, cell body, myelinated axon and axon terminals', b); }

// 3. Action potential
{ const X0 = 60, Y0 = 270, px = ms => X0 + ms * 58, py = mv => Y0 - (mv + 90) * 1.75;
  const pts = [[0, -70], [1, -70], [1.4, -55], [1.8, 40], [2.6, -82], [3.6, -70], [6, -70]];
  let b = ln(X0, py(55), X0, Y0, '#111', 1.5) + ln(X0, Y0, px(6.1), Y0, '#111', 1.5);
  [-70, -55, 0, 40].forEach(v => b += t(X0 - 6, py(v) + 4, v > 0 ? '+' + v : v, { a: 'end', size: 11 }));
  b += ln(X0, py(-55), px(6), py(-55), G, 1, 1) + ln(X0, py(-70), px(6), py(-70), G, 1, 1) + ln(X0, py(0), px(6), py(0), '#ccc', 1);
  b += `<polyline points="${pts.map(p => px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${C1}" stroke-width="2.5" stroke-linejoin="round"/>`;
  b += t(px(4.0), py(-55) - 5, 'Threshold', { size: 11, c: G }) + t(px(4.0), py(-70) + 14, 'Resting potential', { size: 11, c: G, a: 'start' }) +
    t(px(0.1), py(-25), 'Na⁺ rushes in', { size: 11, c: C2 }) + t(px(0.1), py(-38), '(depolarization)', { size: 11, c: C2 }) +
    t(px(2.4), py(20), 'K⁺ flows out', { size: 11, c: C2 }) + t(px(2.4), py(5), '(repolarization)', { size: 11, c: C2 }) + t(px(2.75), py(-84) + 4, 'Refractory period', { size: 11, c: G });
  b += `<text x="18" y="${py(-25)}" font-size="12" text-anchor="middle" transform="rotate(-90 18 ${py(-25)})">Membrane potential (mV)</text>` + t(px(3), Y0 + 30, 'Time (milliseconds)', { a: 'middle' });
  D['action-potential'] = svg('Graph of an action potential: membrane potential rises past threshold to about plus 40 millivolts, then falls below rest and returns', b); }

// 4. Brain (simplified side view, front at left)
{ const outline = 'M70 175 C55 105 120 45 215 40 C300 35 375 70 390 140 C400 185 375 215 330 220 L120 222 C88 220 74 200 70 175 Z';
  let b = `<defs><clipPath id="br"><path d="${outline}"/></clipPath></defs><g clip-path="url(#br)">` +
    `<rect x="0" y="0" width="440" height="320" fill="#dfe8f3"/>` + // frontal
    `<polygon points="235,0 440,0 440,120 335,125 265,135 255,110" fill="#e8f4ea"/>` + // parietal
    `<polygon points="335,125 440,120 440,320 340,320" fill="#fbeee7"/>` + // occipital
    `<polygon points="120,175 205,150 265,135 335,125 340,320 120,320" fill="#f6f0d8"/>` + // temporal
    `<polygon points="222,40 236,40 270,135 256,138" fill="#c9d6ea"/><polygon points="236,40 250,40 284,132 270,135" fill="#cfe6d3"/>` + // motor / somatosensory strips
    `</g><path d="${outline}" fill="none" stroke="${C1}" stroke-width="2.5"/>` +
    `<path d="M120 175 C160 160 205 150 265 135" fill="none" stroke="${C1}" stroke-width="2"/>` + ln(236, 40, 270, 135, C1, 2) + `<path d="M335 125 C345 105 350 85 350 70" fill="none" stroke="${C1}" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<ellipse cx="320" cy="242" rx="55" ry="26" fill="#efe3f3" stroke="${C1}" stroke-width="2"/>` + `<path d="M255 215 L250 300 L280 300 L285 218 Z" fill="#e6e6e6" stroke="${C1}" stroke-width="2"/>`;
  b += t(140, 115, 'Frontal lobe', { b: 1, a: 'middle' }) + t(310, 95, 'Parietal lobe', { b: 1, a: 'middle' }) + t(370, 175, 'Occipital', { b: 1, a: 'middle' }) + t(370, 189, 'lobe', { b: 1, a: 'middle' }) +
    t(220, 195, 'Temporal lobe', { b: 1, a: 'middle' }) + t(320, 246, 'Cerebellum', { a: 'middle', size: 11 }) + t(240, 296, 'Brainstem', { a: 'end', size: 11 }) +
    t(200, 22, 'Motor cortex', { size: 11, a: 'end', c: C1 }) + ln(203, 18, 232, 48, G, 1) + t(270, 22, 'Somatosensory cortex', { size: 11, c: C1 }) + ln(268, 18, 246, 48, G, 1) +
    t(62, 300, 'Front', { size: 11, c: G }) + arrow(55, 296, 22 + 0, 296);
  D['brain'] = svg('Simplified side view of the brain showing the frontal, parietal, occipital and temporal lobes, motor and somatosensory cortex, cerebellum and brainstem', b); }

// 5. Sleep cycle (hypnogram)
{ const lv = { W: 0, R: 1, N1: 2, N2: 3, N3: 4 }, X0 = 75, px = h => X0 + h * 48, py = l => 45 + l * 52;
  const seq = [['W', .1], ['N1', .1], ['N2', .3], ['N3', .6], ['N2', .2], ['R', .2], ['N2', .3], ['N3', .5], ['N2', .3], ['R', .3], ['N2', .5], ['N3', .2], ['N2', .3], ['R', .5], ['N2', .6], ['R', .6], ['N2', .5], ['R', .7], ['W', .1]];
  let b = '', h = 0, d = '';
  ['Awake', 'REM', 'N1', 'N2', 'N3'].forEach((s, i) => b += t(X0 - 8, py(i) + 4, s, { a: 'end', size: 12, b: s === 'REM' }) + ln(X0, py(i), px(7), py(i), '#eee', 1));
  for (const [s, dur] of seq) { d += (d ? ' L' : 'M') + `${px(h).toFixed(1)} ${py(lv[s])} L${px(h + dur).toFixed(1)} ${py(lv[s])}`; if (s === 'R') b += `<rect x="${px(h).toFixed(1)}" y="${py(1) - 7}" width="${(dur * 48).toFixed(1)}" height="14" fill="${C2}" opacity="0.85"/>`; h += dur; }
  b += `<path d="${d}" fill="none" stroke="${C1}" stroke-width="2"/>` + ln(X0, 270, px(7), 270, '#111', 1.5);
  for (let i = 0; i <= 7; i++) b += t(px(i), 286, i, { a: 'middle', size: 11 });
  b += t(px(3.5), 306, 'Hours of sleep', { a: 'middle' }) + t(px(4.6), 28, 'REM periods (orange) lengthen toward morning', { a: 'middle', size: 11, c: C2 });
  D['sleep-cycle'] = svg('Hypnogram of about seven hours of sleep: early cycles reach deep N3 sleep, later cycles have longer REM periods', b); }

// 6. Eye
{ let b = `<circle cx="250" cy="160" r="110" fill="#f7f9fc" stroke="${C1}" stroke-width="2.5"/>` +
    `<path d="M150 115 C120 130 120 190 150 205" fill="#e8f1fb" stroke="${C1}" stroke-width="2"/>` + // cornea
    ln(160, 110, 160, 138, '#7a5a2e', 6) + ln(160, 182, 160, 210, '#7a5a2e', 6) + // iris
    `<ellipse cx="178" cy="160" rx="14" ry="32" fill="#dfe8f3" stroke="${C1}" stroke-width="2"/>` + // lens
    `<path d="M300 62 A110 110 0 0 1 300 258" fill="none" stroke="${C2}" stroke-width="5"/>` + // retina
    `<path d="M352 170 L420 175 L420 200 L348 190 Z" fill="#e6e6e6" stroke="${C1}" stroke-width="2"/>` + // optic nerve
    `<circle cx="358" cy="160" r="4" fill="${C1}"/>` +
    `<line x1="20" y1="130" x2="150" y2="130" stroke="#c9a400" stroke-width="1.5"/><line x1="20" y1="190" x2="150" y2="190" stroke="#c9a400" stroke-width="1.5"/>` +
    `<line x1="150" y1="130" x2="358" y2="160" stroke="#c9a400" stroke-width="1.5"/><line x1="150" y1="190" x2="358" y2="160" stroke="#c9a400" stroke-width="1.5"/>`;
  b += t(122, 92, 'Cornea', { a: 'middle' }) + ln(122, 96, 135, 122, G, 1) + t(95, 240, 'Iris and pupil', { a: 'middle' }) + ln(110, 230, 158, 200, G, 1) + t(185, 255, 'Lens', { a: 'middle' }) + ln(185, 245, 180, 193, G, 1) +
    t(330, 40, 'Retina (rods and cones)', { a: 'middle', c: C2 }) + t(395, 145, 'Fovea', { a: 'middle' }) + ln(380, 148, 362, 158, G, 1) +
    t(400, 222, 'Optic nerve', { a: 'middle' }) + t(432, 240, 'Blind spot where it exits', { a: 'end', size: 11, c: G }) + t(30, 120, 'Light', { size: 11, c: '#8a7300' });
  D['eye'] = svg('Simplified cross-section of the eye showing cornea, iris and pupil, lens, retina, fovea, optic nerve and blind spot', b); }

// 7. Multi-store memory model
D['memory-model'] = svg('Multi-store model of memory',
  box(70, 110, 110, 54, 'Sensory|memory') + box(220, 110, 120, 54, 'Short-term|(working) memory') + box(370, 110, 110, 54, 'Long-term|memory', '#e8f4ea') +
  t(10, 60, 'Stimuli', { size: 12, c: G }) + arrow(30, 68, 40, 82) +
  arrow(125, 110, 158, 110) + t(141, 74, 'Attention', { a: 'middle', size: 11, c: C2 }) +
  arrow(280, 100, 313, 100) + t(297, 74, 'Encoding', { a: 'middle', size: 11, c: C2 }) +
  arrow(315, 122, 282, 122) + t(297, 156, 'Retrieval', { a: 'middle', size: 11, c: C2 }) +
  `<path d="M200 137 C190 175 250 175 240 137" fill="none" stroke="${C2}" stroke-width="2" marker-end="url(#ah)"/>` + t(220, 190, 'Rehearsal', { a: 'middle', size: 11, c: C2 }) +
  arrow(70, 137, 70, 225) + t(70, 242, 'Unattended', { a: 'middle', size: 11, c: G }) + t(70, 256, 'information lost', { a: 'middle', size: 11, c: G }) +
  arrow(220, 200, 220, 225) + t(220, 242, 'Unrehearsed', { a: 'middle', size: 11, c: G }) + t(220, 256, 'information decays', { a: 'middle', size: 11, c: G }) +
  t(70, 290, 'Under 1 s to a few s', { a: 'middle', size: 11 }) + t(220, 290, 'About 20 to 30 s; ~4-7 items', { a: 'middle', size: 11 }) + t(370, 290, 'Long-lasting; vast capacity', { a: 'middle', size: 11 }));

// Plot helper for line graphs: x in [0,1], y in [0,1] mapped into the plot area
const P = { x0: 65, y0: 265, w: 350, h: 215 }, gx = x => P.x0 + x * P.w, gy = y => P.y0 - y * P.h;
const axes = (xl, yl) => ln(P.x0, P.y0 - P.h - 5, P.x0, P.y0, '#111', 1.5) + ln(P.x0, P.y0, P.x0 + P.w + 5, P.y0, '#111', 1.5) +
  t(P.x0 + P.w / 2, P.y0 + 38, xl, { a: 'middle' }) + `<text x="16" y="${P.y0 - P.h / 2}" font-size="12" text-anchor="middle" transform="rotate(-90 16 ${P.y0 - P.h / 2})">${yl}</text>`;
const poly = (pts, c = C1, dash) => `<polyline points="${pts.map(([x, y]) => gx(x).toFixed(1) + ',' + gy(y).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
const yticks = vals => vals.map(v => t(P.x0 - 6, gy(v / 100) + 4, v, { a: 'end', size: 11 }) + ln(P.x0, gy(v / 100), P.x0 + P.w, gy(v / 100), '#eee', 1)).join('');

// 8. Serial position effect (illustrative)
{ const imm = [80, 66, 55, 46, 40, 37, 35, 34, 35, 37, 42, 52, 65, 78, 88], del = [76, 62, 50, 42, 37, 34, 32, 31, 31, 31, 31, 32, 32, 33, 33];
  const xy = a => a.map((v, i) => [i / 14, v / 100]);
  let b = yticks([0, 25, 50, 75, 100]) + axes('Position of word in the list', 'Percentage recalled');
  [1, 5, 10, 15].forEach(n => b += t(gx((n - 1) / 14), P.y0 + 16, n, { a: 'middle', size: 11 }));
  b += poly(xy(imm)) + poly(xy(del), C2, 1) + t(gx(0.03), gy(0.95), 'Primacy', { size: 12, b: 1 }) + t(gx(0.98), gy(0.97), 'Recency', { size: 12, b: 1, a: 'end' }) +
    t(gx(0.5), gy(0.52), 'Immediate recall', { a: 'middle', size: 11, c: C1 }) + t(gx(0.62), gy(0.22), 'Recall after a delay', { a: 'middle', size: 11, c: C2 });
  D['serial-position'] = svg('Serial position curve: recall is highest for the first and last words; after a delay the recency advantage disappears', b); }

// 9. Forgetting curve (illustrative shape)
{ const days = [0, 0.04, 0.33, 1, 2, 6, 31], ret = [100, 58, 44, 34, 28, 25, 21], X = d => Math.log10(1 + d) / Math.log10(32);
  let b = yticks([0, 25, 50, 75, 100]) + axes('Time since learning (days, compressed scale)', 'Percentage retained');
  [[0, '0'], [1, '1'], [2, '2'], [6, '6'], [31, '31']].forEach(([d, l]) => b += t(gx(X(d)), P.y0 + 16, l, { a: 'middle', size: 11 }));
  b += poly(days.map((d, i) => [X(d), ret[i] / 100])) + poly([[0, 1], [X(1), .8], [X(2), .85], [X(6), .78], [X(31), .7]], C2, 1) +
    t(gx(0.55), gy(0.4), 'Studied once', { size: 11, c: C1 }) + t(gx(0.55), gy(0.86), 'With spaced review', { size: 11, c: C2 }) + t(gx(0.02), gy(0.12), 'Steepest loss in the first day', { size: 11, c: G });
  D['forgetting-curve'] = svg('Forgetting curve: retention falls steeply in the first day and then levels off; spaced review keeps retention higher', b); }

// 10. Normal curve of intelligence scores
{ const X = s => 30 + (s - 43) * 3.33, base = 255, pk = 190, f = s => base - pk * Math.exp(-((s - 100) ** 2) / (2 * 225));
  let d = ''; for (let s = 43; s <= 157; s += 1) d += (d ? ' L' : 'M') + X(s).toFixed(1) + ' ' + f(s).toFixed(1);
  let b = `<path d="${d} L${X(157)} ${base} L${X(43)} ${base} Z" fill="#eef3f9"/><path d="${d}" fill="none" stroke="${C1}" stroke-width="2.5"/>` + ln(X(43), base, X(157), base, '#111', 1.5);
  [55, 70, 85, 100, 115, 130, 145].forEach(s => b += ln(X(s), base, X(s), f(s), G, 1, s !== 100) + t(X(s), base + 16, s, { a: 'middle', size: 11 }));
  [[77.5, '13.5%'], [92.5, '34%'], [107.5, '34%'], [122.5, '13.5%']].forEach(([s, p]) => b += t(X(s), base - 14, p, { a: 'middle', size: 11, b: 1 }));
  b += t(X(62.5), base - 6, '2%', { a: 'middle', size: 10 }) + t(X(137.5), base - 6, '2%', { a: 'middle', size: 10 }) +
    `<path d="M${X(85)} 40 L${X(85)} 34 L${X(115)} 34 L${X(115)} 40" fill="none" stroke="${C2}" stroke-width="1.5"/>` + t(X(100), 28, 'About 68% between 85 and 115', { a: 'middle', size: 11, c: C2 }) +
    t(X(100), base + 36, 'Intelligence test score (mean 100, standard deviation 15)', { a: 'middle' });
  D['normal-curve'] = svg('Normal curve of intelligence scores with mean 100 and standard deviation 15; about 68 percent of scores fall between 85 and 115', b); }

// 11. Piaget's stages
{ const st = [['Sensorimotor', 'Birth to ~2', 'Object|permanence|Stranger|anxiety', '#dfe8f3'], ['Preoperational', '~2 to 7', 'Pretend play|Egocentrism|Lacks|conservation', '#e8f4ea'], ['Concrete operational', '~7 to 11', 'Conservation|Logic about|concrete events', '#f6f0d8'], ['Formal operational', '~12 and up', 'Abstract and|hypothetical|reasoning', '#fbeee7']];
  let b = arrow(20, 290, 425, 290) + t(222, 312, 'Age', { a: 'middle', size: 11, c: G });
  st.forEach(([n, a, k, c], i) => { const x = 20 + i * 102, y = 160 - i * 40;
    b += `<rect x="${x}" y="${y}" width="98" height="${282 - y}" rx="5" fill="${c}" stroke="${C1}" stroke-width="1.5"/>` +
      n.split(' ').map((w, j) => t(x + 49, y + 18 + j * 14, w, { a: 'middle', b: 1, size: 12 })).join('') +
      t(x + 49, y + (n.includes(' ') ? 48 : 34), a, { a: 'middle', size: 11, c: C2 }) +
      k.split('|').map((w, j) => t(x + 49, y + (n.includes(' ') ? 68 : 54) + j * 14, w, { a: 'middle', size: 11 })).join(''); });
  D['piaget'] = svg("Piaget's four stages of cognitive development as rising steps: sensorimotor, preoperational, concrete operational and formal operational", b); }

// 12. Classical conditioning
{ const row = (y, label, l1, l2, r1, r2, fill) => t(10, y - 24, label, { b: 1, size: 12, c: C2 }) + box(120, y, 190, 36, l1 + '|' + l2, fill || '#eef3f9') + arrow(218, y, 262, y) + box(355, y, 160, 36, r1 + '|' + r2, fill || '#eef3f9');
  const b = row(62, 'Before', 'Food (UCS)', 'Tone (NS)', 'Salivation (UCR)', 'No salivation') +
    row(160, 'During', 'Tone (NS) followed', 'by food (UCS)', 'Salivation', '(UCR)') +
    row(258, 'After', 'Tone alone', '(now the CS)', 'Salivation', '(CR)', '#fbeee7');
  D['classical-conditioning'] = svg('Classical conditioning: before, food causes salivation and a tone does not; during, the tone is paired with food; after, the tone alone causes salivation', b); }

// 13. Reinforcement and punishment grid
{ const cell = (x, y, h, l1, l2, ex, c) => `<rect x="${x}" y="${y}" width="160" height="${h}" fill="${c}" stroke="${C1}" stroke-width="1.5"/>` + t(x + 80, y + 30, l1, { a: 'middle', b: 1 }) + t(x + 80, y + 48, l2, { a: 'middle', size: 11 }) + ex.split('|').map((w, i) => t(x + 80, y + 76 + i * 14, w, { a: 'middle', size: 11, c: G })).join('');
  const b = t(195, 30, 'Behavior increases', { a: 'middle', b: 1, c: C2 }) + t(355, 30, 'Behavior decreases', { a: 'middle', b: 1, c: C2 }) +
    `<text x="40" y="104" font-size="12" font-weight="bold" fill="${C2}" text-anchor="middle" transform="rotate(-90 40 104)">Stimulus added</text>` + `<text x="40" y="229" font-size="12" font-weight="bold" fill="${C2}" text-anchor="middle" transform="rotate(-90 40 229)">Stimulus removed</text>` +
    cell(115, 42, 125, 'Positive', 'reinforcement', 'Praise after finishing|homework', '#e8f4ea') + cell(275, 42, 125, 'Positive', 'punishment', 'A scolding|after cursing', '#fbeee7') +
    cell(115, 167, 125, 'Negative', 'reinforcement', 'Buckling up stops|the car\'s beeping', '#e8f4ea') + cell(275, 167, 125, 'Negative', 'punishment', 'Losing phone|after missing curfew', '#fbeee7');
  D['operant-grid'] = svg('Two-by-two grid of reinforcement and punishment: adding or removing a stimulus, and whether behavior increases or decreases', b); }

// 14. Schedules of reinforcement (cumulative records, illustrative)
{ const pts = (f) => { const a = []; for (let i = 0; i <= 100; i++) a.push([i / 100, Math.min(1, f(i / 100))]); return a; };
  const fr = x => { const k = Math.floor(x / 0.09), r = x - k * 0.09; return 0.085 * k + (r < 0.015 ? 0 : (r - 0.015) / 0.075 * 0.085); };
  const fi = x => { const k = Math.floor(x / 0.2), r = (x - k * 0.2) / 0.2; return 0.11 * k + 0.11 * r * r * r; };
  let b = axes('Time', 'Cumulative responses') + poly(pts(x => x * 0.97)) + poly(pts(x => fr(x) * 0.82), '#2a7a3b') + poly(pts(x => x * 0.62), '#7a4ea8') + poly(pts(fi), C2);
  [['Variable-ratio: steepest, steady', C1], ['Fixed-ratio: pause after each reward', '#2a7a3b'], ['Variable-interval: moderate, steady', '#7a4ea8'], ['Fixed-interval: scalloped', C2]].forEach(([l, c], i) => b += ln(gx(0.03), gy(0.97 - i * 0.085), gx(0.09), gy(0.97 - i * 0.085), c, 3) + t(gx(0.11), gy(0.97 - i * 0.085) + 4, l, { size: 11 }));
    t(gx(0.99), gy(0.56), 'Variable-interval', { size: 11, c: '#7a4ea8', a: 'end' }) + t(gx(0.99), gy(0.46), 'Fixed-interval', { size: 11, c: C2, a: 'end' }) + t(gx(0.99), gy(0.40), '(scalloped)', { size: 11, c: C2, a: 'end' });
  D['schedules'] = svg('Cumulative response curves: variable-ratio is steepest and steady, fixed-ratio steep with pauses after rewards, variable-interval moderate and steady, fixed-interval scalloped', b); }

// 15. Yerkes-Dodson law
{ const curve = (mu, sd, h) => { const a = []; for (let i = 0; i <= 60; i++) { const x = i / 60; a.push([x, 0.05 + h * Math.exp(-((x - mu) ** 2) / (2 * sd * sd))]); } return a; };
  let b = axes('Arousal (low to high)', 'Performance') + poly(curve(0.62, 0.2, 0.85)) + poly(curve(0.34, 0.17, 0.7), C2, 1);
  b += ln(gx(0.62), gy(0.9), gx(0.62), P.y0, '#bbb', 1, 1) + ln(gx(0.34), gy(0.75), gx(0.34), P.y0, '#bbb', 1, 1) +
    t(gx(0.8), gy(0.85), 'Easy task', { size: 12, c: C1, b: 1 }) + t(gx(0.06), gy(0.8), 'Difficult task', { size: 12, c: C2, b: 1 }) +
    t(gx(0.34), P.y0 + 16, 'optimum', { a: 'middle', size: 10, c: C2 }) + t(gx(0.62), P.y0 + 16, 'optimum', { a: 'middle', size: 10, c: C1 });
  D['yerkes-dodson'] = svg('Yerkes-Dodson law: performance rises then falls as arousal increases; the difficult-task curve peaks at lower arousal than the easy-task curve', b); }

// 16. Theories of emotion
{ const sb = (x, y, w, s, c) => box(x, y, w, 30, s, c || '#eef3f9');
  const row = (y, name, parts) => t(10, y - 22, name, { b: 1, size: 12, c: C2 }) + parts;
  let b = row(48, 'James-Lange', sb(60, 48, 90, 'Stimulus') + arrow(106, 48, 140, 48) + sb(195, 48, 100, 'Arousal') + arrow(246, 48, 280, 48) + sb(345, 48, 110, 'Emotion', '#fbeee7'));
  b += row(122, 'Cannon-Bard', sb(60, 122, 90, 'Stimulus') + arrow(106, 115, 260, 104) + arrow(106, 129, 260, 140) + sb(320, 104, 110, 'Arousal') + sb(320, 140, 110, 'Emotion', '#fbeee7') + t(185, 126, 'at the same time', { a: 'middle', size: 10, c: G }));
  b += row(206, 'Schachter-Singer', sb(60, 206, 90, 'Stimulus') + arrow(106, 206, 128, 206) + sb(185, 206, 110, 'Arousal +|cognitive label') + arrow(241, 206, 280, 206) + sb(345, 206, 110, 'Emotion', '#fbeee7'));
  b += row(285, 'Lazarus', sb(60, 285, 90, 'Stimulus') + arrow(106, 285, 140, 285) + sb(195, 285, 100, 'Appraisal') + arrow(246, 285, 280, 285) + sb(345, 285, 120, 'Emotion and|arousal', '#fbeee7'));
  D['emotion-theories'] = svg('Four theories of emotion: James-Lange, Cannon-Bard, Schachter-Singer and Lazarus, shown as stimulus-to-emotion sequences', b); }

// 17. General adaptation syndrome
{ let b = axes('Time with a prolonged stressor', "Body's resistance to stress");
  b += ln(gx(0), gy(0.45), gx(1), gy(0.45), G, 1, 1) + t(gx(0.995), gy(0.45) - 5, 'Normal level', { a: 'end', size: 10, c: G });
  b += `<path d="M${gx(0)} ${gy(0.45)} L${gx(0.08)} ${gy(0.45)} C${gx(0.12)} ${gy(0.45)} ${gx(0.13)} ${gy(0.3)} ${gx(0.16)} ${gy(0.32)} C${gx(0.2)} ${gy(0.35)} ${gx(0.24)} ${gy(0.82)} ${gx(0.32)} ${gy(0.84)} L${gx(0.66)} ${gy(0.84)} C${gx(0.76)} ${gy(0.84)} ${gx(0.82)} ${gy(0.35)} ${gx(0.98)} ${gy(0.12)}" fill="none" stroke="${C1}" stroke-width="2.5"/>`;
  [[0.22, 'Alarm'], [0.49, 'Resistance'], [0.83, 'Exhaustion']].forEach(([x, l]) => b += t(gx(x), gy(0.96), l, { a: 'middle', b: 1, c: C2 }));
  b += ln(gx(0.32), gy(1), gx(0.32), P.y0, '#ddd', 1, 1) + ln(gx(0.66), gy(1), gx(0.66), P.y0, '#ddd', 1, 1) +
    t(gx(0.17), gy(0.22), 'Shock, then', { size: 10, a: 'middle', c: G }) + t(gx(0.17), gy(0.15), 'mobilization', { size: 10, a: 'middle', c: G }) + t(gx(0.85), gy(0.06), 'Vulnerable to illness', { size: 10, a: 'middle', c: G });
  D['gas'] = svg("Selye's general adaptation syndrome: resistance briefly dips in the alarm phase, stays high during resistance, then falls below normal during exhaustion", b); }

// 18. Biopsychosocial model
{ const c = (x, y, f) => `<circle cx="${x}" cy="${y}" r="92" fill="${f}" fill-opacity="0.55" stroke="${C1}" stroke-width="2"/>`;
  let b = c(160, 120, '#c9d6ea') + c(280, 120, '#cfe6d3') + c(220, 215, '#f6dccb');
  b += t(125, 80, 'Biological', { a: 'middle', b: 1 }) + ['genes', 'brain structure', 'neurotransmitters'].map((w, i) => t(120, 98 + i * 14, w, { a: 'middle', size: 11 })).join('') +
    t(300, 80, 'Psychological', { a: 'middle', b: 1 }) + ['stress, trauma', 'thoughts, beliefs', 'coping'].map((w, i) => t(320, 98 + i * 14, w, { a: 'middle', size: 11 })).join('') +
    t(220, 262, 'Social-cultural', { a: 'middle', b: 1 }) + ['relationships, culture,', 'poverty, stigma'].map((w, i) => t(220, 278 + i * 14, w, { a: 'middle', size: 11 })).join('') +
    t(220, 152, 'Disorder', { a: 'middle', b: 1, size: 12, c: C2 }) + t(220, 166, 'or health', { a: 'middle', b: 1, size: 12, c: C2 });
  D['biopsychosocial'] = svg('Biopsychosocial model: three overlapping circles for biological, psychological and social-cultural influences, with disorder or health at the center', b); }

for (const [k, s] of Object.entries(D)) fs.writeFileSync(path.join(out, k + '.svg'), s);
console.log(Object.keys(D).length + ' diagrams written to img/ap-psych/');
