# Study guide quality: procedure and audit log

Owner directive 2026-12-10: comprehensive editorial and accuracy audit of all developed guides (APUSH first, then Bio, Macro, Psych). Passing automated checks is not proof that a guide is error-free.

## Procedure (every course, existing and new)
1. **Automated pass.** `node tools/guide-lint.js <course>` (also run by check.js; errors fail CI). Errors: malformed or duplicate headings, doubled words, unbalanced bold, orphan self-tests, repeated sentences or paragraphs. Warnings, reviewed by hand: repeated evidence citations in one topic (the strongest sign of a duplicated second pass), content after a "Connections" subsection, near-repeat sentences, thin subsections, stock AI phrasing, short topics.
2. **Structure.** Each topic is one coherent pass: Context (why it matters), content subsections, Common confusions, Exam angle (how it is tested, not a recap), Evidence, Summary, self-tests. Never append an expansion that repeats earlier subsections; merge and revise in place.
3. **Accuracy.** Check each date, name, number, court case, law and quotation against the CED, OpenStax, government archives (Avalon, National Archives, Census) or standard references. Label approximate figures. Unverified quotations go to docs/apush-unverified-quotes.md.
4. **Depth.** Ask whether a student could answer an SAQ/FRQ on the topic from the guide alone: causes, effects, significance, specific evidence, comparisons, misconceptions. Word count is not the measure.
5. **Propagation.** When a fact changes, grep the course's MCQs, FRQs, evidence entries, cards and captions for the same claim and fix them.
6. **Render check.** Open the changed section in the browser (evidence chips, tables, callouts, figures).

## Root causes found (2026-12-10)
| Cause | Effect | Fix |
|---|---|---|
| Renderer printed `[[ev-id]]` evidence citations as plain inline text | Sentences ended in stray labels ("...began the conservation movement Early conservation and preservation.") across 1,376 APUSH citations | js/guides.js now moves trailing citations out of the sentence and shows them as chips after the block; citations used as nouns ("See X and Y") stay in place |
| Generation appended an "Analysis"/expansion pass after a short skeleton instead of revising | Duplicated subsections and facts, abrupt one-line sections, thin skeleton content (13 topics in APUSH Units 4 and 6, plus 6.2–6.4, 6.6 and 4.9 exam angles that restated the topic) | Topics merged and rewritten; guide-lint warns on repeated citations and content after "Connections" |
| guide-lint bugs | 864 false "heading without space" errors hid real problems; tables and unit overviews counted as 0 words | Regex and counting fixed; lint wired into check.js |

## Audit log
Status: **rewritten** = merged, fact-checked and expanded; **edited** = targeted corrections or additions; **reviewed** = read, no change needed; **lint only** = automated pass, not yet read in full.

