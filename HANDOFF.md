# Handoff

Read this first, then ROADMAP.md (Current state, Recommended next steps). Operating rules and owner priorities are in CLAUDE.md; design rules in DESIGN.md.

- Branch: claude/peaceful-gauss-c2oy8d (not merged to main yet). Commit and push after each task.
- Priorities (2026-12-08): accounts (dev only), legal baseline, then AP US History; AP Biology maintained.
- Verify: `node tools/check.js`, `tools/browser-check.js`, and for accounts `tools/account-check.js` against tools/dev-backend (setup in its README; Postgres and the `pg` driver live outside the repo and must be reinstalled in a new container).
- Accounts are off in the repo (`js/config.js` backend null). Enabling them needs the owner (docs/LAUNCH_CHECKLIST.md, Accounts).
- Owner-only steps pending: deploy (docs/DEPLOY.md), Supabase project, operator details and legal review.
- Released-FRQ links (js/data/courses.js `released`): when 2026 FRQs are released, add them and drop 2023.
