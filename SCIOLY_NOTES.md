# How scio.ly works (taken from screenshots; the site was unreachable from the build environment)

| scio.ly feature | How it works | Apexly equivalent |
|---|---|---|
| Top nav | Practice · Dashboard · Teams · Test Archive · Leaderboard · More, plus a theme toggle, an Ions balance with a streak multiplier (🔥4 ×1.3), and a profile menu | Same layout; Sparks ✦ and a day-streak count (no multiplier; game features can be turned off) |
| Dashboard | Welcome card and a big Practice CTA; a timed event banner (Arena Hour); daily correct answers (6/8, repeats skipped); 4 favorited config slots; Questions answered (Line/Heatmap toggle, today/week/month chips); a daily accuracy gauge; accuracy over time (30d/90d, daily dots plus 7-day average, active days) | Everything carried over. The Arena banner becomes a **Daily Challenge** (5 date-seeded questions, +100 ✦). A course mastery panel is added |
| Practice | Event list with category and division tags, with single/multi-select. The config panel has number of questions, time limit, MCQ / MCQ+FRQ / FRQ, division, difficulty, subtopics multi-select, Generate Test / Unlimited, a share link, a favorite heart, and a study guide link | Course list (filter AP/SAT, search) with the same config panel. Division is replaced by **Units** |
| Unlimited | One question at a time, "N correct in a row · next correct +0.5 bonus Ions", bookmark and report icons, Skip, keyboard shortcuts | Same, plus 1–6/Enter/S/B/H shortcuts, a 50/50 hint power-up, and FRQ self-grading |
| Test | Timed test, graded and reviewed afterward; saved to the Test Archive | Countdown with auto-submit; FRQs self-graded against a rubric (keyword pre-check), then a review with explanations; saved to the archive and retakeable |
| Guides | Index by division, tagged Notesheet/Binder/Build. Each guide page has a sticky "On this page" TOC, season and review date, "Practice this event →", an event-format table, and sections with worked examples | Index by AP/SAT. Each guide has a TOC, a units summary, "Practice this course →", an exam-format table, key ideas, and worked examples |
| Leaderboard / Teams | Rankings and team spaces (server-backed) | Weekly Sparks board against labelled practice bots (no backend). Teams were skipped because they need a server |
| Ions currency | Earned per correct answer, with run bonuses and a day-streak multiplier | Sparks: 8/10/14 per easy/medium/hard, 6 per FRQ point, +0.5 per run step (max +5), plus challenge and achievement rewards |

**Additions beyond scio.ly:** a Shop (themes, avatars, titles; Double Sparks and 50/50 power-ups), 16 study-based achievements, a Bookmarks page (practice bookmarks as a test), Profile export/import/reset, and light/dark mode.

**Limits:** everything is client-side (localStorage); there are no accounts, real leaderboards, or teams. The question bank is original AP/SAT-style content and can be extended in `js/data/questions.js`.

## Live-site findings (scio.ly, browsed directly)
- Study guides are very long (tens of thousands of words per event), with a sticky table of contents and in-page anchors.
- The question bank holds 400k+ questions, filterable by event, division, difficulty, and type (MCQ/FRQ).
- The Test Archive holds thousands of past tournament tests; it opens behind a modal.
- AI explanations (sign-in required) explain why an answer is right or wrong; there is also a "Review in guide" link to the relevant section.
- A public developer API serves questions.

## Apexly equivalents
- Guides: 12 courses (about 60k words total) using a markdown subset with callouts, self-test dropdowns, tables, and per-unit anchors.
- Bank: 309 questions (MCQ, grid-in, FRQ with rubrics); expansion continues in js/data/bank*.js.
- AI review: removed for now. A "Review in guide" link jumps to the unit.

## Triage (2026-12-07)
- Rejected: Teams and real leaderboards (need a server and accounts; minors' privacy). AI explanations (no AI by project rule). Public question API (static site, no backend). Day-streak multiplier (age-appropriate design; see docs/gamification-review.md).
- Accepted and done: "last reviewed" date on guides (from COURSE_META.reviewed).
- Accepted, Low: per-unit links to the College Board's official released FRQs (links only, no copied text).
