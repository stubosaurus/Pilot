# Handoff (temporary state; permanent rules are in CLAUDE.md)

- Branch: claude/determined-pascal-32w6xk (canonical). Follow CLAUDE.md Session startup.
- Status source of truth: `node tools/apush-status.js` (per-unit counts vs docs/apush-plan.md targets) and `node tools/apush-quality.js` (answer-length bias).
- Open APUSH work, in priority order:
  1. DONE 2026-12-08: answer-length bias fixed (key longest 94% -> 24%; check.js now fails a unit over 40% or any key >1.5x the longest distractor). Edit tool: tools/apush-mcq-edit.js.
  2. DONE 2026-12-08: all per-unit targets met (apush-status: 0 short; 457 MCQ, 109 extra cards).
  3. DONE 2026-12-08: quotation verification of all DBQ docs and high-risk stimuli (WebSearch; 8+ errors fixed; status in docs/apush-unverified-quotes.md). Evidence date audit: no errors.
  4. DONE 2026-12-08: guide depth. Every APUSH topic now >= 500 words (u4 and u6 expanded; guide 101k words). Rebuild with tools/build-guide.js apush.
  5. DONE 2026-12-08: 50 verified public-domain/CC images + 4 original SVG charts across units 1-9, inline in guides, evidence and timelines; 24 image/chart MCQs; credits in img/apush/CREDITS.md. Pipeline: `IMG_CACHE=<dir> python3 tools/apush-images.py fetch|meta|place`, `node tools/apush-charts.js` (always run meta after fetch). Preview republished (version 1796773538-0d05).
  6. Next: image-based SAQs, more maps (territorial acquisitions, colonial regions; original SVG if no verified PD map), Unit 1 and 9 visuals. LOC/NARA blocked; Commons API rate-limited (use raw wikitext, 3s pacing).
- Owner-only: deploy, Supabase project, legal review, paid services, fast-forwarding main.
