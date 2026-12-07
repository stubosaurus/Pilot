# Apexly: AP/SAT study site (scio.ly-style)
ROADMAP.md is the single source of truth for progress. At session start, read its Current state, Recommended next steps and the active phase (not the whole file). Current focus: see ROADMAP.md (SAT paused).
- Mark a task [x] only after verifying it (tests, axe, manual check), and note how it was verified.
- Add newly found work as prioritized checkboxes in the right phase; update the Current state summary when it changes.

Design conventions and the course template are in DESIGN.md; follow them for any UI change.
For UI polish or redesign of any screen, use the project skill unslop (`/unslop`, or read `.claude/skills/unslop/SKILL.md` if an agent lacks the Skill tool). Use it on demand only, never for content or logic work; DESIGN.md wins on any conflict.
Focus: website prototype and AP Biology only. Do not develop other courses until the user says so (order is in ROADMAP.md).

## Stack
Static SPA, no build step, no dependencies. Vanilla JS (classic scripts), CSS, hash router, localStorage ('apexly-state-v1'). No AI or API keys anywhere.

## Structure
- index.html: shell; loads brand.js, data files, legal.js, app.js, pages.js
- js/brand.js: brand name, tagline and logo (colors and fonts: tokens at the top of css/style.css)
- js/pages.js: home, course, legal pages and the storage notice (uses window.APX from app.js)
- css/style.css: themes and components
- js/app.js: state, economy (Sparks), grading, achievements, shop, all page renderers
- js/data/courses.js: courses and units (unit order = guide `# Unit N —` order)
- js/data/questions.js, bank*.js: question banks. Helpers M (MCQ), N (grid-in), F (FRQ with rubric)
- js/guides/<courseId>.js: `GUIDES[id] = String.raw\`...\`` markdown, loaded on demand
- SCIOLY_NOTES.md: feature analysis of scio.ly

## Run / test
- Serve: `python3 -m http.server 8000`, open http://localhost:8000
- Syntax: `node --check js/app.js`
- Bank check: load the data files in node with `global.window={}`; ids must be unique, and unit indices must be in range

## Coding rules
- Guides: no backticks or `${` inside guide text. Headings: `# Unit N — Title`, `##` topics.
  Callouts `> [!key|example|warn|tip|note] Title`; self-tests `??? Q` then `: A`; tables `|`.
- New questions go in a new or existing bank*.js with a unique id prefix; never renumber existing ids.
- Content must be accurate and aligned to the College Board CED.
- Keep edits minimal; don't touch unrelated code.
- After each task: commit, then `git push -u origin <branch>`. If the push gets a 403, GitHub access was lost: reconnect at claude.ai/connect-github.
