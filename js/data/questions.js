(function () {
  const Q = [];
  const M = (c, u, d, q, ch, a, exp) => Q.push({ c, u, d, type: 'mcq', q, ch, a, exp });
  const N = (c, u, d, q, ans, exp) => Q.push({ c, u, d, type: 'num', q, ans, exp });
  // rubric: [points, description, keywords]
  const F = (c, u, d, q, rubric, sample) => Q.push({ c, u, d, type: 'frq', q, rubric, sample });

  // ---------- AP Biology ----------
  M('ap-bio', 0, 1, 'Which property of water, caused by hydrogen bonding between water molecules, helps water move up the xylem of tall plants?', ['Cohesion', 'High pH', 'Nonpolarity', 'Low specific heat'], 0, 'Hydrogen bonds make water molecules stick to one another (cohesion), so transpiration pulls a continuous column of water upward.');
  M('ap-bio', 1, 1, 'Proteins destined for secretion are synthesized by ribosomes attached to which organelle?', ['Smooth ER', 'Rough ER', 'Lysosome', 'Peroxisome'], 1, 'Rough ER ribosomes thread secretory proteins into the ER lumen, then on to the Golgi.');
  M('ap-bio', 1, 2, 'An animal cell is placed in a hypertonic solution. What happens?', ['It gains water and may lyse', 'It loses water and shrinks', 'No net water movement occurs', 'It actively pumps in solute until it bursts'], 1, 'Hypertonic surroundings have more solute, so water leaves the cell by osmosis.');
  M('ap-bio', 2, 2, 'In the light-dependent reactions, what directly replaces the electrons lost from photosystem II?', ['NADPH', 'CO₂', 'Water', 'ATP'], 2, 'Photolysis of water at PSII supplies electrons and releases O₂.');
  M('ap-bio', 2, 3, 'Cyanide blocks the final enzyme of the electron transport chain. What is the most immediate effect?', ['Glycolysis stops at once', 'Electrons cannot pass to O₂, so the proton gradient and oxidative ATP production stop', 'Photosynthesis increases', 'The Krebs cycle speeds up'], 1, 'With no final electron acceptor, the chain backs up and H⁺ pumping stops, so ATP synthase loses its gradient.');
  M('ap-bio', 3, 2, 'Which checkpoint ensures every chromosome is attached to the spindle before anaphase?', ['G1 checkpoint', 'G2 checkpoint', 'M (spindle) checkpoint', 'S checkpoint'], 2, 'The M checkpoint holds anaphase until all kinetochores are attached.');
  M('ap-bio', 4, 2, 'In a cross AaBb × AaBb with independent assortment, what fraction of offspring is aabb?', ['1/4', '1/8', '1/16', '3/16'], 2, '(1/4)(1/4) = 1/16.');
  M('ap-bio', 5, 2, 'A point mutation changes the codon UAC to UAG. This is a:', ['Silent mutation', 'Missense mutation', 'Nonsense mutation', 'Frameshift mutation'], 2, 'UAG is a stop codon, so translation ends early.');
  M('ap-bio', 6, 3, 'In a population in Hardy–Weinberg equilibrium, 16% show the recessive phenotype. What fraction are heterozygous?', ['0.24', '0.36', '0.48', '0.60'], 2, 'q² = 0.16 → q = 0.4, p = 0.6, 2pq = 0.48.');
  M('ap-bio', 7, 1, 'Producers in an ecosystem fix 10,000 kcal. About how much reaches tertiary consumers?', ['1,000 kcal', '100 kcal', '10 kcal', '1 kcal'], 2, 'About 10% passes each level: 10,000 → 1,000 → 100 → 10.');
  F('ap-bio', 2, 2, 'Design an experiment to test how temperature affects the activity of the enzyme catalase. Identify the independent and dependent variables, one controlled variable, and predict the result at very high temperatures.', [[1, 'Independent variable: temperature', ['temperature']], [1, 'Dependent variable: reaction rate (e.g., O₂ produced per minute)', ['rate', 'oxygen', 'o2', 'bubbles', 'product']], [1, 'At least one controlled variable (enzyme amount, substrate concentration, pH)', ['control', 'constant', 'same', 'ph', 'concentration']], [1, 'Prediction: activity drops above the optimum because the enzyme denatures', ['denature', 'shape', 'active site']]], 'Vary temperature (10–60 °C), measure O₂ produced per minute, keep pH and enzyme/substrate amounts constant. Activity rises to an optimum, then drops sharply as catalase denatures and its active site loses shape.');

  // ---------- AP Chemistry ----------
  M('ap-chem', 0, 1, 'Which element has the highest first ionization energy?', ['Na', 'Mg', 'Cl', 'Ar'], 3, 'Ionization energy rises across a period; argon has a full valence shell.');
  M('ap-chem', 1, 2, 'What is the molecular geometry of SF₄?', ['Tetrahedral', 'Square planar', 'Seesaw', 'Trigonal pyramidal'], 2, 'Five electron domains (4 bonds + 1 lone pair) give a seesaw shape.');
  M('ap-chem', 2, 2, 'Which substance has the highest boiling point?', ['CH₄', 'H₂O', 'H₂S', 'Ne'], 1, 'Water forms strong hydrogen bonds.');
  M('ap-chem', 3, 1, 'How many moles are in 36.0 g of H₂O?', ['1.00', '2.00', '3.00', '0.50'], 1, '36.0 g ÷ 18.0 g/mol = 2.00 mol.');
  M('ap-chem', 4, 2, 'For rate = k[A]², what happens to the rate when [A] doubles?', ['Doubles', 'Triples', 'Quadruples', 'No change'], 2, '2² = 4.');
  M('ap-chem', 8, 2, 'A reaction with ΔH < 0 and ΔS > 0 is:', ['Never spontaneous', 'Spontaneous only at high T', 'Spontaneous only at low T', 'Spontaneous at all temperatures'], 3, 'ΔG = ΔH − TΔS is always negative.');
  M('ap-chem', 6, 2, 'N₂ + 3H₂ ⇌ 2NH₃ is exothermic. Raising the temperature will:', ['Shift right and increase K', 'Shift left and decrease K', 'Shift right with no change in K', 'Have no effect'], 1, 'Heat acts as a product; adding it shifts left and lowers K.');
  M('ap-chem', 7, 1, 'What is the pH of 0.010 M HCl?', ['1', '2', '12', '0.01'], 1, 'Strong acid: [H⁺] = 10⁻² M → pH 2.');
  M('ap-chem', 7, 3, 'A buffer contains equal concentrations of acetic acid (pKa 4.74) and acetate. Its pH is:', ['2.37', '4.74', '7.00', '9.26'], 1, 'Henderson–Hasselbalch: pH = pKa + log(1) = pKa.');
  M('ap-chem', 8, 2, 'In a galvanic cell, oxidation occurs at the:', ['Cathode', 'Anode', 'Salt bridge', 'Voltmeter'], 1, '"An Ox, Red Cat": oxidation at the anode.');
  F('ap-chem', 4, 2, 'A first-order reaction has a half-life of 20.0 minutes. (a) Calculate the rate constant k. (b) What fraction of the reactant remains after 60.0 minutes? Justify.', [[1, 'k = ln2 / t½ ≈ 0.0347 min⁻¹', ['0.0347', '0.035', 'ln2', '0.693']], [1, 'Fraction remaining = 1/8 (0.125)', ['1/8', '0.125', '12.5']], [1, 'Justification: 60 min = three half-lives', ['three half', '3 half']]], '(a) k = 0.693 / 20.0 min = 0.0347 min⁻¹. (b) 60 min is three half-lives, so (1/2)³ = 1/8 remains.');

  // ---------- AP Physics 1 ----------
  M('ap-phys1', 0, 1, 'A ball is dropped from rest. Ignoring air resistance (g = 10 m/s²), its speed after 2 s is:', ['5 m/s', '10 m/s', '20 m/s', '40 m/s'], 2, 'v = gt = 10 × 2.');
  M('ap-phys1', 0, 2, 'A ball rolls off a 20 m cliff horizontally at 5 m/s (g = 10 m/s²). How far from the base does it land?', ['5 m', '10 m', '20 m', '25 m'], 1, 'Fall time: 20 = ½(10)t² → t = 2 s; x = 5 × 2 = 10 m.');
  M('ap-phys1', 1, 1, 'An object moves at constant velocity. The net force on it is:', ['Zero', 'In the direction of motion', 'Opposite the motion', 'Equal to its weight'], 0, "Newton's first law: no acceleration means zero net force.");
  M('ap-phys1', 1, 2, 'A 2 kg block is pushed with 10 N against 4 N of friction. Its acceleration is:', ['2 m/s²', '3 m/s²', '5 m/s²', '7 m/s²'], 1, 'a = (10 − 4) / 2.');
  M('ap-phys1', 2, 2, 'A 1 kg mass falls from rest through 5 m (g = 10 m/s²). Its speed at the bottom is:', ['5 m/s', '10 m/s', '50 m/s', '100 m/s'], 1, 'mgh = ½mv² → v = √(2gh) = 10 m/s.');
  M('ap-phys1', 3, 2, 'A 2 kg cart at 3 m/s hits a stationary 1 kg cart and they stick. Their final speed is:', ['1 m/s', '1.5 m/s', '2 m/s', '3 m/s'], 2, 'Momentum: 6 = 3v → v = 2 m/s.');
  M('ap-phys1', 4, 1, 'A 20 N force acts perpendicular to a wrench 0.5 m from the bolt. The torque is:', ['10 N·m', '20 N·m', '40 N·m', '0.025 N·m'], 0, 'τ = rF = 0.5 × 20.');
  M('ap-phys1', 6, 2, 'The mass on a spring is quadrupled. The period of oscillation:', ['Halves', 'Stays the same', 'Doubles', 'Quadruples'], 2, 'T = 2π√(m/k) ∝ √m.');
  M('ap-phys1', 7, 2, 'The buoyant force on a submerged object equals:', ['The object\'s weight', 'The weight of fluid displaced', 'The fluid pressure at the top', 'Zero if it sinks'], 1, "Archimedes' principle.");
  F('ap-phys1', 2, 3, 'A block slides from rest down a frictionless ramp of height h, then across a rough floor with coefficient of kinetic friction μ. Derive an expression for the distance d it slides on the floor before stopping.', [[1, 'Initial energy is gravitational PE, mgh', ['mgh']], [1, 'Friction does work μmg·d (friction force μmg)', ['μmg', 'umg', 'mu', 'friction']], [1, 'Result d = h/μ', ['h/μ', 'h/u', 'h/mu']]], 'Energy at the top mgh is all removed by friction: mgh = μmg·d, so d = h/μ (independent of mass).');

  // ---------- AP Calculus AB ----------
  M('ap-calc-ab', 0, 1, 'lim (x→3) of (x² − 9)/(x − 3) is:', ['0', '3', '6', 'Does not exist'], 2, 'Factor: (x−3)(x+3)/(x−3) = x + 3 → 6.');
  M('ap-calc-ab', 1, 1, 'd/dx (x⁵) =', ['x⁴', '5x⁴', '5x⁵', 'x⁶/6'], 1, 'Power rule.');
  M('ap-calc-ab', 2, 2, 'd/dx sin(3x²) =', ['cos(3x²)', '6x cos(3x²)', '3x² cos(6x)', '−6x cos(3x²)'], 1, 'Chain rule: cos(3x²)·6x.');
  M('ap-calc-ab', 2, 2, 'For x² + y² = 25, dy/dx at (3, 4) is:', ['3/4', '−3/4', '4/3', '−4/3'], 1, '2x + 2y y\' = 0 → y\' = −x/y = −3/4.');
  M('ap-calc-ab', 3, 2, 'A circle\'s radius grows at 2 cm/s. How fast is its area growing when r = 5 cm?', ['10π cm²/s', '20π cm²/s', '25π cm²/s', '50π cm²/s'], 1, 'dA/dt = 2πr dr/dt = 2π(5)(2).');
  M('ap-calc-ab', 4, 2, 'f(x) = x³ − 3x has a local maximum at x =', ['−1', '0', '1', '3'], 0, "f'(x) = 3x² − 3 = 0 at ±1; f'' = 6x < 0 at x = −1.");
  M('ap-calc-ab', 5, 1, '∫₀² 3x² dx =', ['4', '6', '8', '12'], 2, '[x³]₀² = 8.');
  M('ap-calc-ab', 6, 2, 'The general solution of dy/dx = ky is:', ['y = kx + C', 'y = Ce^{kx}', 'y = e^{kx} + C', 'y = Ckx'], 1, 'Separate: dy/y = k dx → ln|y| = kx + C.');
  M('ap-calc-ab', 7, 3, 'The area between y = x and y = x² on [0, 1] is:', ['1/2', '1/3', '1/6', '1/12'], 2, '∫₀¹ (x − x²) dx = 1/2 − 1/3.');
  N('ap-calc-ab', 5, 2, 'Evaluate ∫₁⁴ 2x dx.', 15, '[x²]₁⁴ = 16 − 1 = 15.');
  F('ap-calc-ab', 3, 2, 'A particle moves along a line with velocity v(t) = t² − 4t + 3 for t ≥ 0. (a) At what times is the particle at rest? (b) Find its acceleration at t = 2. (c) Is the particle speeding up or slowing down at t = 0.5? Justify.', [[1, 'At rest at t = 1 and t = 3', ['t=1', 't = 1', '1 and 3', '1,3', '1, 3']], [1, 'a(2) = v\'(2) = 2(2) − 4 = 0', ['0', 'a(2)']], [1, 'Slowing down at t = 0.5 since v > 0 and a < 0 (opposite signs)', ['slowing', 'opposite']]], "(a) (t−1)(t−3) = 0 → t = 1, 3. (b) a(t) = 2t − 4, a(2) = 0. (c) v(0.5) = 1.25 > 0, a(0.5) = −3 < 0; opposite signs, so slowing down.");

  // ---------- AP Statistics ----------
  M('ap-stats', 0, 1, 'For a strongly right-skewed distribution, typically:', ['Mean < median', 'Mean = median', 'Mean > median', 'The mode is largest'], 2, 'The long right tail pulls the mean upward.');
  M('ap-stats', 1, 2, 'A correlation of r = −0.9 indicates:', ['Weak negative linear association', 'Strong negative linear association', 'No association', 'Strong negative causation'], 1, '|r| near 1 is strong; correlation never shows causation.');
  M('ap-stats', 2, 2, 'What feature of a study allows a cause-and-effect conclusion?', ['Random sampling', 'Large sample size', 'Random assignment to treatments', 'A census'], 2, 'Random assignment balances confounders between groups.');
  M('ap-stats', 3, 2, 'If A and B are independent with P(A) = 0.3 and P(B) = 0.5, P(A and B) =', ['0.15', '0.2', '0.8', '0.65'], 0, 'Multiply for independent events.');
  M('ap-stats', 3, 2, 'X is binomial with n = 10 and p = 0.2. The mean of X is:', ['0.2', '1.6', '2', '5'], 2, 'μ = np.');
  M('ap-stats', 4, 2, 'A population has σ = 12. The standard deviation of x̄ for samples of size 36 is:', ['12', '6', '2', '1/3'], 2, 'σ/√n = 12/6.');
  M('ap-stats', 5, 2, 'A test gives p = 0.03 with α = 0.05. The correct conclusion is:', ['Fail to reject H₀', 'Reject H₀; convincing evidence for Hₐ', 'Accept H₀', 'H₀ is proven false'], 1, 'p < α → reject H₀.');
  M('ap-stats', 5, 2, 'A Type I error is:', ['Failing to reject a false H₀', 'Rejecting a true H₀', 'Using the wrong test', 'Rejecting a false H₀'], 1, 'Type I = false positive.');
  F('ap-stats', 5, 2, 'A random sample of 600 voters gives a 95% confidence interval of (0.42, 0.50) for the proportion who support a measure. Interpret this interval in context.', [[1, 'States the confidence level (95% confident)', ['95%', '95 percent']], [1, 'Refers to the true/population proportion, not the sample', ['true', 'population', 'all voters']], [1, 'In context with the interval bounds', ['0.42', '0.50', 'support']]], 'We are 95% confident that the interval from 0.42 to 0.50 captures the true proportion of all voters who support the measure.');

  // ---------- APUSH ----------
  M('apush', 0, 1, 'The Columbian Exchange refers to:', ['Trade between Spain and Portugal', 'The transfer of plants, animals, and diseases between the hemispheres', 'Columbus\'s exchange of prisoners', 'A treaty dividing the Americas'], 1, 'Crops like maize and potatoes moved east; horses, wheat, and smallpox moved west.');
  M('apush', 1, 2, '"Salutary neglect" describes:', ['British lax enforcement of colonial trade laws', 'Colonial refusal to pay taxes', 'Neglect of Native treaties', 'Puritan religious tolerance'], 0, 'Loose enforcement let colonies develop self-government before 1763.');
  M('apush', 2, 1, 'A major weakness of the Articles of Confederation was that Congress could not:', ['Declare war', 'Levy taxes', 'Make treaties', 'Admit states'], 1, 'Without taxing power the government relied on state contributions.');
  M('apush', 3, 2, 'The Monroe Doctrine (1823) warned European powers against:', ['Trading with the US', 'Further colonization in the Western Hemisphere', 'Ending slavery', 'Entering the Pacific'], 1, 'It declared the Americas closed to new European colonization.');
  M('apush', 4, 2, 'Which was part of the Compromise of 1850?', ['Missouri entering as a slave state', 'A stricter Fugitive Slave Act', 'Repeal of the Missouri Compromise', 'The Wilmot Proviso'], 1, 'California entered free; a tougher Fugitive Slave Act angered Northerners.');
  M('apush', 5, 2, 'The Dawes Act (1887) aimed to:', ['Guarantee tribal sovereignty', 'Assimilate Native Americans by dividing reservations into individual allotments', 'Remove all tribes west of the Mississippi', 'Grant citizenship to all immigrants'], 1, 'Allotment broke up communal landholding and cost tribes most of their land.');
  M('apush', 6, 1, 'The Social Security Act of 1935 established:', ['A national minimum wage', 'Old-age pensions and unemployment insurance', 'The FDIC', 'Collective bargaining rights'], 1, 'A cornerstone of the Second New Deal.');
  M('apush', 7, 1, 'Brown v. Board of Education (1954):', ['Upheld separate but equal', 'Ruled segregated public schools unconstitutional', 'Ended poll taxes', 'Established Miranda rights'], 1, 'It overturned Plessy v. Ferguson for public education.');
  F('apush', 6, 2, 'Short answer: Briefly explain ONE cause of the Great Depression and ONE way the federal government responded in the 1930s.', [[1, 'Valid cause (stock market crash, overproduction, easy credit, bank failures, high tariffs)', ['crash', 'stock', 'overproduction', 'credit', 'margin', 'bank', 'tariff', 'smoot']], [1, 'Explains how the cause worsened the economy', ['because', 'led to', 'caused', 'result']], [1, 'Valid federal response (New Deal, CCC, WPA, FDIC, Social Security)', ['new deal', 'ccc', 'wpa', 'fdic', 'social security', 'tva', 'aaa']]], 'Banks lent heavily for stock speculation on margin; when the market crashed in 1929, thousands of banks failed and wiped out savings, collapsing consumer spending. FDR responded with the New Deal, e.g., the FDIC insured deposits to restore trust in banks.');

  // ---------- AP World ----------
  M('ap-world', 0, 2, 'Champa rice, imported during the Song dynasty, mainly:', ['Increased agricultural productivity and population', 'Replaced the civil service exam', 'Spread Buddhism', 'Caused the fall of the Song'], 0, 'Fast-ripening rice allowed multiple harvests per year.');
  M('ap-world', 1, 1, 'Indian Ocean trade relied on knowledge of:', ['Trade winds of the Atlantic', 'Monsoon winds', 'Steam power', 'The Silk Roads'], 1, 'Seasonal monsoons set sailing schedules.');
  M('ap-world', 2, 2, 'The Ottoman devshirme system:', ['Taxed non-Muslims', 'Recruited Christian boys to serve as Janissaries and officials', 'Granted land to nobles', 'Organized trade guilds'], 1, 'It created a loyal elite dependent on the sultan.');
  M('ap-world', 3, 2, 'The encomienda system granted Spanish colonists:', ['Religious freedom', 'Labor from Indigenous people', 'Seats in the Cortes', 'Land in Spain'], 1, 'Colonists received Indigenous labor in exchange for nominal protection and Christian instruction.');
  M('ap-world', 4, 1, 'Which revolution created the first independent state led by formerly enslaved people?', ['American', 'French', 'Haitian', 'Mexican'], 2, 'Haiti won independence in 1804.');
  M('ap-world', 5, 2, 'The Meiji Restoration is best known for:', ['Japanese isolation', 'State-sponsored rapid industrialization and modernization', 'A shogunate revival', 'Adopting communism'], 1, 'Japan modernized its industry, military, and government after 1868.');
  M('ap-world', 7, 2, 'The Non-Aligned Movement consisted of states that:', ['Joined NATO', 'Joined the Warsaw Pact', 'Avoided formal alliance with either superpower', 'Rejected decolonization'], 2, 'Leaders like Nehru and Nasser sought a third path.');
  F('ap-world', 5, 2, 'Short answer: Explain ONE way industrialization changed social structures in the 19th century.', [[1, 'Identifies a change (new middle class, industrial working class, urbanization, changed gender roles, child labor)', ['middle class', 'working class', 'urban', 'cities', 'women', 'child', 'proletariat', 'bourgeoisie']], [1, 'Explains it with specific evidence', ['factory', 'factories', 'wage', 'union', 'because', 'britain']]], 'Industrialization created a large urban working class who labored in factories for wages, often in dangerous conditions; this led to labor unions and new political movements such as socialism.');

  // ---------- AP Psychology ----------
  M('ap-psych', 0, 1, 'Which neurotransmitter is linked to reward and movement and is depleted in Parkinson\'s disease?', ['Serotonin', 'Dopamine', 'GABA', 'Acetylcholine'], 1, 'Dopamine neurons in the substantia nigra degenerate in Parkinson\'s.');
  M('ap-psych', 0, 2, 'Damage to Broca\'s area most likely causes:', ['Difficulty understanding speech', 'Difficulty producing fluent speech', 'Loss of vision', 'Memory loss'], 1, 'Broca\'s area (frontal lobe) controls speech production.');
  M('ap-psych', 1, 1, 'Seeking information that confirms one\'s existing beliefs is called:', ['Hindsight bias', 'Confirmation bias', 'Anchoring', 'Functional fixedness'], 1, 'Confirmation bias.');
  M('ap-psych', 1, 2, 'Learning a new phone number makes you forget your old one. This is:', ['Proactive interference', 'Retroactive interference', 'Encoding failure', 'Repression'], 1, 'New info disrupting old info = retroactive.');
  M('ap-psych', 2, 1, 'In Pavlov\'s experiment, after conditioning, the bell is the:', ['Unconditioned stimulus', 'Conditioned stimulus', 'Unconditioned response', 'Neutral response'], 1, 'The once-neutral bell now elicits salivation.');
  M('ap-psych', 2, 2, 'According to Piaget, object permanence develops during which stage?', ['Sensorimotor', 'Preoperational', 'Concrete operational', 'Formal operational'], 0, 'Roughly 8 months to 2 years.');
  M('ap-psych', 3, 2, 'Overestimating personality and underestimating situation when explaining others\' behavior is the:', ['Self-serving bias', 'Fundamental attribution error', 'Just-world phenomenon', 'Bystander effect'], 1, 'Fundamental attribution error.');
  M('ap-psych', 4, 2, 'SSRIs treat depression by:', ['Blocking dopamine receptors', 'Increasing serotonin available in the synapse', 'Decreasing GABA', 'Destroying serotonin'], 1, 'They block serotonin reuptake.');
  F('ap-psych', 2, 1, 'Explain how positive reinforcement could be used to increase the amount of time a student spends studying.', [[1, 'Adds a desirable consequence after the behavior', ['reward', 'add', 'give', 'desirable', 'treat']], [1, 'Makes the behavior (studying) more likely to recur', ['increase', 'more likely', 'repeat']]], 'After each hour of studying, the student gets 20 minutes of a favorite video game. Adding this desirable consequence makes studying more likely to be repeated.');

  // ---------- AP Macro ----------
  M('ap-macro', 0, 1, 'Opportunity cost is:', ['The money price of a good', 'The value of the next-best alternative given up', 'All costs of production', 'A sunk cost'], 1, 'The most valuable forgone option.');
  M('ap-macro', 1, 1, 'Which is NOT counted in current GDP?', ['A new car', 'A haircut', 'Purchase of a used car', 'Government road construction'], 2, 'Used goods were counted when first produced.');
  M('ap-macro', 1, 2, 'Unemployment caused by a recession is:', ['Frictional', 'Structural', 'Cyclical', 'Seasonal'], 2, 'Cyclical unemployment follows the business cycle.');
  M('ap-macro', 2, 2, 'If the MPC is 0.8, the spending multiplier is:', ['0.8', '1.25', '4', '5'], 3, '1/(1 − 0.8) = 5.');
  M('ap-macro', 3, 2, 'When the Fed buys government bonds:', ['The money supply falls, rates rise', 'The money supply rises, rates fall', 'Taxes rise', 'Exports fall'], 1, 'Open-market purchases add reserves to banks.');
  M('ap-macro', 4, 1, 'Which is expansionary fiscal policy?', ['Raising taxes', 'Raising the discount rate', 'Increasing government spending', 'Selling bonds'], 2, 'Fiscal policy = spending and taxes.');
  M('ap-macro', 5, 2, 'If the U.S. dollar appreciates, U.S. exports will likely:', ['Increase', 'Decrease', 'Stay the same', 'Become cheaper abroad'], 1, 'US goods become more expensive to foreign buyers.');
  F('ap-macro', 3, 2, 'An economy is in a recession. (a) Identify an open-market operation the central bank could use. (b) Explain its effect on the nominal interest rate. (c) Explain its effect on aggregate demand.', [[1, 'Buy government bonds/securities', ['buy']], [1, 'Nominal interest rate decreases', ['decrease', 'fall', 'lower']], [1, 'AD increases (shifts right) as investment and consumption rise', ['increase', 'right', 'investment']]], '(a) Buy bonds. (b) This increases the money supply, lowering the nominal interest rate. (c) Lower rates raise investment and interest-sensitive consumption, shifting AD right.');

  // ---------- AP Lang ----------
  M('ap-lang', 0, 1, 'An appeal to the audience\'s emotions is called:', ['Ethos', 'Logos', 'Pathos', 'Kairos'], 2, 'Pathos.');
  M('ap-lang', 0, 2, '"Exigence" refers to:', ['The writer\'s credibility', 'The problem or event that prompts the writing', 'The conclusion', 'The audience'], 1, 'The urgency that calls for a response.');
  M('ap-lang', 1, 2, 'The main purpose of a thesis in an argument essay is to:', ['Summarize sources', 'State a defensible claim', 'Hook the reader', 'Define terms'], 1, 'AP readers look for a defensible claim.');
  M('ap-lang', 2, 2, 'Including a concession in an argument usually serves to:', ['Weaken the writer\'s claim', 'Acknowledge a valid counterpoint and build credibility', 'Change the topic', 'Add emotional appeal'], 1, 'Conceding and then rebutting shows fairness.');
  M('ap-lang', 3, 2, '"Ask not what your country can do for you — ask what you can do for your country" uses:', ['Anaphora', 'Antimetabole (chiasmus)', 'Litotes', 'Zeugma'], 1, 'Words repeated in reverse order.');
  M('ap-lang', 3, 1, 'Repeating a word or phrase at the start of successive clauses is:', ['Anaphora', 'Epistrophe', 'Asyndeton', 'Polysyndeton'], 0, 'E.g., "We shall fight on the beaches, we shall fight…"');
  F('ap-lang', 1, 2, 'Write a defensible thesis statement (1–2 sentences) on whether high schools should adopt a four-day school week, with a line of reasoning and a nod to a counterargument.', [[1, 'Makes a clear, defensible claim', ['should', 'must', 'ought']], [1, 'Previews a line of reasoning', ['because', 'since', 'by']], [1, 'Acknowledges a counterargument', ['although', 'while', 'however', 'despite', 'though']]], 'Although a four-day week could complicate childcare, high schools should adopt it because it improves attendance, reduces burnout, and gives students a weekday to pursue jobs and internships.');

  // ---------- SAT Math ----------
  M('sat-math', 0, 1, 'If 3x + 7 = 22, what is x?', ['3', '5', '7', '15'], 1, '3x = 15.');
  M('sat-math', 0, 1, 'If x + y = 10 and x − y = 4, what is x?', ['3', '6', '7', '14'], 2, 'Add: 2x = 14.');
  M('sat-math', 0, 2, 'What is the slope of the line through (1, 2) and (3, 8)?', ['2', '3', '4', '6'], 1, '(8 − 2)/(3 − 1).');
  M('sat-math', 1, 2, 'What are the zeros of f(x) = x² − 6x + 8?', ['−2 and −4', '2 and 4', '1 and 8', '−1 and 8'], 1, '(x − 2)(x − 4).');
  M('sat-math', 1, 3, 'A population of 500 doubles every 3 years. What is it after 9 years?', ['1,500', '2,000', '4,000', '4,500'], 2, '500 · 2³.');
  M('sat-math', 2, 1, 'What is 30% of 80?', ['16', '24', '30', '32'], 1, '0.3 × 80.');
  M('sat-math', 3, 1, 'A right triangle has legs 6 and 8. Its hypotenuse is:', ['10', '12', '14', '48'], 0, '√(36 + 64).');
  M('sat-math', 3, 2, 'If sin(a°) = 0.6, what is cos((90 − a)°)?', ['0.4', '0.6', '0.8', '1.6'], 1, 'Cofunction identity.');
  M('sat-math', 3, 3, 'What is the radius of the circle x² + y² − 6x + 4y = 12?', ['3', '4', '5', '12'], 2, 'Complete the square: (x−3)² + (y+2)² = 25.');
  N('sat-math', 0, 1, 'Student-produced response: If 2x − 5 = 11, what is x?', 8, '2x = 16.');
  N('sat-math', 3, 2, 'Student-produced response: A circle has radius 3. Its area is kπ. What is k?', 9, 'A = πr² = 9π.');

  // ---------- SAT R&W ----------
  M('sat-rw', 0, 2, 'The team\'s findings were ______: labs on three continents reproduced the results with ease. Which choice completes the text most logically?', ['fragile', 'robust', 'dubious', 'obscure'], 1, 'Easy reproduction signals robust results.');
  M('sat-rw', 1, 3, 'A researcher claims bumblebees rely more on flower color than on scent when foraging. Which finding would most directly support the claim?', ['Bees visited scented flowers more at night', 'Bees chose unscented colored flowers over scented colorless ones', 'Bees avoided all artificial flowers', 'Bees visited flowers of every color equally'], 1, 'It isolates color vs. scent and shows color winning.');
  M('sat-rw', 2, 2, 'The museum opened in 1998______ its collection has since tripled. Which choice conforms to Standard English?', ['1998, its', '1998; its', '1998 its', '1998, and, its'], 1, 'Two independent clauses: use a semicolon.');
  M('sat-rw', 2, 2, 'The collection of rare manuscripts ______ housed in a climate-controlled vault.', ['are', 'is', 'were', 'have been'], 1, 'The subject is "collection" (singular).');
  M('sat-rw', 2, 2, 'Several ______ nests were found in the old barn.', ['bird\'s', 'birds', 'birds\'', 'birds\'s'], 2, 'Plural possessive.');
  M('sat-rw', 3, 1, 'The new drug reduced symptoms in most patients. ______, it produced severe side effects in some. Which transition is most logical?', ['Similarly', 'However', 'Therefore', 'For example'], 1, 'Contrast between benefit and drawback.');

  Q.forEach((q, i) => (q.id = q.c + '-' + i));
  window.QUESTIONS = Q;
})();
