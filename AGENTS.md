# PolyFive: shared agent instructions (Codex, Claude Code and any other agent)

PolyFive is a static AP/SAT study site (scio.ly-style). Storage keys keep the old name "apexly". This file is the single source of shared rules; CLAUDE.md imports it and adds only Claude-specific notes. Never rely on another agent's conversation history: the repository (this file, HANDOFF.md, ROADMAP.md, PROGRESS.md, docs/) is the only shared memory.

## Owner, priorities, boundaries (permanent)
- Address the owner as "stubosaurus" in every reply and report; proper grammar; concise, answer first; no filler.
- Focus (owner, 2026-12-09): AP Statistics is active (rebuild for the 2026-27 revised course; docs/stats-plan.md). AP Psychology is content-complete and maintained (docs/psych-plan.md). AP Macroeconomics, AP US History and AP Biology are maintained (finish Bio per-choice explanations, Macro worked FRQs, APUSH accuracy checks). Next weekly usage cycle: site-wide visual refinement (ROADMAP Phase 2e). Accounts on hold (`js/config.js` backend stays null). No other courses until the owner says so. Early development: platform, not launch.
- Never change targets, priorities or permission boundaries silently; record decisions in PROGRESS.md (Decisions).
- Owner approval required for: public deployment, real accounts or student data, paid services or usage credits, credentials, binding/legal agreements, production databases with personal data, destructive or irreversible actions outside the repo, a change of purpose. Dev uses synthetic accounts only. Never claim legal compliance without verification. No AI or API keys anywhere.
- Courses not reviewed by a human subject expert keep `status: 'draft'` in js/data/courses.js and say so in their blurb.

## Shared workflow (Claude Code + Codex)
- **Integration branch: `claude/determined-pascal-32w6xk`** (canonical; contains all earlier work). `main` is behind and changes only with owner approval.
- **Claude** commits on the integration branch (its environment allows pushing only there). **Codex** works on its own branch `codex/<task-slug>` in its own checkout or worktree (`git worktree add ../Pilot-codex -b codex/<slug> origin/claude/determined-pascal-32w6xk`), then merges into the integration branch only after checks pass.
- **Before any work:** `git fetch origin`; `git status -sb`; for every remote branch `git log --oneline HEAD..origin/<b>` and merge unmerged work (`git merge --no-edit`). Read HANDOFF.md, then the Task board in it.
- **Claim before editing:** set the task's Owner/Status/Files row in the HANDOFF.md Task board, commit "Claim: <task>" and push to the integration branch. If the push is rejected, fetch, merge, re-read the board; if someone else claimed it, pick another task. Never edit files listed under another agent's active claim. Release the claim (Status done/open) when finished.
- **Sync:** merge, never rebase shared history; never force-push, `reset --hard`, delete branches or discard uncommitted work you did not create (inspect untracked files first). Resolve conflicts by keeping both sides' verified work.
- **Done means verified:** run the checks below before every merge or push; mark [x] in ROADMAP.md only with the verification noted.
- **Handoff:** update HANDOFF.md (state, counts, test results, commit hash, Task board, exact next task) at every milestone and before stopping, so the other agent can resume cold.

