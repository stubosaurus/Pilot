# HANDOFF (shared by Claude Code and Codex; rules in AGENTS.md)

Update at every milestone and before stopping. Keep it short; history goes in PROGRESS.md, backlog in ROADMAP.md.

## 1. State (2026-12-09)
- Static SPA (vanilla JS, no build, no dependencies). Courses load data on demand via `COURSE_META[id].files` (js/data/courses.js). Guides are markdown in `GUIDES[id]` (js/guides/), built from docs/<id>-drafts with `node tools/build-guide.js <id>`.
- Branches: integration `claude/determined-pascal-32w6xk` (all work; Claude commits here). Codex: `codex/<task-slug>` branches, merged into integration after checks. `main` is behind (owner approval to update).
- Last verified commit on integration: see section 5.
- Preview (private artifact, not a deployment): claude.ai artifact "PolyFive preview", version 1796784453-7142 (updated by Claude only).

## 2. Courses and counts
| Course | Status | Content | Verification |
|---|---|---|---|
| AP US History | draft (content-complete; awaiting human expert review) | 9 units, guide ~112k words, 678 MCQ, 64 SAQ, 14 DBQ, 33 LEQ, 500 evidence, 109 extra cards, 383 stimuli, 105 images/charts, 3 exams | apush-status 0 short; coverage 105/105; quotes per docs/apush-unverified-quotes.md |
| AP Macroeconomics | draft (active; awaiting expert review) | 6 units, 42 CED topics, guide ~20k words, 300 MCQ/numeric, 16 FRQ, 2 exams | macro-status 0 short; check.js key-length and schema |
| AP Biology | ready (maintained) | 8 units, 227 questions, 55 figures, exams | check.js |
| Others (Chem, Phys 1, Calc AB, Stats, Lang, Psych, World, SAT) | draft, on hold | small early guides and banks | not reviewed |

## 3. Task board (claim before editing; one owner per row)
| Task | Owner | Status | Files | Branch |
|---|---|---|---|---|
| Macro graph stimuli (original SVG) + graph MCQs | Claude | active | img/ap-macro/, js/data/macro/core.js, js/data/macro/u*.js, docs/ap-macro-drafts/ | integration |
| Macro flashcards (terms, formulas) | Claude | next | js/data/macro/cards.js | integration |
| Verify Macro statistics and facts in guide | Claude | next | docs/ap-macro-drafts/ | integration |
| Macro third full exam + unit quizzes check | open | open | tools/build-macro-exams.js, js/data/exams.js | — |
| APUSH more image SAQs | open | open | js/data/apush/saq-img.js | — |
| Human expert review (APUSH, Macro) | owner | blocked (needs a person) | — | — |
| Deploy, Supabase, legal review | owner | blocked (approval) | — | — |

## 4. Next actionable task
Macro graph stimuli: write original SVGs in img/ap-macro/ (AD-AS with gap, money market, loanable funds, forex market for dollars, Phillips curve, PPC), register them as stimuli in js/data/macro/core.js, add 2-3 MCQs per graph to the matching unit file, and insert them in the guide with `!fig`. Then flashcards.

## 5. Tests (latest run)
- `node tools/check.js`: all passed (2026-12-09).
- `node tools/macro-status.js`: 0 short; key-longest 21-38% per unit.
- `node tools/apush-status.js`: 0 short.
- `AXE=... node tools/browser-check.js`: all passed (2026-12-09).
- Verified commit: b811425 (before the shared-workflow commit; update after each milestone).

## 6. Known issues and open items
- No human expert has reviewed APUSH or Macro; both stay `draft`.
- Remaining unverified APUSH quotations: docs/apush-unverified-quotes.md.
- Macro questions have no graph stimuli yet (in progress).
- Launch blockers: docs/LAUNCH_CHECKLIST.md (owner).

## 7. Key paths
AGENTS.md, ROADMAP.md (Phase 2b APUSH, 2c Macro), PROGRESS.md, docs/macro-plan.md, docs/apush-plan.md, js/data/macro/, js/data/apush/, docs/ap-macro-drafts/, docs/apush-drafts/, tools/check.js, tools/macro-status.js, tools/build-guide.js, tools/build-macro-exams.js.
