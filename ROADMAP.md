# PolyFive Roadmap

Single source of truth for development progress. Audited 2026-12-07 (static prototype, AP Biology baseline).

## 1. Current state
- Static SPA: vanilla JS, no build, no runtime dependencies, no backend, no AI or API keys. Hash router; progress in localStorage `apexly-state-v1`.
- AP Biology complete: 8 units aligned to the 2025 CED, 36 original SVGs + 16 OpenStax CC BY photos, misconceptions table, 227 questions (186 MCQ, 27 FRQ, 14 grid-in), every unit has ≥20 MCQ and at least 2 FRQs (docs/ap-bio-coverage.md); three full-length practice exams with no MCQ overlap (js/data/exams.js; check.js enforces it).
- Focus (owner, latest 2026-12-08): AP US History is primary (CLAUDE.md, docs/apush-plan.md). Accounts on hold (code kept, off). AP Biology maintained, not extended. SAT and other courses on hold as "Early draft".
- APUSH (verified by tools/check.js 2026-12-08): 9 guides (105/105 CED topics), All per-unit targets met 2026-12-08 (tools/apush-status.js: 457 MCQ, 54 SAQ, 14 DBQ, 33 LEQ, 3 exams, 500 evidence, 109 extra cards). Answer-length bias fixed 2026-12-08 (24%, gated in check.js). DBQ quotations and high-risk stimuli verified 2026-12-08 (docs/apush-unverified-quotes.md); every guide topic >= 500 words. Visuals 2026-12-09: 96 credited images, 5 SVG charts, 1 SVG diagram, 160 image MCQs (655 MCQ total), 10 image SAQs. Open: visuals for 6.10 and 8.4, remaining canonical-text quote checks.
- Accounts (dev only, 2026-12-08): Supabase design (Auth + Postgres RLS, REST over fetch, no SDK) in supabase/migrations/0001_accounts.sql and js/account.js; off in the repo (`js/config.js` backend null). Verified against the local stand-in (tools/dev-backend) by tools/account-check.js, 20 checks. Not yet verified on hosted Supabase (owner must create the project).
- Brand: PolyFive (renamed from Apexly, verified 2026-12-07); brand config in js/brand.js, tokens in css/style.css, legal pages use {BRAND}. Design conventions in DESIGN.md; theme system (12 palettes x light/dark, OKLCH tokens, Atkinson font) shipped 2026-12-07, contrast sweep passes.
- Prototype verified: home, catalog, course dashboard with per-unit mastery, guides, practice/quizzes/FRQ, progress, consent banner, export/import/delete, legal pages, `_headers`; axe 0 violations on 16 routes (both themes); keyboard pass; no overflow at 390px or 1280px; ≥44px touch targets on mobile; XSS share-link test.
- Launch gating items live in docs/LAUNCH_CHECKLIST.md (Unresolved section). They are not repeated here.
- Debt: js/app.js (~555 lines) mixes state, economy, grading and renderers. `node tools/check.js` (syntax, bank, guides) runs in CI; `tools/browser-check.js` (axe, overflow, import) runs locally. Inline handlers are gone (delegated `data-click/change/input` listeners in js/app.js); `script-src` no longer allows `'unsafe-inline'` (`style-src` still does, for inline style attributes).
- Known defects: none open from the 2026-12-07 list (import crash and practice search caret fixed and verified).
- Gamification reviewed (docs/gamification-review.md): no real money or random rewards; defaults applied (no streak multiplier or freeze, study-based achievements, Game features toggle on by default, bots labeled).

## 2. Recommended next steps
-5. **Critical (owner, 2026-12-10; active, precedes Stats)** Guide quality audit of all developed guides (APUSH, then Bio, Macro, Psych) per docs/guide-quality.md: editorial fixes, accuracy verification, substantive depth, cross-feature consistency.
   - [x] Root cause 1: evidence citations rendered as stray inline text; renderer now shows chips after the sentence (verified: screenshot of APUSH 6.11, browser-check incl. axe passed 2026-12-10).
   - [x] Root cause 2: duplicated skeleton+expansion topics; APUSH 4.6, 4.8–4.13, 6.5–6.9, 6.11–6.13 rewritten, 6.1–6.4, 6.10, 3.9, 4.5, 4.7 edited (verified: check.js, guide-lint 0 errors, apush-status, render check).
   - [x] guide-lint fixed and enforced in check.js; standard added to AGENTS.md/CLAUDE.md.
   - [x] APUSH Unit 5 read in full; Units 1–3, 7–9 fact-swept (scripted date check) and sampled (2026-12-10).
   - [x] Macro: 15 graphs and 46 numeric answers verified; two duplicate items replaced; near-dupes.js covers numeric items (check.js, near-dupes 0 pairs >= 0.75).
   - [x] Psych: 18 diagrams verified, disputed findings reviewed, ethics expanded, 14 MCQs sampled (check.js, psych-status).
   - [x] Line-by-line reads (AI-assisted) of APUSH, Macro, Psych and Bio, with every MCQ key and FRQ checked (2026-12-11; docs/guide-quality.md; check.js and guide-lint pass). Human expert review still required.
   - [x] Propagation check of corrected facts into MCQs/FRQs/cards for each unit as it is read (verified 2026-12-11: every fix in docs/guide-quality.md cross-checked against bank, cards and evidence during the line-by-line reads; all MCQ keys and FRQs of APUSH, Macro, Psych, Bio and Stats verified).
