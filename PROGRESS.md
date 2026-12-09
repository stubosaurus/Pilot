# Progress log

Completed work, current tasks, known issues and decisions. The backlog lives in ROADMAP.md.

## Completed (newest first)
- [x] 2026-12-09: 12 primary-source stimuli converted from summaries to exact public-domain excerpts (Requerimiento, Tordesillas, Proclamation 1763, Northwest Ordinance, Sedition Act + Kentucky Resolution, Jackson 1832, Jefferson to Holmes, South Carolina 1860, Mississippi 1865 act, Dawes, Schenck, Zenger); dependent MCQs adjusted. 202 implausible MCQ distractors rewritten; fixed ush5-m037 mismatched explanation. Verified: check.js, browser-check.js, fragment-level quote script (scratchpad vq.py).
- [x] 2026-12-09: 64 more image stimuli and 128 image MCQs across Units 1-9 (655 MCQ); every photo/print is now a stimulus; distractors rebalanced in Units 6-8 (key-longest 33%). Verified: check.js, browser-check.js with axe, duplicate checks (ids and normalized stems) at 527, 575 and 625: 0 duplicates.
- 2026-12-09 APUSH visuals round 2: +46 verified images (maps, cartoons, posters, photos), foreign-born chart, checks-and-balances diagram, 10 image SAQs, 8 image MCQs. Each image viewed against its caption; fixed mislabeled files (1898 pamphlet, not 1598 de Bry; segregationist pamphlet rejected). Verified: check.js, browser-check.js (axe).
- 2026-12-08 APUSH visuals: 50 individually license-checked Commons images (PD/CC; creator, date, source, license in img/apush/CREDITS.md) + 4 original SVG data charts; inline guide figures with captions and credits, evidence/timeline figures, 24 image/chart MCQs. Removed orphan u8-silent-spring.jpg (suspect license). Verified: check.js, browser-check.js (axe), screenshots; preview republished.
- 2026-12-08 Guide depth: 23 short topics in Units 4 and 6 expanded to the plan's 500-word minimum (analysis, exam angle, key terms; evidence links valid). Verified: check.js, browser-check.js, per-topic word count.
- 2026-12-08 Quote verification (WebSearch): u4/u7/u8 DBQ quotations checked; fixed Cherokee 1830 attribution, Frelinghuysen date, Marshall punctuation, LBJ transcript, Leonard (wording, 1775, Massachusetts Gazette); softened Southern Manifesto and Tonkin House counts; las Casas modern-translation text replaced with paraphrase. Verified: check.js. Status in docs/apush-unverified-quotes.md.
- 2026-12-08: Text size and reduced-motion preferences (synced with state); security review of accounts with all findings fixed (account-check 21/21).
- 2026-12-08: Accounts (dev only): Supabase schema with RLS, js/account.js (sign up/in/out, recovery, profile, sync with merge, migration, export, delete), dev backend stand-in, tools/account-check.js 20/20 passing; browser-check passes with accounts off.
- 2026-12-08: Independent guide accuracy review, all 8 units (7 findings applied: stable vs radioactive tracers, ETC water count, positive-feedback stimulus, missing Investigation 12 fruit fly behavior, uncut plasmid bands, Turner wording, diagram count 39); all guide calculations rechecked correct. Preview republished at commit with these fixes (fonts via Google Fonts in the preview copy only). Verified: check.js; published guide sha matches repo.
- 2026-12-07: Flashcards per guide unit (#/cards/<id>?u=N) from the 136 self-check Q&As; code-review fixes (import dedupe for miss/bookmarks, FRQ ids dropped from miss, unanswered test items not added to miss, released-links guard + check, dead CSS and equipped.avatar removed, equipped title now shown on the leaderboard). Verified: Playwright (deck run 15 cards, focus moves to Got it; import dedupe; blank quiz adds 0), check.js, browser-check (17 routes).
- 2026-12-07: Review mistakes: auto-graded misses are kept (max 200) until answered correctly; Progress page card retries up to 20; privacy/storage pages list it (and the shop/appearance wording now matches the redesign). Verified: Playwright (10 wrong → 10 listed → retry all correct → 0, no page errors), check.js, browser-check.
- 2026-12-07: Full-length exam 3 (60 MCQ by CED weights from items in no other exam, 6 FRQs in exam order: long, long graph, investigation, conceptual, model, data); 2 lead-written MCQs (enhancer, balancing selection); check.js rejects MCQs shared between exams. Verified: check.js, browser-check, Playwright start of exam 3 (66 questions, no page errors).
- 2026-12-07: AP Bio bank 155 → 225: 64 MCQs (bank-bio4/5, 8 per unit) and 6 FRQs (bank-bio-frq2), written by agents, independently reviewed (all MCQ keys and math rechecked; 1 explanation error, 3 wording, 1 duplicate scenario and FRQ keyword fixes applied); per-unit released FRQ links (2023–2025); check.js now requires every FRQ sample to earn every rubric row and ≥20 MCQ, ≥2 FRQ per unit. Verified: check.js, browser-check.
- 2026-12-07: Second-reader review b applied (2 keyword errors, keyword and wording fixes on bio5-ap-bio-4 to -8, guide mRNA line rewritten); guide renderer moved to js/guides.js. Verified: check.js, false-positive keyword tests, browser-check.
- 2026-12-07: 2019–2022 released FRQ review; 6 guide gap fills; 2 new short FRQs (respiration vehicle-control, mitochondrial pedigree); 3 new figures (nucleic acid, membrane transport, Calvin cycle). Verified: check.js, browser-check, sample pre-check.
- 2026-12-07: Question reports section on Privacy & your data (list, copy, delete); docs/DEPLOY.md (hosting recommendation); archive and dashboard design pass. Verified: browser-check, Playwright report flow with axe 0.
- 2026-12-07: Second-reader content review of 46 AP Bio items applied (docs/content-review-2026-12-07.md). Gamification defaults applied with a Game features toggle. Verified: tools/check.js, sample keyword pre-check, Playwright toggle test.
- 2026-12-07: Visual redesign (tokens, KPI strip, unit markers, rings, callout icons, sticky test bar) and fix for the guide header overlapping the site header. Verified: browser-check, screenshots at 390/900/1280 in both themes.
- 2026-12-07: AP Biology bank to 149 questions (120 MCQ, ≥2× exam allocation per unit); 4 long 9-point FRQs; full-length exams 1 and 2 (no MCQ overlap). Verified: tools/check.js, Playwright exam runs.
- 2026-12-07: tools/check.js (CI) and tools/browser-check.js; usability pass (44px mobile targets), consent banner spacing, performance measured (LCP under 2.2 s on throttled mobile).
- 2026-12-07: Gamification review (docs/gamification-review.md); retired spending and course-count achievements.
- Earlier: AP Biology guide (8 units, ~31k words, 52 figures), rebrand to PolyFive, accessibility (axe 0), schema-validated import.

## In progress
- See ROADMAP.md "Recommended next steps".

## Known issues
- Launch blockers in docs/LAUNCH_CHECKLIST.md (operator details, legal review, hosting) need the owner.

## Tooling notes (moved from HANDOFF.md, 2026-12-09)
- APUSH images: `IMG_CACHE=<dir> python3 tools/apush-images.py search|fetch|meta|place` (always run meta after fetch; manifest tools/apush-images.json); charts `node tools/apush-charts.js`; coverage `node tools/apush-coverage.js`; MCQ edits tools/apush-mcq-edit.js.
- Source hosts allowed in the cloud environment: en.wikisource.org (rate-limited; space requests), archive.org (use /stream/ID/ID_djvu.txt; /download redirects to a blocked host), avalon.law.yale.edu; founders.archives.gov returns 202 without content. Do not spoof user agents.

## Decisions (defaults chosen without the owner; revisit if needed)
- 2026-12-09 (owner): Claude Code and Codex share the project. Shared rules in AGENTS.md (CLAUDE.md imports it); integration branch claude/determined-pascal-32w6xk; Codex works on codex/<task> branches; tasks are claimed in the HANDOFF.md Task board before editing; merges only, no force-push or reset.
- 2026-12-09 (owner): keep adding practice questions wherever useful; run duplicate checks only after large milestones (every ~50 new questions), not after each batch.
- 2026-12-09 (owner): keep working autonomously on APUSH; once APUSH is judged finished, begin AP Macroeconomics (lifts the hold on that one course only; others stay on hold).
- 2026-12-09: APUSH judged content-complete (apush-status 0 short; coverage matrix 105/105; all images viewed; checks pass). Remaining APUSH work is maintenance (human expert review, more image SAQs). AP Macroeconomics started per the owner decision above.
- 2026-12-09: AP Macroeconomics plan targets met: CED topic guide (42 topics, 20.3k words), 300 MCQ/numeric, 16 FRQ, 2 full exams. Verified with check.js, macro-status.js, browser-check.js and a guide screenshot. Old draft macro questions are retired (kept for bookmarks), as with APUSH.
- 2026-12-09 (owner asked; lead decided): primary-source stimuli use exact original excerpts (public-domain text or translation, checked against the source, URL in credit), as on the AP exam; sourcing and point-of-view questions need the author's own words. Summaries stay only for copyrighted secondary interpretations (labeled paraphrase), data sets and multi-event overviews. 93 stimuli are currently labeled summarized/summary. Network: owner environment now allows en.wikisource.org, archive.org, avalon.law.yale.edu, founders.archives.gov; fetching from this session was blocked by the auto-mode check and needs owner permission.
- 2026-12-08: Copyrighted stimuli (King 1963, Friedan, Carson, Churchill 1946, Obama 2008, Contract with America, America First 1940) are labeled paraphrases with at most one short quoted phrase, per docs/apush-plan.md (quote only public-domain texts). The earlier "short quotation for educational use" approach and a false public-domain claim for Churchill were removed. Owner may choose a fair-use policy instead.
- 2026-12-08: Accounts use Supabase (free tier, established auth, Postgres RLS) via plain fetch to its REST APIs; no SDK, so no runtime dependency. The whole state blob syncs as one jsonb row with a revision number; conflicts merge (max for numbers, union for lists, local wins for settings).
- 2026-12-08: The dev backend is a self-written Node stand-in on real Postgres, because the official Supabase containers and binaries could not be used in this environment. Hosted Supabase verification is pending the owner.
- 2026-12-08: Age screen asks birth month and year, stores only `age_band = 13plus`, and declines under-13 without storing anything. Parental consent is deferred.
- 2026-12-08: Signing out clears the local copy (shared-device privacy); the session token is stored only if the user allowed saving on the device.
- 2026-12-07: Kept the Asp→Glu prediction in FRQ bio9-ap-bio-1 despite the similar MCQ bio7-ap-bio-3: the FRQ tests a structural ionic bond away from the active site, the MCQ tests active-site catalysis.
- 2026-12-07: Redesign: themes are free (12 OKLCH palettes x light/dark in an Appearance dialog); shop themes and emoji avatars removed (shop sells titles); self-hosted Atkinson Hyperlegible Next/Mono (OFL) replace the system stack. Verified: browser-check (axe 16 routes both modes, contrast sweep 12 palettes x 2 modes x 4 routes, 390px overflow, focus) passes.
- 2026-12-07: Report-a-problem destination: reports stay on-device; students copy them from Privacy & your data and send them via the contact on the About page. No server, form service or email collection.
- 2026-12-07: Recommended host: Cloudflare Pages (applies _headers). Deploying stays with the owner.
- 2026-12-07: Gamification: streak multiplier, Streak Freeze and streak achievements removed; Game features toggle (default on) hides Sparks, shop, leaderboard, achievements and toasts; bot leaderboard kept behind it; avatar emoji kept as avatars (superseded: avatars removed in the redesign).
- 2026-12-07: Skills, agents and commands from worldflowai/everything-claude-code live in .claude/ and in the Pilot environment's setup script. Hooks, rules and MCP configs from that repo were not installed.

## 2026-12-08 APUSH resumed
- Added js/data/bank-apush.js: 40 original CED-aligned MCQs (answer positions rotated at load, explanation letters remapped) + 1 SAQ + 1 LEQ. Verified: node tools/check.js passes. Not yet browser-checked.
- Next: expand APUSH guide (6.9k words, target 20k), more MCQs/SAQ/DBQ per unit (≥12 MCQ each), exam list.

## 2026-12-08 sync + LEQs
- Merged peaceful-gauss (APUSH drafts, 500 evidence, 424 MCQ, 54 SAQ, 10 DBQ) into determined-pascal; all other branches were already ancestors. Removed my 103-MCQ draft banks (core.js retires legacy apush items). Trimmed project agents/skills/commands (agent descriptions 2290->265 chars, skills 1938->1057, commands 531->74); CLAUDE.md gained session startup. Added 27 LEQs; check.js passes. Browser/axe not re-run.
- Added 2 Unit 8 DBQs (12 total). Verified 2026-12-08: node tools/check.js and tools/browser-check.js (axe both themes, overflow 390, import, keyboard) all pass.
- 2026-12-08: APUSH targets met at minimum: 424 MCQ, 54 SAQ, 14 DBQ, 33 LEQ, 3 exams, 500 evidence + 69 cards. check.js and browser-check.js pass. Accuracy audit still pending; DBQ quotes were written from memory of public-domain/government texts and should be verified against the source before launch.

## 2026-12-08 governance audit and correction
- Correction: earlier report said APUSH targets were "met". Per-unit audit (tools/apush-status.js) shows 73 items short (33 MCQ in U3/U5-U8, 40 extra cards in U3/U5/U7/U8). Quality audit (tools/apush-quality.js, found untracked from an interrupted turn, kept) shows the key is the longest choice in 400/424 MCQs: a test-wiseness flaw.
- CLAUDE.md consolidated (permanent rules: owner name, priorities, approval list, startup, truthfulness, single Haiku explorer, docs roles); HANDOFF.md reduced to temporary state. Removed project-manager agent and setup-pm command (irrelevant); settings.json also denies Explore and project-manager.
- Decision: fix answer-length bias before adding MCQs, since it affects every existing item.
- Answer-length bias fixed in all 9 units by rewriting distractors (plausible, still wrong) and trimming keys; key longest 400/424 -> 100/424 (24%), key shortest rare. Verified: tools/apush-quality.js, check.js (new gate), browser-check.js pass. Explanations (why[]) were not changed; edits kept each choice's meaning.
- Added 33 MCQs (U3/U5-U8 to 55 each; topics with zero coverage now covered) and 40 comparison flashcards (U3/U5/U7/U8). apush-status: 0 short of targets. Verified: check.js, browser-check.js.
