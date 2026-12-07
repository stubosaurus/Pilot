# Apexly Roadmap

Single source of truth for development progress. Audited 2026-12-07 (static prototype, AP Biology baseline).

## 1. Current state
- Static SPA: vanilla JS, no build, no runtime dependencies, no backend, no AI or API keys. Hash router; progress in localStorage `apexly-state-v1`.
- AP Biology complete: 8 units aligned to the 2025 CED, 36 original SVGs + 16 OpenStax CC BY photos, misconceptions table, 78 questions (docs/ap-bio-coverage.md).
- 11 other courses are early drafts (unreviewed guides, small banks), labeled "Early draft" in the UI. SAT is paused per CLAUDE.md, but SAT cards still show on the home page.
- Prototype verified: home, catalog, course dashboard with per-unit mastery, guides, practice/quizzes/FRQ, progress, consent banner, export/import/delete, legal pages, `_headers`; axe 0 violations on 13 routes (both themes); keyboard pass; no overflow at 390px; XSS share-link test.
- Launch gating items live in docs/LAUNCH_CHECKLIST.md (Unresolved section). They are not repeated here.
- Debt: js/app.js (537 lines, ~46 KB) mixes state, economy, grading and renderers; inline `on*` handlers force CSP `'unsafe-inline'`; no tests or CI in the repo.
- Known defects: unvalidated import can crash the dashboard (favorites); practice search caret jumps to end.
- Gamification (Sparks, shop, bot leaderboard) is not reviewed for minors or dark patterns.

## 2. Recommended next steps
1. **Critical** Clear the Unresolved items in docs/LAUNCH_CHECKLIST.md, starting with operator details and hosting (blocks public launch).
2. **High** Schema-validate imported progress and fix the favorites crash; add a repo-local check script (bank check, import test).
3. **High** Finish AP guides and question banks one course at a time, starting with Chem (in progress).
4. **High** Move inline handlers to delegated listeners to drop CSP `'unsafe-inline'`.
5. **High** Run NVDA, VoiceOver and TalkBack passes, and extend axe to unlimited mode, test grading and dialogs.

## 3. Legend
- `[x]` completed and verified (verification noted on the line). `[ ]` pending.
- Inline tags: `(in progress)`, `(blocked: reason)`.
- Priority: **Critical** (blocks launch), **High**, **Medium**, **Low**.

## 4. Phases

### Phase 1: Prototype (mostly done)
- Goal: working static prototype on the AP Biology baseline.
- Dependencies: none.
- Exit criteria: all items below [x] or moved to a later phase; preview republished.

**Courses/content**
- [x] AP Biology guide: 8 units, 2025 CED audit, exam reviews, misconceptions (verified: docs/ap-bio-coverage.md).
- [x] AP Biology bank: 78 questions (verified: docs/ap-bio-coverage.md).
- [x] First-pass guides for all 12 courses, ~60k words total (recorded in Done; drafts stay labeled).

**Features**
- [x] Site shell, landing, catalog, course dashboard with unit nav and per-unit mastery (verified: js/pages.js `R.course`).
- [x] Practice, unit quizzes, FRQ with rubrics, unlimited mode, bookmarks, favorites, share links, test archive, achievements, shop, leaderboard (verified: js/app.js).

**Tech debt**
- [ ] **Low** Delete stray `gd.png` from repo root after confirming no references (criterion: file absent, grep for `gd.png` returns 0).

### Phase 2: MVP (content depth and core features)
- Goal: every AP course in the catalog reaches AP Biology depth, so the site works for real study.
- Dependencies: Phase 1. Content needs College Board CED and OpenStax sources. No new runtime dependencies.
- Exit criteria:
  - Each AP guide has ≥20,000 words (`wc -w js/guides/<id>.js`) and a CED coverage doc like docs/ap-bio-coverage.md.
  - Each AP course has ≥100 questions, including FRQs with rubrics, and ≥8 MCQ per unit.
  - Each AP course has ≥1 full-length exam in the archive.
  - Guide search works across all courses by keyboard, with axe 0 violations.
  - Bank check passes (ids unique, unit indices in range); not re-verified in this audit.
  - Zero open High bugs.

