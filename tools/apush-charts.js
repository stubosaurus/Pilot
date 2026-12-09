// Original APUSH data charts (SVG, no dependencies): node tools/apush-charts.js
// Writes img/apush/chart-*.svg and img/apush/charts.json (metadata merged by tools/apush-images.py).
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'img', 'apush');
const C = [
  { id: 'chart-enslaved-pop', ev: 'ev-domestic-slave-trade', stim: 'ush4-stimg12', unit: 4, topic: '4.13', title: 'Enslaved population of the United States, 1790-1860', unitLabel: 'millions', scale: 1e6,
    data: [[1790, 697681], [1800, 893602], [1810, 1191362], [1820, 1538022], [1830, 2009043], [1840, 2487355], [1850, 3204313], [1860, 3953760]],
    source: 'U.S. Census Bureau, decennial censuses 1790-1860',
    caption: 'The enslaved population grew from about 700,000 in 1790 to nearly 4 million in 1860, mostly through natural increase after Congress banned the Atlantic slave trade in 1808. Exam use: growth tied to the spread of cotton and the domestic slave trade, and a reason the South defended slavery\'s expansion.' },
  { id: 'chart-immigration', ev: 'ev-new-immigration', stim: 'ush6-stimg5', unit: 6, topic: '6.8', title: 'Immigrants admitted to the United States by decade, 1871-1920', unitLabel: 'millions', scale: 1e6,
    data: [['1871-80', 2812191], ['1881-90', 5246613], ['1891-1900', 3687564], ['1901-10', 8795386], ['1911-20', 5735811]],
    source: 'U.S. Immigration and Naturalization Service, Statistical Yearbook (historical table of immigrants admitted by decade)',
    caption: 'Immigration peaked in 1901-1910, when nearly 8.8 million people arrived, most from Southern and Eastern Europe. The dip in the 1890s reflects the depression of 1893; the drop after 1914 reflects World War I. Exam use: context for nativism, the literacy test (1917) and the quota laws of the 1920s.' },
  { id: 'chart-unemployment', stim: 'ush7-stimg2', unit: 7, topic: '7.9', title: 'U.S. unemployment rate, 1929-1941', unitLabel: 'percent of labor force', scale: 1, pct: true,
    data: [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7], [1935, 20.1], [1936, 16.9], [1937, 14.3], [1938, 19.0], [1939, 17.2], [1940, 14.6], [1941, 9.9]],
    source: 'U.S. Census Bureau, Historical Statistics of the United States (series D 86, Lebergott estimates)',
    caption: 'Unemployment rose from about 3 percent in 1929 to about 25 percent in 1933, fell during the New Deal, jumped again in the 1937-1938 recession after spending cuts, and fell sharply only as war production grew. Exam use: evaluating the New Deal\'s effectiveness; historians disagree about how much it caused the recovery.' },
  { id: 'chart-vietnam-troops', ev: 'ev-vietnamization', stim: 'ush8-stimg2', unit: 8, topic: '8.8', title: 'U.S. military personnel in South Vietnam, end of each year, 1964-1972', unitLabel: 'thousands', scale: 1e3,
    data: [[1964, 23300], [1965, 184300], [1966, 385300], [1967, 485600], [1968, 536100], [1969, 475200], [1970, 334600], [1971, 156800], [1972, 24200]],
    source: 'U.S. Department of Defense, year-end troop strength in South Vietnam',
    caption: 'U.S. forces grew from about 23,000 advisers in 1964 to more than 536,000 troops in 1968 after the Gulf of Tonkin Resolution, then fell under Nixon\'s policy of Vietnamization. Exam use: escalation under Johnson and withdrawal under Nixon; connect the 1968 peak to the Tet Offensive and rising antiwar protest.' },
  { id: 'chart-foreign-born', ev: 'ev-immigration-since-1965', stim: 'ush9-stimg1', unit: 9, topic: '9.5', title: 'Foreign-born share of the U.S. population, 1960-2019', unitLabel: 'percent of total population', scale: 1, pct: true,
    data: [[1960, 5.4], [1970, 4.7], [1980, 6.2], [1990, 7.9], [2000, 11.1], [2010, 12.9], [2019, 13.7]],
    source: 'U.S. Census Bureau, decennial censuses 1960-2000 and American Community Survey 2010 and 2019',
    caption: 'The foreign-born share of the population fell to a low of 4.7 percent in 1970, then rose to 13.7 percent by 2019, close to its peak of about 15 percent around 1890-1910. Exam use: effects of the Immigration and Nationality Act of 1965, which ended national-origin quotas, and context for the immigration debates of the 1990s and 2000s (IRCA, Proposition 187, DACA).' },
];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const meta = {};
for (const c of C) {
  const W = 800, H = 420, L = 70, R = 20, T = 56, B = 60, n = c.data.length, vals = c.data.map(d => d[1] / c.scale);
  const max = Math.max(...vals), step = [0.5, 1, 2, 5, 10, 20, 50, 100, 200].find(s => max / s <= 6) || 100, top = Math.ceil(max / step) * step;
  const y = v => T + (H - T - B) * (1 - v / top), bw = (W - L - R) / n;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Atkinson Hyperlegible, Arial, sans-serif" role="img"><title>${esc(c.title)}</title><rect width="${W}" height="${H}" fill="#fff"/>`;
  s += `<text x="${L}" y="28" font-size="18" font-weight="700" fill="#1a1a1a">${esc(c.title)}</text><text x="${L}" y="47" font-size="13" fill="#555">${esc(c.unitLabel)}</text>`;
  for (let v = 0; v <= top + 1e-9; v += step) s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#ddd"/><text x="${L - 8}" y="${y(v) + 4}" font-size="12" text-anchor="end" fill="#555">${+v.toFixed(1)}${c.pct ? '%' : ''}</text>`;
  c.data.forEach((d, i) => {
    const v = vals[i], x = L + i * bw + bw * 0.15, w = bw * 0.7;
    s += `<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${w.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" fill="#2f5d8a"/>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y(v) - 5).toFixed(1)}" font-size="11" text-anchor="middle" fill="#1a1a1a">${c.pct ? v.toFixed(1) + '%' : +v.toFixed(v < 10 ? 1 : 0)}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - B + 18}" font-size="12" text-anchor="middle" fill="#333">${esc(d[0])}</text>`;
  });
  s += `<text x="${L}" y="${H - 12}" font-size="11" fill="#555">Source: ${esc(c.source)}. Chart: PolyFive (original).</text></svg>\n`;
  fs.writeFileSync(path.join(out, c.id + '.svg'), s);
  meta[c.id] = { file: `apush/${c.id}.svg`, w: W, h: H, unit: c.unit, topic: c.topic, caption: c.caption,
    alt: `Bar chart: ${c.title}. ` + c.data.map((d, i) => `${d[0]}: ${+vals[i].toFixed(1)}${c.pct ? '%' : ' ' + c.unitLabel}`).join('; ') + '.',
    commons: '', url: '', author: 'PolyFive (original chart)', date: '2026', source: c.source, license: 'Original chart; data from U.S. government sources', loc: '', nara: '' };
  meta[c.id].ev = c.ev || '';
  if (c.stim) Object.assign(meta[c.id], { stim: c.stim, stitle: c.title });
}
// Original diagrams (no data)
{
  const W = 820, H = 540, box = (x, y, t, s) => `<rect x="${x}" y="${y}" width="230" height="74" rx="8" fill="#2f5d8a"/><text x="${x + 115}" y="${y + 32}" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">${t}</text><text x="${x + 115}" y="${y + 56}" font-size="14" fill="#fff" text-anchor="middle">${s}</text>`;
  const list = (x, y, head, items, anchor) => `<text x="${x}" y="${y}" font-size="13" font-weight="700" fill="#1a1a1a" text-anchor="${anchor}">${head}</text>` + items.map((t, i) => `<text x="${x}" y="${y + 18 * (i + 1)}" font-size="13" fill="#333" text-anchor="${anchor}">${t}</text>`).join('');
  const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#888" stroke-width="2" marker-end="url(#a)"/>`;
  const title = 'Checks and balances in the U.S. Constitution';
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Atkinson Hyperlegible, Arial, sans-serif" role="img"><title>${title}</title><defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#888"/></marker></defs><rect width="${W}" height="${H}" fill="#fff"/>`;
  s += `<text x="20" y="30" font-size="18" font-weight="700" fill="#1a1a1a">${title}</text>`;
  s += box(295, 50, 'Legislative', 'Congress makes laws') + box(30, 400, 'Executive', 'President enforces laws') + box(560, 400, 'Judicial', 'Courts interpret laws');
  s += arrow(330, 128, 160, 395) + arrow(190, 395, 360, 128) + arrow(490, 128, 660, 395) + arrow(630, 395, 460, 128) + arrow(265, 437, 555, 437) + arrow(555, 452, 265, 452);
  s += list(20, 150, 'Congress checks the President:', ['override a veto (two-thirds vote)', 'impeach and remove', 'Senate approves treaties', 'and appointments', 'controls spending'], 'start');
  s += list(185, 320, 'President checks', ['Congress: veto bills'], 'end');
  s += list(800, 150, 'Congress checks the courts:', ['Senate confirms judges', 'impeach and remove judges', 'creates lower courts'], 'end');
  s += list(648, 312, 'Courts check Congress:', ['judicial review', '(Marbury v.', 'Madison, 1803)'], 'start');
  s += list(410, 425, 'President: nominates judges, grants pardons', [], 'middle') + list(410, 475, 'Courts: rule executive actions unconstitutional', [], 'middle');
  s += `<text x="20" y="${H - 6}" font-size="11" fill="#555">Diagram: PolyFive (original), based on Articles I-III of the Constitution. Judicial review was established by court decision, not stated in the text.</text></svg>\n`;
  fs.writeFileSync(path.join(out, 'diagram-checks-balances.svg'), s);
  meta['diagram-checks-balances'] = { file: 'apush/diagram-checks-balances.svg', w: W, h: H, unit: 3, topic: '3.9', ev: '', stim: 'ush3-stimg12', stitle: 'Checks and balances under the U.S. Constitution',
    caption: 'How the Constitution divides power among three branches, each able to check the others. The framers, influenced by Montesquieu and wary of both a king and an all-powerful legislature, designed these checks to prevent tyranny. Exam use: compare with the Articles of Confederation, which had no separate executive or national courts, and connect to the Federalist Papers\' defense of the system (Federalist No. 51).',
    alt: 'Diagram of three boxes, Legislative, Executive and Judicial, connected by arrows. Congress checks the President by overriding vetoes, impeachment, approving treaties and appointments, and controlling spending; the President checks Congress with the veto; Congress checks the courts by confirming and impeaching judges and creating lower courts; the courts check Congress through judicial review; the President nominates judges and grants pardons; the courts can rule executive actions unconstitutional.',
    commons: '', url: '', author: 'PolyFive (original diagram)', date: '2026', source: 'U.S. Constitution, Articles I-III', license: 'Original diagram', loc: '', nara: '' };
}
fs.writeFileSync(path.join(out, 'charts.json'), JSON.stringify(meta, null, 1));
console.log(Object.keys(meta).length, 'charts');
