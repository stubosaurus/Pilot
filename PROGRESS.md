# Progress log

Completed work, current tasks, known issues and decisions. The backlog lives in ROADMAP.md.

## Completed (newest first)
- 2026-12-07: Visual redesign (tokens, KPI strip, unit markers, rings, callout icons, sticky test bar) and fix for the guide header overlapping the site header. Verified: browser-check, screenshots at 390/900/1280 in both themes.
- 2026-12-07: AP Biology bank to 149 questions (120 MCQ, ≥2× exam allocation per unit); 4 long 9-point FRQs; full-length exams 1 and 2 (no MCQ overlap). Verified: tools/check.js, Playwright exam runs.
- 2026-12-07: tools/check.js (CI) and tools/browser-check.js; usability pass (44px mobile targets), consent banner spacing, performance measured (LCP under 2.2 s on throttled mobile).
- 2026-12-07: Gamification review (docs/gamification-review.md); retired spending and course-count achievements.
- Earlier: AP Biology guide (8 units, ~31k words, 52 figures), rebrand to PolyFive, accessibility (axe 0), schema-validated import.

## In progress
- See ROADMAP.md "Recommended next steps".

## Known issues
- 46 new AP Bio items (bio5-, bio6-) await a second-reader content review.
- Achievement toasts, shop and leaderboard still use emoji.
- Launch blockers in docs/LAUNCH_CHECKLIST.md (operator details, legal review, hosting) need the owner.

## Decisions (defaults chosen without the owner; revisit if needed)
- 2026-12-07: Skills, agents and commands from worldflowai/everything-claude-code live in .claude/ and in the Pilot environment's setup script. Hooks, rules and MCP configs from that repo were not installed.
