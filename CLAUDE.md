# PolyFive: AP/SAT study site (scio.ly-style; storage keys keep the old name "apexly")
Session start: read HANDOFF.md, then ROADMAP.md (Current state, Recommended next steps, active phase only). ROADMAP.md is the single source of truth for the backlog; PROGRESS.md logs completed work and known issues. Current focus: see ROADMAP.md (SAT paused).
- Mark a task [x] only after verifying it (tests, axe, manual check), and note how it was verified.
- Add newly found work as prioritized checkboxes in the right phase; update the Current state summary when it changes.

Design conventions and the course template are in DESIGN.md; follow them for any UI change.
For UI polish or redesign of any screen, use the project skill unslop (`/unslop`, or read `.claude/skills/unslop/SKILL.md` if an agent lacks the Skill tool). Use it on demand only, never for content or logic work; DESIGN.md wins on any conflict.
Priorities (owner, 2026-12-08, latest): AP US History is the primary focus: make it comprehensive enough to be a student's primary prep resource (AP Bio is the minimum bar). Requirements, targets, schemas, sources and file ownership: docs/apush-plan.md (all agents read it); coverage matrix and verified exam format: docs/apush-coverage.md. Accounts are on hold (code kept, off). Maintain AP Biology; no other courses until the owner says so. Early development: build the platform, not a launch.
Owner approval required for: public deployment, real account registration or student data collection, paid services, binding agreements, production databases with personal data, irreversible external actions. Dev uses synthetic accounts only; `js/config.js` keeps `backend: null` in the repo. Never claim legal compliance without verification.

## Owner preferences (PERMANENT; survive sessions, model switches, compaction)
- Address the owner as "stubosaurus" in all conversational replies and reports. Use proper grammar. Be concise and token-efficient; answer first.
- Keep working through the prioritized backlog without stopping after each task or report; ask only for genuine blockers or authorization items (list under Autonomy).
- Do not change targets, priorities or permission boundaries silently; record decisions in PROGRESS.md. Temporary task instructions live in HANDOFF.md, never here.
- Truthfulness: base state claims on files, git and test output; never claim a task, test, sync or source check happened without evidence; mark unverified content (e.g. quotations written from memory) as unverified; correct mistakes directly.

## Session startup (mandatory, lightweight)
1. `git fetch origin; git status -sb; git log --oneline -5`; canonical dev branch: `claude/determined-pascal-32w6xk` (contains all prior branches as of 2026-12-08; `main` is behind and changes only with owner approval).
2. `git for-each-ref --sort=-committerdate refs/remotes/origin --format='%(refname:short) %(committerdate:short)' | head`; for any other `claude/*` branch with unmerged commits (`git log --oneline HEAD..origin/<b>`), merge it (`git merge --no-edit`; never force-push, reset or delete) before new work.
3. Read HANDOFF.md, then ROADMAP.md (state, next steps). 4. Confirm `node tools/check.js` passes and `.claude/settings.json` agent denies exist. 5. Resume the top unfinished task; search the repo before generating content.
MCP/context: connectors (Drive, Docs, artifacts, remote) are user-level; don't load their tools unless the task needs them. Project keeps only agents explorer/project-manager and skills unslop, security-review, verification-loop, strategic-compact.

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

## Operating rules (owner, 2026-12-08; supersede earlier agent/parallel directives; apply to every session)
- Single-agent, sequential. NO parallel or development agents; at most ONE narrowly scoped Haiku `explorer` subagent at a time, only when Grep/Glob/Read are insufficient; no other delegation unless the owner explicitly authorizes it. Never delegate units, banks or large tasks. `.claude/settings.json` denies all agent types except Haiku `explorer` and built-in Explore (max 8 turns, 300-word output); use them only if Grep/Glob/Read would cost more. Recover partial work (git, docs/apush-drafts) before regenerating.
- Models: Sonnet (medium effort) default for everything. Haiku for read-only lookup, formatting, simple checks. Opus only for hard architecture/debugging or critical reviews: recommend, never auto-invoke (owner switches with `/model`). Never enable paid usage credits or paid services.
- Tokens: search before reading; read line ranges; targeted Edit, not rewrites; no re-reading unchanged files or whole textbooks (PDF page = printed + 58, read only needed pages); no verbose progress; screenshots only when informative. Use scripts (tools/*.js) for counts, duplicates, coverage, schema, links, references; never AI for mechanical checks. Reuse verified content across guides, MCQs, FRQs, timelines, flashcards, evidence (js/data/apush/*-evidence.js is the shared knowledge base: research a fact once).
- Cycle: highest-priority unfinished task, minimal context, implement, targeted validation (full suite at milestones), fix, commit and push, next. Mark done only after verification; never fabricate results.
- Context: <50% continue; 50-70% compact at a checkpoint; 70-85% save progress then compact; >85% compact or restart from HANDOFF.md. Compaction is manual (`/compact`): tell the owner when due. Before compacting update HANDOFF.md/PROGRESS.md: progress, unfinished tasks, paths, decisions, targets, verification status, bugs, test results, exact next task. Drop logs, superseded decisions, anything already in the repo.
- Autonomy: technical lead and PM. Decide routine reversible matters without asking; record decisions in PROGRESS.md. Ask only for money, public deployment, credentials or real student data, destructive off-repo actions, legal agreements, or a change of purpose.
- Reports: brief, at milestones (done, test results, blockers, next). Keep CLAUDE.md under 200 lines; detail belongs in docs.

## Doc index (load only when relevant)
- APUSH content/schemas/sources/rules: docs/apush-plan.md; coverage + exam format: docs/apush-coverage.md; quotes awaiting verification: docs/apush-unverified-quotes.md; drafts: docs/apush-drafts/
- UI: DESIGN.md (+ /unslop on demand); AP Bio: docs/ap-bio-coverage.md; launch/legal/accounts: docs/LAUNCH_CHECKLIST.md; backlog: ROADMAP.md; state: HANDOFF.md, PROGRESS.md
