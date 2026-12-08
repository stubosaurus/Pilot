# Handoff (temporary state; permanent rules are in CLAUDE.md)

- Branch: claude/determined-pascal-32w6xk (canonical). Follow CLAUDE.md Session startup.
- Status source of truth: `node tools/apush-status.js` (per-unit counts vs docs/apush-plan.md targets) and `node tools/apush-quality.js` (answer-length bias).
- Open APUSH work, in priority order:
  1. MCQ answer-length bias: correct choice is the longest in 94% of 424 MCQs (2026-12-08). Rewrite distractors/keys unit by unit until each unit is under ~40% and none is >1.5x the next longest. In progress: see PROGRESS.md for units done.
  2. MCQs short of per-unit targets: U3 +9, U5 +3, U6 +3, U7 +9, U8 +9 (33 total).
  3. Extra flashcards: U3, U5, U7, U8 have 0 (target 10 each).
  4. Verify quotations (docs/apush-unverified-quotes.md) when source sites are reachable; accuracy audit vs CED/OpenStax.
  5. Images, guide depth, preview republish.
- Owner-only: deploy, Supabase project, legal review, paid services, fast-forwarding main.
