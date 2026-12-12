GUIDES['ap-stats'] = String.raw`
AP Statistics was revised for the 2026–27 school year; the first exam under the new framework is in May 2027. The course now has **five units** instead of nine. Transformations for nonlinear data, combining random variables, the geometric distribution, the chi-square goodness-of-fit test and inference for regression slopes were removed, and **investigative questions** (how a study's question shapes data collection, analysis and conclusions) were added. This guide follows the revised Course and Exam Description topic by topic. It is a draft and has not yet been reviewed by a statistics teacher.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 42 (4 choices each), including 2 sets of 3 questions on a shared stimulus | 90 min | 50% |
| II: Free response | 4 questions, 10 points each | 90 min | 50% |

The exam is fully digital in the Bluebook app. You may use an approved graphing calculator, and a Desmos graphing calculator is built into the app. One multiple-choice set is on probability, random variables and probability distributions; the other is on regression.

| Free-response question | What it focuses on |
|---|---|
| 1: Multi-focus on Practices 1 and 2 | Formulating investigative questions and planning data collection |
| 2: Multi-focus on Practices 3 and 4 | Analyzing data and interpreting results |
| 3: Inference | A complete confidence interval or significance test |
| 4: Multi-focus on Practices 2, 3 and 4 | Several content areas in one scenario |

| Unit | Multiple-choice weight |
|---|---|
| 1 Exploring One-Variable Data and Collecting Data | 20–30% |
| 2 Probability, Random Variables, and Probability Distributions | 15–25% |
| 3 Inference for Categorical Data: Proportions | 15–25% |
| 4 Inference for Quantitative Data: Means | 10–20% |
| 5 Regression Analysis | 10–20% |

**The four statistical practices** run through every unit: (1) **formulate questions**, (2) **collect data**, (3) **analyze data**, (4) **interpret results**. Free-response scoring rewards answers that are **in context**: name the variable, the population and the units, not just the number.

> [!tip] Habits that earn points
> - Every conclusion names the population, the parameter or variable, and the units.
> - Show the formula or the calculator command with its inputs labeled; a bare answer can lose the method point.
> - Check conditions before inference and say why each one is met in this study.
> - "Evidence for" is not "proof of". A study supports a claim; it rarely proves it.

# Unit 1 — Exploring One-Variable Data and Collecting Data

Unit 1 is the largest unit on the multiple-choice section (20–30%). It has two halves. Topics 1.1–1.9 describe one variable at a time with tables, graphs and summary statistics. Topics 1.10–1.13 cover how data are collected (samples, surveys, observational studies and experiments) and what conclusions each design allows. Free-response Question 1 draws heavily on both halves.

## 1.1 Introducing Statistics: What Can We Learn from Data?

A **statistical study** collects data from a **sample** to answer an **investigative question** about a larger **population**. Studying a sample is necessary when the population is too large, too expensive or too hard to measure in full (testing every light bulb in a factory would destroy the product).

| Term | Meaning | Symbol |
|---|---|---|
| Datum / data | One piece of information about an item or individual / a collection of such information (a **data set**) | |
| Population | All items or individuals of interest | size N |
| Sample | The subset of the population from which data are actually obtained | size n |

**The investigative question.** A study begins with a question that the data can answer. The CED adds two rules: the question should have a defined purpose fixed *before* the analysis (changing the question after looking at the results invites false findings), and it should be posed so the needed data can actually be collected and analyzed. "Are teenagers happier now?" is too vague; "What proportion of students at Central High report sleeping at least 8 hours on school nights?" names a population, a variable and something measurable.

**In context.** Every number in a study stands for something real. "The mean is 4.2" earns little; "the mean number of hours of sleep for the 50 sampled Central High students is 4.2 hours" connects the statistic to the variable, the units and the group.

> [!warn] Common confusions
> - The population is the whole group the question is about; the sample is only the subset actually measured. A conclusion about the sample is not automatically true of the population.
> - A sample size n is a count of individuals, not of variables or of questions asked.

> [!tip] Exam angle
> Free-response Question 1 can ask you to identify the population, sample and investigative question in a scenario, or to write an investigative question for a stated goal. Name the population and the variable explicitly.

??? A school surveys 120 of its 1,500 students about lunch preferences. Identify N, n and the population.
: N = 1,500 (all students at the school, the population); n = 120 (the students surveyed, the sample).

??? Why should an investigative question be fixed before the data are analyzed?
: If the question changes after seeing the results, a researcher can hunt for whatever pattern happened to appear by chance, so the "finding" may not hold for the population.

## 1.2 Variables

An **observational unit** is the individual or item on which data are recorded (a student, a car, a day). A **variable** is a characteristic that can change from one observational unit to the next. Data can include photographs, sounds, video and text, as long as each unit gets a value.

| Type | Values | Examples | Notes |
|---|---|---|---|
| **Categorical** (qualitative) | Category names or group labels | Blood type, favorite app, zip code | Numbers can be labels: averaging zip codes is meaningless |
| **Quantitative** (numerical) | Measured or counted amounts, usually with units | Height in cm, number of siblings | Arithmetic on the values makes sense |
| Discrete quantitative | A countable set of values, often whole numbers | Number of pets, goals scored | Gaps between possible values |
| Continuous quantitative | Any value in an interval (measurable, not countable) | Time, weight, temperature | Recorded values are rounded, but the variable is continuous |

A **parameter** summarizes a variable for a **population** (for example, the true proportion p of all voters who support a measure). A **statistic** summarizes a variable for a **sample** (the proportion p-hat of 600 polled voters). A statistic is usually not exactly equal to the parameter, but it is the basis for estimating it. Memory aid: **p**opulation goes with **p**arameter, **s**ample with **s**tatistic.

> [!warn] Common confusions
> - "Number of" usually signals a discrete quantitative variable; "whether" or "which" usually signals a categorical one.
> - The same idea can be recorded either way: age in years is quantitative; age group (under 18, 18–64, 65+) is categorical. The analysis depends on how it was recorded.

??? A poll of 900 adults finds that 54% support a new park. Is 54% a parameter or a statistic?
: A statistic: it summarizes the sample of 900 adults, not all adults in the population.

??? Classify: (a) a phone's area code, (b) a runner's time in seconds, (c) the number of texts sent today.
: (a) categorical (a label), (b) continuous quantitative, (c) discrete quantitative.

## 1.3 Tabular Representation and Summary Statistics for One Categorical Variable

A **frequency table** lists each category with its **count**. A **relative frequency table** lists each category's **proportion** of the total (count divided by n). Proportions, percentages and ratios carry the same information; proportions make groups of different sizes comparable.

**Worked example.** A sample of 200 students reports how they usually get to school:

| Mode | Frequency | Relative frequency |
|---|---|---|
| Bus | 84 | 84/200 = 0.42 |
| Car | 62 | 0.31 |
| Walk | 30 | 0.15 |
| Bike | 24 | 0.12 |
| Total | 200 | 1.00 |

A justified claim cites the numbers: "More students in this sample ride the bus (42%) than any other mode; fewer than 1 in 3 (31%) come by car."

> [!warn] Common confusions
> - Relative frequencies must sum to 1 (or 100%), allowing for rounding. If they sum to more, categories overlap or a count is wrong.
> - Comparing counts between two groups of different sizes is misleading; compare relative frequencies.

**Comparing two groups.** Suppose a second school's sample of 50 students includes 15 who walk. The first school has more walkers by count (30 versus 15), but the relative frequencies tell the opposite story: 30/200 = 0.15 against 15/50 = 0.30, so the second school's sample has twice the proportion of walkers.

> [!tip] Exam angle
> When a question says "use the table to justify," quote the relative frequencies (not only counts) with the context and the sample: "In this sample, 42% of students ride the bus." Claims about all students at the school need a random sample, and even then they are estimates (Unit 3).

??? In a sample of 250 shoppers, 95 paid with cash. What is the relative frequency of cash payment?
: 95/250 = 0.38, or 38% of the sampled shoppers.

## 1.4 Graphical Representations for One Categorical Variable

A **bar chart** has one bar per category; the bar's height is the count or relative frequency. Bars are separated by spaces, and their order is often arbitrary (categories have no numeric order). A **pie chart** shows each category as a slice whose share of the circle's area equals its relative frequency; it only works when the categories together make a whole.

Bar charts are usually easier to read than pie charts because comparing lengths is easier than comparing angles. To compare two data sets on the same categorical variable (for example, transportation mode at two schools of different sizes), use **side-by-side bar charts of relative frequencies**.

> [!warn] Common confusions
> - A bar chart is not a histogram. Bar charts show categories, with gaps between bars; histograms show intervals of a quantitative variable, with adjacent bars.
> - A vertical axis that starts above zero exaggerates differences between bars. Check the scale before making a claim.

> [!tip] Exam angle
> When asked to "justify a claim" from a graph, cite the specific values you read from it (for example, "about 40% versus about 25%"), not just "the bar is taller."

??? Two schools have 300 and 1,200 students. Why should a comparison of their transportation modes use relative frequencies?
: Counts would be larger at the bigger school simply because it has more students; proportions put both schools on the same scale.

## 1.5 Graphical Representations for One Quantitative Variable

| Display | How it works | Strength | Weakness |
|---|---|---|---|
| **Dotplot** | One dot per value above a number line; equal values stack | Shows every value; good for small data sets | Crowded with large n |
| **Stem-and-leaf plot** | Each value split into a stem (leading digits) and a leaf (the next digit); stems and leaves in order | Keeps the actual values and shows shape | Awkward with large n or many digits; needs a key |
| **Histogram** | Values grouped into equal-width intervals (bins); bar height is the frequency or relative frequency in each bin | Works for any n; shows shape clearly | Individual values are lost; shape can change with bin width |

**Bin width matters.** The same data can look different with wide bins (detail hidden, a bimodal pattern may vanish) and very narrow bins (a jagged, noisy picture). A histogram's bars touch because the bins cover a continuous number line.

**Cumulative relative frequency** (sometimes shown as an ogive) gives the proportion of values at or below each value; it makes percentiles easy to read.

> [!warn] Common confusions
> - In a histogram, the *height* of a bar is the count, not the value; the *position* on the horizontal axis is the value.
> - A stem-and-leaf plot needs a key such as "3 | 4 = 34 minutes"; without it the values are ambiguous.

??? In a stem-and-leaf plot with key 2 | 7 = 27, what values does the row "4 | 0 3 3 8" represent?
: 40, 43, 43 and 48.

## 1.6 Descriptions for One Quantitative Variable Distributions

The **distribution** of a variable tells what values it takes and how often. Describe it with four features, always in context:

| Feature | What to say |
|---|---|
| **Shape** | Symmetric (left half roughly mirrors the right), **skewed right** (long tail toward larger values), or **skewed left** (long tail toward smaller values). Number of peaks: **unimodal**, **bimodal**, or approximately **uniform** (no prominent peak) |
| **Center** | A typical value (median or mean; see 1.7) |
| **Variability** | How spread out the values are (range, IQR, standard deviation) |
| **Unusual features** | **Outliers** (values unusually far from the rest), **gaps** (intervals with no data), **clusters** (groups of values separated by gaps) |

!fig ap-stats/shapes.svg | Three common shapes. Skew is named for the side of the long tail. || Three histograms: a symmetric mound in the middle; a skewed-right histogram with tall bars on the left and a long tail to the right; a skewed-left histogram with tall bars on the right and a long tail to the left. || 440x300 || Original diagram by PolyFive.

Skew is named for the **tail**, not the peak. Household incomes are skewed right: most values are moderate, and a few very large incomes stretch the right tail. Scores on an easy test are often skewed left: most students score high, and a few low scores form a left tail.

> [!example] Describing a distribution
> "The distribution of commute times for the 40 sampled employees is skewed right and unimodal, with a median of about 20 minutes and an IQR of about 12 minutes. One employee's commute of 75 minutes is a possible outlier, separated from the rest by a gap from 45 to 75 minutes."

> [!tip] Exam angle
> Scoring typically requires **context** plus the relevant features. A description without the variable's name, or one that says only "it is normal," earns little.

??? A histogram of ages at a children's museum has a long tail toward older ages. Name the shape.
: Skewed right: the tail points toward larger values (the adults who accompany children).

## 1.7 Summary Statistics for One Quantitative Variable

**Measures of center.** The **mean** x-bar = (sum of values)/n. The **median** is the middle value of the ordered data (the mean of the two middle values when n is even).

**Measures of position.** The **first quartile Q1** is the median of the lower half of the ordered data and the **third quartile Q3** is the median of the upper half (when n is odd, the overall median is left out of both halves). The **pth percentile** is the value with p% of the data at or below it; Q1 and Q3 are the 25th and 75th percentiles.

**Measures of variability.** **Range** = max − min. **Interquartile range** IQR = Q3 − Q1 (the spread of the middle 50%). The **sample standard deviation** s is roughly the typical distance of the values from their mean:

s = sqrt( sum of (x_i − x-bar)^2 / (n − 1) )

Dividing by n − 1 rather than n is standard for samples. The **variance** is s squared. All three measures are 0 only when every value is identical.

**Outlier rules.** The CED names two common rules: a value more than **1.5 × IQR** below Q1 or above Q3, or a value more than **2 standard deviations** from the mean.

**Worked example.** Ten commute times in minutes: 8, 12, 15, 15, 18, 20, 22, 25, 30, 55.

| Statistic | Value |
|---|---|
| Mean | 220/10 = 22 minutes |
| Median | (18 + 20)/2 = 19 minutes |
| Q1, Q3 | Lower half 8, 12, 15, 15, 18 gives Q1 = 15; upper half 20, 22, 25, 30, 55 gives Q3 = 25 |
| IQR | 25 − 15 = 10 minutes |
| s | about 13.2 minutes |
| Fences | 15 − 1.5(10) = 0 and 25 + 1.5(10) = 40, so 55 is an outlier by the IQR rule |

Removing 55 changes the mean from 22 to about 18.3 minutes and s from about 13.2 to about 6.8 minutes, but the median moves only from 19 to 18. That is what **resistant** means: the median and IQR are barely affected by outliers, while the mean, standard deviation and range are **nonresistant**. Use the median and IQR to summarize skewed data or data with outliers; use the mean and standard deviation for roughly symmetric data without outliers.

> [!warn] Common confusions
> - The standard deviation is in the same units as the data; the variance is in squared units.
> - The two outlier rules can disagree. Here 55 is an outlier by the IQR rule; 2 standard deviations above the mean is 22 + 2(13.2), about 48.5, so 55 is an outlier by that rule too, but for other data sets one rule may flag a value the other does not. Say which rule you used.

> [!tip] Exam angle
> If asked to "justify the selection" of a summary statistic, connect it to the shape: "The distribution is strongly skewed right with an outlier, so the median is a better measure of a typical value because it is resistant."

??? Add 1 minute to every commute time in a data set. What happens to the mean, the median and the standard deviation?
: The mean and median each increase by 1 minute; the standard deviation does not change, because every value moves the same distance and the spread is unchanged.

??? A data set has Q1 = 40 and Q3 = 60. Is 95 an outlier by the 1.5 × IQR rule?
: IQR = 20, so the upper fence is 60 + 30 = 90. Since 95 > 90, it is an outlier.

## 1.8 Graphical Representations of Summary Statistics for One Quantitative Variable

A **boxplot** displays the **five-number summary**: minimum, Q1, median, Q3, maximum. The box runs from Q1 to Q3 (the middle 50% of the data) with a line at the median. Whiskers extend to the minimum and maximum, each covering about 25% of the data. When there are outliers, the whiskers stop at the most extreme values that are not outliers, and outliers are marked individually (often with an asterisk or dot).

!fig ap-stats/boxplot.svg | Boxplot of the ten commute times from 1.7: the whisker stops at 30, the largest value inside the upper fence of 40, and 55 is plotted as an outlier. || Boxplot on a scale from 0 to 60 minutes: left whisker from 8 to 15, box from 15 to 25 with the median line at 19, right whisker from 25 to 30, a dashed upper fence at 40, and an asterisk marking an outlier at 55. || 440x270 || Original diagram by PolyFive.

**Shape from summary statistics.** In a roughly symmetric distribution the mean and median are close. In a **right-skewed** distribution the long right tail pulls the mean **above** the median; in a **left-skewed** distribution the mean is usually **below** the median. On a boxplot, skew shows as a longer whisker and a longer side of the box on the side of the tail.

> [!warn] Common confusions
> - A boxplot cannot show modes, gaps or clusters, and it hides sample size. Two very different distributions can have the same boxplot.
> - A longer section of a boxplot does not hold more data; each of the four sections holds about 25% of the values. A longer section means those values are more spread out.
> - "Mean greater than median" suggests right skew but does not prove it; a single outlier can do the same.

??? In a boxplot, the median line is near Q1 and the right whisker is long. Describe the likely shape.
: Skewed right: the values above the median are more spread out than the values below it.

??? A set of home prices has a mean of 410,000 dollars and a median of 325,000 dollars. What does this suggest?
: The distribution is probably skewed right: a few very expensive homes pull the mean above the median.

## 1.9 Comparisons of the Distributions for One Quantitative Variable

To compare two or more distributions, use **parallel (side-by-side) boxplots**, back-to-back stem-and-leaf plots, or dotplots or histograms on the **same scale**. A complete comparison addresses **shape, center, variability and unusual features**, uses comparative words ("greater than," "about the same as"), cites values, and stays in context.

> [!example] A comparison that earns credit
> "The median commute for Area A (32 minutes) is greater than for Area B (24 minutes). Area A's commutes are also more variable (IQR 18 versus 9 minutes). Area A's distribution is skewed right with one high outlier; Area B's is roughly symmetric with no outliers."

**Standardized scores.** A **z-score** tells how many standard deviations a value lies above or below the mean:

z = (x − mu) / sigma

using the population mean mu and standard deviation sigma (or x-bar and s when the parameters are unknown). Positive z means above the mean; negative means below. Z-scores compare relative positions across distributions measured on different scales.

**Worked example.** Ana scores 88 on a history test (mean 75, SD 8) and 31 on a chemistry test (mean 26, SD 3). Her z-scores are (88 − 75)/8 = 1.625 and (31 − 26)/3, about 1.67. Relative to classmates, Ana's chemistry score is very slightly better, although the raw history score is far higher.

> [!warn] Common confusions
> - Listing each distribution's features separately is a description, not a comparison. Use comparative language for each feature.
> - A z-score does not tell you a percentile unless the distribution's shape is known (for example, approximately normal; see 2.11).

??? A value has z = −2.5. Interpret it.
: The value is 2.5 standard deviations below the mean of its distribution.

## 1.10 The Investigative Question Revisited and Data Collection

The revised course treats a full **investigative question** as having three components:

| Component | Guides | Example (commuting study) |
|---|---|---|
| 1. Data collection | Names the variable(s) of interest | "The two areas and daily commute times" |
| 2. Analysis | Names the parameter and the goal: for a test, the direction of the alternative (greater, less, not equal, association); for an interval, estimating the parameter within a range | "Is the mean commute time longer in Area A than in Area B?" |
| 3. Conclusions | Names the population the conclusion applies to and, for a randomized experiment, whether a cause-and-effect conclusion is possible | "...for all workers in the two areas" |

**Types of study.**

| Study | What happens | Conclusions |
|---|---|---|
| **Census** | Data from every member of the population | Describes the population exactly (no sampling variability) |
| **Sample survey** | Standard questions asked of a sample of people (an observational study) | Generalize to the population only if the sample was random |
| **Observational study** | Variables are recorded; no treatments are imposed. **Retrospective**: units selected now, past data gathered. **Prospective**: units selected now and followed into the future | Association only, never cause and effect |
| **Experiment** | Researchers **assign treatments** to experimental units and measure a response | Cause and effect, if treatments were randomly assigned |

In an experiment, the **experimental unit** is what receives a treatment (people are called **subjects** or **participants**). The **explanatory variable** (factor) has levels imposed by the researcher; the levels, or combinations of levels across factors, are the **treatments**. The **response variable** is the outcome measured afterward.

A **confounding variable** in an observational study offers an alternative explanation for an observed association. Students who eat breakfast earn higher grades on average, but families that serve breakfast may also differ in income, sleep schedules and support for homework; any of these could explain the grades.

**Scope of inference: two questions.**

| | Treatments randomly assigned | Not randomly assigned |
|---|---|---|
| **Units randomly selected** | Cause and effect; generalize to the population | Association only; generalize to the population |
| **Not randomly selected** | Cause and effect, but only for units like those studied | Association only, only for units like those studied |

Random **selection** allows generalization to the population; random **assignment** allows cause-and-effect conclusions. A sample is not random when units are chosen deliberately or volunteer.

> [!tip] Exam angle
> Question 1 can ask you to write or complete an investigative question. Name the variables, the parameter or comparison, and the population; for a test, make the direction explicit.

??? Researchers survey a random sample of 2,000 adults and find that those who exercise more report less stress. Can they conclude exercise reduces stress?
: No. This is an observational study: no treatment was assigned, so confounding variables (such as free time or health) could explain the association. Random sampling does allow generalizing the association to adults like those in the population sampled.

??? What is the difference between a retrospective and a prospective observational study?
: A retrospective study gathers past data on units selected now; a prospective study selects units now and follows them forward in time.

## 1.11 Random Sampling

Random sampling uses chance, not human choice, to pick units, so the sample tends to resemble the population and the results can be generalized. Most sampling is **without replacement** (a unit can be chosen only once); **with replacement**, a chosen unit is returned and could be selected again.

| Method | How | When it is useful |
|---|---|---|
| **Simple random sample (SRS)** | Every possible sample of size n is equally likely (random number generator, numbered slips) | The baseline method when a full list of the population exists |
| **Stratified random sample** | Split the population into non-overlapping **strata** of similar units; take an SRS within each stratum; combine | Strata differ on the response (grade levels, regions); gives more precise estimates and guarantees each group is represented |
| **Cluster sample** | Split the population into **clusters** (usually by location); randomly select whole clusters and include every unit in them | Saves time and cost when the population is spread out (classrooms, city blocks) |
| **Systematic random sample** | Random starting point, then every kth unit | Quick with a list or a stream of units; risky if the list has a repeating pattern |

**Strata versus clusters.** Strata should be **alike within** (homogeneous) so that sampling every stratum reduces variability. Clusters are ideally **mixed within**, each a small version of the population, because only some clusters are sampled.

> [!example] Describing an SRS so it earns credit
> "Number the 1,200 students from 1 to 1,200. Use a random number generator to select 80 different integers from 1 to 1,200, ignoring repeats. Survey the students with those numbers." A complete description names the frame, the labels, the random mechanism and how repeats are handled.

??? A principal randomly selects 4 of 30 homerooms and surveys every student in them. Which method is this?
: A cluster sample: whole homerooms (clusters) are selected at random and every unit in them is included.

??? Why would stratifying by grade level help in a survey about homework hours?
: Homework hours likely differ by grade. Sampling within each grade guarantees every grade is represented and reduces the variability of the estimate.

## 1.12 Potential Problems with Sampling

**Bias** is a systematic error in the sampling method: the statistic tends to be consistently larger, or consistently smaller, than the parameter. Bias is a property of the *method*, so a larger sample does **not** fix it.

| Bias | Cause | Example |
|---|---|---|
| **Voluntary response** | The sample consists of people who choose to respond | An online poll on a sports site; people with strong opinions respond most |
| **Undercoverage** | Part of the population is left out of, or less likely to be in, the sampling frame | A landline phone survey misses households with only cell phones |
| **Nonresponse** | Selected individuals cannot be reached or refuse, and they differ from those who respond | Busy parents do not return a survey about free time |
| **Response bias** | Answers tend to differ from the truth in one direction: leading or confusing wording, self-report, interviewer effects | "Don't you agree the unsafe intersection needs a light?"; underreported speeding |
| **Convenience sampling** | Units easiest to reach are chosen | Surveying shoppers at one mall entrance |

To earn credit when explaining bias, name the bias, explain **how** the selected units differ from the population, and say the **direction** of the error ("the sample proportion would likely overestimate the proportion of all students who...").

> [!warn] Common confusions
> - **Undercoverage** happens before anyone is contacted (the frame misses people); **nonresponse** happens after people are selected (they do not answer).
> - Random sampling eliminates selection bias but not response bias: a random sample asked a leading question still gives biased answers.
> - Sampling variability (random differences between samples) is not bias; it shrinks as n grows.

??? A magazine asks readers to mail in opinions on a tax, and 85% of 4,000 responses oppose it. Why is 85% likely a poor estimate?
: Voluntary response bias: readers who feel strongly (probably opponents) are most likely to respond, so the sample likely overstates opposition. The large number of responses does not fix this.

## 1.13 Experimental Design

**A well-designed experiment has four elements:**
1. **Comparison** of at least two treatment groups (one may be a **control group**).
2. **Random assignment** of treatments to experimental units.
3. **Replication**: more than one experimental unit per treatment.
4. **Direct control** of extraneous variables (keeping conditions such as dosage time or temperature the same for all units).

A **control group** gives a baseline. It may receive a **placebo**, an inactive treatment; the **placebo effect** is the difference between the average response to a placebo and the average response to no treatment. In a **single-blind** experiment, either the subjects or the researchers who interact with them do not know who received which treatment; in a **double-blind** experiment, neither does. Blinding prevents expectations from changing the responses or the measurements.

**Why randomize?** Random assignment makes the treatment groups as similar as possible on every extraneous variable, measured or not, so a difference in response can be attributed to the treatments. A **confounding variable** in an experiment is one related to the explanatory variable so that its effect cannot be separated from the treatment's; good design reduces this risk.

| Design | How | Purpose |
|---|---|---|
| **Completely randomized** | Treatments assigned to all units at random | Simple; relies on randomization alone |
| **Randomized block** | Group units into **blocks** of similar units (by a variable that affects the response), then randomly assign treatments **within each block** | Separates variation due to the blocking variable, giving more precise comparisons |
| **Matched pairs** | A block design with two treatments: pairs of similar units, one treatment each at random, or each unit gets both treatments in random order | Controls for individual differences; very precise for two treatments |

!fig ap-stats/block-design.svg | A randomized block design for the fertilizer example: treatments are randomly assigned within each block. || Flowchart: 40 garden plots split into Block 1, 20 plots in full sun, and Block 2, 20 plots in shade. Within each block a random assignment sends 10 plots to fertilizer A and 10 to fertilizer B. Growth is compared within each block. || 440x300 || Original diagram by PolyFive.

> [!example] Blocking
> To compare two fertilizers on 40 plots, half in full sun and half in shade: form a sun block and a shade block, then randomly assign each fertilizer to 10 plots within each block. Sunlight's effect on growth is then separated from the fertilizer comparison.

**Scope.** Random assignment allows cause-and-effect conclusions. Experiments on people usually use **volunteers**, because random selection of subjects is often unethical or impractical; the results then generalize only to people similar to the volunteers.

> [!warn] Common confusions
> - Random **assignment** (who gets which treatment) is not random **selection** (who is in the study).
> - **Blocking** is done *before* random assignment and on a variable that affects the response; it is not the same as **stratifying**, which is for sampling.
> - **Replication** within a study means several units per treatment; it is not repeating the whole study.

??? Why is random assignment, not random selection, the key to cause-and-effect conclusions?
: Random assignment balances extraneous variables across treatment groups, so the treatments are the only systematic difference between groups. Random selection only makes the sample represent the population.

??? Twins are used to compare two reading programs; one twin in each pair is randomly assigned each program. Name the design and its advantage.
: A matched pairs design. Twins are alike in genetics and home environment, so differences within each pair mostly reflect the programs, which makes the comparison more precise.

??? In a double-blind study of a pain medication, who does not know the treatment assignments?
: Neither the subjects nor the researchers who interact with them or measure their responses.

# Unit 2 — Probability, Random Variables, and Probability Distributions

Unit 2 (15–25% of the multiple-choice section, plus one 3-question set) moves from describing data to modeling chance. It starts with two-way tables, which connect data to probability, then builds the rules of probability, random variables, the binomial and normal distributions, and the idea of a sampling distribution that every inference procedure in Units 3 and 4 depends on.

## 2.1 Tabular and Graphical Representations for the Distributions of Two Categorical Variables

A **two-way table** (contingency table) counts observational units by two categorical variables at once: one variable defines the rows, the other the columns, and each cell holds the count for one combination.

**Running example.** A random sample of 400 students at a school records grade level and whether the student plays a school sport:

| | Plays a sport | Does not | Total |
|---|---|---|---|
| 9th grade | 108 | 72 | 180 |
| 12th grade | 88 | 132 | 220 |
| Total | 196 | 204 | 400 |

**Graphs for two categorical variables.**
- **Side-by-side bar chart**: bars for each category of one variable, grouped by the other.
- **Segmented (stacked) bar chart**: one bar per group, each scaled to 100% and divided into segments by the other variable's categories. Best for comparing *proportions* across groups.
- **Mosaic plot**: a segmented bar chart whose bar *widths* are proportional to group sizes, so it shows both the conditional proportions and how large each group is.

!fig ap-stats/segmented-bar.svg | Segmented bar chart of the running example: 60% of 9th graders and 40% of 12th graders play a sport. || Two bars scaled to 100%. The 9th-grade bar is shaded 60% for plays a sport and 40% for does not; the 12th-grade bar is shaded 40% for plays and 60% for does not. || 440x275 || Original diagram by PolyFive.

Two variables are **associated** if the distribution of one differs across the categories of the other. If the segmented bars for 9th and 12th graders were divided at the same height, grade and sport participation would show no association in this sample.

> [!warn] Common confusions
> - Segmented bar charts must compare percentages within each group, not raw counts, when the groups differ in size.
> - Association is not causation. Two-way tables from observational data cannot show that one variable causes the other.

??? In a segmented bar chart of the running example, 60% of the 9th-grade bar and 40% of the 12th-grade bar are shaded "plays a sport." What does this show?
: An association between grade level and sport participation in the sample: a higher proportion of 9th graders play a sport.

## 2.2 Summary Statistics for Two Categorical Variables

| Relative frequency | Computed as | Running example |
|---|---|---|
| **Joint** | One cell / table total | 9th graders who play: 108/400 = 0.27 |
| **Marginal** | A row or column total / table total | All who play: 196/400 = 0.49 |
| **Conditional** | One cell / the total of its row (or column): restricted to one category | Among 9th graders, proportion who play: 108/180 = 0.60 |

Conditional relative frequencies are the tool for **association**. Among 9th graders 0.60 play a sport; among 12th graders 88/220 = 0.40 do. Because these differ, grade level and sport participation are associated in this sample. To justify a claim, report both conditional proportions and compare them in context.

> [!warn] Common confusions
> - The **condition** is the denominator. "Proportion of sport players who are 9th graders" is 108/196, about 0.55; "proportion of 9th graders who play a sport" is 108/180 = 0.60. Different questions, different answers.
> - Comparing counts (108 versus 88) is misleading when groups differ in size; compare conditional proportions.

> [!tip] Exam angle
> A full answer about association names the two conditional proportions, compares them and states the context: "In this sample, 60% of 9th graders play a sport compared with 40% of 12th graders, so sport participation is associated with grade level." Comparing distributions in a segmented bar chart (2.1) is the same comparison drawn as bars.

??? Using the running example, what proportion of non-players are 12th graders?
: 132/204, about 0.65.

## 2.3 Estimating Probabilities Using Simulation

A **random process** produces outcomes determined by chance. An **outcome** is the result of one trial; an **event** is a collection of outcomes. The **probability** of an event is its **long-run relative frequency**: the proportion of times it occurs in a very large number of trials.

The **law of large numbers**: for independent trials, as the number of trials grows, the relative frequency of an event settles closer and closer to a single value, its probability. It says nothing about the short run: after five heads in a row, a fair coin is not "due" for tails.

**Simulation** imitates a random process to estimate a probability. A complete simulation description states:
1. **Model**: how chance outcomes are assigned (for example, digits 0–6 = made free throw, 7–9 = miss, for a 70% shooter).
2. **One trial**: what is generated and what is recorded (generate 5 random digits; record the number of made shots).
3. **Repeat** many times and report the relative frequency of the event of interest as the estimate.

> [!example] Simulation
> To estimate the chance that a 70% shooter makes all 5 free throws: generate 5 random digits from 0 to 9 (each digit equally likely, independent); count a trial as a success if all 5 digits are 0–6. After 1,000 trials, 172 successes give an estimate of 0.172. (The exact value is 0.7^5, about 0.168.)

??? Does the law of large numbers say that after many losses a gambler is more likely to win the next bet?
: No. Each trial is independent; the law describes the long-run relative frequency, not a correction in the short run.

## 2.4 Introduction to Probability

The **sample space** S is the set of all possible non-overlapping outcomes, and P(S) = 1. Every probability is between 0 and 1 inclusive. When all outcomes are **equally likely**:

P(E) = (number of outcomes in E) / (total number of outcomes in S)

The **complement** of E (written E', E^C or "not E") is every outcome not in E, and P(E') = 1 − P(E). The complement often makes "at least one" problems easy: P(at least one) = 1 − P(none).

**Examples.** Rolling one fair die, P(even) = 3/6 = 0.5. Picking one student at random from the running example, P(plays a sport) = 196/400 = 0.49, so P(does not play) = 0.51.

**Interpreting a probability.** A probability is a long-run relative frequency (2.3): P(plays a sport) = 0.49 means that if we selected a student at random from these 400 many times, about 49% of the selections would be sport players. It does not promise 49 players in every 100 selections.

**Worked example (at least one).** Select 5 students at random, with replacement, from the running example. Each is a non-player with probability 0.51, and the selections are independent, so P(no sport players) = 0.51^5, about 0.035, and P(at least one sport player) = 1 − 0.035, about 0.965. Listing every way to get "at least one" would take 31 cases; the complement takes one line.

> [!warn] Common confusions
> - "Equally likely" must be justified. The outcomes "rain" and "no rain" are not each 0.5 just because there are two.
> - The complement of "at least one" is "none," not "exactly one" or "at most one."

??? Three fair coins are tossed. What is P(at least one head)?
: P(no heads) = (1/2)^3 = 1/8, so P(at least one head) = 1 − 1/8 = 7/8.

## 2.5 Mutually Exclusive Events

The **joint probability** P(A ∩ B) is the probability that A and B both occur (the **intersection**). Events A and B are **mutually exclusive** (disjoint) if they cannot occur together, so P(A ∩ B) = 0.

In the running example, "9th grader" and "12th grader" are mutually exclusive for one selected student. "9th grader" and "plays a sport" are not: P(9th ∩ sport) = 108/400 = 0.27, which is not 0.

**Worked example.** Roll two fair dice (36 equally likely outcomes). "The sum is 7" (6 outcomes) and "doubles" (6 outcomes) are mutually exclusive, because a double always has an even sum. So P(sum 7 and doubles) = 0, and P(sum 7 or doubles) = 6/36 + 6/36 = 12/36, about 0.33, with nothing to subtract (the addition rule in 2.7). "Sum is 8" and "doubles" are not mutually exclusive: (4, 4) is in both.

> [!warn] Common confusions
> - Mutually exclusive is **not** the same as independent. Disjoint events with nonzero probabilities are always **dependent**: if one happens, the other cannot, so knowing one changes the probability of the other.

> [!tip] Exam angle
> To justify that two events are mutually exclusive, show that their joint probability is 0 (no outcomes in common), not just that they "seem different."

??? A card is drawn from a standard deck. Are "heart" and "king" mutually exclusive?
: No: the king of hearts is both, so P(heart ∩ king) = 1/52, not 0.

## 2.6 Conditional Probability

The probability of A **given** that B has occurred is

P(A | B) = P(A ∩ B) / P(B)

It restricts attention to the outcomes in B. In the running example, P(sport | 9th) = 0.27/0.45 = 0.60, the same as the conditional relative frequency 108/180.

The **general multiplication rule** rearranges the definition: P(A ∩ B) = P(A) · P(B | A). It handles sequences of events where the first outcome changes the second.

**Example.** Two students are chosen without replacement from a club of 10 seniors and 15 juniors. P(both seniors) = (10/25)(9/24) = 90/600 = 0.15. The second fraction is conditional: after one senior is chosen, 9 of the remaining 24 are seniors.

**Tree diagrams** organize multi-stage problems: multiply along branches for "and," add the ends of branches for "or."

> [!warn] Common confusions
> - P(A | B) and P(B | A) are different. P(positive test | disease) can be high while P(disease | positive test) is low when the disease is rare.

??? A test detects a disease with P(positive | disease) = 0.95; P(positive | no disease) = 0.10; 2% of people have the disease. Find P(disease | positive).
: P(disease ∩ positive) = 0.02(0.95) = 0.019; P(no disease ∩ positive) = 0.98(0.10) = 0.098. P(disease | positive) = 0.019/(0.019 + 0.098), about 0.16.

## 2.7 Independent Events and Unions of Events

Events A and B are **independent** if knowing whether one occurred does not change the probability of the other:

P(B | A) = P(B), and then P(A ∩ B) = P(A) · P(B).

To check independence from data, compare P(B | A) with P(B). In the running example P(sport | 9th) = 0.60 but P(sport) = 0.49, so grade and sport are **not** independent for a randomly selected student.

The **union** A ∪ B means A or B or both. The **addition rule**:

P(A ∪ B) = P(A) + P(B) − P(A ∩ B)

Subtracting the intersection avoids counting the overlap twice. For mutually exclusive events the last term is 0. In the running example, P(9th ∪ sport) = 0.45 + 0.49 − 0.27 = 0.67.

> [!warn] Common confusions
> - Multiplying P(A)·P(B) for the intersection is valid **only** when A and B are independent; otherwise use P(A)·P(B | A).
> - "Or" in statistics is inclusive: it includes both.

??? P(A) = 0.3, P(B) = 0.5 and A and B are independent. Find P(A ∪ B).
: P(A ∩ B) = 0.15, so P(A ∪ B) = 0.3 + 0.5 − 0.15 = 0.65.

## 2.8 Introduction to Random Variables and Probability Distributions

A **random variable** takes numerical values determined by a random process. A **discrete** random variable has a countable set of values. Its **probability distribution** gives the probability of each value; the probabilities are each between 0 and 1 and sum to 1. A distribution can be shown as a table, a graph (a histogram of probabilities) or a formula, and it can come from probability rules or be estimated by simulation.

**Example.** X = number of cars owned by a randomly selected household in a town (hypothetical):

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X = x) | 0.10 | 0.35 | 0.40 | 0.15 |
| P(X ≤ x) (cumulative) | 0.10 | 0.45 | 0.85 | 1.00 |

P(X ≥ 2) = 0.40 + 0.15 = 0.55. The **cumulative** distribution gives P(X ≤ x) and makes "at most" questions quick.

**Checking a distribution.** A table is a valid probability distribution only if every probability is between 0 and 1 and the probabilities sum to 1. A table with 0.3, 0.4 and 0.4 is not valid (the sum is 1.1).

> [!warn] Common confusions
> - For a discrete random variable, "at least 2" (P(X ≥ 2) = 0.55) and "more than 2" (P(X > 2) = 0.15) are different; read the inequality carefully.
> - X is the random variable; x is one of its possible values. P(X = 2) = 0.40 is the probability that a randomly selected household owns exactly 2 cars, not the proportion of cars.

> [!tip] Exam angle
> Write probabilities with the variable defined in context ("Let X = the number of cars owned by a randomly selected household") and show the values added, such as P(X ≥ 2) = 0.40 + 0.15.

??? A distribution lists P(X = 1) = 0.2, P(X = 2) = 0.5, P(X = 3) = k. Find k.
: Probabilities sum to 1, so k = 0.3.

## 2.9 Parameters of Random Variables

The **mean** or **expected value** of a discrete random variable is a parameter:

mu_X = E(X) = sum of x_i · P(x_i)

It is the **long-run average** value of X over many repetitions, and it need not be a possible value of X. The **standard deviation**

sigma_X = sqrt( sum of (x_i − mu_X)^2 · P(x_i) )

is the typical distance between X and its mean over the long run; its square is the **variance**.

**Worked example (cars per household).** mu_X = 0(0.10) + 1(0.35) + 2(0.40) + 3(0.15) = 1.6 cars. Variance = (0 − 1.6)^2(0.10) + (1 − 1.6)^2(0.35) + (2 − 1.6)^2(0.40) + (3 − 1.6)^2(0.15) = 0.256 + 0.126 + 0.064 + 0.294 = 0.74, so sigma_X is about 0.86 car.

**Interpretation in context:** "Over many randomly selected households in this town, the average number of cars would be about 1.6, and the number of cars typically differs from 1.6 by about 0.86."

> [!warn] Common confusions
> - The expected value is not "the most likely value." Here the most likely value is 2 but the mean is 1.6.
> - The revised course does not include combining random variables (means and variances of sums or differences); those rules return in Units 3 and 4 only through the formulas given for differences of sample statistics.

??? A game costs 5 dollars to play; you win 20 dollars with probability 0.2 and nothing otherwise. What is the expected net gain per play?
: E(win) = 20(0.2) = 4 dollars, so the expected net gain is 4 − 5 = −1 dollar: on average a player loses 1 dollar per game in the long run.

## 2.10 The Binomial Distribution

A **binomial random variable** X counts successes in n trials when four conditions hold (memory aid **BINS**):
- **B**inary: each trial is a success or a failure.
- **I**ndependent trials.
- **N**: a fixed number of trials.
- **S**ame probability of success p on every trial.

The **binomial probability function**:

P(X = x) = C(n, x) · p^x · (1 − p)^(n − x), for x = 0, 1, ..., n

where C(n, x) = n! / (x!(n − x)!) counts the arrangements of x successes among n trials. The mean and standard deviation are

mu_X = np, sigma_X = sqrt( np(1 − p) )

**Worked example.** A 30% three-point shooter takes 10 independent shots. X = number made is binomial with n = 10, p = 0.3.
- P(X = 3) = C(10, 3)(0.3)^3(0.7)^7 = 120(0.027)(0.0824), about 0.267.
- P(X ≤ 1) = P(0) + P(1), about 0.149 (calculator: binomcdf(10, 0.3, 1)).
- P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.7^10, about 0.972.
- mu_X = 10(0.3) = 3 shots made; sigma_X = sqrt(2.1), about 1.45 shots.

**Interpretation:** "If this player took many sets of 10 shots, the player would make 3 per set on average, and the number made would typically vary from 3 by about 1.45 shots."

**Sampling without replacement.** Draws without replacement are not independent, but if the sample is less than **10%** of the population, the probabilities barely change and the binomial model is a good approximation.

**Simulation.** Binomial probabilities can also be estimated by simulation: assign digits to success with probability p, generate n per trial, record the count, repeat.

> [!warn] Common confusions
> - A count with no fixed number of trials (shots until the first miss) is not binomial. The geometric distribution that models it was removed from the revised course.
> - On a calculator, binompdf gives P(X = x); binomcdf gives P(X ≤ x). For P(X ≥ x), use 1 − binomcdf(n, p, x − 1).

??? Is X binomial: the number of aces when 5 cards are dealt from one deck?
: Not exactly: the draws are without replacement and 5 is about 10% of 52, so the probability of an ace changes noticeably from card to card; the trials are not independent.

??? For n = 50 and p = 0.4, find the mean and standard deviation of X.
: mu = 20; sigma = sqrt(50 × 0.4 × 0.6) = sqrt(12), about 3.46.

## 2.11 The Normal Distribution

A **continuous random variable** can take any value in an interval; probabilities are **areas** under a density curve, and the total area is 1. The probability of any single exact value is 0.

A **normal distribution** is continuous, unimodal, symmetric and bell-shaped, completely determined by its mean mu and standard deviation sigma, written N(mu, sigma). A smaller sigma gives a taller, narrower curve; a larger sigma a shorter, wider one. The **standard normal** distribution is N(0, 1); z-scores convert any normal distribution to it.

**Empirical rule (68–95–99.7).** In a normal distribution about 68% of values lie within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3.

!fig ap-stats/normal-empirical.svg | The empirical rule for a normal distribution. || Bell-shaped normal curve with the mean in the center. The region within 1 standard deviation is shaded darkest and labeled 68%; lighter shading marks about 95% within 2 standard deviations and about 99.7% within 3. || 440x290 || Original diagram by PolyFive.

**Calculations.** Use z = (x − mu)/sigma with a table, or technology (normalcdf for areas, invNorm for boundaries). Suppose adult heights in a population are modeled as N(64.5, 2.5) inches (a hypothetical model).
- P(X > 68): z = (68 − 64.5)/2.5 = 1.4; the area to the right is about 0.081.
- P(62 < X < 67): within 1 SD of the mean, about 0.68.
- 90th percentile: invNorm(0.90) gives z of about 1.28, so x = 64.5 + 1.28(2.5), about 67.7 inches.
- Most extreme 5% (both tails): split 2.5% into each tail; z = ±1.96, so the cutoffs are about 59.6 and 69.4 inches.

> [!tip] Exam angle
> Show your work in a form a reader can check: name the distribution and its parameters, give the boundary and direction, and the result, for example "X ~ N(64.5, 2.5); P(X > 68) = 0.081." Calculator syntax alone (normalcdf(68, 1E99, 64.5, 2.5)) may not earn full credit unless the inputs are labeled.

> [!warn] Common confusions
> - Many real distributions are not normal. Use normal calculations only when the problem says so or the data support it.
> - For a continuous variable P(X > 68) and P(X ≥ 68) are equal; for a discrete variable they are not.

??? Scores are N(500, 100). What proportion score between 300 and 700?
: 300 and 700 are 2 standard deviations from the mean, so about 95%.

??? Which is relatively higher: a score at the 85th percentile of one normal distribution or a z-score of 0.8 on another?
: z = 0.8 is about the 79th percentile, so the 85th-percentile score is relatively higher.

## 2.12 Sampling Distributions and the Central Limit Theorem

A **sampling distribution** is the distribution of a statistic (such as a sample mean or a sample proportion) over **all possible samples** of a given size from a population. It is the bridge to inference: it shows how much a statistic varies from sample to sample, so we can judge how far a single sample's statistic is likely to be from the parameter.

**Simulating a sampling distribution.** Assume a value of the parameter, draw many random samples of size n, compute the statistic for each and graph the results. The graph approximates the sampling distribution.

**Randomization distribution.** In an experiment, re-randomize: repeatedly shuffle the observed responses between the treatment groups at random, recompute the statistic (for example, the difference in group means) each time, and graph the results. This approximates the sampling distribution of the statistic if the treatment had no effect; an observed difference far out in its tail is evidence of a real effect.

**Central limit theorem (CLT).** The sampling distribution of the mean of a random sample is approximately normal in shape, and the approximation improves as the sample size grows, even when the population itself is not normal. (Units 3 and 4 give the mean and standard deviation of these sampling distributions: for example, the standard deviation of x-bar is sigma/sqrt(n).)

!fig ap-stats/clt.svg | The central limit theorem: means of samples of 36 from a strongly skewed population have an approximately normal distribution with the same center and a much smaller spread. || Left: a strongly right-skewed population curve with its mean marked. Right: a narrow, symmetric, bell-shaped curve for the sample means, centered at the same mean. || 440x285 || Original diagram by PolyFive.

> [!warn] Common confusions
> - Three distributions are easy to mix up: the **population** distribution (all individuals), the distribution of **one sample's data**, and the **sampling distribution** of a statistic (one value per sample). The CLT is about the third.
> - The CLT does not make the population or the sample data normal; only the distribution of sample means becomes approximately normal.

??? A population of wait times is strongly skewed right. Describe the shape of the sampling distribution of the sample mean for random samples of size 60.
: Approximately normal, by the central limit theorem, because n = 60 is large.

??? In a randomization distribution of differences in mean scores, only 3 of 1,000 shuffles gave a difference as large as the observed one. What does this suggest?
: An observed difference this large would rarely happen by chance alone if the treatment had no effect, so the data give convincing evidence that the treatment had an effect.

# Unit 3 — Inference for Categorical Data: Proportions

Unit 3 (15–25% of the multiple-choice section, and the usual home of free-response Question 3) introduces **statistical inference**: using a sample to draw conclusions about a population, with a stated level of uncertainty. Every procedure follows the same pattern, so learn it once: **identify** the procedure and parameter, **check conditions**, **calculate**, and **conclude in context**. The unit covers one proportion, the difference of two proportions, and chi-square tests for two-way tables.

> [!key] The four-step pattern (for every interval and test)
> 1. **State**: the parameter(s) in context, the confidence level or the hypotheses and significance level.
> 2. **Plan**: name the procedure and verify its conditions with numbers from the problem.
> 3. **Do**: the statistic, standard error, and the interval or test statistic and p-value.
> 4. **Conclude**: answer the investigative question in context, about the population.

## 3.1 Estimators

A **point estimator** is a statistic used to estimate a parameter: the sample proportion p-hat estimates the population proportion p; x-bar estimates mu. The value it gives for one sample is a **point estimate**.

An estimator is **unbiased** if, on average over all possible samples, it neither overestimates nor underestimates the parameter: the mean of its sampling distribution equals the parameter. p-hat and x-bar are unbiased estimators of p and mu (when samples are random). A good estimator is also **precise** (low variability), and variability shrinks as the sample size grows.

| | Low variability | High variability |
|---|---|---|
| **Unbiased** | Estimates cluster tightly around the parameter (best) | Centered on the parameter but scattered |
| **Biased** | Consistently off in one direction, tightly grouped | Off-center and scattered |

> [!warn] Common confusions
> - A larger sample reduces **variability**, not **bias**. A biased method (see 1.12) stays biased however large the sample is.
> - "Unbiased" is about the long-run average of the estimator, not about any one estimate being correct.

**Examples.** The sample maximum is a **biased** estimator of the population maximum: a sample can never exceed the largest population value, and it usually misses it, so on average it underestimates. The sample range likewise underestimates the population range. By contrast, p-hat from a random sample is unbiased, and its variability shrinks as n grows: quadrupling the sample size halves the standard deviation of p-hat (3.2).

> [!tip] Exam angle
> To choose between estimators from simulated sampling distributions, compare center (bias) first, then spread (variability). Justify with the graph: "Estimator A's distribution is centered at the parameter value, so it is unbiased; it also has less spread than B."

??? Simulated sampling distributions of two estimators are centered at 50 and 54; the parameter is 50. Which estimator is biased?
: The one centered at 54: on average it overestimates the parameter.

## 3.2 Sampling Distributions for Sample Proportions

For random samples of size n from a population with proportion p, the sampling distribution of p-hat has

mean mu_p-hat = p, standard deviation sigma_p-hat = sqrt( p(1 − p) / n )

**Conditions.** The standard deviation formula requires **randomness** (a random sample) and, when sampling without replacement, the **10% condition** (n ≤ 0.10N, so draws are nearly independent). The shape is approximately normal when the **large counts** condition holds: np ≥ 10 and n(1 − p) ≥ 10 (expected successes and failures).

**Worked example.** Suppose 62% of a city's adults support a transit plan. For random samples of 200 adults: mean 0.62; standard deviation sqrt(0.62 × 0.38/200), about 0.034. Checks: 200 is far less than 10% of the city's adults; 200(0.62) = 124 and 200(0.38) = 76 are both at least 10, so the distribution is approximately normal. P(p-hat < 0.55): z = (0.55 − 0.62)/0.034, about −2.04, giving about 0.021. Interpretation: "In about 2% of random samples of 200 adults from this city, fewer than 55% would support the plan."

> [!warn] Common confusions
> - Quadrupling the sample size halves the standard deviation (it depends on sqrt(n)).
> - The 10% condition protects the standard deviation formula; the large counts condition protects the normal shape. They are different checks.

??? For p = 0.1 and n = 50, is the sampling distribution of p-hat approximately normal?
: No: np = 5 is less than 10, so the distribution is skewed right.

## 3.3 Constructing a Confidence Interval for a Population Proportion

A **confidence interval** gives a range of plausible values for a parameter:

point estimate ± margin of error = p-hat ± z* · sqrt( p-hat(1 − p-hat) / n )

This is the **one-sample z-interval for a proportion**.

- **Standard error** SE = sqrt( p-hat(1 − p-hat)/n ): an estimate of the standard deviation of the sampling distribution, using p-hat because p is unknown. It measures how far p-hat typically is from p.
- **Critical value** z*: the boundaries enclosing the middle C% of the standard normal distribution: 1.645 for 90%, 1.96 for 95%, 2.576 for 99%.
- **Margin of error** = z* × SE, half the interval's width.

**Conditions:** random sample; 10% condition; the **observed** successes n·p-hat and failures n(1 − p-hat) are at least 10.

**Worked example.** In a random sample of 500 registered voters in a state, 290 (p-hat = 0.58) support a ballot measure. Conditions: random; 500 is less than 10% of the state's voters; 290 and 210 are at least 10. SE = sqrt(0.58 × 0.42/500), about 0.0221. 95% margin of error = 1.96(0.0221), about 0.043. Interval: 0.58 ± 0.043 = (0.537, 0.623).

**Choosing a sample size.** Solve the margin of error for n: n = (z*/ME)^2 · p-hat(1 − p-hat). With no prior estimate, use p-hat = 0.5, which gives the largest (safest) n. For a 95% margin of error of 0.03: n = (1.96/0.03)^2(0.25), about 1,067.1, so **round up** to 1,068.

??? Why use p-hat = 0.5 when planning a sample size with no prior estimate?
: p-hat(1 − p-hat) is largest at 0.5, so the resulting n guarantees the margin of error whatever the true proportion turns out to be.

## 3.4 Justifying a Claim Based on a Confidence Interval for a Population Proportion

**Interpreting the interval:** "We are 95% confident that the interval from 0.537 to 0.623 captures the true proportion of all registered voters in the state who support the measure." Name the parameter and the population.

**Interpreting the confidence level:** "If we took many random samples of 500 voters and built a 95% interval from each, about 95% of those intervals would capture the true proportion." The 95% describes the **method**, not one interval.

!fig ap-stats/ci-capture.svg | Twenty 95% intervals from twenty random samples. Each interval either captures p or misses it; in the long run about 95% capture it. || Twenty horizontal confidence intervals stacked vertically around a dashed vertical line marking the true proportion p. Nineteen intervals cross the line; one, shown in a different color, lies entirely to the right of it and misses p. || 440x290 || Original diagram by PolyFive.

**Justifying a claim.** Values inside the interval are plausible; values outside are not. Because the whole interval (0.537, 0.623) lies above 0.50, the data give convincing evidence that a majority supports the measure. If the interval contained 0.50, a majority would be plausible but not established.

**What changes the width.**

| Change (others fixed) | Critical value | Margin of error | Width |
|---|---|---|---|
| Higher confidence level | Larger | Larger | Wider |
| Larger sample size | Same | Smaller | Narrower (width is roughly proportional to 1/sqrt(n)) |

> [!warn] Common confusions
> - Wrong: "There is a 95% probability that p is between 0.537 and 0.623." Once computed, an interval either captures p or does not; the 95% refers to the long-run capture rate of the method.
> - Wrong: "95% of voters are between..." The interval is about a parameter, not individuals.
> - The margin of error covers only sampling variability. It does not account for bias such as nonresponse or poor question wording.

??? To halve the margin of error at the same confidence level, how must the sample size change?
: Multiply it by 4, because the margin of error is proportional to 1/sqrt(n).

## 3.5 Setting Up a Test for a Population Proportion

A **significance test** weighs evidence against a claim. The **null hypothesis** H0 is the status quo assumed true unless there is convincing evidence otherwise; the **alternative hypothesis** Ha is the claim the researcher seeks evidence for. For one proportion:

H0: p = p0 versus Ha: p > p0, Ha: p < p0, or Ha: p ≠ p0

Hypotheses are always about **parameters** (p, never p-hat), and the direction of Ha comes from the investigative question, chosen **before** seeing the data.

**Procedure and conditions:** the **one-sample z-test for a population proportion**. Random sample; 10% condition; and the **expected** counts under H0, n·p0 and n(1 − p0), are at least 10. (Note the difference from the interval, which uses observed counts.)

> [!example] Setting up
> A district says 30% of its students walk to school. A parent group suspects the true proportion is higher. Parameter: p = the proportion of all students in the district who walk to school. H0: p = 0.30; Ha: p > 0.30.

**Choosing the alternative.** The wording of the question sets Ha: "more than" or "increased" gives Ha: p > p0; "less than" or "decreased" gives Ha: p < p0; "different from" or "changed" gives Ha: p ≠ p0. If the parent group only asked whether the proportion had changed from 0.30, the test would be two-sided.

> [!warn] Common confusions
> - H0 always contains the equality, even when the claim is worded "at least 30%."
> - Do not set up a test with p-hat in the hypotheses, and do not choose the direction of Ha after seeing which way the data lean.
> - The test's large counts check uses n·p0 and n(1 − p0); the interval's check (3.3) uses the observed successes and failures.

> [!tip] Exam angle
> A complete setup names the procedure, defines p in context (population and success), states H0 and Ha with symbols, and checks conditions with the null value. These are the first two of the four scored steps (state, plan, do, conclude; see the start of this unit).

??? Why does the test's large counts check use p0 rather than p-hat?
: The test computes probabilities assuming H0 is true, so the null distribution is built with p = p0.

## 3.6 p-Values

The **null distribution** is the distribution of the test statistic assuming H0 is true. The **p-value** is the probability, computed assuming H0 is true, of getting a test statistic **as extreme as or more extreme than** the observed one, in the direction of Ha:

| Ha | p-value |
|---|---|
| p > p0 | P(Z ≥ z) |
| p < p0 | P(Z ≤ z) |
| p ≠ p0 | P(Z ≤ −abs(z)) + P(Z ≥ abs(z)), twice one tail |

A p-value can also be estimated from a **simulated** null distribution: the proportion of simulated statistics as extreme as the observed one.

**Interpretation template:** "Assuming the true proportion of all district students who walk is 0.30, there is a 0.010 probability of getting a sample proportion of 0.387 or higher in a random sample of 150 students."

!fig ap-stats/p-value.svg | The p-value for the walking test in 3.7 is the area to the right of the observed z = 2.32 under the null distribution. || Standard normal curve labeled as the null distribution of z assuming H0: p = 0.30. A vertical line marks the observed z of 2.32, and the small area to its right is shaded and labeled p-value of about 0.010. || 440x275 || Original diagram by PolyFive.

Small p-values mean the observed result would be **unusual** if H0 were true, so they give evidence for Ha; the smaller, the more convincing. A large p-value means the result is consistent with H0. It does **not** show H0 is true.

> [!warn] Common confusions
> - The p-value is **not** the probability that H0 is true. It is computed assuming H0 is true.
> - Every p-value interpretation needs the "assuming H0 is true" clause; without it, scoring guidelines usually deny the point.

??? A test gives p-value 0.38. Does this show the null hypothesis is true?
: No. It shows the data are consistent with H0, so there is not convincing evidence for Ha; H0 might still be false.

## 3.7 Carrying Out a Test for a Population Proportion

The **test statistic** measures how far the statistic is from the null value in standard deviations:

z = (p-hat − p0) / sqrt( p0(1 − p0) / n )

It has a standard normal distribution when H0 is true and the conditions hold.

The **significance level** alpha (often 0.05) is set **before** collecting data: the probability of rejecting H0 when it is true. If p-value ≤ alpha, **reject H0**: there is convincing evidence for Ha. If p-value > alpha, **fail to reject H0**: there is not convincing evidence for Ha. A test can never prove H0.

**Worked example (continuing 3.5).** A random sample of 150 district students finds 58 who walk: p-hat = 58/150, about 0.387. Conditions: random; 150 is less than 10% of the district's students (assume the district has more than 1,500); 150(0.30) = 45 and 150(0.70) = 105 are at least 10. Test statistic: z = (0.387 − 0.30)/sqrt(0.30 × 0.70/150) = 0.087/0.0374, about 2.32. p-value = P(Z ≥ 2.32), about 0.010.

**Conclusion (alpha = 0.05):** "Because the p-value of 0.010 is less than 0.05, we reject H0. There is convincing statistical evidence that the proportion of all students in the district who walk to school is greater than 0.30."

> [!tip] Exam angle
> The conclusion must link the p-value to alpha, be stated in terms of Ha, name the parameter and population, and use non-definitive language ("convincing evidence," not "proves").

??? A test of H0: p = 0.5 versus Ha: p ≠ 0.5 gives z = −1.40. Find the p-value and state the decision at alpha = 0.05.
: p-value = 2P(Z ≤ −1.40), about 2(0.081) = 0.16. Since 0.16 > 0.05, fail to reject H0: there is not convincing evidence that p differs from 0.5.

## 3.8 Potential Errors When Performing Tests

| | H0 true | H0 false (Ha true) |
|---|---|---|
| Reject H0 | **Type I error** (probability alpha) | Correct decision (probability = **power**) |
| Fail to reject H0 | Correct decision | **Type II error** (probability beta = 1 − power) |

A **Type I error** finds convincing evidence for Ha when H0 is actually true (a false alarm). A **Type II error** fails to find convincing evidence for Ha when Ha is actually true (a missed effect). **Power** is the probability of correctly rejecting a false H0.

**Increasing power (decreasing the Type II error probability)**, others fixed:
- a larger sample size (smaller standard error);
- a true parameter value farther from the null value;
- a larger significance level alpha (but this raises the Type I error probability).

!fig ap-stats/errors-power.svg | The walking test from 3.7 (n = 150, alpha = 0.05) if the true proportion were 0.38, an illustrative value. Samples with p-hat above 0.362 reject H0: about 68% of them when p = 0.38 (power), so beta is about 0.32. || Two bell curves for the sample proportion: one centered at 0.30 for the null hypothesis and one centered at 0.38. A vertical cutoff at 0.362 marks the rejection region. The small area under the null curve beyond the cutoff is alpha, the Type I error probability; under the other curve, the area left of the cutoff is beta and the area to the right is power, about 0.68. || 440x290 || Original diagram by PolyFive.

**Weighing consequences.** Choose alpha by the cost of a Type I error and the sample size by the cost of a Type II error. Testing whether a new drug is better: a Type I error approves an ineffective drug (patients exposed to cost and side effects for nothing); a Type II error shelves an effective drug.

> [!warn] Common confusions
> - You can only make a Type I error after rejecting H0, and only a Type II error after failing to reject.
> - Lowering alpha reduces Type I errors but, with the sample size fixed, increases Type II errors.

??? In the walking test (3.7), describe a Type I error in context and its consequence.
: Concluding that more than 30% of district students walk when the true proportion is 0.30. The district might, for example, spend money on new crosswalks or sidewalks the actual demand does not justify.

## 3.9 Sampling Distributions for the Difference Between Sample Proportions

For independent random samples from two populations (or two randomly assigned treatment groups), the sampling distribution of p-hat1 − p-hat2 has

mean p1 − p2, standard deviation sqrt( p1(1 − p1)/n1 + p2(1 − p2)/n2 )

**Variances add, even for a difference**, because both statistics vary independently. Conditions: two independent random samples (or random assignment in an experiment); the 10% condition for each sample when sampling without replacement (unnecessary for an experiment); and the shape is approximately normal when n1p1, n1(1 − p1), n2p2 and n2(1 − p2) are all at least 10.

**Worked example.** Suppose 40% of a large school's seniors and 30% of its juniors have a part-time job. Take independent random samples of 200 seniors and 150 juniors. The sampling distribution of p-hat1 − p-hat2 (seniors minus juniors) has mean 0.40 − 0.30 = 0.10 and standard deviation sqrt(0.40 × 0.60/200 + 0.30 × 0.70/150) = sqrt(0.0012 + 0.0014), about 0.051. The counts 80, 120, 45 and 105 are all at least 10, so the shape is approximately normal. The probability that the junior sample has the **higher** proportion is P(p-hat1 − p-hat2 < 0) = P(Z < (0 − 0.10)/0.051), about P(Z < −1.96), or 0.025. Even with a real 10-point gap, about 1 pair of samples in 40 would reverse it.

> [!warn] Common confusions
> - Standard deviations do not add; **variances** do. Adding 0.035 and 0.037 (the two separate standard deviations) gives 0.072, which overstates the spread; the correct value is about 0.051.
> - The variance of a difference is the **sum** of the variances, not their difference: subtracting the statistics does not cancel their variability.
> - These conditions use the **parameters** p1 and p2 because they describe a sampling distribution. Inference (3.10 and 3.12) uses sample proportions instead, because the parameters are unknown.

> [!tip] Exam angle
> Probability questions about a difference in sample proportions follow one routine: state the mean and standard deviation of p-hat1 − p-hat2, justify normality with the four counts, then compute a z-score and a normal probability. Show the formula with the numbers substituted.

??? Why is the standard deviation of p-hat1 − p-hat2 larger than either sample proportion's standard deviation alone?
: Each sample proportion varies independently, and their variances add, so the difference has more variability than either one.

## 3.10 Constructing a Confidence Interval for the Difference Between Two Population Proportions

The **two-sample z-interval for p1 − p2**:

(p-hat1 − p-hat2) ± z* · sqrt( p-hat1(1 − p-hat1)/n1 + p-hat2(1 − p-hat2)/n2 )

**Conditions:** two independent random samples or a randomized experiment; 10% condition for each sample (not needed for an experiment); observed successes and failures in **both** groups at least 10.

**Worked example.** Independent random samples: 232 of 400 urban adults (p-hat1 = 0.58) and 150 of 300 rural adults (p-hat2 = 0.50) support a broadband tax. SE = sqrt(0.58 × 0.42/400 + 0.50 × 0.50/300), about 0.0380. 95% interval: 0.08 ± 1.96(0.0380) = 0.08 ± 0.074, or (0.006, 0.154).

> [!warn] Common confusions
> - The interval uses each group's own sample proportion in the standard error. Pooling is only for the test (3.13), where H0 assumes the proportions are equal.
> - The margin of error depends on both sample sizes: quadrupling only one group's size does not halve the margin of error, because the other group's variance term is unchanged.
> - Check large counts with the observed successes and failures in each group, not with n·p-hat for the combined sample.

> [!tip] Exam angle
> A full-credit interval answer has four parts: name the procedure (two-sample z-interval for p1 − p2), check the conditions for both groups, show the calculation, and interpret the interval in context with the order of subtraction stated (see 3.11).

??? Which counts must be at least 10 for the urban/rural interval?
: 232 and 168 (urban successes and failures) and 150 and 150 (rural successes and failures).

## 3.11 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Proportions

**Interpretation:** "We are 95% confident that the interval from 0.006 to 0.154 captures the true difference (urban minus rural) in the proportions of adults who support the tax."

**Using the interval:** the key value is **0**, which means no difference. The interval (0.006, 0.154) is entirely above 0, so there is convincing evidence that the urban proportion is higher, by between about 0.6 and 15.4 percentage points. If an interval contains 0, "no difference" is plausible.

> [!warn] Common confusions
> - Keep the order of subtraction consistent. A negative interval for p1 − p2 means p1 is lower than p2.
> - Overlapping one-sample intervals for p1 and p2 do not show that the difference could be 0; construct the interval for the difference itself.

??? A 95% interval for p1 − p2 is (−0.04, 0.09). What can you conclude?
: Because 0 is in the interval, it is plausible that there is no difference; the data do not give convincing evidence that the two proportions differ.

## 3.12 Setting Up a Test for the Difference Between Two Population Proportions

The **two-sample z-test for p1 − p2**. The null hypothesis says there is no difference:

H0: p1 = p2 (that is, p1 − p2 = 0), versus Ha: p1 > p2, p1 < p2 or p1 ≠ p2

Define both parameters in context, including which population is 1 and which is 2.

**Conditions:** independent random samples or a randomized experiment; 10% condition (samples only); and, because H0 says the proportions are equal, the large counts check uses the **combined (pooled) proportion** p-hat_c = (x1 + x2)/(n1 + n2): n1·p-hat_c, n1(1 − p-hat_c), n2·p-hat_c and n2(1 − p-hat_c) all at least 10.

**Worked example (setup).** A school randomly assigns 240 students who missed a deadline to two groups of 120: one receives text reminders and one does not. Afterward, 54 of the text group (0.45) and 39 of the no-text group (0.325) submit the next assignment on time. Let p_T be the true proportion of on-time submissions for students like these who receive texts and p_N for those who do not. H0: p_T − p_N = 0; Ha: p_T − p_N > 0, chosen **before** looking at the data because the school's question is whether texts help. Conditions: random assignment (no 10% condition); combined proportion p-hat_c = 93/240, about 0.3875, so the pooled expected counts 120(0.3875) = 46.5 and 120(0.6125) = 73.5 in each group are at least 10.

> [!warn] Common confusions
> - Hypotheses are about parameters (p_T, p_N), never about sample proportions: "H0: p-hat_T = p-hat_N" earns no credit.
> - Choose a one-sided alternative only when the research question names a direction before the data are seen; switching after seeing the data inflates the Type I error probability.

> [!tip] Exam angle
> Define the parameters with the population or treatment and the success, for example "the true proportion of students like these who submit on time after receiving texts." A bare "p1 = text group" loses the context point.

??? In an experiment comparing two flu vaccines, why is the 10% condition not needed?
: The 10% condition is for sampling without replacement from a population. In an experiment, the inference rests on random assignment instead.

## 3.13 Carrying Out a Test for the Difference Between Two Population Proportions

Test statistic, using the combined proportion because H0 assumes the proportions are equal:

z = (p-hat1 − p-hat2) / sqrt( p-hat_c(1 − p-hat_c)(1/n1 + 1/n2) )

**Worked example (urban/rural, alpha = 0.05).** H0: p1 = p2; Ha: p1 ≠ p2. p-hat_c = (232 + 150)/700, about 0.546. Pooled counts: 400(0.546), about 218, and 400(0.454), about 182; 300(0.546), about 164, and 300(0.454), about 136: all at least 10. SE = sqrt(0.546 × 0.454 × (1/400 + 1/300)), about 0.0380. z = 0.08/0.0380, about 2.10. p-value = 2P(Z ≥ 2.10), about 0.035.

**Conclusion:** "Because 0.035 < 0.05, we reject H0. There is convincing evidence that the proportion of all urban adults who support the tax differs from the proportion of all rural adults who do."

**p-value interpretation:** "Assuming the true proportions of urban and rural adults who support the tax are equal, there is a 0.035 probability of getting a difference in sample proportions of 0.08 or more in either direction."

**Tests and intervals usually agree.** A two-sided test at alpha = 0.05 usually rejects H0 when a 95% interval excludes 0; here both point to a difference. (They can disagree near the boundary because the test uses the pooled standard error and the interval does not.)

> [!tip] Exam angle
> For an experiment, the conclusion is about the treatments' effect on the subjects ("convincing evidence that the new program increases..."), and a cause-and-effect statement is justified. For random samples, the conclusion is about the populations and is not causal.

??? Why does the two-sample test pool the proportions but the interval does not?
: The test assumes H0 (p1 = p2), so one common proportion is the best estimate of both. The interval makes no such assumption, so it estimates each proportion separately.

## 3.14 Setting Up a Chi-Square Test for Homogeneity or Independence

**Chi-square tests** compare an entire two-way table of observed counts with the counts expected if H0 were true. **Chi-square distributions** take only positive values and are skewed right; the skew lessens as the degrees of freedom increase.

| Test | Data design | H0 | Ha |
|---|---|---|---|
| **Homogeneity** | Independent random samples from two or more populations (or treatment groups in a randomized experiment), one categorical variable | The distribution of the variable is the same in every population | The distributions differ |
| **Independence** | One random sample, two categorical variables recorded on each unit | The two variables are independent (no association) in the population | The variables are associated |

**Conditions:** random sampling (independent random samples for homogeneity, or a randomized experiment; one random sample for independence); the 10% condition when sampling without replacement; all **expected counts greater than 5** (the CED's wording).

> [!warn] Common confusions
> - The question is the design, not the table: **several samples, one variable** is homogeneity; **one sample, two variables** is independence.
> - The chi-square goodness-of-fit test (one variable, one sample, against a claimed distribution) was removed from the revised course.

??? A random sample of 600 voters records party and opinion on a policy. Which chi-square test applies?
: A test for independence: one sample, two categorical variables.

## 3.15 Carrying Out a Chi-Square Test for Homogeneity or Independence

**Expected count** for each cell, assuming H0: (row total × column total) / table total.

**Test statistic:** chi-square = sum over all cells of (observed − expected)^2 / expected, with **degrees of freedom = (rows − 1)(columns − 1)**. The p-value is the area to the **right** of the statistic under the chi-square distribution with those degrees of freedom.

**Worked example (homogeneity, alpha = 0.05).** Independent random samples of 150 students at each of two schools give their preferred study place:

| | Home | Library | Café | Total |
|---|---|---|---|---|
| School A observed (expected) | 80 (72.5) | 40 (37.5) | 30 (40) | 150 |
| School B observed (expected) | 65 (72.5) | 35 (37.5) | 50 (40) | 150 |
| Total | 145 | 75 | 80 | 300 |

Expected counts, for example 150 × 145/300 = 72.5, are all greater than 5. chi-square = 0.776 + 0.167 + 2.5 + 0.776 + 0.167 + 2.5, about 6.89, with df = (2 − 1)(3 − 1) = 2. p-value about 0.032.

!fig ap-stats/chi-square.svg | The study-place test: the p-value is the area to the right of 6.89 under the chi-square distribution with df = 2, about 0.032. || A right-skewed chi-square curve with 2 degrees of freedom on an axis from 0 to 12. A vertical line marks the statistic 6.89, and the small area to its right is shaded as the p-value, about 0.032. || 440x280 || Original diagram by PolyFive.

**Conclusion:** "Because 0.032 < 0.05, we reject H0. There is convincing evidence that the distribution of preferred study places differs between all students at School A and all students at School B." The largest contributions (2.5 each) come from the café column: School B students prefer cafés more than expected, School A students less.

> [!warn] Common confusions
> - Expected counts need not be whole numbers; never round them to integers.
> - A large chi-square statistic says the distributions differ (or the variables are associated), not how or why. Look at the largest cell contributions to describe the difference.

??? A 3 × 4 two-way table is used in a chi-square test. How many degrees of freedom?
: (3 − 1)(4 − 1) = 6.

# Unit 4 — Inference for Quantitative Data: Means

Unit 4 (10–20% of the multiple-choice section, and often free-response Question 3) repeats the inference pattern of Unit 3 for **means** of quantitative variables: one mean, a mean difference from matched pairs, and the difference between two means. The big change is that the population standard deviation sigma is almost never known, so procedures use the sample standard deviation s and **t-distributions** instead of the standard normal.

## 4.1 Sampling Distributions for Sample Means

For random samples of size n from a population with mean mu and standard deviation sigma, the sampling distribution of x-bar has

mean mu_x-bar = mu, standard deviation sigma_x-bar = sigma / sqrt(n)

x-bar is an unbiased estimator of mu, and its variability shrinks as n grows.

**Conditions.** The standard deviation formula needs randomness and, when sampling without replacement, the 10% condition (n ≤ 0.10N). **Shape:** if the population is normal, the sampling distribution of x-bar is normal for **any** n. If the population is not normal, the **central limit theorem** says the sampling distribution is approximately normal when n is large; the CED's working rule is **n ≥ 30**.

**Worked example.** Battery lifetimes in a large shipment have mean 50 hours and standard deviation 12 hours, with a skewed distribution. For random samples of 36 batteries: mean 50 hours; standard deviation 12/sqrt(36) = 2 hours; approximately normal because n = 36 ≥ 30. P(x-bar > 53) = P(Z > 1.5), about 0.067. In about 7% of random samples of 36 batteries, the mean lifetime would exceed 53 hours.

> [!warn] Common confusions
> - sigma/sqrt(n) is the variability of **sample means**, not of individual values. A single battery lasting more than 53 hours is far more likely than a sample mean above 53 hours.
> - With n = 36 from a skewed population, the *sample data* are still skewed; only the distribution of x-bar is approximately normal.

??? Population: mean 100, standard deviation 15, normal. What is the standard deviation of x-bar for samples of 9, and is x-bar normal?
: 15/sqrt(9) = 5. Yes: the population is normal, so x-bar is normal for any n.

## 4.2 Constructing a Confidence Interval for a Population Mean or Population Mean Difference

Because sigma is unknown, the standard error uses s: SE = s/sqrt(n). Replacing sigma with s adds uncertainty, so we use a **t-distribution** with **n − 1 degrees of freedom**. t-distributions are symmetric, centered at 0 and bell-shaped, with heavier tails than the standard normal; as df increases they approach the standard normal.

**One-sample t-interval:** x-bar ± t* · s/sqrt(n), with t* from the t-distribution with df = n − 1 (for 95% and df = 24, t* is about 2.064, larger than z* = 1.96).

!fig ap-stats/t-vs-normal.svg | A t-distribution with 4 degrees of freedom against the standard normal. Its heavier tails put the 95% critical value at t* = 2.776, outside z* = 1.96. || A solid t curve with 4 degrees of freedom and a dashed standard normal curve on an axis from −4 to 4. The t curve is lower at the center and higher in the tails; the 2.5% tails beyond ±2.776 are shaded, with t* = 2.776 marked to the right of z* = 1.96. || 440x280 || Original diagram by PolyFive.

**Conditions:**
1. **Randomization**: a random sample or a randomized experiment.
2. **10% condition** when sampling without replacement.
3. **Sample data (normality)**: the population is stated to be approximately normal, **or** n ≥ 30, **or**, if n < 30, a graph of the sample data shows no strong skewness and no outliers.

**Worked example.** A random sample of 25 students at a large high school reports a mean of 6.8 hours of sleep on school nights, with s = 1.2 hours; a dotplot of the 25 values shows no strong skew or outliers. SE = 1.2/sqrt(25) = 0.24. With df = 24, t* is about 2.064, so the margin of error is about 0.50 and the 95% interval is (6.3, 7.3) hours.

**Matched pairs.** When each unit gives two related measurements (before and after, or both treatments in a matched pairs design), the data are **dependent**. Take the **differences** within each pair and analyze them as one sample: the parameter is mu_diff, the **population mean difference**, and the procedure is a one-sample t-interval on the differences. State the order of subtraction.

> [!example] Paired interval
> Eight volunteers each type a passage on keyboard layout A and on layout B, in random order. Differences (B − A, words per minute): 6, 1, 5, 5, −1, 6, 6, 4. Mean difference 4, s_diff about 2.62, SE = 2.62/sqrt(8), about 0.93. With df = 7, t* is about 2.365, so the 95% interval is 4 ± 2.19, or (1.81, 6.19) words per minute. The 8 differences show no strong skew or outliers.

> [!warn] Common confusions
> - Using a two-sample procedure on paired data ignores the pairing and usually overstates the variability. Ask: is each value in one group naturally linked to one value in the other?
> - The normality check for paired data is on the **differences**, not on either set of measurements.

??? Why is t* for a 95% interval with df = 4 larger than 1.96?
: With few degrees of freedom, s is a less reliable estimate of sigma, so the t-distribution has heavier tails and a larger critical value is needed to capture the middle 95%.

## 4.3 Justifying a Claim Based on a Confidence Interval for a Population Mean or Population Mean Difference

**Interpretation:** "We are 95% confident that the interval from 6.3 to 7.3 hours captures the true mean hours of sleep on school nights for all students at this school." The confidence level means that in repeated random samples of the same size, about 95% of intervals made this way would capture the population mean.

**Justifying claims.** The sleep interval contains 7, so a mean of 7 hours is plausible; the data do not give convincing evidence that students average less than 7 hours. For the typing study, the interval (1.81, 6.19) for mu_diff lies entirely above 0, so layout B is convincingly faster on average for people like these volunteers, and, because the order of layouts was randomized, the layout is the likely cause.

**Width.** A higher confidence level gives a larger t* and a wider interval; a larger sample size gives a smaller standard error and a narrower interval (width roughly proportional to 1/sqrt(n)).

> [!warn] Common confusions
> - The interval estimates the **mean**, not the range of individual values. Many students sleep less than 6.3 or more than 7.3 hours.
> - "95% confident" is about the method's long-run capture rate, not a probability that this interval is correct.

??? A 95% interval for a mean difference (after − before) is (−3.1, −0.4). What does it suggest?
: The whole interval is below 0, so the mean "after" value is plausibly lower than the "before" value by between 0.4 and 3.1 units: convincing evidence of a decrease.

## 4.4 Setting Up a Test for a Population Mean or Population Mean Difference

**One-sample t-test for a population mean:** H0: mu = mu0 versus Ha: mu > mu0, mu < mu0 or mu ≠ mu0. For matched pairs, the parameter is the population mean difference: H0: mu_diff = 0 (usually), with the order of subtraction defined.

**Conditions:** the same three as the interval (randomization; 10% condition; population normal, or n ≥ 30, or sample data, or sample differences, without strong skewness or outliers).

> [!example] Setting up
> A health guideline says teens should average at least 7 hours of sleep. Does the evidence show the school's students average less? Parameter: mu = the mean hours of sleep on school nights for all students at the school. H0: mu = 7; Ha: mu < 7.

**Why t, not z.** The test statistic uses s in place of the unknown sigma, so it follows a t-distribution with n − 1 degrees of freedom (4.2), not the standard normal.

> [!warn] Common confusions
> - H0 always states equality (mu = 7), even when the claim is worded "at least 7 hours." The inequality belongs in Ha, which carries the researcher's suspicion.
> - The hypothesized value mu0 comes from the claim or standard being tested, never from the sample mean.
> - For matched pairs, the hypotheses are about mu_diff, one parameter, not about two separate means.

> [!tip] Exam angle
> State the parameter with its population and variable ("the true mean hours of sleep on school nights for all students at the school"), give both hypotheses with symbols, and name the procedure: one-sample t-test for mu, or paired t-test for mu_diff.

??? In the typing study, write hypotheses to test whether layout B is faster on average.
: With differences B − A, H0: mu_diff = 0; Ha: mu_diff > 0, where mu_diff is the true mean difference in typing speed (B − A) for people like these volunteers.

## 4.5 Carrying Out a Test for a Population Mean or Population Mean Difference

**Test statistic:** t = (x-bar − mu0) / (s/sqrt(n)), with df = n − 1; it has a t-distribution when H0 is true. Find the p-value from a t table or technology, then compare it with alpha.

**Worked example (sleep, alpha = 0.05).** t = (6.8 − 7)/0.24, about −0.83, df = 24. p-value = P(t ≤ −0.83), about 0.21. Because 0.21 > 0.05, fail to reject H0. There is not convincing evidence that the mean hours of sleep for all students at the school is less than 7.

**Worked example (typing, paired, alpha = 0.05).** t = (4 − 0)/0.93, about 4.32, df = 7. p-value about 0.002. Reject H0: there is convincing evidence that the mean typing speed is higher with layout B for people like these volunteers. Because the order of layouts was randomly assigned, this supports a cause-and-effect conclusion, but only for people similar to the volunteers.

**p-value interpretation:** "Assuming the true mean sleep is 7 hours, there is about a 0.21 probability of getting a sample mean of 6.8 hours or less in a random sample of 25 students."

> [!warn] Common confusions
> - Failing to reject is not evidence that mu = 7. The sample of 25 may be too small to detect a real but modest shortfall (a possible Type II error).
> - Statistical significance is not practical importance: with a huge sample, a difference of 2 minutes of sleep could be "significant" yet trivial.

??? A one-sample t-test with n = 15 gives t = 2.50 for Ha: mu > mu0. What are the degrees of freedom, and is the result significant at alpha = 0.05?
: df = 14. P(t ≥ 2.50) is about 0.013, which is less than 0.05, so the result is significant.

## 4.6 Sampling Distributions for the Difference Between Two Sample Means

For independent random samples (or two randomly assigned treatment groups), the sampling distribution of x-bar1 − x-bar2 has

mean mu1 − mu2, standard deviation sqrt( sigma1^2/n1 + sigma2^2/n2 )

As with proportions, the **variances add**. **Conditions:** two independent random samples or random assignment; the 10% condition for each sample (not needed for an experiment). **Shape:** approximately normal when each sample mean is: that is, for each group, its population is normal or its sample size is at least 30.

**Worked example.** Brand A batteries last a mean of 40 hours with standard deviation 4 hours; brand B batteries last a mean of 38 hours with standard deviation 6 hours. Test independent random samples of 36 of each. The sampling distribution of x-bar_A − x-bar_B has mean 40 − 38 = 2 hours and standard deviation sqrt(4^2/36 + 6^2/36) = sqrt(0.444 + 1), about 1.20 hours. Both samples have size 36 (at least 30), so the shape is approximately normal. The probability that the brand B sample has the **larger** mean is P(x-bar_A − x-bar_B < 0) = P(Z < −2/1.20), about P(Z < −1.66), or 0.048.

> [!warn] Common confusions
> - Add variances, not standard deviations: 4/6 + 6/6, about 1.67 hours, overstates the spread; the correct value is about 1.20 hours.
> - With sigma known, as here, this is a normal (z) calculation; the t-distribution enters only when s replaces sigma in inference (4.7).
> - The normality check is for each group separately; a large total sample does not fix a small, skewed group.

??? Why must the two samples be independent for this formula?
: The formula adds the two variances, which is valid only when the sample means vary independently. Paired (dependent) data need the matched pairs approach instead.

## 4.7 Constructing a Confidence Interval for the Difference Between Two Population Means

**Two-sample t-interval:**

(x-bar1 − x-bar2) ± t* · sqrt( s1^2/n1 + s2^2/n2 )

The degrees of freedom come from technology; the value falls between the smaller of n1 − 1 and n2 − 1 and n1 + n2 − 2. Using the smaller of n1 − 1 and n2 − 1 by hand is conservative (a slightly wider interval).

**Conditions:** two independent random samples or a randomized experiment; 10% condition for each sample (not for an experiment); for **each** sample, the population is approximately normal, or n is at least 30, or (if n is smaller than 30) a graph of that sample's data shows no strong skewness or outliers.

**Worked example.** Independent random samples of students from two large schools take the same reading test. School 1: n1 = 40, x-bar1 = 78.2, s1 = 9.5. School 2: n2 = 35, x-bar2 = 73.6, s2 = 11.0. Both samples have at least 30 students. SE = sqrt(9.5^2/40 + 11.0^2/35), about 2.39. Technology gives df about 67.7 and t* about 1.996, so the 95% interval is 4.6 ± 4.77, or (−0.17, 9.37) points.

??? For the reading example, what df would the conservative by-hand method use?
: The smaller of 40 − 1 and 35 − 1, which is 34.

## 4.8 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means

**Interpretation:** "We are 95% confident that the interval from −0.17 to 9.37 points captures the true difference (School 1 minus School 2) in mean reading scores for all students at the two schools."

**Using the interval:** it contains 0, so "no difference in means" is plausible; the data do not give convincing evidence at the 95% level that the means differ, even though most of the interval is positive. A 90% interval, (0.61, 8.59), lies above 0. That is not a contradiction: different confidence levels answer the question with different standards of evidence. Choose the level before looking at the data.

> [!warn] Common confusions
> - Report the order of subtraction; the sign of the interval depends on it.
> - For random samples, conclusions are about the populations and are not causal; for randomized experiments, a difference can be attributed to the treatments.

**Interval and test agree.** A C% confidence interval for mu1 − mu2 matches a two-sided test at alpha = 1 − C: the 95% interval contains 0, so a two-sided test at alpha = 0.05 would fail to reject H0: mu1 − mu2 = 0. (For two-sample means both procedures use the same unpooled standard error, so they agree exactly.) The interval also gives what the test does not: a range of plausible sizes for the difference.

> [!tip] Exam angle
> When asked whether an interval supports a claim, quote the interval, say whether the key value (usually 0) is inside it, and then answer in context: "Because 0 is in the interval, a difference of 0 is plausible, so the interval does not give convincing evidence that the mean reading scores differ."

??? A 95% interval for mu1 − mu2 is (2.3, 7.9). Is it plausible that mu1 = mu2?
: No: 0 is not in the interval, so the data give convincing evidence that mu1 is greater than mu2, by between 2.3 and 7.9 units.

## 4.9 Setting Up a Test for the Difference Between Two Population Means

**Two-sample t-test:** H0: mu1 = mu2 (mu1 − mu2 = 0); Ha: mu1 > mu2, mu1 < mu2 or mu1 ≠ mu2. Define each parameter (population and variable) and the order of subtraction. Conditions are the same as for the two-sample interval.

**Worked example (setup).** Do students at a school who sleep at least 8 hours have higher mean GPAs than those who sleep less? From independent random samples of each group: let mu_8 be the true mean GPA of all students at the school who sleep at least 8 hours and mu_L that of all who sleep less. H0: mu_8 − mu_L = 0; Ha: mu_8 − mu_L > 0. This is an observational study, so a rejection would show an association between sleep and GPA in the population, not that more sleep causes higher GPAs.

**Degrees of freedom.** The two-sample t procedure does not pool the standard deviations. Technology gives df from a formula (often not a whole number); by hand, a conservative choice is the smaller of n1 − 1 and n2 − 1, which gives a slightly larger p-value or a slightly wider interval.

> [!warn] Common confusions
> - Two measurements on the same people (before and after) are paired data, not two samples. Ask whether each value in one group belongs with one value in the other.
> - Do not pool standard deviations unless a problem says the population standard deviations are equal; the AP exam expects the unpooled procedure.

**Choosing the procedure.**

| Data | Procedure |
|---|---|
| One sample, one quantitative variable | One-sample t |
| Two measurements on each unit, or naturally paired units | Paired t on the differences (one-sample t on mu_diff) |
| Two independent groups (two random samples or two randomly assigned treatment groups) | Two-sample t |
| Categorical variable (success/failure) | z procedures for proportions (Unit 3) |

??? Researchers randomly assign 60 volunteers to a new or standard diet and measure weight loss. One-sample, paired or two-sample?
: Two-sample t: two independent treatment groups, with no natural pairing between individuals.

## 4.10 Carrying Out a Test for the Difference Between Two Population Means

**Test statistic:** t = ((x-bar1 − x-bar2) − 0) / sqrt( s1^2/n1 + s2^2/n2 ), with df from technology (or the conservative smaller of n1 − 1 and n2 − 1).

**Worked example (reading scores, alpha = 0.05).** A district official suspected beforehand that School 1 students score higher: H0: mu1 = mu2; Ha: mu1 > mu2. t = 4.6/2.39, about 1.92, df about 67.7. p-value about 0.029. Reject H0: there is convincing evidence that the mean reading score of all School 1 students is higher than that of all School 2 students.

This one-sided test at alpha = 0.05 agrees with the 90% interval (0.61, 8.59), which excludes 0; a two-sided test would give p about 0.059 and match the 95% interval containing 0. The direction of Ha must come from the investigative question before the data are seen; choosing it afterward to get a smaller p-value is not legitimate.

> [!tip] Exam angle
> Question 3 scoring usually separates: (1) identifying the procedure and parameters, (2) verifying conditions, (3) the test statistic and p-value (or interval), and (4) a conclusion in context linked to alpha. Every step needs context.

??? Why can't the two-sample test above support the claim that School 1's teaching causes higher scores?
: The data come from random samples, not an experiment with random assignment; the schools may differ in many other ways (family income, class size) that could explain the difference.

# Unit 5 — Regression Analysis

Unit 5 (10–20% of the multiple-choice section, plus one 3-question set) describes relationships between **two quantitative variables**: scatterplots, correlation, the least-squares regression line, and residuals. The revised course treats regression descriptively; inference for slopes and transformations of nonlinear data were removed.

**Running example.** A teacher records, for 8 randomly selected students, x = hours spent on practice problems in the week before a test and y = test score (synthetic data):

| x (hours) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| y (score) | 58 | 62 | 65 | 70 | 71 | 78 | 80 | 86 |

## 5.1 Graphical Representations Between Two Quantitative Variables

A **scatterplot** shows one point per observational unit. The **explanatory variable** (the one used to explain or predict) goes on the x-axis; the **response variable** goes on the y-axis.

Describe an association with four features, in context:

| Feature | Options |
|---|---|
| **Form** | Linear or nonlinear (curved) |
| **Direction** | **Positive** (as x increases, y tends to increase) or **negative** (y tends to decrease) |
| **Strength** | How closely the points follow the form: strong, moderate, weak |
| **Unusual features** | Clusters, or points that do not fit the overall pattern (outliers) |

**Running example:** "There is a strong, positive, linear association between hours of practice and test score for these 8 students, with no unusual points."

> [!warn] Common confusions
> - Direction describes a *tendency*, not a rule: in a positive association some points with larger x still have smaller y.
> - Choosing which variable is explanatory does not show that it causes the response.
> - An outlier in a scatterplot need not be extreme in x or in y alone; it is a point far from the overall pattern of the other points.
> - "Strong" refers to how tightly points follow the form, not to how steep the pattern is: a nearly flat line can show a strong association.

**Worked example.** A scatterplot of daily high temperature (x, °F) and hot-chocolate sales (y, cups) at a café over 40 winter days shows points falling from upper left to lower right, close to a straight line, with one day at 35 °F and very low sales (the café closed early). Description: "There is a strong, negative, linear association between daily high temperature and hot-chocolate sales for these 40 days, with one unusual point at 35 °F where sales were much lower than the pattern predicts."

> [!tip] Exam angle
> Mention all four features (form, direction, strength, unusual features) and both variables in context. "Positive correlation" alone describes only direction and uses r before it has been justified as appropriate.

??? For a sample of cars, engine size and fuel economy (miles per gallon) are plotted. What direction would you expect, and which variable is explanatory?
: Negative: larger engines tend to get fewer miles per gallon. Engine size is the explanatory variable (x).

## 5.2 Correlation

The **correlation coefficient r** measures the **strength and direction of a linear association**. It is unit-free, always between −1 and 1, and unchanged if the units of either variable change or if x and y are swapped. r = ±1 is a perfect line; r = 0 means no **linear** association. For the running example r is about 0.993.

!fig ap-stats/scatter-forms.svg | Four scatterplots of 30 points with their correlations. The U-shaped pattern is strong but not linear, so its r is near 0. || Four scatterplots in a grid: a strong positive linear pattern with r = 0.97, a weak negative linear pattern with r = −0.35, a strong U-shaped curve with r = −0.01, and a scattered cloud with no association, r = 0.09. || 440x334 || Original diagram by PolyFive.

**Three cautions the exam tests:**
- A value of r close to ±1 does **not** prove a linear model is appropriate: curved data can have a high r. Check the scatterplot and the residual plot (5.4).
- r is not resistant: one outlier can strengthen or weaken it greatly.
- **Correlation does not imply causation.** Ice cream sales and drownings are positively correlated because both rise in hot weather (a lurking, or confounding, variable). Only a randomized experiment supports a causal claim.

> [!warn] Common confusions
> - r = 0 does not mean "no relationship"; a strong U-shaped curve can have r near 0.
> - r describes only linear association. Do not use r to describe a clearly curved pattern.

??? Height measured in inches and weight in pounds have r = 0.7. What is r if height is converted to centimeters?
: Still 0.7: correlation has no units and does not change when units change.

## 5.3 Linear Regression Models

A **linear regression model** predicts the response from the explanatory variable:

y-hat = a + bx

where y-hat is the **predicted** response, a is the y-intercept and b is the slope. For the running example (see 5.5), y-hat = 53.79 + 3.881x. A student who practices 5 hours has predicted score 53.79 + 3.881(5), about 73.2.

**Interpolation** predicts within the range of x-values used to build the line (here 1 to 8 hours) and is reasonably reliable if the model fits. **Extrapolation** predicts outside that range and grows less reliable the farther it goes: the model predicts 53.79 + 3.881(20), about 131.4 points, for 20 hours of practice, which is impossible on a 100-point test. The linear trend need not continue beyond the data.

**Interpreting the slope:** "For each additional hour of practice, the **predicted** test score increases by about 3.88 points." The words "predicted" (or "on average") matter: actual scores do not rise by exactly 3.88 points per hour.

**Interpreting the intercept:** "A student who practices 0 hours has a predicted score of about 53.8 points." Here x = 0 is outside the data (1 to 8 hours), so this is an extrapolation and may not be meaningful. When x = 0 is impossible or far from the data, say so instead of interpreting the intercept.

> [!warn] Common confusions
> - y is an observed value and y-hat a prediction; writing y = a + bx (with no hat) states a model the data do not exactly follow.
> - A slope describes association, not causation: in an observational study it does not show that one more hour of practice causes a 3.88-point gain.

> [!tip] Exam angle
> A slope interpretation needs the context, the size and direction of the change, the word "predicted" or "on average," and a one-unit change in x. Missing any one usually loses the point.

??? Using y-hat = 53.79 + 3.881x, predict the score for 6.5 hours. Is this interpolation or extrapolation?
: 53.79 + 3.881(6.5), about 79.0 points; interpolation, because 6.5 is within 1 to 8 hours.

## 5.4 Residuals

A **residual** is the prediction error for one point:

residual = observed y − predicted y = y − y-hat

A **positive** residual means the model **underpredicted** (the point lies above the line); a **negative** residual means it **overpredicted** (the point is below). For the student with 5 hours and a score of 71: y-hat is about 73.19, so the residual is 71 − 73.19, about −2.19 points: the model overestimated this student's score by about 2.2 points.

!fig ap-stats/regression-residuals.svg | The running example with its least-squares line. Each dashed segment is a residual; the student at 5 hours lies 2.19 points below the line. || Scatterplot of test score (50 to 90) against hours of practice (0 to 8) for 8 students. The points rise steadily close to an upward-sloping line labeled y-hat = 53.79 + 3.881x. Short dashed vertical segments connect each point to the line; the point at 5 hours is labeled residual −2.19. || 440x300 || Original diagram by PolyFive.

A **residual plot** graphs the residuals against x (or against the predicted values). It is the main check of whether a line is appropriate:
- **No pattern** (random scatter around 0): a linear model is appropriate.
- **Curvature**: the relationship is nonlinear, and a linear model is not the best choice, even if r is high.
- A **fan shape** (spread growing with x) means predictions are less precise for larger x.

The residuals for the running example (0.33, 0.45, −0.43, 0.69, −2.19, 0.93, −0.95, 1.17) show no clear pattern, so the linear model is reasonable.

> [!warn] Common confusions
> - Residual is observed minus predicted, never the reverse. A sign error flips "over" and "under."
> - Least-squares residuals always sum to 0, so their mean says nothing about fit; look at the pattern.

??? A residual plot shows a clear U-shape. What does this suggest?
: The relationship is curved; a linear model is not the most appropriate model for these data.

## 5.5 Least-Squares Regression

The **least-squares regression line (LSRL)** is the line that makes the **sum of the squared residuals** as small as possible. On the exam its slope b, intercept a and r are found with technology or read from computer output. Two useful facts: the slope equals r · (s_y/s_x), and the LSRL always passes through the point (x-bar, y-bar). For the running example, technology gives b ≈ 3.881, a ≈ 53.79 and r ≈ 0.993.

**Interpreting the coefficients (in context):**
- **Slope:** "For each additional hour of practice, the predicted test score increases by about 3.88 points." Say *predicted*: the slope describes the model, not a guarantee for each student.
- **y-intercept:** "A student who did 0 hours of practice has a predicted score of about 53.8 points." Here x = 0 is outside the data (1 to 8 hours), so this is an extrapolation and may not be meaningful. Some intercepts are impossible in context (a negative predicted height); then say the intercept has no reasonable interpretation.

**Coefficient of determination r^2:** the proportion of the variation in the response that is explained by the linear relationship with x. Here r^2 is about 0.986: "About 98.6% of the variation in test scores among these students is explained by the linear relationship with hours of practice."

The coefficients a and b are **statistics**, calculated from a sample, and would change with a different sample.

**Reading computer output.** Regression output lists the intercept (often labeled "Constant") and the slope (labeled with the x-variable's name) in a "Coef" column, plus R-sq. Example: Constant 53.786, Hours 3.881, R-sq 98.6% gives y-hat = 53.786 + 3.881x.

> [!tip] Exam angle
> The regression multiple-choice set and free-response questions expect: the equation with y-hat and variable names in context, slope interpreted as a *predicted* change per one-unit increase, and a comment on whether the intercept or a prediction is an extrapolation.

> [!warn] Common confusions
> - The regression of y on x is not the same as the regression of x on y; switch the variables and you get a different line (r stays the same).
> - r^2 is not the proportion of points on the line, and it is not the probability that a prediction is right.
> - A high r^2 does not establish causation; the practice data are observational.

??? Output gives y-hat = 12.4 − 0.85x for x = temperature in degrees Celsius and y = hot drinks sold (hundreds). Interpret the slope.
: For each 1-degree increase in temperature, the predicted number of hot drinks sold decreases by 0.85 hundred, that is, by about 85 drinks.

??? If r = −0.6, what percent of the variation in y is explained by the linear model?
: r^2 = 0.36, so 36%.
`;
