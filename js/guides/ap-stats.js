GUIDES['ap-stats'] = String.raw`
AP Statistics is graded on **communication** as much as on calculation. A correct number with no context, no conditions checked, or a conclusion that "accepts" the null hypothesis loses points. This guide covers all nine units of the Course and Exam Description (CED). Each unit gives the formulas and procedures, the **exact phrasing** that earns credit, worked examples, and self-test questions.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 40 | 90 min | 50% |
| II: Free response | 6: 5 short (about 13 min each) + 1 investigative task (about 25 min) | 90 min | 50% |

A graphing calculator and a formula sheet with tables (z, t, χ²) are provided. Each FRQ is scored **E / P / I** (essentially correct, partially correct, incorrect) on each part, then converted to 0–4. The **investigative task** (question 6) stretches a familiar idea into a new setting.

| Unit | Exam weight |
|---|---|
| 1 Exploring One-Variable Data | 15–23% |
| 2 Exploring Two-Variable Data | 5–7% |
| 3 Collecting Data | 12–15% |
| 4 Probability, Random Variables, and Probability Distributions | 10–20% |
| 5 Sampling Distributions | 7–12% |
| 6 Inference for Categorical Data: Proportions | 12–15% |
| 7 Inference for Quantitative Data: Means | 10–18% |
| 8 Inference for Categorical Data: Chi-Square | 2–5% |
| 9 Inference for Quantitative Data: Slopes | 2–5% |

> [!tip] The four habits that save the most points
> 1. **Context**: name the variable and the population in every answer.
> 2. **Conditions**: check them, with numbers, before any inference.
> 3. **Hedged language**: "convincing evidence," never "proves." "Fail to reject," never "accept H₀."
> 4. **Show the work**: calculator syntax alone, such as normalcdf(…), is not enough. Name the distribution and the parameters.

# Unit 1 — Exploring One-Variable Data

## Variables and graphs
- **Categorical** variables put individuals into groups. Graph them with bar charts or pie charts; summarize with counts and proportions.
- **Quantitative** variables are numerical. Graph them with dotplots, stemplots, histograms, or boxplots.
  - **Discrete** variables take countable values; **continuous** variables take any value in a range.
- **Frequency table**: counts. **Relative frequency**: proportions.

## Describing a distribution: SOCS, always in context
- **Shape**:
  - Symmetric, skewed **right** (long tail to the right, toward high values), or skewed **left**.
  - Unimodal, bimodal, or uniform.
- **Outliers**: by the 1.5 × IQR rule, any value below Q1 − 1.5(IQR) or above Q3 + 1.5(IQR).
- **Center**: mean or median.
- **Spread**: standard deviation, IQR, or range.

> [!example] A full SOCS description
> "The distribution of commute times for these 30 students is **skewed right**, with a possible **outlier** at 75 minutes. The **median** commute is 18 minutes, and the **IQR** is 12 minutes."

## Measures of center and spread
- **Mean** x̄ = Σx/n. It is **not resistant**: outliers and skew pull it.
- **Median**: the middle value. It **is resistant**.
- Skewed right ⇒ mean > median. Skewed left ⇒ mean < median.
- **Standard deviation** s = √(Σ(x − x̄)²/(n − 1)): roughly the typical distance from the mean. Not resistant.
- **IQR** = Q3 − Q1. Resistant.
- **Choosing summaries**:
  - Symmetric with no outliers: use the mean and SD.
  - Skewed or with outliers: use the **median and IQR**.
- The **five-number summary** (min, Q1, median, Q3, max) is what a boxplot shows. Outliers are drawn as separate points.

## Comparing distributions
Compare **all four SOCS features**, using comparative words ("greater than," "about the same as") and context. Listing two separate descriptions is not a comparison.

## Transforming data
- **Adding a constant a** shifts the measures of center and position by a. Spread does not change.
- **Multiplying by b** multiplies the measures of center and position **and** spread by |b|.
- Shape is unchanged by either transformation.

## The normal distribution and z-scores
- **z = (x − μ)/σ**: the number of standard deviations from the mean.
- **Empirical rule**: about 68% of values fall within 1σ of the mean, 95% within 2σ, and 99.7% within 3σ.
- Areas: normalcdf(lower, upper, μ, σ). Cutoffs: invNorm(area, μ, σ).

> [!example] Normal calculation
> SAT math scores are N(520, 110). What proportion score above 700?
>
> z = (700 − 520)/110 = 1.64, and P(Z > 1.64) = **0.0505**.
> Show: "Normal distribution with μ = 520 and σ = 110; P(X > 700) = 0.0505."

??? Adding 5 points to every score in a class: how does it change the mean, the SD, and the IQR?
: The mean increases by 5. The SD and IQR are unchanged.

??? A distribution has mean 50 and median 42. What shape is likely?
: Skewed right. A long right tail pulls the mean above the median.

??? Find the 90th percentile of N(100, 15).
: invNorm(0.90, 100, 15) ≈ **119.2**.

# Unit 2 — Exploring Two-Variable Data

## Two categorical variables
- **Two-way tables** show **marginal distributions** (row and column totals) and **conditional distributions** (percents within one row or column).
- **Association**: the conditional distributions differ between groups.
- Use **segmented or side-by-side bar charts** and **mosaic plots**.

## Two quantitative variables: scatterplots
Describe a scatterplot with **DFOS**, in context:
- **Direction**: positive or negative.
- **Form**: linear or curved.
- **Outliers**.
- **Strength**: weak, moderate, or strong.

## Correlation
- The correlation r measures the **strength and direction of a linear relationship** only. −1 ≤ r ≤ 1.
- r has **no units** and does not change when the units change.
- r is **not resistant**.
- **Correlation does not imply causation.**

## Least-squares regression
- **ŷ = a + bx**, with slope b = r(s_y/s_x). The line passes through (x̄, ȳ).
- **Interpreting the slope**: "For each additional [1 unit of x], the **predicted** [y] increases/decreases by [b units]."
- **Interpreting the intercept**: "When [x] = 0, the **predicted** [y] is [a]." It may not make sense in context.
- **Residual = y − ŷ** (actual minus predicted).
  - A positive residual means the line **underestimated** the value.
  - A **residual plot** with **no pattern** means a linear model is appropriate. A curved pattern means it is not.
- **r²** (coefficient of determination): "[r²]% of the variation in [y] is accounted for by the linear model relating [y] to [x]."
- **s** (standard deviation of the residuals): "The actual [y] is typically about [s] away from the value predicted by the LSRL."
- **Extrapolation**, predicting outside the range of the x data, is unreliable.
- **Influential points**:
  - **High-leverage** points have extreme x-values.
  - **Outliers** in regression have large residuals.
  - Removing an influential point substantially changes the slope, the intercept, or r.

> [!example] Reading computer output
> | Predictor | Coef | SE Coef |
> |---|---|---|
> | Constant | 12.4 | 3.1 |
> | Hours studied | 4.8 | 0.9 |
>
> S = 6.2, R-sq = 64%.
>
> - LSRL: **predicted score = 12.4 + 4.8(hours)**.
> - Slope: "For each additional hour studied, the predicted score increases by 4.8 points."
> - r = +√0.64 = 0.8 (positive, because the slope is positive).

## Transforming to achieve linearity
- If ln(y) against x is linear, the relationship is **exponential**.
- If ln(y) against ln(x) is linear, it is a **power** model.
- Back-transform predictions: ŷ = e^(predicted ln y).

??? A residual is −3.5. What does it mean?
: The actual y-value is 3.5 units **below** what the regression line predicted, so the line overestimated it.

??? r = 0.92 between ice cream sales and drownings. Does ice cream cause drowning?
: No. Correlation does not imply causation. A lurking variable, hot weather, increases both.

# Unit 3 — Collecting Data

## Sampling
- The **population** is everyone of interest. A **sample** is a subset. A **census** measures everyone.
- **Simple random sample (SRS)**: every group of size n is equally likely to be chosen.
- **Stratified random sample**: divide the population into **homogeneous strata**, then take an SRS from **each** stratum. This reduces variability and allows comparisons between strata.
- **Cluster sample**: divide the population into **heterogeneous clusters**, randomly select **whole clusters**, and survey everyone in them. It is convenient.
- **Systematic random sample**: a random start, then every kth individual.
- **Bad sampling methods**: convenience sampling and voluntary response sampling (these over-represent people with strong opinions).

> [!tip] Describing randomization so it can be graded
> "Number the 500 students from 1 to 500. Use a random number generator to select 50 **unique** integers from 1 to 500 (ignore repeats). Survey the students with those numbers."

## Bias
Bias is a **systematic** error in one direction.
- **Undercoverage**: some groups are left out of the sampling frame.
- **Nonresponse**: chosen individuals can't be reached or refuse.
- **Response bias**: lying, or wording effects such as leading questions.

To explain bias on an FRQ: name the type, then **say which direction** it pushes the estimate and why.

## Observational studies versus experiments
- An **observational study** observes without assigning treatments. It shows association only.
- An **experiment** **imposes** treatments. With random assignment, it can show **causation**.
- A **confounding variable** is associated with both the explanatory and response variables, so its effects cannot be separated.

## Principles of experimental design
1. **Comparison**: at least two treatments, or a treatment and a control.
2. **Random assignment** creates roughly equivalent groups, which **balances confounding variables**.
3. **Control**: keep the other variables the same.
4. **Replication**: use enough experimental units.

Other tools:
- **Blinding**: in a **double-blind** experiment, neither the subjects nor the people measuring the response know which treatment each subject got.
- **Placebo**: controls for the **placebo effect**.
- **Blocking**: group similar units (by gender, age, field location) and randomly assign treatments **within** each block. This reduces variability from the blocking variable.
- **Matched pairs**: each subject gets both treatments in random order, or similar individuals are paired.

## Scope of inference
| | Randomly assigned | Not randomly assigned |
|---|---|---|
| **Randomly sampled** | Generalize to the population **and** conclude cause | Generalize to the population only |
| **Not randomly sampled** | Conclude cause, for subjects like these only | Neither |

> [!example] Block design
> Test two fertilizers on 40 plots: 20 in the sun and 20 in the shade.
>
> Block by sunlight. Within each block, randomly assign 10 plots to each fertilizer. Sunlight affects growth, so blocking removes its variability from the comparison.

??? Why is random assignment important in an experiment?
: It creates groups that are roughly equal in all other variables, so any significant difference in the response can be attributed to the treatment.

??? A radio show asks listeners to call in about a new tax. What bias is likely?
: Voluntary response bias. People with strong (usually negative) opinions are more likely to call, which overestimates opposition.

# Unit 4 — Probability, Random Variables, and Probability Distributions

## Probability rules
- 0 ≤ P(A) ≤ 1, and P(Aᶜ) = 1 − P(A).
- **Addition rule**: P(A or B) = P(A) + P(B) − P(A and B). For **mutually exclusive** events, P(A and B) = 0.
- **Multiplication rule**: P(A and B) = P(A)·P(B | A).
- **Conditional probability**: P(A | B) = P(A and B)/P(B).
- **Independence**: P(A | B) = P(A), or equivalently P(A and B) = P(A)P(B).
- Mutually exclusive events (with nonzero probabilities) are **never** independent.
- Useful tools: **tree diagrams**, two-way tables, Venn diagrams.

> [!example] Tree diagram with a test
> 2% of people have a disease. A test is positive for 95% of people who have it and for 10% of people who don't. Given a positive test, what is the probability the person has the disease?
>
> 1. P(+) = 0.02(0.95) + 0.98(0.10) = 0.019 + 0.098 = 0.117.
> 2. P(D | +) = 0.019/0.117 = **0.162**.

## Simulation
1. Describe how random numbers stand for outcomes.
2. State what counts as one trial.
3. Record the outcome of interest.
4. Repeat many times and use the proportion as the estimate.

## Discrete random variables
- **Mean (expected value)**: μ_X = Σx·P(x).
- **SD**: σ_X = √Σ(x − μ)²P(x).
- **Linear transformations**: μ_(a + bX) = a + bμ_X; σ_(a + bX) = |b|σ_X.
- **Combining random variables**:
  - μ_(X ± Y) = μ_X ± μ_Y.
  - **If X and Y are independent: σ²_(X ± Y) = σ²_X + σ²_Y.** Variances **add, even when you subtract**.

> [!warn] Pitfall: add variances, not SDs
> **Add variances, not standard deviations.** For independent X and Y with σ = 3 and σ = 4, σ_(X − Y) = √(9 + 16) = 5, not 1 and not 7.

## Binomial distribution
Use the **BINS** checklist:
- **B**inary outcomes (success or failure).
- **I**ndependent trials.
- **N**umber of trials fixed.
- **S**ame probability of success on every trial.

Formulas:
- P(X = k) = C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ. Calculator: binompdf (exactly k) and binomcdf (at most k).
- **μ = np; σ = √(np(1 − p)).**
- **10% condition**: when sampling without replacement, n ≤ 10% of the population keeps the trials approximately independent.

> [!example] Binomial probability
> 30% of students walk to school. In a random sample of 10, what is P(at least 4 walk)?
>
> P(X ≥ 4) = 1 − binomcdf(10, 0.3, 3) = 1 − 0.6496 = **0.3504**.
> Show: "X ~ Binomial(n = 10, p = 0.3)."

## Geometric distribution
- Counts the trials until the first success. P(X = k) = (1 − p)ᵏ⁻¹p.
- **μ = 1/p.**

??? P(A) = 0.4, P(B) = 0.5, P(A and B) = 0.2. Are A and B independent?
: Yes. P(A)P(B) = 0.20 = P(A and B).

??? A die is rolled until a 6 appears. What is the expected number of rolls?
: 1/p = 1/(1/6) = **6**.

# Unit 5 — Sampling Distributions

## The key idea
A **statistic** varies from sample to sample. Its **sampling distribution** is the distribution of its values over all possible samples of the same size.
- An **unbiased** estimator has a sampling distribution centered on the parameter.
- **Variability decreases as n increases**: the spread is proportional to 1/√n. **Quadruple** the sample size to **halve** the standard deviation.

## Sample proportion p̂
- **μ_p̂ = p.**
- **σ_p̂ = √(p(1 − p)/n)**, valid when n ≤ 10% of the population.
- The distribution is approximately **normal when np ≥ 10 and n(1 − p) ≥ 10** (the large counts condition).

## Sample mean x̄
- **μ_x̄ = μ.**
- **σ_x̄ = σ/√n** (10% condition).
- **Normal** if the population is normal, **or** if n ≥ 30 by the **Central Limit Theorem (CLT)**.

> [!example] Sampling distribution of x̄
> Bags of chips have μ = 28 g and σ = 2 g. For an SRS of 36 bags, find P(x̄ < 27.5).
>
> σ_x̄ = 2/6 = 0.333. By the CLT (n = 36 ≥ 30), x̄ is approximately normal.
> z = (27.5 − 28)/0.333 = −1.5, so P = **0.0668**.

## Differences
- p̂₁ − p̂₂: mean p₁ − p₂, SD √(p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂).
- x̄₁ − x̄₂: mean μ₁ − μ₂, SD √(σ₁²/n₁ + σ₂²/n₂).

> [!warn] Pitfall: what the CLT says
> The CLT is about the **sampling distribution of x̄**, not the population and not a single sample. A large sample from a skewed population is **still skewed**, but the x̄ values from many such samples are approximately normal.

??? How does increasing n from 100 to 400 affect σ_p̂?
: It halves it (√4 = 2).

??? Is p̂ an unbiased estimator of p?
: Yes. Its sampling distribution has mean p.

# Unit 6 — Inference for Categorical Data: Proportions

## Confidence intervals
**Point estimate ± critical value × standard error.**
- One-proportion z-interval: **p̂ ± z*√(p̂(1 − p̂)/n)**.
- Common z* values: 90% → 1.645; 95% → 1.960; 99% → 2.576.
- **Conditions**:
  1. **Random** sample.
  2. **10% condition**: n ≤ 10% of the population.
  3. **Large counts**: np̂ ≥ 10 and n(1 − p̂) ≥ 10. (For **tests**, use p₀ instead of p̂.)
- **Interpreting the interval**: "We are **95% confident** that the interval from __ to __ captures the **true proportion** of [population in context]."
- **Interpreting the confidence level**: "If we took many random samples of the same size and built a 95% interval from each, about **95% of those intervals would capture the true proportion**."
- **Margin of error** = z* × SE. It **decreases** with larger n and **increases** with higher confidence.
- **Sample size for a desired margin of error**: n ≥ (z*/ME)²·p*(1 − p*). Use p* = 0.5 if you have no estimate. Always **round up**.

## Significance tests
1. **Hypotheses**: H₀: p = p₀; Hₐ: p >, <, or ≠ p₀. Define p in context.
2. **Conditions**: random, 10%, large counts using p₀.
3. **Test statistic**: **z = (p̂ − p₀)/√(p₀(1 − p₀)/n)**.
4. **P-value**: "Assuming H₀ is true, the probability of getting a sample proportion of [p̂] or more extreme by chance is [P]."
5. **Conclusion**:
   - If P < α: "Because the P-value of __ is less than α = 0.05, we **reject H₀**. There is **convincing evidence** that [Hₐ in context]."
   - If P > α: "We **fail to reject H₀**. There is **not convincing evidence** that [Hₐ in context]."

> [!example] Complete one-proportion z-test
> A company claims that 20% of its customers return products. In an SRS of 400 customers, 96 returned products. Is there convincing evidence that the return rate is higher than 20%? Use α = 0.05.
>
> 1. **State**: H₀: p = 0.20; Hₐ: p > 0.20, where p is the true proportion of all customers who return products.
> 2. **Plan**: one-proportion z-test.
>    - Random: an SRS.
>    - 10%: 400 is less than 10% of all customers.
>    - Large counts: 400(0.2) = 80 ≥ 10 and 400(0.8) = 320 ≥ 10.
> 3. **Do**: p̂ = 0.24. z = (0.24 − 0.20)/√(0.2·0.8/400) = 0.04/0.02 = 2.0, so P = **0.0228**.
> 4. **Conclude**: 0.0228 < 0.05, so reject H₀. There is convincing evidence that the true return rate is greater than 20%.

## Errors and power
| | H₀ true | H₀ false |
|---|---|---|
| Reject H₀ | **Type I error** (probability α) | Correct (**power**) |
| Fail to reject | Correct | **Type II error** (probability β) |

- **Power = 1 − β**: the probability of correctly rejecting a false H₀.
- Power **increases** with larger n, larger α, and a true parameter farther from the null value.
- Describe the **consequence** of an error in context. For example: "A Type I error here means concluding that the drug works when it doesn't, so patients take an ineffective drug."

## Two-proportion procedures
- Interval: (p̂₁ − p̂₂) ± z*√(p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂).
- Test (H₀: p₁ = p₂) uses the **pooled** proportion p̂_c = (x₁ + x₂)/(n₁ + n₂) in the standard error.
- If the interval for p₁ − p₂ **contains 0**, there is no convincing evidence of a difference.

??? A 95% CI for p is (0.41, 0.49). Is there convincing evidence that p ≠ 0.5?
: Yes. 0.5 is not in the interval, which is consistent with rejecting H₀: p = 0.5 at α = 0.05.

??? Why is "there is a 95% probability that p is between 0.41 and 0.49" wrong?
: p is a fixed value. It either is or is not in the interval. The 95% describes how reliable the **method** is.

# Unit 7 — Inference for Quantitative Data: Means

## t-distributions
When σ is unknown, use s and the **t-distribution** with df = n − 1. It has heavier tails than the normal and approaches it as df increases.

## One-sample t procedures
- **Interval**: x̄ ± t*(s/√n).
- **Test statistic**: t = (x̄ − μ₀)/(s/√n).
- **Conditions**:
  1. **Random**.
  2. **10%**.
  3. **Normal/large sample**: the population is normal, **or** n ≥ 30, **or** a graph of the sample shows **no strong skew or outliers**.

> [!tip] Checking normality with a small sample
> With a small sample, **make and describe a graph** (a dotplot or boxplot of the data): "The dotplot shows no strong skewness or outliers, so it is reasonable to use t procedures." Saying "the data look fine" without a graph earns nothing.

## Matched pairs
Compute the **differences** within each pair, then do a one-sample t procedure on the differences: μ_diff = 0 under H₀.

## Two-sample t procedures
- Interval: (x̄₁ − x̄₂) ± t*√(s₁²/n₁ + s₂²/n₂).
- Test: t = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂). Use the calculator's df, or the conservative df = the smaller n − 1.
- Check the conditions for **both** samples (independent random samples, or two groups in a randomized experiment).

> [!example] Paired or two-sample?
> - The same students take a pretest and a posttest: **paired** (one-sample t on the differences).
> - 30 students use method A and 30 different students use method B: **two-sample t**.
> - Twins are split between two treatments: **paired**.

??? A 95% t-interval for μ_diff (after − before) is (−1.2, 3.8). Conclusion?
: The interval contains 0, so there is no convincing evidence of a mean difference.

??? Why use t* instead of z* for means?
: σ is unknown and estimated by s. That adds variability, which the wider t-distribution accounts for.

# Unit 8 — Inference for Categorical Data: Chi-Square

## Three chi-square tests
| Test | Data | H₀ | df |
|---|---|---|---|
| **Goodness of fit** | One categorical variable, one sample | The distribution matches the claimed proportions | categories − 1 |
| **Homogeneity** | One variable, **several samples or treatments** | The distributions are the same in every population | (r − 1)(c − 1) |
| **Independence** | **Two variables**, one sample | There is no association between the variables | (r − 1)(c − 1) |

- **Statistic**: χ² = Σ(O − E)²/E.
- **Expected counts**: for goodness of fit, n·pᵢ. For tables, (row total × column total)/grand total.
- **Conditions**: random, 10%, and **all expected counts ≥ 5**.
- A large χ² means a small P-value.
- The **largest contributions** to χ² show where the data differ most from what H₀ predicts.

> [!example] Goodness of fit
> A candy company claims its colors are equally common across 4 colors. A bag of 200 has 62, 44, 50, and 44.
>
> 1. Expected counts: 50 each.
> 2. χ² = (144 + 36 + 0 + 36)/50 = 4.32, with df = 3.
> 3. P ≈ 0.23 > 0.05, so **fail to reject H₀**. There is no convincing evidence that the color distribution differs from the claim.

??? You survey 500 adults about their age group and their preferred news source. Which chi-square test applies?
: A test of **independence**: one sample, two categorical variables.

# Unit 9 — Inference for Quantitative Data: Slopes

## Inference about the slope β
- **Interval**: b ± t*·SE_b, with df = n − 2.
- **Test statistic**: t = (b − β₀)/SE_b. Usually H₀: β = 0, meaning no linear relationship.
- **Conditions**, remembered as **LINER**:
  - **L**inear: the scatterplot and residual plot show no curved pattern.
  - **I**ndependent: random sample; 10% condition.
  - **N**ormal: the residuals are approximately normal (check a histogram).
  - **E**qual variance: the residual plot has roughly constant spread, with no fan shape.
  - **R**andom.
- **Reading output**: the "SE Coef" for the predictor is SE_b. Software gives a **two-sided** P-value; halve it for a one-sided test.

> [!example] Confidence interval for the slope
> Output: slope 4.8, SE 0.9, n = 20. Construct a 95% CI.
>
> df = 18, so t* = 2.101. 4.8 ± 2.101(0.9) = **(2.91, 6.69)**. Zero is not in the interval, so there is convincing evidence of a positive linear relationship.

# Free-response strategy

## The four-step inference template
1. **State**: the parameter, in context; the hypotheses or confidence level; α.
2. **Plan**: name the procedure; check the conditions with numbers.
3. **Do**: the formula with values substituted, the test statistic, df, and P-value (or the interval).
4. **Conclude**: compare P with α (or interpret the interval) **in context**, using hedged language.

## Investigative task tips
- It usually extends a familiar idea: a new estimator, a simulation, or combining two procedures.
- Read the **stem** carefully; earlier parts lead into the final part.
- Use reasoning from earlier units (sampling distributions, bias, variability) even in an unfamiliar setting.

> [!tip] Wording that loses points
> - "Accept H₀" → write "fail to reject."
> - "Proves" → write "provides convincing evidence."
> - "The probability H₀ is true is 0.03" → the P-value assumes H₀ is true.
> - Leaving out context in any interpretation.

# Common pitfalls across the course
- Interpreting r² as "the percentage of points on the line."
- Calling a point an outlier without using the 1.5 × IQR rule (or 2 SD for normal data).
- Confusing **stratified sampling** (an SRS from each group) with **cluster sampling** (all individuals from some groups).
- Confusing **blocking** (in experiments) with **stratifying** (in samples).
- Adding standard deviations instead of variances.
- Using p̂ instead of p₀ in a test's standard error or large-counts check.
- Using a two-sample test on paired data.
- Mixing up the population and the sample, or the parameter and the statistic, in notation and wording.

# Condensed facts
- Mean > median ⇒ skewed right. Outliers: beyond 1.5 × IQR from the quartiles.
- z = (x − μ)/σ; empirical rule 68–95–99.7.
- ŷ = a + bx; b = r·s_y/s_x; residual = y − ŷ; r² = proportion of variation explained.
- An SRS lets you generalize. Random assignment lets you conclude cause.
- P(A | B) = P(A ∩ B)/P(B); independent if P(A ∩ B) = P(A)P(B).
- For independent X and Y: Var(X ± Y) = Var(X) + Var(Y).
- Binomial: μ = np, σ = √(np(1 − p)). Geometric: μ = 1/p.
- σ_p̂ = √(p(1 − p)/n); σ_x̄ = σ/√n; CLT for n ≥ 30.
- CI = statistic ± critical value × SE. Test statistic = (statistic − parameter)/SE.
- Large counts ≥ 10; chi-square expected counts ≥ 5.
- Power = 1 − β; it increases with n, α, and effect size.
- df: t is n − 1; slope is n − 2; GOF is k − 1; tables are (r − 1)(c − 1).

# Test yourself: mixed review

??? A study finds that students who sleep more have higher GPAs. What is the strongest conclusion if the students were a random sample but not randomly assigned?
: There is an association between sleep and GPA in the population. Cause and effect cannot be concluded, because this is an observational study.

??? A 90% confidence interval is changed to 99% with the same data. What happens to its width?
: It gets **wider**. A larger z* is needed for more confidence.

??? X ~ N(10, 2) and Y ~ N(5, 1.5) are independent. Find the mean and SD of X − Y.
: Mean 5; SD √(4 + 2.25) = **2.5**.

??? A drug study gets P = 0.003. Explain what it means in context.
: Assuming the drug has no effect, there is a 0.3% chance of seeing a difference at least as large as the one observed, purely from random assignment.

??? What is the effect of increasing the significance level from 0.01 to 0.05 on the probabilities of Type I and Type II errors?
: P(Type I) = α increases from 0.01 to 0.05. P(Type II) decreases, and power increases.
`;
