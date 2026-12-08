# PolyFive: AP/SAT study site (scio.ly-style; storage keys keep the old name "apexly")
Session start: read HANDOFF.md, then ROADMAP.md (Current state, Recommended next steps, active phase only). ROADMAP.md is the single source of truth for the backlog; PROGRESS.md logs completed work and known issues. Current focus: see ROADMAP.md (SAT paused).
- Mark a task [x] only after verifying it (tests, axe, manual check), and note how it was verified.
- Add newly found work as prioritized checkboxes in the right phase; update the Current state summary when it changes.

Design conventions and the course template are in DESIGN.md; follow them for any UI change.
For UI polish or redesign of any screen, use the project skill unslop (`/unslop`, or read `.claude/skills/unslop/SKILL.md` if an agent lacks the Skill tool). Use it on demand only, never for content or logic work; DESIGN.md wins on any conflict.
Priorities (owner, 2026-12-08, latest): AP US History is the primary focus: make it comprehensive enough to be a student's primary prep resource (AP Bio is the minimum bar). Requirements, targets, schemas, sources and file ownership: docs/apush-plan.md (all agents read it); coverage matrix and verified exam format: docs/apush-coverage.md. Accounts are on hold (code kept, off). Maintain AP Biology; no other courses until the owner says so. Early development: build the platform, not a launch.
Owner approval required for: public deployment, real account registration or student data collection, paid services, binding agreements, production databases with personal data, irreversible external actions. Dev uses synthetic accounts only; `js/config.js` keeps `backend: null` in the repo. Never claim legal compliance without verification.

## Stack
Static SPA, no build step, no dependencies. Vanilla JS (classic scripts), CSS, hash router, localStorage ('apexly-state-v1'). No AI or API keys anywhere.

## Structure
- index.html: shell; loads brand.js, js/data/*.js (courses, question banks, exams, legal), app.js, pages.js
- js/brand.js: brand name, tagline and logo (colors and fonts: tokens at the top of css/style.css)
- js/pages.js: home, course, legal pages and the storage notice (uses window.APX from app.js)
- css/style.css: themes and components
- js/app.js: state, economy (Sparks), grading, achievements, shop, icons (`ic()`), router, practice, test, unlimited, bookmarks and profile renderers
- js/guides.js: guide markdown renderer (`md`), guide pages, guide search, `loadGuide` (uses window.APX)
- js/progress.js: progress dashboard and test archive; js/game.js: leaderboard, shop, achievements (optional game features). Both use window.APX
- js/data/courses.js: courses and units (unit order = guide `# Unit N —` order); COURSE_META (status, figures: must equal the guide's !fig count, checked by tools/check.js)
- js/data/legal.js: policy pages (LEGAL)
- js/data/questions.js, bank*.js: question banks. Helpers M (MCQ), N (grid-in), F (FRQ with rubric)
- js/data/exams.js: fixed full-length exams (MCQ and FRQ id lists)
- js/data/apush/: APUSH data (core.js helpers; u{N}-evidence/mcq/frq.js), loaded on demand via COURSE_META.files; js/history.js: evidence bank and timelines
- js/account.js: optional accounts (Supabase Auth + PostgREST over fetch, no SDK); off while js/config.js `backend` is null
- supabase/migrations/: schema and RLS; tools/dev-backend/: dev-only Supabase stand-in (see its README)
- tools/: check.js, browser-check.js, account-check.js; .claude/: project agents, skills, commands
- docs/: LAUNCH_CHECKLIST.md, ap-bio-coverage.md, gamification-review.md
- js/guides/<courseId>.js: `GUIDES[id] = String.raw\`...\`` markdown, loaded on demand
- SCIOLY_NOTES.md: feature analysis of scio.ly

## Run / test
- Serve: `python3 -m http.server 8000`, open http://localhost:8000
- Syntax: `node --check js/app.js`
- Repo checks (syntax, bank, exams, guides; runs in CI): `node tools/check.js`
- Account e2e (dev backend running, see tools/dev-backend/README.md): `AXE=<axe path> node tools/account-check.js`
- Browser checks (axe both themes, 390px overflow, malformed import): `AXE=<path to axe.min.js> node tools/browser-check.js` (needs Playwright; `npm i axe-core` in a scratch dir, never in the repo)

## Coding rules
- Guides: no backticks or `${` inside guide text. Headings: `# Unit N — Title`, `##` topics.
  Callouts `> [!key|example|warn|tip|note] Title`; self-tests `??? Q` then `: A`; tables `|`.
- New questions go in a new or existing bank*.js with a unique id prefix; never renumber existing ids.
- Content must be accurate and aligned to the College Board CED.
- Keep edits minimal; don't touch unrelated code.
- After each task: commit, then `git push -u origin <branch>`. If the push gets a 403, GitHub access was lost: reconnect at claude.ai/connect-github.

## Autonomous operation (standing directive from the owner; applies to every session and every delegated agent)
You are technical lead and project manager. Work without asking on routine, reversible decisions: edit, refactor, test, fix bugs, make design/UX/architecture calls, delegate to agents (.claude/agents), add free reputable dev-only tools (never runtime dependencies), research docs and standards.
- Loop: assess → pick the highest-impact item (impact, urgency, cost) → implement → test (function, accuracy, responsiveness, axe, visuals) → fix → update ROADMAP.md and PROGRESS.md → next. Don't stop when one task ends; keep working the backlog while limits allow.
- Delegation: give agents a narrow task, the files they may touch and the context they need. Never let two agents edit the same file; content reviewers report findings, the lead applies edits. Review agent output before marking anything done. Agents must follow this file.
- Priorities: AP Biology as an accurate, comprehensive flagship; a distinctive, polished design (scio.ly for usability and information architecture only, never its branding or content); reusable course infrastructure; real learning value over features; accessibility, student privacy, age-appropriate design.
- Quality: mark done only after testing; never fabricate test results, citations or content checks. Keep the prototype working; commit before risky changes.
- Ask the owner only for: spending money or paid services, public publishing or deployment, credentials or personal/student data, destructive changes outside the repo, legal agreements, or a change of the project's purpose. Otherwise pick a sensible default, record it in PROGRESS.md (Decisions), and continue; if blocked, switch tasks.
- Memory: before stopping or at milestones, update PROGRESS.md (done, in progress, known issues, decisions) and HANDOFF.md (what the next session needs). Keep both short.
- Reports to the owner: brief, at milestones: done, test results, blockers, next.
