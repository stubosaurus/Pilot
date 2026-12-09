# Handoff (temporary state; permanent rules are in CLAUDE.md)

- Branch: claude/determined-pascal-32w6xk (canonical). Follow CLAUDE.md Session startup.
- Status source of truth: `node tools/apush-status.js` (per-unit counts vs docs/apush-plan.md targets) and `node tools/apush-quality.js` (answer-length bias).
- Open APUSH work, in priority order:
  1. DONE 2026-12-08: answer-length bias fixed (key longest 94% -> 24%; check.js now fails a unit over 40% or any key >1.5x the longest distractor). Edit tool: tools/apush-mcq-edit.js.
  2. DONE 2026-12-08: all per-unit targets met (apush-status: 0 short; 457 MCQ, 109 extra cards).
  3. DONE 2026-12-08: quotation verification of all DBQ docs and high-risk stimuli (WebSearch; 8+ errors fixed; status in docs/apush-unverified-quotes.md). Evidence date audit: no errors.
  4. DONE 2026-12-08: guide depth. Every APUSH topic now >= 500 words (u4 and u6 expanded; guide 101k words). Rebuild with tools/build-guide.js apush.
  5. DONE 2026-12-08: 50 verified public-domain/CC images + 4 original SVG charts across units 1-9, inline in guides, evidence and timelines; 24 image/chart MCQs; credits in img/apush/CREDITS.md. Pipeline: `IMG_CACHE=<dir> python3 tools/apush-images.py fetch|meta|place`, `node tools/apush-charts.js` (always run meta after fetch). Preview republished (version 1796773538-0d05).
  6. DONE 2026-12-09: 96 verified images + 5 SVG charts + 1 SVG diagram (checks and balances); 10 image/chart SAQs (js/data/apush/saq-img.js), 32 image MCQs; maps: thirteen colonies, 1755 claims, Northwest Territory, territorial acquisitions, Mexican War, 1800 election. Every non-thinking-skill CED topic has a visual except 6.10 and 8.4. Pipeline fix: transparent PNG/SVG now on white.
  7. DONE 2026-12-09: quote audit batches 6-8 (about 60 more stimuli checked; fixed spliced Turner sentence, Clinton omission, O'Sullivan misattribution, Wilson order). Remaining list in docs/apush-unverified-quotes.md.
  7b. DONE 2026-12-09: 39 more image stimuli + 78 image MCQs (575 MCQ total, 331 stimuli); duplicate checks passed at 527 and 575; preview republished (1796780182-4306).
  8. Next: image MCQs for the ~25 images still without a stimulus (u2-pocahontas, u3-declaration, u4-erie-canal, u5-harvest-death, u6-golden-spike, u7-uncle-sam, u7-dust-storm, u7-we-can-do-it, u7-suffrage-map, u8-march-washington, u8-vietnam-huey, u9-reagan-gorbachev, u9-nafta, etc.); more SAQs; duplicate check every ~50 new questions; review quoted phrases inside "summarized" stimuli; visuals for 6.10 and 8.4. Blocked hosts: LOC, NARA, FRED, CDC; Commons API rate-limited (raw wikitext, 3s pacing; fetch ~10 min, run in background).
- Owner-only: deploy, Supabase project, legal review, paid services, fast-forwarding main.