-4. **Critical (owner, 2026-12-09)** [content targets met 2026-12-09; maintain] AP Psychology to the Bio/APUSH/Macro standard per docs/psych-plan.md (Phase 2d): 100% of the fall 2024 CED (5 units, 35 topics), guide, 300 MCQ, AAQ/EBQ FRQs, flashcards, diagrams, research-method examples, 2 exams. Also finish: [x] AP Bio per-choice explanations (2026-12-09, check.js), [x] per-choice explanations for every other legacy bank (171 MCQs, 2026-12-09, check.js rule), [x] Macro worked FRQs (2026-12-09, check.js + browser-check, render verified), [x] APUSH Columbus excerpt (labeled paraphrase, 2026-12-09).
-3. **High (owner, 2026-12-09; next weekly usage cycle)** Site-wide visual refinement (Phase 2e): run /unslop; typography, spacing, navigation, layout and hierarchy; dashboards, course pages, guides, quizzes, progress; upgrade graphics and interactive visuals; mobile and theme consistency; a distinctive PolyFive identity (DESIGN.md wins). Judge rendered pages (screenshots at 1280/390), keep all functionality and content.
-2. **Critical (owner, 2026-12-09)** AP Macroeconomics to the APUSH standard per docs/macro-plan.md (Phase 2c): plan targets, graphs, flashcards, 3 exams done; fourth exam and 2 short FRQs added 2026-12-09 (check.js, browser-check); next expert review. APUSH is content-complete; maintain it.
-1. **Done 2026-12-09 (maintain)** APUSH to primary-resource quality per docs/apush-plan.md targets (9 guides, 100% CED topics, 360–540 MCQ, 45–60 SAQ, 12–18 DBQ, 27–36 LEQ, 3–5 exams, 400–600 cards, timelines and evidence bank for all units). Track per topic in docs/apush-coverage.md. Accounts on hold.
0. **High** Accounts, remaining dev work: (a) [x] synced accessibility preferences (text size, reduced motion) in state; (b) [x] security review (2026-12-08: 1 high, 3 medium, 3 low fixed: login-CSRF guard on email links, server state sanitized, tokens removed on reset/consent change, table grants revoked, generic sign-in error; dev server bound to localhost; account-check 21/21); (c) (blocked: owner creates a Supabase project) verify against hosted Supabase. Then start Phase 2b: AP US History.
1. **Critical** Close the launch checklist items (docs/LAUNCH_CHECKLIST.md Unresolved).
2. **Critical** Choose HTTPS-only hosting and apply `_headers`.
3. **High** [x] Design pass on remaining pages (practice, profile, shop, achievements, leaderboard, guides index) in the new system, verified 2026-12-07 by screenshots at 1280/390 and browser-check. Earlier: archive and mobile practice done 2026-12-07 (browser-check passes); dashboard empty state done (browser-check passes).
4. **High** Real screen-reader testing (needs a person with NVDA/VoiceOver/TalkBack). Keyboard walkthrough done 2026-12-07.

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
- [x] **Low** Delete stray `gd.png` from repo root (verified 2026-12-07: no references in js/html/css/md; file removed; check passes).

### Phase 2: MVP (content depth and core features)
- Goal: AP Biology at full depth as the flagship and reusable course template, plus a rebranded, polished prototype.
- Dependencies: Phase 1. Content needs College Board CED and OpenStax sources. No new runtime dependencies.
- Exit criteria:
  - Each AP guide has ≥20,000 words (`wc -w js/guides/<id>.js`) and a CED coverage doc like docs/ap-bio-coverage.md.
  - Each AP course has ≥100 questions, including FRQs with rubrics, and ≥8 MCQ per unit.
  - Each AP course has ≥1 full-length exam in the archive.
  - Guide search works across all courses by keyboard, with axe 0 violations.
  - Bank check passes (ids unique, unit indices in range); not re-verified in this audit.
  - Zero open High bugs.
  - Other courses are on hold until instructed; the criteria above apply to AP Biology now.

