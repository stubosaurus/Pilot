# AP Statistics plan (owner priority 2026-12-09; revised course)

Benchmark: AP Psychology, Macro, APUSH. Status stays `draft` until a human subject expert reviews it.

## Framework (College Board AP Statistics CED, "Effective Fall 2026"; read from the CED PDF and AP Central course, exam and future-revisions pages, 2026-12-10)
First exam under the revision: May 2027. Fully digital (Bluebook); approved graphing calculator plus built-in Desmos.
- Section I: 42 MCQ, 4 choices, 90 min, 50%. Discrete items plus 2 sets of 3 (one probability/random variables/distributions, one regression).
- Section II: 4 FRQs, 10 points each, 90 min, 50%. Q1 Multi-Focus on Practices 1 and 2; Q2 Multi-Focus on Practices 3 and 4; Q3 Inference (test or interval; Practices 2-4); Q4 Multi-Focus on Practices 2, 3 and 4.
- Practices: 1 Formulate Questions; 2 Collect Data; 3 Analyze Data; 4 Interpret Results.
- Removed from the old course: departures from linearity (transformations), combining random variables, geometric distribution, chi-square goodness of fit, inference for slopes (old Unit 9). Added: investigative questions.

| Unit (MCQ weight) | Topics |
|---|---|
| 1 Exploring One-Variable Data and Collecting Data (20-30%) | 1.1 Introducing Statistics: What Can We Learn from Data?; 1.2 Variables; 1.3 Tabular Representation and Summary Statistics for One Categorical Variable; 1.4 Graphical Representations for One Categorical Variable; 1.5 Graphical Representations for One Quantitative Variable; 1.6 Descriptions for One Quantitative Variable Distributions; 1.7 Summary Statistics for One Quantitative Variable; 1.8 Graphical Representations of Summary Statistics for One Quantitative Variable; 1.9 Comparisons of the Distributions for One Quantitative Variable; 1.10 The Investigative Question Revisited and Data Collection; 1.11 Random Sampling; 1.12 Potential Problems with Sampling; 1.13 Experimental Design |
| 2 Probability, Random Variables, and Probability Distributions (15-25%) | 2.1 Tabular and Graphical Representations for the Distributions of Two Categorical Variables; 2.2 Summary Statistics for Two Categorical Variables; 2.3 Estimating Probabilities Using Simulation; 2.4 Introduction to Probability; 2.5 Mutually Exclusive Events; 2.6 Conditional Probability; 2.7 Independent Events and Unions of Events; 2.8 Introduction to Random Variables and Probability Distributions; 2.9 Parameters of Random Variables; 2.10 The Binomial Distribution; 2.11 The Normal Distribution; 2.12 Sampling Distributions and the Central Limit Theorem |
| 3 Inference for Categorical Data: Proportions (15-25%) | 3.1 Estimators; 3.2 Sampling Distributions for Sample Proportions; 3.3 Constructing a Confidence Interval for a Population Proportion; 3.4 Justifying a Claim Based on a Confidence Interval for a Population Proportion; 3.5 Setting Up a Test for a Population Proportion; 3.6 p-Values; 3.7 Carrying Out a Test for a Population Proportion; 3.8 Potential Errors When Performing Tests; 3.9 Sampling Distributions for the Difference Between Sample Proportions; 3.10 Constructing a Confidence Interval for the Difference Between Two Population Proportions; 3.11 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Proportions; 3.12 Setting Up a Test for the Difference Between Two Population Proportions; 3.13 Carrying Out a Test for the Difference Between Two Population Proportions; 3.14 Setting Up a Chi-Square Test for Homogeneity or Independence; 3.15 Carrying Out a Chi-Square Test for Homogeneity or Independence |
| 4 Inference for Quantitative Data: Means (10-20%) | 4.1 Sampling Distributions for Sample Means; 4.2 Constructing a Confidence Interval for a Population Mean or Population Mean Difference; 4.3 Justifying a Claim Based on a Confidence Interval for a Population Mean or Population Mean Difference; 4.4 Setting Up a Test for a Population Mean or Population Mean Difference; 4.5 Carrying Out a Test for a Population Mean or Population Mean Difference; 4.6 Sampling Distributions for the Difference Between Two Sample Means; 4.7 Constructing a Confidence Interval for the Difference Between Two Population Means; 4.8 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means; 4.9 Setting Up a Test for the Difference Between Two Population Means; 4.10 Carrying Out a Test for the Difference Between Two Population Means |
| 5 Regression Analysis (10-20%) | 5.1 Graphical Representations Between Two Quantitative Variables; 5.2 Correlation; 5.3 Linear Regression Models; 5.4 Residuals; 5.5 Least-Squares Regression |

55 topics. Titles transcribed from the CED's topic headings (line-wrapped in the PDF; re-check 1.8, 4.2-4.3 and 4.8 wording against the PDF if in doubt).

## Targets (binding until the owner changes them)
- Guide: every topic one coherent section per docs/guide-quality.md (context, worked example with numbers, common confusions, exam angle, summary, self-tests). No word minimum; depth judged by examinable substance. Formulas match the CED formula sheet notation.
- MCQ: >= 2 per topic and >= 40 per unit (>= 200), 4 choices, a `why` for every choice; numeric items allowed; >= 2 sets of 3 items sharing a stimulus (Units 2 and 5).
- FRQ: >= 2 of each of the 4 types (>= 8), 10-point rubrics with model answers.
- Flashcards: >= 15 per unit beyond self-tests.
- Diagrams (original SVG, img/ap-stats/): dotplot/histogram/boxplot shapes, normal curve with areas, sampling distribution and CLT, confidence-interval capture picture, test rejection regions and Type I/II errors, two-way table/mosaic, scatterplot with residuals, experimental design flowcharts.
- 2 full exams (42 MCQ by unit weight with the 2 sets + 4 FRQs).
- Old 9-unit items (bank2.js, questions.js) retired, ids kept; old guide replaced.

## Data schema
js/data/stats/core.js (helpers `STA.M/num/frq/G`, stimuli, retires old ap-stats items); u1-u5.js (ids `sta{N}-m###`, `sta{N}-f##`, never renumber); cards.js. Guide drafts docs/ap-stats-drafts (intro.md, u1-u5.md, outro.md) built by `node tools/build-guide.js ap-stats`. Status: `node tools/stats-status.js`.

## Sources
OpenStax Introductory Statistics 2e (CC BY 4.0) for concepts; original wording and original or synthetic data sets (labeled synthetic). Real data only from U.S. government sources (Census, CDC, BLS), cited. No College Board items copied.
