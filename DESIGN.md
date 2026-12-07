# PolyFive design conventions

PolyFive is a temporary name. Change the name, tagline and logo in `js/brand.js`. Change colors and fonts in the "Brand tokens" block at the top of `css/style.css`. Storage keys stay `apexly-*` so saved progress survives renames.

## Identity
- Mark: a solid pentagon with a pentagon cut-out, in the accent color. The wordmark is the brand name in bold. Do not add other logos.
- Icons: only the line icons in `ICONS` (js/app.js, `ic(name)`): 24px grid, 1.75 stroke, `currentColor`, always `aria-hidden` beside visible text. Use them sparingly: card headings, primary buttons, callouts.
- Color: warm off-white paper (`--bg`), white surfaces, near-black ink, and one accent (deep teal `#0d6b5e`; `#5cc4b0` in dark mode). Use green, red and amber only for correct, incorrect and caution states, always with a text label as well.
- Type: one system sans-serif stack (`--font`). Use monospace (`--mono`) only for code and keys. Use normal letter spacing, no italic display type, and sentence case everywhere. Never use ALL CAPS, including in SVG labels.
- Radius: 6px for controls and 8px for cards. No pills or squircles.

## Layout
- Components: KPI strip (`.kpis`, one bordered row of numbers), unit marker (`.mk`, numbered square; filled when the unit is strong or visited), progress ring (`.ring`, `--p` percent) and meters. Cards may lift 2px on hover only when the whole card is a link.
- Only the site header (`body>header`) is sticky, plus the test progress bar (`.tbar`) below it. Page-level `<header>` elements are never sticky.
- Motion: route changes fade in (about 280ms); hovers and toggles use 120–200ms transitions. Everything is disabled under `prefers-reduced-motion`.
- One level of containers. Never put a card inside a card. Lists use plain rows with a single hairline between them.
- Avoid gradients, decorative backgrounds, eyebrow labels, section numbering, emoji in headings or titles, and badge clutter. Show status as plain muted text, for example "(draft)".
- Headings never end with a period. Keep interface text short and specific, and say each thing once.
- Spacing: about 56px between home sections, 20px grid gaps and 20px card padding.
- Breakpoints: 900px (one column; the guide sidebar is replaced by a unit select) and 640px (the header wraps).

## Course template (AP Biology is the reference)
- Course page: unit rows (title links to the guide unit; exam weight, accuracy and mastery; Read and Quiz buttons) and a sidebar with progress, practice and guide.
- Guide: one page per unit (`#/guides/<id>?u=N`), an overview page (`#/guides/<id>`) and an exam review page (`?x=1`). Searching the whole guide deep-links to sections (`&s=<heading id>`). Each unit page has previous and next links.
- Content markdown: `# Unit N — Title`, `##` topics and `###` subheads. Top-level `#` headings after the last unit form the exam review page.
- Questions: lettered choices A to D. Explanations say why the answer is right and why tempting choices are wrong. The review screen labels "Your answer" and "Correct answer" in text, not by color alone.

## Accessibility (WCAG 2.2 AA)
- axe must report 0 violations on every route in both themes.
- Keep visible focus outlines, labels on every input, and `aria-pressed` on toggles. Respect reduced motion.
