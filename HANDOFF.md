# Handoff (temporary state; permanent rules are in CLAUDE.md)

- Branch: claude/determined-pascal-32w6xk (canonical). Follow CLAUDE.md Session startup.
- Status source of truth: `node tools/apush-status.js` (per-unit counts vs docs/apush-plan.md targets) and `node tools/apush-quality.js` (answer-length bias).
- Open APUSH work, in priority order:
  1. DONE 2026-12-08: answer-length bias fixed (key longest 94% -> 24%; check.js now fails a unit over 40% or any key >1.5x the longest distractor). Edit tool: tools/apush-mcq-edit.js.
  2. MCQs short of per-unit targets: U3 +9, U5 +3, U6 +3, U7 +9, U8 +9 (33 total).
  3. Extra flashcards: U3, U5, U7, U8 have 0 (target 10 each).
  4. Verify quotations (docs/apush-unverified-quotes.md) when source sites are reachable; accuracy audit vs CED/OpenStax.
  5. Images, guide depth, preview republish.
- Owner-only: deploy, Supabase project, legal review, paid services, fast-forwarding main.
