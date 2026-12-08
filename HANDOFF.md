# Handoff

Read this first, then ROADMAP.md (Current state, Recommended next steps). Rules: CLAUDE.md (single agent, no subagents, token-efficient). Design: DESIGN.md.

- Branch claude/peaceful-gauss-c2oy8d; commit and push after each task.
- Focus (owner, 2026-12-08): AP US History primary; accounts ON HOLD (code kept, `js/config.js` backend null); AP Bio maintained.
- APUSH status: `node tools/apush-status.js` (guide topics, data counts). Guides: all 9 units drafted in docs/apush-drafts/ (build: `node tools/build-guide.js apush`; check: `node tools/check.js`). Unaudited for accuracy.
- Done: all 9 guides (105/105 topics), 500 evidence entries, 424 MCQs (all 9 units; per-unit goals met except a few units 3-7 slightly below). Left: SAQs (45-60), DBQs (12-18), LEQs (27-36) in js/data/apush/u{N}-frq.js; extra flashcards (check 400-600 count); 3-5 exams (js/data/exams.js); visuals; accuracy review; coverage matrix (docs/apush-coverage.md); browser/axe check.
- Next task: write SAQs for Unit 1 (u1-frq.js), then continue units 2-9; then DBQs (units 3-8), LEQs.
- Owner-only: deploy, Supabase project, legal review, paid services.