### APUSH
| Topics | Status | Notes |
|---|---|---|
| 4.6, 4.8, 4.9, 4.10, 4.11, 4.12, 4.13 | rewritten | Merged duplicate passes. Added: Commonwealth v. Hunt, Lowell petitions, nativist riots; Exposition and Protest, Force Bill and its nullification, Biddle and early recharter, British credit and the Panic of 1837, Treaty of New Echota, Cherokee numbers; Webster, Whitman, Fuller, penny press, minstrelsy; Cane Ridge, Finney's measures, disestablishment, Mormon history, Methodist/Baptist splits; temperance results, ACS and Black opposition, Lovejoy, Liberty Party, Grimkés, Seneca Falls details; domestic trade numbers, Black conventions, Underground Railroad, Virginia 1832 debate; slaveholding share 1830–1860, Calhoun's "positive good" quotation, gang and task systems |
| 4.5, 4.7 | edited | Erie Canal cost reduction, Gibbons v. Ogden, exam angles; turnout figures; corrected Pennsylvania 1838 example |
| 3.9 | edited | Added context and Articles-to-Constitution table, common confusions, exam angle |
| 3.11, 8.13 | reviewed | Accurate and well developed |
| 6.5, 6.6, 6.7, 6.8, 6.9, 6.11, 6.12, 6.13 | rewritten | Merged duplicate passes. Conservation now distinguishes preservation (Muir) from conservation (Pinchot), adds Marsh, Yosemite 1890, Forest Reserve Act and Native dispossession. Added: Wabash, Pollock, In re Debs, Crime of '73 and silver acts, McKinley Tariff; close-election figures, Stalwarts and Mugwumps, subtreasury, Weaver, realignment; Knights vs AFL table, strike details; push and pull, chain migration, return migration; Kearney, Rock Springs, later restriction laws; Gospel of Wealth vs Social Darwinism, WCTU "Do Everything", Western suffrage dates, NACW, Pendleton details |
| 6.1, 6.2, 6.3, 6.4, 6.10 | edited | Removed repeated exam angles; added Plains farm economics, Indian policy stages table and Native responses, disfranchisement mechanics, Williams v. Mississippi, Plessy details and Harlan quotation |
| Unit 5 (5.2–5.11) | reviewed | Read in full 2026-12-10; dates, vote counts, election results and legal holdings checked; no errors found |
| 1.6, 3.11, 8.13 | reviewed | Read in full; accurate and well developed |
| 6.14 | edited | Merged one-line "Thesis templates" into the sample thesis |
| Units 1–3, 7–9 (all topics) | reviewed line by line (2026-12-11, AI-assisted) | Every topic read in full; dates, names, numbers, holdings and interpretations checked. Fixed: Hay was ambassador, not yet secretary of state, when he wrote "splendid little war" (7.3); Standard Oil breakup credited to a 1911 Court ruling in a suit begun under Roosevelt (7.4); Bailyn and Wood labeled ideological (neo-Whig), not consensus, historians (3.13); Navigation Acts dated 1651–1696 consistently (Unit 2); two duplicate citations removed (1.6, 9.6). No other errors found; depth judged adequate (each topic has context, causes and effects, confusions, exam angle, evidence, summary, self-tests). Bank, cards and evidence cross-checked for the changed facts: no other occurrences |

