# PolyFive: AP/SAT study site (scio.ly-style; storage keys keep the old name "apexly")

## Owner and priorities (permanent)
- Address the owner as "stubosaurus" in every reply and report; proper grammar; concise, answer first. This survives sessions, model switches and compaction.
- Focus (owner, 2026-12-08, latest): AP US History is primary: comprehensive enough to be a student's main prep resource (AP Bio is the minimum bar). Targets, schemas, sources: docs/apush-plan.md (binding; per-unit targets included). Maintain AP Biology. Accounts on hold (code kept, `js/config.js` backend null). Owner 2026-12-09: APUSH judged content-complete, so AP Macroeconomics is now active (docs/macro-plan.md); APUSH and AP Bio are maintained. No other courses until the owner says so. Early development: platform, not launch.
- Never change targets, priorities or permission boundaries silently; record decisions in PROGRESS.md (Decisions).
- Owner approval required for: public deployment, real accounts or student data, paid services or usage credits, credentials, binding/legal agreements, production databases with personal data, destructive or irreversible actions outside the repo, a change of purpose. Dev uses synthetic accounts only. Never claim legal compliance without verification.

## Session startup (every session, before new work)
1. `git fetch origin; git status -sb; git log --oneline -5`. Canonical branch: `claude/determined-pascal-32w6xk` (contains every earlier branch as of 2026-12-08; `main` is behind and changes only with owner approval). If the harness assigns another branch, merge the canonical branch into it first.
2. For each remote branch, `git log --oneline HEAD..origin/<b>`; merge any with unmerged work (`git merge --no-edit`). Never force-push, reset, rebase shared history or delete branches. Inspect untracked files before touching them.
3. Read HANDOFF.md (temporary state, next task), then ROADMAP.md (Current state, Recommended next steps). 4. Run `node tools/check.js`. 5. Resume the top unfinished task; search the repo and git history before generating anything.

## Working rules (permanent)
- Autonomy: act as tech lead and PM. Loop: pick highest-priority task, implement, validate, fix, commit and push, update docs, next. Do not stop after a task or a report; stop only for an approval item above or a genuine blocker (then switch tasks and log it).
- Truthfulness: state only what files, git and test output show; label assumptions, estimates and unverified content. Never fabricate citations, quotations, history or test results. Quotations must be exact from a checked source or labeled "paraphrased"; unchecked ones go in docs/apush-unverified-quotes.md. Correct discovered mistakes directly and say so.
- Done means verified: mark [x] only with the verification noted (check.js, browser-check.js, manual check).
- Agents: single agent, sequential. At most ONE narrowly scoped Haiku `explorer` subagent at a time, only when Grep/Glob/Read are insufficient. No parallel, background or development agents unless the owner authorizes them (`.claude/settings.json` denies the rest).
- Models: Sonnet medium by default; the owner switches models with `/model`. Never enable paid usage.
- Tokens: targeted search and line-range reads; incremental Edits; scripts (tools/*.js) for counts, coverage, duplicates and schema checks; reuse js/data/apush/*-evidence.js facts. Load docs and skills only when relevant (unslop only for UI polish; DESIGN.md wins).
- Context: compact (`/compact`, manual) at about 60%; first update HANDOFF.md and PROGRESS.md with progress, open tasks, verification status and the exact next task.
- Reports: brief, at milestones: done, test results, blockers, next.
- Docs: HANDOFF.md = temporary state and next task (short); ROADMAP.md = backlog (single source of truth); PROGRESS.md = done log, known issues, decisions. Add newly found work to ROADMAP.md as prioritized checkboxes. Keep this file under 80 lines; detail goes in docs.

## Stack
Static SPA, no build step, no runtime dependencies. Vanilla JS (classic scripts), CSS, hash router, localStorage ('apexly-state-v1'). No AI or API keys anywhere.

## Structure
- index.html: shell; loads brand.js, js/data/*.js, app.js, guides.js, pages.js, progress.js, game.js
- js/app.js: state, economy, grading, router, practice/test renderers; window.APX API. js/pages.js: home, course, legal, exams. js/guides.js: guide renderer, search, `loadGuide`. js/progress.js, js/game.js: dashboard, archive, optional game features. js/history.js: APUSH evidence bank and timelines.
- js/data/courses.js: courses, units, COURSE_META (status, figures = guide !fig count, `files` loaded on demand). js/data/exams.js: full exams (APUSH entries from tools/build-apush-exams.js). js/data/bank*.js, questions.js: non-APUSH banks (helpers M, N, F; unique id prefix, never renumber).
- js/data/apush/: core.js (helpers, CED topics), u{N}-evidence/mcq/frq.js, u{4,7,8}-dbq.js, leq-a..d.js. Ids `ush{N}-m###/s##/d##/l##`, never renumber.
- js/guides/<courseId>.js: `GUIDES[id] = String.raw` markdown (APUSH built from docs/apush-drafts by tools/build-guide.js).
- js/account.js, supabase/, tools/dev-backend/: accounts (on hold). css/style.css: themes. js/brand.js: brand.
- tools/: check.js (CI), browser-check.js, account-check.js, apush-status.js, apush-quality.js, build-apush-exams.js, build-guide.js.

## Run / test
- Serve: `python3 -m http.server 8000`. Repo checks: `node tools/check.js`. APUSH: `node tools/apush-status.js`, `node tools/apush-quality.js`.
- Browser: `AXE=<axe.min.js> node tools/browser-check.js` (Playwright preinstalled; `npm i axe-core` in the scratchpad, never in the repo).

## Content rules
- Guides: no backticks or `${` in guide text. `# Unit N — Title`, `##` topics; callouts `> [!key|example|warn|tip|note] Title`; self-tests `??? Q` / `: A`; tables `|`.
- Accurate and aligned to the College Board CED; sources per docs/apush-plan.md (OpenStax CC BY, public-domain primary sources; never copy copyrighted text).
- MCQ distractors must be plausible and similar in length to the key (check with tools/apush-quality.js).
- Keep edits minimal. After each task: commit, then `git push -u origin <branch>`; on 403, GitHub access was lost (owner reconnects at claude.ai/connect-github).

## Doc index (load only when relevant)
APUSH: docs/apush-plan.md, docs/apush-coverage.md, docs/apush-unverified-quotes.md, docs/apush-drafts/. UI: DESIGN.md. AP Bio: docs/ap-bio-coverage.md. Launch/legal: docs/LAUNCH_CHECKLIST.md. Scio.ly analysis: SCIOLY_NOTES.md.
