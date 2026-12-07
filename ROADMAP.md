# Roadmap (top = highest priority)

## Now: Website prototype (AP Bio baseline)
1. Legal pages: privacy, terms, cookies, refunds (no monetization), accessibility statement, trademark/non-affiliation; footer; cookie/consent banner (essential-only storage); data export/delete
2. Accessibility pass (WCAG 2.2 AA): semantics, alt text, focus, contrast, keyboard, reduced motion; automated axe check
3. Security pass: CSP + security headers config, XSS review of renderers, no secrets, dependency audit
4. Remove misleading content (fake leaderboard players, unsupported claims); pre-launch compliance and security checklist (docs/LAUNCH_CHECKLIST.md)
5. Verify desktop/mobile, publish preview

## Done
- Website prototype task 1: site shell, landing, course catalog, config-driven course dashboard with unit nav (c2cbc41)
- Website prototype task 2: AP Bio unit quizzes, per-unit progress tracking (c2cbc41)
- Static SPA: dashboard, practice, tests, unlimited mode, bookmarks, profile
- Sparks economy, streaks, power-ups, shop cosmetics, 19 achievements, leaderboard
- Guide engine: TOC, callouts, self-tests, tables, unit anchors, "Review in guide"
- First-pass guides for all 12 courses (~60k words)
- AP Bio guide: full 2025 CED audit, per-unit exam reviews, scope notes, sources, OpenStax gap fills, misconceptions table, 36 SVG diagrams + 16 licensed photos (docs/ap-bio-coverage.md)
- Question bank: 357 questions (78 AP Bio) (MCQ, grid-in, FRQ with rubrics)
- AI review removed (no API keys)

## In Progress
- Expand AP guides to scio.ly depth (~20k+ words each), one course at a time: Chem, Phys 1, Calc AB, Stats, APUSH, World, Psych, Macro, Lang

## Next
1. Expand AP question bank to 100+ per course (more FRQs, hard items)
2. Test Archive: full-length practice exams per AP course
3. Per-unit mastery tracking on dashboard
4. Guide search across all courses
5. SAT guides and bank expansion (paused)
