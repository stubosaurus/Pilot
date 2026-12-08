# Handoff

Read this first, then ROADMAP.md (Current state, Recommended next steps). Rules: CLAUDE.md (single agent, no subagents, token-efficient). Design: DESIGN.md.

- Canonical branch: claude/determined-pascal-32w6xk (contains all earlier branches, merged 2026-12-08; peaceful-gauss and others are ancestors). Follow CLAUDE.md Session startup.
- Focus (owner, 2026-12-08): AP US History primary; accounts ON HOLD (code kept, `js/config.js` backend null); AP Bio maintained.
- APUSH status: `node tools/apush-status.js` (guide topics, data counts). Guides: all 9 units drafted in docs/apush-drafts/ (build: `node tools/build-guide.js apush`; check: `node tools/check.js`). Unaudited for accuracy.
- Done: 9 guides (105/105 topics), 500 evidence, 424 MCQs, 54 SAQs (6/unit, 2 each of type 1/2/3; files js/data/apush/u{N}-frq.js, stim ids ush{N}-fs##, ids ush{N}-s##). Done since: 33 LEQs (leq-a..d.js), 14 DBQs (u4-dbq, u7-dbq, u8-dbq added), 3 full exams apush-1..3 (tools/build-apush-exams.js). Left: accuracy review (owner/subject expert), more MCQs toward ~455, visuals/images, deeper guide expansion, republish preview.
- Next task: DBQs. Docs must be quotations I am certain of (loc.gov/archives.gov unreachable); attribute exactly; then LEQs.
- Owner-only: deploy, Supabase project, legal review, paid services.
