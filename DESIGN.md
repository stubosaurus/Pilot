# PolyFive design conventions

PolyFive is a temporary name. Change the name, tagline and logo in `js/brand.js`. Change colors and fonts in the token block at the top of `css/style.css`. Storage keys stay `apexly-*` so saved progress survives renames.

## Identity
- Mark: a solid pentagon with a pentagon cut-out, in the accent color. The wordmark is the brand name in bold. Do not add other logos.
- Icons: only the line icons in `ICONS` (js/app.js, `ic(name)`): 24px grid, 1.75 stroke, `currentColor`, always `aria-hidden` beside visible text. Use them sparingly: card headings, primary buttons, callouts.
- Color: one OKLCH ramp per theme. `:root` (light) and `[data-theme=dark]` derive every token (bg, surface 1 to 3, lines, text, muted, accent, acc-soft, acc-line) from two variables: `--h` (hue) and `--c` (chroma). A palette (`[data-palette=teal|blue|indigo|violet|plum|rose|coral|amber|olive|green|slate|graphite]`) sets only those two. Surfaces carry a faint tint (chroma x 0.015 to 0.2); the accent carries full chroma. Never hard-code a color in a component; add a token. Use green, red and amber only for correct, incorrect and caution states, always with a text label as well.
- Themes: free, chosen in the Appearance dialog (header Theme button, `A.look()`): Light/Dark mode plus 12 swatches, applied instantly and saved in `S.palette` and `S.light`. New palettes must pass the contrast sweep in `tools/browser-check.js`. The shop sells titles only.
- Type: Atkinson Hyperlegible Next (`--font`, self-hosted woff2 in `fonts/`, OFL) for everything; Atkinson Hyperlegible Mono (`--mono`) only for code, keys and figures. Weights 400, 500 and 600 only; hierarchy from size and color. Scale: h1 2.5rem, h2 1.5rem, h3 1.125rem, body 1rem, guide prose 1.0938rem, meta 0.875rem. Normal letter spacing, no italic display type, sentence case everywhere. Never use ALL CAPS, including in SVG labels.
- Radius: `--r-sm` 6px for small controls, `--r` 10px for controls, `--r-lg` 16px for cards and dialogs. No pills except the swatch dots.

## Layout
- Components: KPI strip (`.kpis`, one bordered row of numbers), unit marker (`.mk`, numbered square; filled when the unit is strong or visited), progress ring (`.ring`, `--p` percent) and meters. Cards may lift 2px on hover only when the whole card is a link.
- Only the site header (`body>header`) is sticky, plus the test progress bar (`.tbar`) below it. Page-level `<header>` elements are never sticky.
- Motion: route changes fade in (about 280ms); hovers and toggles use 120–200ms transitions. Everything is disabled under `prefers-reduced-motion`.
- One level of containers. Never put a card inside a card. Lists use plain rows with a single hairline between them.
- Avoid gradients, decorative backgrounds, eyebrow labels, section numbering, emoji in headings or titles, and badge clutter. Show status as plain muted text, for example "(draft)".
- Headings never end with a period. Keep interface text short and specific, and say each thing once.
- Home is the start page (owner request 2026-12-11): pick up where you left off (continue link, suggested next step, today's numbers), every maintained course's guide with its units as direct links (current course expanded), early drafts as links, then practice and review tools. No marketing hero.
- Spacing: 4px grid via `--s1` to `--s9`. Page padding 56px 40px (main max 1280px), 56px between home sections, 24px grid gaps, 28px card padding (22px under 640px). Guide prose max 44rem.
- Borders: cards use `--card-line` (a quiet hairline); prefer space and surface steps over borders. Active nav and toggle states are tonal (`--acc-soft` fill, accent text), not solid.
- Breakpoints: 900px (one column; the guide sidebar is replaced by a unit select) and 640px (the header wraps).

## Course template (AP Biology is the reference)
- Course page: unit rows (title links to the guide unit; exam weight, accuracy and mastery; Read and Quiz buttons) and a sidebar with progress, practice and guide.
- Guide: one page per unit (`#/guides/<id>?u=N`), an overview page (`#/guides/<id>`) and an exam review page (`?x=1`). Searching the whole guide deep-links to sections (`&s=<heading id>`). Each unit page has previous and next links.
- Content markdown: `# Unit N — Title`, `##` topics and `###` subheads. Top-level `#` headings after the last unit form the exam review page.
- Questions: lettered choices A to D. Explanations say why the answer is right and why tempting choices are wrong. The review screen labels "Your answer" and "Correct answer" in text, not by color alone.

## Accessibility (WCAG 2.2 AA)
- axe must report 0 violations on every route in both themes.
- Keep visible focus outlines, labels on every input, and `aria-pressed` on toggles. Respect reduced motion.