## Working rules
- Autonomy: act as tech lead and PM. Loop: pick the highest-priority unclaimed task, claim, implement, validate, fix, commit and push, update docs, next. Stop only for an approval item or a genuine blocker (log it, switch tasks).
- Truthfulness: state only what files, git and test output show; label assumptions, estimates and unverified content. Never fabricate citations, quotations, statistics, history or test results. Quotations must be exact from a checked source or labeled "paraphrased" (unchecked APUSH ones go in docs/apush-unverified-quotes.md). Verify economic statistics against BEA, BLS, the Federal Reserve or OpenStax before keeping them, or label them as approximate. Correct discovered mistakes and say so.
- Efficiency: no unnecessary subagents; targeted searches and line-range reads; incremental edits; deterministic scripts (tools/*.js) for counts, coverage, duplicates (`node tools/near-dupes.js <course>` for near-duplicates) and schema checks; reuse existing work before generating new; commit verified changes often.
- Docs: HANDOFF.md = current state and task board (short); ROADMAP.md = backlog (single source of truth, prioritized checkboxes); PROGRESS.md = done log, known issues, decisions. Keep AGENTS.md and CLAUDE.md short; details go in docs/.
- Never copy copyrighted text (College Board questions included). Sources: OpenStax (CC BY), public-domain primary sources, U.S. government data. Images need a verified license and credit.

## Stack and structure
Static SPA, no build step, no runtime dependencies. Vanilla JS (classic scripts), CSS, hash router, localStorage ('apexly-state-v1').
- index.html shell; js/app.js (state, grading, router, practice/test); js/pages.js; js/guides.js (guide renderer, flashcards from `???` self-tests plus HIST cards); js/progress.js; js/game.js; js/history.js (APUSH evidence and timelines).
- js/data/courses.js: courses, COURSE_META (status, blurb, `files` loaded on demand). js/data/exams.js: full exams (tools/build-apush-exams.js, tools/build-macro-exams.js).
- APUSH: js/data/apush/ (core.js helpers; u{N}-evidence/mcq/frq.js; ids `ush{N}-m###`, never renumber); guide built from docs/apush-drafts.
- AP Psychology: js/data/psych/ (same pattern as Macro; ids `psy{N}-m###`); guide from docs/ap-psych-drafts; diagrams in img/ap-psych/.
- AP Macro: js/data/macro/ (core.js helpers `MAC.M/num/frq`, stimuli and cards; u{1-6}.js; ids `mac{N}-m###`, `mac{N}-f##`, never renumber); guide built from docs/ap-macro-drafts; graphs in img/ap-macro/.
- Other banks: js/data/bank*.js, questions.js (helpers M, N, F; unique id prefixes).
- Guides: js/guides/<id>.js (`GUIDES[id] = String.raw`). Build: `node tools/build-guide.js <apush|ap-macro>`.

## Content rules
- Guides: no backticks or `${`. `# Unit N — Title`, `## N.M Topic`; callouts `> [!key|example|warn|tip|note] Title` (no tables inside callouts); self-tests `??? Q` / `: A`; tables `|`; figures `!fig path | caption || alt || WxH || credit || url`.
- Aligned to the current College Board CED; accurate; original wording.
- Guide quality (owner, 2026-12-10; procedure and audit log in docs/guide-quality.md): write each topic once, as one coherent section (Context, content subsections, Common confusions, Exam angle, Evidence, Summary, self-tests); never append a second "analysis" pass that repeats the first; revise in place. Explain why things matter (causes, effects, significance), give specific evidence and dates, define terms on first use, compare commonly confused ideas. Depth is judged by examinable substance, not word count. Verify every date, name, number and quotation; label what cannot be verified. When a fact changes, update matching MCQs, FRQs, cards, evidence and captions. Evidence links `[[ev-id]]` are citations (the renderer moves them out of the sentence); never write them as words in a sentence unless introduced with "See".
- MCQs: 4 choices, an explanation for every choice (>= 20 characters), plausible distractors similar in length to the key (key longest in <= 40% per unit; never > 1.5x the longest distractor).

## Commands (run before every push)
- `node tools/check.js` (CI: syntax, schema, ids, duplicates, answer balance, exams, guides; fails on guide-lint errors).
- `node tools/guide-lint.js <course>`: editorial lint; review every warning by hand. Passing lint is not proof of quality.
- `node tools/macro-status.js`; `node tools/apush-status.js`; `node tools/apush-quality.js`.
- Browser: `python3 -m http.server 8000` then `AXE=<path to axe.min.js> node tools/browser-check.js` (Playwright; install axe-core outside the repo).
- Flows: `node tools/flow-check.js` (Playwright regression checks: scoring, omissions, progress aggregation, rubric self-scoring, exam navigation, guide anchors, search, flashcards, evidence filters, theme and storage consent).

## Doc index (load only when relevant)
HANDOFF.md (start here), ROADMAP.md, PROGRESS.md, docs/macro-plan.md, docs/apush-plan.md, docs/apush-coverage.md, docs/apush-unverified-quotes.md, DESIGN.md (UI; wins over generic style advice), docs/ap-bio-coverage.md, docs/LAUNCH_CHECKLIST.md, SCIOLY_NOTES.md.
