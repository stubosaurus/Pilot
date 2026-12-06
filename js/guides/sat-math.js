GUIDES['sat-math'] = String.raw`
The digital SAT Math section tests four domains: **Algebra**, **Advanced Math**, **Problem-Solving and Data Analysis**, and **Geometry and Trigonometry**. It's **adaptive**: how you do on the first module decides how hard the second one is. A **calculator (Desmos is built in)** is allowed on every question. This guide covers every tested skill, with formulas, worked examples, and Desmos shortcuts.

# How the section works

| Feature | Details |
|---|---|
| Structure | 2 modules × 22 questions (44 total) |
| Time | 35 min per module (70 min total) |
| Question types | About 75% multiple choice, 25% **student-produced response** (grid-in) |
| Calculator | Allowed throughout; **Desmos** graphing calculator built in |
| Score | 200–800 |
| Reference sheet | Area, volume, special right triangles, circle facts (available in the app) |

| Domain | Share of questions |
|---|---|
| 1 Algebra | About 35% (13–15 questions) |
| 2 Advanced Math | About 35% (13–15 questions) |
| 3 Problem-Solving and Data Analysis | About 15% (5–7 questions) |
| 4 Geometry and Trigonometry | About 15% (5–7 questions) |

> [!tip] Grid-in rules
> - Answers can be positive or negative; enter **fractions or decimals** (e.g., 7/2 or 3.5). Don't enter mixed numbers.
> - For long decimals, fill all available spaces (5 for positive, 6 including the negative sign), e.g., 2/3 as .6666 or .6667.
> - If several answers work, enter any one.

> [!key] Desmos strategies
> - **Systems**: type both equations; click the intersection.
> - **Solving any equation**: graph each side as y = left side, y = right side; the x-coordinates of intersections are the solutions.
> - **Quadratics**: graph and click the vertex and x-intercepts.
> - **Regression**: enter data in a table, then type y1 ~ mx1 + b.
> - **Sliders**: for "for what value of k" problems, add a slider for k and watch the graph.

# Unit 1 — Algebra

## Linear equations in one variable
- Isolate the variable; do the same thing to both sides.
- **No solution**: variables cancel and leave a false statement (3 = 5). The coefficients of x match, but the constants differ.
- **Infinitely many solutions**: variables cancel and leave a true statement (5 = 5). Both sides are identical.

> [!example] For what value of k does 3(x + 2) = kx + 5 have no solution?
> Left side: 3x + 6. For no solution, the x-coefficients must match and the constants must differ: **k = 3** (6 ≠ 5).

## Linear functions and graphs
- **Slope-intercept form**: y = mx + b. **m** = slope (rate of change), **b** = y-intercept (starting value).
- **Slope** = (y₂ − y₁) ÷ (x₂ − x₁).
- **Point-slope**: y − y₁ = m(x − x₁). **Standard form**: Ax + By = C, with slope −A/B.
- **Parallel lines**: same slope. **Perpendicular lines**: slopes are **negative reciprocals** (m and −1/m).
- **Interpreting in context**: "In the equation C = 15h + 40, what does 40 represent?" It's the **fixed cost** when h = 0. 15 is the **cost per hour**.

## Systems of linear equations
- **Substitution** or **elimination**, or graph in Desmos.
- **One solution**: different slopes.
- **No solution**: **same slope, different intercepts** (parallel).
- **Infinitely many**: same line (one equation is a multiple of the other).

> [!example] For what value of c does the system 2x + 3y = 7 and 4x + cy = 10 have no solution?
> No solution means parallel: same ratio of coefficients but a different constant ratio. 4/2 = 2, so c = 3 × 2 = **6** (and 10 ≠ 7 × 2 = 14, so the lines are distinct).

## Linear inequalities
- **Flip the sign** when multiplying or dividing by a negative.
- Graph systems: shade the overlapping region. Test a point to check.
- Word problems: "at least" means ≥; "at most" or "no more than" means ≤.

## Absolute value
- The equation |x − a| = b means x − a = b or x − a = −b.
- The inequality |x − a| < b means a − b < x < a + b.

??? Line ℓ passes through (2, 5) and (6, 13). What's its equation?
: Slope = (13 − 5) ÷ (6 − 2) = 2. Then 5 = 2(2) + b, so b = 1. **y = 2x + 1**.

??? A line is perpendicular to y = −(3/4)x + 2. What's its slope?
: The negative reciprocal of −3/4: **4/3**.

??? A gym charges a $50 joining fee and $25 per month. Write the cost after m months and interpret the slope.
: C = 25m + 50. The slope, 25, is the **cost per month**.

# Unit 2 — Advanced Math

## Quadratics
- **Forms**:
  - **Standard**: y = ax² + bx + c. The y-intercept is c.
  - **Vertex form**: y = a(x − h)² + k. The vertex is (h, k).
  - **Factored form**: y = a(x − r)(x − s). The x-intercepts (zeros) are r and s.
- **a > 0** opens up (minimum); **a < 0** opens down (maximum).
- **Vertex x-coordinate**: x = −b ÷ 2a. It's also the average of the zeros.
- **Quadratic formula**: x = (−b ± √(b² − 4ac)) ÷ 2a.
- **Discriminant** D = b² − 4ac:
  - D > 0: **two** real solutions.
  - D = 0: **one** real solution (the vertex touches the x-axis).
  - D < 0: **no** real solutions.
- **Sum of roots** = −b/a. **Product of roots** = c/a.
- **Completing the square**: x² + 6x + 2 = (x + 3)² − 7.

> [!example] For what value of k does x² − 6x + k = 0 have exactly one solution?
> D = 0: 36 − 4k = 0, so **k = 9**.

## Factoring patterns
- **Difference of squares**: a² − b² = (a + b)(a − b).
- **Perfect square trinomials**: a² + 2ab + b² = (a + b)²; a² − 2ab + b² = (a − b)².
- Factor out the **GCF** first.

## Exponents and radicals
| Rule | Example |
|---|---|
| xᵃ · xᵇ = xᵃ⁺ᵇ | x² · x³ = x⁵ |
| xᵃ ÷ xᵇ = xᵃ⁻ᵇ | x⁷ ÷ x³ = x⁴ |
| (xᵃ)ᵇ = xᵃᵇ | (x²)³ = x⁶ |
| x⁻ᵃ = 1 ÷ xᵃ | 2⁻³ = 1/8 |
| x^(a/b) = (ᵇ√x)ᵃ | 8^(2/3) = (∛8)² = 4 |
| x⁰ = 1 | 5⁰ = 1 |

## Exponential functions
- **y = a(b)ˣ**: a = initial value, b = growth factor.
- **Growth**: b = 1 + r. **Decay**: b = 1 − r.
- **Compound interest**: A = P(1 + r/n)ⁿᵗ.
- **Linear vs. exponential**: linear adds the **same amount** each step; exponential multiplies by the **same factor**.
- "Doubles every 3 years": y = a(2)^(t/3). "Decreases by 20% per year": y = a(0.8)ᵗ.

> [!example] A population of 500 grows by 4% each year. Write the model.
> P = 500(1.04)ᵗ. After 10 years: 500(1.04)¹⁰ ≈ **740**.

## Polynomials and rational functions
- **Zeros and factors**: if p(a) = 0, then (x − a) is a factor.
- **Remainder theorem**: the remainder of p(x) ÷ (x − a) is **p(a)**.
- **End behavior** depends on the leading term (degree and sign).
- **Multiplicity**: an even multiplicity zero **touches** the x-axis; an odd one **crosses**.
- **Rational expressions**: factor and cancel; note excluded values (the denominator can't be 0).
- **Extraneous solutions**: check every answer in radical and rational equations.

## Function notation and transformations
- f(x + 2) shifts the graph **left** 2. f(x) + 2 shifts **up** 2. −f(x) reflects over the x-axis. f(−x) reflects over the y-axis. 2f(x) stretches vertically by 2.
- **Composite functions**: f(g(x)): evaluate g first.

## Nonlinear systems
- Substitute the linear equation into the quadratic, or graph both in Desmos and count intersections.

??? If (x − 3) is a factor of p(x), what is p(3)?
: **0**, by the factor theorem.

??? Solve √(x + 7) = x − 5.
: Square: x + 7 = x² − 10x + 25, so x² − 11x + 18 = 0 and (x − 9)(x − 2) = 0. Check: x = 9 works (√16 = 4). x = 2 gives √9 = 3 but 2 − 5 = −3, so it's **extraneous**. Answer: **x = 9**.

??? The function f(x) = 3(x − 4)² + 7. What's its minimum value?
: **7**, at x = 4 (vertex form, a > 0).

# Unit 3 — Problem-Solving and Data Analysis

## Ratios, rates, proportions, and units
- Set up proportions carefully and **cancel units** (dimensional analysis).
- 1 foot = 12 inches; 1 yard = 3 feet; 1 mile = 5,280 feet. Area and volume conversions use squared and cubed factors (1 ft² = 144 in²).

## Percentages
- **Percent change** = (new − old) ÷ old × 100.
- Increase by p%: multiply by (1 + p/100). Decrease: multiply by (1 − p/100).
- **Successive changes multiply**: a 20% increase then a 20% decrease gives 1.2 × 0.8 = 0.96, a **4% decrease** overall.
- "x is what percent of y": (x ÷ y) × 100.

## Statistics
- **Mean**, **median**, **mode**, **range**.
- **Standard deviation** measures spread. Same data shifted by a constant: same SD. Data more spread out: larger SD.
- **Outliers** affect the mean much more than the median. Removing a high outlier decreases the mean.
- Box plots show the five-number summary; **IQR** = Q3 − Q1.

## Data and models
- **Scatterplots**: the **line of best fit** predicts values. Slope interpretation: "for each increase of 1 in x, y is predicted to increase by m."
- Positive and negative association; linear vs. exponential models.
- **Two-way tables**: probability = favorable ÷ total. For conditional probability, **restrict to the given row or column**.

## Probability
- P(A) = favorable outcomes ÷ total outcomes.
- **Conditional probability**: "Given that a student is a junior, what's the probability they play a sport?" means use only the juniors row.

## Sampling and inference
- **Random sampling** allows generalizing to the **population** sampled.
- **Random assignment** allows **causal** conclusions.
- **Margin of error**: the true value is likely within the estimate ± margin. **Larger samples** give a smaller margin of error.
- Results can't be generalized beyond the population sampled (a survey of one school doesn't represent the nation).

> [!example] Two-way table
> Of 200 students, 120 prefer online classes; 45 of those are seniors. What's the probability that a student who prefers online classes is a senior?
> Restrict to the 120 online students: 45 ÷ 120 = **0.375**.

??? A shirt costs $40. It's marked up 25%, then discounted 20%. What's the final price?
: 40 × 1.25 × 0.8 = **$40**.

??? The mean of 5 numbers is 12. A sixth number is added, and the mean becomes 13. What's the sixth number?
: The original sum is 60; the new sum is 78. The sixth number is **18**.

# Unit 4 — Geometry and Trigonometry

## Area and volume
| Shape | Formula |
|---|---|
| Rectangle | A = lw |
| Triangle | A = ½bh |
| Circle | A = πr²; C = 2πr |
| Rectangular prism | V = lwh |
| Cylinder | V = πr²h |
| Sphere | V = (4/3)πr³ |
| Cone | V = (1/3)πr²h |
| Pyramid | V = (1/3)lwh |

- **Scaling**: if lengths are multiplied by k, areas are multiplied by **k²** and volumes by **k³**.

## Lines, angles, and triangles
- Angles on a line sum to 180°. Vertical angles are equal. A triangle's angles sum to 180°. A polygon's interior angles sum to **(n − 2) × 180°**.
- **Parallel lines cut by a transversal**: alternate interior angles are equal; corresponding angles are equal; same-side interior angles are supplementary.
- **Similar triangles**: equal angles, proportional sides.
- **Pythagorean theorem**: a² + b² = c². Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.
- **Special right triangles**:
  - **45-45-90**: sides x, x, x√2.
  - **30-60-90**: sides x, x√3, 2x (short leg, long leg, hypotenuse).

## Right-triangle trigonometry
- **SOH CAH TOA**: sin = opposite ÷ hypotenuse; cos = adjacent ÷ hypotenuse; tan = opposite ÷ adjacent.
- **Complementary angles**: **sin(x) = cos(90° − x)**. This appears often.
- **Radians**: 180° = π radians. Convert degrees to radians: multiply by π/180.
- **Unit circle**: sin is the y-coordinate; cos is the x-coordinate.

## Circles
- **Equation**: (x − h)² + (y − k)² = r², center (h, k), radius r.
- **Completing the square** to find the center: x² + y² − 6x + 4y = 12 becomes (x − 3)² + (y + 2)² = 25. Center (3, −2), radius 5.
- **Arc length** = (central angle ÷ 360°) × 2πr. **Sector area** = (central angle ÷ 360°) × πr².
- In radians: arc length = rθ.
- A **tangent** line is perpendicular to the radius at the point of tangency. An **inscribed angle** is half its central angle.

??? In a right triangle, sin A = 5/13. What's cos(90° − A)?
: **5/13**, because sin A = cos(90° − A).

??? A circle has equation x² + y² + 8x − 2y = 8. Find its radius.
: (x + 4)² + (y − 1)² = 8 + 16 + 1 = 25. Radius = **5**.

??? The edges of a cube are tripled. By what factor does its volume increase?
: 3³ = **27**.

# Common pitfalls
- Forgetting to **flip** an inequality when multiplying or dividing by a negative.
- Treating successive percent changes as additive.
- Not checking for **extraneous** solutions.
- Misreading what a question asks (e.g., solving for x when it asks for 2x + 1).
- Not using **Desmos** when it would be faster and safer.
- Confusing conditional probability (restrict to the given group).

# Pacing and test-day strategy
- About **1.5 minutes per question**. Skip and flag hard ones; return later.
- **The first module matters most**: doing well routes you to the harder second module, where higher scores are possible.
- **Plug in answers** (backsolving) and **pick numbers** for abstract problems.
- No penalty for guessing: answer every question.

# Test yourself: mixed review

??? If 3x + 2y = 12 and x − y = −1, what is x + y?
: From x = y − 1: 3(y − 1) + 2y = 12, so y = 3 and x = 2. **x + y = 5**.

??? A quadratic has zeros at x = −2 and x = 6. What's the x-coordinate of its vertex?
: The average of the zeros: (−2 + 6) ÷ 2 = **2**.

??? A car's value is modeled by V = 24,000(0.85)ᵗ. What does 0.85 mean?
: The car **loses 15%** of its value each year.

??? In a 30-60-90 triangle, the hypotenuse is 10. Find the longer leg.
: The short leg is 5; the longer leg is **5√3**.

??? How many solutions does 2x² − 4x + 5 = 0 have?
: D = 16 − 40 = −24 < 0, so **no real solutions**.
`;
