# Content review: bank-bio3.js (bio6-) and bank-bio-frq.js (bio5-), 2026-12-07

Second-reader review of 42 MCQs (`bio6-ap-bio-0` to `bio6-ap-bio-41`) and 4 long FRQs (`bio5-ap-bio-0` to `bio5-ap-bio-3`).
Checked: science against college-level biology and the AP Biology CED, answer key, every distractor explanation, arithmetic, unit placement, wording, and (FRQs) rubric/sample agreement and auto-check keywords.

Note on FRQ keywords: `autoCheck` in js/app.js (line 88) marks a rubric row if the whole response, lowercased, contains any one keyword. A keyword that also appears in a correct answer to a different part, or in a wrong answer, will pre-check the row. Rows below are flagged only where that happens with a typical correct or typical wrong response.

All answer keys are correct. No item has wrong science or a wrong key. All arithmetic in stems, keys and samples checks out (dN/dt = 40; NPP = 3,000; Simpson 0.75 and 0.27; Ψs = −4.95 bar; ΔG = −16; χ² = 1.33; 2²³ ≈ 8.4 million; 0.068; 1,000/60 ≈ 17; 38/12 ≈ 3.2; 2pq = 0.32; 86.7 percent; all ±2 SE intervals). Unit placements are all correct.

| id | severity | problem | exact suggested replacement text |
|---|---|---|---|
| bio6-ap-bio-9 | fix | Explanation for (B) is wrong: N / r = 1,000 / 0.04 = 25,000, not 25. The value 25 is 1 / r. | Replace `25 (B) comes from dividing N by r instead of multiplying.` with `25 (B) is 1 ÷ r, which is not a population growth rate.` |
| bio6-ap-bio-17 | fix | Explanation for (C) is wrong: after two rounds, conservative replication predicts 1 heavy and 3 light molecules (one-quarter heavy, three-quarters light), not half and half. Half heavy, half light is the conservative prediction after one round. | Replace `Half heavy, half light (C) is what conservative replication predicts.` with `Half heavy, half light (C) is what conservative replication predicts after one round; after two rounds it predicts one-quarter heavy and three-quarters light, and no hybrid DNA.` |
| bio6-ap-bio-40 | fix | Explanation for (C) is wrong: summing squared differences without dividing gives 100 + 100 = 200, not 20. The value 20 comes from adding the raw differences (10 + 10). | Replace `20 (C) comes from summing squared differences without dividing by the expected counts.` with `20 (C) adds the raw differences (10 + 10) without squaring them or dividing by the expected counts.` |
| bio5-ap-bio-0 | fix | Row 9 (part h) keywords `negative`, `respiration`, `-2`, `−2` also appear in any correct answer to part (c) ("the net rate is negative … respiration"), so this row is pre-checked for nearly every response. | Replace row 9 keywords with `['same as dark', 'dark rate', 'dark value', 'falls to', 'drop to', 'drops to']` |
| bio5-ap-bio-0 | fix | Row 5 (part e) keyword `overlap` also matches the wrong answer "the intervals do not overlap, so the rates differ". | Replace row 5 keywords with `['intervals overlap', 'bars overlap', 'they overlap', 'not significant', 'no significant']` |
| bio5-ap-bio-1 | nit | Row 7 (part g) keyword `high` also appears in a correct answer to part (c) ("activity is high in lactose"), so the row is usually pre-checked. Row 4 (part d) keyword `no repressor` misses the common phrasing "no functional repressor". | Row 7 keywords: `['950', 'similar to the laci', 'same as the laci', 'like the laci', 'high activity']`. Row 4 keywords: `['constitutive', 'no repressor', 'functional repressor', 'nothing blocks', 'always']` |
| bio5-ap-bio-2 | fix | Row 7 (part g) keyword `32` also matches the part (e) interval "32–44" that every correct answer contains, so the row is pre-checked even with no Hardy-Weinberg calculation. | Replace row 7 keywords with `['0.32', '32%', '32 percent', '.32']` |
| bio5-ap-bio-2 | nit | Stem is ambiguous about whether 200 + 200 models were placed on each background or split between them. | Replace `researchers placed 200 light and 200 dark clay mouse models on light sand and on dark soil` with `researchers placed 200 light and 200 dark clay mouse models on light sand, and another 200 of each on dark soil,` |
| bio5-ap-bio-3 | fix | Row 5 (part e) keyword `overlap` also matches the wrong answer "they do not overlap, so biomass differs significantly". | Replace row 5 keywords with `['intervals overlap', 'bars overlap', 'they overlap', 'not significant', 'no significant']` |
| bio5-ap-bio-3 | nit | Row 7 (part g) keywords miss common correct phrasings, including the sample's own "lose more biomass". | Replace row 7 keywords with `['less resilient', 'less resistant', 'more affected', 'greater loss', 'decline more', 'lose more', 'more vulnerable', 'recover more slowly']` |

## Count

- Items checked: 46 (42 MCQs, 4 FRQs)
- Items flagged: 7 (bio6-ap-bio-9, bio6-ap-bio-17, bio6-ap-bio-40, bio5-ap-bio-0, bio5-ap-bio-1, bio5-ap-bio-2, bio5-ap-bio-3)
- By severity: 0 error, 7 fix rows, 3 nit rows (10 table rows across the 7 items)
- The other 39 items need no changes.