**Brand/design**
- [x] **High** Rebrand to PolyFive with centralized brand config: name, logo, colors and typography in one file (verified 2026-12-07: browser scan of 10 routes shows no "Apexly"; legal pages render brand via {BRAND} token).
- [x] **High** Original visual identity per DESIGN.md, not a scio.ly clone (verified 2026-12-07: screenshots of home, course, guide, practice, test review, progress at 1280 and 390, light and dark; no gradients, pills, ALL CAPS or emoji headings).

**Courses/content**
- [x] **High** Expand AP Biology guide to ≥20k words with a CED checklist as the course template (verified 2026-12-07: `wc -w js/guides/ap-bio.js` 31,451 (29,307 with markup stripped); docs/ap-bio-coverage.md checklist covers all 8 units and exam info; status ready).
- [ ] **High** (APUSH in progress, resumed by owner 2026-12-08; other courses still on hold) Same ≥20k-word guide and checklist for Chem, Phys 1, Calc AB, Stats, APUSH, World, Psych, Macro, Lang.
- [ ] **High** Expand question banks to ≥100 per course, with hard items and FRQs, AP Biology first (criterion: per-course count and per-unit minimum pass bank check). Other courses (blocked: on hold until instructed).
- [x] **High** Verify every draft unit list against the current CED (2026-12-09): Bio 8, Chem 9, Physics 1 8 (Fluids is Unit 8 since 2024-25), Calc AB 8, Stats 9, APUSH 9, World 9, Psychology 5 (fall 2024 CED), Macro 6 and the SAT domains match. Exception: AP Lang lists the CED's 4 Big Ideas instead of its 9 spiraling units; decide when Lang resumes (owner). Physics 1 checked online against the College Board CED; the others were compared with the CED unit lists from knowledge, not re-fetched (re-check if a CED changes).
- [x] **High** Confirm every question has an explanation, since the home page promises one per answer (verified 2026-12-07: `node tools/check.js` reports 0 MCQ/grid-in questions with empty `exp` across all 382; FRQs carry rubrics and samples instead).
- [x] **Medium** Expand AP Biology bank from 84 to ≥100 (verified 2026-12-07: 103 AP Bio questions; 382 ids unique, 0 out-of-range units/answers; node --check passes; Playwright load of home, course and practice gives 0 console errors).
- [x] **Medium** Review AP Biology released FRQs from 2019–2022 (verified 2026-12-07: docs/frq-review-2019-2022.md; 2021–2022 from College Board PDFs, 2019 unverified, 2020 not public; guide gaps 1–6 added; respiration and pedigree FRQs bio5-ap-bio-4/5 added, samples pre-check 4/4).
- [x] **Medium** FRQ skill gaps: signaling data with controls, null hypothesis and percent change (bio5-ap-bio-6), mRNA stability (bio5-ap-bio-7), food-web model (bio5-ap-bio-8) (verified 2026-12-07: check.js; samples pre-check 4/4).
- [x] **Medium** Scatterplot/correlation graphing FRQ (verified 2026-12-07: bio5-ap-bio-9 added; check.js; sample pre-checks 4/4; second-reader review applied, docs/content-review-2026-12-07b.md).
- [x] **Medium** Fix copy that overstates draft courses (verified 2026-12-07: Playwright text scan of home, guides, practice finds no full-coverage claim for drafts; home "Read a unit" now names AP Biology; drafts sit under "In development" with an unreviewed note).
- [ ] **Low** (blocked: no authorized copy of Campbell) Check AP Biology guide against Campbell.
- [x] **High** AP Biology audit of all 8 units for accuracy, coverage, readability and redundancy (verified 2026-12-07: 14 guide accuracy fixes, 4 question fixes, ~35 duplicate merges, 21 explanations improved, 6 MCQs added; bank check 363 ids unique, 0 out-of-range units/answers; node --check passes).
- [x] **High** Improve AP Biology diagrams, photos, explanations and practice questions (criterion: every AP Bio question has a non-empty `exp`; new or revised figures listed in docs/ap-bio-coverage.md). Progress 2026-12-07: all 149 items have an explanation or sample, now enforced by tools/check.js; thinnest grid-in explanations expanded. Figures: 3 added (docs/ap-bio-coverage.md); verified by check.js and Playwright render.
- [x] **High** Add distractor reasoning to b2-ap-bio-* explanations in js/data/bank2.js (verified 2026-12-07: manual read-through of all 16 b2-ap-bio MCQs, each names the correct letter and why each wrong letter is wrong; answer letters match keys; bank check 382 ids unique, 0 empty AP Bio exp, 0 out-of-range; node --check passes).
- [x] **Medium** Resolve near-duplicate b2-ap-bio-8 and bb-ap-bio-27 (verified 2026-12-07: b2-ap-bio-8 now asks for the chance the first child is a color-blind daughter of a color-blind father and carrier mother (1/4), with distractor reasoning; bb-ap-bio-27 keeps the son case; ids unchanged; check passes).

