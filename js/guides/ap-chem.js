GUIDES['ap-chem'] = String.raw`
AP Chemistry rewards **particle-level explanation**. Almost every free-response point asks you to connect something you can measure (a boiling point, a rate, a pH, a voltage) to what atoms and molecules are doing (Coulombic attraction, collisions, proton transfer, electron transfer). This guide follows the nine units and 91 topics of the current Course and Exam Description (CED, effective fall 2024), in CED order and with CED topic numbers. Each unit has an overview, learning objectives, particle-level explanations, worked calculations, diagrams, common confusions, exam angles, self-tests and a review section. Reference material (equation sheet versus memorize, method selection, lab skills, misconceptions and cumulative review) is at the end.

> [!note] Draft course
> This course was written by PolyFive and checked against the CED, the 2025 equation sheet and OpenStax *Chemistry 2e*, with every calculation recomputed by script. It has **not yet been reviewed by a chemistry teacher or subject expert**. Report anything that looks wrong.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 60 (4 choices each) | 90 min | 50% |
| II: Free response | 7: 3 long (10 points each) + 4 short (4 points each) | 105 min | 50% |

Total time is 3 hours 15 minutes. You may use a calculator (scientific or graphing) on **both** sections, and you get a periodic table and an equations-and-constants sheet. Know what is on the sheet so you don't spend memory on it, and memorize what is *not* on it (see **Equation sheet versus memorize** at the end of this guide).

| Unit | Multiple-choice weight |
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

**Science practices.** The exam scores six practices. The biggest by far is **mathematical routines** (Practice 5: 35–42% of multiple choice, 43–53% of free response), followed by **model analysis** (Practice 4) and **argumentation** (Practice 6, 15–24% of free response). The others are models and representations, question and method (experimental design), and representing data and phenomena (drawing graphs and particle diagrams, free response only).

> [!tip] The phrase that earns explanation points
> When you explain a trend, name the **interaction** and the **variable that changes**. For example: "Cl has more protons than Na in the same shell, so its valence electrons feel a greater effective nuclear charge and a stronger **Coulombic attraction**, so its ionization energy is higher." Do not write "Cl wants to gain electrons." Graders do not accept atoms "wanting" things.

> [!key] How calculations are shown in this guide
> Every worked example lists what is **given**, what is **asked**, which **method** applies and why, the equation with **units on every number**, the answer with appropriate **significant figures**, and a quick **reasonableness check**. Copy that habit: on free response, a correct number with no setup can lose the point.

# Unit 1 — Atomic Structure and Properties

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). **Reading time:** about 35 minutes. **Prerequisites:** scientific notation, unit conversion, ratios, and the parts of the periodic table.
> **The big idea:** everything in this unit comes from two facts: matter is counted in moles, and electrons are held by Coulombic attraction to the nucleus. Periodic trends, photoelectron spectra and ion charges are all consequences of how far an electron is from the nucleus and how much positive charge it feels.

**Learning objectives (paraphrased from the CED):**
- 1.1.A Convert between mass, moles and number of particles using dimensional analysis.
- 1.2.A Connect a mass spectrum to the masses and abundances of an element's isotopes and its average atomic mass.
- 1.3.A Connect percent composition by mass to the empirical formula of a pure substance.
- 1.4.A Use elemental composition to describe the makeup and purity of a mixture.
- 1.5.A Write ground-state electron configurations of atoms and ions and relate them to Coulomb's law.
- 1.6.A Explain a photoelectron spectrum in terms of electron configuration and electron–nucleus attraction.
- 1.7.A Explain periodic trends in ionization energy, radius, electron affinity and electronegativity.
- 1.8.A Predict reactivity and typical ion charges from position on the periodic table.

| Term | Meaning |
|---|---|
| Mole (mol) | The amount of substance containing 6.022 × 10²³ particles (Avogadro's number, N_A) |
| Molar mass (M) | Mass of one mole, in g/mol; numerically equal to the average mass of one particle in amu |
| Isotopes | Atoms of one element (same number of protons) with different numbers of neutrons |
| Empirical formula | Lowest whole-number ratio of atoms in a compound |
| Core and valence electrons | Inner-shell electrons versus outermost-shell electrons that take part in bonding |
| Effective nuclear charge (Z_eff) | The net positive charge a valence electron feels after shielding by core electrons |
| Binding energy | Energy needed to remove an electron from a particular subshell (measured by PES) |
| Ionization energy | Energy needed to remove the most loosely held electron from a gaseous atom or ion |
| Electronegativity | The ability of an atom in a bond to attract shared electrons |

## 1.1 Moles and Molar Mass

**Why it matters.** Chemists cannot count atoms one by one, but reactions happen atom by atom. The mole connects the two scales: a mass you can weigh on a balance becomes a number of particles you can reason about. Every calculation in AP Chemistry, from stoichiometry to equilibrium, passes through moles.

- One mole contains **6.022 × 10²³** particles (atoms, molecules, ions or formula units). This is Avogadro's number, N_A.
- The **molar mass** of a substance in g/mol equals the average mass of one of its particles in atomic mass units (amu). One carbon-12 atom has a mass of exactly 12 amu, and one mole of carbon-12 has a mass of exactly 12 g. That is why the periodic table's atomic masses serve both purposes.
- The key relationships are \(n = \frac{m}{M}\) (on the equation sheet) and number of particles = n × N_A.

!fig ap-chem/mole-map.svg | The mole road map. Every conversion passes through moles, and only the balanced equation can change one substance's moles into another's. || Flowchart with "Moles" in the center connected to mass by molar mass, to number of particles by Avogadro's number, to gas volume by the ideal gas law and to solution volume by molarity. || 440x305 || Original diagram by PolyFive.

> [!example] Atoms in a sample of carbon dioxide
> **Given:** 11.0 g of CO₂. Molar mass of CO₂ = 12.01 + 2(16.00) = 44.01 g/mol. **Asked:** the number of oxygen atoms.
>
> **Method:** mass → moles (divide by molar mass), moles of CO₂ → moles of O (2 O per molecule), moles → atoms (multiply by N_A). The formula, not a reaction, supplies the 2 : 1 ratio.
> $$ n_{\ce{CO2}} & = \frac{11.0\ \text{g}}{44.01\ \text{g/mol}} = 0.2499\ \text{mol}
> $$ n_{\ce{O}} & = 0.2499\ \text{mol }\ce{CO2} \times \frac{2\ \text{mol O}}{1\ \text{mol }\ce{CO2}} = 0.4999\ \text{mol O}
> $$ \text{O atoms} & = 0.4999\ \text{mol} \times 6.022 \times 10^{23}\ \text{mol}^{-1} = 3.01 \times 10^{23}
>
> **Answer:** 3.01 × 10²³ oxygen atoms (three significant figures, set by 11.0 g). **Check:** 11 g is a quarter of a mole of CO₂, and a quarter of N_A is 1.5 × 10²³ molecules, each with two O atoms: about 3 × 10²³. ✓

> [!example] Mass of a counted number of molecules
> **Given:** 2.50 × 10²² molecules of water; M(H₂O) = 18.02 g/mol. **Asked:** the mass in grams.
>
> **Method:** particles → moles (divide by N_A), then moles → grams (multiply by molar mass).
> $$ m & = \frac{2.50 \times 10^{22}}{6.022 \times 10^{23}\ \text{mol}^{-1}} \times 18.02\ \frac{\text{g}}{\text{mol}}
> $$ & = 0.04151\ \text{mol} \times 18.02\ \text{g/mol} = 0.748\ \text{g}
>
> **Answer:** 0.748 g. **Check:** 2.5 × 10²² is about 1/24 of a mole; 18 g ÷ 24 ≈ 0.75 g. ✓

> [!warn] Common confusions
> - **Molecules versus atoms.** One mole of O₂ contains 6.022 × 10²³ *molecules* but 1.204 × 10²⁴ *atoms*. Read what the question counts.
> - **Formula units.** Ionic compounds such as NaCl have no molecules; "one mole of NaCl" means 6.022 × 10²³ formula units, which contain 2 moles of ions.
> - **Multiplying instead of dividing.** If your unit labels do not cancel, the setup is wrong. Write units on every number.

> [!tip] Exam angle
> Multiple-choice items often give "easy" numbers (for example 0.50 mol) and test the setup, not the arithmetic. On free response, show the conversion with units; a correct answer with no supporting work can lose the point.

??? How many moles of ions are in 0.20 mol of CaCl₂?
: 0.60 mol. Each formula unit releases one Ca²⁺ and two Cl⁻ ions, so there are 3 mol of ions per mole of CaCl₂.

??? Why is the molar mass of an element in g/mol numerically equal to the average atomic mass in amu?
: Both scales are defined from carbon-12: one atom is 12 amu and one mole of atoms is 12 g. Multiplying an amu mass by N_A converts it to grams per mole without changing the number.

## 1.2 Mass Spectra of Elements

**Why it matters.** The atomic mass on the periodic table (35.45 for chlorine) is not the mass of any single atom. It is a weighted average over the element's isotopes, and the mass spectrometer is the instrument that measures those isotopes and their abundances.

- A mass spectrometer ionizes atoms, separates the ions by **mass-to-charge ratio (m/z)** and counts them. For singly charged ions, m/z equals the isotope's mass in amu.
- Each peak is one **isotope**; the peak's height is its **relative abundance**.
- **Average atomic mass** = Σ (isotope mass × fractional abundance). The average lies closer to the more abundant isotope.
- The AP exam uses only spectra of a single element with singly charged monatomic ions (the CED excludes other cases).

!fig ap-chem/ms-chlorine.svg | Mass spectrum of chlorine. Two isotopes, ³⁵Cl and ³⁷Cl, in about a 3 : 1 ratio give an average atomic mass of 35.45, much closer to 35 than to 37. || Bar graph with relative abundance on the vertical axis and mass-to-charge ratio from 33 to 39 on the horizontal axis; a tall bar at 35 labeled 75.8 percent and a shorter bar at 37 labeled 24.2 percent. || 440x290 || Original diagram by PolyFive. Abundances: IUPAC representative isotopic composition.

> [!example] Average atomic mass from a mass spectrum
> **Given:** the magnesium spectrum: ²⁴Mg (23.985 amu, 78.99%), ²⁵Mg (24.986 amu, 10.00%), ²⁶Mg (25.983 amu, 11.01%). **Asked:** the average atomic mass.
>
> **Method:** weighted average; convert each percentage to a fraction first.
> $$ \bar{m} & = 0.7899(23.985) + 0.1000(24.986) + 0.1101(25.983)
> $$ & = 18.946 + 2.499 + 2.861 = 24.31\ \text{amu}
>
> **Answer:** 24.31 amu, which matches the periodic table. **Check:** most atoms are ²⁴Mg, so the average should be a little above 24. ✓

!fig ap-chem/ms-magnesium.svg | Mass spectrum of magnesium: three isotopes, dominated by magnesium-24. || Bar graph with bars at m/z 24 (79.0 percent), 25 (10.0 percent) and 26 (11.0 percent). || 440x290 || Original diagram by PolyFive. Abundances: IUPAC representative isotopic composition.

> [!example] Working backward to an abundance
> **Given:** gallium has two isotopes, ⁶⁹Ga (68.926 amu) and ⁷¹Ga (70.925 amu); its average atomic mass is 69.723. **Asked:** the percent abundance of ⁶⁹Ga.
>
> **Method:** let x be the fraction of ⁶⁹Ga; the other fraction is 1 − x, because the fractions must sum to 1.
> $$ 69.723 & = 68.926x + 70.925(1 - x)
> $$ x & = \frac{70.925 - 69.723}{70.925 - 68.926} = \frac{1.202}{1.999} = 0.6013
>
> **Answer:** about 60.1% ⁶⁹Ga and 39.9% ⁷¹Ga. **Check:** 69.723 is closer to 68.926 than to 70.925, so ⁶⁹Ga must be the majority. ✓

> [!warn] Common confusions
> - The **mass number** (protons + neutrons, a whole number such as 35) is not the **isotopic mass** (35.0 amu, measured) and neither is the **average atomic mass** (35.45, an average).
> - A peak at m/z 37 for chlorine is not "chlorine with an extra proton": isotopes differ only in neutrons, so they have the same chemistry.

??? A spectrum of element X shows two peaks of equal height at m/z 79 and 81. Estimate the average atomic mass and identify X.
: About 80 (the midpoint, since abundances are equal), which matches bromine (79.90).

??? Why is no single atom of chlorine 35.45 amu?
: 35.45 is a weighted average over the isotopes; each individual atom is either about 35 amu or about 37 amu.

## 1.3 Elemental Composition of Pure Substances

**Why it matters.** A pure compound always has the same composition by mass (the **law of definite proportions**): every sample of water is 11.19% hydrogen by mass. That fixed composition lets an analysis of a few grams reveal the formula of an unknown compound.

- **Percent by mass** of an element = (mass of the element in one mole of compound ÷ molar mass) × 100%.
- The **empirical formula** is the lowest whole-number ratio of atoms. To find it: mass of each element (assume a 100 g sample when given percentages) → moles → divide every value by the smallest → convert to whole numbers.
- The **molecular formula** is a whole-number multiple of the empirical formula: multiple = molar mass ÷ empirical formula mass.
- Ionic compounds are described only by formula units, which are always empirical formulas (NaCl, never Na₂Cl₂).

> [!example] Empirical and molecular formula from percent composition
> **Given:** 40.0% C, 6.71% H and 53.3% O by mass; molar mass 180.2 g/mol. **Asked:** the empirical and molecular formulas.
>
> **Method:** assume 100 g so each percent becomes grams, convert to moles, then divide by the smallest number of moles.
> $$ n_{\ce{C}} & = \frac{40.0\ \text{g}}{12.01\ \text{g/mol}} = 3.33\ \text{mol}
> $$ n_{\ce{H}} & = \frac{6.71\ \text{g}}{1.008\ \text{g/mol}} = 6.66\ \text{mol}
> $$ n_{\ce{O}} & = \frac{53.3\ \text{g}}{16.00\ \text{g/mol}} = 3.33\ \text{mol}
> $$ \text{ratio} & = 3.33 : 6.66 : 3.33 = 1 : 2.00 : 1 \Rightarrow \ce{CH2O}\ (30.03\ \text{g/mol})
> $$ \text{multiple} & = \frac{180.2}{30.03} = 6.00 \Rightarrow \ce{C6H12O6}
>
> **Answer:** empirical CH₂O, molecular C₆H₁₂O₆ (glucose). **Check:** 6 × 30.03 = 180.2. ✓

> [!example] Percent composition of a fertilizer
> **Given:** ammonium sulfate, (NH₄)₂SO₄. **Asked:** the mass percent of nitrogen.
> $$ M & = 2(14.01) + 8(1.008) + 32.07 + 4(16.00) = 132.15\ \text{g/mol}
> $$ \%\ce{N} & = \frac{2(14.01)}{132.15} \times 100\% = 21.20\%
>
> **Answer:** 21.20% N. **Check:** nitrogen (28 g) is about a fifth of 132 g. ✓

> [!example] Formula of a hydrate
> **Given:** heating 2.50 g of blue copper(II) sulfate hydrate, CuSO₄·xH₂O, to constant mass leaves 1.60 g of white anhydrous CuSO₄ (159.61 g/mol). **Asked:** x.
>
> **Method:** the mass lost is water; compare moles of water to moles of CuSO₄.
> $$ n_{\ce{H2O}} & = \frac{2.50 - 1.60\ \text{g}}{18.02\ \text{g/mol}} = 0.0499\ \text{mol}
> $$ n_{\ce{CuSO4}} & = \frac{1.60\ \text{g}}{159.61\ \text{g/mol}} = 0.01002\ \text{mol}
> $$ x & = \frac{0.0499}{0.01002} = 4.98 \approx 5
>
> **Answer:** CuSO₄·5H₂O. **Check:** heating "to constant mass" means all water was driven off; if some water remained, the mass lost would be too small and x would come out low.

> [!warn] Common confusions
> - **Rounding too early.** A ratio of 1 : 1.33 means multiply by 3 (giving 3 : 4), not round to 1 : 1. Ratios near x.5, x.33 and x.25 call for multiplying by 2, 3 and 4.
> - **Dividing by the smallest mass instead of the smallest number of moles.** Ratios of atoms are ratios of moles.

??? A compound's empirical formula is NO₂ and its molar mass is 92.0 g/mol. What is its molecular formula?
: N₂O₄. NO₂ has a formula mass of 46.0 g/mol, and 92.0 ÷ 46.0 = 2.

??? What does the law of definite proportions predict about two pure samples of CO₂, one from a car and one from a candle?
: Both are 27.29% carbon and 72.71% oxygen by mass, because a pure compound has a fixed composition whatever its source.

## 1.4 Composition of Mixtures

**Why it matters.** Real samples are rarely pure. A mixture's composition can vary, so elemental analysis of a mixture tells you how much of each substance is present, which is how chemists measure purity.

- A **pure substance** contains one kind of particle (atoms of one element, or molecules or formula units of one compound) and has a fixed composition.
- A **mixture** contains two or more kinds of particles whose proportions can vary. Its percent composition depends on how much of each component is present.
- **Purity from elemental analysis:** if only one component of a mixture contains a given element, the mass of that element fixes the mass of that component.

!fig ap-chem/particle-pure-mixture.svg | Particle views of pure substances and a mixture. Each box shows what you would see if you could zoom in to the particle level. || Four boxes: single argon atoms; paired red oxygen atoms forming O2 molecules; water molecules each made of one red O and two white H atoms; and a box containing O2, argon and water particles together. || 440x270 || Original diagram by PolyFive.

> [!example] Purity of a salt sample
> **Given:** a 2.00 g sample contains NaCl and sand (which contains no chlorine). Analysis finds 0.500 g of Cl. **Asked:** the mass percent of NaCl in the sample.
>
> **Method:** all of the chlorine is in NaCl, so convert mass of Cl to mass of NaCl with the mass ratio from the formula.
> $$ m_{\ce{NaCl}} & = 0.500\ \text{g Cl} \times \frac{58.44\ \text{g NaCl}}{35.45\ \text{g Cl}} = 0.824\ \text{g}
> $$ \%\ce{NaCl} & = \frac{0.824\ \text{g}}{2.00\ \text{g}} \times 100\% = 41.2\%
>
> **Answer:** 41.2% NaCl. **Check:** pure NaCl is 60.66% Cl and this sample is 25.0% Cl, so the NaCl fraction should be 25.0 ÷ 60.66 = 0.412. ✓

> [!example] Telling two salts apart by composition
> **Given:** a white solid is pure NaCl or pure KCl. A 1.000 g sample contains 0.476 g of Cl. **Asked:** which salt?
> $$ \%\ce{Cl}\ \text{in NaCl} & = \frac{35.45}{58.44} \times 100\% = 60.66\%
> $$ \%\ce{Cl}\ \text{in KCl} & = \frac{35.45}{74.55} \times 100\% = 47.55\%
>
> **Answer:** 47.6% Cl matches KCl. A mixture of the two would give a value between 47.55% and 60.66%.

> [!warn] Common confusion
> A mixture of NaCl and KCl can have any chlorine percentage between the two pure values; a pure compound has exactly one. Use that idea to argue whether a sample is pure.

??? A sample labeled "pure NaCl" is found to be 58.0% Cl by mass. What can you conclude?
: It is not pure NaCl (which is 60.66% Cl). It must contain an impurity with a lower chlorine percentage (or none at all).

??? Is air a pure substance or a mixture? Give particle-level evidence.
: A mixture: it contains N₂, O₂, Ar and other particles in proportions that vary (for example, water vapor content changes with humidity).

## 1.5 Atomic Structure and Electron Configuration

**Why it matters.** Chemistry is the behavior of electrons. Where electrons are (which shell and subshell) determines how strongly the nucleus holds them, which determines ionization energy, size, bonding and reactivity. Coulomb's law is the single tool that explains it all.

**Coulomb's law** (on the equation sheet as a proportionality): \(F \propto \frac{q_1 q_2}{r^2}\). The attraction between the nucleus and an electron is stronger when the nuclear charge is larger and when the electron is closer.

- The atom has a small, dense, positive **nucleus** (protons and neutrons) surrounded by electrons in **shells** (n = 1, 2, 3, …) divided into **subshells** (s, p, d, f).
- Subshell capacities: s holds 2, p holds 6, d holds 10 and f holds 14 electrons.
- **Aufbau principle:** electrons fill the lowest-energy subshells first: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p.
- **Pauli exclusion principle:** an orbital holds at most two electrons, with opposite spins. **Hund's rule:** within a subshell, electrons occupy separate orbitals singly before pairing.
- **Core electrons** fill the inner shells; **valence electrons** occupy the outermost shell. Noble-gas shorthand puts the core in brackets: S is [Ne] 3s² 3p⁴.
- **Ions:** anions add electrons to the next available subshell. Cations lose electrons from the **highest n** first; for transition metals that means **4s electrons leave before 3d electrons**. Fe is [Ar] 4s² 3d⁶, so Fe²⁺ is [Ar] 3d⁶ and Fe³⁺ is [Ar] 3d⁵.

!fig ap-chem/aufbau.svg | The diagonal rule for the Aufbau filling order. 4s fills before 3d because, in a neutral atom, 4s is lower in energy. || Grid of subshell boxes in rows by shell from 1s to 7p, crossed by diagonal arrows; reading the arrows in order gives 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p. || 440x270 || Original diagram by PolyFive.

!fig ap-chem/orbital-boxes.svg | Orbital box diagrams. Hund's rule leaves oxygen with two unpaired 2p electrons; iron(III) has lost both 4s electrons and one 3d electron. || Rows of boxes with arrows: oxygen with paired 1s and 2s and a 2p subshell holding one pair and two single electrons; iron with paired 4s and six 3d electrons; iron(III) with an empty 4s box and five single 3d electrons. || 440x265 || Original diagram by PolyFive.

> [!example] Writing configurations for an atom and its ions
> **Asked:** configurations for S, S²⁻, Fe and Fe²⁺.
> - S (16 electrons): 1s² 2s² 2p⁶ 3s² 3p⁴ = [Ne] 3s² 3p⁴.
> - S²⁻ (18 electrons): [Ne] 3s² 3p⁶, the same as argon (isoelectronic with Ar).
> - Fe (26 electrons): [Ar] 4s² 3d⁶.
> - Fe²⁺ (24 electrons): [Ar] 3d⁶, **not** [Ar] 4s² 3d⁴, because the 4s electrons are removed first.
>
> **Check:** count electrons: for Fe²⁺, 18 (argon core) + 6 = 24 = 26 − 2. ✓

> [!example] Comparing attractions with Coulomb's law
> **Asked:** how does the attraction between Mg²⁺ and O²⁻ compare with that between Na⁺ and F⁻ if the ion separations were equal?
> $$ \frac{F_{\ce{Mg^{2+}}, \ce{O^{2-}}}}{F_{\ce{Na^+}, \ce{F^-}}} & = \frac{(2)(2)/r^2}{(1)(1)/r^2} = 4
>
> **Answer:** about four times stronger. In reality the Mg²⁺–O²⁻ distance is also slightly smaller, which makes the difference larger still. This is why MgO melts near 2800 °C while NaF melts near 990 °C.

> [!warn] Common confusions
> - **Removing 3d before 4s.** In ions of transition metals, 4s electrons leave first even though 4s filled first.
> - **Quantum numbers** (n, l, mₗ, mₛ) are not assessed on the AP exam (CED exclusion); configurations and orbital diagrams are.
> - **Exceptions** such as Cr and Cu exist, but writing configurations of exceptions is not assessed (CED exclusion in 1.7).

??? Write the configuration of Zn²⁺.
: [Ar] 3d¹⁰. Zinc is [Ar] 4s² 3d¹⁰ and loses its two 4s electrons.

??? How many unpaired electrons does a ground-state nitrogen atom have, and why?
: Three. The 2p³ electrons occupy the three 2p orbitals singly (Hund's rule), because spreading out minimizes electron–electron repulsion.

## 1.6 Photoelectron Spectroscopy

**Why it matters.** Photoelectron spectroscopy (PES) is the experimental evidence for the shell and subshell model. It measures how much energy it takes to remove electrons from each subshell, so it lets you "see" an electron configuration.

- High-energy photons eject electrons; the instrument measures each electron's **binding energy** (the energy needed to remove it).
- Each **peak** corresponds to one **subshell**. The **position** of a peak shows the binding energy; the **height** is proportional to the **number of electrons** in that subshell.
- Peaks farther left (higher binding energy, by the usual convention) are electrons **closer to the nucleus**. The 1s peak always has the highest binding energy.
- Comparing two elements: the element with **more protons** has **every** peak shifted to higher binding energy, because each electron is attracted by a larger nuclear charge.
- Within one atom, a 2s and a 2p peak differ in energy (2s electrons penetrate closer to the nucleus), which is evidence that shells are divided into subshells.

!fig ap-chem/pes-sodium.svg | Photoelectron spectrum of sodium, 1s² 2s² 2p⁶ 3s¹. The single 3s electron is held very weakly (about 0.50 MJ/mol), which is why sodium forms Na⁺ so easily. || Spectrum with binding energy on a log scale decreasing from left to right; peaks for 1s (height 2) near 104 megajoules per mole, 2s (height 2) near 6.84, 2p (height 6) near 3.67 and 3s (height 1) near 0.50. || 440x276 || Original diagram by PolyFive. Binding energies: approximate published PES values.

!fig ap-chem/pes-na-mg.svg | Sodium and magnesium compared. Magnesium's 12 protons pull every subshell more tightly, so every peak moves to the left, and its 3s peak is twice as tall (two electrons). || Two stacked spectra on the same log axis: sodium peaks 1s, 2s, 2p, 3s; magnesium peaks at higher binding energies with a 3s peak twice the height of sodium's. || 440x308 || Original diagram by PolyFive. Binding energies: approximate published PES values.

> [!example] Identifying an element from a spectrum
> **Given:** a spectrum with five peaks of relative heights 2 : 2 : 6 : 2 : 3, from highest to lowest binding energy. **Asked:** the element.
>
> **Method:** match each peak to a subshell in filling order and add the electrons.
> $$ 1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^3 \Rightarrow 2 + 2 + 6 + 2 + 3 = 15\ \text{electrons}
>
> **Answer:** phosphorus (Z = 15). **Check:** the last peak (3p) has the smallest binding energy and holds the valence electrons. ✓

> [!example] Reading a transition-metal spectrum
> **Given:** the scandium spectrum below has seven peaks; the two lowest-energy peaks have heights 1 and 2. **Asked:** which subshells they are and which electrons scandium loses first when it ionizes.
>
> **Answer:** the smallest peak (height 1) is 3d¹ and the lowest-energy peak (height 2) is 4s². The 4s peak has the *lowest* binding energy, which is the experimental reason that transition metals lose 4s electrons first.

!fig ap-chem/pes-scandium.svg | Photoelectron spectrum of scandium, [Ar] 4s² 3d¹. The 4s electrons have a lower binding energy than the 3d electron. || Spectrum with seven peaks: 1s, 2s, 2p, 3s, 3p with heights 2, 2, 6, 2, 6; then a small 3d peak of height 1 and a 4s peak of height 2 at the lowest binding energy. || 480x276 || Original diagram by PolyFive. Binding energies: approximate published PES values.

> [!warn] Common confusions
> - **Peak height is the number of electrons, not the energy.** The tallest peak is the most populated subshell (often a p subshell).
> - **Axis direction.** By convention, binding energy usually *decreases* to the right. Always read the axis labels before deciding which peak is 1s.

??? Two spectra show a 1s peak at 52.6 MJ/mol for one element and 39.6 MJ/mol for the other. Which has more protons?
: The 52.6 MJ/mol element (oxygen, versus nitrogen). Greater nuclear charge holds the 1s electrons more tightly.

??? Why does neon's spectrum have a 2p peak three times as tall as its 2s peak?
: Neon is 1s² 2s² 2p⁶: six electrons in 2p versus two in 2s, a 3 : 1 ratio.

## 1.7 Periodic Trends

**Why it matters.** The periodic table is a map of electron configurations. Once you can explain trends with Coulomb's law, you can predict properties of elements you have never studied, and the exam asks you to *explain* trends, not just state them.

**The two causes behind every trend:**
1. **Distance (number of shells).** Going down a group adds a shell, so valence electrons are farther from the nucleus and better shielded: weaker attraction.
2. **Effective nuclear charge.** Going across a period adds protons, but the added electrons go into the same shell and shield each other poorly. The core charge felt by valence electrons rises (for example, about +1 for Na and +7 for Cl), so attraction grows and the atom shrinks.

!fig ap-chem/shell-na-cl.svg | Sodium and chlorine both have valence electrons in the third shell, but chlorine's valence electrons feel a core charge of about +7 versus +1 for sodium. That difference explains chlorine's smaller radius and higher ionization energy. || Two shell diagrams side by side: sodium with a +11 nucleus, shells of 2, 8 and 1 electrons; chlorine with a +17 nucleus and shells of 2, 8 and 7 electrons; each labeled with its core charge. || 440x285 || Original diagram by PolyFive. Shell model, not to scale.

| Property | Across a period (left → right) | Down a group | Coulombic reason |
|---|---|---|---|
| Atomic radius | Decreases | Increases | Across: more protons, same shell, greater Z_eff. Down: more shells |
| First ionization energy | Increases (with small exceptions) | Decreases | Valence electrons held more tightly across; farther away down |
| Electronegativity | Increases (F is highest) | Decreases | Stronger attraction for bonding electrons |
| Electron affinity | Generally more energy released | Generally less released | Added electron is attracted more strongly across a period |

!fig ap-chem/ie-trend.svg | First ionization energies of hydrogen through calcium. The pattern repeats each period: a low value at each alkali metal and a high value at each noble gas. || Line graph of first ionization energy in kilojoules per mole against atomic number 1 to 20: peaks at helium 2372, neon 2081 and argon 1521; minima at lithium 520, sodium 496 and potassium 419; small dips at boron, oxygen, aluminum and sulfur. || 440x290 || Original diagram by PolyFive. Data: NIST atomic spectra database values, rounded.

**The two small exceptions in ionization energy (and why):**
- **B < Be and Al < Mg:** the electron removed from B comes from a 2p subshell, which is higher in energy and slightly shielded by the 2s electrons.
- **O < N and S < P:** oxygen's fourth 2p electron must pair in an occupied orbital; electron–electron repulsion makes it easier to remove.

**Successive ionization energies** rise steadily as electrons are removed (the remaining electrons feel more net positive charge) and **jump** when the next electron comes from a core shell.

!fig ap-chem/mg-successive-ie.svg | Successive ionization energies of magnesium. The jump between the second and third ionization energies shows that magnesium has two valence electrons. || Bar graph on a log scale: IE1 738, IE2 1,451, IE3 7,733, IE4 10,543 and IE5 13,630 kilojoules per mole; the first two bars are blue (valence) and the last three orange (core). || 440x290 || Original diagram by PolyFive. Data: NIST, rounded.

**Ionic radius:** cations are smaller than their parent atoms (they lose their outer shell, or the remaining electrons repel each other less); anions are larger (added electron–electron repulsion with the same nuclear charge). In an **isoelectronic series**, the species with more protons is smaller.

!fig ap-chem/isoelectronic.svg | Five ions with 10 electrons each, drawn to scale. Radius falls steadily as nuclear charge rises from 8 to 13. || Five circles shrinking from left to right: O2− 140 picometers, F− 133, Na+ 102, Mg2+ 72 and Al3+ 53.5, with proton counts 8 to 13. || 440x270 || Original diagram by PolyFive. Radii: Shannon (1976) ionic radii, coordination number 6.

> [!example] Explaining a trend the way the exam expects
> **Asked:** explain why the first ionization energy of chlorine (1251 kJ/mol) is greater than that of sulfur (1000 kJ/mol).
>
> **Answer:** Chlorine has 17 protons and sulfur 16. Their valence electrons are in the same shell (n = 3), at a similar distance from the nucleus and shielded by the same 10 core electrons. Chlorine's valence electrons therefore feel a greater effective nuclear charge, so by Coulomb's law they are attracted more strongly and more energy is needed to remove one.
> **Why this earns the point:** it names the particle-level cause (more protons, same shell, same shielding) and links it to Coulombic attraction. "Chlorine is farther right" only restates the trend.

> [!example] Using successive ionization energies
> **Given:** an element's first four ionization energies are 578, 1817, 2745 and 11,577 kJ/mol. **Asked:** its group.
>
> **Method:** look for the largest jump: IE₄ ÷ IE₃ = 11,577 ÷ 2745 ≈ 4.2, much larger than any other ratio (IE₂/IE₁ ≈ 3.1, IE₃/IE₂ ≈ 1.5).
>
> **Answer:** three valence electrons, so group 13 (this is aluminum).

> [!warn] Common confusions
> - "Shielding increases across a period" is **wrong**; electrons are added to the same shell, so core shielding stays about the same while the proton count rises.
> - "Atoms want a full octet" is not an explanation. Explain with charge and distance.
> - Larger atoms have **lower** ionization energy and **lower** electronegativity.

> [!tip] Exam angle
> Trend questions on free response usually require **both** factors: compare the number of protons (or core charge) *and* the distance or shell, then connect them to Coulombic attraction. Answers that mention only one factor typically earn partial credit at best.

??? Which is larger, K or K⁺? Explain.
: K. Removing the 4s electron empties the fourth shell, so K⁺ has its outermost electrons in the third shell, closer to the nucleus.

??? Rank by radius: Ca²⁺, Cl⁻, K⁺, S²⁻.
: S²⁻ > Cl⁻ > K⁺ > Ca²⁺. All have 18 electrons; more protons (16, 17, 19, 20) pull the same electron cloud in more tightly.

??? Why is the second ionization energy of sodium about nine times its first?
: The second electron comes from the 2p subshell, a core shell much closer to the nucleus that feels a far larger effective nuclear charge.

## 1.8 Valence Electrons and Ionic Compounds

**Why it matters.** Elements in a column have the same valence electron configuration, so they react in the same ways and form analogous compounds. That pattern, first used by Mendeleev to predict undiscovered elements, lets you predict formulas you have never seen.

- **Main-group ion charges** follow the number of valence electrons: group 1 forms +1 ions, group 2 forms +2, aluminum +3; group 15 nonmetals −3, group 16 −2, group 17 −1. Noble gases rarely form compounds.
- Metals (low ionization energy) lose electrons; nonmetals (high electron affinity and electronegativity) gain them. Ionic bonds form between elements that differ greatly in electronegativity.
- **Analogous compounds:** because Na and K are in the same group, if sodium forms Na₂O, potassium forms K₂O; if CaCl₂ exists, SrBr₂ is predicted.
- **Reactivity trends:** alkali metals become more reactive down the group (valence electron easier to remove); halogens become less reactive down the group (weaker attraction for an added electron).
- Transition metals often form several ions (Fe²⁺ and Fe³⁺), so their charges come from the compound's formula or name, not from the table alone.

!fig ap-chem/ptable-blocks.svg | Typical charges of main-group ions follow the column. The s, p and d blocks show which subshell is being filled. || Periodic table outline for periods 1 to 4 colored by block, with typical ion charges +1, +2, +3, −3, −2, −1 and 0 written above groups 1, 2, 13, 15, 16, 17 and 18. || 440x250 || Original diagram by PolyFive.

> [!example] Predicting a formula from ion charges
> **Asked:** the formula of the compound of aluminum and oxygen.
>
> **Method:** Al forms Al³⁺ (three valence electrons) and O forms O²⁻. The total charge must be zero; the lowest common multiple of 3 and 2 is 6.
> $$ 2(+3) + 3(-2) & = 0 \Rightarrow \ce{Al2O3}
>
> **Answer:** Al₂O₃. **Check:** 2 × (+3) = +6 and 3 × (−2) = −6. ✓

> [!example] Predicting by analogy
> **Given:** magnesium nitride is Mg₃N₂. **Asked:** the formula of calcium phosphide.
>
> **Answer:** Ca₃P₂. Ca is in the same group as Mg (+2) and P is in the same group as N (−3), so the same 3 : 2 ratio balances the charges.

> [!warn] Common confusion
> Ion charges come from *electron* counts, but the formula unit must be neutral overall. Writing AlO (charges +3 and −2) leaves a net charge of +1.

??? Predict the formula of the ionic compound formed by strontium and fluorine.
: SrF₂. Strontium (group 2) forms Sr²⁺ and fluorine forms F⁻; two F⁻ balance one Sr²⁺.

??? Why does potassium react with water more vigorously than sodium?
: Potassium's valence electron is in the fourth shell, farther from the nucleus and better shielded, so it has a lower ionization energy and is lost more easily.

## Unit 1 review

**Review checklist.** Can you:
- convert among mass, moles and particles with units on every number?
- calculate an average atomic mass from a mass spectrum, and an abundance from an average?
- find an empirical formula, a molecular formula and a hydrate formula?
- use elemental analysis to find the purity of a mixture?
- write configurations for atoms and ions, including transition-metal cations?
- identify an element and compare elements from PES spectra?
- explain each periodic trend with protons, shells, shielding and Coulomb's law?
- predict ion charges and formulas of ionic compounds, including by analogy?

**Last-minute review.**
- n = m/M; particles = n × N_A; N_A = 6.022 × 10²³ mol⁻¹.
- Average atomic mass = Σ(mass × fraction). Empirical formula: grams → moles → divide by smallest.
- PES: one peak per subshell; height = number of electrons; farther left (higher binding energy) = closer to the nucleus.
- Transition metals lose 4s before 3d.
- Across a period: more protons, same shell → smaller, higher IE and EN. Down a group: more shells → larger, lower IE and EN.
- Successive IE jump = start of the core; the number of electrons before the jump = number of valence electrons.

**Connections.** Coulomb's law returns in Unit 2 (bond strength and lattice energy), Unit 3 (intermolecular forces) and Unit 8 (acid strength). Moles are the language of every later calculation. Photon energies (E = hν) for PES connect to spectroscopy in Unit 3.

**Practice.** Use *Practice → AP Chemistry → Unit 1* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 1 (topic list, learning objectives and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapters 2, 3 and 6 (CC BY 4.0). Ionization energies: NIST Atomic Spectra Database. Isotopic abundances: IUPAC Commission on Isotopic Abundances and Atomic Weights. Ionic radii: R. D. Shannon, *Acta Crystallographica* A32 (1976). PES binding energies are approximate values from published photoelectron data, used for illustration.

# Unit 2 — Compound Structure and Properties

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). **Reading time:** about 40 minutes. **Prerequisites:** Unit 1 (electronegativity, Coulomb's law, valence electrons, ion charges).
> **The big idea:** the way atoms hold their valence electrons decides the bond, the bond decides the structure, and the structure decides the properties. Every explanation in this unit is a chain from electrons to properties: electronegativity → bond type → Lewis diagram → shape → polarity → behavior.

**Learning objectives (paraphrased from the CED):**
- 2.1.A Explain how the type of bond (ionic, polar or nonpolar covalent, metallic) follows from the properties of the bonded elements.
- 2.2.A Represent the potential energy of two atoms as a function of distance, and connect bond length and strength to atom size, bond order and ion charge.
- 2.3.A Represent an ionic solid with a particle model consistent with Coulomb's law.
- 2.4.A Represent metals and alloys with particle models that show their structure and interactions.
- 2.5.A Represent molecules and polyatomic ions with Lewis diagrams.
- 2.6.A Use resonance and formal charge to refine or choose among Lewis diagrams, and recognize the model's limits.
- 2.7.A Use Lewis diagrams and VSEPR theory to explain geometry, bond angles, bond order, polarity and hybridization.

| Term | Meaning |
|---|---|
| Electronegativity (EN) | The tendency of an atom in a bond to attract shared electrons (Pauling scale; F is highest at 3.98) |
| Bond dipole | Separation of partial charges (δ+ and δ−) in a bond between atoms of different EN |
| Lattice | A repeating three-dimensional array of particles in a solid |
| Bond length | The internuclear distance at which the potential energy of two bonded atoms is lowest |
| Bond energy | The energy needed to separate two bonded atoms completely (the depth of the potential energy well) |
| Bond order | The number of shared electron pairs between two atoms (1, 2 or 3; fractional with resonance) |
| Formal charge | Valence electrons − nonbonding electrons − ½(bonding electrons); a bookkeeping charge for choosing Lewis diagrams |
| Electron domain | A region of electron density around a central atom: a lone pair or a bond (single, double and triple bonds each count once) |
| Hybridization | A label (sp, sp², sp³) for the arrangement of electron domains around an atom |
| σ and π bonds | Head-on overlap on the bond axis (σ) versus side-by-side overlap above and below it (π) |

## 2.1 Types of Chemical Bonds

**Why it matters.** Salt dissolves and conducts electricity in water; sugar dissolves but does not conduct; copper conducts as a solid. These differences come from how the atoms share or transfer valence electrons, which depends on how strongly each atom attracts electrons. Knowing the bond type lets you predict melting point, conductivity, brittleness and solubility before you look anything up.

**Electronegativity sets the bond type.** Electronegativity rises across a period and falls down a group for the same reasons as ionization energy (Unit 1): more protons in the same shell pull harder; more shells put the bonding electrons farther away. The difference in EN (ΔEN) between two bonded atoms tells you how evenly the electrons are shared.

- **Nonpolar covalent bond:** electrons shared about equally. Bonds between identical atoms (H–H, Cl–Cl) and C–H bonds (ΔEN = 0.35) are treated as nonpolar.
- **Polar covalent bond:** electrons shared unequally. The more electronegative atom carries a partial negative charge (δ−). For single bonds, a larger ΔEN gives a larger bond dipole: H–F (1.78) is more polar than H–Cl (0.96).
- **Ionic bond:** electrons effectively transferred from a metal to a nonmetal, giving cations and anions held together by Coulombic attraction (Na–Cl, ΔEN = 2.23).
- **Metallic bond:** metal atoms pool their valence electrons, which become **delocalized** across the whole solid around a lattice of cations.

!fig ap-chem/bond-continuum.svg | Bond character is a continuum. The electronegativity differences shown use Pauling values; the labels are guides, not sharp boundaries. || A shaded bar of electronegativity difference from 0 to 3.2, labeled nonpolar covalent at the low end, polar covalent in the middle and mostly ionic at the high end, with H–H, C–H, H–Cl, H–F, Na–Cl and Na–F marked. || 440x270 || Original diagram by PolyFive.

**There is no sharp line between ionic and covalent.** Every polar bond has some ionic character. ΔEN is a guide, not a rule: metal–nonmetal bonds are generally treated as ionic and nonmetal–nonmetal bonds as covalent, and the *properties* of a compound are the best evidence of its bonding.

| Property (typical) | Ionic | Molecular (covalent) | Metallic | Covalent network |
|---|---|---|---|---|
| Particles | Cations and anions | Molecules | Cations in delocalized electrons | Atoms joined by covalent bonds |
| Melting point | High | Low | Wide range, often high | Very high |
| Conducts as a solid? | No | No | Yes | No (graphite is the exception) |
| Conducts when melted or dissolved? | Yes | No (unless it ionizes, like HCl) | Yes (melted) | Does not melt or dissolve easily |
| Mechanical | Hard, brittle | Soft | Malleable, ductile | Very hard |
| Examples | NaCl, MgO | H₂O, CO₂, C₆H₁₂O₆ | Cu, Fe | Diamond, SiO₂ |

> [!example] Identifying bonding from properties
> **Given:** Solid X melts at 801 °C, does not conduct as a solid, and conducts when melted. Solid Y melts at 186 °C and does not conduct in any state. Solid Z melts at 1085 °C and conducts as a solid. **Asked:** the bonding in each.
>
> **Method:** conductivity needs mobile charged particles. Match each pattern to the property table instead of guessing from the melting point alone.
>
> **Answer:** X is ionic: ions are locked in place in the solid but free to move in the liquid. Y is molecular: it has no ions or delocalized electrons, and its low melting point shows only weak forces between molecules have to be overcome. Z is metallic: delocalized electrons carry current even in the solid. (These are the melting points of sodium chloride, sucrose and copper, rounded; sucrose decomposes as it melts.) **Check:** a high melting point alone does not separate ionic from metallic; the solid-state conductivity does. ✓

> [!example] Ranking bond polarity
> **Given:** Pauling electronegativities H 2.20, C 2.55, N 3.04, O 3.44, F 3.98. **Asked:** rank C–O, N–H, O–H and C–F from least to most polar.
>
> **Method:** compute ΔEN for each bond; for single bonds, a larger ΔEN means a larger bond dipole.
> $$ \text{N–H}: 3.04 - 2.20 = 0.84
> $$ \text{C–O}: 3.44 - 2.55 = 0.89
> $$ \text{O–H}: 3.44 - 2.20 = 1.24
> $$ \text{C–F}: 3.98 - 2.55 = 1.43
>
> **Answer:** N–H < C–O < O–H < C–F. **Check:** fluorine is the most electronegative element and carbon is near the middle of the scale, so C–F should be the most polar bond on the list. ✓

> [!warn] Common confusions
> - **"Ionic means ΔEN greater than 1.7."** A single cutoff is a textbook rule of thumb, not a law. HF has ΔEN = 1.78 yet is a covalent molecule; properties decide.
> - **"Covalent compounds never conduct."** Pure molecular substances do not, but some (HCl) ionize in water, and the solution conducts.
> - **Partial charge direction.** The δ− end is the *more* electronegative atom: in C–O, oxygen is δ−.

> [!tip] Exam angle
> When asked to "explain" a property, name the particles, the force between them and how that force accounts for the property. "NaCl conducts when molten because its ions become free to move" earns credit; "because it is ionic" usually does not.

??? Why does solid NaCl not conduct electricity, while molten NaCl does?
: In the solid, the Na⁺ and Cl⁻ ions are fixed in the lattice. Melting frees the ions to move, so they can carry charge.

??? Which bond is more polar, N–O or C–O? Use EN values N 3.04, C 2.55, O 3.44.
: C–O. Its ΔEN is 0.89, versus 0.40 for N–O.

## 2.2 Intramolecular Force and Potential Energy

**Why it matters.** A bond forms because two atoms have lower potential energy together than apart. A single graph of potential energy against distance shows both the bond length and the energy needed to break the bond, and it explains why breaking bonds always costs energy (a fact that returns in Unit 6).

**Reading the potential energy curve.**
- **Far apart (right side):** the atoms do not interact; potential energy is defined as zero.
- **Moving closer:** each nucleus attracts the other atom's electrons, and potential energy falls.
- **The minimum:** attraction and repulsion balance. The distance at the minimum is the **bond length**; the depth of the well below zero is the **bond energy**.
- **Too close (left side):** the positively charged nuclei repel strongly and potential energy climbs steeply.

!fig ap-chem/pe-h2.svg | Potential energy of two hydrogen atoms. The minimum gives the H–H bond length (74 pm) and bond energy (436 kJ/mol). || Graph of potential energy versus internuclear distance with a well whose minimum is at 74 picometers and minus 436 kilojoules per mole, and a steep rise at short distances. || 440x290 || Original diagram by PolyFive; values from OpenStax Chemistry 2e.

**What sets bond length and bond energy.**
- **Atom size:** bonds between larger atoms are longer and usually weaker, because the shared electrons are farther from the nuclei. Down group 17: H–F (92 pm) < H–Cl (127 pm) < H–Br (141 pm), and the bond energies fall in the same order.
- **Bond order:** more shared pairs pull the atoms closer and hold them more tightly. For carbon–carbon bonds: single 154 pm and about 345 kJ/mol; double 134 pm and about 611 kJ/mol; triple 120 pm and about 837 kJ/mol (average values).
- **Ion charge and size (ionic solids):** by Coulomb's law the attraction between ions is proportional to \(\frac{q_1 q_2}{r}\) in energy terms, where r is the distance between ion centers. Larger charges and smaller ions give stronger attraction, which shows up as a higher melting point and a larger lattice energy.

!fig ap-chem/pe-bond-order.svg | Higher bond order means a shorter bond and a deeper well. A double bond is not twice as strong as a single bond, because a π bond is weaker than a σ bond. || Three potential energy curves for carbon–carbon single, double and triple bonds, each deeper and shifted to shorter distance than the last. || 440x290 || Original diagram by PolyFive; average bond lengths and energies from OpenStax Chemistry 2e.

> [!example] Choosing the correct curve
> **Given:** potential energy curves for H–Cl and H–Br on the same axes. **Asked:** which curve has the deeper minimum at the shorter distance, and why.
>
> **Method:** compare atom sizes, then apply Coulomb's law to the shared electrons.
>
> **Answer:** H–Cl. Chlorine's valence electrons are in the third shell and bromine's are in the fourth, so Cl is smaller. The bonding electrons in H–Cl are closer to the Cl nucleus, so the bond is shorter (127 pm versus 141 pm) and stronger (about 431 kJ/mol versus about 366 kJ/mol, average values). **Check:** shorter bonds between the same kinds of atoms are generally stronger, consistent with the trend. ✓

> [!example] Ranking melting points of ionic compounds
> **Given:** MgO, NaF, NaCl and KCl, with ionic radii (pm): Mg²⁺ 72, Na⁺ 102, K⁺ 138, O²⁻ 140, F⁻ 133, Cl⁻ 181. **Asked:** rank the melting points from highest to lowest.
>
> **Method:** compare \(\frac{|q_1 q_2|}{r_+ + r_-}\). Charge matters most, because it multiplies; size breaks ties.
> $$ \ce{MgO}: \frac{2 \times 2}{72 + 140} = 0.0189
> $$ \ce{NaF}: \frac{1 \times 1}{102 + 133} = 0.00426
> $$ \ce{NaCl}: \frac{1 \times 1}{102 + 181} = 0.00353
> $$ \ce{KCl}: \frac{1 \times 1}{138 + 181} = 0.00313
>
> **Answer:** MgO > NaF > NaCl > KCl. **Check:** measured melting points are about 2,800 °C, 993 °C, 801 °C and 770 °C, in the same order. The numbers here only compare; they are not energies. ✓

> [!warn] Common confusions
> - **"Breaking a bond releases energy."** Breaking a bond always requires energy (moving up out of the well). Energy is released when bonds *form*.
> - **Bond energy is not the depth to the very bottom of the graph's axis.** It is measured from the minimum up to zero, the energy of the separated atoms.
> - **Bond order and strength.** A double bond is stronger than a single bond but less than twice as strong (611 versus 345 kJ/mol for carbon).

> [!tip] Exam angle
> Free-response questions often show a potential energy graph and ask you to sketch a second curve. Shorter bond → minimum shifted left; stronger bond → minimum lower. Always justify with atom size, bond order or Coulomb's law.

??? On a potential energy curve, what do the position and the depth of the minimum represent?
: The position is the bond length; the depth below zero is the bond energy.

??? Why does CaO have a higher melting point than KF?
: Ca²⁺ and O²⁻ have charges twice those of K⁺ and F⁻ (and the ions are slightly smaller), so the Coulombic attraction between the ions is much stronger.

## 2.3 Structure of Ionic Solids

**Why it matters.** The particle arrangement in an ionic solid explains three of its signature properties: a high melting point, brittleness, and conductivity only when melted or dissolved. Free-response questions often ask you to draw or choose a particle diagram, so the model has to obey Coulomb's law.

- Cations and anions form a regular, repeating three-dimensional **lattice**. Each ion is surrounded by ions of the *opposite* charge, which maximizes attractions and minimizes repulsions.
- The ratio of ions in the lattice matches the formula: CaF₂ has two F⁻ ions for every Ca²⁺.
- Draw ions to scale: cations of a period are smaller than the anions of the same period (Na⁺ 102 pm, Cl⁻ 181 pm).
- **Brittleness:** a force that shifts one layer of ions by one position brings like charges side by side. The repulsions split the crystal.
- **Conductivity:** the ions cannot move in the solid. In the liquid or in aqueous solution, they can.
- Specific crystal structures (for example, the rock-salt structure) are not assessed on the AP Exam.

!fig ap-chem/ionic-lattice.svg | Left: alternating cations and anions maximize attraction. Right: shifting a layer lines up like charges, and the repulsion splits the crystal. || Two panels of alternating small sodium ions and larger chloride ions; in the second, the lower rows have shifted so that like charges are adjacent. || 440x232 || Original diagram by PolyFive.

> [!example] Judging a particle diagram
> **Given:** a student draws solid LiF as a grid in which each Li⁺ is surrounded by four other Li⁺ ions and the Li⁺ ions are drawn larger than the F⁻ ions. **Asked:** two errors in the diagram.
>
> **Method:** test the drawing against Coulomb's law and ion sizes.
>
> **Answer:** (1) Like charges should not be nearest neighbors; each Li⁺ should be surrounded by F⁻ ions to maximize attraction. (2) Li⁺ (76 pm) is smaller than F⁻ (133 pm): Li⁺ has lost its only n = 2 electron, while F⁻ has an extra electron in the n = 2 shell. **Check:** a correct drawing alternates ions, keeps a 1 : 1 ratio, and shows the anion larger. ✓

> [!example] Explaining a property from the model
> **Asked:** explain why KBr dissolved in water conducts electricity but solid KBr does not.
>
> **Answer:** In the solid, K⁺ and Br⁻ ions are held in fixed lattice positions by strong Coulombic attractions, so they cannot move to carry charge. When KBr dissolves, the ions separate and are surrounded by water molecules; mobile ions carry current through the solution. **Check:** the explanation names the particles (ions), the reason they are fixed (Coulombic attraction in the lattice) and what changes (mobility). ✓

> [!warn] Common confusion
> **"NaCl molecules."** An ionic solid has no molecules. NaCl is a *formula unit*: the smallest whole-number ratio of ions in the lattice.

??? Why are ionic solids brittle rather than malleable?
: Shifting a layer by one ion position puts like charges next to each other; the repulsions split the crystal.

??? In a particle diagram of solid MgCl₂, how many Cl⁻ ions should appear for every Mg²⁺, and which ion should be drawn larger?
: Two Cl⁻ per Mg²⁺, with Cl⁻ drawn larger (181 pm versus 72 pm).

## 2.4 Structure of Metals and Alloys

**Why it matters.** Pure metals are often too soft for use; alloys such as steel and brass are engineered by mixing atoms of different sizes. The "sea of electrons" model explains why metals conduct, bend without breaking, and become harder when a second element is added.

- **Metallic bonding:** a lattice of metal cations surrounded by delocalized valence electrons (an "electron sea"). The electrons are not bound to any single atom.
- **Conductivity:** the delocalized electrons move freely when a voltage is applied, and they also carry thermal energy.
- **Malleability and ductility:** layers of cations can slide past one another, and the electron sea moves with them, so no strong repulsion builds up (unlike an ionic solid).
- **Interstitial alloy:** atoms of a much *smaller* element fill the holes between the host atoms. Steel is iron with carbon in the interstices (carbon atoms are far smaller than iron atoms). The small atoms make the layers slide less easily, so the alloy is harder, stronger and less malleable, and usually denser than the pure metal.
- **Substitutional alloy:** atoms of a *similar* size replace host atoms in the lattice. In brass, zinc atoms take the places of some copper atoms. Properties change (brass is harder than copper), and the density changes in proportion to the atoms' masses.

!fig ap-chem/metal-sea.svg | The electron-sea model: a lattice of cations in a sea of delocalized valence electrons. || A grid of copper cations, each marked with a plus sign, with small orange dots for delocalized electrons in the spaces between them. || 230x236 || Original diagram by PolyFive.

!fig ap-chem/alloys.svg | A substitutional alloy (brass) replaces host atoms with atoms of similar size; an interstitial alloy (steel) fills holes with much smaller atoms. || Two grids: copper with some atoms replaced by zinc, and iron with small carbon atoms in the gaps. || 450x236 || Original diagram by PolyFive.

> [!example] Classifying an alloy from atomic radii
> **Given:** metallic radii Cu 128 pm and Ni 124 pm; iron 126 pm and carbon 77 pm (covalent radius). **Asked:** which type of alloy each pair forms.
>
> **Method:** compare radii. Similar radii (within about 15%) allow substitution; a much smaller atom fits in the holes.
> $$ \frac{124}{128} = 0.97
> $$ \frac{77}{126} = 0.61
>
> **Answer:** Cu–Ni forms a substitutional alloy (radii within 3%); Fe–C forms an interstitial alloy (carbon is about 40% smaller). **Check:** cupronickel, used in coins, is a substitutional alloy, and steel is the standard interstitial alloy. ✓

> [!example] Explaining why steel is harder than iron
>
> **Answer:** In pure iron, layers of Fe atoms can slide past each other. In steel, carbon atoms sit in the spaces between iron atoms and interact with them, so the layers cannot slide as easily. The alloy is therefore harder and less malleable. **Check:** the explanation names the particle-level change (atoms in interstices) and links it to the property (resistance to sliding). ✓

> [!warn] Common confusions
> - **Interstitial versus substitutional.** The question is relative size, not which element is a metal. Carbon is a nonmetal yet forms the classic interstitial alloy.
> - **Alloys are mixtures**, not compounds, so their composition can vary (Unit 1, topic 1.4).

??? Why are metals malleable while ionic solids are brittle?
: In a metal, cation layers can slide while the delocalized electrons keep holding them together. In an ionic solid, sliding brings like charges together and the crystal splits.

??? Would an alloy of gold (144 pm) and silver (144 pm) be interstitial or substitutional?
: Substitutional: the atoms are essentially the same size.

## 2.5 Lewis Diagrams

**Why it matters.** A Lewis diagram is the starting point for predicting a molecule's shape, polarity, bond lengths and reactivity. It shows which atoms are bonded, how many electron pairs they share, and where the lone pairs are. Units 3, 8 and 9 all build on it.

**Building a Lewis diagram (a reliable procedure):**
- Count the total valence electrons. Add one for each negative charge; subtract one for each positive charge.
- Choose the skeleton. The central atom is usually the least electronegative atom (never H, which forms only one bond). Carbon is almost always central.
- Connect each outer atom to the center with a single bond (2 electrons each).
- Complete the octets of the outer atoms with lone pairs (H gets only 2 electrons).
- Place any remaining electrons on the central atom.
- If the central atom has fewer than 8 electrons, move lone pairs from outer atoms into double or triple bonds.
- Check the count: total electrons drawn must equal the number counted in the first step. Put brackets and the charge around an ion.

**Exceptions to the octet rule:**
- **Incomplete octet:** B and Be are stable with fewer than 8 (BF₃ has 6 electrons around B).
- **Expanded octet:** atoms in period 3 or below (P, S, Cl, Xe …) can have more than 8, as in PCl₅ or SF₆. Period 2 atoms (C, N, O, F) never exceed 8.
- **Odd number of electrons:** molecules such as NO and NO₂ cannot give every atom an octet; this is one limit of the model.

!fig ap-chem/lewis-examples.svg | Lewis diagrams for six species, including an ion in brackets, an incomplete octet (BF₃) and an expanded octet (SF₄). || Lewis diagrams of water, carbon dioxide, ammonium, hydrogen cyanide, boron trifluoride and sulfur tetrafluoride with all lone pairs shown. || 440x326 || Original diagram by PolyFive.

> [!example] Lewis diagram of formaldehyde, CH₂O
> **Given:** C has 4 valence electrons, each H has 1, O has 6. **Asked:** the Lewis diagram.
>
> **Method:** count, build the skeleton with C central, complete octets, and form a multiple bond if C falls short.
> $$ \text{Valence electrons} = 4 + 2(1) + 6 = 12
>
> **Steps:** three single bonds (C–H, C–H, C–O) use 6 electrons. Three lone pairs on O use 6 more, so all 12 are placed, but carbon has only 6 electrons. Move one O lone pair into a C=O double bond. **Answer:** H₂C=O, with two lone pairs on O; every atom has a full shell (C and O have 8, each H has 2). **Check:** 3 bonding pairs × 2 + 1 extra pair in the double bond + 2 lone pairs × 2 = 6 + 2 + 4 = 12 electrons. ✓

> [!example] Lewis diagram of the chlorate ion, ClO₃⁻
> **Given:** Cl has 7 valence electrons, each O has 6, and the ion has a 1− charge. **Asked:** a Lewis diagram in which every atom has an octet.
> $$ \text{Valence electrons} = 7 + 3(6) + 1 = 26
>
> **Steps:** Cl is central (less electronegative than O). Three Cl–O single bonds use 6 electrons; three lone pairs on each O use 18, for 24. The last 2 electrons are a lone pair on Cl. **Answer:** Cl with three single bonds to O, one lone pair on Cl, three lone pairs on each O, in brackets with a 1− charge. **Check:** 26 electrons placed; Cl has 3 bonds + 1 lone pair = 8 electrons. ✓ (Topic 2.7 shows that one lone pair and three bonds make the ion trigonal pyramidal.)

> [!warn] Common confusions
> - **Forgetting the charge.** NH₄⁺ has 8 valence electrons (5 + 4 − 1), not 9. CO₃²⁻ has 24, not 22.
> - **Hydrogen in the middle.** H forms only one bond, so it is always terminal.
> - **Giving period 2 atoms more than 8 electrons.** Only atoms in period 3 or below can expand their octet.

??? How many valence electrons are in the Lewis diagram of the sulfite ion, SO₃²⁻?
: 6 + 3(6) + 2 = 26.

??? Why can phosphorus form PCl₅ while nitrogen cannot form NCl₅?
: Phosphorus is in period 3 and can accommodate more than 8 electrons; nitrogen, in period 2, has no room for more than an octet.

## 2.6 Resonance and Formal Charge

**Why it matters.** Some molecules cannot be described by a single Lewis diagram, and some molecules can be drawn in more than one plausible way. Resonance explains measured bond lengths (all three N–O bonds in nitrate are identical), and formal charge picks the most realistic structure.

**Resonance.** When two or more *equivalent* Lewis diagrams differ only in where the electrons are, the real species is a single structure that is an average of them (a resonance hybrid). The electrons in the multiple bond are delocalized.
- Ozone, O₃: two resonance structures; both O–O bonds are identical with bond order 1.5, intermediate in length between a single and a double O–O bond.
- Nitrate, NO₃⁻, and carbonate, CO₃²⁻: three structures each; every bond has bond order \(\frac{4}{3}\).
- **Bond order with resonance** = total bonding pairs shared among the equivalent bonds ÷ number of those bonds. For nitrate, 4 pairs ÷ 3 bonds = \(\frac{4}{3}\).

!fig ap-chem/resonance-nitrate.svg | Three equivalent resonance structures of nitrate. The double-headed arrow means the structures are averaged, not that the ion switches between them. || Three bracketed Lewis diagrams of nitrate, each with the double bond to a different oxygen, joined by double-headed arrows. || 460x214 || Original diagram by PolyFive.

**Formal charge** is a bookkeeping tool for comparing *nonequivalent* structures:
$$ \text{FC} = V - N - \tfrac{1}{2}B

Here V is the number of valence electrons of the free atom, N the number of nonbonding (lone-pair) electrons on the atom in the structure, and B the number of electrons in its bonds.

The best Lewis diagram usually has (1) formal charges as close to zero as possible, and (2) any negative formal charge on the most electronegative atom. Formal charges always add up to the overall charge of the species.

!fig ap-chem/formal-charge-co2.svg | Formal charge picks the structure of CO₂ with two double bonds over the triple-and-single alternative. || Two Lewis diagrams of carbon dioxide with formal charges written above each atom. || 440x218 || Original diagram by PolyFive.

> [!example] Choosing the best structure for the cyanate ion, OCN⁻
> **Given:** 16 valence electrons (6 + 4 + 5 + 1), C central. Three candidate structures. **Asked:** the best structure.
>
> **Method:** compute formal charges for each candidate; prefer charges near zero and negative charge on the most electronegative atom (O).
> $$ [\ce{O=C=N}]^-: & \ \text{O } 6 - 4 - 2 = 0
> $$ & \ \text{C } 4 - 0 - 4 = 0
> $$ & \ \text{N } 5 - 4 - 2 = -1
> $$ [\ce{O-C#N}]^-: & \ \text{O } 6 - 6 - 1 = -1
> $$ & \ \text{C } 0, \ \text{N } 5 - 2 - 3 = 0
> $$ [\ce{O#C-N}]^-: & \ \text{O } 6 - 2 - 3 = +1
> $$ & \ \text{C } 0, \ \text{N } 5 - 6 - 1 = -2
>
> **Answer:** [O–C≡N]⁻ is best: its only nonzero formal charge (−1) is on oxygen, the most electronegative atom. The third structure is worst (charges of +1 and −2). **Check:** each set of formal charges sums to −1, the charge on the ion. ✓

> [!example] Bond order and bond length with resonance
> **Asked:** rank the carbon–oxygen bonds in CO, CO₂ and CO₃²⁻ from shortest to longest.
>
> **Method:** find the bond order of each from its Lewis diagram; higher order means shorter.
>
> **Answer:** CO has a triple bond (order 3); CO₂ has two double bonds (order 2); CO₃²⁻ has three resonance structures with 4 bonding pairs over 3 bonds (order \(\frac{4}{3}\)). Shortest to longest: CO < CO₂ < CO₃²⁻. **Check:** bond order decreases from 3 to 2 to 1⅓, so bond length increases. ✓

> [!warn] Common confusions
> - **Resonance is not flipping.** The ion does not alternate between structures; it is always the average.
> - **Formal charge is not the real charge.** Real partial charges follow electronegativity; formal charge is a counting tool.
> - **Resonance structures move only electrons,** never atoms.

> [!note] Limits of the model
> Lewis diagrams cannot give every atom an octet when the total electron count is odd (NO has 11 valence electrons), and they do not show that resonance electrons are spread over several atoms. These limits are part of the course: questions may ask what a Lewis model cannot explain.

??? What is the bond order of each O–O bond in ozone, O₃, and how does its length compare with O–O and O=O?
: 1.5 (one single and one double bond averaged over two bonds), so it is shorter than an O–O single bond and longer than an O=O double bond.

??? What is the formal charge on the nitrogen atom in NH₄⁺?
: +1: 5 valence electrons − 0 nonbonding − ½(8 bonding) = +1.

## 2.7 VSEPR and Hybridization

**Why it matters.** A molecule's shape decides whether it is polar, which decides its intermolecular forces, boiling point and solubility (Unit 3). VSEPR (valence shell electron pair repulsion) predicts shape from a Lewis diagram using one idea: electron domains repel one another and spread as far apart as possible.

**The procedure.**
- Draw the Lewis diagram.
- Count electron domains around the central atom: each lone pair and each bond counts as one domain, whether single, double or triple.
- The number of domains sets the **electron geometry** (2 linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral).
- The **molecular geometry** names the arrangement of the *atoms* only; lone pairs are invisible in the name but still occupy space.
- Lone pairs repel more strongly than bonding pairs, so they squeeze bond angles: CH₄ 109.5°, NH₃ about 107°, H₂O about 104.5°.

| Domains | Lone pairs | Molecular geometry | Ideal angle | Hybridization | Example |
|---|---|---|---|---|---|
| 2 | 0 | Linear | 180° | sp | CO₂, HCN |
| 3 | 0 | Trigonal planar | 120° | sp² | BF₃, CO₃²⁻ |
| 3 | 1 | Bent | slightly < 120° | sp² | SO₂, O₃ |
| 4 | 0 | Tetrahedral | 109.5° | sp³ | CH₄, NH₄⁺ |
| 4 | 1 | Trigonal pyramidal | ≈ 107° | sp³ | NH₃, ClO₃⁻ |
| 4 | 2 | Bent | ≈ 104.5° | sp³ | H₂O |
| 5 | 0 | Trigonal bipyramidal | 90°, 120° | not assessed | PCl₅ |
| 5 | 1 | Seesaw | < 90°, < 120° | not assessed | SF₄ |
| 5 | 2 | T-shaped | ≈ 90° | not assessed | ClF₃ |
| 5 | 3 | Linear | 180° | not assessed | XeF₂, I₃⁻ |
| 6 | 0 | Octahedral | 90° | not assessed | SF₆ |
| 6 | 1 | Square pyramidal | ≈ 90° | not assessed | BrF₅ |
| 6 | 2 | Square planar | 90° | not assessed | XeF₄ |

!fig ap-chem/vsepr-basic.svg | Geometries for two, three and four electron domains. Shaded lobes are lone pairs; wedges point toward you and dashed bonds point away. || Ball-and-stick drawings of linear, trigonal planar, bent, tetrahedral, trigonal pyramidal and bent molecules with lone pairs drawn as lobes. || 460x310 || Original diagram by PolyFive.

!fig ap-chem/vsepr-expanded.svg | Geometries for five and six domains. In a trigonal bipyramid, lone pairs take equatorial positions; in an octahedron, two lone pairs sit opposite each other. || Ball-and-stick drawings of trigonal bipyramidal, seesaw, T-shaped, linear, octahedral, square pyramidal and square planar molecules. || 500x360 || Original diagram by PolyFive.

**Hybridization** describes the electron arrangement around an atom with up to four domains: 2 domains = sp (180°), 3 = sp² (120°), 4 = sp³ (109.5°). For more than four domains you are responsible only for the shape; hybridization involving d orbitals and the derivation of hybrid orbitals are not assessed.

**σ and π bonds.** Every single bond is one σ bond. A double bond is one σ and one π; a triple bond is one σ and two π. A σ bond forms by head-on overlap along the bond axis; a π bond forms by side-by-side overlap of p orbitals above and below the axis. The σ overlap is greater, so σ bonds are stronger than π bonds. A π bond prevents rotation around the bond, which is why **geometric (cis/trans) isomers** exist. Molecular orbital diagrams are not assessed.

!fig ap-chem/sigma-pi.svg | In ethene, a σ bond joins the carbons along the axis and a π bond forms from side-by-side p orbitals. || Two carbon atoms with a green sigma overlap on the axis and p orbital lobes above and below, joined by dashed curves for the pi bond. || 460x262 || Original diagram by PolyFive.

!fig ap-chem/cis-trans.svg | The π bond locks the arrangement, so cis- and trans-1,2-dichloroethene are different compounds. || Ball-and-stick drawings of the cis isomer with both chlorines on one side and the trans isomer with chlorines on opposite sides. || 440x216 || Original diagram by PolyFive.

**Molecular polarity.** A molecule is polar when it has polar bonds *and* a shape in which the bond dipoles do not cancel. Symmetric shapes with identical outer atoms (linear AX₂, trigonal planar AX₃, tetrahedral AX₄, trigonal bipyramidal AX₅, octahedral AX₆, square planar AX₄E₂, linear AX₂E₃) are nonpolar. Bent, trigonal pyramidal, seesaw, T-shaped and square pyramidal molecules with polar bonds are polar.

!fig ap-chem/polarity.svg | Bond dipoles cancel in linear CO₂ but add in bent H₂O. || Carbon dioxide with two opposite arrows that cancel, and water with two arrows that add to a net dipole toward oxygen. || 460x198 || Original diagram by PolyFive.

> [!example] Shape, angle, hybridization and polarity of the sulfite ion, SO₃²⁻
> **Given:** 26 valence electrons (from the 2.5 self-test). **Asked:** electron and molecular geometry, approximate O–S–O angle, hybridization of S, and whether the ion's bond dipoles cancel.
>
> **Method:** draw the Lewis diagram, count domains around S, then apply the table.
>
> **Steps:** three S–O single bonds and three lone pairs on each O use 24 electrons; the last pair is a lone pair on S. S has 4 domains (3 bonds + 1 lone pair). **Answer:** electron geometry tetrahedral; molecular geometry trigonal pyramidal; angle slightly less than 109.5°; S is sp³; the dipoles do not cancel. **Check:** this matches NH₃ and ClO₃⁻, the other AX₃E examples. ✓

> [!example] Expanded octets: XeF₄ and ClF₃
> **Given:** Xe has 8 valence electrons, Cl has 7, each F has 7. **Asked:** the molecular geometry and polarity of each.
> $$ \ce{XeF4}: 8 + 4(7) = 36
> $$ \ce{ClF3}: 7 + 3(7) = 28
> **XeF₄:** four Xe–F bonds and three lone pairs on each F use 8 + 24 = 32 electrons; 4 remain as two lone pairs on Xe. Six domains with two lone pairs, placed opposite each other: **square planar**, nonpolar (the four Xe–F dipoles cancel). **ClF₃:** three bonds and the F lone pairs use 6 + 18 = 24; 4 remain as two lone pairs on Cl. Five domains with two equatorial lone pairs: **T-shaped**, polar. **Check:** both electron counts were fully placed (36 and 28). ✓

> [!example] Counting σ and π bonds in acetonitrile, CH₃CN
> **Given:** the Lewis diagram H₃C–C≡N with a lone pair on N. **Asked:** the number of σ and π bonds, and the hybridization of each carbon.
>
> **Method:** every bond contains one σ bond; each extra bond in a multiple bond is π.
>
> **Answer:** 3 C–H σ + 1 C–C σ + 1 C≡N σ = **5 σ**; the triple bond adds **2 π**. The CH₃ carbon has 4 domains (sp³); the C of C≡N has 2 domains (sp), so the C–C≡N unit is linear. **Check:** 7 bonds in total (3 + 1 + 3), consistent with 5 σ + 2 π. ✓

> [!warn] Common confusions
> - **Electron geometry versus molecular geometry.** NH₃ has a tetrahedral electron geometry but a trigonal pyramidal molecular shape.
> - **"Polar bonds mean a polar molecule."** CO₂ and CCl₄ have polar bonds but are nonpolar, because their dipoles cancel.
> - **Counting a double bond as two domains.** A multiple bond is one domain.
> - **Lone pairs in a trigonal bipyramid** go in the equatorial positions (more room, 120° apart), which is why SF₄ is a seesaw and XeF₂ is linear.

> [!tip] Exam angle
> The exam frequently asks you to justify a bond angle or polarity claim with the Lewis diagram. A complete answer names the number of electron domains, the lone pairs and their extra repulsion, and the resulting geometry. For polarity, state whether the bond dipoles cancel and why.

??? Why is the H–N–H angle in NH₃ smaller than the H–C–H angle in CH₄?
: Both have 4 electron domains, but N has a lone pair, which repels more strongly than bonding pairs and pushes the N–H bonds closer together.

??? Is BF₃ polar? Explain.
: No. It is trigonal planar with three identical B–F bonds, so the three bond dipoles cancel.

??? What is the hybridization of carbon in CO₂, and how many π bonds does CO₂ contain?
: sp (two domains, linear); 2 π bonds, one in each C=O.

## Unit 2 review

**Review checklist.** Can you:
- classify bonds as nonpolar covalent, polar covalent, ionic or metallic from EN values and from properties?
- read bond length and bond energy from a potential energy curve, and sketch how the curve changes with atom size or bond order?
- rank lattice strength or melting points of ionic compounds with Coulomb's law?
- draw and critique particle diagrams of ionic solids, metals and both kinds of alloy?
- draw Lewis diagrams for molecules and ions, including octet exceptions?
- use resonance to find bond order and formal charge to choose the best structure?
- predict geometry, bond angles, hybridization (up to sp³), σ and π counts and polarity?

**Last-minute review.**
- ΔEN: about 0 nonpolar, larger polar, metal + nonmetal ionic. δ− is on the more electronegative atom.
- PE curve: minimum position = bond length; depth = bond energy. Higher bond order: shorter and stronger.
- Coulomb: higher ion charges and smaller ions → stronger attraction → higher melting point. Charge dominates.
- Interstitial = small atoms in holes (steel); substitutional = similar size (brass).
- Formal charge = V − N − ½B; best structure: charges near zero, negative on the more electronegative atom.
- Domains → shape. Lone pairs shrink angles. sp 180°, sp² 120°, sp³ 109.5°. Double bond = σ + π; triple = σ + 2π.

**Connections.** Bond polarity and shape determine intermolecular forces, boiling points and solubility in Unit 3. Bond energies return in Unit 6 (ΔH from bonds broken minus bonds formed). Molecular structure explains acid strength in Unit 8 (topic 8.6).

**Practice.** Use *Practice → AP Chemistry → Unit 2* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 2 (topic list, learning objectives and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapters 7 and 8 (CC BY 4.0): average bond lengths and bond energies, electronegativity values (Pauling scale). Ionic radii: R. D. Shannon, *Acta Crystallographica* A32 (1976), six-coordinate values. Melting points are rounded reference values.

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
