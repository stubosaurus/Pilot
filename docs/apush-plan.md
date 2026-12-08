# APUSH build plan and authoring spec

Owner directive (2026-12-08): make AP U.S. History comprehensive enough to be a student's primary exam-prep resource. AP Biology is the minimum bar. Accounts are on hold (code kept, off). Every agent working on APUSH reads this file and CLAUDE.md first.

## Targets (initial minimums, not caps; quality over count)
| Content | Target | Per unit (U1 / U2 / U3–U8 / U9) |
|---|---:|---|
| Unit study guides | 9 | every CED topic as a `##` section |
| CED topic coverage | 100% | tracked in docs/apush-coverage.md |
| Original MCQs | 360–540 | 40 / 45 / 55 / 40 (≈455) |
| SAQs | 45–60 | 5 / 6 / 6 / 5 (≈52) |
| DBQs | 12–18 | 0 / 0 / 2 (+1 in U4, U7) / 0 (≈14; the Fall 2026 CED puts the DBQ in 1754–1980) |
| LEQs | 27–36 | 3 / 3 / 4 / 3 (≈33) |
| Full-length exams | 3–5 | built from the bank, no overlap |
| Flashcards | 400–600 | evidence entries plus 10–15 extra cards per unit |
| Timelines | all 9 units + course-wide | generated from dated evidence entries |
| Evidence bank | all 9 units | 40–60 entries per unit (U1, U9 ≈ 35) |

## Sources and copyright
- Order of authority: College Board CED and released exam materials > OpenStax U.S. History (CC BY 4.0) > Library of Congress, National Archives, Smithsonian, university and scholarly sources > AMSCO 2022 (owner-supplied PDF, reference only: check coverage and facts, never copy its text, questions or images; PDF page = printed page + 58, read only needed pages).
- Write original explanations. Short quotations from public-domain primary sources (pre-1929 US publications, US government works) are fine and must be exact, with author, title, date. Do not invent quotations; if unsure of exact wording, paraphrase and label it "paraphrased".
- Images: public domain or openly licensed only (LOC "no known restrictions", NARA, US government, Wikimedia Commons PD/CC BY/CC BY-SA), or original SVGs. Every image needs credit, license and source URL in `img/apush/CREDITS.md` and in the stimulus `credit`.
- Distinguish facts from interpretations ("historians such as … argue"; "one interpretation holds"). Present contested interpretations fairly.

## Files and ownership (one owner per file; agents never edit another unit's files)
- `js/data/apush/core.js`: helpers and code lists (lead only).
- `js/data/apush/u{N}-evidence.js`: `HIST.ev(...)` and `HIST.card(...)` for unit N.
- `js/data/apush/u{N}-mcq.js`: `HIST.stim(...)` and `HIST.mcq(...)` for unit N.
- `js/data/apush/u{N}-frq.js`: `HIST.stim(...)` and `HIST.frq(...)` (SAQ, DBQ, LEQ) for unit N.
- Guide text: content agents write `docs/apush-drafts/u{N}.md`; the lead merges into `js/guides/apush.js`.
- Images: `img/apush/u{N}-*.svg|jpg|png`.
Each file is a plain script: `(function () { const H = window.HIST; ... })();`. No backticks or `${` in any text (guides are String.raw template literals). Use straight ASCII quotes in JS strings; escape `'` as `\'` or use double-quoted strings.

## Codes
- Units: `u: 1..9` (1-based when authoring).
- Topic `t`: CED topic number as a string, e.g. `'3.7'` (official list in docs/apush-coverage.md).
- Themes `th`: NAT, WXT, GEO, MIG, PCE, WOR, ARC, SOC.
- Skill `sk`: dev, src, claim, ctx, conn, arg, or reasoning process comp, cause, cc.
- Difficulty `d`: 1 accessible, 2 exam-typical (most items), 3 hard.
- Ids: questions `ush{N}-m001`, `ush{N}-s01` (SAQ), `ush{N}-d01` (DBQ), `ush{N}-l01` (LEQ); stimuli `ush{N}-st01`; evidence `ev-{slug}` (globally unique, e.g. `ev-bacons-rebellion`); cards `ush{N}-c01`. Never renumber.

