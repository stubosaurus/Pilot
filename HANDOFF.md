# Handoff

Read this first, then ROADMAP.md (Current state, Recommended next steps). Operating rules are in CLAUDE.md; design rules in DESIGN.md.

- Branch: claude/peaceful-gauss-c2oy8d (not merged to main yet). Commit and push after each task.
- Verify with `node tools/check.js` and `tools/browser-check.js` (see CLAUDE.md for the axe path). Serve with `python3 -m http.server`.
- Owner-only steps pending: deploy (docs/DEPLOY.md), operator details and legal review (docs/LAUNCH_CHECKLIST.md).
- Next: see ROADMAP.md "Recommended next steps"; log results in PROGRESS.md.
- State (2026-12-07): theme system (12 palettes x light/dark, DESIGN.md) done; AP Bio bank 227 items, 3 full-length exams, review-mistakes mode. check.js enforces ≥20 MCQ and ≥2 FRQ per unit, FRQ samples earning every rubric row, and no MCQ shared between exams.
- Released-FRQ links (js/data/courses.js `released`) point at AP Central's last three years; when 2026 FRQs are released, add them and drop 2023.