**Features**
- [x] Per-unit mastery on course dashboard (verified: js/pages.js `R.course` shows accuracy, mastery label and meter per unit).
- [x] **High** Test archive: AP Biology full-length practice exam (verified 2026-12-07: js/data/exams.js, 60 MCQ allocated by CED unit weight plus 6 FRQs, 180 min; started from course page and archive; Playwright run shows 66 questions, 180:00 clock, submit, FRQ grading, score saved to archive, 0 console errors, no overflow at 390px; axe 0 on course, archive and exam in both themes; `node tools/check.js` validates exam ids and section types). Other courses (blocked: on hold until instructed).
- [x] **Medium** Real-length long FRQs for exam 1 (verified 2026-12-07: js/data/bank-bio-frq.js adds two 9-point long FRQs, bio5-ap-bio-0 (photosynthesis light-intensity data, error bars, limiting factors) and bio5-ap-bio-1 (lac operon mutants, catabolite repression); exam 1 now uses them as questions 1–2 plus four short FRQs; each sample answer pre-checks all 9 rubric rows; check and browser checks pass).
- [x] **Medium** Second AP Biology full-length exam with no MCQ overlap (verified 2026-12-07: AP Bio MCQs per unit now [12, 14, 16, 14, 12, 18, 18, 16] = 120 via js/data/bank-bio3.js ("bio6-", 42 MCQs, each explanation names why every wrong choice is wrong); 2 more 9-point long FRQs (bio5-ap-bio-2 beach-mouse predation and Hardy-Weinberg, bio5-ap-bio-3 nitrogen addition and diversity), each sample pre-checks all rubric rows; exam 2 has 60 MCQs with 0 overlap with exam 1; check passes; browser check passes; Playwright run of exam 2: 66 questions, 180:00, scored and archived, 0 errors).
- [x] **Medium** Content review of the 46 new AP Bio items (bio5-, bio6-) by a second reader against the CED (verified 2026-12-07: docs/content-review-2026-12-07.md, 0 errors, 3 explanation fixes and FRQ keyword fixes applied; tools/check.js passes; every sample still pre-checks all 9 rubric rows).
- [ ] **Low** Guide search across all courses (per-guide search exists and passes axe; cross-course search deferred until other courses leave draft).
- [x] **High** Guide navigation for long guides: unit jump, in-guide search, back to top (verified 2026-12-07: Playwright search "chemiosmosis" deep-links and highlights; all 8 units and exam review render; keyboard pass; axe 0 in both themes).
- [x] **High** Practice search, sessions, quizzes, explanations and progress tracking UX (verified 2026-12-07: test flow screenshots; lettered choices, "Your answer"/"Correct answer" labels, explanation blocks, saved presets, guide visit tracking; keyboard pass and axe 0 in both themes).
- [x] **Low** Replace emoji in achievement toasts and shop labels (verified 2026-12-07: toasts are text-only, achievements use ic() icons; avatar emoji kept on purpose as the avatar itself).
- [x] **Low** Mobile header layout (verified 2026-12-07: at 390px the theme toggle sits on the first row beside the logo and the four links fill the second row; one row does not fit at 390 without dropping labels; axe 0, no overflow).
- [x] **Medium** Label SAT while paused (verified 2026-12-07: SAT appears only under "More courses in development" on home, "In development" on guides and "(draft)" in the practice picker).
- [x] **Medium** Report-a-problem destination (verified 2026-12-07: on-device by decision, Privacy & your data lists, copies and deletes reports; Playwright flow, axe 0).

