// Mini-markdown: "## " = section, "### " = subsection, "- " = list, "| a | b |" = table, **bold**, > = callout
window.GUIDES = {
'ap-bio': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 60 | 90 min | 50% |
| FRQ | 6 (2 long, 4 short) | 90 min | 50% |
Calculator allowed (four-function, scientific, or graphing). A formula sheet is provided.
## Chemistry of life
- **Water** is polar; hydrogen bonds give cohesion, adhesion, high specific heat, and ice that floats.
- **Macromolecules**: carbohydrates (glycosidic bonds), lipids (ester bonds), proteins (peptide bonds), nucleic acids (phosphodiester bonds). All are built by dehydration synthesis and broken by hydrolysis.
- Protein structure: primary (sequence) → secondary (H-bonds in the backbone) → tertiary (R-group interactions) → quaternary (multiple chains).
## Cells and transport
- Water moves toward higher solute concentration (lower water potential). Ψ = Ψs + Ψp, Ψs = −iCRT.
- Surface-area-to-volume ratio limits cell size.
- Active transport uses ATP; facilitated diffusion uses channels or carriers without ATP.
> **Worked example:** A potato core loses mass in 0.4 M sucrose. The solution is hypertonic to the potato cells, so water left the cells.
## Cellular energetics
- **Enzymes** lower activation energy; they denature at extreme temperature or pH. Competitive inhibitors bind the active site; noncompetitive inhibitors bind elsewhere.
- **Photosynthesis**: light reactions (thylakoid) make ATP and NADPH and split water; the Calvin cycle (stroma) fixes CO₂.
- **Respiration**: glycolysis (cytoplasm) → pyruvate oxidation → Krebs cycle (matrix) → ETC and chemiosmosis (inner membrane). O₂ is the final electron acceptor.
## Heredity and gene expression
- Monohybrid 3:1, dihybrid 9:3:3:1. Use χ² = Σ(o − e)²/e with df = categories − 1.
- Transcription (nucleus) → mRNA processing (cap, poly-A tail, splicing) → translation (ribosome).
- Operons: lac is inducible, trp is repressible.
## Evolution and ecology
- Hardy–Weinberg: p + q = 1, p² + 2pq + q² = 1. Equilibrium needs no selection, no mutation, no migration, a large population, and random mating.
- About 10% of energy passes to each trophic level.
- Logistic growth: dN/dt = rN(K − N)/K.
`,
'ap-chem': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 60 | 90 min | 50% |
| FRQ | 7 (3 long, 4 short) | 105 min | 50% |
## Atomic structure and periodicity
- Ionization energy and electronegativity increase **up and to the right**; atomic radius increases **down and to the left**.
- Coulomb's law: attraction ∝ q₁q₂/r². Use it to justify periodic trends.
- Photoelectron spectra: peak position = binding energy; peak height = number of electrons.
## Bonding and IMFs
- VSEPR: 2 domains linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral. Lone pairs change the molecular shape.
- IMF strength: London dispersion < dipole–dipole < hydrogen bonding (H bonded to N, O, or F). Stronger IMFs → higher boiling point and lower vapor pressure.
## Kinetics
- Rate = k[A]^m[B]^n; find the orders from experimental data, not from coefficients.
- First order: ln[A] vs t is linear; t½ = 0.693/k.
- Second order: 1/[A] vs t is linear.
> **Worked example:** Doubling [A] quadruples the rate → second order in A.
## Thermodynamics and equilibrium
- ΔG = ΔH − TΔS; ΔG° = −RT ln K; ΔG° = −nFE°.
- If Q < K the reaction shifts right; if Q > K it shifts left. Only temperature changes K.
## Acids, bases and electrochemistry
- pH = −log[H⁺]; pH + pOH = 14 at 25 °C.
- Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA]). At the half-equivalence point, pH = pKa.
- Galvanic cell: oxidation at the anode, reduction at the cathode; E°cell = E°cathode − E°anode.
`,
'ap-phys1': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 40 | 80 min | 50% |
| FRQ | 4 | 100 min | 50% |
## Kinematics
- v = v₀ + at, x = x₀ + v₀t + ½at², v² = v₀² + 2aΔx.
- Projectiles: horizontal velocity is constant, vertical acceleration is −g. Fall time depends only on height.
## Forces
- ΣF = ma. Draw a free-body diagram first, every time.
- Kinetic friction f = μN. Static friction is at most μsN.
> **Worked example:** A 5 kg box is pulled by 30 N against 10 N of friction: a = 20/5 = 4 m/s².
## Energy and momentum
- W = Fd cos θ; KE = ½mv²; Ug = mgh; Us = ½kx².
- Mechanical energy is conserved when only conservative forces do work.
- Momentum p = mv is conserved in every collision; kinetic energy is conserved only in elastic collisions. Impulse J = FΔt = Δp.
## Rotation, oscillations and fluids
- τ = rF sin θ; Στ = Iα; L = Iω is conserved when there is no external torque.
- Spring: T = 2π√(m/k). Pendulum: T = 2π√(L/g).
- Fluids: P = P₀ + ρgh; buoyant force = ρ_fluid·V_displaced·g; continuity A₁v₁ = A₂v₂.
`,
'ap-calc-ab': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ (no calc / calc) | 30 + 15 | 60 + 45 min | 50% |
| FRQ (calc / no calc) | 2 + 4 | 30 + 60 min | 50% |
## Limits and continuity
- To find a limit, try substitution first. For 0/0, factor, rationalize, or use L'Hôpital's rule.
- f is continuous at a if lim f(x) = f(a) and both sides exist.
- IVT: if f is continuous on [a, b], it takes every value between f(a) and f(b).
## Derivatives
- Power, product (uv)' = u'v + uv', quotient (u/v)' = (u'v − uv')/v², chain [f(g(x))]' = f'(g(x))g'(x).
- d/dx sin x = cos x, d/dx eˣ = eˣ, d/dx ln x = 1/x.
- Implicit differentiation: differentiate both sides, then solve for dy/dx.
## Applications
- Critical points occur where f' = 0 or f' is undefined. A sign change of f' from + to − is a relative maximum.
- Concavity: f'' > 0 is concave up. A point of inflection is where f'' changes sign.
- A particle speeds up when v and a have the same sign.
> **Worked example:** f(x) = x³ − 3x. f'(x) = 3(x−1)(x+1), so f has a relative maximum at x = −1 and a relative minimum at x = 1.
## Integration
- FTC: ∫ₐᵇ f'(x) dx = f(b) − f(a); d/dx ∫ₐˣ f(t) dt = f(x).
- Use u-substitution for composite integrands. A Riemann sum approximates area, and the trapezoidal rule averages the left and right sums.
- Area between curves: ∫(top − bottom). Disc volume: π∫r² dx; washer volume: π∫(R² − r²) dx.
- Separable differential equations: separate the variables, integrate, then apply the initial condition.
`,
'ap-stats': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 40 | 90 min | 50% |
| FRQ | 6 (incl. investigative task) | 90 min | 50% |
## Describing data
- Describe a distribution with **SOCS**: shape, outliers, center, spread, always in context.
- Outlier rule: below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.
- Regression: ŷ = a + bx. Interpret the slope as "for each 1-unit increase in x, the predicted y changes by b." A residual = y − ŷ.
## Study design
- Only random **sampling** lets you generalize to the population. Only random **assignment** supports cause-and-effect conclusions.
- Bias: undercoverage, nonresponse, voluntary response, wording.
## Probability and random variables
- P(A or B) = P(A) + P(B) − P(A and B). Events are independent if P(A|B) = P(A).
- Binomial: μ = np, σ = √(np(1−p)). Geometric: μ = 1/p.
## Inference
- Use the four-step **State–Plan–Do–Conclude** process. Check the conditions: random, 10%, and large counts (np ≥ 10) or normal/large sample (n ≥ 30).
- CI interpretation: "We are C% confident the interval from __ to __ captures the true [parameter in context]."
- If p < α, reject H₀: there is convincing evidence for Hₐ.
> **Worked example:** p̂ = 0.46 with n = 600. SE = √(0.46·0.54/600) ≈ 0.0203, so the 95% CI is 0.46 ± 1.96(0.0203) ≈ (0.42, 0.50).
`,
'apush': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 55 | 55 min | 40% |
| SAQ | 3 | 40 min | 20% |
| DBQ | 1 | 60 min | 25% |
| LEQ | 1 | 40 min | 15% |
## Writing the DBQ (7 points)
- Thesis (1), contextualization (1), using 4–6 documents as evidence (2), outside evidence (1), sourcing of 2 documents through HIPP (1), and complexity (1).
- **HIPP** = Historical situation, Intended audience, Purpose, Point of view.
## Periods 1–3 (1491–1800)
- The Columbian Exchange, the Spanish encomienda, and Chesapeake tobacco colonies versus New England Puritan colonies.
- After the French and Indian War (1754–63), salutary neglect ended and new taxes led to the Revolution.
- Weak Articles of Confederation → Constitution (1787) → Federalists vs. Anti-Federalists.
## Periods 4–5 (1800–1877)
- Market Revolution, Jacksonian democracy, Second Great Awakening.
- Sectional crisis: Missouri Compromise (1820) → Compromise of 1850 → Kansas–Nebraska Act (1854) → Dred Scott (1857) → secession.
- Reconstruction: the 13th, 14th, and 15th Amendments, then the Compromise of 1877.
## Periods 6–9 (1865–present)
- Gilded Age industrialization, Populists, Progressives.
- WWI, the 1920s, the Great Depression and New Deal, WWII.
- The Cold War (containment), the civil rights movement, the Great Society, and the conservative resurgence under Reagan.
`,
'ap-world': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 55 | 55 min | 40% |
| SAQ | 3 | 40 min | 20% |
| DBQ | 1 | 60 min | 25% |
| LEQ | 1 | 40 min | 15% |
## 1200–1450
- Song China: Neo-Confucianism, Champa rice, a meritocratic bureaucracy.
- Trade networks: the Silk Roads, the Indian Ocean (monsoons, dhows), and the trans-Saharan routes (camels, Mali).
- The Mongol Empire spread trade, technology, and the plague.
## 1450–1750
- Gunpowder empires: Ottoman, Safavid, and Mughal.
- Maritime empires: Portugal and Spain, then the Dutch and British joint-stock companies.
- Labor systems: encomienda, the mita, and the Atlantic slave trade.
## 1750–1900
- The Enlightenment led to the American, French, Haitian, and Latin American revolutions.
- Industrialization began in Britain (coal, textiles). In Japan, the Meiji Restoration drove state-led modernization.
- Imperialism: the Scramble for Africa and the Opium Wars.
## 1900–present
- The world wars, the Cold War, decolonization (India 1947, Africa in the 1960s), and the Non-Aligned Movement.
- Globalization: the WTO, technology, and environmental change.
`,
'ap-psych': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 75 | 90 min | 66.7% |
| FRQ (AAQ + EBQ) | 2 | 70 min | 33.3% |
## Biological bases
- Neurons: an action potential is all-or-nothing. Key neurotransmitters: dopamine, serotonin, GABA (inhibitory), glutamate (excitatory), acetylcholine.
- Brain: Broca's area (producing speech), Wernicke's area (understanding speech), hippocampus (forming memories), amygdala (fear).
## Cognition
- Memory runs from sensory to short-term to long-term. Interference is proactive (old blocks new) or retroactive (new blocks old).
- Heuristics: availability and representativeness. Biases: confirmation bias and hindsight bias.
## Development and learning
- Piaget's stages: sensorimotor (object permanence), preoperational (egocentrism), concrete operational (conservation), formal operational (abstract thought).
- Classical conditioning: NS + US → CS → CR. Operant conditioning: reinforcement increases a behavior and punishment decreases it.
## Social psychology and health
- Fundamental attribution error, cognitive dissonance, conformity (Asch), obedience (Milgram).
- Disorders and treatments: SSRIs for depression, CBT for anxiety.
> **AAQ tip:** Identify the research method, the variables, and the ethics, then apply concepts to the scenario.
`,
'ap-macro': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ | 60 | 70 min | 66% |
| FRQ | 3 | 60 min | 33% |
## Basics and indicators
- PPC, opportunity cost, comparative advantage (lower opportunity cost).
- GDP = C + I + G + Xn. It excludes used goods, transfers, and financial assets.
- Unemployment types: frictional, structural, and cyclical. The natural rate = frictional + structural.
## AD–AS and fiscal policy
- Spending multiplier = 1/MPS = 1/(1 − MPC). Tax multiplier = −MPC/MPS.
- Recessionary gap: increase government spending or cut taxes. Inflationary gap: do the reverse.
## Money and monetary policy
- Money multiplier = 1/reserve requirement.
- Expansionary policy: buy bonds, lower the discount rate, lower the reserve requirement. Interest rates fall, investment rises, and AD shifts right.
> **Worked example:** With a 10% reserve requirement, the Fed buys $100 in bonds, so the money supply can grow by up to $1,000.
## Open economy
- Appreciation makes exports more expensive, so net exports fall.
- Higher domestic real interest rates bring in capital inflows and the currency appreciates.
`,
'ap-lang': `
## Exam format
| Section | Questions | Time | Weight |
| MCQ (reading + writing) | 45 | 60 min | 45% |
| FRQ: synthesis, rhetorical analysis, argument | 3 | 2 h 15 min | 55% |
## The rhetorical situation
- **SPACE CAT**: Speaker, Purpose, Audience, Context, Exigence, Choices, Appeals, Tone.
- Ethos (credibility), pathos (emotion), logos (logic).
## Scoring each essay (6 points)
- Thesis (0–1), evidence and commentary (0–4), sophistication (0–1).
- Commentary should explain **how** the evidence supports the claim, not just restate it.
## Rhetorical devices
- Anaphora, antimetabole, asyndeton, polysyndeton, juxtaposition, rhetorical question, concession and refutation.
> **Template:** "In [text], [speaker] [verb: critiques, celebrates…] [idea] by [choice 1] and [choice 2] in order to [purpose] for [audience]."
`,
'sat-math': `
## Test format
| Module | Questions | Time |
| Math Module 1 | 22 | 35 min |
| Math Module 2 (adaptive) | 22 | 35 min |
About 75% of the questions are multiple choice and 25% are student-produced responses. Desmos is built into the test app.
## Algebra
- Linear equations, systems (by substitution or elimination), and slope m = Δy/Δx.
- A system has no solution when the lines have the same slope and different intercepts.
## Advanced math
- Quadratics: factor, use the quadratic formula, and remember vertex form a(x − h)² + k. The discriminant b² − 4ac gives the number of real roots.
- Exponentials: a(1 ± r)ᵗ for percent growth; a·2^(t/d) for doubling every d.
## Problem-solving and data analysis
- Percent change = (new − old)/old. Use ratios, unit conversions, mean and median, and margin of error.
## Geometry and trigonometry
- Special right triangles 30-60-90 (x, x√3, 2x) and 45-45-90 (x, x, x√2). sin θ = cos(90° − θ).
- Circle: (x − h)² + (y − k)² = r². Complete the square to find the center and radius.
> **Tip:** Graph any messy system in Desmos and read off the intersection.
`,
'sat-rw': `
## Test format
| Module | Questions | Time |
| R&W Module 1 | 27 | 32 min |
| R&W Module 2 (adaptive) | 27 | 32 min |
Each question has its own short passage.
## Craft and structure
- Words in context: predict a word before you look at the choices, then check its tone and precision.
- Text structure and purpose: ask why the author included each sentence.
## Information and ideas
- Support or weaken questions: pick the choice that addresses the exact variables in the claim.
- Quantitative evidence: read the graph's axes and make sure the data matches the claim word for word.
## Standard English conventions
- Join two independent clauses with a period, a semicolon, or ", and". A comma alone creates a comma splice.
- Find the true subject for subject–verb agreement and skip prepositional phrases.
- Possessives: bird's (one bird), birds' (several birds).
## Expression of ideas
- Transitions: name the relationship first (contrast, cause, example, addition).
- Rhetorical synthesis: match the student's stated goal precisely.
`,
};