## Schemas (see js/data/apush/core.js)
```
H.stim({ id, kind: 'text'|'image'|'table', title, text, rows (table: first row = headers), img: 'img/apush/...', alt, credit: 'Author, Title, date. Source/collection. License.', url })
H.mcq({ id, u, t, sk, th: [], d, s: stimulusId, q, ch: [4 choices], a: 0-3, why: [4 reasons, one per choice], src: ['ev-…' or citation] })
H.frq({ id, kind: 'saq'|'dbq'|'leq', u, t, sk, th, d, s, docs: [7 stimulus ids for DBQ], q, rubric: [[points, criterion, guidance with acceptable examples]], sample, notes })
H.ev({ id, u, t: [topics], sk: ['cause'|'comp'|'cc' reasoning it suits], type, name, date: 'display date', y: sortYear, y2, def, ctx, sig, causes, effects, th: [], rel: [ev ids], use: 'how it supports an SAQ/DBQ/LEQ argument', essays: ['prompt tags'], src: [{ t: 'title', url }] })
H.card({ id, u, t, f: 'front', b: 'back' })
```
Evidence `type`: event, person, law, court, movement, economic, social, war, diplomacy, reform, institution, source, idea, place.

## Quality rules
MCQs
- APUSH style: nearly all items are in sets of 2–4 on one stimulus (passage, secondary-source excerpt, image, map, cartoon, chart). Questions test reasoning (context, causation, comparison, continuity/change, sourcing, interpretation), not isolated dates.
- Four plausible choices, exactly one defensible answer; distractors are real historical developments that are wrong for this question. Similar length; no "all of the above"; balance correct positions A–D.
- `why[k]` explains why each choice is right or wrong (≥ 1 full sentence each).
SAQ (3 points: a, b, c, 1 point each). From May 2027 every SAQ has a source (docs/apush-coverage.md): per unit write about one third each of type 1 (secondary text, often two historians' interpretations), type 2 (primary text) and type 3 (non-text: image, map, cartoon, chart). Set `notes` to start with 'Type 1', 'Type 2' or 'Type 3'. Rubric guidance lists several acceptable examples. `sample` answers all parts; `notes` give common mistakes and why responses would or would not earn points.
DBQ (7 points, current rubric): thesis 1, contextualization 1, evidence from documents 2 (content of 3 docs; supports argument with 4), evidence beyond documents 1, analysis and reasoning 2 (sourcing of 2 docs; complex understanding). Seven authentic documents with exact attribution. Rubric rows one point each. `sample` is a full annotated model essay (mark where each point is earned in [brackets]); `notes` hold a planning outline and common mistakes.
LEQ (6 points): thesis 1, contextualization 1, evidence 2 (specific examples; supports argument), analysis and reasoning 2 (historical reasoning; complex understanding). From May 2027 the exam has one required, broad LEQ spanning about half the course with a short orienting statement. Per unit write: 2 unit-focused practice prompts (comparison, causation or CCOT) and 1–2 exam-style broad prompts that begin in that unit and span several periods (state the range in the prompt). `sample` full model essay with [point] annotations; `notes` give an alternative thesis/approach, an outline, common weaknesses.
Rubric guidance is for self-assessment; nothing is auto-scored.

Guides (`docs/apush-drafts/u{N}.md`)
- Start with `# Unit N — Period N: years` then one `## N.M Official topic title` per CED topic, in order. Use `###` for subsections.
- Each topic: context, key developments (political, economic, social, cultural, geographic, diplomatic as relevant), people/laws/cases, causes and effects, connections to other periods and themes, misconceptions (`> [!warn]`), exam tips (`> [!tip]`), evidence students can use in essays, an end-of-topic summary (`> [!key] Summary`), and 2–4 self-tests (`??? Q` then `: A`).
- Tables with `|` for comparisons; figures with `!fig apush/file.svg | caption with credit` (only if the file exists).
- Link evidence entries inline with `[[ev-id]]` (renders as a link to the evidence bank). Every entry you create should be linked from at least one topic.
- Depth: AP-relevant, roughly 500–900 words per topic. Accurate, original, no textbook paraphrase.

## Verification
- `node tools/check.js` validates schema, references, duplicates, point totals, document counts, image files, answer balance.
- Content reviewers check facts, dates, quotations and attributions against the sources above and report; the lead applies fixes. Record status in docs/apush-coverage.md.
