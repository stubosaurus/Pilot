# HANDOFF (shared by Claude Code and Codex; rules in AGENTS.md)

Update at every milestone and before stopping. Keep it short; history goes in PROGRESS.md, backlog in ROADMAP.md.

## 1. State (2026-12-12)
- Static SPA (vanilla JS, no build, no dependencies). Courses load data on demand via `COURSE_META[id].files` (js/data/courses.js). Guides are markdown in `GUIDES[id]` (js/guides/), built from docs/<id>-drafts with `node tools/build-guide.js <id>`.
- Branches: integration `claude/determined-pascal-32w6xk` (all work; Claude commits here). Codex: `codex/<task-slug>` branches, merged into integration after checks. `main` is behind (owner approval to update).
- Last verified commit on integration: see section 5.
- Preview (link-shared artifact set by the owner; not a deployment): claude.ai artifact "PolyFive preview", version 1797035260-bd83, AP Chemistry draft (updated by Claude only). Version 1797062118-0ef8 adds the Guppies shop.
- Guppies shop (2026-12-12): Sparks replaced by the Guppies engine (js/cos-core.js, catalog, themes, render, shop; glue js/cos-polyfive.js; css/cos.css). Engine doc in `S.cos`; Sparks migrate 1:1 once, unused Double Sparks refunded at 400. Shop at #/shop, balance pill in the nav, 8 animated site themes. Accounts: merging `S.cos` across devices still needs `PFCore.reconcile` server-side.

## 2. Courses and counts
| Course | Status | Content | Verification |
|---|---|---|---|
| AP US History | draft (ready for human expert review: AI-assisted line-by-line review of all 9 units done 2026-12-11; 3 quotations flagged for human check) | 9 units, guide ~112k words, 684 MCQ, 72 SAQ, 14 DBQ, 33 LEQ, 500 evidence, 109 extra cards, 385 stimuli, 105 images/charts, 3 exams | apush-status 0 short; coverage 105/105; quotes per docs/apush-unverified-quotes.md |
| AP Macroeconomics | draft (ready for human expert review: AI-assisted line-by-line review of guide, all MCQ keys and FRQs done 2026-12-11) | 6 units, 42 CED topics, guide ~22.3k words, 382 MCQ/numeric (46 read graphs, 43 calculations), 22 FRQ (10 with model graphs), 15 graphs, 62 flashcards, 4 exams | macro-status 0 short; check.js key-length and schema |
| AP Psychology | draft (ready for human expert review: AI-assisted line-by-line review of guide, all MCQ keys and FRQs done 2026-12-11) | 5 units, 35 topics, guide 21.9k words, 349 MCQ (94 stimulus/diagram), 10 AAQ + 10 EBQ, 18 diagrams, 115 cards, 4 exams | check.js, psych-status 0 short, browser-check |
| AP Biology | ready (maintained) | 8 units, 227 questions, 55 figures, exams | check.js |
| AP Statistics | draft (ready for human expert review: rebuilt for the revised 2026-27 CED; AI-assisted line-by-line review of guide, all MCQ keys and FRQs done 2026-12-11) | 5 units, 55 topics, guide 19.8k words, 221 MCQ (2 sets of 3 per exam), 12 FRQ (3 each of fq1-fq4, 10-point rubrics), 13 diagrams, 86 cards, 2 exams; old 9-unit items retired (ids kept) | check.js, stats-status 0 short, guide-lint 0 errors, near-dupes none >= 0.75, worked numbers script-checked |
| AP Chemistry | draft (content complete 2026-12-12; needs subject-expert review) | 9 unit guides + course review (91/91 topics, ~63.3k words, 95 diagrams, 161 worked examples, 5 diagram tours), 519 MCQ, 69 FRQ, 3 exams (from the bank), 453 flashcards | check.js, chem-verify 183/0, guide-lint 0 errors, flow-check, browser-check, axe both themes, 390 px overflow 0 |
| Others (Phys 1, Calc AB, Lang, World, SAT) | draft, on hold | small early guides and banks | not reviewed |

