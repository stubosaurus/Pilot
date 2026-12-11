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
- Motion: see the Motion section below.
- One level of containers. Never put a card inside a card. Lists use plain rows with a single hairline between them.
- Gradients only as a small tone shift inside one hue (the primary button's top highlight, the home motif's soft accent glow). No hue-to-hue gradients, glows or color blobs. Avoid decorative backgrounds, eyebrow labels, section numbering, emoji in headings or titles, and badge clutter. Show status as plain muted text, for example "(draft)".
- Headings never end with a period. Keep interface text short and specific, and say each thing once.
- Home is the start page (owner request 2026-12-11): pick up where you left off (continue link, suggested next step, today's numbers), every maintained course's guide with its units as direct links (current course expanded), early drafts as links, then practice and review tools. The hero is one headline, one lead, "Explore courses" plus labeled section links, and the study-loop pentagon motif (hidden under 900px). No marketing claims.
- Spacing: 4px grid via `--s1` to `--s9`. Page padding 56px 40px (main max 1280px), 56px between home sections, 24px grid gaps, 28px card padding (22px under 640px). Guide prose max 44rem.
- Borders: cards use `--card-line` (a quiet hairline); prefer space and surface steps over borders. Active nav and toggle states are tonal (`--acc-soft` fill, accent text), not solid.
- Breakpoints: 900px (one column; the guide sidebar is replaced by a unit select) and 640px (the header wraps).

## Motion (owner, 2026-12-11)
The restrained style is the foundation, not a ban: motion confirms an action, shows a change or marks an achievement. Home and completion moments may be more expressive; reading, writing, quizzes and exams stay stable.
- Tokens (`css/style.css`): `--ease-std` cubic-bezier(.2,0,0,1), `--ease-exit` cubic-bezier(.4,0,1,1), `--ease-out` for number and bar tweens, `--ease-spring` (a damped `linear()` spring, one small overshoot). Durations: press 90ms, hover 120–180ms, menus, dialogs and disclosures 180–250ms (exits faster), page change 170ms, home entrances 300–450ms with a 50–70ms stagger, numbers 180–800ms.
- Name transitioned properties; never `transition: all`. Animate transform and opacity; the only size animation is the native disclosure height (`::details-content`).
- Controls: primary buttons lift 1px on hover and press to 0.97 with a spring back; secondary buttons only press; arrow icons shift 3px. Hover effects only under `@media (hover:hover)`; focus rings appear at once; disabled controls do not move. Segmented controls and the main nav use a sliding tonal indicator.
- Numbers (`js/motion.js`, `data-num`): the state updates at once; the display tweens from the last shown value (count-up from 0 only with `data-from`), duration 180 + 110 x log10(1 + change) ms, capped at 800ms, always ending on the exact formatted text. Interruptions continue from the displayed value. Bars and rings (`data-bar`, `data-ring`) share the number's duration (`data-sync`). Screen readers get only the final value. Never animate dates, ids, timers or inputs.
- Celebrations play once per result (`data-celebrate`): a checkmark or ring pulse, plus a small 10-piece burst at 80% or better. Never replayed on re-render; no shaking on wrong answers.
- Loading states only for real waits: course data, guide and flashcard files, practice-start buttons and images. Indicators appear after 150ms; failures say what failed and offer Try again.
- Reduced motion (OS setting or Appearance > Motion) removes travel, scaling, tweening, smooth scrolling and shimmer; colors still change and statuses stay visible. No scroll hijacking; content is visible if scripts fail.

## Course template (AP Biology is the reference)
- Course page: unit rows (title links to the guide unit; exam weight, accuracy and mastery; Read and Quiz buttons) and a sidebar with progress, practice and guide.
- Guide: one page per unit (`#/guides/<id>?u=N`), an overview page (`#/guides/<id>`) and an exam review page (`?x=1`). Searching the whole guide deep-links to sections (`&s=<heading id>`). Each unit page has previous and next links.
- Content markdown: `# Unit N — Title`, `##` topics and `###` subheads. Top-level `#` headings after the last unit form the exam review page.
- Questions: lettered choices A to D. Explanations say why the answer is right and why tempting choices are wrong. The review screen labels "Your answer" and "Correct answer" in text, not by color alone.

## Accessibility (WCAG 2.2 AA)
- axe must report 0 violations on every route in both themes.
- Keep visible focus outlines, labels on every input, and `aria-pressed` on toggles. Respect reduced motion.