**Courses/content**
- [ ] **High** (in progress) Expand AP guides to ~20k+ words, one course at a time: Chem, Phys 1, Calc AB, Stats, APUSH, World, Psych, Macro, Lang (criterion: word count ≥20k and CED checklist per course; status set to ready only after review).
- [ ] **High** Expand AP question banks to ≥100 per course, with hard items and FRQs (criterion: per-course count and per-unit minimum pass bank check).
- [ ] **High** Verify every draft unit list against the current CED; the Psychology list (5 units) and the Physics 1 list (includes Fluids) are suspect (criterion: courses.js unit names and count match CED; guide `# Unit N` order matches).
- [ ] **High** Confirm every question has an explanation, since the home page promises one per answer (criterion: count of questions with empty `exp` is 0).
- [ ] **Medium** Expand AP Biology bank from 78 to ≥100 (criterion: count ≥100).
- [ ] **Medium** Review AP Biology released FRQs from 2019–2022 (only 2023–2025 reviewed) (criterion: docs/ap-bio-coverage.md open gaps updated).
- [ ] **Medium** Fix copy that overstates draft courses: home "Every unit of the course framework" and guide cards (criterion: copy only claims full coverage for ready courses).
- [ ] **Low** (blocked: no authorized copy of Campbell) Check AP Biology guide against Campbell.

**Features**
- [x] Per-unit mastery on course dashboard (verified: js/pages.js `R.course` shows accuracy, mastery label and meter per unit).
- [ ] **High** Test archive: add full-length practice exams per AP course (current archive only lists tests the user generated) (criterion: each AP course has ≥1 selectable full-length exam, scored).
- [ ] **High** Guide search across all courses (criterion: search finds a term in any guide, keyboard operable, axe 0).
- [ ] **Medium** Hide or clearly label SAT cards on home while SAT is paused (criterion: SAT not presented as available).
- [ ] **Medium** Report-a-problem saves only to localStorage, so no maintainer receives reports (criterion: one path chosen and built, or the feature removed).

**Bugs**
- [ ] **High** Favorites with an unknown course id crash the dashboard (`courseById(f.course).name` in `R.dashboard`) (criterion: crafted import file produces no uncaught errors on any route).
- [ ] **Medium** Practice search: `setSelectionRange(99,99)` moves the caret to the end and every keystroke re-renders (criterion: typing mid-string keeps caret and focus).
- [ ] **Low** `A.retake` renders twice, once directly and once via hashchange (criterion: one render per action).

**UI/UX**
- [ ] **Medium** Check the consent banner at 390px: it must not hide content and must be reachable by keyboard (criterion: manual check plus axe 0).
- [ ] **Low** Derive the hardcoded `figures: 52` in js/data/courses.js from the image data (criterion: value computed, not typed).

**Accessibility**
- [ ] **Medium** Extend axe runs beyond the 13 routes to unlimited mode, test grading, report dialog, archive detail and callout-heavy guide pages (criterion: axe 0 in both themes).

**Security**
- [ ] **High** Schema-validate imported progress: `load` only strips characters, so favorites and test configs are not checked (criterion: crafted-import test rejects or sanitizes unknown course ids and wrong types).

**Tech debt**
- [ ] **High** No automated tests or CI in the repo: add repo-local Node scripts with no dependencies for the bank check, guide unit-order check, import test and axe run (criterion: one command passes locally).
- [ ] **Medium** Split js/app.js into state, economy, grading and renderer modules (criterion: behavior unchanged, smoke and axe pass, no file over ~400 lines).
- [ ] **Low** Cache parsed guide HTML; `md()` reparses the whole guide on every render (criterion: a re-render of the same guide does not reparse).
- [ ] **Low** Rename `aiTools()` (it only renders "Review in guide") to remove AI wording (criterion: `grep aiTools` returns 0).
- [ ] **Low** Documentation drift: CLAUDE.md structure omits pages.js, legal.js and bank-bio.js and says app.js has all renderers (owner: user, since CLAUDE.md is config).

### Phase 3: Pre-launch
- Goal: the site can go public legally, technically and for accessibility.
- Dependencies: Phase 2 content for any course shown as ready; docs/LAUNCH_CHECKLIST.md Unresolved section.
- Exit criteria:
  - docs/LAUNCH_CHECKLIST.md Unresolved section fully checked, with owner and date.
  - Live site served over HTTPS only, with `_headers` applied (verified with response headers on every route).
  - No CSP `'unsafe-inline'`; no CSP violations in the console on 13+ routes.
  - axe 0 violations on all routes; NVDA and VoiceOver passes recorded.
  - No "prototype" wording in index.html or js/.