## 3. Task board (claim before editing; one owner per row)
| Task | Owner | Status | Files | Branch |
|---|---|---|---|---|
| Macro graph stimuli + graph MCQs | Claude | done (ee8137a) | img/ap-macro/, js/data/macro/ | integration |
| Macro flashcards | Claude | done (ee8137a) | js/data/macro/cards.js | integration |
| Verify Macro statistics and facts in guide | Claude | done (dated figures checked: PCE 68% BEA 2024; M1 2020; reserve requirement 0% 2020) | docs/ap-macro-drafts/ | integration |
| Macro third full exam | Claude | done | tools/build-macro-exams.js, js/data/exams.js | integration |
| More Macro graphs + graph MCQs (Units 2, 5, 6); FRQ model graphs; 4 short FRQs | Claude | done | img/ap-macro/, tools/macro-graphs.js, js/data/macro/, docs/ap-macro-drafts/ | integration |
| APUSH more image SAQs | Claude | done (18 image SAQs) | js/data/apush/saq-img.js | integration |
| APUSH Columbus letter translation (ush1-fs01): identify or replace with a checked public-domain translation | open | blocked (archive.org refused by proxy 2026-12-09) | js/data/apush/u1-frq.js | — |
| Macro: more numeric (calculation) items | Claude | done (18 added) | js/data/macro/ | — |
| AP Psychology (maintain; expert review pending) | Claude | done | docs/psych-plan.md, docs/ap-psych-drafts/, js/data/psych/, img/ap-psych/ | integration |
| AP Bio per-choice explanations (audit: 186 MCQs; 1 stale letter fixed, 10 explanations completed; every distractor now addressed; check.js flags stale key letters) | Claude | done | js/data/bank-bio*.js, js/data/questions.js, js/data/bank2.js, tools/check.js | integration |
| Macro worked FRQs in outro | Claude | done | docs/ap-macro-drafts/outro.md | — |
| APUSH line-by-line audit of Units 1–3 and 7–9 + remaining quotations (owner 2026-12-11) | Claude | done (6 fixes; quotations flagged, sources blocked by network policy; docs/guide-quality.md) |
| Macro line-by-line accuracy and content refinement (owner 2026-12-11) | Claude | done 2026-12-11 (no factual errors; 3 pronoun fixes; all keys and FRQs verified) | docs/ap-macro-drafts/, js/data/macro/ | integration |
| Psych line-by-line accuracy and content refinement (owner 2026-12-11) | Claude | done 2026-12-11 (7 fixes, 4 rubric concepts added; all keys and FRQs verified) | docs/ap-psych-drafts/, js/data/psych/ | integration |
| Bio line-by-line review (owner 2026-12-11) | Claude | done 2026-12-11 (4 fixes; all keys and numeric items verified) | js/guides/ap-bio.js | integration |
| Stats remaining items, then platform bugs and usability (owner 2026-12-11) | Claude | done 2026-12-11 | see ROADMAP | integration |
| Astra audit (owner relayed 2026-12-11): assessment integrity, study flow, consistency and design, accessibility, regression tests | Claude | done 2026-12-11 (see PROGRESS; limitations listed there) | js/app.js, js/pages.js, js/guides.js, js/progress.js, css/style.css, tools/ | integration |
| Guide quality audit (owner 2026-12-10; docs/guide-quality.md). Done: renderer fix, APUSH Units 4 and 6 rewrites, Unit 5 review, fact sweep of Units 1–3 and 7–9, Macro graphs and all numeric items verified, Psych diagrams, disputed claims and ethics. Remaining (lower priority): none: AI-assisted line-by-line reads of APUSH, Macro, Psych and Bio done 2026-12-11; human expert review remains | Claude | in progress | docs/*-drafts/, js/guides/, tools/guide-lint.js, docs/guide-quality.md | integration |
| AP Statistics rebuild to the Psych/Macro standard (owner, 2026-12-09). CB revised the course for 2026-27: 5 units (1 One-Variable Data and Collecting Data 20-30%; 2 Probability, Random Variables, Distributions 15-25%; 3 Inference: Proportions 15-25%; 4 Inference: Means 10-20%; 5 Regression Analysis 10-20%), per apcentral.collegeboard.org/courses/ap-statistics. Next: topic list from the Course at a Glance PDF, then docs/stats-plan.md | Claude | done (2026-12-10; expert review is the owner's) | docs/stats-plan.md, docs/ap-stats-drafts/, js/data/stats/, js/data/courses.js (ap-stats rows), js/guides/ap-stats.js, img/ap-stats/ | integration |
| Motion and interaction pass (owner 2026-12-11): js/motion.js, js/boot.js, tours (js/data/fig-steps.js), DESIGN.md Motion | Claude | done 2026-12-11 | js/motion.js, js/boot.js, css/style.css, js/*.js, tools/flow-check.js | integration |
| AP Chemistry full course (owner 2026-12-11; docs/chem-plan.md): typesetter, 9 unit guides, MCQs, FRQs, cards, diagrams, exams, review resources, QA | Claude | done 2026-12-12 (expert review is the owner's; gaps in docs/chem-plan.md) | js/mathfmt.js, docs/chem-plan.md, docs/chem-coverage.md, docs/ap-chem-drafts/, js/data/chem/, js/guides/ap-chem.js, img/ap-chem/, tools/chem-*.js, tools/build-chem-exams.js, js/data/courses.js (ap-chem rows) | integration |
| Guppies shop hardening: axe on #/shop in every theme, Guppies regression flows, landmark-unique on guides | Claude | done 2026-12-12 (cb8dceb; check, flow, browser-check pass) | tools/flow-check.js, js/cos-*.js, css/cos.css, js/guides.js | claude/sharp-gates-5c7tuj |
| AP Stats guide depth: worked examples and exam angles in the thinnest topics (3.9-3.12, 4.6, 4.9, 5.3; then 2.2, 2.4, 2.5, 2.8, 3.1, 3.5, 4.4, 4.8, 1.3, 5.1) | Claude | done 2026-12-12 (guide 19.8k words; numbers script-checked; check, flow, axe pass) | docs/ap-stats-drafts/u3-u5.md, js/guides/ap-stats.js | claude/sharp-gates-5c7tuj |
| AP Stats diagrams: t vs normal (4.2), error/power (3.8), chi-square p-value (3.15), scatter forms (5.2) | Claude | done 2026-12-12 (check, flow pass; numbers script-computed) | tools/stats-diagrams.js, img/ap-stats/, docs/ap-stats-drafts/u3-u5.md, js/guides/ap-stats.js, js/data/courses.js (ap-stats figures) | claude/sharp-gates-5c7tuj |
| Visual refinement (next weekly cycle; /unslop) | Claude | scheduled | css/, js/pages.js, DESIGN.md | — |
| AP Bio MCQ distractor balance (was key longest 63%, 47 items > 1.5x; now 21-38% per unit, 0 > 1.5x; enforced in check.js) | Claude | done | js/data/bank-bio*.js, js/data/questions.js | integration |
| Human expert review (APUSH, Macro) | owner | blocked (needs a person) | — | — |
| Deploy, Supabase, legal review | owner | blocked (approval) | — | — |

## 4. Next actionable task
AP Chemistry is content-complete as a draft (docs/chem-plan.md: status, decisions, gaps). Owner: subject-expert review; optional extra diagrams and exam-only items.
All five maintained courses (APUSH, Macro, Psych, Bio, Stats) have AI-assisted line-by-line reviews of guide, keys and FRQs (2026-12-11); only human expert review remains. Platform pass started 2026-12-11: APUSH table-stimulus crash fixed (check.js now guards it); home distinguishes full drafts; deep Playwright smoke of all 12 courses clean (script idea: answer and submit every quiz and exam, FRQ sets, cards, unlimited, archive; watch pageerror and "undefined"/"NaN" text). Stats FRQs now 3 per type (12). Astra audit (15 items) done 2026-12-11; since then: unfinished tests resume after reload (storage on), timed exams run per-section clocks, palette contrast covers test states, Garrison quote verified. Next: further usability and educational fixes (keyword-hint relevance; Carnegie and Anti-Imperialist platform quotes need a scan or human check); visual refinement stays reserved for the weekly cycle. Next weekly cycle: Phase 2e visual refinement.

Unblocked backlog is done (2026-12-09): Bio and all older banks explain every choice; older banks have balanced key positions and no key-length give-aways; 15 near-duplicates retired; APUSH/Macro/Psych have no shared explanations; Macro worked FRQs and 13 graph MCQs added. check.js enforces all of these. Columbus excerpt is now a labeled paraphrase. Owner decisions pending: expert review, deployment, which course comes next.

## 5. Tests (latest run)
- 2026-12-12 AP Chemistry (commit 5b9cfeb and the docs commit after it): check.js, chem-verify (183 checks, 0 failures), guide-lint ap-chem (0 errors), flow-check, browser-check with axe, axe on chem routes in light and dark: all passed.
- 2026-12-11 motion pass: check.js, flow-check (69 checks incl. number tween exactness and interruption, reduced motion, scroll progress, dialog focus return, tours, failed and slow loads), browser-check (axe, palette contrast after entrance motion settles, overflow), deep smoke: all passed.
- 2026-12-11 (commit 7914f85 and later): check.js, flow-check (10 sections), browser-check (axe, 12-palette contrast incl. test states, overflow), deep smoke through all exam sections: all passed.
- `node tools/check.js`: all passed (2026-12-09).
- `node tools/macro-status.js`: 0 short; key-longest 20-37% per unit.
- `node tools/apush-status.js`: 0 short.
- `AXE=... node tools/browser-check.js`: all passed (2026-12-09).
- Verified commit: see git log (2026-12-09; check.js, psych-status, browser-check passed).
- `node tools/stats-status.js`: 0 short. Stats commit 3ce7c8d (2026-12-10; check.js and guide-lint passed; browser-check passed after the switchover).
- Next task: see section 4.

## 6. Known issues and open items
- No human expert has reviewed APUSH or Macro; both stay `draft`.
- APUSH quotations: Batches 12-14 (2026-12-09) script-checked about 60 stimuli against Avalon and Wikisource and fixed 5 misquotes; status and remaining items in docs/apush-unverified-quotes.md.
- Launch blockers: docs/LAUNCH_CHECKLIST.md (owner).

## 7. Key paths
AGENTS.md, ROADMAP.md (Phase 2b APUSH, 2c Macro), PROGRESS.md, docs/macro-plan.md, docs/apush-plan.md, js/data/macro/, js/data/apush/, docs/ap-macro-drafts/, docs/apush-drafts/, tools/check.js, tools/macro-status.js, tools/build-guide.js, tools/build-macro-exams.js.
