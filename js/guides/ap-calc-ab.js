GUIDES['ap-calc-ab'] = String.raw`
AP Calculus AB covers limits, derivatives, integrals, and the Fundamental Theorem that connects them. A 5 depends on three things: algebra fluent enough that it never slows you down; knowing *which* tool each question type needs; and writing **justifications** in the exact language the graders reward. This guide covers all eight units of the Course and Exam Description (CED), with worked examples, standard justification sentences, and self-test questions.

# How the exam works

| Section | Part | Questions | Time | Calculator | Share |
|---|---|---|---|---|---|
| I: Multiple choice | A | 30 | 60 min | No | 50% (both parts) |
| | B | 15 | 45 min | Yes | |
| II: Free response | A | 2 | 30 min | Yes | 50% (both parts) |
| | B | 4 | 60 min | No | |

Each FRQ is worth 9 points. The recurring FRQ types are:
- **Rates and accumulation from a table**: Riemann sums and the average value of a function.
- **Particle motion**.
- **Analyzing the graph of f′**.
- **Area and volume**.
- **Differential equations**, with slope fields and separation of variables.
- **Implicit differentiation** or related rates.

| Unit | Exam weight |
|---|---|
| 1 Limits and Continuity | 10–12% |
| 2 Differentiation: Definition and Fundamental Properties | 10–12% |
| 3 Differentiation: Composite, Implicit, and Inverse Functions | 9–13% |
| 4 Contextual Applications of Differentiation | 10–15% |
| 5 Analytical Applications of Differentiation | 15–18% |
| 6 Integration and Accumulation of Change | 17–20% |
| 7 Differential Equations | 6–12% |
| 8 Applications of Integration | 10–15% |

> [!tip] Four calculator skills you must have
> On calculator questions, your calculator must be able to: (1) graph a function in a window; (2) find a zero or intersection; (3) compute a numerical derivative at a point; (4) evaluate a definite integral. Report answers **correct to three decimal places** (truncate or round). Store intermediate values; don't retype rounded numbers.

# Unit 1 — Limits and Continuity

## What a limit means
lim(x→a) f(x) = L means f(x) gets arbitrarily close to L as x approaches a. The value **at** a does not matter.
- The limit **exists** only if the left-hand and right-hand limits **both exist and are equal**.
- **Graphs and tables**: read the y-value the graph *approaches*, not the plotted point.

## Evaluating limits algebraically
1. **Direct substitution**: if it gives a real number, that number is the limit (for continuous functions).
2. **0/0 is indeterminate**. Try in order:
   - **Factor and cancel**: (x² − 9)/(x − 3) = x + 3 → 6.
   - **Rationalize** with the conjugate: (√(x+4) − 2)/x → 1/4.
   - **Use a special trig limit**: lim sin x / x = 1 and lim (1 − cos x)/x = 0 as x → 0.
   - Use **L'Hôpital's rule** (Unit 4).
3. **Nonzero/0**: the limit is infinite or does not exist. There is a vertical asymptote; check the sign from each side.

> [!example] A trig limit
> Evaluate lim(x→0) sin(5x)/(3x).
>
> Rewrite as (5/3) × sin(5x)/(5x) → (5/3)(1) = **5/3**.

## Squeeze theorem
If g(x) ≤ f(x) ≤ h(x) near a, and lim g = lim h = L, then lim f = L. The classic example: x² sin(1/x) → 0 as x → 0, because −x² ≤ x² sin(1/x) ≤ x².

## Limits at infinity and asymptotes
For a rational function, compare the degrees of the numerator (N) and the denominator (D):
- N < D: the limit is 0 (horizontal asymptote y = 0).
- N = D: the limit is the **ratio of the leading coefficients**.
- N > D: the limit is ±∞ (no horizontal asymptote).

Exponentials dominate polynomials, which dominate logarithms: lim x²/eˣ = 0 as x → ∞.

## Continuity
f is continuous at x = a when **all three** conditions hold:
1. f(a) is defined.
2. lim(x→a) f(x) exists.
3. lim(x→a) f(x) = f(a).

Types of discontinuity:
- **Removable**: a hole; the limit exists but differs from f(a) or f(a) is undefined.
- **Jump**: the one-sided limits differ.
- **Infinite**: a vertical asymptote.

> [!example] Making a piecewise function continuous
> f(x) = kx + 1 for x < 2 and f(x) = x² for x ≥ 2. Find k so f is continuous.
>
> Set the pieces equal at x = 2: 2k + 1 = 4, so **k = 3/2**.

## Intermediate Value Theorem (IVT)
If f is **continuous on [a, b]** and N is between f(a) and f(b), then f(c) = N for at least one c in (a, b).

> [!tip] IVT justification template
> "Because f is continuous on [a, b] and f(a) < N < f(b), by the Intermediate Value Theorem there is a value c in (a, b) with f(c) = N."

??? Find lim(x→∞) (3x² − x)/(5x² + 2).
: The degrees are equal, so the limit is the ratio of the leading coefficients: **3/5**.

??? f(1) = 3, and the one-sided limits at x = 1 are both 5. What type of discontinuity is this?
: Removable. The limit exists (it is 5) but does not equal f(1).

??? Why can't you apply the IVT to f(x) = 1/x on [−1, 1]?
: f is not continuous on [−1, 1]; it is undefined at x = 0.

# Unit 2 — Differentiation: Definition and Fundamental Properties

## The derivative as a limit
- The derivative is the instantaneous rate of change and the slope of the tangent line:
  - **f′(a) = lim(h→0) [f(a + h) − f(a)]/h**
  - or, equivalently, lim(x→a) [f(x) − f(a)]/(x − a).
- **Recognize disguised definitions.** Example: lim(h→0) [(2 + h)³ − 8]/h = f′(2) for f(x) = x³, which is **12**.
- **Average rate of change** over [a, b] = [f(b) − f(a)]/(b − a), the slope of the secant line.
- **Estimating from a table**: f′(x) ≈ the difference quotient of the nearest data points on either side.

## Differentiability and continuity
- **Differentiable ⇒ continuous**, but continuous does **not** imply differentiable.
- f is **not differentiable** at a corner (|x| at 0), a cusp (x^(2/3) at 0), a vertical tangent (x^(1/3) at 0), or any discontinuity.

## Basic derivative rules
| Function | Derivative |
|---|---|
| c | 0 |
| xⁿ | nxⁿ⁻¹ |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec²x |
| sec x | sec x tan x |
| csc x | −csc x cot x |
| cot x | −csc²x |
| eˣ | eˣ |
| aˣ | aˣ ln a |
| ln x | 1/x |
| logₐx | 1/(x ln a) |

## Product and quotient rules
- **Product rule**: (uv)′ = u′v + uv′.
- **Quotient rule**: (u/v)′ = (u′v − uv′)/v². Remember "low d-high minus high d-low, over low squared."

> [!example] Tangent line
> Find the equation of the tangent line to f(x) = x² eˣ at x = 0.
>
> f(0) = 0. f′(x) = 2xeˣ + x²eˣ, so f′(0) = 0. The tangent line is **y = 0**.

> [!example] Quotient rule
> Find d/dx [sin x / x²].
>
> = (x² cos x − 2x sin x)/x⁴ = **(x cos x − 2 sin x)/x³**.

??? Is f(x) = |x − 2| differentiable at x = 2?
: No. It has a corner: the left slope is −1 and the right slope is +1.

??? lim(h→0) [sin(π/3 + h) − sin(π/3)]/h = ?
: It is the derivative of sin x at π/3: cos(π/3) = **1/2**.

# Unit 3 — Differentiation: Composite, Implicit, and Inverse Functions

## Chain rule
**d/dx f(g(x)) = f′(g(x))·g′(x)**: the derivative of the outer function (evaluated at the inner function) times the derivative of the inner function.
- d/dx (3x² + 1)⁵ = 5(3x² + 1)⁴(6x).
- d/dx e^(sin x) = e^(sin x) cos x.
- d/dx ln(x² + 1) = 2x/(x² + 1).

> [!example] Chain rule from a table
> f(2) = 3, f′(2) = 5, g(1) = 2, g′(1) = −4. Find h′(1) for h(x) = f(g(x)).
>
> h′(1) = f′(g(1))·g′(1) = f′(2)(−4) = **−20**.

## Implicit differentiation
Differentiate both sides with respect to x. Every derivative of a y-term picks up a factor of **dy/dx**. Then solve for dy/dx.

> [!example] Implicit derivative
> Find dy/dx for x² + xy + y³ = 7.
>
> 2x + (y + x dy/dx) + 3y² dy/dx = 0, so **dy/dx = −(2x + y)/(x + 3y²)**.

- **Second derivatives implicitly**: differentiate dy/dx again, then substitute the expression for dy/dx.
- **Horizontal tangents** occur where the numerator of dy/dx is 0 (and the denominator isn't). **Vertical tangents** occur where the denominator is 0.

## Inverse functions
If g = f⁻¹, then **g′(a) = 1/f′(g(a))**.

> [!example] Derivative of an inverse
> f(x) = x³ + x, and g is the inverse of f. Find g′(2).
>
> 1. f(1) = 2, so g(2) = 1.
> 2. f′(x) = 3x² + 1, so f′(1) = 4.
> 3. **g′(2) = 1/4.**

## Inverse trig derivatives
| Function | Derivative |
|---|---|
| arcsin x | 1/√(1 − x²) |
| arccos x | −1/√(1 − x²) |
| arctan x | 1/(1 + x²) |

## Higher-order derivatives
f″ is the derivative of f′. Notation: d²y/dx². In motion problems, acceleration is the second derivative of position.

??? d/dx arctan(2x) = ?
: 2/(1 + 4x²).

??? For x² + y² = 25, find d²y/dx² at (3, 4).
: dy/dx = −x/y = −3/4. Then d²y/dx² = −(y − x·dy/dx)/y² = −(4 − 3(−3/4))/16 = −(25/4)/16 = **−25/64**.

# Unit 4 — Contextual Applications of Differentiation

## Interpreting the derivative in context
A derivative is a rate of change. **Always give units: (units of output) per (unit of input).**

> [!tip] Interpretation template
> "f′(5) = −3 means: at time t = 5 hours, the volume of water in the tank is **decreasing at a rate of 3 liters per hour**."
>
> Include the **time**, the **quantity**, whether it is **increasing or decreasing**, and the **units**.

## Straight-line motion
- Position s(t); velocity v(t) = s′(t); acceleration a(t) = v′(t) = s″(t).
- **Speed** = |v(t)|.
- The particle is **at rest** when v = 0, and **changes direction** where v changes sign.
- **Speeding up** when v and a have the **same sign**; **slowing down** when they have opposite signs.

## Related rates
1. Draw a diagram and name the variables.
2. Write an equation relating the variables.
3. **Differentiate with respect to t**, using the chain rule on every variable.
4. **Only then substitute** the values at the instant in question.
5. Answer with units.

> [!example] Sliding ladder
> A 10 ft ladder slides down a wall. The bottom moves away at 2 ft/s. How fast is the top falling when the bottom is 6 ft from the wall?
>
> 1. x² + y² = 100, so 2x(dx/dt) + 2y(dy/dt) = 0.
> 2. At x = 6, y = 8: 6(2) + 8(dy/dt) = 0, so dy/dt = −1.5.
> 3. The top falls at **1.5 ft/s**.

> [!example] Filling a cone
> Water flows into an inverted cone (height 10, radius 5) at 3 ft³/min. How fast is the depth rising when h = 4?
>
> 1. By similar triangles, r = h/2, so V = (π/3)(h/2)²h = πh³/12.
> 2. dV/dt = (πh²/4)(dh/dt), so 3 = (π·16/4)(dh/dt).
> 3. **dh/dt = 3/(4π) ≈ 0.239 ft/min.**

> [!warn] Pitfall: substituting too early
> Never substitute a value of a **changing** quantity before differentiating. That turns a variable into a constant and its rate into 0.

## Linear approximation
L(x) = f(a) + f′(a)(x − a), the tangent line used as an estimate.
- If f is **concave up**, the tangent line lies **below** the curve, so the approximation is an **underestimate**.
- If concave down, it is an overestimate.

> [!example] Estimating a square root
> Estimate √4.1 using f(x) = √x at x = 4.
>
> L(x) = 2 + (1/4)(x − 4), so √4.1 ≈ 2.025. f is concave down, so this is an overestimate.

## L'Hôpital's rule
If lim f/g gives **0/0 or ∞/∞**, then lim f/g = lim f′/g′. Show that the indeterminate form exists first; graders check for it.

??? v(t) = t² − 4t + 3. Is the particle speeding up or slowing down at t = 2.5?
: v(2.5) = −0.75 < 0 and a(2.5) = 2(2.5) − 4 = 1 > 0. Opposite signs, so it is **slowing down**.

??? Evaluate lim(x→0) (eˣ − 1 − x)/x².
: 0/0, so apply L'Hôpital: (eˣ − 1)/(2x), still 0/0. Apply again: eˣ/2 → **1/2**.

# Unit 5 — Analytical Applications of Differentiation

## Mean Value Theorem (MVT)
If f is **continuous on [a, b]** and **differentiable on (a, b)**, then there is a c in (a, b) with **f′(c) = [f(b) − f(a)]/(b − a)**. Somewhere, the instantaneous rate equals the average rate.
- **Rolle's theorem** is the special case f(a) = f(b), which gives f′(c) = 0.
- On FRQs with tables, the MVT shows that f′ must equal a certain value somewhere. Check the hypotheses first: differentiable implies continuous.

## Extreme Value Theorem
A function **continuous on a closed interval** attains both an absolute maximum and an absolute minimum there.

## Critical points and the first derivative test
- **Critical points** are where f′ = 0 or f′ is undefined (and f is defined).
- **First derivative test**:
  - f′ changes from + to − ⇒ **relative maximum**.
  - f′ changes from − to + ⇒ **relative minimum**.
  - No sign change ⇒ neither.
- **Candidates test** for absolute extrema on [a, b]: evaluate f at every critical point **and at both endpoints**; the largest is the absolute max.

## Concavity and the second derivative
- f″ > 0 ⇒ f is concave up and f′ is increasing. f″ < 0 ⇒ concave down.
- A **point of inflection** is where **f″ changes sign** (not merely where f″ = 0).
- **Second derivative test**: f′(c) = 0 and f″(c) > 0 ⇒ relative minimum; f″(c) < 0 ⇒ relative maximum.

> [!example] Full curve analysis
> Analyze f(x) = x⁴ − 4x³.
>
> 1. f′(x) = 4x³ − 12x² = 4x²(x − 3), so the critical points are x = 0 and x = 3.
>    - Sign of f′: negative before 0, negative between 0 and 3, positive after 3.
>    - So there is a **relative minimum at x = 3** only. At x = 0, f′ does not change sign.
> 2. f″(x) = 12x² − 24x = 12x(x − 2), which changes sign at x = 0 and x = 2.
>    - So there are **inflection points at x = 0 and x = 2**.

## Reading the graph of f′ (a favorite FRQ)
| On the graph of f′ | Tells you about f |
|---|---|
| Above the x-axis | f is increasing |
| Crosses from + to − | f has a relative max |
| Increasing (rising) | f is concave up |
| Has a max or min (turning point) | f has an inflection point |
| Area between f′ and the axis | The change in f |

> [!tip] Justification sentences
> - "f has a relative maximum at x = 3 because **f′ changes from positive to negative** at x = 3."
> - "The graph of f is concave up on (1, 4) because **f′ is increasing** on that interval."
>
> Saying "because the graph goes up" earns nothing. Name the function (f, f′, or f″) and its behavior.

## Optimization
1. Write the quantity to optimize in terms of **one** variable, using a constraint to eliminate the other.
2. Find the domain.
3. Set the derivative to 0.
4. **Justify** that the value is a max or min, with the first or second derivative test or the candidates test.

> [!example] Fencing
> 400 m of fence encloses a rectangle against a river (no fence on the river side). What is the maximum area?
>
> 1. 2x + y = 400, so A = x(400 − 2x) = 400x − 2x².
> 2. A′ = 400 − 4x = 0 gives x = 100. A″ = −4 < 0, so this is a max.
> 3. **A = 100 × 200 = 20,000 m².**

## Behavior of implicitly defined relations and of inverses
Apply the same tests to implicitly defined curves, using the dy/dx found in Unit 3.

??? f′(x) = (x − 1)²(x + 2). Where does f have relative extrema?
: f′ changes sign only at x = −2 (from − to +), so there is a **relative minimum at x = −2**. At x = 1, f′ does not change sign.

??? f″(4) = 0. Must x = 4 be an inflection point?
: No. f″ must **change sign** there. For f(x) = x⁴, f″(0) = 0, but f″ ≥ 0 on both sides, so x = 0 is not an inflection point.

# Unit 6 — Integration and Accumulation of Change

## Riemann sums
Approximate ∫ₐᵇ f(x) dx with rectangles or trapezoids:
- **Left (LRAM)** and **right (RRAM)** sums.
- **Midpoint (MRAM)** sum.
- **Trapezoidal rule**: Σ ½(f(xᵢ) + f(xᵢ₊₁))Δx. It handles **unequal widths** in table problems.

Over- and under-estimates:
- f **increasing**: the left sum is an underestimate and the right sum an overestimate.
- f **concave up**: the trapezoidal sum is an overestimate.

> [!example] Trapezoidal sum from a table
> t: 0, 2, 5, 9. r(t): 4, 6, 7, 3. Estimate ∫₀⁹ r(t) dt.
>
> T = ½(4 + 6)(2) + ½(6 + 7)(3) + ½(7 + 3)(4) = 10 + 19.5 + 20 = **49.5**.

## The definite integral
- ∫ₐᵇ f(x) dx = lim (n→∞) Σ f(xᵢ*)Δx: the **net signed area**. Area below the x-axis counts as negative.
- Converting a sum to an integral: lim Σ (3/n)(1 + 3i/n)² = ∫₁⁴ x² dx (Δx = 3/n, starting at 1).
- **Properties**:
  - ∫ₐᵃ = 0 and ∫ₐᵇ = −∫ᵦₐ.
  - ∫ₐᵇ + ∫ᵦᶜ = ∫ₐᶜ.
  - The integral is linear: constants factor out and sums split.

## The Fundamental Theorem of Calculus
- **FTC part 1**: if F(x) = ∫ₐˣ f(t) dt, then F′(x) = f(x).
  - With the chain rule: d/dx ∫ₐ^(g(x)) f(t) dt = f(g(x))·g′(x).
- **FTC part 2**: ∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f.
- **Net change theorem**: **f(b) = f(a) + ∫ₐᵇ f′(x) dx**. This is the most-used FRQ idea: an amount at a later time equals the starting amount plus the accumulated rate.

> [!example] FTC with the chain rule
> d/dx ∫₁^(x²) cos(t) dt = **cos(x²)·2x**.

> [!example] Accumulation from a graph of f′
> f(2) = 5, and the region under f′ from 2 to 6 has area 3 above the axis and 1 below.
>
> f(6) = 5 + (3 − 1) = **7**.

## Antiderivatives
| ∫ | Result |
|---|---|
| xⁿ dx (n ≠ −1) | xⁿ⁺¹/(n+1) + C |
| 1/x dx | ln|x| + C |
| eˣ dx | eˣ + C |
| sin x dx | −cos x + C |
| cos x dx | sin x + C |
| sec²x dx | tan x + C |
| 1/(1 + x²) dx | arctan x + C |
| 1/√(1 − x²) dx | arcsin x + C |

## Integration techniques
- **u-substitution**: choose u as the inner function, whose derivative appears (up to a constant). **For definite integrals, change the limits** to u-values.
- **Long division** first when the numerator's degree ≥ the denominator's.
- **Completing the square**, to reach the arctan form.

> [!example] u-substitution with changed limits
> Evaluate ∫₀¹ 2x(x² + 1)³ dx.
>
> Let u = x² + 1, du = 2x dx; the limits become u = 1 to 2. ∫₁² u³ du = [u⁴/4]₁² = 4 − 1/4 = **15/4**.

??? g(x) = ∫₀ˣ f(t) dt, and the graph of f crosses from positive to negative at x = 3. What happens to g at x = 3?
: g′ = f changes from + to −, so g has a **relative maximum** at x = 3.

??? Write lim(n→∞) Σᵢ₌₁ⁿ (2/n)√(2i/n) as a definite integral.
: Δx = 2/n and xᵢ = 2i/n run from 0 to 2: **∫₀² √x dx**.

# Unit 7 — Differential Equations

## Verifying solutions
To check whether y = f(x) solves a differential equation, substitute y and its derivatives into the equation.

## Slope fields
Each short segment has the slope dy/dx computed at that (x, y).
- If dy/dx depends **only on x**, the slopes are equal along **vertical** columns.
- If it depends only on y, they are equal along **horizontal** rows.
- A solution curve follows the segments; sketch it through the given point.

## Euler's method
Not tested on AB (it is a BC topic), but the tangent-line step from Unit 4 is.

## Separation of variables
1. Separate: g(y) dy = h(x) dx.
2. Integrate both sides, adding **+C**.
3. **Use the initial condition to find C** before solving for y. This is easier.
4. Solve for y and state the domain if asked.

> [!example] Separable equation
> Solve dy/dx = xy² with y(0) = 1.
>
> 1. dy/y² = x dx, so −1/y = x²/2 + C.
> 2. y(0) = 1 gives C = −1.
> 3. **y = 1/(1 − x²/2) = 2/(2 − x²).**

> [!warn] Pitfall: points for separation
> On the FRQ, **no constant of integration means you earn at most 2 of the 5 points**, and separation must be correct to earn any. Write +C on the same line as the antiderivatives.

## Exponential models
- dy/dt = ky ⇒ **y = y₀e^(kt)**: growth if k > 0, decay if k < 0.
- **Half-life**: t½ = ln 2/|k|. **Doubling time**: ln 2/k.
- Newton's law of cooling: dT/dt = −k(T − T_env) ⇒ T = T_env + (T₀ − T_env)e^(−kt).

> [!example] Bacterial growth
> Bacteria double every 3 hours, starting from 500. When will there be 8,000?
>
> 8000/500 = 16 = 2⁴, so four doublings: **12 hours**.

??? In a slope field for dy/dx = y − 1, what happens along the line y = 1?
: Every slope is 0, so y = 1 is an equilibrium solution: a horizontal line.

??? Solve dy/dx = 3y with y(0) = 4.
: y = 4e^(3x).

# Unit 8 — Applications of Integration

## Average value
**f_avg = (1/(b − a))∫ₐᵇ f(x) dx.** Do not confuse this with the average *rate of change*, [f(b) − f(a)]/(b − a).

## Motion revisited
- **Displacement** on [a, b] = ∫ₐᵇ v(t) dt.
- **Total distance** = ∫ₐᵇ |v(t)| dt. Split the interval where v changes sign, or use a calculator.
- Position: s(b) = s(a) + ∫ₐᵇ v(t) dt.

> [!example] Distance versus displacement
> v(t) = t − 2 on [0, 4].
>
> - Displacement: ∫₀⁴ (t − 2) dt = 0.
> - Distance: ∫₀² (2 − t) dt + ∫₂⁴ (t − 2) dt = 2 + 2 = **4**.

## Accumulation in context
**Amount at time T = initial amount + ∫(rate in) − ∫(rate out).** The amount is at a maximum or minimum when rate in = rate out (net rate = 0) and changes sign. Check the endpoints too.

> [!example] Water in a tank
> Water enters at E(t) and leaves at L(t) gallons per hour. The tank holds 100 gallons at t = 0. Write an expression for the amount at t = 6, and for when it is greatest.
>
> - **W(6) = 100 + ∫₀⁶ [E(t) − L(t)] dt.**
> - The maximum occurs where E − L changes from + to −, or at an endpoint. Use the candidates test.

## Area between curves
- **Vertical slices**: A = ∫ₐᵇ [top − bottom] dx.
- **Horizontal slices**: A = ∫ [right − left] dy, with x written as a function of y.
- Find the intersection points to get the limits.

## Volumes with known cross-sections
V = ∫ A(x) dx, where A(x) is the area of one cross-section.

| Cross-section with side (or diameter) s | Area |
|---|---|
| Square | s² |
| Semicircle (diameter s) | (π/8)s² |
| Isosceles right triangle (leg s) | ½s² |
| Equilateral triangle | (√3/4)s² |

## Volumes of revolution
- **Disk**: V = π∫[R(x)]² dx.
- **Washer**: V = π∫([R(x)]² − [r(x)]²) dx, with R the outer radius and r the inner radius.
- **Revolving about another line** (y = k): measure the radii *from that line*. For example, R = k − f(x) when the region lies below y = k.

> [!example] Washer around a horizontal line
> The region between y = √x and y = x on [0, 1] is revolved around y = −1.
>
> - Outer radius: √x + 1. Inner radius: x + 1.
> - V = π∫₀¹ [(√x + 1)² − (x + 1)²] dx = π∫₀¹ (2√x − x − x²) dx.
> - = π[4/3 − 1/2 − 1/3] = **π/2**.

> [!warn] Pitfall: radius from the axis
> The radius is the distance **from the axis of rotation**. Revolving around y = 3 with the curve below it gives a radius of 3 − f(x), not f(x).

??? Find the average value of f(x) = x² on [0, 3].
: (1/3)∫₀³ x² dx = (1/3)(9) = **3**.

??? The region under y = eˣ on [0, 1] is revolved around the x-axis. Set up the volume.
: V = π∫₀¹ e^(2x) dx = (π/2)(e² − 1).

# Free-response strategy

- **Show the setup.** "∫₀⁵ r(t) dt = 23.743" earns the setup point even if the arithmetic is off. A bare answer can earn nothing.
- **Use function notation.** Write f′(3), not "y′" or "the slope."
- **Units** are required in context answers. A missing unit costs a point when units are asked for.
- **Never leave "the answer" alone.** For "is the amount increasing at t = 4?", say: "Yes, because A′(4) = E(4) − L(4) = 2.3 > 0."
- **Don't simplify numerical answers** on no-calculator questions: 3 + 2(4)² is acceptable.
- **Carry-through credit**: a wrong value from part (a) used correctly in part (b) still earns part (b).

> [!tip] FRQ checklist for a table problem
> 1. Riemann or trapezoidal estimate, with the expression shown.
> 2. MVT or IVT: state continuity and differentiability.
> 3. Interpret an integral in context: "the total number of people who entered from t = 0 to t = 8."
> 4. Average value: (1/(b − a))∫.
> 5. Over/underestimate: justify with monotonicity or concavity.

# Common pitfalls across the course
- Saying an inflection point is where f″ = 0, without checking for a sign change.
- Forgetting the chain rule inside trig, exponential, or log functions.
- Forgetting **+C**, or adding it after solving for y in a differential equation.
- Using average rate of change when average **value** is asked for, or the reverse.
- Treating ∫|v| and ∫v as the same.
- Leaving out the endpoints when finding an absolute extremum.
- Substituting too early in related rates.
- Writing "the function is increasing because the derivative is increasing." f increases when f′ is **positive**.

# Condensed facts
- Special limits: sin x/x → 1; (1 − cos x)/x → 0.
- Continuity: f(a) is defined, the limit exists, and they are equal.
- f′(a) = lim [f(a + h) − f(a)]/h. Differentiable ⇒ continuous.
- (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; chain rule: f′(g(x))g′(x).
- (f⁻¹)′(a) = 1/f′(f⁻¹(a)).
- Speeding up when v and a have the same sign.
- MVT: f′(c) = average rate of change, if f is continuous on [a, b] and differentiable on (a, b).
- f′: + to − ⇒ relative max. f″ changes sign ⇒ inflection point.
- FTC: d/dx ∫ₐ^(g(x)) f = f(g(x))g′(x); ∫ₐᵇ f′ = f(b) − f(a).
- f_avg = (1/(b − a))∫ₐᵇ f.
- dy/dt = ky ⇒ y = y₀e^(kt).
- Area = ∫(top − bottom); disk π∫R²; washer π∫(R² − r²).

# Test yourself: mixed review

??? f(x) = x³ − 6x² + 9x + 1. Find the absolute maximum on [0, 4].
: f′ = 3(x − 1)(x − 3), so the critical points are 1 and 3. Values: f(0) = 1, f(1) = 5, f(3) = 1, f(4) = 5. The absolute maximum is **5**, at x = 1 and x = 4.

??? Find d/dx [x ln x − x].
: ln x + 1 − 1 = **ln x**.

??? ∫ x/(x² + 4) dx = ?
: ½ ln(x² + 4) + C.

??? A particle's velocity is v(t) = 3t² − 12. Its position at t = 0 is 5. Find its position at t = 3.
: s(3) = 5 + ∫₀³ (3t² − 12) dt = 5 + (27 − 36) = **−4**.

??? Explain why lim(x→0) |x|/x does not exist.
: The left-hand limit is −1 and the right-hand limit is +1. They differ, so the two-sided limit does not exist.

??? The region bounded by y = x² and y = 4 is revolved around the y-axis. Set up the volume with disks.
: In terms of y, x = √y, so V = π∫₀⁴ (√y)² dy = π∫₀⁴ y dy = **8π**.
`;
