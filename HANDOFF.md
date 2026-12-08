# Handoff

Read this first, then ROADMAP.md (Current state, Recommended next steps). Rules: CLAUDE.md (single agent, no subagents, token-efficient). Design: DESIGN.md.

- Branch claude/peaceful-gauss-c2oy8d; commit and push after each task.
- Focus (owner, 2026-12-08): AP US History primary; accounts ON HOLD (code kept, `js/config.js` backend null); AP Bio maintained.
- APUSH status: `node tools/apush-status.js` (guide topics, data counts). Guides: all 9 units drafted in docs/apush-drafts/ (build: `node tools/build-guide.js apush`; check: `node tools/check.js`). Unaudited for accuracy.
- Evidence written: units 1, 2, 4, 6, 9. TODO: 3, 5, 7, 8 evidence; MCQs, SAQs, DBQs, LEQs (all units, files js/data/apush/u{N}-mcq/frq.js); extra flashcards; exams; visuals; accuracy review; coverage matrix in docs/apush-coverage.md.
- Next task: write unit 3 evidence (u3-evidence.js) from docs/apush-drafts/u3.md `[[ev-...]]` refs, then 5, 7, 8; then Unit 1 MCQs.
- Owner-only: deploy, Supabase project, legal review, paid services.