**Legal/privacy**
- [ ] **Critical** Close all Unresolved items in docs/LAUNCH_CHECKLIST.md (criterion: section fully checked).
- [ ] **High** Review gamification (Sparks, streak pressure, shop, daily challenge, bot leaderboard) for minors and dark patterns; record decisions in docs (criterion: review doc exists and each change is made or accepted).

**Security**
- [ ] **Critical** Remove CSP `'unsafe-inline'` by moving inline `onclick`, `onchange` and `oninput` handlers in index.html, js/app.js and js/pages.js to delegated listeners (criterion: `grep -E ' on[a-z]+=' index.html js/*.js` returns 0 and no CSP violations).
- [ ] **High** Apply `_headers` on the chosen host, or port them (criterion: headers present on every route).

**Accessibility**
- [ ] **High** Test with real screen readers: NVDA, VoiceOver and TalkBack on home, practice, test, unlimited and guide pages (criterion: written results per reader, no blocking issues).

**Deployment**
- [ ] **Critical** Choose hosting, serve HTTPS only, and confirm the access-log policy (criterion: HTTP redirects to HTTPS; log retention stated on the privacy page).
- [ ] **Medium** Remove "Prototype" wording from the footer disclaimer and home (criterion: `grep -i prototype index.html js/*.js` returns 0).
- [ ] **Medium** Republish the preview after each release candidate (criterion: preview URL matches the release commit).

**Content**
- [ ] **High** Each draft course is either reviewed to ready or stays labeled draft (criterion: course status matches review record).

### Phase 4: Future improvements
- Goal: growth after launch.
- Dependencies: Phase 3 launched. Accounts, sync or analytics require the COPPA, GDPR and CCPA reviews in docs/LAUNCH_CHECKLIST.md first.
- Exit criteria: each item below either done with its criterion met or rejected with a reason recorded here.

- [ ] **Medium** Reactivate SAT: SAT Math and SAT Reading & Writing guides ≥20k words and ≥100 questions each (criterion: status ready after review). (blocked: SAT paused per CLAUDE.md)
- [ ] **Low** Triage feature ideas in SCIOLY_NOTES.md into this roadmap (criterion: each idea marked accepted or rejected here).
- [ ] **Low** Accounts or cloud sync (blocked: COPPA, GDPR, FERPA reviews; no backend today).
- [ ] **Low** Analytics (blocked: privacy stance; CCPA recheck).
- [ ] **Low** Monetization (blocked: pricing, billing, renewal and refund disclosures must be written first).

## 5. Done
- Website prototype tasks 1–7 (c2cbc41, preview 1796621894-700c): shell, landing, catalog, course dashboard with unit nav; AP Bio unit quizzes and per-unit progress; legal pages, footer, consent banner (essential-only storage), data export and delete; WCAG 2.2 AA pass (axe 0 on 13 routes, both themes); misleading content removed and docs/LAUNCH_CHECKLIST.md added; security pass (`_headers`, secrets grep, XSS tests, no runtime deps); smoke tests and republish.
- Static SPA: dashboard, practice, tests, unlimited mode, bookmarks, profile.
- Sparks economy, streaks, power-ups, shop cosmetics, 19 achievements, leaderboard (practice bots).
- Guide engine: TOC, callouts, self-tests, tables, unit anchors, "Review in guide".
- AP Biology guide: full 2025 CED audit, per-unit exam reviews, scope notes, sources, OpenStax gap fills, misconceptions table, 36 SVG diagrams and 16 licensed photos (docs/ap-bio-coverage.md).
- Question bank: 357 questions (78 AP Biology), MCQ, grid-in and FRQ with rubrics.
- AI review removed (no API keys).

## 6. Roadmap maintenance rules
1. At session start, read Section 1 and the active phase (currently Phase 2, plus Phase 1 leftovers).
2. Mark `[x]` only after verification, and note how it was verified on the line (for example, "axe 0 on 13 routes").
3. Add new work as checkboxes with a priority tag and a measurable criterion, in the right phase and category.
4. Do not copy items from docs/LAUNCH_CHECKLIST.md here; link to it and track only the roadmap task.
5. Keep draft courses labeled draft until reviewed against the CED.
6. Keep each entry to one line; move finished items to Done as one-line entries.
7. This file must stand alone: a new session needs only this file and the linked docs.