**Bugs**
- [x] **Critical** Favorites with an unknown course id crash the dashboard (`courseById(f.course).name` in `R.dashboard`) (verified 2026-12-07: malformed file import, then dashboard, archive, bookmarks, course, profile and practice visited with 0 errors).
- [x] **High** Practice search: `setSelectionRange(99,99)` moves the caret to the end and every keystroke re-renders (verified 2026-12-07: typing mid-string keeps caret position).
- [x] **Low** `A.retake` renders twice (verified 2026-12-07: Playwright counts 1 `R.test` render per retake from both #/test and an archive review; timer starts; 0 page errors).

**UI/UX**
- [x] **Medium** Consent banner at 390px (verified 2026-12-07: body reserves the banner's height, so the footer ends above the banner when scrolled to the bottom; banner moved after the header in the DOM so it is the next Tab stop after the nav; Enter on "Don't save" removes it and the padding; axe 0).
- [x] **Low** Keep `figures` in js/data/courses.js true (verified 2026-12-07: tools/check.js fails if it differs from the guide's !fig count; tested with a wrong value). The guide loads on demand, so the home page can't count it at runtime.
- [x] **High** Desktop and mobile usability pass on every route (verified 2026-12-07: Playwright sweep of 16 routes at 390 and 1280 in both themes: 0 overflow, 0 page errors, axe 0. Touch targets ≥44px at ≤640px for header, menu, footer, buttons, selects, inputs, guide nav and standalone links; nav and footer ≥44px at all widths. Remaining under 44: inline text links inside sentences and headings, and footer link widths (WCAG 2.2 spacing exception), plus 24px checkboxes inside full-width labels. Desktop keeps 32px small buttons (WCAG 2.2 AA needs 24). Fixed axe scrollable-region-focusable on guide tables).
- [x] **High** Performance check (verified 2026-12-07: Playwright at 390px, 1.6 Mbps, 150 ms latency, 4x CPU slowdown, local server, median of 3: home FCP 420 ms, LCP 2.14 s, 281 KB; AP Bio guide overview FCP 420 ms, LCP 1.89 s, 472 KB; Unit 7 LCP 1.92 s; guide re-render 2 ms; 0 console errors. All under the 2.5 s LCP "good" mark. Re-measure on the real host once chosen).

- [x] **High** Visual redesign and header overlap fix (verified 2026-12-07: generic `header{position:sticky}` also made the guide's `<header class="ghead">` sticky and transparent, so it slid over the site header; now only `body>header` sticks. New design system in css/style.css (tokens, shadows, KPI strip, unit markers, progress rings, callout icons, styled self-tests and tables, sticky test progress bar with timer, score ring, route fade-in and hover transitions, reduced-motion safe); home, course, guide index and guide pages rebuilt; line icon set (`ic()`). Screenshots at 390, 900 and 1280 in both themes; `tools/browser-check.js` passes (axe 0 on 16 routes and 6 states in both themes, no 390px overflow, malformed import); keyboard tab order and focus styles checked; `node tools/check.js` passes).

**Accessibility**
- [x] **Medium** Extend axe runs to unlimited mode, test grading, test review, report dialog, archive detail, full-length exam and the callout-heavy Unit 3 guide page (verified 2026-12-07: tools/browser-check.js, axe 0 in both themes).
- [x] **High** axe 0 violations on every new or changed screen in both themes (verified 2026-12-07: WCAG 2.2 AA axe 0 violations on 16 routes in both themes).

**Security**
- [x] **High** Schema-validate imported progress: `load` only strips characters, so favorites and test configs are not checked (verified 2026-12-07: schema validation of all stored and imported state; malformed import test gives 0 errors on all routes).

**Tech debt**
- [x] **High** Repo-local check script and CI (verified 2026-12-07: `node tools/check.js` runs syntax, bank (ids, units, answers, difficulty, explanations, FRQ rubrics, AP Bio ≥100 and ≥8 MCQ + 1 FRQ per unit) and guide checks (unit headings match courses.js, no backtick or `${`); passes locally; negative test with a bad answer index, misnumbered unit and syntax error fails with exit 1; `.github/workflows/check.yml` runs it on push).
- [x] **Medium** Browser checks script (verified 2026-12-07: `AXE=<path to axe.min.js> node tools/browser-check.js` serves the repo itself, runs axe WCAG 2.2 AA on 16 routes and 6 interactive states in both themes, 390px overflow on 16 routes, and a malformed import followed by every route; all pass in ~60 s. Dev-only: needs Playwright and axe-core, so not in CI).
- [x] **Medium** Split js/app.js into state, economy, grading and renderer modules (criterion: behavior unchanged, smoke and axe pass, no file over ~400 lines). Done 2026-12-07: guides.js, progress.js and game.js split out; app.js 626 → 406 lines (state, economy, grading, practice, test, profile stay; they share private state). Verified: check.js, browser-check (axe 0 both themes), Playwright challenge → archive → review, game toggle, guide search; 0 console errors.
- [ ] **Medium** Republish the preview after each verified change (criterion: preview URL matches the latest commit).
- [x] **Low** Cache parsed guide HTML (verified 2026-12-07: `guideParts` already caches per guide in `gcache`; measured re-render 2 ms).
- [x] **Low** Rename `aiTools()` to `guideLink()` (verified 2026-12-07: `grep aiTools` returns 0; quiz review shows "Review this unit in the guide" links, 0 page errors).
- [x] **Low** Documentation drift in CLAUDE.md structure (verified 2026-12-07: paths match index.html script tags).

### Phase 2a: Accounts (development only; real registration needs owner approval)
- [x] Schema and RLS: profiles and user_state, own-row policies, age_band gate, delete_my_account RPC (verified 2026-12-08: RLS curl tests and account-check.js).
- [x] Client: sign up with neutral age screen (under-13 declined, nothing stored), sign in/out, password recovery, profile name, sync with rev-guarded merge, guest migration prompt, export, delete (verified 2026-12-08: account-check.js 20/20; browser-check unchanged with accounts off).
- [x] Synced accessibility preferences: text size (3 steps) and reduced motion in Appearance (verified 2026-12-08: browser-check incl. 390px overflow at largest text).
- [x] Security review and fixes (verified 2026-12-08: account-check 21/21 incl. a login-CSRF check).
- [ ] (blocked: owner) Hosted Supabase project, email sender, connect-src update, policy rewrite for accounts.

### Phase 2b: AP US History (primary focus; spec docs/apush-plan.md)
- [x] Framework verified: Fall 2026 CED, 105 topics, May 2027 SAQ/LEQ format change (docs/apush-coverage.md, 2026-12-08).
- [x] Infrastructure: on-demand course data loading, HIST schema helpers, stimulus/DOC rendering, rubric self-assessment with guidance, evidence bank (search, filters, saved, collections), unit and course timelines, evidence flashcards, check.js APUSH validation (verified 2026-12-08: check.js and browser-check pass).
- [x] Guides, evidence, MCQ, SAQ, DBQ, LEQ, cards, timelines and 3 full exams for Units 1–9 (verified 2026-12-09: apush-status.js 0 short; 784 MCQ; guide 112k words; check.js, browser-check.js pass).
- [x] Visuals for every content topic incl. 6.6, 6.10, 8.4 (2026-12-09: 105 images placed, each viewed against its caption); skill topics have timeline stimuli and MCQs; coverage matrix 105/105 drafted (tools/apush-coverage.js).
- [x] Chief Joseph 1877 text verified against the 1877 Secretary of War report (2026-12-09).
- [x] Duplicate check at 784 MCQ (2026-12-09): two near-duplicate image items rewritten.
- [ ] (maintenance) Independent accuracy review per unit by a human subject expert; remaining unverified items in docs/apush-unverified-quotes.md.
- [x] MCQs for the enslaved-population chart and checks-and-balances diagram (6 MCQs, stimuli ush4-stimg12, ush3-stimg12; verified 2026-12-09 check.js, apush-quality).
- [x] 8 more image/chart SAQs (18 total; one per unit 2-9 on maps, charts, diagram, cartoon, photo). Verified 2026-12-09: check.js, apush-status.

### Phase 2c: AP Macroeconomics (owner, 2026-12-09; spec docs/macro-plan.md)
- [x] Plan: CED (Fall 2022, checked against the AP Central PDF) units, 42 topics, targets, sources (docs/macro-plan.md).
- [x] Guide: every CED topic >= 400 words, worked examples, graph instructions, self-tests (20.3k words; docs/ap-macro-drafts, built with tools/build-guide.js ap-macro). Verified 2026-12-09: macro-status.js 42/42, browser render.
- [x] Question bank: 300 MCQ/numeric with per-choice explanations, 16 FRQ (4 long, 12 short) with rubrics and model answers; duplicate-checked (1 near-duplicate rewritten). Verified: check.js (schema, ids, key-length <= 40% per unit), macro-status.js 0 short.
- [x] 2 full-length exams (60 MCQ by CED weights + 1 long + 2 short FRQ; tools/build-macro-exams.js). Verified: check.js exams.
- [x] Graph-based stimuli: 8 original SVGs (PPC, supply shift, AD-AS gap, AD shift, money market, loanable funds, Phillips curves, forex for dollars; tools/macro-graphs.js), 19 MCQs that read them, 8 guide figures. Verified 2026-12-09: each graph viewed with coordinates checked against labels; check.js; browser-check.js (axe).
- [x] Macro flashcards: 62 term/formula cards (js/data/macro/cards.js) plus guide self-tests. Verified: check.js, browser render of #/cards/ap-macro.
- [x] Third full exam (tools/build-macro-exams.js, no MCQ overlap across the 3 exams; verified check.js 2026-12-09).
- [x] 6 more graphs (business cycle, inflationary gap, LRAS growth, SRPC shift, loanable funds supply, forex supply) and 14 graph MCQs (verified 2026-12-09: render check, check.js, browser-check).
- [x] Model graphs in FRQ model answers (6 Macro FRQs; new adas-decrease graph; app.js shows q.sg inside the model response). Verified 2026-12-09: check.js, browser-check.
- [x] 13 more graph MCQs, FRQ-style (first items on adas-decrease; multiplier-from-gap, euro-market, bond-price and self-adjustment reasoning). Verified 2026-12-09: check.js, browser-check.
- [ ] Human expert accuracy review (owner).

### Phase 2d: AP Psychology (owner, 2026-12-09; spec docs/psych-plan.md)
- [x] Plan: fall 2024 CED units, 35 topics, exam format, targets, schema (docs/psych-plan.md).
- [x] Guide: every topic >= 400 words, research-method examples, self-tests (docs/ap-psych-drafts; 21,040 words, 35/35 topics; psych-status 0 short, 2026-12-09).
- [x] Bank: 60 MCQ per unit with per-choice explanations; data/study stimuli; AAQ and EBQ per unit with 7-point rubrics (310 MCQ, 79 stimulus/diagram-based, 10 FRQ; check.js passes, 2026-12-09).
- [x] Diagrams (original SVG) as guide figures and MCQ stimuli; flashcards >= 15 per unit (18 diagrams via tools/psych-diagrams.js, rendered and checked; 107 cards, 2026-12-09).
- [x] 2 full-length exams (tools/build-psych-exams.js; 75 MCQ + AAQ + EBQ each, no overlap; browser axe pass, 2026-12-09).
- [x] Third full exam (tools/build-psych-exams.js; exams 1-2 unchanged, no MCQ overlap across 3; check.js, browser-check 2026-12-09).
- [x] 15 data-interpretation MCQs on 5 new original data tables (one per unit: sleep restriction, serial position, reinforcement schedules, bystander group size, depression treatment). Verified 2026-12-09: check.js, browser-check.
- [x] +5 AAQs (varied methods) and +5 EBQs; fourth full exam; guide term scan with 17 additions, 8 MCQs and 8 cards on them (333 MCQ, 20 FRQ, 115 cards, 4 exams). Verified 2026-12-09: check.js (builder match, blurb counts), psych-status, browser-check.
- [ ] Human expert review (owner).
- [x] APUSH Columbus excerpt: labeled paraphrase (2026-12-09; exact translation unverifiable from this network). Verified: check.js.

### Phase 2e: Visual refinement (owner, 2026-12-09; start at the next weekly usage reset)
- [ ] /unslop audit of every route at 1280 and 390, then fixes in DESIGN.md order: type, spacing, navigation, layout, hierarchy, color and themes.
- [ ] Dashboards, course pages, guides, quizzes and progress views redesigned and verified on rendered pages.
- [ ] Educational visuals upgraded (diagrams, charts, maps, interactive figures); consistent across courses.
- [ ] Mobile responsiveness and theme consistency verified (browser-check, axe, contrast).

### Phase 2f: AP Statistics rebuild (owner, 2026-12-09; spec docs/stats-plan.md)
- [x] Plan: revised CED (effective fall 2026), 5 units, 55 topics, exam format, targets, schema (docs/stats-plan.md; topic list read from the CED PDF 2026-12-10).
- [x] Data scaffold: js/data/stats/core.js, courses.js units and files, old 9-unit items retired (ids kept), tools/stats-status.js, check.js rules.
- [x] Guide: 55 topics, worked examples, self-tests (docs/ap-stats-drafts). Verified 2026-12-10: guide-lint 0 errors; worked numbers script-checked.
- [x] Bank: >= 40 MCQ per unit with per-choice explanations, 2 sets of 3; >= 8 FRQs (10-point rubrics).
- [x] Diagrams (original SVG) and flashcards >= 15 per unit. Done 2026-12-10: 9 SVGs (tools/stats-diagrams.js), 86 cards; stats-status 0 short.
- [x] 2 full exams (42 MCQ + 4 FRQ). tools/build-stats-exams.js; check.js enforces the builder match.
- [ ] Human expert review (owner).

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
- [x] **High** Review gamification (Sparks, streak pressure, shop, daily challenge, bot leaderboard) for minors and dark patterns (verified 2026-12-07: docs/gamification-review.md lists 9 findings with fixes, read against js/app.js ACH, SHOP, POWER, earn and R.leaderboard; no real money or random rewards found).
- [x] **High** Remove the streak multiplier, the Streak Freeze and the streak achievements (verified 2026-12-07: default chosen per CLAUDE.md, logged in PROGRESS.md; browser-check axe 0; Playwright shows no freeze in shop).
- [x] **Medium** Add a "Game features" setting, default on (verified 2026-12-07: Playwright with it off hides nav links, shop, leaderboard, achievements and toasts; toggling back restores them; 0 console errors).
- [x] **Medium** Make the bot leaderboard opt-in or remove it (verified 2026-12-07: kept behind the Game features toggle, bots labeled "(practice bot)").
- [x] **Low** Gamification findings 5–7 partly applied (verified 2026-12-07: "Treat Yourself", "Saver" and "Explorer" removed; "Renaissance" now means practicing every unit of a ready course; "Grinder" renamed "Steady Learner" with stored titles migrated; achievement count ignores retired keys; Playwright shows 0/16 and no retired names, 0 errors; axe 0 on 16 routes). The run bonus stays until the streak decision.

**Security**
- [x] **Critical** Remove CSP `'unsafe-inline'` from `script-src` by moving inline handlers to delegated listeners (verified 2026-12-07: grep for inline handlers returns 0; `_headers` and meta CSP have `script-src 'self'`; Playwright with the CSP header injected exercised consent, skip link, practice config, test answer/grade/rubric, archive retake, unlimited, guide search/goto/unit select, back to top, shop equip, rename, export/import, reset dialog, keyboard Enter: 0 CSP violations, 0 page errors; all 47 action names resolve. axe not re-run, no axe-core offline in this session; markup change is attributes only).
- [x] **Medium** Re-run axe on all routes in both themes after the delegated-listener change (verified 2026-12-07: tools/browser-check.js, 16 routes and 6 states, axe 0).
- [ ] **High** Apply `_headers` on the chosen host, or port them (criterion: headers present on every route).

**Accessibility**
- [x] **High** Keyboard-only walkthrough of practice → test → submit (verified 2026-12-07: Playwright Tab/Enter/Space script; skip link first, visible focus rings; fixed focus loss on every answer re-render and after Submit).
- [ ] **High** Test with real screen readers: NVDA, VoiceOver and TalkBack on home, practice, test, unlimited and guide pages (criterion: written results per reader, no blocking issues).

**Deployment**
- [ ] **Critical** Choose hosting, serve HTTPS only, and confirm the access-log policy (criterion: HTTP redirects to HTTPS; log retention stated on the privacy page).
- [x] **Medium** Remove "Prototype" wording from the footer disclaimer and home (verified 2026-12-07: grep returns 0).
- [ ] **Medium** Republish the preview after each release candidate (criterion: preview URL matches the release commit).

**Content**
- [x] **High** Each draft course is either reviewed to ready or stays labeled draft (criterion: course status matches review record). (verified 2026-12-07: courses.js sets every non-AP-Bio course to draft; practice list and home show "(draft)" / "In development")

### Phase 4: Future improvements
- Goal: growth after launch.
- Dependencies: Phase 3 launched. Accounts, sync or analytics require the COPPA, GDPR and CCPA reviews in docs/LAUNCH_CHECKLIST.md first.
- Exit criteria: each item below either done with its criterion met or rejected with a reason recorded here.

- [ ] **Medium** Reactivate SAT: SAT Math and SAT Reading & Writing guides ≥20k words and ≥100 questions each (criterion: status ready after review). (blocked: SAT paused per CLAUDE.md)
- [x] **Low** Triage feature ideas in SCIOLY_NOTES.md (verified 2026-12-07: Triage section added; guide review date shipped).
- [x] **Low** Per-unit links to official released AP Biology FRQs on the course page (2023–2025 PDFs on AP Central, mapped by reading each question; verified 2026-12-07: PDFs return 200, axe passes). Update the map when AP Central drops 2023.
- [ ] **Low** Accounts or cloud sync (blocked: COPPA, GDPR, FERPA reviews; no backend today).
- [ ] **Low** Analytics (blocked: privacy stance; CCPA recheck).
- [ ] **Low** Monetization (blocked: pricing, billing, renewal and refund disclosures must be written first).

**Future course order** (on hold until instructed; AP Biology is the template)
1. AP United States History
2. AP Macroeconomics
3. AP Microeconomics (not yet in catalog)
4. AP Psychology
5. AP Statistics
6. AP Seminar (not yet in catalog)
7. Others: TBD

## 5. Done
- 2026-12-07: Distractor reasoning for all b2-ap-bio MCQ explanations.
- 2026-12-07: CSP `script-src` without `'unsafe-inline'` via delegated listeners (verified by Playwright flows under injected CSP).
- 2026-12-07: AP Biology bank expanded to 103 (js/data/bank-bio2.js).
- 2026-12-07: PolyFive rebrand and DESIGN.md visual identity (verified by screenshots and browser scan).
- 2026-12-07: Import crash, practice search caret and schema validation of imported state fixed (verified by malformed import and caret tests).
- 2026-12-07: AP Biology audit of 8 units (accuracy fixes, duplicate merges, 6 MCQs added; bank check passes).
- 2026-12-07: Guide navigation (unit pages, overview, exam review, search with deep links, back to top) and practice/quiz UX (verified by Playwright flows).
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