### AP Biology
| Topics | Status | Notes |
|---|---|---|
| Other mechanisms of evolution | edited | Bottleneck and founder effects with examples, misconceptions |
| Endosymbiotic theory | edited | Ancestry of each organelle, order of acquisition, exam tip |
| Whole guide (all 8 units, exam info, FRQ and lab sections) | reviewed line by line (2026-12-11, AI-assisted) | Every worked number recomputed; 4 fixes: oligomycin effect no longer called "impossible"; Ras cancer frequency given as a range (about a fifth to a third); Yellowstone wolf cascade labeled as debated; lab table identified as the 13 *Investigative Labs* (cell division split into two rows) |
| All 186 MCQs and 14 numeric items | verified (2026-12-11) | Every key and calculation checked (chi-square, Hardy-Weinberg, water potential, agar-cube percentages, Simpson's index, logistic growth) |

### AP Macroeconomics (2026-12-10)
| Item | Status | Notes |
|---|---|---|
| All 15 graphs | verified | Rendered contact sheet: axes, curve slopes, shift directions, equilibrium and gap labels all correct |
| All 46 numeric items | verified | Each answer recomputed by hand from the stem |
| Units 3, 4, 5 (5.2–5.3), Unit 2 data | reviewed | Accurate; current Fed framework (ample reserves 2019, 0% reserve requirement and M1 redefinition in 2020); worked examples recomputed |
| FRQs mac4-f01, f02 | verified | Rubric math and directions correct |
| mac2-m052, mac2-m053 | fixed | Near-identical to mac2-m034 and mac2-m007; rewritten to test nominal GDP from the deflator and solving for investment |
| Root cause | fixed | tools/near-dupes.js ignored numeric items; now included |
| Units 1, 2, 5, 6, intro, outro | reviewed line by line (2026-12-11, AI-assisted) | Every worked number recomputed; no factual errors; 3 gendered generic pronouns made neutral (outro, mac2-m056, mac6-m006) |
| All 339 multiple-choice keys (Units 1–6; numeric items verified 2026-12-10) | verified (2026-12-11) | Every stem checked against its key and explanation; no wrong keys |
| All 22 FRQs | verified (2026-12-11) | Rubric math, graph directions and sample answers correct |
| Near-duplicate pairs (17 at >= 0.5) | reviewed | Graph-set siblings sharing a stimulus but testing different effects; kept |

### AP Psychology (2026-12-10)
| Item | Status | Notes |
|---|---|---|
| All 18 diagrams | verified | Rendered contact sheet: action potential values, schedule curves, serial position, sleep stages, normal-curve percentages, Yerkes-Dodson all correct |
| Disputed and outdated claims | reviewed | Guide already qualifies repression, mirror neurons, polygraphs, Maslow's ordering, positive-psychology replication, psychodynamic testability; no learning-styles, left/right-brain or 10% myths present |
| Outro key-people table | edited | Stanford Prison Experiment now carries the coaching and demand-characteristics critique |
| Research methods: Ethics | expanded | APA code, IRB risk-benefit review, each principle defined, deception conditions, animal-care committees, historical cases, exam tip |
| 14 randomly sampled MCQs (all units) | verified | Keys and distractors correct |
| Social psychology (Asch, Milgram, bystander) | reviewed | Figures correct (about a third; 65 percent) |
| All 5 units, intro, outro | reviewed line by line (2026-12-11, AI-assisted) | Fixes: bipolar I/II criteria (depression not required for bipolar I); dangling "seeds example" cross-reference (example added to 1.1); orphan Kohlberg row removed from outro (not in 2024 CED or guide); opioids noted as often a separate category; dream theories now carry their evidence; 1 gendered caregiver pronoun; psy3-m076 "US" changed to "UCS" for consistency |
| All 349 MCQ keys | verified (2026-12-11) | Every stem checked against its key; no wrong keys |
| All 20 FRQs | verified (2026-12-11) | Every rubric figure matches its stimulus; 4 rubric concepts not taught in the guide (overjustification, anchoring, social referencing, social roles) added to the guide; "self-perception" dropped from psy4-f01 |

### AP Statistics (2026-12-11)
| Item | Status | Notes |
|---|---|---|
| Intro and Units 1–5 | reviewed line by line (2026-12-11, AI-assisted) | Every worked number recomputed by script (descriptive statistics, binomial, normal, Bayes, one- and two-proportion z, chi-square, one-sample, paired and two-sample t with Welch df, regression fit, r, residuals); all correct. Exam format matches docs/stats-plan.md (read from the Fall 2026 CED). Fixed: two-sample shape and sample-data conditions now stated per sample, as in the CED (4.6, 4.7) |
| All 221 MCQ/numeric keys | verified (2026-12-11) | Every stem checked against its key and stimulus; no wrong keys |
| All 12 FRQs | verified (2026-12-11; 4 added that day, numbers computed by script) | Rubric numbers match stimuli (z −1.84, p 0.033; t 2.06, df 46.9, p 0.023; z 2.43, p 0.0075; binomial 0.358, 0.264; residual 2.3; fences 67 and 5.5/41.5) |
| Near-duplicate pairs (3 at >= 0.5) | reviewed | Different questions; kept |

## Unresolved
- APUSH: AI-assisted line-by-line review complete for all nine units (Units 4–6 by 2026-12-10, 1–3 and 7–9 on 2026-12-11). Three quotations (Garrison 1831, Carnegie 1889, Anti-Imperialist platform 1899) remain flagged for human checking (docs/apush-unverified-quotes.md). Remaining: human subject-expert review. - Macro: AI-assisted review complete (all units, all MCQ keys, all FRQs, 2026-12-11). Remaining: human subject-expert review.
- Psych: AI-assisted review complete (all units, all MCQ keys, all FRQs, 2026-12-11). Remaining: human subject-expert review.
- Stats: AI-assisted review complete (guide, all MCQ keys, all FRQs, 2026-12-11). Remaining: human subject-expert review.
- Bio: AI-assisted review complete (guide, all MCQ keys and numeric items, 2026-12-11). Remaining: human subject-expert review.
- No human subject expert has reviewed any guide; courses stay `draft` (Bio is `ready` by earlier owner decision).
