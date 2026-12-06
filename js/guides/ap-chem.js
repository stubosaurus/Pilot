GUIDES['ap-chem'] = String.raw`
AP Chemistry rewards **particle-level explanation**. Almost every free-response point asks you to connect something you can measure (a boiling point, a rate, a pH, a voltage) to what atoms and molecules are doing (Coulombic attraction, collisions, proton transfer, electron transfer). This guide follows the nine units of the Course and Exam Description (CED). Each unit has the facts and equations you need, worked examples, common traps, and self-test questions.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 60 | 90 min | 50% |
| II: Free response | 7: 3 long (10 pts each) + 4 short (4 pts each) | 105 min | 50% |

You get a calculator (scientific or graphing) on **both** sections, a periodic table, and an equations-and-constants sheet. Know what is on the sheet so you don't waste memory on it. Know what is *not* on it so you memorize those: solubility rules for common ions, strong acids and bases, and VSEPR shapes.

| Unit | Exam weight |
|---|---|
| 1 Atomic Structure and Properties | 7–9% |
| 2 Compound Structure and Properties | 7–9% |
| 3 Properties of Substances and Mixtures | 18–22% |
| 4 Chemical Reactions | 7–9% |
| 5 Kinetics | 7–9% |
| 6 Thermochemistry | 7–9% |
| 7 Equilibrium | 7–9% |
| 8 Acids and Bases | 11–15% |
| 9 Thermodynamics and Electrochemistry | 7–9% |

> [!tip] The phrase that earns explanation points
> When you explain a trend, name the **interaction** and the **variable that changes**. For example: "Cl has more protons than Na in the same shell, so its valence electrons feel a greater effective nuclear charge and a stronger **Coulombic attraction**, so its ionization energy is higher." Do not write "Cl wants to gain electrons." Graders do not accept atoms "wanting" things.

# Unit 1 — Atomic Structure and Properties

## Moles and molar mass
- 1 mol = **6.022 × 10²³** particles (Avogadro's number, Nₐ).
- Molar mass (g/mol) is the average atomic mass from the periodic table.
- n = m / M; particles = n × Nₐ.

> [!example] Counting atoms in a sample
> How many oxygen atoms are in 11.0 g of CO₂ (M = 44.0 g/mol)?
>
> 11.0/44.0 = 0.250 mol CO₂ → 0.500 mol O → 0.500 × 6.022 × 10²³ = **3.01 × 10²³ O atoms**.

## Mass spectrometry and isotopes
A mass spectrum plots relative abundance against mass/charge. Each peak is an **isotope** (same number of protons, different number of neutrons).

Average atomic mass = Σ(isotope mass × fractional abundance).

> [!example] Average atomic mass of chlorine
> Chlorine is 75.8% ³⁵Cl and 24.2% ³⁷Cl.
>
> Average mass = 0.758(35) + 0.242(37) = **35.5 amu**.

## Elemental composition
- **Empirical formula**: the simplest whole-number ratio. Convert mass percent → grams (assume a 100 g sample) → moles → divide by the smallest number of moles.
- **Molecular formula**: (molar mass ÷ empirical formula mass) × empirical formula.
- **Pure substances** have a fixed composition (the law of definite proportions). **Mixtures** vary in composition.

> [!example] Empirical and molecular formula
> A compound is 40.0% C, 6.7% H, and 53.3% O, and its molar mass is 180 g/mol.
>
> 1. Moles in 100 g: C 3.33, H 6.7, O 3.33.
> 2. Divide by 3.33: ratio 1 : 2 : 1, so the empirical formula is CH₂O (30 g/mol).
> 3. 180 ÷ 30 = 6, so the molecular formula is **C₆H₁₂O₆**.

## Electron configuration
- **Aufbau order**: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p …
- **Hund's rule**: orbitals of equal energy fill singly before any pairs up. **Pauli exclusion**: at most two electrons per orbital, with opposite spins.
- **Cations of transition metals lose their 4s electrons first**. Fe is [Ar]4s²3d⁶; Fe³⁺ is [Ar]3d⁵.
- **Core electrons shield** valence electrons from the nucleus. Electrons in the same shell shield each other poorly.

## Photoelectron spectroscopy (PES)
- Each peak is one **subshell**. The x-axis is **binding energy**; the peak *closest to the nucleus*, 1s, has the **highest** binding energy. The **height** of a peak is proportional to the **number of electrons** in that subshell.
- Comparing two elements: the one with more protons has every peak shifted to **higher binding energy**, because of greater nuclear charge.

> [!example] Identifying an element from PES
> A spectrum has peaks with relative heights 2 : 2 : 6 : 1, from highest to lowest binding energy.
>
> That is 1s² 2s² 2p⁶ 3s¹: **sodium**. The 3s peak is small and has a very low binding energy, which explains Na's low first ionization energy.

## Periodic trends and why they happen
**Coulomb's law**: F ∝ q₁q₂ / r². Attraction grows with charge and falls with distance.

| Trend | Across a period (→) | Down a group (↓) | Reason |
|---|---|---|---|
| Atomic radius | Decreases | Increases | Across: more protons in the same shell give greater effective nuclear charge. Down: more shells mean greater distance and more shielding |
| Ionization energy | Increases | Decreases | Stronger attraction for valence electrons |
| Electronegativity | Increases (F is the highest) | Decreases | Same as above |
| Electron affinity | Generally more exothermic | Less exothermic | Same as above |

- **Ionic radius**: cations are *smaller* than their atoms (they lose a shell or electron repulsion). Anions are *larger* (extra electron–electron repulsion).
- **Isoelectronic species** have the same number of electrons, so the one with more protons is smaller: O²⁻ > F⁻ > Na⁺ > Mg²⁺.
- **Successive ionization energies** jump hugely when an electron is removed from a **core** shell. Mg: IE₁ 738, IE₂ 1451, IE₃ 7733 kJ/mol. The jump after the second electron shows Mg has 2 valence electrons.
- **Exceptions**: IE(O) < IE(N), because oxygen's paired 2p electron feels extra repulsion. IE(B) < IE(Be), because the 2p electron is higher in energy and shielded by the 2s.

> [!warn] Pitfall: name the cause
> "Shielding increases across a period" is **wrong**. Across a period, the electrons are added to the same shell, so shielding is roughly constant. Effective nuclear charge rises because the *number of protons* rises.

## Valence electrons and ions
Main-group elements form ions to reach a noble-gas configuration: group 1 → +1, group 2 → +2, group 16 → −2, group 17 → −1. Valence electrons determine reactivity and bonding.

??? Why is the second ionization energy of Na much greater than its first?
: The second electron must come from the 2p subshell, a core shell much closer to the nucleus and far less shielded. It feels a much stronger Coulombic attraction.

??? Order by radius: S²⁻, Cl⁻, K⁺, Ca²⁺.
: S²⁻ > Cl⁻ > K⁺ > Ca²⁺. All four have 18 electrons; more protons pull the same electron cloud in tighter.

??? A PES peak for 1s appears at a higher binding energy for element X than for element Y. Which has more protons?
: X. A larger nuclear charge holds the 1s electrons more tightly.

# Unit 2 — Compound Structure and Properties

## Types of chemical bonds
- **Ionic**: a metal plus a nonmetal; electrons are transferred. The ions form a **lattice**. The **lattice energy** (strength of the lattice) increases with **greater ion charge** and **smaller ion size** (Coulomb's law). Example: MgO has a much higher lattice energy than NaCl (charges 2+ and 2− versus 1+ and 1−).
- **Covalent**: nonmetals share electrons.
  - **Nonpolar**: little or no electronegativity difference.
  - **Polar**: an electronegativity difference gives partial charges (δ+ and δ−).
- **Metallic**: a lattice of cations in a "sea" of delocalized electrons. This explains conductivity, malleability, and luster.
  - **Interstitial alloys**: small atoms fill the holes between larger ones (carbon in steel); harder and less malleable.
  - **Substitutional alloys**: atoms of similar size replace each other (brass, Cu/Zn).

## Potential energy and bond length
On a graph of potential energy against internuclear distance:
- The **minimum** of the curve is at the **bond length**.
- The **depth** of the well is the **bond energy**.
- Bonds of **higher order** are shorter and stronger: triple < double < single in length.
- Bonds between **smaller atoms** are shorter.

## Lewis structures and formal charge
1. Count the total valence electrons. Adjust for charge: add electrons for anions, subtract for cations.
2. Put the least electronegative atom in the center (H is never central).
3. Complete the octets of the outer atoms, then the central atom; form multiple bonds if needed.
4. **Formal charge** = valence electrons − nonbonding electrons − ½(bonding electrons). The best structure has formal charges closest to zero, with any negative formal charge on the more electronegative atom.

**Exceptions to the octet rule**:
- An **incomplete octet**: B and Be (BF₃ has 6 electrons around B).
- An **expanded octet**: elements in period 3 and below (PCl₅, SF₆, XeF₄).
- **Odd-electron species**: NO.

**Resonance**: the true structure is an *average* of the resonance forms. In O₃ and NO₃⁻ all bonds are **equal**, with fractional bond order. NO₃⁻ has bond order 4/3.

## VSEPR shapes
| Electron domains | Bonding / lone pairs | Molecular shape | Angle | Hybridization | Example |
|---|---|---|---|---|---|
| 2 | 2/0 | Linear | 180° | sp | CO₂ |
| 3 | 3/0 | Trigonal planar | 120° | sp² | BF₃ |
| 3 | 2/1 | Bent | <120° | sp² | SO₂ |
| 4 | 4/0 | Tetrahedral | 109.5° | sp³ | CH₄ |
| 4 | 3/1 | Trigonal pyramidal | ~107° | sp³ | NH₃ |
| 4 | 2/2 | Bent | ~104.5° | sp³ | H₂O |
| 5 | 5/0 | Trigonal bipyramidal | 90°, 120° | sp³d | PCl₅ |
| 5 | 4/1 | Seesaw | | | SF₄ |
| 5 | 3/2 | T-shaped | | | ClF₃ |
| 5 | 2/3 | Linear | | | XeF₂ |
| 6 | 6/0 | Octahedral | 90° | sp³d² | SF₆ |
| 6 | 5/1 | Square pyramidal | | | BrF₅ |
| 6 | 4/2 | Square planar | | | XeF₄ |

- **Lone pairs repel more strongly** than bonding pairs, so they compress bond angles.
- A **double bond = 1 σ + 1 π**; a **triple bond = 1 σ + 2 π**.
- **Molecular polarity**: a molecule is polar if its bond dipoles do not cancel. Asymmetric shapes (bent, trigonal pyramidal, seesaw) with polar bonds are polar. CO₂, BF₃, CCl₄, and SF₆ are nonpolar because their shapes are symmetric.

> [!example] Shape of ClF₃
> Cl has 7 valence electrons and each F has 7, for 28 total. Three Cl–F bonds use 6 electrons and the F atoms' lone pairs use 18, leaving 4 electrons (2 lone pairs) on Cl.
>
> That gives 5 electron domains (trigonal bipyramidal electron geometry). The lone pairs go to equatorial positions, so the molecular shape is **T-shaped** and the molecule is **polar**.

## Structure of solids
| Solid | Particles | Forces | Properties | Example |
|---|---|---|---|---|
| Ionic | Ions | Ionic bonds | High melting point, brittle; conducts when molten or dissolved | NaCl |
| Covalent network | Atoms | Covalent bonds throughout | Very high melting point, hard; nonconducting (except graphite) | Diamond, SiO₂ |
| Molecular | Molecules | IMFs | Low melting point, soft; nonconducting | Ice, I₂ |
| Metallic | Cations + delocalized e⁻ | Metallic bonds | Conducts as a solid, malleable | Cu |

??? Why does MgO have a much higher melting point than NaF, even though the ions are similar in size?
: Mg²⁺ and O²⁻ carry twice the charges of Na⁺ and F⁻. Coulombic attraction (∝ q₁q₂) is about four times stronger, so the lattice energy is far greater.

??? Is SF₄ polar? Explain.
: Yes. Its seesaw shape (5 domains, 1 lone pair) is asymmetric, so the S–F bond dipoles do not cancel.

??? Which has the shortest carbon–oxygen bond: CO, CO₂, or CO₃²⁻?
: CO, with a triple bond (bond order 3). CO₂ has bond order 2; CO₃²⁻ has resonance with bond order 4/3.

# Unit 3 — Properties of Substances and Mixtures

This is the most heavily weighted unit. Master intermolecular forces first; everything else depends on them.

## Intermolecular forces (IMFs)
IMFs are attractions **between** molecules. They are much weaker than covalent bonds.
- **London dispersion forces (LDF)**:
  - Present in **all** molecules.
  - Caused by temporary dipoles. They are stronger in molecules with **more electrons** (larger, more **polarizable** electron clouds) and with greater **surface contact** (long chains rather than branched ones).
- **Dipole–dipole forces**: between polar molecules.
- **Hydrogen bonding**: H bonded to **N, O, or F** is attracted to a lone pair on N, O, or F of another molecule. It is the strongest IMF for small molecules.
- **Ion–dipole forces**: ions with polar molecules (salts dissolving in water).

> [!warn] Pitfall: LDF can outweigh dipoles
> Large nonpolar molecules can have **stronger** total IMFs than small polar ones. I₂ is a solid at room temperature; HCl is a gas. Always compare the *size* (number of electrons) as well as the polarity.

| Property | Stronger IMFs → |
|---|---|
| Boiling and melting point | Higher |
| Vapor pressure | Lower |
| Viscosity, surface tension | Higher |
| Heat of vaporization | Higher |

> [!example] Ranking boiling points
> Rank CH₄, CH₃OH, CH₃CH₂CH₂CH₃ (butane), and NaCl by boiling point.
>
> CH₄ (LDF only, few electrons) < butane (LDF only, more electrons) < CH₃OH (hydrogen bonding) < NaCl (ionic lattice).

## Properties of the states of matter
- In **solids**, particles have fixed positions; crystalline solids are ordered and amorphous solids are disordered.
- In **liquids**, particles are close together but move past one another.
- In **gases**, particles are far apart and move randomly.
- Phase changes absorb or release energy as IMFs are overcome or formed. Temperature stays constant during a phase change.

## Ideal gases
- **Ideal gas law**: PV = nRT, with R = 0.08206 L·atm/mol·K or 8.314 J/mol·K. **Temperature must be in kelvin.**
- Combined gas law: P₁V₁/T₁ = P₂V₂/T₂.
- **Dalton's law**: P_total = ΣPᵢ; Pᵢ = Xᵢ·P_total, where X is the mole fraction.
- **Density and molar mass**: M = dRT/P.
- **Kinetic molecular theory (KMT)** assumes:
  - Particles have negligible volume.
  - There are no attractions between particles.
  - Collisions are elastic.
  - Average kinetic energy ∝ T (in kelvin).
- At the same temperature, all gases have the same **average KE**. Lighter gases move **faster**: speed ∝ 1/√M. This is the basis of effusion (Graham's law).
- The **Maxwell–Boltzmann distribution** broadens and shifts right at higher T; lighter gases have broader distributions.

**Real gases deviate** from ideal behavior at **high pressure** (particle volume matters) and **low temperature** (attractions matter). Polar molecules and gases with strong IMFs deviate most. At high P and low T, attractions make the real pressure lower than the ideal value.

> [!example] Molar mass of an unknown gas
> 0.500 g of a gas occupies 0.250 L at 300 K and 1.00 atm. Find its molar mass.
>
> n = PV/RT = (1.00)(0.250)/(0.08206 × 300) = 0.01016 mol, so M = 0.500/0.01016 = **49.2 g/mol**.

## Solutions and mixtures
- **Molarity**: M = mol solute / L solution. **Dilution**: M₁V₁ = M₂V₂.
- **"Like dissolves like"**: a solute dissolves when the solute–solvent interactions are comparable to the solute–solute and solvent–solvent interactions being disrupted.
- **Separation techniques**:
  - **Paper and column chromatography**: components travel different distances depending on their attraction to the stationary versus the mobile phase. A more polar compound in a polar stationary phase travels a smaller distance (lower Rf).
  - **Distillation**: separates by boiling point; the component with weaker IMFs boils off first.

## Spectroscopy and light
- c = λν and E = hν (h = 6.626 × 10⁻³⁴ J·s).
- Microwaves → **molecular rotation**; infrared → **bond vibrations**; UV/visible → **electronic transitions**.
- **Beer–Lambert law**: A = εbc. Absorbance is **directly proportional to concentration**, which gives a calibration curve. Measure at the wavelength of **maximum absorbance**.

> [!example] Using a calibration curve
> A calibration line gives A = 0.40 for a 0.10 M standard. An unknown has A = 0.30. Find its concentration.
>
> A ∝ c, so c = 0.10 × (0.30/0.40) = **0.075 M**.

> [!warn] Pitfall: Beer's law lab errors
> - Fingerprints or a dirty cuvette raise A, so the calculated concentration is **too high**.
> - Diluting the sample by accident lowers A, so the calculated concentration is **too low**.
> Be ready to state the *direction* of each error.

??? Why does n-pentane boil higher than neopentane, even though both are C₅H₁₂?
: The straight chain of n-pentane has more surface contact between molecules, so its London dispersion forces are stronger. Compact neopentane has less contact.

??? Under what conditions do gases behave least ideally, and why?
: At high pressure, the particles' own volume becomes significant. At low temperature, intermolecular attractions reduce the force of collisions with the walls.

??? Why is HF's boiling point (20 °C) much higher than HCl's (−85 °C), even though HCl has more electrons?
: HF forms strong hydrogen bonds (H bonded to F). HCl has only dipole–dipole forces and LDF.

# Unit 4 — Chemical Reactions

## Physical versus chemical changes
- **Physical changes** alter IMFs only: phase changes, dissolving.
- **Chemical changes** break and form chemical bonds.
- Dissolving an ionic salt is a gray area: ionic bonds break, but no new substance forms. The CED treats it as having both physical and chemical aspects.

## Net ionic equations
1. Write the balanced molecular equation.
2. Split **strong electrolytes** (soluble salts, strong acids, strong bases) into ions.
3. Cancel the **spectator ions**.

Must-know solubility rules:
- **All Na⁺, K⁺, NH₄⁺, and NO₃⁻ salts are soluble.** That is all the AP exam requires; other solubility information will be given to you.
- Strong acids: **HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄**.
- Strong bases: **group 1 hydroxides**, plus Ca(OH)₂, Sr(OH)₂, and Ba(OH)₂.

> [!example] Net ionic equation for a precipitation
> AgNO₃(aq) is mixed with NaCl(aq).
>
> Net ionic equation: **Ag⁺(aq) + Cl⁻(aq) → AgCl(s)**. Na⁺ and NO₃⁻ are spectators.

> [!example] Net ionic equation with a weak acid
> Acetic acid reacts with NaOH. Acetic acid is weak, so it stays **molecular**:
>
> **CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l)**

## Stoichiometry
Every stoichiometry problem follows the same path:
1. Convert grams to moles.
2. Use the mole ratio from the balanced equation.
3. Convert to the units asked for.

- **Limiting reactant**: compute how much product each reactant could make; the smaller amount wins.
- **Percent yield** = actual / theoretical × 100.

> [!example] Limiting reactant
> 4.0 g of H₂ reacts with 16.0 g of O₂ (2H₂ + O₂ → 2H₂O).
>
> 1. H₂: 2.0 mol → could make 2.0 mol H₂O.
> 2. O₂: 0.50 mol → could make 1.0 mol H₂O.
> 3. **O₂ is limiting**, giving 1.0 mol H₂O = **18.0 g**.

## Titration
At the **equivalence point**, the moles of titrant equal the stoichiometric moles of analyte. For a 1:1 acid–base reaction, M_aV_a = M_bV_b. An indicator signals the **endpoint**, which should be close to the equivalence point.

## Types of reactions
- **Acid–base (Brønsted–Lowry)**: proton (H⁺) transfer. The **conjugate acid–base pair** differs by one H⁺.
- **Redox**: electron transfer. Assign **oxidation numbers**:
  - Elements are 0; O is usually −2; H is +1 with nonmetals; F is always −1.
  - The sum equals the overall charge.
  - **Oxidation is loss of electrons** (the oxidation number goes up). **Reduction is gain** (it goes down). Remember **OIL RIG**.
  - The **oxidizing agent** is itself reduced.
- **Precipitation**: two soluble salts combine to form an insoluble product.
- **Combustion**: a hydrocarbon + O₂ → CO₂ + H₂O.

### Balancing redox reactions in acid
1. Split the reaction into half-reactions.
2. Balance atoms other than O and H.
3. Balance O with H₂O.
4. Balance H with H⁺.
5. Balance charge with electrons.
6. Multiply the half-reactions so the electrons cancel, then add them.
(In base, finish by adding OH⁻ to both sides to neutralize the H⁺.)

> [!example] Balancing a redox titration
> MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ (acidic solution).
>
> 1. Reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.
> 2. Oxidation: Fe²⁺ → Fe³⁺ + e⁻ (×5).
> 3. Overall: **MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O**.

??? In 2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu, identify the oxidizing agent.
: Cu²⁺. It gains electrons (it is reduced), so it oxidizes Al.

??? Why is HF written as a molecule in a net ionic equation?
: HF is a weak acid that ionizes only slightly, so most of it exists as intact HF molecules in solution.

??? 25.0 mL of HCl is titrated to equivalence with 20.0 mL of 0.100 M NaOH. Find [HCl].
: Moles of OH⁻ = 0.00200 mol = moles of HCl. [HCl] = 0.00200/0.0250 L = **0.0800 M**.

# Unit 5 — Kinetics

## Reaction rates
Rate = −(1/a)Δ[A]/Δt, where a is the coefficient of A, so the rate is the same whichever species you measure. Reactants are consumed at rates in proportion to their coefficients. In 2NO + O₂ → 2NO₂, NO is consumed **twice** as fast as O₂.

## Rate laws
Rate = k[A]ᵐ[B]ⁿ. The orders m and n come from **experiment**, not from the coefficients, unless the reaction is an **elementary step**.

To find an order from initial-rate data: find two trials where only one concentration changes, then compare rates.
- Concentration doubles, rate stays the same → order **0**.
- Concentration doubles, rate doubles → order **1**.
- Concentration doubles, rate quadruples → order **2**.

> [!example] Finding orders from initial-rate data
> | Trial | [A] | [B] | Rate (M/s) |
> |---|---|---|---|
> | 1 | 0.10 | 0.10 | 2.0 × 10⁻³ |
> | 2 | 0.20 | 0.10 | 8.0 × 10⁻³ |
> | 3 | 0.10 | 0.20 | 4.0 × 10⁻³ |
>
> 1. Trials 1 → 2: [A] doubles and the rate quadruples, so the reaction is **second order in A**.
> 2. Trials 1 → 3: [B] doubles and the rate doubles, so it is **first order in B**.
> 3. Rate = k[A]²[B]. From trial 1: k = 2.0 × 10⁻³ / (0.10² × 0.10) = **2.0 M⁻²s⁻¹**.

**Units of k**: zero order M/s; first order s⁻¹; second order M⁻¹s⁻¹. In general, M^(1 − overall order)·s⁻¹.

## Integrated rate laws
| Order | Linear plot | Slope | Half-life |
|---|---|---|---|
| 0 | [A] vs t | −k | [A]₀/2k (depends on concentration) |
| 1 | **ln[A] vs t** | −k | **t½ = 0.693/k (constant)** |
| 2 | 1/[A] vs t | +k | 1/(k[A]₀) |

**Radioactive decay is first order.** A constant half-life is the signature of a first-order process.

> [!example] First-order half-life
> A first-order reaction has k = 0.0231 min⁻¹. How long until 25% of the reactant remains?
>
> t½ = 0.693/0.0231 = 30 min. 25% remaining = two half-lives = **60 min**.

## Collision model and activation energy
For a reaction, particles must collide with **enough energy** (at least Eₐ) **and** with the **correct orientation**.
- **Raising the temperature** increases the *fraction of collisions with E ≥ Eₐ*. That is the main effect; the increase in collision frequency is secondary. The Maxwell–Boltzmann curve shifts right, so more area lies beyond Eₐ.
- **Raising concentration or surface area** gives more collisions per unit time.
- **Catalysts** provide an **alternative pathway** with lower Eₐ. They are not consumed. They do **not** change ΔH or the equilibrium constant K.
- On a reaction energy profile:
  - **Peaks** are transition states (activated complexes).
  - **Valleys** between peaks are **intermediates**.
  - ΔH = energy of products − energy of reactants.

## Reaction mechanisms
- Each **elementary step**'s rate law comes directly from its molecularity (A + B → … has rate = k[A][B]).
- The **rate-determining step** is the slowest step, and it sets the overall rate law.
- An **intermediate** is produced in one step and consumed in a later step. A **catalyst** is consumed in an early step and regenerated later.
- If the slow step involves an intermediate, substitute for it using the **fast equilibrium** of an earlier step.
- A mechanism is **plausible** if:
  1. its elementary steps add up to the overall equation, **and**
  2. its predicted rate law matches the experimental rate law.

> [!example] Testing a mechanism
> Experimental rate law: rate = k[NO₂]². Proposed mechanism:
> - Step 1 (slow): NO₂ + NO₂ → NO₃ + NO.
> - Step 2 (fast): NO₃ + CO → NO₂ + CO₂.
>
> The steps add to NO₂ + CO → NO + CO₂. The slow step predicts rate = k[NO₂]², which matches. The mechanism is **consistent**. NO₃ is an intermediate.

??? Why does a catalyst not change the value of K?
: It lowers Eₐ for **both** the forward and reverse reactions by the same amount. Both rates speed up equally, so the equilibrium position is unchanged.

??? A plot of ln[A] versus time is linear. What is the order, and how do you find k?
: First order. k = −(slope).

??? Why does a 10 °C increase often roughly double a reaction rate?
: The fraction of molecules with energy ≥ Eₐ grows significantly, because it depends exponentially on temperature.

# Unit 6 — Thermochemistry

## Energy and heat
- **Endothermic** processes absorb heat (ΔH > 0); the surroundings cool. **Exothermic** processes release heat (ΔH < 0); the surroundings warm.
- **Temperature** measures the average KE of the particles. **Heat** is energy transferred because of a temperature difference. Heat flows from hot to cold until **thermal equilibrium**.
- **Calorimetry**:
  - q = mcΔT. For water, c = 4.18 J/g·°C.
  - In a coffee-cup calorimeter, **q_reaction = −q_solution**.
  - ΔH_rxn = q_rxn / mol of the limiting reactant.

> [!example] Calorimetry
> 50.0 mL of 1.0 M HCl and 50.0 mL of 1.0 M NaOH are mixed. The temperature rises 6.8 °C. Assume 100.0 g of solution with c = 4.18 J/g·°C.
>
> 1. q_solution = 100.0 × 4.18 × 6.8 = 2,842 J.
> 2. q_rxn = −2,842 J, from 0.050 mol of reaction.
> 3. ΔH = −2.842 kJ / 0.050 mol = **−57 kJ/mol**.

## Phase changes
Heating curves have **flat plateaus** at phase changes: the added energy goes into overcoming IMFs, not into kinetic energy.
- q = n·ΔH_fus at melting; q = n·ΔH_vap at boiling.
- ΔH_vap > ΔH_fus, because vaporizing must separate the particles completely.

## Bond enthalpies
**ΔH = Σ(bonds broken) − Σ(bonds formed)**. Breaking bonds **requires** energy; forming bonds **releases** it.

> [!example] Bond enthalpy calculation
> H₂ + Cl₂ → 2HCl. Bond enthalpies: H–H 436, Cl–Cl 242, H–Cl 431 kJ/mol.
>
> ΔH = (436 + 242) − 2(431) = **−184 kJ**. The reaction is exothermic because the bonds formed are stronger than the bonds broken.

## Enthalpies of formation and Hess's law
- ΔH°_rxn = ΣnΔH°f(products) − ΣnΔH°f(reactants). ΔH°f of an element in its standard state is **0** (O₂(g), C(graphite), and so on).
- **Hess's law**: ΔH is a state function, so it can be found by adding steps.
  - If you **reverse** a reaction, change the sign of ΔH.
  - If you **multiply** a reaction by n, multiply ΔH by n.

> [!warn] Pitfall: bond enthalpies are "reactants minus products"
> The bond-enthalpy formula is **reactants − products** (bonds broken − bonds formed). The formation-enthalpy formula is **products − reactants**. Mixing them up flips the sign.

## Energy of dissolution
Dissolving is the sum of three steps: separating the solute particles (endothermic), separating the solvent particles (endothermic), and forming solute–solvent interactions (exothermic). The net ΔH_soln can have either sign. Cold packs (NH₄NO₃) are endothermic; hot packs (CaCl₂) are exothermic.

??? A thermometer in a reaction mixture shows a temperature drop. What is the sign of ΔH for the reaction?
: Positive (endothermic). The reaction absorbed heat from the solution, which is the surroundings.

??? Why is the melting plateau shorter than the boiling plateau on water's heating curve?
: ΔH_fus is much smaller than ΔH_vap. Melting only loosens the hydrogen bonds; boiling must break them completely to separate the molecules.

# Unit 7 — Equilibrium

## Dynamic equilibrium
At equilibrium, the **forward rate equals the reverse rate**. Concentrations are **constant** but not necessarily equal. Equilibrium can be approached from either direction.

## The equilibrium constant
For aA + bB ⇌ cC + dD: **K = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ**.
- **Omit pure solids and liquids.**
- Kp uses partial pressures; Kc uses molarity.
- K ≫ 1: products are favored. K ≪ 1: reactants are favored.

Manipulating K:
- Reverse the reaction → 1/K.
- Multiply the coefficients by n → Kⁿ.
- Add reactions → multiply their K values.

## The reaction quotient Q
Q has the same form as K but uses the *current* concentrations.
- **Q < K**: the reaction proceeds forward (→).
- **Q > K**: it proceeds in reverse (←).
- **Q = K**: it is at equilibrium.

## ICE tables
Organize every equilibrium calculation in three rows: **I**nitial, **C**hange, **E**quilibrium. If K is very small, you can often assume x is negligible compared with the initial concentration. Check that x is less than 5% of it.

> [!example] ICE table
> 1.00 mol of H₂ and 1.00 mol of I₂ are placed in a 1.00 L flask: H₂ + I₂ ⇌ 2HI, K = 49.
>
> 1. Equilibrium concentrations: [H₂] = [I₂] = 1 − x, [HI] = 2x.
> 2. (2x)²/(1 − x)² = 49, so 2x/(1 − x) = 7 and x = 0.778.
> 3. **[HI] = 1.56 M; [H₂] = [I₂] = 0.22 M.**

## Le Chatelier's principle
A system at equilibrium shifts to **partially offset** a disturbance.

| Change | Shift | Does K change? |
|---|---|---|
| Add a reactant / remove a product | → | No |
| Add a product / remove a reactant | ← | No |
| Decrease volume (increase pressure) | Toward **fewer moles of gas** | No |
| Add an inert gas at constant volume | None (partial pressures unchanged) | No |
| Raise temperature, endothermic reaction | → | **K increases** |
| Raise temperature, exothermic reaction | ← | **K decreases** |
| Add a catalyst | None (equilibrium is reached faster) | No |

> [!tip] Explain shifts with Q versus K
> The AP exam increasingly wants Le Chatelier explained as **Q compared with K**. For example: adding reactant decreases Q, so Q < K, so the net forward reaction speeds up until Q = K again.

## Solubility equilibria
- For AₓBᵧ(s) ⇌ xA + yB: **Ksp = [A]ˣ[B]ʸ**.
  - For a 1:1 salt (AgCl), Ksp = s².
  - For a 1:2 salt (PbI₂), Ksp = (s)(2s)² = 4s³.
- **Common-ion effect**: adding an ion that is already in the equilibrium **decreases** solubility.
- **pH and solubility**: salts with **basic anions** (OH⁻, F⁻, CO₃²⁻, PO₄³⁻) become **more soluble in acid**, because H⁺ removes the anion.
- **Precipitation** occurs when **Q > Ksp**.
- **ΔG° of dissolution**: a small Ksp means ΔG° > 0 for dissolving.

> [!example] Molar solubility from Ksp
> Ksp of CaF₂ is 3.9 × 10⁻¹¹. Find its molar solubility.
>
> Ksp = s(2s)² = 4s³, so s = (3.9 × 10⁻¹¹ / 4)^(1/3) = **2.1 × 10⁻⁴ M**.

??? For N₂O₄(g) ⇌ 2NO₂(g), ΔH > 0, how does compressing the container affect the equilibrium?
: It shifts left, toward fewer moles of gas. Compression raises every pressure, but Q rises (the squared term grows more), so Q > K and the reaction goes in reverse. K is unchanged.

??? Why is AgCl less soluble in 0.1 M NaCl than in pure water?
: The common ion Cl⁻ raises Q above Ksp, so the equilibrium shifts toward solid AgCl. Less AgCl can dissolve.

??? What happens to K for an exothermic reaction when temperature decreases?
: K increases. Heat acts like a product, so removing heat favors the products.

# Unit 8 — Acids and Bases

## Definitions and pH
- A **Brønsted–Lowry acid** is an H⁺ donor; a **base** is an H⁺ acceptor.
- **Water autoionizes**: Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C.
  - Kw **increases with temperature**: autoionization is endothermic, so neutral pH is below 7 when the water is hot.
- pH = −log[H₃O⁺], pOH = −log[OH⁻], and pH + pOH = 14 (at 25 °C). [H⁺] = 10^(−pH).
- One pH unit is a **10×** change in [H⁺].

## Strong versus weak acids and bases
- **Strong acids and bases ionize completely**: [H⁺] = the initial acid concentration.
- **Weak acids ionize partially**: HA ⇌ H⁺ + A⁻, Ka = [H⁺][A⁻]/[HA]. Then [H⁺] ≈ √(Ka·C).
- pKa = −log Ka. A **smaller pKa** means a **stronger acid**.
- Ka·Kb = Kw for a conjugate pair. The **stronger the acid, the weaker its conjugate base**.
- **Percent ionization** = [H⁺]/[HA]₀ × 100. It **increases on dilution**.

> [!example] pH of a weak acid
> Find the pH of 0.10 M acetic acid (Ka = 1.8 × 10⁻⁵).
>
> [H⁺] = √(1.8 × 10⁻⁵ × 0.10) = 1.34 × 10⁻³ M, so **pH = 2.87**. Check: 1.3% ionization is below 5%, so the approximation holds.

## Acid strength and molecular structure
- **Binary acids** (H–X): the acid is stronger when the H–X bond is **weaker or longer**. Going down a group matters most: HF < HCl < HBr < HI.
- **Oxyacids**: more **electronegative atoms** and **more oxygens** pull electron density away from the O–H bond and stabilize the conjugate base. So HClO < HClO₂ < HClO₃ < HClO₄.
- **Carboxylic acids**: the conjugate base is stabilized by **resonance**.

## Salts
- Salts of a strong acid + a strong base are neutral (NaCl).
- The conjugate base of a weak acid is **basic** (CH₃COO⁻, F⁻, CO₃²⁻).
- The conjugate acid of a weak base is **acidic** (NH₄⁺). Small, highly charged metal ions such as Al³⁺ and Fe³⁺ are also acidic.

## Buffers
A buffer contains significant amounts of a **weak acid and its conjugate base** (or a weak base and its conjugate acid). It resists pH changes:
- Added H⁺ reacts with A⁻.
- Added OH⁻ reacts with HA.

**Henderson–Hasselbalch**: pH = pKa + log([A⁻]/[HA]).
- When [A⁻] = [HA], **pH = pKa**.
- **Buffer capacity** is greater with higher concentrations of both components and is best when the ratio is near 1.
- Choose a weak acid whose **pKa is close to the target pH** (within ±1).

> [!example] Buffer after adding a strong base
> 1.0 L of buffer contains 0.50 mol HA and 0.50 mol A⁻ (pKa = 4.74). Add 0.10 mol NaOH.
>
> 1. The OH⁻ converts HA to A⁻: HA = 0.40 mol, A⁻ = 0.60 mol.
> 2. pH = 4.74 + log(0.60/0.40) = **4.92**. Without the buffer, the pH would have jumped to 13.

## Titration curves
| Titration | pH at equivalence | Key features |
|---|---|---|
| Strong acid + strong base | 7 | Steep jump |
| Weak acid + strong base | **> 7** (the conjugate base is basic) | **Half-equivalence point: pH = pKa**; a buffer region before equivalence |
| Weak base + strong acid | **< 7** | Half-equivalence point: pOH = pKb |

- **Polyprotic acids** show several equivalence points (H₂CO₃, H₃PO₄).
- Choose an **indicator** whose **pKa (color-change range) ≈ the pH at the equivalence point**. Phenolphthalein (8–10) suits a weak acid titrated with a strong base.

> [!warn] Pitfall: the half-equivalence point
> The half-equivalence point is where **pH = pKa**. Read the volume at half the equivalence volume. It is the most commonly tested point on the curve.

??? Why is a solution of NaF basic?
: F⁻ is the conjugate base of the weak acid HF. It accepts protons from water, F⁻ + H₂O ⇌ HF + OH⁻, which produces OH⁻.

??? Which is the stronger acid, HOCl or HOBr? Explain.
: HOCl. Cl is more electronegative than Br, so it pulls electron density from the O–H bond and stabilizes the OCl⁻ conjugate base better.

??? Why does buffer capacity depend on concentration and not just on the ratio?
: The pH depends on the ratio, but how much acid or base the buffer can neutralize depends on the absolute moles of HA and A⁻ available.

# Unit 9 — Thermodynamics and Electrochemistry

## Entropy
Entropy (S) measures dispersal of matter and energy, that is, the number of possible microstates. **ΔS > 0** when:
- A solid → liquid → gas change happens.
- The **moles of gas increase**.
- A solid dissolves (usually).
- Temperature rises.

ΔS°_rxn = ΣS°(products) − ΣS°(reactants). Standard entropies are **not zero** for elements.

## Gibbs free energy
**ΔG° = ΔH° − TΔS°** (convert J to kJ before combining). If ΔG < 0, the process is **thermodynamically favorable**.

| ΔH | ΔS | Favorable? |
|---|---|---|
| − | + | Always |
| + | − | Never |
| − | − | At **low** T |
| + | + | At **high** T |

The crossover temperature is T = ΔH/ΔS.

> [!example] Crossover temperature
> ΔH° = +178 kJ and ΔS° = +161 J/K (CaCO₃ → CaO + CO₂).
>
> T = 178,000/161 = **1,106 K**. Above this temperature, the decomposition is favorable.

## Thermodynamic versus kinetic control
A reaction can be thermodynamically favorable (ΔG < 0) and still not happen at a noticeable rate. It is under **kinetic control** because of a high Eₐ. Diamond turning into graphite is the classic example.

## Free energy and equilibrium
- **ΔG° = −RT ln K** (R = 8.314 J/mol·K).
  - ΔG° < 0 ⟺ K > 1.
  - ΔG° > 0 ⟺ K < 1.
- ΔG = ΔG° + RT ln Q (conceptual).
- **Coupled reactions**: an unfavorable reaction can be driven by pairing it with a favorable one, such as ATP hydrolysis in biology. The total ΔG must be negative.

## Galvanic (voltaic) cells
A spontaneous redox reaction produces electric current.
- **Oxidation at the anode** (−). **Reduction at the cathode** (+). Remember "An Ox, Red Cat."
- **Electrons flow through the wire from the anode to the cathode.**
- The **salt bridge** keeps both solutions neutral: **anions move toward the anode**, **cations toward the cathode**.
- **E°cell = E°(cathode) − E°(anode)**, using reduction potentials. **Do not multiply E° by the coefficients.**
- A positive E°cell means a favorable reaction.

## Linking E°, ΔG°, and K
**ΔG° = −nFE°** (F = 96,485 C/mol e⁻).

| E°cell | ΔG° | K |
|---|---|---|
| > 0 | < 0 | > 1 |
| < 0 | > 0 | < 1 |
| = 0 | = 0 | = 1 |

> [!example] Galvanic cell calculation
> Zn²⁺/Zn has E° = −0.76 V; Cu²⁺/Cu has E° = +0.34 V. Find E°cell and ΔG°.
>
> 1. Cu²⁺ has the higher reduction potential, so it is reduced (cathode). Zn is the anode.
> 2. E°cell = 0.34 − (−0.76) = **1.10 V**.
> 3. ΔG° = −(2)(96,485)(1.10) = **−212 kJ**.

## Nonstandard conditions
**Nernst equation**: E = E° − (RT/nF) ln Q, the qualitative version is what's tested.
- **Q < 1** (more reactants) means **E > E°**.
- Q > 1 means E < E°.
- As the cell runs, Q increases and E falls. At equilibrium, **E = 0** and the battery is "dead."

## Electrolysis
An external power source drives a **non-spontaneous** reaction (E°cell < 0). Examples: electroplating, producing Al and Cl₂.
- **q = It** (charge = current × time).
- moles of e⁻ = It/F.
- moles of product = moles of e⁻ / n.

> [!example] Electroplating
> How much copper plates out when 2.00 A flows for 30.0 min through Cu²⁺?
>
> 1. q = 2.00 × 1800 s = 3600 C.
> 2. mol e⁻ = 3600/96,485 = 0.0373 mol.
> 3. mol Cu = 0.0373/2 = 0.01865 mol, which is **1.19 g Cu**.

??? A reaction has ΔG° = +10 kJ/mol. Is K greater or less than 1? Can the reaction still produce some product?
: K < 1, so reactants are favored at equilibrium. Some products still form; the equilibrium simply lies to the left.

??? In a galvanic cell, which direction do cations in the salt bridge move, and why?
: Toward the cathode. Reduction there consumes cations (or leaves excess negative charge), so the incoming cations keep the solution neutral.

??? If you double the coefficients in a half-reaction, what happens to E°?
: Nothing. E° is an intensive property (energy per electron), so it does not scale with coefficients. ΔG° does double, because n doubles.

# Free-response strategy

## The question types
- **Long questions** span several units: a lab scenario, data analysis, calculations, and particle-level explanations.
- **Short questions** usually focus on one concept, such as a PES spectrum, a mechanism, a buffer, or a Lewis structure.
- "**Justify**" and "**explain**" questions need a claim plus reasoning that refers to the particles or the data.

## Calculation rules
- **Show setup with units.** Answers without work can lose credit.
- **Significant figures**: graders usually accept ±1 sig fig from the correct number. Don't round intermediate steps.
- **Carry-through credit**: if part (a) is wrong but you use it correctly in part (b), you can still earn part (b).

## Particle diagrams
When asked to draw particles:
- Conserve atoms.
- Show the correct ratio of particles.
- Show the phase (solid = ordered, gas = spread out).
- Draw strong electrolytes as separated ions; draw weak acids as mostly intact molecules.

> [!tip] Lab questions recycle the same experiments
> Titration (equivalence-point calculation, indicator choice), calorimetry (ΔH, sources of heat loss), Beer's law (calibration, error direction), gravimetric analysis (precipitate mass, the effect of not drying it), gas collection over water (subtract the vapor pressure), chromatography (Rf and polarity), kinetics (rate from slope, orders). For each, know the procedure, the calculation, and how each error changes the result.

# Common pitfalls across the course
- Using Celsius in PV = nRT or in ΔG = ΔH − TΔS. **Use kelvin.**
- Combining kJ and J without converting (ΔH in kJ, ΔS in J/K).
- Putting solids or liquids in K or Q expressions.
- Saying a catalyst shifts equilibrium. It only speeds up how quickly equilibrium is reached.
- Confusing **intramolecular** bonds (broken in chemical reactions) with **intermolecular** forces (overcome in boiling).
- Saying "boiling breaks bonds" for molecular substances. It overcomes IMFs; the covalent bonds stay intact.
- Multiplying E° by the coefficients in a half-reaction.
- Forgetting that the weak-acid/strong-base equivalence point is basic (pH > 7).
- Taking rate-law orders from coefficients when the reaction is not elementary.

# Condensed facts
- Coulomb's law F ∝ q₁q₂/r² explains ionization energy, radius, lattice energy, and IMF trends.
- PES: peak position = binding energy; peak height = number of electrons.
- IMFs: LDF < dipole–dipole < H-bonding (H–N, H–O, H–F) < ion–dipole. More electrons means stronger LDF.
- PV = nRT; real gases deviate at high P and low T.
- A = εbc.
- Strong acids: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄.
- Always soluble: Na⁺, K⁺, NH₄⁺, NO₃⁻.
- Rate laws come from experiment. First order: ln[A] vs t is linear, t½ = 0.693/k.
- A catalyst lowers Eₐ. ΔH and K are unchanged.
- q = mcΔT; ΔH = bonds broken − bonds formed; ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants).
- Q < K → shifts forward; only temperature changes K.
- Ksp = s² (1:1 salts) or 4s³ (1:2 salts). A common ion lowers solubility.
- pH + pOH = 14; Ka·Kb = Kw; half-equivalence point: pH = pKa.
- ΔG° = ΔH° − TΔS° = −RT ln K = −nFE°.
- E°cell = E°cathode − E°anode. Oxidation at the anode; electrons flow anode → cathode.
- q = It; n(e⁻) = It/F.

# Test yourself: mixed review

??? Explain why the boiling point of H₂O is higher than that of H₂S.
: Water forms hydrogen bonds (O is small and very electronegative). H₂S has only dipole–dipole forces and LDF, which are weaker, even though H₂S has more electrons.

??? A student measures a rate constant at two temperatures and finds that k increases. What does this say about Eₐ?
: Every reaction with Eₐ > 0 speeds up when heated. The *larger* Eₐ is, the more sharply k rises with temperature.

??? Calculate the pH of 0.050 M Ba(OH)₂.
: [OH⁻] = 2 × 0.050 = 0.10 M, so pOH = 1.00 and **pH = 13.00**.

??? Predict the sign of ΔS for 2SO₂(g) + O₂(g) → 2SO₃(g).
: Negative. Three moles of gas become two, so the system has fewer microstates.

??? The cell reaction is Zn + Cu²⁺ → Zn²⁺ + Cu. [Cu²⁺] is increased. What happens to E?
: Q = [Zn²⁺]/[Cu²⁺] decreases, so E increases above E°.

??? Why does adding HCl increase the solubility of Mg(OH)₂?
: H⁺ reacts with OH⁻ to form water. Removing OH⁻ lowers Q below Ksp, so more Mg(OH)₂ dissolves.
`;
