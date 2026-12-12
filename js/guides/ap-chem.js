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

> [!key] Unit at a glance
> **Exam weight:** 18–22% of the multiple-choice section (College Board CED, Fall 2024), the largest of any unit. **Reading time:** about 60 minutes. **Prerequisites:** Unit 1 (moles, molar mass, Coulomb's law), Unit 2 (bond polarity, molecular shape, types of solids).
> **The big idea:** the forces *between* particles decide how a substance behaves in bulk: whether it is a solid, liquid or gas at room temperature, how easily it evaporates, what it dissolves in, and how it can be separated from a mixture. Gases are the one case where those forces are small enough to ignore, which is why a single equation, PV = nRT, describes them all. The unit ends with light: photons of different energies probe molecules in different ways, and the amount of light a solution absorbs measures its concentration.

**Learning objectives (paraphrased from the CED):**
- 3.1.A Explain how the type and strength of intermolecular forces depend on molecular structure.
- 3.2.A Explain how the properties of solids follow from their particles and the forces between them.
- 3.3.A Represent solids, liquids and gases with particle models that show their structure and motion.
- 3.4.A Explain how the pressure, volume, temperature and amount of an ideal gas are related, using the ideal gas law and Dalton's law of partial pressures.
- 3.5.A Explain gas behavior with kinetic molecular theory, including the Maxwell–Boltzmann distribution.
- 3.6.A Explain when and why real gases deviate from ideal behavior.
- 3.7.A Calculate the number of solute particles, volume or molarity of a solution.
- 3.8.A Represent a solution with a particle diagram consistent with its composition.
- 3.9.A Explain how chromatography and distillation separate mixtures, using intermolecular forces.
- 3.10.A Explain the relative solubility of substances in terms of intermolecular forces.
- 3.11.A Explain which molecular transitions are caused by microwave, infrared and ultraviolet–visible radiation.
- 3.12.A Calculate the energy, frequency or wavelength of a photon.
- 3.13.A Explain how concentration affects absorbance, using the Beer–Lambert law.

| Term | Meaning |
|---|---|
| Intermolecular force (IMF) | An attraction between separate particles (molecules, ions or atoms), as opposed to a bond within one |
| Polarizability | How easily an electron cloud is distorted to form a temporary dipole; grows with the number of electrons |
| Vapor pressure | The pressure of a vapor in equilibrium with its liquid (or solid) in a closed container at a given temperature |
| Normal boiling point | The temperature at which a liquid's vapor pressure equals 1 atm |
| Partial pressure | The pressure one gas in a mixture would exert if it alone filled the container |
| Mole fraction (X) | Moles of one component divided by total moles of all components |
| Kinetic molecular theory (KMT) | The model of a gas as tiny particles in constant random motion with elastic collisions and no attractions |
| Molarity (M) | Moles of solute per liter of solution |
| Retention factor (\(R_f\)) | In chromatography, the distance a spot travels divided by the distance the solvent front travels |
| Photon | A packet of light energy, E = hν |
| Absorbance (A) | log of incident to transmitted light intensity; proportional to concentration (Beer–Lambert law) |

## 3.1 Intermolecular and Interparticle Forces

**Why it matters.** Water boils at 100 °C, but hydrogen sulfide, a heavier molecule with the same shape, boils at −60 °C. Iodine is a solid at room temperature while fluorine is a gas. None of this is explained by the covalent bonds inside the molecules, which do not break when a substance melts or boils. It is explained by intermolecular forces (IMFs), the attractions between separate particles. They are much weaker than covalent bonds, but they decide almost every bulk property in this unit.

**All IMFs are Coulombic.** Each one is an attraction between a region of partial or full positive charge and a region of partial or full negative charge on neighboring particles. The forces differ in where the charges come from.

!fig ap-chem/imf-types.svg | The four intermolecular forces tested on the AP exam. Hydrogen bonds and dipole–dipole forces act in addition to London dispersion forces, never instead of them. || Four panels: London dispersion between temporary dipoles, dipole–dipole between permanent dipoles, hydrogen bonding between water molecules, and ion–dipole between a sodium ion and surrounding water molecules. || 460x250 || Original diagram by PolyFive.

**London dispersion forces (LDF).** At any instant, the electrons in a molecule may be unevenly distributed, creating a temporary dipole. That dipole distorts the electron cloud of a neighbor, inducing a second dipole, and the two attract. Dispersion forces act between *all* molecules and atoms, polar or not, and they are the only IMF in nonpolar substances (Br₂, CH₄, noble gases).
- **More electrons → stronger LDF.** A larger electron cloud held farther from the nucleus is more *polarizable*. This is why the halogens' boiling points rise from F₂ to I₂.
- **More contact area → stronger LDF.** Long, unbranched molecules touch neighbors along their whole length. Pentane (C₅H₁₂, a chain) boils at 36 °C; its isomer neopentane (a compact sphere with the same formula and electron count) boils at about 10 °C.

!fig ap-chem/bp-halogens.svg | Boiling points of the halogens rise with electron count because London dispersion forces are the only intermolecular force between these nonpolar molecules. || Bar chart of boiling points: F₂ −188 °C with 18 electrons, Cl₂ −34 °C with 34, Br₂ 59 °C with 70 and I₂ 184 °C with 106. || 440x300 || Original diagram by PolyFive; boiling points from the CRC Handbook of Chemistry and Physics, rounded.

**Dipole–dipole forces.** Polar molecules have permanent dipoles (Unit 2, topic 2.7). They line up so that the δ+ end of one faces the δ− end of the next. Polar molecules experience dipole–dipole forces *in addition to* dispersion forces.

**Dipole–induced dipole forces.** A polar molecule can also induce a temporary dipole in a nonpolar neighbor (for example, water and O₂). These are weak and explain why nonpolar gases are slightly soluble in water.

**Hydrogen bonding.** A hydrogen bond is an especially strong dipole–dipole attraction between a hydrogen atom covalently bonded to N, O or F and a lone pair on an N, O or F atom of another molecule (or another part of the same large molecule). Two features make it strong: the N–H, O–H and F–H bonds are very polar, and hydrogen has no inner electrons, so its partly exposed nucleus can approach the lone pair very closely.

!fig ap-chem/h-bond-water.svg | Hydrogen bonding in water. Each molecule can donate two hydrogens and accept two, which builds an extended network. || Five water molecules: the central molecule's two hydrogens point at the oxygens of two lower molecules, and two upper molecules each point one hydrogen at the central oxygen. Dashed lines mark the hydrogen bonds. || 460x244 || Original diagram by PolyFive.

**Ion–dipole forces.** An ion attracts the oppositely charged end of polar molecules. When NaCl dissolves, water molecules surround Na⁺ with their δ− oxygen ends and Cl⁻ with their δ+ hydrogen ends. Ion–dipole forces are generally stronger than hydrogen bonds because one partner carries a full charge.

!fig ap-chem/bp-hydrides.svg | Boiling points of the hydrides of groups 14 to 17. Within each group, boiling point rises with size; H₂O, HF and NH₃ are far above the trend because of hydrogen bonding. || Line graph of boiling point versus period for four groups of hydrides. Group 14 rises steadily from methane; groups 15, 16 and 17 dip from period 2 to period 3 and then rise. || 470x290 || Original diagram by PolyFive; boiling points from the CRC Handbook of Chemistry and Physics, rounded.

**Comparing IMF strength.** The usual order, *for molecules of similar size*, is LDF < dipole–dipole < hydrogen bonding < ion–dipole. Size can overturn it. A large nonpolar molecule can have stronger total attractions than a small polar one: I₂ (106 electrons, LDF only) is a solid at room temperature, while HCl (18 electrons, polar) is a gas. When two substances differ in both size and polarity, compare them carefully, and use data if it is given.

**IMFs in large molecules.** The same forces shape biological molecules. Hydrogen bonds between base pairs hold the two strands of DNA together, and hydrogen bonds, ion–dipole interactions and dispersion forces between parts of a protein chain fold it into its working shape. Because these attractions are weak individually, they can be broken and re-formed (DNA strands separate when copied) while the covalent backbone stays intact.

> [!example] Identifying all the IMFs in a substance
> **Given:** CH₃OH (methanol), CH₂F₂ (difluoromethane) and CH₃OCH₃ (dimethyl ether). **Asked:** every IMF present in each pure liquid.
>
> **Method:** (1) every molecule has LDF; (2) if the molecule is polar, add dipole–dipole; (3) if H is bonded directly to N, O or F, add hydrogen bonding.
>
> **Answer:** CH₃OH: LDF, dipole–dipole and hydrogen bonding (it has an O–H bond). CH₂F₂: LDF and dipole–dipole. It has fluorine, but its hydrogens are bonded to carbon, so it cannot donate a hydrogen bond. CH₃OCH₃: LDF and dipole–dipole. The oxygen has lone pairs, but no H is bonded to it, so pure dimethyl ether cannot hydrogen bond with itself. **Check:** methanol boils at 65 °C and dimethyl ether at −24 °C, although their molar masses are close (32 and 46 g/mol). The heavier molecule boils lower, which only hydrogen bonding in methanol explains. ✓

> [!example] Ranking boiling points
> **Given:** CH₄, C₄H₁₀ (butane), CH₃CH₂OH (ethanol) and KCl. **Asked:** rank by boiling point, lowest first, and justify.
>
> **Method:** identify the particles and the strongest attraction between them. Ions held by ionic bonds come last; among molecules, compare hydrogen bonding, then polarity, then electron count.
>
> **Answer:** CH₄ < C₄H₁₀ < CH₃CH₂OH < KCl. Methane and butane are nonpolar, so both have only LDF, and butane (34 electrons) is more polarizable than methane (10). Ethanol hydrogen bonds. KCl is an ionic solid: boiling it requires separating ions held by full charges, far stronger than any IMF. **Check:** literature boiling points are −162 °C, −0.5 °C, 78 °C and about 1,420 °C. ✓

> [!example] Explaining an anomaly with data
> **Given:** HF boils at 20 °C and HCl at −85 °C, even though HCl has more electrons. **Asked:** explain the difference.
>
> **Answer:** HCl has more electrons, so its dispersion forces are stronger than those of HF. But HF molecules also form hydrogen bonds (H bonded to F, attracted to a lone pair on F of a neighboring molecule), and HCl cannot, because Cl is not N, O or F. The hydrogen bonds outweigh the difference in dispersion forces, so more energy is needed to separate HF molecules. **Check:** the explanation names the forces in *both* substances and says which outweighs which; that comparison is what earns credit. ✓

> [!warn] Common confusions
> - **"Boiling breaks bonds."** Boiling water separates whole H₂O molecules; the O–H covalent bonds stay intact. Only the IMFs are overcome.
> - **"LDF and van der Waals forces are the same thing."** The CED treats "van der Waals forces" as a collective name for several weak IMFs; do not use it as a synonym for London dispersion forces.
> - **"A molecule with F has hydrogen bonding."** The H must be bonded *directly* to N, O or F. CH₃F does not hydrogen bond with itself.
> - **"Hydrogen bonds are covalent bonds."** They are intermolecular attractions, much weaker than the O–H bond.
> - **"Polar always beats nonpolar."** Only for molecules of similar size.

> [!tip] Exam angle
> A full-credit IMF comparison names the forces in each substance, says which force is stronger *and why* (more electrons and polarizability, or the presence of H bonded to N, O or F), and links the stronger force to the property: "more energy is required to overcome the attractions, so the boiling point is higher." Write about the particles, never just "it has stronger IMFs."

??? Why does butane (C₄H₁₀) boil at a higher temperature than propane (C₃H₈)?
: Both are nonpolar and have only London dispersion forces. Butane has more electrons and a larger, more polarizable electron cloud, so its dispersion forces are stronger and more energy is needed to separate its molecules.

??? Which pure substance can hydrogen bond with itself: CH₃NH₂, CH₃F or (CH₃)₃N?
: CH₃NH₂, because it has H atoms bonded directly to N. CH₃F has H only on carbon, and (CH₃)₃N has no H on nitrogen.

## 3.2 Properties of Solids

**Why it matters.** Diamond, table salt, ice and copper are all solids, but they differ enormously in hardness, melting point and conductivity. The difference is the kind of particle and the force that holds the particles in place. Topic 2.1 introduced these classes from the bonding side; here they are compared as solids.

| Type of solid | Particles | Forces holding the solid together | Typical properties | Examples |
|---|---|---|---|---|
| Ionic | Cations and anions | Ionic bonds (Coulombic attraction) | High melting point; brittle; conducts only when melted or dissolved | NaCl, CaF₂, MgO |
| Covalent network | Atoms | A continuous web of covalent bonds | Very high melting point; very hard; usually nonconducting (graphite conducts) | Diamond, SiO₂ (quartz), SiC |
| Molecular | Molecules | Intermolecular forces | Low melting point; soft; nonconducting | Ice, dry ice (CO₂), sucrose, I₂ |
| Metallic | Cations in a sea of delocalized electrons | Metallic bonding | Wide range of melting points; malleable; conducts in all states | Cu, Fe, brass |

**Properties come from the weakest link that must be broken.** Melting a molecular solid only separates molecules, so it takes little energy. Melting a network solid means breaking covalent bonds throughout the crystal, so quartz melts above 1,600 °C while solid CO₂, built from the same kind of atoms, sublimes at −78 °C.

**Vapor pressure and boiling point track IMFs closely; melting point less so.** In the liquid and the gas, molecules are free to rotate and tumble, so the energy needed to vaporize a liquid depends almost only on the IMFs. Melting points also depend on how well the particles *pack* in the crystal. Symmetrical molecules pack efficiently and can melt unusually high, so melting-point comparisons are less reliable than boiling-point comparisons. The CED asks for boiling point and vapor pressure explanations based on IMFs and treats melting point as a weaker correlation.

!fig ap-chem/vapor-pressure.svg | Vapor pressure rises steeply with temperature. The weaker the IMFs, the higher the vapor pressure at every temperature and the lower the normal boiling point. || Graph of vapor pressure versus temperature for diethyl ether, ethanol and water. Each curve rises and crosses 760 mm Hg at the normal boiling point: 34.6, 78.4 and 100 degrees Celsius. || 460x296 || Original diagram by PolyFive; curves computed from normal boiling points and enthalpies of vaporization (CRC Handbook), approximate.

**Reading the vapor pressure graph.** At 25 °C, water's vapor pressure is about 24 mm Hg, ethanol's about 59 mm Hg and diethyl ether's about 530 mm Hg. Liquids with high vapor pressures at room temperature are called *volatile*. A liquid boils when its vapor pressure equals the pressure above it, so at the lower pressure on a mountain, water boils below 100 °C.

> [!example] Classifying solids from data
> **Given:** Solid P melts at 1,713 °C and does not conduct in any state. Solid Q melts at 114 °C, does not conduct, and has a purple vapor. Solid R melts at 2,852 °C, conducts when molten but not as a solid. **Asked:** classify each solid and name the particles.
>
> **Method:** conduction as a solid → metallic; conduction only when molten → ionic; no conduction → molecular (low melting point) or network (very high melting point).
>
> **Answer:** P is a covalent network solid (atoms joined by covalent bonds; these data fit SiO₂). Q is a molecular solid (molecules held by IMFs; I₂ fits). R is ionic (ions fixed in the solid but mobile in the liquid; MgO fits). **Check:** P and R both melt very high; only conductivity in the liquid separates them. ✓

> [!example] Using vapor pressure to compare IMFs
> **Given:** at 20 °C, the vapor pressure of acetone (CH₃COCH₃) is about 180 mm Hg and that of water about 18 mm Hg. **Asked:** which liquid has stronger IMFs, and which has the higher normal boiling point?
>
> **Answer:** water. Lower vapor pressure at the same temperature means fewer molecules have enough energy to escape the liquid, so the attractions holding them are stronger (water hydrogen bonds; acetone, with no O–H bond, cannot hydrogen bond with itself). Water also has the higher normal boiling point, because it must be heated further before its vapor pressure reaches 1 atm. **Check:** acetone boils at 56 °C and water at 100 °C. ✓

> [!warn] Common confusions
> - **"Vapor pressure depends on the amount of liquid."** It depends only on the substance and the temperature, as long as some liquid remains.
> - **"High melting point means ionic."** Network solids and many metals melt even higher. Use conductivity to tell them apart.
> - **"Graphite does not conduct because it is a network solid."** Graphite is the exception: delocalized electrons move within its layers.

??? Why does SiO₂ melt at a much higher temperature than CO₂?
: SiO₂ is a covalent network solid, so melting requires breaking strong Si–O covalent bonds. Solid CO₂ is made of separate nonpolar molecules held only by dispersion forces, which take little energy to overcome.

??? At 25 °C, liquid A has a vapor pressure of 100 mm Hg and liquid B of 400 mm Hg. Which has the higher normal boiling point?
: Liquid A. Its lower vapor pressure shows stronger IMFs, so it must be heated further before its vapor pressure reaches 760 mm Hg.

## 3.3 Solids, Liquids, and Gases

**Why it matters.** The three phases differ not in their particles but in how far apart those particles are, how ordered they are and how freely they move. Particle drawings of each phase are a common exam task, and they explain properties directly: gases are compressible because their particles are far apart; liquids are not, because their particles already touch.

!fig ap-chem/phases-particles.svg | Solids and liquids have particles in contact; gases have particles far apart. The difference between solid and liquid is order and freedom of motion, not spacing. || Three boxes: a regular grid of touching particles for a solid, a disordered cluster of touching particles at the bottom of the box for a liquid, and a few widely spaced particles with motion arrows for a gas. || 460x212 || Original diagram by PolyFive.

| Phase | Spacing | Order | Motion | Shape and volume |
|---|---|---|---|---|
| Solid | Particles touching | Fixed positions; crystalline solids are ordered | Vibrate in place | Definite shape and volume |
| Liquid | Particles touching (slightly farther on average) | No long-range order | Move past one another | Definite volume; takes the container's shape |
| Gas | Particles far apart | None | Fast, random, straight-line motion between collisions | Fills the whole container |

**Crystalline and amorphous solids.** A *crystalline* solid has particles in a regular, repeating arrangement (salt, quartz, ice), so it melts sharply at one temperature. An *amorphous* solid (glass, many plastics) has particles fixed in place but without long-range order, so it softens gradually over a range of temperatures as different regions loosen at different temperatures.

**Solid and liquid volumes are similar.** Melting usually changes volume by only a few percent, because the particles stay in contact; they just gain the freedom to move past each other. Water is a famous exception: hydrogen bonds hold ice in an open hexagonal network, so ice is less dense than liquid water and floats. Boiling, by contrast, expands the volume enormously.

> [!example] How much space is empty in a gas?
> **Given:** 1.00 mol of water (18.02 g). Liquid water at 100 °C has a density of about 0.958 g/mL. **Asked:** compare the volume of 1.00 mol of liquid water and of steam at 100 °C and 1.00 atm.
>
> **Method:** liquid volume from density; gas volume from the ideal gas law (topic 3.4) with T in kelvins.
> $$ V_{\text{liquid}} & = \frac{18.02\ \text{g}}{0.958\ \text{g/mL}} = 18.8\ \text{mL}
> $$ V_{\text{gas}} & = \frac{nRT}{P} = \frac{(1.00\ \text{mol})(0.08206\ \text{L·atm/(mol·K)})(373.15\ \text{K})}{1.00\ \text{atm}} = 30.6\ \text{L}
>
> **Answer:** about 18.8 mL of liquid becomes 30.6 L of steam, roughly 1,600 times larger (three significant figures in each volume). **Check:** the molecules themselves are no bigger in the gas, so more than 99.9% of the gas volume is empty space. This is why the ideal gas model can treat particle volume as negligible. ✓

> [!warn] Common confusions
> - **Drawing a liquid with particles spread out.** Liquid particles touch; draw them packed but disordered, filling the bottom of the container.
> - **"Particles in a solid do not move."** They vibrate about fixed positions.
> - **"Gas particles are bigger when heated."** They move faster; the particles themselves do not expand.

??? Why does glass soften over a range of temperatures instead of melting sharply?
: Glass is amorphous: its particles lack long-range order, so the attractions vary from place to place and different regions loosen at different temperatures.

??? Why are gases easily compressed while liquids are not?
: Gas particles are far apart, so pushing them closer only removes empty space. Liquid particles are already in contact, and squeezing them closer meets strong repulsion.

## 3.4 Ideal Gas Law

**Why it matters.** Because gas particles are far apart and IMFs between them are negligible under ordinary conditions, all gases obey the same relationship among pressure, volume, temperature and moles, whatever the gas. That makes gases the easiest substances to count: a measured pressure, volume and temperature give the number of moles directly, which links gases to stoichiometry (Unit 4) and equilibrium (Unit 7).

**The ideal gas law.**
$$ PV = nRT
where P is pressure, V volume, n moles, T absolute temperature (kelvins) and R the gas constant. Use the value of R whose units match the data:
$$ R = 0.08206\ \text{L·atm/(mol·K)} = 8.314\ \text{J/(mol·K)} = 62.36\ \text{L·torr/(mol·K)}

**Units.** Pressure: 1 atm = 760 mm Hg = 760 torr = 101.325 kPa. Temperature: T(K) = T(°C) + 273.15. Always convert Celsius to kelvins before using a gas law: gas behavior depends on absolute temperature, and a Celsius value can be zero or negative.

**Relationships at a glance.** Holding two variables constant shows the direct and inverse proportions.
- P and V at constant n and T: inverse (doubling P halves V). This is Boyle's law, P₁V₁ = P₂V₂.
- V and T at constant n and P: direct (doubling the kelvin temperature doubles V). This is Charles's law.
- P and T at constant n and V: direct.
- V or P and n: direct (equal volumes of gases at the same T and P contain equal numbers of moles, Avogadro's law).

!fig ap-chem/gas-law-graphs.svg | Three graphs you should recognize from the ideal gas law. Only kelvin temperature gives a line through the origin. || Three small graphs: pressure versus volume as a falling curve, volume versus kelvin temperature as a straight line through the origin, and pressure versus moles as a straight line through the origin. || 480x254 || Original diagram by PolyFive.

**Combined form.** For a fixed amount of gas whose conditions change:
$$ \frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}

**Molar mass and density.** Since n = m/M, the ideal gas law can be rearranged to find the molar mass of an unknown gas from its density d = m/V:
$$ M = \frac{dRT}{P}

**Dalton's law of partial pressures.** In a mixture of gases that do not react, each gas behaves as if it were alone, and the partial pressures add:
$$ P_{\text{total}} = P_A + P_B + P_C + \cdots
Because pressure is proportional to moles at constant V and T, each gas's share of the pressure equals its share of the moles:
$$ P_A = X_A \times P_{\text{total}} \qquad X_A = \frac{n_A}{n_{\text{total}}}

!fig ap-chem/partial-pressure.svg | Each gas contributes pressure in proportion to its mole fraction. || A container with six nitrogen molecules, three oxygen molecules and one argon atom; bars show mole fractions 0.6, 0.3 and 0.1 and partial pressures 1.20, 0.60 and 0.20 atm at a total of 2.00 atm. || 500x212 || Original diagram by PolyFive.

**Molar volume.** At 0 °C (273.15 K) and 1 atm, one mole of any ideal gas occupies 22.4 L. This shortcut applies only at exactly those conditions; otherwise use PV = nRT.

> [!example] Moles and mass of a gas sample
> **Given:** a 5.00 L tank of O₂ at 25.0 °C and 1.50 atm. **Asked:** moles and mass of O₂.
>
> **Method:** convert T to kelvins, solve PV = nRT for n, then multiply by M(O₂) = 32.00 g/mol.
> $$ T & = 25.0 + 273.15 = 298.2\ \text{K}
> $$ n & = \frac{PV}{RT} = \frac{(1.50\ \text{atm})(5.00\ \text{L})}{(0.08206\ \text{L·atm/(mol·K)})(298.2\ \text{K})} = 0.3065\ \text{mol}
> $$ m & = 0.3065\ \text{mol} \times 32.00\ \text{g/mol} = 9.81\ \text{g}
>
> **Answer:** 0.307 mol, 9.81 g of O₂ (three significant figures, set by 1.50 atm and 5.00 L). **Check:** at about 1 atm and room temperature a mole of gas fills roughly 24 L; 5.00 L at 1.5 atm is equivalent to 7.5 L at 1 atm, about 0.3 mol. ✓

> [!example] Changing conditions
> **Given:** a balloon holds 2.50 L of helium at 25 °C and 1.00 atm. It rises to where the pressure is 0.800 atm and the temperature is −10 °C. **Asked:** the new volume.
>
> **Method:** n is constant, so use the combined form. Convert both temperatures to kelvins.
> $$ V_2 & = V_1 \times \frac{P_1}{P_2} \times \frac{T_2}{T_1}
> $$ & = 2.50\ \text{L} \times \frac{1.00\ \text{atm}}{0.800\ \text{atm}} \times \frac{263.15\ \text{K}}{298.15\ \text{K}} = 2.76\ \text{L}
>
> **Answer:** 2.76 L. **Check:** lower pressure expands the balloon (by a factor of 1.25), lower temperature shrinks it (by a factor of 0.883); the net change is a modest expansion. Arrange each ratio so it moves V in the direction physics predicts. ✓

> [!example] Identifying a gas from its density
> **Given:** an unknown diatomic gas has a density of 1.25 g/L at 0 °C and 1.00 atm. **Asked:** its molar mass and a likely identity.
> $$ M = \frac{dRT}{P} = \frac{(1.25\ \text{g/L})(0.08206\ \text{L·atm/(mol·K)})(273.15\ \text{K})}{1.00\ \text{atm}} = 28.0\ \text{g/mol}
>
> **Answer:** 28.0 g/mol; N₂ (28.02 g/mol) or CO (28.01 g/mol) fits. **Check:** the units cancel to g/mol, and at 0 °C and 1 atm, M = d × 22.4 L/mol = 28.0 g/mol. ✓

> [!example] Gas collected over water
> **Given:** 245 mL of O₂ is collected over water at 25.0 °C. The total pressure is 755 mm Hg, and the vapor pressure of water at 25.0 °C is 23.8 mm Hg. **Asked:** moles of O₂.
>
> **Method:** the collected gas is a mixture of O₂ and water vapor; Dalton's law gives the O₂ partial pressure. Convert to atm and liters.
> $$ P_{\ce{O2}} & = 755 - 23.8 = 731\ \text{mm Hg} \times \frac{1\ \text{atm}}{760\ \text{mm Hg}} = 0.962\ \text{atm}
> $$ n_{\ce{O2}} & = \frac{(0.962\ \text{atm})(0.245\ \text{L})}{(0.08206\ \text{L·atm/(mol·K)})(298.2\ \text{K})} = 9.63 \times 10^{-3}\ \text{mol}
>
> **Answer:** 9.63 × 10⁻³ mol O₂. **Check:** forgetting to subtract the water vapor would overestimate n by about 3%. Using the total pressure is the most common error on this kind of question. ✓

> [!example] Partial pressures from masses
> **Given:** 4.00 g of He and 16.0 g of O₂ in one container at a total pressure of 3.00 atm. **Asked:** the partial pressure of each gas.
> $$ n_{\ce{He}} & = \frac{4.00\ \text{g}}{4.003\ \text{g/mol}} = 0.999\ \text{mol} \qquad n_{\ce{O2}} = \frac{16.0\ \text{g}}{32.00\ \text{g/mol}} = 0.500\ \text{mol}
> $$ X_{\ce{He}} & = \frac{0.999}{1.499} = 0.667
> $$ P_{\ce{He}} & = 0.667 \times 3.00\ \text{atm} = 2.00\ \text{atm} \qquad P_{\ce{O2}} = 3.00 - 2.00 = 1.00\ \text{atm}
>
> **Answer:** P(He) = 2.00 atm and P(O₂) = 1.00 atm. **Check:** there are twice as many moles of helium, so helium supplies twice the pressure, even though the oxygen has four times the mass. Partial pressure follows moles, not mass. ✓

> [!warn] Common confusions
> - **Celsius in a gas law.** Doubling from 10 °C to 20 °C does not double the volume; 283 K to 293 K is a 3.5% increase.
> - **Mass instead of moles.** Equal masses of different gases do not exert equal pressures; equal moles do.
> - **Mismatched units.** With R = 0.08206, pressure must be in atm and volume in liters.
> - **Using 22.4 L/mol at room temperature.** It is correct only at 0 °C and 1 atm.

> [!tip] Exam angle
> Gas questions often hide one step: converting °C to K, subtracting water vapor pressure, or turning mass into moles. FRQs also ask for a qualitative prediction ("if the temperature were doubled in kelvins at constant volume, what happens to the pressure?"). Answer with the proportion and its reason from PV = nRT.

??? A rigid container of gas is heated from 300 K to 450 K. By what factor does the pressure change?
: At constant n and V, P is proportional to T, so the pressure increases by a factor of 450/300 = 1.5.

??? A mixture is 25% Ar by moles at a total pressure of 2.0 atm. What is the partial pressure of Ar?
: P(Ar) = X × P(total) = 0.25 × 2.0 atm = 0.50 atm.

## 3.5 Kinetic Molecular Theory

**Why it matters.** The ideal gas law describes *what* gases do; kinetic molecular theory (KMT) explains *why*. It pictures a gas as tiny particles in constant motion and links temperature, which you can measure, to the energy of those particles, which you cannot see.

**The postulates of KMT.**
1. Gas particles are so small compared with the distances between them that their own volume is negligible.
2. They move constantly, randomly and in straight lines between collisions.
3. Collisions with each other and with the walls are elastic: no kinetic energy is lost overall.
4. There are no attractive or repulsive forces between particles except during collisions.
5. The average kinetic energy of the particles is proportional to the absolute (kelvin) temperature.

**Pressure** is the result of particles colliding with the container walls. More collisions per second, or harder collisions, mean higher pressure. KMT explains every gas law: heating a rigid container makes particles move faster, so they hit the walls more often and harder (P rises with T); adding particles at constant T and V increases the collision rate (P rises with n).

**Kinetic energy and speed.** For one particle,
$$ KE = \tfrac{1}{2}mv^2
At the same temperature, all gases have the same *average* kinetic energy. A lighter particle must therefore move faster on average. Particles in any sample have a range of speeds, described by the Maxwell–Boltzmann distribution.

!fig ap-chem/mb-temperature.svg | Raising the temperature shifts the speed distribution to higher speeds and spreads it out. The area under each curve, representing all the molecules, stays the same. || Two Maxwell–Boltzmann curves for nitrogen. The 300 K curve is tall and narrow, peaking near 420 m/s; the 1000 K curve is lower and broader, peaking near 770 m/s. || 460x300 || Original diagram by PolyFive; curves computed from the Maxwell speed distribution.

!fig ap-chem/mb-mass.svg | At one temperature, lighter gases have broader distributions at higher speeds, because the same average kinetic energy requires a higher speed when the mass is smaller. || Three Maxwell–Boltzmann curves at 300 K: carbon dioxide narrowest at low speed, nitrogen in between, and helium broad and extending to the highest speeds. || 460x300 || Original diagram by PolyFive; curves computed from the Maxwell speed distribution.

**Reading Maxwell–Boltzmann graphs.** The peak is the most probable speed. A higher temperature moves the peak right and lowers it (the area must stay constant because the number of molecules has not changed). A smaller molar mass does the same at a fixed temperature. The fraction of molecules above a given speed, the area under the tail, grows with temperature, an idea that returns in Unit 5 to explain why reactions go faster when heated.

> [!example] Comparing two gases at the same temperature
> **Given:** He (4.00 g/mol) and Ar (39.95 g/mol) at 300 K. **Asked:** compare their average kinetic energies and average speeds.
>
> **Method:** same T → same average KE. Set ½m₁v₁² = ½m₂v₂², so the speed ratio is the square root of the inverse mass ratio.
> $$ \frac{v_{\ce{He}}}{v_{\ce{Ar}}} = \sqrt{\frac{m_{\ce{Ar}}}{m_{\ce{He}}}} = \sqrt{\frac{39.95}{4.00}} = 3.16
>
> **Answer:** the average kinetic energies are equal; helium atoms move about 3.16 times faster on average (comparing root-mean-square speeds). **Check:** helium has a tenth of the mass, so it needs about √10 ≈ 3.2 times the speed for the same energy. ✓

> [!example] What does "doubling the temperature" mean?
> **Given:** a gas is heated from 25 °C to 50 °C. **Asked:** by what factor does the average kinetic energy change?
> $$ \frac{KE_2}{KE_1} = \frac{T_2}{T_1} = \frac{323.15\ \text{K}}{298.15\ \text{K}} = 1.084
>
> **Answer:** it increases by about 8.4%, not by a factor of 2. **Check:** average KE is proportional to kelvin temperature, and 50 °C is not twice as hot as 25 °C on an absolute scale. ✓

> [!warn] Common confusions
> - **"Heavier gases have more kinetic energy."** At the same temperature, all gases have the same average KE; heavier particles move more slowly.
> - **"All particles in a sample move at the same speed."** There is a distribution; temperature fixes only the average KE.
> - **"A higher temperature makes the peak taller."** The peak gets lower and shifts right, because the same number of particles spreads over a wider range of speeds.

??? Two flasks at 25 °C contain CH₄ and SO₂. Compare their average kinetic energies and average speeds.
: Their average kinetic energies are equal because the temperatures are equal. CH₄ (16 g/mol) moves faster on average than SO₂ (64 g/mol), by about a factor of √4 = 2.

??? Using KMT, explain why the pressure of a gas in a rigid container increases when it is heated.
: Heating raises the average kinetic energy, so particles move faster. They collide with the walls more often and with more force, which increases the pressure.

## 3.6 Deviation from Ideal Gas Law

**Why it matters.** The ideal gas law works because two KMT assumptions are nearly true: particles have negligible volume and do not attract each other. Real particles do take up space and do attract each other. Knowing when those assumptions fail tells you when PV = nRT will give wrong answers, and the direction of the error.

**Two causes of deviation.**
- **Attractions between particles.** Near the condensation point (low temperature, or high pressure that pushes particles together), attractions pull particles toward each other as they approach a wall. They hit the wall less often and less forcefully, so the measured pressure is *lower* than the ideal value. Gases with stronger IMFs (polar molecules such as NH₃ and H₂O, or large molecules) show this most.
- **Volume of the particles.** At very high pressure, particles are packed so closely that their own volume is a significant fraction of the container. The free space they move in is smaller than V, so the measured volume (or pressure) is *larger* than the ideal value predicts.

!fig ap-chem/real-gas.svg | Deviation from ideal behavior. Attractions make PV/nRT dip below 1 at moderate pressure; at high pressure, particle volume makes it rise above 1. Shapes are illustrative. || Graph of PV over nRT versus pressure. An ideal gas is a horizontal line at 1; one real gas dips below 1 before rising above it, and another rises steadily above 1. || 460x296 || Original diagram by PolyFive; qualitative.

**Conditions for ideal behavior.** Real gases behave most ideally at **high temperature** (particles move too fast for attractions to matter) and **low pressure** (particles far apart, so their volume is negligible). Small, nonpolar particles with weak IMFs (He, H₂, Ne) are the most ideal.

> [!example] Which gas deviates more?
> **Given:** samples of He and NH₃ at the same temperature and pressure (25 °C, 10 atm). **Asked:** which deviates more from ideal behavior, and in which direction?
>
> **Answer:** NH₃. It is polar and hydrogen bonds, so attractions between molecules are much stronger than the weak dispersion forces between He atoms. These attractions reduce the force and frequency of wall collisions, so the measured pressure of NH₃ is *less* than PV = nRT predicts. **Check:** at 10 atm the particle-volume effect is small for both gases, so attractions decide. ✓

> [!example] Predicting the conditions
> **Given:** a sample of CO₂. **Asked:** which set of conditions gives the most ideal behavior: (a) 200 K and 50 atm, (b) 500 K and 1 atm, (c) 200 K and 1 atm?
>
> **Answer:** (b). High temperature makes attractions less significant compared with the particles' kinetic energy, and low pressure keeps the particles far apart so their volume is negligible. **Check:** (a) has both problems, and (c) has a low temperature near CO₂'s condensation conditions. ✓

> [!warn] Common confusions
> - **"Real gases always have higher pressure than ideal."** Attractions make the pressure *lower*; only particle volume at very high pressure makes it higher.
> - **"Low temperature makes gases ideal because particles slow down."** It is the opposite: slow particles feel attractions more.

??? Why does a real gas at high pressure occupy more volume than the ideal gas law predicts?
: The particles' own volume becomes a significant part of the container volume. The ideal law assumes particles have no volume, so it underestimates the volume needed.

??? Which is more likely to behave ideally at 1 atm and 300 K: Ne or SO₂? Explain.
: Ne. It is a small, nonpolar atom with weak dispersion forces, while SO₂ is a larger polar molecule with stronger attractions that reduce its pressure below the ideal value.

## 3.7 Solutions and Mixtures

**Why it matters.** Most chemistry, in the lab and in the body, happens in solution. Molarity is the unit that connects a volume you can pour to a number of moles you can react, and it appears in every later unit: titrations, rate laws, equilibrium constants and pH.

**Mixtures.** A *solution* is a homogeneous mixture: its composition is uniform at the particle level, and its particles are individual ions or molecules mixed with the solvent. A *heterogeneous* mixture (sand in water) has visibly different regions. The component present in the largest amount is usually the *solvent*; the others are *solutes*. Solutions can be liquids (salt water), gases (air) or solids (brass).

**Molarity.**
$$ M = \frac{\text{moles of solute}}{\text{liters of solution}}
Note *liters of solution*, not liters of solvent. To make 1.00 L of a 1.00 M solution, dissolve 1.00 mol of solute and then add water until the total volume reaches 1.00 L in a volumetric flask.

**Ion concentrations.** A strong electrolyte dissociates completely, so the concentration of each ion depends on the formula. 0.20 M CaCl₂ gives [Ca²⁺] = 0.20 M and [Cl⁻] = 0.40 M.

**Dilution.** Adding solvent does not change the moles of solute, so
$$ M_1V_1 = M_2V_2

> [!example] Making a solution
> **Given:** 5.85 g of NaCl (58.44 g/mol) is dissolved in water and diluted to 250.0 mL. **Asked:** the molarity.
> $$ n & = \frac{5.85\ \text{g}}{58.44\ \text{g/mol}} = 0.1001\ \text{mol}
> $$ M & = \frac{0.1001\ \text{mol}}{0.2500\ \text{L}} = 0.400\ \text{M}
>
> **Answer:** 0.400 M NaCl (three significant figures, set by 5.85 g). **Check:** a tenth of a mole in a quarter liter is 0.4 mol per liter. ✓

> [!example] Diluting a stock solution
> **Given:** 6.00 M HCl stock. **Asked:** the volume of stock needed to make 500.0 mL of 0.150 M HCl, and how to prepare it.
> $$ V_1 = \frac{M_2V_2}{M_1} = \frac{(0.150\ \text{M})(500.0\ \text{mL})}{6.00\ \text{M}} = 12.5\ \text{mL}
>
> **Answer:** measure 12.5 mL of the stock with a pipet or buret, add it to a 500-mL volumetric flask partly filled with water, and dilute to the mark. **Check:** the dilution factor is 6.00/0.150 = 40, and 500.0/40 = 12.5 mL. (Adding acid to water, not water to acid, is the safe order.) ✓

> [!example] Number of ions in a solution
> **Given:** 25.0 mL of 0.120 M Al₂(SO₄)₃. **Asked:** moles of sulfate ions.
> $$ n_{\ce{SO4^2-}} = 0.0250\ \text{L} \times 0.120\ \frac{\text{mol}}{\text{L}} \times \frac{3\ \text{mol }\ce{SO4^2-}}{1\ \text{mol Al2(SO4)3}} = 9.00 \times 10^{-3}\ \text{mol}
>
> **Answer:** 9.00 × 10⁻³ mol SO₄²⁻. **Check:** each formula unit releases 3 sulfate ions, so the sulfate amount is three times the 3.00 × 10⁻³ mol of salt. ✓

> [!warn] Common confusions
> - **Liters of solvent instead of solution.** Dissolving 1 mol in 1 L of water does not give exactly 1 M, because the final volume is not exactly 1 L.
> - **Ignoring the formula.** 0.10 M Na₂SO₄ contains 0.20 M Na⁺ ions.
> - **Dilution changes moles.** It changes only the volume and concentration.

??? What is [NO₃⁻] in 0.050 M Mg(NO₃)₂?
: 0.10 M. Each Mg(NO₃)₂ releases two nitrate ions.

??? 10.0 mL of 2.00 M NaOH is diluted to 100.0 mL. What is the new concentration?
: M₂ = (2.00 M)(10.0 mL)/(100.0 mL) = 0.200 M.

## 3.8 Representations of Solutions

**Why it matters.** The exam asks you to draw and judge particle diagrams of solutions. A correct diagram shows the right particles (ions or intact molecules), in the right ratio, with the solvent oriented in a way that reflects the forces between them.

!fig ap-chem/solution-particles.svg | A correct particle view shows dissociated ions surrounded by oriented water molecules for an ionic solute, and intact molecules for a molecular solute. || Left: sodium and chloride ions in water, with water oxygens facing a sodium ion and water hydrogens facing a chloride ion. Right: intact sucrose molecules with no ions. || 440x258 || Original diagram by PolyFive.

**Rules for drawing solutions.**
- **Ionic solutes** are drawn as separate ions, in the ratio of the formula: K₂SO₄(aq) shows two K⁺ for every SO₄²⁻, and the sulfate stays together as one polyatomic ion.
- **Molecular solutes** (sugar, ethanol) stay as intact molecules; they do not break into atoms.
- **Water orientation** reflects ion–dipole forces: the partially negative O end points toward cations, and the partially positive H ends point toward anions.
- **Concentration** is shown by the number of solute particles per volume: a diagram of a more concentrated solution has more solute particles in the same box.

> [!example] Judging a particle diagram
> **Given:** a student draws 0.10 M MgCl₂(aq) as Mg²⁺ ions each surrounded by water molecules with their H atoms pointing toward the ion, with one Cl⁻ for each Mg²⁺. **Asked:** identify two errors.
>
> **Answer:** (1) The ratio is wrong: MgCl₂ releases two Cl⁻ for each Mg²⁺. (2) The water orientation around Mg²⁺ is wrong: the partially negative oxygen end should face the cation, because opposite charges attract. **Check:** both corrections follow from the formula and from Coulomb's law. ✓

> [!example] Comparing two diagrams
> **Given:** box A shows 4 Na⁺ and 4 Cl⁻; box B, of the same volume, shows 3 Ca²⁺ and 6 Cl⁻. **Asked:** which solution has the higher concentration of chloride ions, and which has the higher concentration of the salt?
>
> **Answer:** B has more chloride ions (6 versus 4) in the same volume, so [Cl⁻] is higher in B. A has more formula units of salt (4 versus 3), so the salt concentration is higher in A. **Check:** this is why questions must say whether they mean the concentration of the salt or of one ion. ✓

??? How should water molecules be drawn around a dissolved F⁻ ion?
: With their partially positive hydrogen atoms pointing toward the F⁻ ion.

??? A diagram of C₆H₁₂O₆(aq) shows separate C, H and O atoms. What is wrong?
: Glucose is a molecular solute; it dissolves as intact molecules and does not break into atoms or ions.

## 3.9 Separation of Solutions and Mixtures

**Why it matters.** Chemists separate mixtures to purify products and to identify unknowns. Every separation exploits a difference between components: size (filtration), boiling point (distillation) or the strength of attraction to two different phases (chromatography). Each of those differences comes back to IMFs.

**Filtration** separates a solid from a liquid by particle size. It cannot separate a solution: dissolved ions and molecules pass through the filter with the solvent.

**Chromatography.** A mixture is carried by a *mobile phase* (a solvent or gas) across a *stationary phase* (paper, a coated plate or a packed column). Each component is attracted to both phases. A component more strongly attracted to the mobile phase travels farther or faster; one more strongly attracted to the stationary phase lags behind.
$$ R_f = \frac{\text{distance traveled by the component}}{\text{distance traveled by the solvent front}}
\(R_f\) is always between 0 and 1. In paper and thin-layer chromatography, the stationary phase (cellulose or silica) is very polar, so with a less polar solvent, more polar components have *smaller* \(R_f\) values. In column chromatography, the components leave the column at different times and are collected in separate fractions.

!fig ap-chem/chromatography.svg | Paper chromatography separates a mixture by how strongly each component is attracted to the paper versus the solvent. || A paper strip with a solvent front near the top and an origin line near the bottom. Mixture A separates into two spots, at Rf values of 0.78 and 0.32; dye B gives one spot level with A's upper spot. || 470x282 || Original diagram by PolyFive; hypothetical data.

**Distillation** separates liquids by differences in volatility. Heating the mixture vaporizes the component with weaker IMFs (higher vapor pressure) first; the vapor passes into a condenser, liquefies and is collected. Distillation separates a solution (salt from water, or ethanol from water), which filtration cannot.

!fig ap-chem/distillation.svg | Distillation separates liquids by boiling point: the component with weaker IMFs vaporizes first and is collected after condensing. || A heated flask containing a liquid mixture, with a thermometer, connected by a water-cooled condenser to a collecting flask containing the distillate. || 490x240 || Original diagram by PolyFive.

> [!example] Calculating and interpreting retention factors
> **Given:** on a paper chromatogram, the solvent front travels 164 mm. Mixture A gives spots at 128 mm and 52 mm; pure dye B gives one spot at 128 mm. The solvent is less polar than the paper. **Asked:** the \(R_f\) values and what they show.
> $$ R_{f,\text{upper}} = \frac{128\ \text{mm}}{164\ \text{mm}} = 0.780 \qquad R_{f,\text{lower}} = \frac{52\ \text{mm}}{164\ \text{mm}} = 0.32
>
> **Answer:** mixture A has at least two components. The upper one matches dye B (same \(R_f\) under the same conditions). The lower component is more strongly attracted to the polar paper, so it is the more polar of the two. **Check:** both values lie between 0 and 1. (52 mm has two significant figures, so its \(R_f\) has two.) ✓

> [!example] Choosing a separation method
> **Given:** three mixtures: (a) sand and salt water, (b) salt water, (c) two dyes in a solution. **Asked:** a method for each.
>
> **Answer:** (a) filtration removes the sand; the salt stays dissolved in the filtrate. (b) distillation: water vaporizes and condenses, leaving the nonvolatile salt behind. (c) chromatography, because the two dyes differ in their attraction to the stationary and mobile phases. **Check:** filtration alone would leave (b) and (c) unchanged, because their components are dissolved. ✓

> [!warn] Common confusions
> - **"Filtration can remove dissolved salt."** Dissolved particles pass through filter paper.
> - **"A high \(R_f\) means a component is heavier."** \(R_f\) reflects the balance of attractions to the two phases, not mass.
> - **"Distillation collects the higher-boiling liquid first."** The more volatile (lower-boiling) component distills first.

??? In thin-layer chromatography on polar silica with a nonpolar solvent, which travels farther: a nonpolar hydrocarbon or a polar alcohol?
: The nonpolar hydrocarbon. It is weakly attracted to the polar silica and more attracted to the nonpolar solvent, so it moves farther (higher \(R_f\)).

??? Why can distillation separate ethanol from water?
: Ethanol has weaker IMFs and a lower boiling point than water, so it vaporizes preferentially and can be condensed and collected separately.

## 3.10 Solubility

**Why it matters.** Why does oil float on water instead of mixing? Why does salt dissolve in water but not in gasoline? Solubility follows one principle, "like dissolves like," and the explanation behind the slogan is about which attractions are broken and which are formed.

**Dissolving as an exchange of attractions.** To dissolve, solute particles must separate from each other, solvent particles must separate to make room, and new solute–solvent attractions form. A solute dissolves well when the new attractions are comparable in strength to the ones that were broken.
- **Polar and ionic solutes dissolve in polar solvents.** Water forms ion–dipole attractions with Na⁺ and Cl⁻, or hydrogen bonds with sugar, strong enough to replace the attractions in the solute.
- **Nonpolar solutes dissolve in nonpolar solvents.** Hexane and oil mix freely; both have only dispersion forces.
- **Polar and nonpolar substances do not mix well.** For oil to dissolve in water, water would have to give up its hydrogen bonds in exchange for weak dispersion forces with the oil. The water molecules stay attracted to each other, and the oil is pushed out.

**Molecules with both parts.** Many molecules have a polar end and a nonpolar end. In the alcohols, a longer hydrocarbon chain makes the molecule less soluble in water: methanol and ethanol mix with water in all proportions, but 1-hexanol dissolves only slightly, because most of the molecule cannot hydrogen bond with water. Soaps exploit this: the ionic head dissolves in water, and the long nonpolar tail dissolves in grease.

> [!example] Predicting solubility
> **Given:** I₂, KBr and CH₃OH; solvents water and hexane (C₆H₁₄). **Asked:** which solvent dissolves each solute better?
>
> **Answer:** I₂ is nonpolar, so it dissolves better in hexane; both have only dispersion forces, which can replace each other. KBr is ionic, so it dissolves better in water, whose ion–dipole attractions to K⁺ and Br⁻ compensate for breaking the lattice. CH₃OH is polar and hydrogen bonds, so it dissolves better in (in fact, mixes completely with) water. **Check:** each answer pairs a solute with the solvent offering similar attractions. ✓

> [!example] Explaining a solubility trend
> **Given:** solubility in water at 20 °C: 1-butanol about 7 g per 100 mL; 1-pentanol about 2 g per 100 mL. **Asked:** explain the trend.
>
> **Answer:** both molecules have one O–H group that hydrogen bonds with water. 1-Pentanol has a longer nonpolar chain, so a larger part of the molecule interacts with water only through weak dispersion forces, and dissolving it disrupts more water–water hydrogen bonds than its single O–H group replaces. Its solubility is therefore lower. **Check:** the explanation compares the attractions formed with those broken, which is the key AP-style justification. ✓

> [!warn] Common confusions
> - **"Like dissolves like" as a full answer.** The exam expects the forces: name the attractions between solute and solvent and compare them with those broken.
> - **"Ionic compounds dissolve in any liquid."** Only in polar solvents that can form strong ion–dipole attractions.

??? Why is ethanol (CH₃CH₂OH) miscible with water, while ethane (CH₃CH₃) is almost insoluble?
: Ethanol's O–H group forms hydrogen bonds with water, replacing the water–water hydrogen bonds broken to make room. Ethane is nonpolar and can form only weak dispersion attractions with water.

??? Which is more soluble in hexane: NaCl or C₈H₁₈?
: C₈H₁₈ (octane). It is nonpolar like hexane; NaCl is ionic and cannot form attractions with hexane strong enough to break its lattice.

## 3.11 Spectroscopy and the Electromagnetic Spectrum

**Why it matters.** Light is one of chemistry's best tools for studying molecules without touching them. Different regions of the electromagnetic spectrum carry photons of different energies, and each region excites a different kind of motion in molecules. Infrared spectra identify bonds, UV–visible spectra measure concentrations, and microwaves heat food by making water molecules rotate.

!fig ap-chem/em-spectrum.svg | Each region of the spectrum carries photons with enough energy for a particular kind of transition. || A band divided into microwave, infrared, visible and ultraviolet regions, labeled rotation, vibration, electronic and electronic, with an arrow showing increasing frequency and photon energy toward the ultraviolet. || 440x186 || Original diagram by PolyFive.

| Region | Photon energy | Transition caused | Example |
|---|---|---|---|
| Microwave | Lowest of the three | Molecular rotation | Microwave ovens make water molecules rotate, heating food |
| Infrared (IR) | Intermediate | Molecular vibration: bonds stretch and bend | IR spectra identify bonds such as O–H and C=O |
| Ultraviolet–visible (UV–vis) | Highest | Electronic transitions: electrons move to higher energy levels | Colored solutions absorb visible light; UV light can break bonds |

**Quantized energy.** A molecule absorbs a photon only if the photon's energy matches the difference between two of its allowed energy levels. Because each substance has its own set of levels, its absorption pattern is a fingerprint.

!fig ap-chem/energy-levels.svg | Absorption and emission both involve photons whose energy equals the gap between two levels. || Energy-level diagram with levels n = 1 to 4: an upward arrow for absorption from n = 1 to n = 2 and a downward arrow for emission from n = 4 to n = 1. || 440x270 || Original diagram by PolyFive.

> [!example] Matching radiation to a transition
> **Given:** three observations: (a) a sample absorbs at a wavelength that makes its C=O bond stretch; (b) a solution looks blue; (c) a gas absorbs photons that change how fast its molecules spin. **Asked:** the region of the spectrum in each.
>
> **Answer:** (a) infrared, which causes vibrations. (b) visible, an electronic transition. The solution absorbs orange-red light and transmits blue. (c) microwave, which causes rotations. **Check:** the order of energies (microwave < IR < UV–vis) matches the order of transitions (rotation < vibration < electronic). ✓

> [!warn] Common confusions
> - **"Infrared light breaks bonds."** IR photons make bonds vibrate; breaking bonds generally requires UV photons.
> - **"A blue solution absorbs blue light."** It *transmits* blue and absorbs the complementary color, orange-red.

??? Which type of radiation causes electrons to move to higher energy levels?
: Ultraviolet and visible radiation.

??? Why do microwave ovens heat food that contains water?
: Microwave photons cause polar water molecules to rotate faster; collisions transfer this energy to the rest of the food as heat.

## 3.12 Properties of Photons

**Why it matters.** Light behaves as a stream of particles (photons) whose energy depends on frequency, not on brightness. When an atom or molecule absorbs a photon, its energy rises by exactly the photon's energy; when it emits one, its energy falls by the same amount. These two equations let you connect a measured wavelength to an energy change, and calculate which wavelengths can break a given bond.

**Photon equations.**
$$ E = h\nu \qquad c = \lambda\nu
where h = 6.626 × 10⁻³⁴ J·s (Planck's constant), ν is frequency (s⁻¹, or Hz), c = 2.998 × 10⁸ m/s and λ is wavelength in meters. Combining them, E = hc/λ: higher frequency or shorter wavelength means higher photon energy.

**Absorbed and emitted photons.** For an electronic transition, the photon's energy equals the gap between the two levels: E(photon) = ΔE(species). A larger gap means a higher-frequency, shorter-wavelength photon. The same bookkeeping applies to bond breaking: a photon can break a bond only if its energy per photon is at least the bond energy per bond.

**Background: the photoelectric effect.** Historical evidence for photons (not a separate CED topic in the current course): light ejects electrons from a metal only if each photon carries at least a minimum energy. Below that threshold frequency, no electrons are ejected however bright the light, because one photon interacts with one electron. Brighter light means more photons, not more energetic ones.

> [!example] Energy of a photon and of a mole of photons
> **Given:** green light with λ = 500. nm. **Asked:** the frequency, the energy of one photon and the energy of one mole of photons.
>
> **Method:** convert nm to m; ν = c/λ; E = hν; multiply by N_A for a mole.
> $$ \nu & = \frac{2.998 \times 10^{8}\ \text{m/s}}{5.00 \times 10^{-7}\ \text{m}} = 6.00 \times 10^{14}\ \text{s}^{-1}
> $$ E & = (6.626 \times 10^{-34}\ \text{J·s})(6.00 \times 10^{14}\ \text{s}^{-1}) = 3.97 \times 10^{-19}\ \text{J}
> $$ E_{\text{mol}} & = 3.97 \times 10^{-19}\ \text{J} \times 6.022 \times 10^{23}\ \text{mol}^{-1} = 2.39 \times 10^{5}\ \text{J/mol} = 239\ \text{kJ/mol}
>
> **Answer:** 6.00 × 10¹⁴ s⁻¹; 3.97 × 10⁻¹⁹ J per photon; 239 kJ/mol. **Check:** visible photons carry about 150–300 kJ/mol, comparable to the energy of weaker chemical bonds. ✓

> [!example] Wavelength able to break a bond
> **Given:** the Cl–Cl bond energy is 243 kJ/mol. **Asked:** the longest wavelength of light that can break one Cl–Cl bond.
>
> **Method:** energy per bond = energy per mole ÷ N_A; then λ = hc/E. The longest wavelength corresponds to the minimum energy.
> $$ E & = \frac{243 \times 10^{3}\ \text{J/mol}}{6.022 \times 10^{23}\ \text{mol}^{-1}} = 4.04 \times 10^{-19}\ \text{J}
> $$ \lambda & = \frac{hc}{E} = \frac{(6.626 \times 10^{-34}\ \text{J·s})(2.998 \times 10^{8}\ \text{m/s})}{4.04 \times 10^{-19}\ \text{J}} = 4.92 \times 10^{-7}\ \text{m} = 492\ \text{nm}
>
> **Answer:** 492 nm (blue-green light); shorter wavelengths also work. **Check:** a weaker bond would need less energy and a longer wavelength; this is why sunlight can split Cl₂ into atoms. ✓

> [!warn] Common confusions
> - **"Brighter light means higher-energy photons."** Intensity is the number of photons; energy per photon depends only on frequency.
> - **Forgetting to divide by N_A.** Bond energies are per mole; E = hν is per photon.
> - **Wavelength in nanometers in the equation.** Convert to meters (1 nm = 10⁻⁹ m).

??? Photon X has twice the wavelength of photon Y. Compare their energies.
: E is inversely proportional to λ, so photon X has half the energy of photon Y.

??? An atom emits a photon of wavelength 656 nm. How does the atom's energy change?
: It decreases by exactly the energy of the photon, E = hc/λ = 3.03 × 10⁻¹⁹ J.

## 3.13 Beer-Lambert Law

**Why it matters.** The deeper the color of a solution, the more light it absorbs. The Beer–Lambert law turns that observation into a measurement: shine light of one wavelength through a sample, measure how much is absorbed and read off the concentration. Spectrophotometry is one of the most common lab techniques on the AP exam.

**The law.**
$$ A = \varepsilon bc
where A is absorbance (unitless), ε the molar absorptivity (a constant for the substance at a given wavelength, in M⁻¹cm⁻¹), b the path length through the sample (usually 1.00 cm, the width of the cuvette) and c the molar concentration. At a fixed wavelength and path length, absorbance is directly proportional to concentration.

**Choosing the wavelength.** Set the spectrophotometer to \(\lambda_{\text{max}}\), the wavelength the sample absorbs most strongly. There, the absorbance changes most for a given change in concentration, so the measurement is most sensitive. The color absorbed is complementary to the color seen.

!fig ap-chem/absorbance-spectrum.svg | An absorbance spectrum shows which wavelength to use: λ_max, where absorbance is greatest. || Absorbance from 400 to 700 nm for a blue dye solution, with a single strong peak at about 630 nm. || 460x296 || Original diagram by PolyFive; hypothetical data.

**Calibration curves.** In practice, chemists measure the absorbance of several standard solutions of known concentration, plot A against c and fit a straight line through the origin. The slope is εb. The concentration of an unknown is then read from its absorbance.

!fig ap-chem/beer-calibration.svg | A calibration curve converts the absorbance of an unknown into its concentration. || Absorbance versus concentration for five standards on a straight line through the origin with slope 0.0169 per micromole per liter; an unknown with absorbance 0.420 corresponds to about 24.9 micromoles per liter. || 460x296 || Original diagram by PolyFive; hypothetical data.

> [!example] Concentration from a calibration curve
> **Given:** a calibration line A = 0.0169 c, with c in μmol/L, measured with a 1.00 cm cuvette. An unknown has A = 0.420. **Asked:** its concentration and the molar absorptivity.
> $$ c & = \frac{A}{0.0169\ \text{L/μmol}} = \frac{0.420}{0.0169} = 24.9\ \text{μmol/L} = 2.49 \times 10^{-5}\ \text{M}
> $$ \varepsilon & = \frac{\text{slope}}{b} = \frac{0.0169\ \text{L/μmol}}{1.00\ \text{cm}} = 1.69 \times 10^{4}\ \text{M}^{-1}\text{cm}^{-1}
>
> **Answer:** 24.9 μmol/L (2.49 × 10⁻⁵ M); ε = 1.69 × 10⁴ M⁻¹cm⁻¹. **Check:** 0.420 lies between the standards at 0.338 (20 μmol/L) and 0.512 (30 μmol/L), so the answer should be between 20 and 30 μmol/L. Converting the slope: 0.0169 L/μmol × 10⁶ μmol/mol = 1.69 × 10⁴ L/mol. ✓

> [!example] Direction of an experimental error
> **Given:** a student measures an unknown in a cuvette with fingerprints on its sides, but measured the standards in clean cuvettes. **Asked:** is the calculated concentration too high, too low or unaffected?
>
> **Answer:** too high. The fingerprints scatter or absorb some light, so the measured absorbance is larger than the solution alone would give. A larger A read on the calibration line gives a larger concentration. **Check:** any error that adds absorbance (dirty cuvette, wrong blank) raises the calculated c; any error that dilutes the sample (water left in the cuvette) lowers it. ✓

> [!warn] Common confusions
> - **"Absorbance is proportional to transmittance."** Absorbance rises as transmitted light falls.
> - **Measuring away from \(\lambda_{\text{max}}\).** The law still holds, but the slope is smaller and the measurement less sensitive.
> - **Extrapolating far beyond the standards.** If the unknown's absorbance is above the highest standard, dilute it and measure again.

> [!tip] Exam angle
> FRQs often give a calibration graph or data table and ask you to determine a concentration, then predict the effect of an error. State the direction (A higher or lower than it should be) and follow it through to the calculated concentration, in that order.

??? If the concentration of a solution is halved, what happens to its absorbance at the same wavelength in the same cuvette?
: It is halved, because A = εbc is directly proportional to c when ε and b are fixed.

??? Why is the spectrophotometer set to \(\lambda_{\text{max}}\) for a Beer–Lambert measurement?
: At \(\lambda_{\text{max}}\) the absorbance is greatest and changes most with concentration, so the measurement is most sensitive and least affected by small errors.

## Unit 3 review

**Review checklist.** Can you:
- identify every IMF in a substance and rank boiling points or vapor pressures with a particle-level justification?
- classify ionic, network, molecular and metallic solids from their properties?
- draw correct particle views of solids, liquids, gases and solutions?
- solve PV = nRT and the combined gas law, find molar mass from density, and use Dalton's law and mole fractions?
- use KMT and Maxwell–Boltzmann curves to compare gases at different temperatures and molar masses?
- explain when and why real gases deviate from ideal behavior, and in which direction?
- calculate molarity, ion concentrations and dilutions?
- choose a separation method and interpret \(R_f\) values?
- explain solubility in terms of attractions broken and formed?
- match spectral regions to transitions, calculate photon energies and energy changes, and use a Beer–Lambert calibration curve and its errors?

**Last-minute review.**
- IMFs: LDF (all; grows with electrons and contact area) < dipole–dipole < H bonding (H on N, O, F) < ion–dipole, for similar sizes. Boiling separates molecules, not atoms.
- Stronger IMFs → higher boiling point, lower vapor pressure. Melting point also depends on packing.
- PV = nRT with T in kelvins; R = 0.08206 L·atm/(mol·K). P_A = X_A P_total. Subtract water vapor pressure for gas collected over water.
- Same T → same average KE; lighter gas moves faster. Hotter → broader, lower, right-shifted distribution.
- Real gases: attractions lower P (low T, polar gases); particle volume raises V (high P). Most ideal: high T, low P.
- M = mol/L of solution; M₁V₁ = M₂V₂; count ions from the formula.
- Polar paper or silica: polar components have low \(R_f\). Distillation collects the more volatile component first.
- Microwave → rotation; IR → vibration; UV–vis → electronic. E = hν, c = λν; divide by N_A to go from per mole to per photon.
- A = εbc; measure at \(\lambda_{\text{max}}\); extra absorbance → concentration too high.

**Connections.** Intermolecular forces return in Unit 6 (enthalpy of vaporization and dissolution) and Unit 9 (entropy of phase changes). Gas laws support stoichiometry with gases in Unit 4 and partial-pressure equilibrium constants (K_p) in Unit 7. KMT and the Maxwell–Boltzmann distribution explain reaction rates and activation energy in Unit 5. Molarity is the concentration unit in every later unit, and Beer–Lambert data are a common way to follow a reaction's rate in Unit 5.

**Practice.** Use *Practice → AP Chemistry → Unit 3* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 3 (topic list, learning objectives and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapters 6, 9, 10 and 11 (CC BY 4.0): gas laws, intermolecular forces, solutions and photons; bond energies (Cl–Cl 243 kJ/mol). Physical constants: NIST CODATA values (h, c, N_A, R), rounded. Boiling points, vapor pressures and alcohol solubilities: CRC *Handbook of Chemistry and Physics*, rounded. Chromatography, absorbance and calibration data in this unit are hypothetical and labeled as such.

# Unit 4 — Chemical Reactions

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). Its skills (balanced equations, net ionic equations, stoichiometry and titration) appear in free-response questions from every later unit. **Reading time:** about 50 minutes. **Prerequisites:** Unit 1 (moles and molar mass), Unit 2 (ionic and covalent bonding), Unit 3 (molarity, gas laws, intermolecular forces).
> **The big idea:** a chemical reaction rearranges atoms into new substances. Atoms are conserved, so a balanced equation is a counting rule: its coefficients give the mole ratios that connect any reactant to any product. Most AP reactions belong to three families: proton transfer (acid–base), electron transfer (redox) and ions combining into a solid (precipitation).

**Learning objectives (paraphrased from the CED):**
- 4.1.A Identify evidence of physical and chemical changes.
- 4.2.A Represent a change with a balanced molecular, complete ionic or net ionic equation.
- 4.3.A Represent a reaction or physical process with a particle model consistent with the equation.
- 4.4.A Explain how the macroscopic features of physical and chemical processes relate to the interactions that change.
- 4.5.A Explain and calculate how amounts of reactants and products are related by a balanced equation, including gases and solutions.
- 4.6.A Identify the equivalence point of a titration from the amounts of titrant and analyte.
- 4.7.A Identify a reaction as acid–base, redox or precipitation.
- 4.8.A Identify Brønsted–Lowry acids, bases and conjugate pairs from proton transfer.
- 4.9.A Represent a redox reaction with balanced half-reactions.

| Term | Meaning |
|---|---|
| Physical change | A change in form or state with no change in the identity (composition) of the substances |
| Chemical change | A change that produces new substances by breaking and forming chemical bonds |
| Spectator ion | An ion present in solution that is unchanged by the reaction and cancels from the net ionic equation |
| Strong electrolyte | A substance that exists entirely as ions in water: soluble ionic compounds, strong acids, strong bases |
| Limiting reactant | The reactant used up first; it sets the maximum amount of product |
| Theoretical yield | The amount of product predicted from the limiting reactant |
| Titrant / analyte | The solution of known concentration added from a buret / the substance whose amount is being found |
| Equivalence point | The point at which the titrant added has exactly reacted with all of the analyte, by the mole ratio |
| Endpoint | The observable change (usually an indicator's color) that signals the equivalence point |
| Brønsted–Lowry acid / base | A proton (H⁺) donor / a proton acceptor |
| Conjugate acid–base pair | Two species that differ by exactly one H⁺ |
| Oxidation / reduction | Loss of electrons (oxidation number increases) / gain of electrons (oxidation number decreases) |
| Half-reaction | The oxidation or the reduction part of a redox reaction written separately, with electrons shown |

## 4.1 Introduction for Reactions

**Why it matters.** Before a reaction can be written or calculated, it has to be recognized. The exam asks you to decide from observations whether a new substance formed, and to recognize that the usual clues are evidence, not proof.

**Physical versus chemical change.** A *physical change* alters properties without changing composition: melting, boiling, dissolving, and mixing or separating substances. The particles before and after are the same particles. A *chemical change* turns substances into new substances with different compositions: the atoms end up in different combinations.

**Evidence of a chemical change.** The CED lists the common signs:
- heat or light is released (or heat is absorbed) beyond what mixing alone would explain;
- a gas forms (bubbles when no liquid is boiling);
- a precipitate forms (a solid appears when two solutions are mixed);
- the color changes.

**Each sign has a physical look-alike.** Boiling water bubbles; dissolving ammonium nitrate in a cold pack absorbs heat; dissolving blue copper(II) sulfate colors water; cooling a saturated solution can make crystals appear. The only conclusive test is whether a substance with a different composition is present, for example a gas with properties different from the reactants or a solid whose formula differs from both dissolved salts. On the exam, describe the observation *and* name the new substance it points to.

!fig ap-chem/phys-chem-change.svg | In a physical change the same molecules rearrange; in a chemical change the atoms regroup into different molecules. || Left: water molecules crowded together as a liquid, then spread far apart as a gas, unchanged. Right: two H₂ molecules and one O₂ molecule become two H₂O molecules. || 480x222 || Original diagram by PolyFive.

> [!warn] Common confusions
> - **"Bubbles mean a reaction."** Not if the liquid is boiling or a dissolved gas is escaping (opening a soda).
> - **"A temperature change means a reaction."** Dissolving many salts changes the temperature, and dissolving is usually classified as physical (topic 4.4).
> - **"A phase change makes a new substance."** Ice, liquid water and steam are all H₂O.

> [!tip] Exam angle
> A typical prompt describes a lab observation and asks for a claim with evidence. Full credit pairs the observation (a white solid formed when the clear solutions were mixed) with its particle-level meaning (Ag⁺ and Cl⁻ ions combined to form AgCl, a new substance).

??? Zinc metal is placed in hydrochloric acid, the zinc shrinks, and bubbles form. Is this physical or chemical? Give evidence.
: Chemical. A gas (H₂) forms from a liquid that is not boiling, and the zinc is converted into dissolved Zn²⁺ ions: new substances with new compositions are produced.

??? Sugar is stirred into tea and disappears. Is a new substance formed?
: No. The sucrose molecules are dispersed among water molecules, but they are unchanged; evaporating the water recovers the sugar. This is a physical change (forming a mixture).

## 4.2 Net Ionic Equations

**Why it matters.** Reactions in water happen between ions and molecules, not between the formulas on a bottle label. A net ionic equation shows only the particles that actually change, so it reveals what a reaction really is: AgNO₃ + NaCl, AgClO₄ + KCl and many other pairs all have the same net ionic equation, because in each the same thing happens.

**Balanced equations conserve atoms and charge.** A chemical equation describes a rearrangement of atoms, so every element must appear in equal numbers on both sides. For an equation with ions, the total charge must also be the same on both sides. Coefficients (not subscripts) are adjusted to balance; changing a subscript would change the substance.

> [!example] Balancing a combustion reaction
> **Given:** ethane, C₂H₆, burns completely in oxygen. **Asked:** the balanced equation.
>
> **Method:** balance C, then H, then O last (O appears in two products). Clear fractions at the end. Step 1 balances C and H, leaving 7 O atoms on the right; step 2 balances O with a fraction; step 3 multiplies by 2.
> $$ \ce{C2H6 + O2 -> 2CO2 + 3H2O}
> $$ \ce{C2H6 + 7/2 O2 -> 2CO2 + 3H2O}
> $$ \ce{2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)}
>
> **Answer:** 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. **Check:** C 4 = 4; H 12 = 12; O 14 = 8 + 6. ✓

**Three ways to write a reaction in solution.** For lead(II) nitrate mixed with potassium iodide:
$$ \text{Molecular:} & \quad \ce{Pb(NO3)2(aq) + 2KI(aq) -> PbI2(s) + 2KNO3(aq)}
$$ \text{Complete ionic:} & \quad \ce{Pb^2+(aq) + 2NO3^-(aq) + 2K^+(aq) + 2I^-(aq) -> PbI2(s) + 2K^+(aq) + 2NO3^-(aq)}
$$ \text{Net ionic:} & \quad \ce{Pb^2+(aq) + 2I^-(aq) -> PbI2(s)}

**Which species are written as ions?** Only strong electrolytes that are dissolved.

| Write as separate ions | Keep together (as written) |
|---|---|
| Soluble ionic compounds (aq): all Na⁺, K⁺, NH₄⁺ and NO₃⁻ salts, and any other salt stated to be soluble | Solids (s), including precipitates |
| Strong acids: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (first proton) | Weak acids such as HF, CH₃COOH, HNO₂, H₂CO₃ |
| Strong bases: group 1 hydroxides; Ca(OH)₂, Sr(OH)₂, Ba(OH)₂ | Weak bases such as NH₃; water; gases; molecular compounds |

The particle-level reason: a weak acid ionizes only slightly, so almost all of it is present as intact molecules (Unit 8). Writing HF as H⁺ + F⁻ would misrepresent what is in the beaker.

**Sulfuric acid.** Its first ionization is complete and its second is not, so H₂SO₄(aq) is best represented as H⁺ + HSO₄⁻. Many questions treat it more simply; follow the data the question gives.

> [!example] Net ionic equation with a gas
> **Given:** solid sodium hydrogen carbonate (baking soda) is added to excess hydrochloric acid, and bubbles form. **Asked:** the net ionic equation.
>
> **Method:** HCl is a strong acid (write as H⁺ and Cl⁻). The product H₂CO₃ decomposes to CO₂ and H₂O. The solid is kept together; Na⁺ and Cl⁻ end up as spectators.
> $$ \ce{NaHCO3(s) + H^+(aq) -> Na^+(aq) + H2O(l) + CO2(g)}
>
> **Answer:** as above. If the sodium hydrogen carbonate were already dissolved, Na⁺ would cancel and the net ionic equation would be HCO₃⁻(aq) + H⁺(aq) → H₂O(l) + CO₂(g). **Check:** atoms Na 1, H 2, C 1, O 3 on each side; charge +1 = +1. ✓

> [!example] Net ionic equation with a weak acid
> **Given:** acetic acid solution is neutralized by sodium hydroxide solution. **Asked:** the net ionic equation.
> $$ \ce{CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)}
>
> **Answer:** as above; Na⁺ is the only spectator. **Check:** acetic acid stays molecular because it is weak. Writing H⁺ + OH⁻ → H₂O would be correct only for a strong acid. ✓

**Physical changes have equations too.** Phase changes and dissolving are written symbolically: H₂O(l) → H₂O(g), and NaCl(s) → Na⁺(aq) + Cl⁻(aq).

> [!warn] Common confusions
> - **Splitting a solid.** AgCl(s), CaCO₃(s) and PbI₂(s) are never written as ions.
> - **Splitting a weak acid.** HF(aq) stays HF.
> - **Splitting polyatomic ions.** NO₃⁻ stays NO₃⁻; it does not become N and O.
> - **Forgetting charge balance.** An equation with equal atoms but unequal total charge is not balanced.

> [!tip] Exam angle
> Free-response questions usually ask for a balanced net ionic equation. Include state symbols when asked; leave out spectator ions; reduce coefficients to the lowest whole numbers. A molecular equation earns no credit when a net ionic equation is requested.

??? Write the net ionic equation for mixing solutions of barium chloride and sodium sulfate (barium sulfate is insoluble).
: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Na⁺ and Cl⁻ are spectators.

??? Why is ammonia written as NH₃ rather than as ions in a net ionic equation?
: NH₃ is a weak base: in water only a small fraction reacts to form NH₄⁺ and OH⁻, so nearly all of it is present as NH₃ molecules.

## 4.3 Representations of Reactions

**Why it matters.** The exam often shows a reaction as a particle diagram instead of symbols, or asks you to draw one. A correct particle picture checks your equation: it must have the same atoms before and after, in the ratio the coefficients say.

**Rules for a consistent particle diagram.**
- **Conserve atoms.** Count each kind of atom before and after; the totals match even if the molecules change.
- **Show the right ratio.** For 2H₂ + O₂ → 2H₂O, every O₂ consumed needs two H₂ and makes two H₂O.
- **Show leftovers.** If one reactant is in excess, unreacted particles of it appear in the "after" box (topic 4.5).
- **Show the right form.** Soluble ionic compounds appear as separated, hydrated ions; weak acids as mostly intact molecules; precipitates as clustered lattices; gases spread out.
- **Leave spectators unchanged.** They are drawn in both boxes, in the same numbers.

!fig ap-chem/precip-particles.svg | Particle view of a precipitation reaction: only Ag⁺ and Cl⁻ change, so only they appear in the net ionic equation. || Before mixing, one beaker holds Ag⁺ and NO₃⁻ ions and the other Na⁺ and Cl⁻ ions. After mixing, Ag⁺ and Cl⁻ form a solid lattice at the bottom and Na⁺ and NO₃⁻ stay dissolved. || 480x232 || Original diagram by PolyFive.

> [!example] Reading a particle diagram
> **Given:** a "before" box holds 6 molecules of N₂ and 6 molecules of H₂; the reaction is N₂ + 3H₂ → 2NH₃. **Asked:** what the "after" box should contain.
>
> **Method:** find which reactant runs out using the 1 : 3 ratio. Six H₂ react with only 2 N₂.
> $$ 6\ \ce{H2} \times \frac{2\ \ce{NH3}}{3\ \ce{H2}} = 4\ \ce{NH3}
> $$ 6\ \ce{N2} - 2\ \ce{N2} = 4\ \ce{N2}\ \text{left}
>
> **Answer:** 4 NH₃ molecules and 4 unreacted N₂ molecules; no H₂. **Check:** N atoms: 12 before, 4 + 8 = 12 after. H atoms: 12 before, 12 after. ✓

??? A diagram shows HF(aq) as separated H⁺ and F⁻ ions with no HF molecules. What is wrong?
: HF is a weak acid, so most of it should be drawn as intact HF molecules, with only a few H₃O⁺ and F⁻ ions.

## 4.4 Physical and Chemical Changes

**Why it matters.** The difference between physical and chemical change is really a difference in which interactions change: intermolecular forces or chemical bonds. That distinction explains why some changes need far more energy than others and why the classification is sometimes debatable.

**The particle-level criterion.** Processes that break or form chemical bonds (covalent, ionic or metallic) are classified as chemical. Processes that change only intermolecular interactions, such as phase changes, are physical.

**Energy scale.** Chemical bonds are usually much stronger than intermolecular forces. Boiling water at 100 °C takes about 40.7 kJ per mole of H₂O, because it overcomes hydrogen bonds between molecules. Pulling a water molecule apart into atoms would require breaking two O–H bonds of about 460 kJ/mol each (average bond energy), more than twenty times as much. So a gentle flame boils water but does not decompose it.

**A gray area: dissolving a salt.** When NaCl dissolves, ionic attractions in the lattice are broken and ion–dipole attractions to water form. One argument calls this chemical, because ionic bonds break. Another calls it physical, because no new substance forms: evaporating the water gives back NaCl. The CED accepts either claim when it is supported by a sound particle-level argument. What matters is the justification.

> [!example] Building an argument
> **Given:** solid iodine sublimes when warmed; solid ammonium chloride "sublimes" when heated, because it decomposes into NH₃(g) and HCl(g), which recombine on a cool surface. **Asked:** classify each process.
>
> **Answer:** iodine subliming is physical: I₂ molecules stay intact and only the London dispersion forces between them are overcome. Heating NH₄Cl is chemical: N–H and ionic interactions are broken and new molecules (NH₃ and HCl) are formed, even though recombination later regenerates the solid. **Check:** the test is whether the particles before and after are the same species, not whether the process looks similar.

> [!warn] Common confusions
> - **"Breaking any attraction is chemical."** Breaking hydrogen bonds or dispersion forces is physical; they are intermolecular, not bonds within a substance.
> - **"Dissolving is always physical."** For ionic solids the classification depends on the argument made; for an acid such as HCl, dissolving ionizes the molecules (H–Cl bonds break), which is chemical.

??? Which requires more energy per mole: melting ice or decomposing water into H₂ and O₂? Explain.
: Decomposing water. It breaks covalent O–H bonds, which are much stronger than the hydrogen bonds overcome in melting.

## 4.5 Stoichiometry

**Why it matters.** Stoichiometry answers "how much?": how much product a reaction can make, how much reactant it needs, and how much is left over. It is the arithmetic of every lab, from synthesis yields to titrations, and it reappears inside thermochemistry, equilibrium and electrochemistry calculations.

**The central idea.** A balanced equation's coefficients are mole ratios. In 2H₂ + O₂ → 2H₂O, the coefficients mean 2 mol H₂ react with 1 mol O₂ to give 2 mol H₂O. They do not describe mass ratios, because different substances have different molar masses. Every stoichiometry path therefore runs through moles.

!fig ap-chem/stoich-roadmap.svg | Every stoichiometry problem converts to moles, crosses between substances with the coefficient ratio, then converts to the unit asked for. || Flow chart: mass of A divided by molar mass gives moles of A, times the mole ratio gives moles of B, times molar mass gives mass of B. Gas volumes use n = PV/RT and solution volumes use n = MV. || 480x220 || Original diagram by PolyFive.

> [!example] Mass of product
> **Given:** 10.0 g of propane burns completely: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. **Asked:** the mass of CO₂ formed.
>
> **Method:** grams of C₃H₈ → moles → mole ratio 3 CO₂ : 1 C₃H₈ → grams of CO₂. M(C₃H₈) = 44.09 g/mol; M(CO₂) = 44.01 g/mol.
> $$ m_{\ce{CO2}} = 10.0\ \text{g} \times \frac{1\ \text{mol}}{44.09\ \text{g}} \times \frac{3\ \text{mol}\ \ce{CO2}}{1\ \text{mol}\ \ce{C3H8}} \times \frac{44.01\ \text{g}}{1\ \text{mol}} = 29.9\ \text{g}
>
> **Answer:** 29.9 g CO₂ (three significant figures, from 10.0 g). **Check:** the two molar masses are nearly equal, so the mass of CO₂ should be about 3 × 10.0 g. ✓

**Limiting reactant.** When amounts of two reactants are given, the one that would make *less* product is limiting. Compare by product, or divide each reactant's moles by its coefficient: the smallest quotient is the limiting reactant. Never compare grams directly.

!fig ap-chem/limiting-reactant.svg | A particle view of a limiting reactant: hydrogen runs out first, so one O₂ molecule is left over. || Before: four H₂ and three O₂. After: four H₂O and one O₂. || 480x240 || Original diagram by PolyFive.

> [!example] Limiting reactant, theoretical yield and percent yield
> **Given:** 5.00 g Al reacts with 15.0 g Cl₂: 2Al(s) + 3Cl₂(g) → 2AlCl₃(s). The student recovers 16.2 g of AlCl₃. **Asked:** the limiting reactant, the theoretical yield, the mass of excess reactant left and the percent yield.
>
> **Method:** convert both reactants to moles and find how much AlCl₃ each could form. M(Al) = 26.98, M(Cl₂) = 70.90, M(AlCl₃) = 133.33 g/mol.
> $$ n_{\ce{Al}} & = \frac{5.00\ \text{g}}{26.98\ \text{g/mol}} = 0.1853\ \text{mol} \;\rightarrow\; 0.1853\ \text{mol}\ \ce{AlCl3}
> $$ n_{\ce{Cl2}} & = \frac{15.0\ \text{g}}{70.90\ \text{g/mol}} = 0.2116\ \text{mol} \;\rightarrow\; 0.2116 \times \tfrac{2}{3} = 0.1410\ \text{mol}\ \ce{AlCl3}
> $$ m_{\ce{AlCl3}} & = 0.1410\ \text{mol} \times 133.33\ \text{g/mol} = 18.8\ \text{g}
> $$ \text{Al used} & = 0.1410\ \text{mol} \times 26.98\ \text{g/mol} = 3.81\ \text{g}
> $$ \text{Al left} & = 5.00 - 3.81 = 1.19\ \text{g}
> $$ \text{percent yield} & = \frac{16.2\ \text{g}}{18.8\ \text{g}} \times 100\% = 86.1\%
>
> **Answer:** Cl₂ is limiting; theoretical yield 18.8 g AlCl₃; 1.19 g Al remains; 86.1% yield. **Check:** mass is conserved: 18.8 g product + 1.19 g leftover Al = 20.0 g = 5.00 g + 15.0 g of reactants. ✓ (Cl₂ was limiting even though more grams of it were present.)

> [!example] Gas stoichiometry
> **Given:** an air bag inflates by 2NaN₃(s) → 2Na(s) + 3N₂(g). **Asked:** the volume of N₂ at 25 °C and 1.00 atm from 65.0 g NaN₃ (65.02 g/mol).
> $$ n_{\ce{N2}} & = \frac{65.0\ \text{g}}{65.02\ \text{g/mol}} \times \frac{3}{2} = 1.500\ \text{mol}
> $$ V & = \frac{nRT}{P} = \frac{(1.500\ \text{mol})(0.08206\ \text{L·atm/(mol·K)})(298.15\ \text{K})}{1.00\ \text{atm}} = 36.7\ \text{L}
>
> **Answer:** 36.7 L of N₂. **Check:** about 1.5 mol × 24.5 L/mol (molar volume near room temperature) ≈ 37 L. ✓

> [!example] Solution stoichiometry and concentrations after mixing
> **Given:** 50.0 mL of 0.100 M Pb(NO₃)₂ is mixed with 50.0 mL of 0.150 M KI. PbI₂ (461.0 g/mol) precipitates. **Asked:** the mass of PbI₂ and the concentration of each ion left in the 100.0 mL of solution.
>
> **Method:** n = MV for each ion; the net ionic equation Pb²⁺ + 2I⁻ → PbI₂ sets the ratio. Pb²⁺ needs 2 × 5.00 × 10⁻³ = 1.00 × 10⁻² mol I⁻, but only 7.50 × 10⁻³ mol is present, so I⁻ is limiting.
> $$ n_{\ce{Pb^2+}} & = (0.100\ \text{M})(0.0500\ \text{L}) = 5.00 \times 10^{-3}\ \text{mol}
> $$ n_{\ce{I^-}} & = (0.150\ \text{M})(0.0500\ \text{L}) = 7.50 \times 10^{-3}\ \text{mol}
> $$ n_{\ce{PbI2}} & = \frac{7.50 \times 10^{-3}\ \text{mol}}{2} = 3.75 \times 10^{-3}\ \text{mol}
> $$ m_{\ce{PbI2}} & = 3.75 \times 10^{-3}\ \text{mol} \times 461.0\ \text{g/mol} = 1.73\ \text{g}
> $$ [\ce{Pb^2+}] & = \frac{5.00 \times 10^{-3} - 3.75 \times 10^{-3}\ \text{mol}}{0.1000\ \text{L}} = 0.0125\ \text{M}
> $$ [\ce{K^+}] & = \frac{7.50 \times 10^{-3}\ \text{mol}}{0.1000\ \text{L}} = 0.0750\ \text{M}
> $$ [\ce{NO3^-}] & = \frac{1.00 \times 10^{-2}\ \text{mol}}{0.1000\ \text{L}} = 0.100\ \text{M}
>
> **Answer:** 1.73 g PbI₂; [Pb²⁺] = 0.0125 M, [I⁻] ≈ 0, [K⁺] = 0.0750 M, [NO₃⁻] = 0.100 M. **Check:** the solution stays neutral: positive charge 2(0.0125) + 0.0750 = 0.100 M equals negative charge 0.100 M. Spectator ions are diluted by mixing but not consumed. ✓

> [!warn] Common confusions
> - **Using mass ratios as mole ratios.** Coefficients relate moles (or particles), never grams.
> - **Picking the limiting reactant by smaller mass or smaller moles alone.** Divide by the coefficient first.
> - **Forgetting the total volume after mixing.** Concentrations after mixing use the combined volume.
> - **Percent yield over 100%.** Usually a wet or impure product, not extra product.

> [!tip] Exam angle
> Show the setup with units at each step, keep extra digits until the end, and report the answer with the right number of significant figures. FRQs often follow a calculation with "if the product were not completely dried, would the percent yield be too high, too low or unaffected?" Answer from the equation: extra water adds measured mass, so the calculated yield is too high.

??? 4.0 g of H₂ reacts with 16.0 g of O₂ (2H₂ + O₂ → 2H₂O). Which is limiting, and what mass of water forms?
: H₂: 1.98 mol ÷ 2 = 0.99; O₂: 0.500 mol ÷ 1 = 0.500, so O₂ is limiting. Water = 2 × 0.500 = 1.00 mol = 18.0 g.

??? How many milliliters of 0.150 M AgNO₃ are needed to precipitate all the chloride in 25.0 mL of 0.200 M CaCl₂?
: n(Cl⁻) = 2 × 0.200 × 0.0250 = 0.0100 mol = n(Ag⁺). V = 0.0100 mol ÷ 0.150 M = 0.0667 L = 66.7 mL.

## 4.6 Introduction to Titration

**Why it matters.** A titration measures an unknown amount by reacting it completely with a measured amount of a known solution. It is one of the most precise tools in the lab and one of the most common FRQ settings: acid content of vinegar or juice, the concentration of a household bleach or hydrogen peroxide, and (in Unit 8) the shape of pH curves.

**Vocabulary.** The *titrant* (in the buret) has a known concentration and reacts specifically and completely with the *analyte* (in the flask). At the *equivalence point*, the moles of titrant added equal the moles that react with all the analyte, according to the balanced equation. An *indicator* or other property change marks the *endpoint*, the observable signal; a well-chosen indicator makes the endpoint very close to the equivalence point.

!fig ap-chem/titration-setup.svg | A titration: the buret delivers titrant to the analyte until the indicator changes color. || A 50 mL buret above an Erlenmeyer flask. Labels: read the bottom of the meniscus at eye level; volume delivered equals final minus initial reading; stopcock; flask holds analyte and indicator. || 470x330 || Original diagram by PolyFive.

**The calculation.** Moles of titrant = M × V. Use the mole ratio to get moles of analyte, then divide by the analyte volume for its concentration (or multiply by molar mass for its mass). The shortcut M₁V₁ = M₂V₂ works only for a 1 : 1 ratio.

> [!example] Acid with two protons
> **Given:** 25.00 mL of H₂SO₄ is titrated with 0.1000 M NaOH; 32.40 mL is needed to reach equivalence. **Asked:** [H₂SO₄].
>
> **Method:** H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, so moles of acid = ½ moles of base.
> $$ n_{\ce{OH^-}} & = (0.1000\ \text{M})(0.03240\ \text{L}) = 3.240 \times 10^{-3}\ \text{mol}
> $$ [\ce{H2SO4}] & = \frac{\tfrac{1}{2} \times 3.240 \times 10^{-3}\ \text{mol}}{0.02500\ \text{L}} = 0.06480\ \text{M}
>
> **Answer:** 0.06480 M (four significant figures, from the buret and pipet readings). **Check:** M₁V₁ = M₂V₂ would give 0.1296 M, twice too large; it ignores the 1 : 2 ratio. ✓

> [!example] Acid content of vinegar
> **Given:** 5.00 mL of vinegar needs 8.45 mL of 0.500 M NaOH. **Asked:** the molarity of acetic acid (60.05 g/mol) and its mass per 5.00 mL.
> $$ n & = (0.500\ \text{M})(0.00845\ \text{L}) = 4.225 \times 10^{-3}\ \text{mol}\ \ce{CH3COOH}
> $$ M & = \frac{4.225 \times 10^{-3}\ \text{mol}}{0.00500\ \text{L}} = 0.845\ \text{M}
> $$ m & = 4.225 \times 10^{-3}\ \text{mol} \times 60.05\ \text{g/mol} = 0.254\ \text{g}
>
> **Answer:** 0.845 M; 0.254 g of acetic acid in 5.00 mL. **Check:** about 0.254 g per 5 g of solution is about 5% by mass, typical of household vinegar. ✓

> [!example] A redox titration (lab: hydrogen peroxide)
> **Given:** 10.00 mL of drugstore H₂O₂ is diluted to 250.0 mL. A 25.00 mL portion, acidified, needs 17.50 mL of 0.0200 M KMnO₄. Permanganate is its own indicator: the first lasting pale purple marks the endpoint. The balanced equation is
> $$ \ce{2MnO4^-(aq) + 5H2O2(aq) + 6H^+(aq) -> 2Mn^2+(aq) + 5O2(g) + 8H2O(l)}
> **Asked:** the molarity of the original H₂O₂.
>
> **Method:** moles MnO₄⁻ → × 5/2 → moles H₂O₂ in the portion. The 25.00 mL portion contains 1/10 of the diluted solution, which came from 10.00 mL, so it contains the H₂O₂ from 1.000 mL of the original.
> $$ n_{\ce{H2O2}} & = (0.0200\ \text{M})(0.01750\ \text{L}) \times \frac{5}{2} = 8.75 \times 10^{-4}\ \text{mol}
> $$ [\ce{H2O2}]_{\text{original}} & = \frac{8.75 \times 10^{-4}\ \text{mol}}{0.001000\ \text{L}} = 0.875\ \text{M}
>
> **Answer:** 0.875 M. **Check:** 0.875 mol/L × 34.02 g/mol ≈ 29.8 g/L, about 3% by mass, the labeled strength of drugstore hydrogen peroxide. ✓

**Errors and their direction.** Ask how the error changes the measured titrant volume, then follow it through the calculation.

| Error | Effect on titrant volume | Calculated analyte amount |
|---|---|---|
| Buret rinsed with water, not titrant (titrant diluted) | More volume needed | Too high |
| Endpoint overshot (too much titrant added) | Volume too large | Too high |
| Air bubble in buret tip that leaves during titration | Reading larger than volume delivered | Too high |
| Flask contains extra distilled water before titrating | No change (moles of analyte unchanged) | Unaffected |
| Some analyte spilled before titrating | Less volume needed | Too low |

> [!warn] Common confusions
> - **Equivalence point versus endpoint.** The equivalence point is set by stoichiometry; the endpoint is what you see. They should nearly coincide but are not defined the same way.
> - **"Equivalence means equal volumes" or "equal concentrations."** It means stoichiometrically equal moles.
> - **Water in the flask.** Adding water to the analyte does not change the moles to be titrated.

??? 20.00 mL of Fe²⁺ solution requires 15.20 mL of 0.0200 M KMnO₄ (MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O). Find [Fe²⁺].
: n(MnO₄⁻) = 3.040 × 10⁻⁴ mol; n(Fe²⁺) = 5 × that = 1.520 × 10⁻³ mol; [Fe²⁺] = 1.520 × 10⁻³ ÷ 0.02000 L = 0.07600 M.

??? A student does not dry the flask before adding the analyte from a pipet. Is the result affected?
: No. The pipet delivers the same moles of analyte; extra water changes the concentration in the flask but not the moles that must be titrated.

## 4.7 Types of Chemical Reactions

**Why it matters.** Classifying a reaction tells you what to look for: which particle moves (a proton or electrons) or which ions combine. It also predicts products. The CED groups reactions into three classes.

| Type | What is transferred or formed | How to recognize it | Example |
|---|---|---|---|
| Acid–base | One or more protons (H⁺) | An acid and a base; products include a conjugate acid and conjugate base (often water) | HCl + NH₃ → NH₄⁺ + Cl⁻ |
| Oxidation–reduction (redox) | One or more electrons | Oxidation numbers change; often an element appears as a reactant or product | Zn + Cu²⁺ → Zn²⁺ + Cu |
| Precipitation | Ions combine into an insoluble solid | Two solutions mixed; a solid appears | Ag⁺ + Cl⁻ → AgCl(s) |

**Combustion is a kind of redox.** A substance reacts with O₂; complete combustion of a hydrocarbon gives CO₂ and H₂O. Carbon is oxidized and oxygen is reduced (from 0 to −2).

**Oxidation numbers** are bookkeeping charges that track electrons. Rules, in priority order:

| Rule | Example |
|---|---|
| An atom in an element has oxidation number 0 | Fe, O₂, S₈: 0 |
| A monatomic ion has its charge | Na⁺ +1, Cl⁻ −1 |
| Fluorine is −1 in compounds | HF, OF₂ |
| Oxygen is usually −2 (−1 in peroxides such as H₂O₂) | H₂O, CO₂ |
| Hydrogen is +1 with nonmetals, −1 with metals | HCl (+1); NaH (−1) |
| The sum equals the charge of the formula | SO₄²⁻: S + 4(−2) = −2, so S = +6 |

> [!example] Assigning oxidation numbers
> **Given:** Cr₂O₇²⁻, NH₄⁺ and MnO₄⁻. **Asked:** the oxidation number of Cr, N and Mn.
> $$ \ce{Cr2O7^2-}: & \quad 2x + 7(-2) = -2 \;\Rightarrow\; x = +6
> $$ \ce{NH4^+}: & \quad x + 4(+1) = +1 \;\Rightarrow\; x = -3
> $$ \ce{MnO4^-}: & \quad x + 4(-2) = -1 \;\Rightarrow\; x = +7
>
> **Answer:** Cr +6, N −3, Mn +7. **Check:** each sum equals the ion's charge. ✓

**Electrons flow from the species oxidized to the species reduced.** In Zn + 2H⁺ → Zn²⁺ + H₂, zinc goes from 0 to +2 (oxidized, loses 2e⁻) and hydrogen from +1 to 0 (reduced, gains electrons). The terms "oxidizing agent" and "reducing agent" will not be assessed on the AP exam, but you must identify what is oxidized and what is reduced.

**Solubility for precipitation.** The only solubility rule the exam expects you to know is that **all sodium, potassium, ammonium and nitrate salts are soluble in water**. Any other solubility information is given in the question. Predict a precipitate by swapping partners and checking whether a product is insoluble.

> [!warn] Common confusions
> - **"Oxidation means gaining oxygen."** On the AP exam it means losing electrons (oxidation number rises); many redox reactions involve no oxygen.
> - **Double displacement is always precipitation.** HCl + NaOH also swaps partners but is acid–base: a proton is transferred.
> - **The oxidation number of an ion's atom equals the ion's charge.** Only for monatomic ions; S in SO₄²⁻ is +6, not −2.

??? Classify: (a) H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O; (b) 2Mg + O₂ → 2MgO; (c) Pb²⁺ + 2Cl⁻ → PbCl₂(s).
: (a) Acid–base (H⁺ transferred to OH⁻). (b) Redox (Mg 0 → +2, O 0 → −2); also a combustion. (c) Precipitation.

??? Will mixing KNO₃(aq) and NaCl(aq) produce a precipitate?
: No. The possible products, KCl and NaNO₃, are potassium, sodium and nitrate salts, which are all soluble, so all ions remain in solution.

## 4.8 Introduction to Acid-Base Reactions

**Why it matters.** Acid–base chemistry is the subject of Unit 8, the most heavily weighted unit after Unit 3. Unit 4 lays the foundation: an acid–base reaction is a proton transfer, and every acid has a conjugate base.

**Brønsted–Lowry definitions.** An acid is a proton (H⁺) donor; a base is a proton acceptor. When an acid gives up H⁺, what remains is its *conjugate base*; when a base accepts H⁺, it becomes its *conjugate acid*. A conjugate pair always differs by exactly one H⁺.

!fig ap-chem/conjugate-pairs.svg | In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, water donates a proton (acid) and ammonia accepts it (base). || The equation with labels: NH₃ base, H₂O acid, NH₄⁺ conjugate acid, OH⁻ conjugate base. An arrow shows H⁺ moving from H₂O to NH₃; dashed curves link the two conjugate pairs. || 480x214 || Original diagram by PolyFive.

**Water's double role.** Water can accept a proton (forming H₃O⁺, the hydronium ion) and can donate one (forming OH⁻). Species that can do both are *amphiprotic*: H₂O, HCO₃⁻, HSO₄⁻ and H₂PO₄⁻ are examples. In water, an acid such as HCl transfers its proton to H₂O:
$$ \ce{HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)}
H⁺(aq) and H₃O⁺(aq) are two ways of writing the same hydrated proton.

> [!example] Identifying pairs
> **Given:** HCO₃⁻(aq) + OH⁻(aq) → CO₃²⁻(aq) + H₂O(l). **Asked:** the acid, the base and the conjugate pairs.
>
> **Method:** find which species loses an H⁺ (acid) and which gains one (base).
>
> **Answer:** HCO₃⁻ donates H⁺ (acid) and becomes CO₃²⁻ (its conjugate base). OH⁻ accepts H⁺ (base) and becomes H₂O (its conjugate acid). Pairs: HCO₃⁻/CO₃²⁻ and H₂O/OH⁻. **Check:** in each pair, the formulas differ by exactly one H and one unit of charge. ✓ (HCO₃⁻ can also act as a base, with H₃O⁺ for example, so it is amphiprotic.)

**Scope.** Lewis acid–base ideas are not assessed; the course emphasizes reactions in aqueous solution.

> [!warn] Common confusions
> - **Conjugate pairs differ by one H⁺, not by OH⁻.** The conjugate base of H₂O is OH⁻; its conjugate acid is H₃O⁺.
> - **"Bases contain OH."** NH₃ and CO₃²⁻ are bases because they accept protons.

??? What is the conjugate base of H₂PO₄⁻, and what is its conjugate acid?
: Conjugate base: HPO₄²⁻ (remove one H⁺). Conjugate acid: H₃PO₄ (add one H⁺).

## 4.9 Oxidation-Reduction (Redox) Reactions

**Why it matters.** Redox reactions power batteries, corrosion, combustion and respiration, and Unit 9's electrochemistry builds directly on them. Splitting a redox reaction into half-reactions makes the electron bookkeeping visible and lets you balance reactions that are hard to balance by inspection.

!fig ap-chem/zn-cu-redox.svg | Zinc in a copper(II) solution: zinc atoms lose electrons, copper(II) ions gain them, and the two half-reactions add to the overall reaction. || A zinc strip in a beaker of Cu²⁺ and SO₄²⁻ ions. Zinc atoms leave as Zn²⁺; Cu²⁺ ions take two electrons and deposit as copper on the strip. Half-reactions are written beside the beaker. || 480x226 || Original diagram by PolyFive.

**Half-reactions.** Each shows one species and the electrons it loses or gains. Electrons lost must equal electrons gained, so the half-reactions are multiplied until the electrons cancel, then added.

**Balancing in acidic solution.**
1. Write the two half-reactions.
2. Balance atoms other than O and H.
3. Balance O by adding H₂O.
4. Balance H by adding H⁺.
5. Balance charge by adding electrons (e⁻) to the more positive side.
6. Multiply so the electrons are equal, add, and cancel anything on both sides.

> [!example] A simple metal displacement
> **Given:** copper wire in silver nitrate solution. **Asked:** the balanced net ionic equation.
> $$ \text{Oxidation:} & \quad \ce{Cu(s) -> Cu^2+(aq) + 2e^-}
> $$ \text{Reduction:} & \quad \ce{Ag^+(aq) + e^- -> Ag(s)} \qquad (\times 2)
> $$ \text{Overall:} & \quad \ce{Cu(s) + 2Ag^+(aq) -> Cu^2+(aq) + 2Ag(s)}
>
> **Answer:** as above. **Check:** charge +2 = +2; Cu 1 = 1; Ag 2 = 2. Writing Cu + Ag⁺ → Cu²⁺ + Ag balances atoms but not charge. ✓

> [!example] Permanganate and iron(II) in acid
> **Given:** MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acidic solution. **Asked:** the balanced equation.
> $$ \text{Reduction:} & \quad \ce{MnO4^- + 8H^+ + 5e^- -> Mn^2+ + 4H2O}
> $$ \text{Oxidation:} & \quad \ce{Fe^2+ -> Fe^3+ + e^-} \qquad (\times 5)
> $$ \text{Overall:} & \quad \ce{MnO4^- + 8H^+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O}
>
> **Answer:** as above. **Check:** Mn goes from +7 to +2 (gains 5e⁻); five Fe each lose 1e⁻. Charge: (−1 + 8 + 10) = +17 on the left; (+2 + 15) = +17 on the right. ✓

> [!example] Dichromate and iodide in acid
> **Given:** Cr₂O₇²⁻ + I⁻ → Cr³⁺ + I₂ in acidic solution. **Asked:** the balanced equation.
> $$ \text{Reduction:} & \quad \ce{Cr2O7^2- + 14H^+ + 6e^- -> 2Cr^3+ + 7H2O}
> $$ \text{Oxidation:} & \quad \ce{2I^- -> I2 + 2e^-} \qquad (\times 3)
> $$ \text{Overall:} & \quad \ce{Cr2O7^2- + 14H^+ + 6I^- -> 2Cr^3+ + 3I2 + 7H2O}
>
> **Answer:** as above. **Check:** each Cr goes from +6 to +3 (2 Cr gain 6e⁻); 6 I⁻ lose 6e⁻. Charge: −2 + 14 − 6 = +6 on the left; 2(+3) = +6 on the right. O: 7 = 7; H: 14 = 14. ✓

**Basic solution (beyond the usual scope).** Balance as in acid, then add as many OH⁻ to both sides as there are H⁺; combine H⁺ + OH⁻ into H₂O and cancel water. Questions in basic solution are uncommon; if one appears, the half-reactions are often supplied.

> [!warn] Common confusions
> - **Electrons on the wrong side.** In an oxidation half-reaction, electrons are products; in a reduction, reactants.
> - **Balancing atoms but not charge.** Always check total charge last.
> - **Unequal electrons.** The overall equation must have no electrons left; multiply before adding.

> [!tip] Exam angle
> FRQs ask you to write the balanced equation from given half-reactions, to identify the species oxidized from a change in oxidation number, or to use the electron ratio in a titration or electrolysis calculation (Unit 9). Show the oxidation numbers that justify your claim.

??? Balance in acid: Fe²⁺ + H₂O₂ → Fe³⁺ + H₂O.
: Reduction: H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O. Oxidation: Fe²⁺ → Fe³⁺ + e⁻ (×2). Overall: 2Fe²⁺ + H₂O₂ + 2H⁺ → 2Fe³⁺ + 2H₂O.

??? In Zn + 2H⁺ → Zn²⁺ + H₂, how many electrons are transferred per Zn atom, and in which direction?
: Two electrons, from zinc (oxidized, 0 → +2) to two H⁺ ions (reduced, +1 → 0).

## Unit 4 review

**Review checklist.** Can you:
- tell physical from chemical changes using evidence and particle-level reasoning, including the dissolving-salt case?
- balance equations by inspection and write complete ionic and net ionic equations, deciding which species to split?
- draw and read particle diagrams that conserve atoms and show leftovers and spectators?
- convert among grams, moles, gas volumes and solution volumes with mole ratios; find the limiting reactant, theoretical yield, excess and percent yield?
- calculate an analyte's concentration or mass from titration data with any mole ratio, and predict the direction of titration errors?
- classify reactions as acid–base, redox or precipitation, and assign oxidation numbers?
- identify Brønsted–Lowry acids, bases and conjugate pairs?
- balance a redox reaction from half-reactions in acidic solution?

**Last-minute review.**
- Chemical change = new substance (bonds break and form); physical change = IMFs only. Evidence (gas, precipitate, color, heat) is suggestive, not proof.
- Net ionic: split only dissolved strong electrolytes (soluble salts, strong acids, strong bases). Keep solids, liquids, gases, weak acids and bases together.
- Soluble always: Na⁺, K⁺, NH₄⁺, NO₃⁻ salts. Strong acids: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄.
- Coefficients are mole ratios. Path: g → mol → ratio → mol → unit asked. Limiting reactant: smallest moles ÷ coefficient.
- Titration: equivalence = stoichiometric moles; M₁V₁ = M₂V₂ only for 1 : 1. Extra titrant volume → analyte too high.
- Redox: oxidation = loss of e⁻ (oxidation number up); balance O with H₂O, H with H⁺, charge with e⁻; electrons cancel.
- Conjugate pairs differ by one H⁺; water is amphiprotic.

**Connections.** Mole ratios and limiting reactants return in Unit 6 (enthalpy per mole of reaction), Unit 7 (ICE tables) and Unit 9 (moles of electrons in electrolysis). Net ionic equations and conjugate pairs are the language of Unit 8; titrations become pH titration curves there. Half-reactions become galvanic and electrolytic cells in Unit 9, where cell potentials decide which redox reactions are favorable.

**Practice.** Use *Practice → AP Chemistry → Unit 4* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 4 (topic list, learning objectives, solubility expectation and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapters 4 (stoichiometry, reaction classification, titration), 7 (average bond energies) and 14 (Brønsted–Lowry acids and bases), CC BY 4.0. Enthalpy of vaporization of water (40.7 kJ/mol at 100 °C): OpenStax *Chemistry 2e*, chapter 10. Molar masses from IUPAC standard atomic weights, rounded. Titration and yield data in this unit are hypothetical and labeled as such by context.

# Unit 5 — Kinetics

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). Kinetics data (initial rates, concentration–time graphs, mechanisms) are common free-response settings. **Reading time:** about 55 minutes. **Prerequisites:** Unit 3 (kinetic molecular theory, Maxwell–Boltzmann distribution, Beer–Lambert law), Unit 4 (balanced equations and stoichiometry), natural logarithms.
> **The big idea:** thermodynamics says whether a reaction *can* happen; kinetics says how *fast* it happens. Rates depend on how often particles collide, with enough energy and the right orientation. Rate laws summarize that dependence from experiment, and mechanisms explain it as a sequence of single collisions.

**Learning objectives (paraphrased from the CED):**
- 5.1.A Explain how reaction rate depends on concentration, temperature, surface area, catalysts and other conditions.
- 5.2.A Represent experimental rate data with a rate law (orders and rate constant).
- 5.3.A Identify the rate law from concentration–time data, using integrated rate laws and half-life.
- 5.4.A Write the rate law of an elementary reaction from its stoichiometry.
- 5.5.A Explain rates of elementary reactions with the frequency, energy and orientation of collisions.
- 5.6.A Represent activation energy and the overall energy change with a reaction energy profile.
- 5.7.A Identify reactants, intermediates, products and catalysts in a mechanism.
- 5.8.A Identify the rate law of a mechanism whose first step is rate limiting.
- 5.9.A Identify the rate law when the first step is a fast pre-equilibrium.
- 5.10.A Represent a multistep reaction with an energy profile.
- 5.11.A Explain how a catalyst changes the mechanism and the rate.

| Term | Meaning |
|---|---|
| Rate of reaction | Change in concentration per unit time, scaled by the coefficient so it is the same for every species |
| Rate law | Rate = k[A]^m[B]^n, determined by experiment |
| Order | The exponent of a concentration in the rate law; the overall order is the sum |
| Rate constant (k) | The proportionality constant in the rate law; depends on temperature (and catalyst), not on concentration |
| Half-life (t½) | Time for a reactant's concentration to fall to half its value; constant for first-order reactions |
| Elementary reaction | A single collision or molecular event; its rate law follows from its stoichiometry |
| Molecularity | The number of particles colliding in an elementary step (uni-, bi-, termolecular) |
| Activation energy (Eₐ) | The minimum energy needed to reach the transition state from the reactants |
| Transition state | The highest-energy arrangement along an elementary step; it cannot be isolated |
| Mechanism | The sequence of elementary steps that adds up to the overall reaction |
| Intermediate | Formed in one step and consumed in a later step; not in the overall equation |
| Catalyst | Speeds a reaction by providing a lower-energy path; consumed in one step and regenerated in a later one |
| Rate-determining step | The slowest step in a mechanism, which limits the overall rate |

## 5.1 Reaction Rates

**Why it matters.** Rate decides whether a reaction is useful: a fuel that burns too slowly will not run an engine, and food that spoils quickly needs refrigeration. Rates are measured as concentration changes, and they connect directly to how the particles behave.

**Definition.** The rate of a reaction is how quickly reactants are converted into products, measured as a change in concentration per unit time (usually M/s). Reactant concentrations fall and product concentrations rise, so a rate written from a reactant carries a minus sign to make it positive.

**Rates of different species are linked by the coefficients.** For aA + bB → cC + dD:
$$ \text{rate} = -\frac{1}{a}\frac{\Delta[\text{A}]}{\Delta t} = -\frac{1}{b}\frac{\Delta[\text{B}]}{\Delta t} = \frac{1}{c}\frac{\Delta[\text{C}]}{\Delta t} = \frac{1}{d}\frac{\Delta[\text{D}]}{\Delta t}

!fig ap-chem/conc-time.svg | For A → 2B, product concentration rises twice as fast as reactant concentration falls. The slope of a tangent gives the instantaneous rate. || Concentration versus time: [A] falls from 1.0 M along a leveling curve; [B] rises toward 2.0 M. A dashed tangent touches the [A] curve at 15 s. || 440x290 || Original diagram by PolyFive; computed curve.

**Average versus instantaneous rate.** The average rate over an interval is Δ[concentration]/Δt between two points. The instantaneous rate at one moment is the slope of the tangent there. Rates usually slow down as reactants are used up, because collisions between reactant particles become less frequent.

**What changes the rate (and why).**
- **Concentration** (or partial pressure of a gas): more particles per volume → more frequent collisions.
- **Temperature:** particles move faster, collide more often, and, much more importantly, a larger fraction of collisions have at least the activation energy (topic 5.5).
- **Surface area** of a solid: only surface particles can collide with the other reactant, so a powder reacts faster than a lump.
- **Catalysts:** provide a path with lower activation energy (topic 5.11).

> [!example] Relating rates of different species
> **Given:** 2N₂O₅(g) → 4NO₂(g) + O₂(g). At one moment N₂O₅ is consumed at 0.020 M/s. **Asked:** the rates of formation of NO₂ and O₂, and the rate of reaction.
> $$ \frac{\Delta[\ce{NO2}]}{\Delta t} & = 0.020\ \text{M/s} \times \frac{4}{2} = 0.040\ \text{M/s}
> $$ \frac{\Delta[\ce{O2}]}{\Delta t} & = 0.020\ \text{M/s} \times \frac{1}{2} = 0.010\ \text{M/s}
> $$ \text{rate} & = \frac{1}{2}(0.020\ \text{M/s}) = 0.010\ \text{M/s}
>
> **Answer:** NO₂ forms at 0.040 M/s; O₂ forms at 0.010 M/s; the rate of reaction is 0.010 M/s. **Check:** dividing each species' rate by its coefficient gives the same 0.010 M/s. ✓

> [!example] Average rate from data
> **Given:** [A] falls from 0.500 M to 0.350 M between t = 10.0 s and t = 40.0 s. **Asked:** the average rate of disappearance of A.
> $$ \text{rate} = -\frac{\Delta[\text{A}]}{\Delta t} = -\frac{0.350\ \text{M} - 0.500\ \text{M}}{40.0\ \text{s} - 10.0\ \text{s}} = 5.00 \times 10^{-3}\ \text{M/s}
>
> **Answer:** 5.00 × 10⁻³ M/s. **Check:** positive, as a rate must be, and in concentration per time. ✓

> [!warn] Common confusions
> - **"All species change at the same rate."** Only after dividing by coefficients.
> - **"Temperature speeds reactions mainly by increasing collision frequency."** The bigger effect is the larger fraction of collisions with enough energy.
> - **"A larger lump of solid has more surface."** A given mass has more surface area when it is divided into smaller pieces.

??? Why does powdered zinc react with acid faster than a single piece of the same mass?
: The powder exposes much more surface area, so more zinc atoms can collide with H⁺ ions per second.

## 5.2 Introduction to Rate Law

**Why it matters.** A rate law turns "rate depends on concentration" into a number you can predict with. It cannot be read from the balanced equation; it must come from experiment, and the result is evidence about how the reaction actually happens (topic 5.8).

**The rate law.** For a reaction of A and B:
$$ \text{rate} = k[\text{A}]^m[\text{B}]^n
- m and n are the **orders** with respect to A and B (usually 0, 1 or 2 on the exam); m + n is the **overall order**.
- k is the **rate constant**. It does not change with concentration, but it increases with temperature and with a catalyst.
- The orders are found from data. They are *not* the coefficients of the overall equation (except for an elementary step, topic 5.4).

**What an order means.** If doubling [A] (with everything else constant) multiplies the rate by 2ⁿ, the order in A is n: rate unchanged → zero order; doubled → first order; quadrupled → second order. A zero-order reactant still reacts; its concentration simply does not affect the rate under those conditions.

!fig ap-chem/rate-vs-conc.svg | Rate versus concentration for zero-, first- and second-order dependence. || A flat line for zero order, a straight line through the origin for first order, and an upward-curving parabola for second order. || 480x260 || Original diagram by PolyFive.

**Units of k** depend on the overall order, so that rate always has units of M/s:

| Overall order | Rate law (example) | Units of k |
|---|---|---|
| 0 | rate = k | M/s (M s⁻¹) |
| 1 | rate = k[A] | s⁻¹ |
| 2 | rate = k[A]² or k[A][B] | M⁻¹ s⁻¹ |
| 3 | rate = k[A]²[B] | M⁻² s⁻¹ |

**Hypothetical initial-rate data** for 2NO(g) + O₂(g) → 2NO₂(g), used in the next example:

| Experiment | [NO] (M) | [O₂] (M) | Initial rate (M/s) |
|---|---|---|---|
| 1 | 0.010 | 0.010 | 2.5 × 10⁻⁵ |
| 2 | 0.020 | 0.010 | 1.0 × 10⁻⁴ |
| 3 | 0.010 | 0.020 | 5.0 × 10⁻⁵ |

> [!example] Method of initial rates
> **Given:** the three experiments in the table above.
> **Asked:** the rate law, k with units, and the rate when [NO] = 0.030 M and [O₂] = 0.015 M.
>
> **Method:** compare two experiments in which only one concentration changes.
> - Experiments 1 → 2: [NO] doubles, [O₂] is constant, and the rate rises by a factor of 4 = 2². The reaction is second order in NO.
> - Experiments 1 → 3: [O₂] doubles, [NO] is constant, and the rate rises by a factor of 2 = 2¹. The reaction is first order in O₂.
>
> $$ k & = \frac{\text{rate}}{[\ce{NO}]^2[\ce{O2}]} = \frac{2.5 \times 10^{-5}\ \text{M/s}}{(0.010\ \text{M})^2(0.010\ \text{M})} = 25\ \text{M}^{-2}\text{s}^{-1}
> $$ \text{rate} & = (25\ \text{M}^{-2}\text{s}^{-1})(0.030\ \text{M})^2(0.015\ \text{M}) = 3.4 \times 10^{-4}\ \text{M/s}
>
> **Answer:** rate = k[NO]²[O₂], third order overall; k = 25 M⁻² s⁻¹; predicted rate 3.4 × 10⁻⁴ M/s. **Check:** experiments 2 and 3 give the same k (1.0 × 10⁻⁴ ÷ (0.020² × 0.010) = 25). ✓

> [!warn] Common confusions
> - **Using coefficients as orders.** The 2 in front of NO happens to match its order here, but that is a coincidence of this reaction's mechanism; data decide.
> - **"k changes when concentration changes."** k is constant at a given temperature; the rate changes.
> - **Comparing experiments where two concentrations change at once.** Pick pairs where only one changes, or divide out the known effect first.

> [!tip] Exam angle
> Justify each order with the specific experiments compared and the factor change ("from experiment 1 to 2, [NO] doubles while [O₂] is constant and the rate quadruples, so the reaction is second order in NO"). Always give units of k.

??? A reaction is first order in A and second order in B. By what factor does the rate change if [A] is doubled and [B] is halved?
: Rate ∝ [A][B]², so the factor is 2 × (½)² = ½: the rate halves.

## 5.3 Concentration Changes Over Time

**Why it matters.** Many experiments follow one reactant over time instead of measuring initial rates. The *integrated rate laws* turn such data into a straight-line graph whose shape reveals the order and whose slope gives k. They also predict how much reactant remains at any time, the basis of drug dosing and radioactive dating.

**Integrated rate laws** (on the AP equation sheet):

| Order | Integrated rate law | Linear plot | Slope | Half-life |
|---|---|---|---|---|
| 0 | [A]ₜ − [A]₀ = −kt | [A] vs t | −k | depends on [A]₀ |
| 1 | ln[A]ₜ − ln[A]₀ = −kt | ln[A] vs t | −k | t½ = 0.693/k, constant |
| 2 | 1/[A]ₜ − 1/[A]₀ = kt | 1/[A] vs t | +k | depends on [A]₀ (grows as [A] falls) |

**Identifying the order from data.** Plot [A], ln[A] and 1/[A] against time; the one that is linear identifies the order with respect to A.

!fig ap-chem/integrated-plots.svg | Only one of the three plots is linear; for these data it is ln[A] versus t, so the reaction is first order and k is the negative of the slope. || Three small graphs of the same data: [A] versus t curved, ln[A] versus t a straight falling line, and 1/[A] versus t curved upward. || 480x200 || Original diagram by PolyFive; computed data.

**First-order half-life.** For a first-order reaction, the time to fall to half is the same no matter how much is present:
$$ t_{1/2} = \frac{0.693}{k}
After n half-lives, the fraction remaining is (½)ⁿ. Radioactive decay is a first-order process, which is why every radioactive isotope has a characteristic half-life.

!fig ap-chem/half-life.svg | A first-order reaction loses half of what remains in each equal time interval. || Concentration falls from 0.800 M to 0.400, 0.200 and 0.100 M at 30, 60 and 90 minutes. || 440x280 || Original diagram by PolyFive; computed curve.

> [!example] Deciding the order from a table
> **Given:** t = 0, 30, 60, 90 min; [A] = 0.800, 0.400, 0.200, 0.100 M. **Asked:** the order and k.
>
> **Method:** check which quantity changes by equal steps in equal times. ln[A] falls by the same 0.693 in each interval; 1/[A] rises by growing steps.
> $$ \ln[\text{A}]: & \quad -0.223, -0.916, -1.609, -2.303
> $$ 1/[\text{A}]: & \quad 1.25, 2.50, 5.00, 10.0\ \text{M}^{-1}
> $$ k & = -\text{slope} = \frac{0.693}{30\ \text{min}} = 0.0231\ \text{min}^{-1}
>
> **Answer:** first order (ln[A] falls linearly; also, the concentration halves every 30 min); k = 0.0231 min⁻¹. **Check:** [A] changes by unequal amounts (0.400, 0.200, 0.100 M), so it is not zero order. ✓

> [!example] Concentration at a later time
> **Given:** the same first-order reaction (k = 0.0231 min⁻¹, [A]₀ = 0.800 M). **Asked:** [A] after 45.0 min, and the time for [A] to fall to 10.0% of its initial value.
> $$ \ln[\text{A}]_t & = \ln(0.800) - (0.0231\ \text{min}^{-1})(45.0\ \text{min}) = -0.223 - 1.040 = -1.263
> $$ [\text{A}]_t & = e^{-1.263} = 0.283\ \text{M}
> $$ t & = \frac{\ln[\text{A}]_0 - \ln[\text{A}]_t}{k} = \frac{\ln(1/0.100)}{0.0231\ \text{min}^{-1}} = \frac{2.303}{0.0231\ \text{min}^{-1}} = 99.7\ \text{min}
>
> **Answer:** 0.283 M at 45.0 min; 99.7 min to reach 10.0%. **Check:** 45 min is 1.5 half-lives, and 0.800 × (½)^1.5 = 0.283 M. Falling to 10% takes a little over 3 half-lives (12.5% left after 3), and 99.7 min is about 3.3 × 30 min. ✓

> [!example] Radioactive dating
> **Given:** carbon-14 decays with a half-life of 5730 years. A wood sample has 12.5% of the carbon-14 found in living wood. **Asked:** its age.
> $$ 12.5\% = \left(\tfrac{1}{2}\right)^3 \;\Rightarrow\; 3\ \text{half-lives} = 3 \times 5730\ \text{yr} = 1.72 \times 10^4\ \text{yr}
>
> **Answer:** about 17,200 years. **Check:** with k = 0.693/5730 yr = 1.21 × 10⁻⁴ yr⁻¹, t = ln(8)/k = 2.079/(1.21 × 10⁻⁴ yr⁻¹) = 1.72 × 10⁴ yr. ✓

> [!example] Second and zero order
> **Given:** (a) a second-order reaction with k = 0.500 M⁻¹ s⁻¹ and [A]₀ = 0.200 M; (b) a zero-order reaction with k = 1.5 × 10⁻³ M/s. **Asked:** (a) [A] after 30.0 s; (b) the time to consume 0.120 M of reactant.
> $$ \text{(a)} \quad \frac{1}{[\text{A}]_t} & = \frac{1}{0.200\ \text{M}} + (0.500\ \text{M}^{-1}\text{s}^{-1})(30.0\ \text{s}) = 5.00 + 15.0 = 20.0\ \text{M}^{-1}
> $$ [\text{A}]_t & = 0.0500\ \text{M}
> $$ \text{(b)} \quad t & = \frac{[\text{A}]_0 - [\text{A}]_t}{k} = \frac{0.120\ \text{M}}{1.5 \times 10^{-3}\ \text{M/s}} = 80.\ \text{s}
>
> **Answer:** (a) 0.0500 M; (b) 80. s. **Check:** in (a), the first half-life (to 0.100 M) takes 1/(k[A]₀) = 10.0 s and the next (to 0.0500 M) 20.0 s, so 30.0 s total; second-order half-lives lengthen as [A] falls. ✓

**Lab connection: following a reaction by color.** In the crystal violet experiment, a colored dye reacts with OH⁻ and fades. Absorbance is proportional to concentration (Beer–Lambert law, Unit 3), so plotting ln(absorbance) against time tests for first order without converting to concentration. Hydroxide is kept in large excess so that its concentration barely changes, which lets the dye's order be found by itself.

> [!warn] Common confusions
> - **Using the half-life formula for any order.** t½ = 0.693/k holds only for first order.
> - **Sign of the slope.** ln[A] vs t has slope −k; 1/[A] vs t has slope +k. k itself is always positive.
> - **"First order means the concentration falls by equal amounts."** It falls by equal *fractions* in equal times; equal amounts is zero order.

??? A first-order reaction has a half-life of 12 s. What fraction of reactant remains after 48 s?
: 48 s is four half-lives, so (½)⁴ = 1/16 ≈ 6.25% remains.

??? A plot of 1/[A] versus time is linear with slope 0.040 M⁻¹ s⁻¹. State the order and k.
: Second order in A; k = slope = 0.040 M⁻¹ s⁻¹.

## 5.4 Elementary Reactions

**Why it matters.** An overall equation usually summarizes several simple events. Each simple event, an elementary reaction, is a single collision, and for these (and only these) the rate law can be written directly from the equation.

**Rate law from molecularity.** The rate of a single collision is proportional to the concentration of each colliding particle:

| Elementary step | Molecularity | Rate law |
|---|---|---|
| A → products | unimolecular | rate = k[A] |
| A + B → products | bimolecular | rate = k[A][B] |
| 2A → products | bimolecular | rate = k[A]² |
| A + 2B → products | termolecular | rate = k[A][B]² |

**Termolecular steps are rare** because three particles must arrive at the same place at the same instant with the right energy and orientation. Steps with four or more particles are not considered.

> [!example] Rate law of an elementary step
> **Given:** the elementary step 2NO₂(g) → NO₃(g) + NO(g). **Asked:** the rate law, and the effect of tripling [NO₂].
> - Two NO₂ molecules collide, so the step is bimolecular and second order in NO₂: rate = k[NO₂]².
> - Tripling [NO₂] multiplies the rate by 3² = 9.
>
> **Answer:** rate = k[NO₂]²; the rate increases ninefold. **Check:** the exponent equals the number of NO₂ particles in the collision. ✓

**Exam angle.** Free-response questions often state that a step is elementary and then ask for its rate law; write it from the coefficients and say why ("the step is elementary, so the exponents equal the coefficients"). The reverse inference does not work: a measured rate law that happens to match the overall coefficients is consistent with a one-step mechanism but does not prove one.

> [!warn] Common confusions
> - **Writing a rate law from an overall equation.** Only allowed if the reaction is stated to be elementary.
> - **Molecularity versus order.** Molecularity describes a single step and is always a whole number; order is measured for the overall reaction.

??? Write the rate law for the elementary step NO(g) + O₃(g) → NO₂(g) + O₂(g).
: Rate = k[NO][O₃]: a bimolecular step, first order in each reactant.

## 5.5 Collision Model

**Why it matters.** The collision model explains every factor in topic 5.1 and the meaning of k. It connects rates to the kinetic molecular theory and the Maxwell–Boltzmann distribution from Unit 3.

**Three requirements for a successful collision.**
1. **The particles must collide.** Higher concentration or pressure means more collisions per second.
2. **With enough energy.** The colliding particles' kinetic energy must be at least the activation energy, enough to begin breaking bonds and reach the transition state.
3. **With a suitable orientation.** The atoms that must bond have to meet.

In most reactions only a small fraction of collisions satisfy both energy and orientation; most collisions are unproductive.

!fig ap-chem/collision-orientation.svg | Orientation: the same collision energy succeeds or fails depending on which end of NOCl is struck. || A Cl atom striking the Cl end of NOCl (effective, Cl–Cl can form) and striking the O end (ineffective, bounces off). || 480x208 || Original diagram by PolyFive.

**Temperature and the energy distribution.** Raising the temperature shifts the Maxwell–Boltzmann distribution toward higher energies. The fraction of collisions with energy at least Eₐ (the area under the curve beyond Eₐ) grows sharply, much faster than the collision frequency. That is why modest heating can increase a rate several-fold.

!fig ap-chem/mb-activation.svg | At the higher temperature, a much larger area of the distribution lies beyond the activation energy. || Two collision-energy distributions with Eₐ marked; the higher-temperature curve is lower and broader with much more area past Eₐ. || 440x280 || Original diagram by PolyFive; computed curves.

> [!warn] Common confusions
> - **"Higher temperature lowers the activation energy."** Eₐ is unchanged; more collisions exceed it. A catalyst is what lowers Eₐ.
> - **"Every collision with enough energy reacts."** Orientation must also be right.

> [!tip] Exam angle
> When asked why a temperature increase raises the rate, give both effects but emphasize the larger one: "a greater fraction of collisions have energy equal to or greater than the activation energy." Referring to a Maxwell–Boltzmann graph, point to the area beyond Eₐ.

??? Increasing the concentration of a reactant increases the rate, but raising the temperature increases k. Explain the difference.
: Concentration changes how many collisions occur per second, which the rate law accounts for through [A]; k is unchanged. Temperature changes the fraction of collisions that are energetic enough (and slightly their frequency), which is part of k itself.

## 5.6 Reaction Energy Profile

**Why it matters.** An energy profile is the picture that ties together activation energy, the transition state and the overall energy change. Reading it correctly is required for mechanism and catalyst questions.

**Reading a profile.** The horizontal axis, the *reaction coordinate*, represents progress along the motions that convert reactants into products. The vertical axis is potential energy.
- The peak is the **transition state**, the highest-energy arrangement, in which old bonds are partly broken and new bonds partly formed.
- **Eₐ (forward)** is the energy from reactants up to the transition state.
- **ΔH** is the energy of products minus reactants: negative (products lower) for exothermic, positive for endothermic.
- **Eₐ (reverse)** is from products up to the same transition state: Eₐ(reverse) = Eₐ(forward) − ΔH.

!fig ap-chem/energy-profile.svg | A one-step exothermic reaction: Eₐ is measured from reactants to the transition state, ΔH from reactants to products. || A curve from reactants rising to one peak, then falling to products below the reactants. Arrows show Eₐ and ΔH. || 460x290 || Original diagram by PolyFive.

**Temperature dependence of k.** The Arrhenius equation, k = A e^(−Eₐ/RT), expresses that k rises with temperature and that a larger Eₐ makes k more sensitive to temperature. Calculations with the Arrhenius equation are not assessed on the AP exam, but the qualitative relationship is. (A common rule of thumb, not a law, is that many reactions near room temperature roughly double in rate for a 10 °C rise.)

> [!warn] Common confusions
> - **"An exothermic reaction is fast."** ΔH and Eₐ are independent; a very exothermic reaction can have a large Eₐ and be slow (a match does not light itself).
> - **"The transition state is an intermediate."** A transition state is a peak (momentary, cannot be isolated); an intermediate sits in a valley between peaks.

??? For a reaction, Eₐ(forward) = 75 kJ/mol and ΔH = −40 kJ/mol. What is Eₐ for the reverse reaction?
: Eₐ(reverse) = 75 − (−40) = 115 kJ/mol.

## 5.7 Introduction to Reaction Mechanisms

**Why it matters.** A mechanism is a hypothesis about how a reaction happens at the particle level. Its steps must add up to the overall equation, and its predicted rate law must agree with experiment; agreement supports the mechanism but cannot prove it.

**Parts of a mechanism.**
- **Reactants** and **products** of the overall reaction.
- **Intermediates:** produced in one step and consumed in a later step. They appear in the steps but cancel from the sum; they exist only while the reaction is running.
- **Catalysts:** consumed in an earlier step and regenerated in a later one. They appear in the steps and cancel, but they are present at the start.

**Telling them apart:** an intermediate appears first as a *product*; a catalyst appears first as a *reactant*.

> [!example] Identifying the parts
> **Given:** the proposed mechanism
> $$ \text{Step 1 (slow):} & \quad \ce{NO2 + NO2 -> NO3 + NO}
> $$ \text{Step 2 (fast):} & \quad \ce{NO3 + CO -> NO2 + CO2}
> **Asked:** the overall equation and any intermediate.
>
> **Method:** add the steps and cancel species on both sides.
> $$ \ce{NO2 + NO2 + NO3 + CO -> NO3 + NO + NO2 + CO2}
> $$ \text{Overall:} & \quad \ce{NO2 + CO -> NO + CO2}
>
> **Answer:** overall NO₂ + CO → NO + CO₂; NO₃ is an intermediate (made in step 1, used in step 2). **Check:** one NO₂ cancels from both sides; NO₃ cancels. ✓

Experimental detection of an intermediate is strong evidence for a mechanism; collecting such data is not assessed.

??? In the mechanism H₂O₂ + I⁻ → H₂O + IO⁻, then H₂O₂ + IO⁻ → H₂O + O₂ + I⁻, identify the catalyst and the intermediate.
: I⁻ is the catalyst (consumed in step 1, regenerated in step 2). IO⁻ is the intermediate (produced in step 1, consumed in step 2). The overall reaction is 2H₂O₂ → 2H₂O + O₂.

## 5.8 Reaction Mechanism and Rate Law

**Why it matters.** The slowest step limits the overall rate, the way the narrowest part of a funnel limits flow. So a mechanism predicts a rate law, and comparing that prediction with experiment is how chemists test mechanisms.

**Rule: if the first step is slow (rate determining),** the overall rate law is the rate law of that elementary step. Steps after it are fast and do not affect the rate.

> [!example] Rate law from a slow first step
> **Given:** the mechanism in the topic 5.7 example (step 1 slow). **Asked:** the predicted rate law, and whether it agrees with the experimental rate law rate = k[NO₂]².
> $$ \text{rate} = k_1[\ce{NO2}][\ce{NO2}] = k_1[\ce{NO2}]^2
>
> **Answer:** rate = k[NO₂]², which agrees, so the mechanism is consistent with the data. **Check:** CO does not appear because it reacts only in the fast step after the bottleneck; a reactant can be zero order. ✓

> [!example] Choosing between mechanisms
> **Given:** 2NO₂ + F₂ → 2NO₂F has the experimental rate law rate = k[NO₂][F₂]. Mechanism I is a single termolecular step. Mechanism II is NO₂ + F₂ → NO₂F + F (slow), then F + NO₂ → NO₂F (fast). **Asked:** which mechanism is consistent with the data?
>
> **Answer:** Mechanism I predicts rate = k[NO₂]²[F₂], which does not match. Mechanism II predicts rate = k[NO₂][F₂] from its slow first step, which matches; its steps add up to the overall equation, with F as the intermediate. Mechanism II is consistent (and it avoids an unlikely termolecular collision). **Check:** consistency supports a mechanism but does not prove it. ✓

> [!warn] Common confusions
> - **Using the overall equation's coefficients.** The rate law comes from the slow step.
> - **An intermediate in the final rate law.** A rate law must contain only species present at the start (reactants and catalysts); see topic 5.9 when the slow step involves an intermediate.

??? A mechanism has a slow first step A + B → C and a fast second step C + A → D. What rate law does it predict?
: Rate = k[A][B], from the slow first step.

## 5.9 Pre-Equilibrium Approximation

**Why it matters.** Often the first step is fast and reversible and the slow step comes later, involving an intermediate. The slow step's rate law then contains the intermediate, whose concentration cannot be measured, so it must be replaced using the fast equilibrium.

**Method.**
1. Write the rate law of the slow step.
2. For a fast, reversible first step, set the forward rate equal to the reverse rate: k₁[reactants] = k₋₁[intermediate].
3. Solve for [intermediate] and substitute into the slow-step rate law.

> [!example] Fast equilibrium, then a slow step
> **Given:** for 2NO + O₂ → 2NO₂, a proposed mechanism is
> $$ \text{Step 1 (fast, reversible):} & \quad \ce{2NO <=> N2O2}
> $$ \text{Step 2 (slow):} & \quad \ce{N2O2 + O2 -> 2NO2}
> **Asked:** the predicted rate law.
> $$ \text{rate} & = k_2[\ce{N2O2}][\ce{O2}]
> $$ k_1[\ce{NO}]^2 & = k_{-1}[\ce{N2O2}] \;\Rightarrow\; [\ce{N2O2}] = \frac{k_1}{k_{-1}}[\ce{NO}]^2
> $$ \text{rate} & = \frac{k_2k_1}{k_{-1}}[\ce{NO}]^2[\ce{O2}] = k[\ce{NO}]^2[\ce{O2}]
>
> **Answer:** rate = k[NO]²[O₂], the rate law found in topic 5.2's data. **Check:** the final rate law contains only reactants; the intermediate N₂O₂ has been eliminated. ✓

**A shortcut.** When the slow step follows a fast equilibrium, the predicted rate law has the orders of all species that enter *up to and including* the slow step, with intermediates replaced by the reactants that formed them.

??? Mechanism: Cl₂ ⇌ 2Cl (fast); Cl + CHCl₃ → HCl + CCl₃ (slow); CCl₃ + Cl → CCl₄ (fast). Predict the rate law.
: Slow step: rate = k₂[Cl][CHCl₃]. From the equilibrium, [Cl]² = K[Cl₂], so [Cl] = (K[Cl₂])^½. Rate = k[CHCl₃][Cl₂]^½: a fractional order is possible for an overall rate law.

## 5.10 Multistep Reaction Energy Profile

**Why it matters.** Drawing a multistep profile makes a mechanism's energetics visible: how many steps, where the intermediates are, and which step is slow.

**Features.** Each elementary step has its own peak (transition state). Intermediates sit in the valleys between peaks. The step whose transition state requires the largest climb from the preceding valley has the largest Eₐ and is the slowest step. The overall ΔH is still products minus reactants.

!fig ap-chem/multistep-profile.svg | A two-step mechanism: the intermediate lies in the valley; the first step has the larger activation energy and is rate determining. || A curve with two peaks separated by a valley labeled intermediate; Eₐ1 from reactants to the first peak is larger than Eₐ2 from the intermediate to the second peak. || 460x290 || Original diagram by PolyFive.

> [!example] Matching a profile to a mechanism
> **Given:** a profile with three peaks, the second peak rising farthest above the valley before it, and products lower than reactants. **Asked:** the number of steps, intermediates, the rate-determining step, and the sign of ΔH.
>
> **Answer:** three elementary steps (one per peak); two intermediates (the two valleys); step 2 is rate determining (largest climb from its starting valley); ΔH < 0 (exothermic). **Check:** count peaks for steps and valleys for intermediates. ✓

??? On a two-step profile, the second peak is higher in absolute energy than the first, but it starts from a deep valley. How do you decide which step is slower?
: Compare the activation energy of each step, measured from the energy just before that step (reactants for step 1, the intermediate valley for step 2) to its peak. The larger climb is the slower step.

## 5.11 Catalysis

**Why it matters.** Most industrial chemistry and nearly all biochemistry depend on catalysts: enzymes, catalytic converters and acid catalysts make slow reactions practical without being used up.

**How a catalyst works.** A catalyst increases the rate by providing a different mechanism with a lower activation energy, so a larger fraction of collisions are successful at the same temperature, and/or by increasing the number of effective collisions (for example by holding reactants in a favorable orientation). It is consumed in an early step and regenerated later, so its net amount is unchanged.

!fig ap-chem/catalyst-profile.svg | A catalyst changes the path, not the starting and ending energies: ΔH is unchanged and the highest barrier is lower. || Uncatalyzed path with one high peak; catalyzed path, dashed, with two lower peaks and an intermediate between them, between the same reactant and product levels. || 460x290 || Original diagram by PolyFive.

**Kinds of catalysis named in the CED.**
- **Binding catalysts (enzymes):** the catalyst binds the reactant(s), forming a new intermediate; the bound reactants are better oriented or react with a lower Eₐ.
- **Acid–base catalysis:** a reactant or intermediate gains or loses a proton, opening a new path with new intermediates.
- **Surface catalysis:** reactants bind to a solid surface (for example a metal), weakening bonds and bringing them together; catalytic converters work this way.

**What a catalyst does not change.** ΔH of the reaction, the energies of reactants and products, and (Unit 7) the position of equilibrium. It speeds the forward and reverse reactions equally.

> [!example] Catalyst in a mechanism and rate law
> **Given:** iodide ion catalyzes the decomposition of hydrogen peroxide:
> $$ \text{Step 1 (slow):} & \quad \ce{H2O2 + I^- -> H2O + IO^-}
> $$ \text{Step 2 (fast):} & \quad \ce{H2O2 + IO^- -> H2O + O2 + I^-}
> **Asked:** the overall reaction, the predicted rate law and the role of I⁻.
>
> **Answer:** overall 2H₂O₂ → 2H₂O + O₂. Rate = k[H₂O₂][I⁻], from the slow step; the rate depends on the catalyst's concentration even though I⁻ does not appear in the overall equation. I⁻ is consumed in step 1 and regenerated in step 2. **Check:** IO⁻ is the intermediate; adding the steps cancels I⁻ and IO⁻. ✓

> [!warn] Common confusions
> - **"A catalyst is not used in the reaction."** It is used and regenerated; it takes part in the mechanism.
> - **"A catalyst increases the energy of collisions."** It lowers the energy needed, by changing the path.
> - **"A catalyst shifts equilibrium toward products."** It only helps the system reach equilibrium faster.

> [!tip] Exam angle
> Explaining a catalyst's effect: "the catalyst provides an alternative reaction pathway (mechanism) with a lower activation energy, so a greater fraction of collisions have sufficient energy to react." On a profile, draw the catalyzed curve with the same start and end levels and lower peaks.

??? Adding a catalyst to a reaction at equilibrium: what happens to the forward rate, the reverse rate and the amounts of products?
: Both rates increase by the same factor, so the equilibrium amounts are unchanged.

## Unit 5 review

**Review checklist.** Can you:
- relate the rates of different species with coefficients, and find average and instantaneous rates?
- explain the effects of concentration, temperature, surface area and catalysts at the particle level?
- find orders and k (with units) from initial-rate data, and use a rate law to predict a rate?
- identify the order from [A], ln[A] or 1/[A] plots, use the integrated rate laws and the first-order half-life?
- write rate laws for elementary steps and explain why termolecular steps are rare?
- use collision theory and the Maxwell–Boltzmann distribution to explain temperature effects?
- read and draw one-step and multistep energy profiles, including Eₐ, ΔH and intermediates?
- identify intermediates and catalysts in a mechanism and derive its rate law, with a slow first step or a fast pre-equilibrium?
- explain how a catalyst works and what it does not change?

**Last-minute review.**
- Rate = −(1/a)Δ[A]/Δt; divide each species' rate by its coefficient.
- Rate = k[A]^m[B]^n from data, not coefficients. Doubling [A]: rate ×1 (0), ×2 (1), ×4 (2). k units make rate M/s.
- Linear plot: [A] → 0 order (slope −k); ln[A] → 1st (slope −k); 1/[A] → 2nd (slope +k). t½ = 0.693/k for first order only.
- Elementary steps: rate law from molecularity. Slow first step → its rate law. Fast equilibrium first → substitute for the intermediate.
- Intermediate: first appears as a product. Catalyst: first appears as a reactant; regenerated.
- Higher T: greater fraction of collisions ≥ Eₐ (Eₐ unchanged). Catalyst: new path, lower Eₐ, same ΔH, same K.

**Connections.** The Maxwell–Boltzmann distribution comes from Unit 3. Beer–Lambert absorbance is a common way to follow concentration over time. In Unit 7, equilibrium is reached when forward and reverse rates become equal, and a catalyst does not change K. In Unit 9, a reaction can be thermodynamically favorable but kinetically slow (under "kinetic control") because of a large activation energy.

**Practice.** Use *Practice → AP Chemistry → Unit 5* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 5 (topic list, learning objectives, equation-sheet relationships and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapter 12 (kinetics: rates, rate laws, integrated rate laws, collision theory, mechanisms and catalysis) and chapter 21 (carbon-14 half-life of 5730 years), CC BY 4.0. The mechanisms for NO₂ + CO, 2NO₂ + F₂, 2NO + O₂ and the iodide-catalyzed decomposition of H₂O₂ are standard textbook examples. Rate data and rate constants in the worked examples are hypothetical unless a source is named.

# Unit 6 — Thermochemistry

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). Calorimetry, Hess's law and enthalpy calculations appear often in free-response questions, frequently inside a larger lab setting. **Reading time:** about 50 minutes. **Prerequisites:** Unit 3 (intermolecular forces), Unit 4 (balanced equations, moles and stoichiometry), Unit 5 (energy profiles and activation energy).
> **The big idea:** energy is conserved. When a reaction or physical change occurs, energy moves between the *system* (the substances changing) and the *surroundings* (everything else). Breaking attractions absorbs energy; forming attractions releases it. The enthalpy change, ΔH, measures the net heat exchanged at constant pressure, and it can be measured (calorimetry) or calculated (bond enthalpies, enthalpies of formation, Hess's law).

**Learning objectives (paraphrased from the CED):**
- 6.1.A Explain the relationship between experimental temperature changes and whether a process is endothermic or exothermic.
- 6.2.A Represent a chemical or physical change with an energy diagram.
- 6.3.A Explain, at the particle level, how heat transfers between systems at different temperatures until thermal equilibrium.
- 6.4.A Calculate heat transfer using specific heat, mass and temperature change, including calorimetry data.
- 6.5.A Explain the energy changes of phase transitions and calculate the heat involved.
- 6.6.A Calculate the enthalpy change of a reaction from the amount of substance that reacts.
- 6.7.A Calculate an enthalpy of reaction from bond enthalpies and relate it to bonds broken and formed.
- 6.8.A Calculate an enthalpy of reaction from standard enthalpies of formation.
- 6.9.A Calculate an enthalpy of reaction by combining reactions (Hess's law).

| Term | Meaning |
|---|---|
| System / surroundings | The substances being studied / everything else that can exchange energy with them |
| Heat (q) | Energy transferred because of a temperature difference; positive when the system gains heat |
| Temperature | A measure of the average kinetic energy of the particles |
| Endothermic | The system absorbs energy; ΔH > 0; the surroundings cool |
| Exothermic | The system releases energy; ΔH < 0; the surroundings warm |
| Specific heat capacity (c) | Energy needed to raise 1 g of a substance by 1 °C, in J/(g·°C) |
| Enthalpy change (ΔH) | Heat exchanged by a reaction at constant pressure, in kJ per mole of reaction as written |
| Bond enthalpy | Average energy needed to break one mole of a given bond in the gas phase; always positive |
| Standard enthalpy of formation (ΔH°f) | ΔH for forming one mole of a compound from its elements in their standard states |
| Hess's law | ΔH for an overall reaction is the sum of ΔH for any set of steps that add up to it |

**Equation-sheet relationships used in this unit:** q = mcΔT; ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants); ΔH°rxn = Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed). The specific heat of water, 4.18 J/(g·°C), is supplied on the exam.

> [!note] Sign conventions in one place
> - **q** is from the point of view of whatever you are calculating it for. Water that warms has q > 0.
> - **q(reaction) = −q(surroundings).** Energy lost by one is gained by the other.
> - **ΔH < 0** means exothermic (energy leaves the system); **ΔH > 0** means endothermic.
> - Units: q in J or kJ; ΔH in kJ/mol of reaction (per mole of the reaction as the equation is written).

## 6.1 Endothermic and Exothermic Processes

**Why it matters.** Whether a process releases or absorbs energy decides practical things: a hand warmer must be exothermic, a cold pack endothermic, and a fuel is useful because its combustion releases a lot of energy per gram. In the lab you never measure "the energy of a reaction" directly; you measure a temperature change of the surroundings and infer the sign from it.

**Reading a temperature change.** Put a thermometer in the solution where a reaction happens. The thermometer measures the surroundings (mostly the water), not the reacting particles.
- **Temperature rises:** the system released energy into the water → **exothermic**, ΔH < 0. Examples: combustion, neutralization of a strong acid by a strong base, dissolving NaOH or CaCl₂ in water, freezing and condensation.
- **Temperature falls:** the system absorbed energy from the water → **endothermic**, ΔH > 0. Examples: dissolving NH₄NO₃ or KNO₃ in water (cold packs), melting, boiling, decomposing CaCO₃ by heating, photosynthesis.

**Physical changes count too.** Phase changes and dissolving are processes with enthalpy changes. Melting, vaporization and sublimation require energy to overcome intermolecular attractions, so they are endothermic; freezing, condensation and deposition are exothermic.

**The particle explanation.** Energy is absorbed when attractions are *broken* (bonds, ion–ion attractions, intermolecular forces) and released when attractions are *formed*. Whether a process is endothermic or exothermic depends on which is larger. That idea returns in topics 6.7 to 6.9.

> [!example] Classifying from data
> **Given:** 2.0 g of solid KOH dissolves in 50 mL of water and the temperature rises from 21.5 °C to 31.8 °C. **Asked:** is dissolving KOH endothermic or exothermic? What is the sign of ΔH?
>
> **Answer:** the water warmed, so it gained energy that the dissolving process released. Dissolving KOH is exothermic and ΔH < 0. **Check:** the energy released forming ion–dipole attractions must exceed the energy needed to separate the ions in the solid. ✓

> [!warn] Common confusions
> - **"The thermometer measures the reaction's temperature."** It measures the solution, which is the surroundings. If the solution gets colder, the reaction absorbed energy.
> - **"Breaking bonds releases energy."** Breaking any attraction always requires energy. Energy is released only when new attractions form.
> - **"Endothermic reactions cannot happen on their own."** Many do (an ice pack, ice melting on a warm day). Favorability is a Unit 9 question that depends on entropy too.

??? A student mixes two solutions and the beaker feels cold. Which way did energy move, and what is the sign of ΔH for the process?
: Energy moved from the surroundings (the water and the beaker) into the reacting system, so the process is endothermic and ΔH > 0.

??? Is condensation of steam endothermic or exothermic? Explain at the particle level.
: Exothermic. Intermolecular attractions form between water molecules as they come together, and forming attractions releases energy.

## 6.2 Energy Diagrams

**Why it matters.** An energy diagram turns the sign of ΔH into a picture you can reason with, and the exam asks you to draw and label one.

**How to draw one.** Draw a vertical axis labeled potential energy (or enthalpy). Draw a horizontal level for the reactants and another for the products. The vertical gap from reactants to products is ΔH.
- **Exothermic:** products lower than reactants; ΔH < 0; the energy difference is released to the surroundings.
- **Endothermic:** products higher than reactants; ΔH > 0; the energy difference is absorbed from the surroundings.

!fig ap-chem/exo-endo.svg | Products below reactants means energy was released (ΔH < 0); products above reactants means energy was absorbed (ΔH > 0). || Two energy diagrams side by side. In the exothermic one the products level lies below the reactants level; in the endothermic one it lies above. Double arrows mark ΔH. || 480x262 || Original diagram by PolyFive.

**Connecting to Unit 5.** A reaction energy profile adds the path between reactants and products: a hump whose top is the transition state. The activation energy is measured from reactants to the top; ΔH is still reactants to products. A catalyst lowers the hump but leaves both levels, and so ΔH, unchanged.

**Why products can sit lower.** Lower potential energy means stronger attractions overall. Products of an exothermic reaction are held together by stronger bonds (or more of them) than the reactants were.

> [!warn] Common confusions
> - **"A larger activation energy means a larger ΔH."** They are separate quantities: one is the barrier, the other is the difference between the start and end levels.
> - **"Exothermic products have more energy because energy was produced."** Energy left the system, so the products have *less* potential energy.

> [!tip] Exam angle
> When asked to draw a diagram, label the axis, the reactant and product levels, and ΔH with its sign. If the question involves kinetics, also show the transition state and Eₐ from the reactant level.

??? On an energy diagram the products lie 92 kJ below the reactants. State ΔH and whether the surroundings warm or cool.
: ΔH = −92 kJ; the reaction is exothermic, so the surroundings warm.

## 6.3 Heat Transfer and Thermal Equilibrium

**Why it matters.** Calorimetry works only because energy moves predictably from a hotter object to a colder one until their temperatures match. Explaining this at the particle level is a common short-answer question.

**The particle picture.** Temperature is proportional to the average kinetic energy of the particles. When a hot object touches a cold one, particles collide at the boundary. In those collisions faster particles tend to lose kinetic energy and slower particles tend to gain it. The hot object's particles slow down on average and the cold object's speed up, so energy flows from hot to cold as heat.

**Thermal equilibrium.** Heat flows until both objects reach the same temperature. After that, collisions still transfer energy in both directions, but the net transfer is zero.

**Conservation of energy.** In an isolated system the energy lost by the hot object equals the energy gained by the cold one:
$$ q_{\text{lost}} = -q_{\text{gained}} \quad\text{or}\quad q_{\text{hot}} + q_{\text{cold}} = 0

!fig ap-chem/thermal-equilibrium.svg | The metal's temperature falls a long way and the water's rises only slightly, because the water has a much larger heat capacity. Both end at 25.2 °C. || Temperature versus time: the metal curve falls steeply from 95 °C and the water curve rises slowly from 22 °C; both level off at 25.2 °C. || 440x280 || Original diagram by PolyFive; computed curve.

**Why the temperature changes differ.** Equal amounts of energy flow out of the metal and into the water, but water needs far more energy per degree (higher specific heat, and here twice the mass). So the metal's temperature drops about 70 °C while the water's rises about 3 °C.

> [!example] Mixing hot and cold water
> **Given:** 50.0 g of water at 80.0 °C is mixed with 100.0 g of water at 20.0 °C in an insulated container. **Asked:** the final temperature.
> Heat lost by the hot water equals heat gained by the cold water; c is the same on both sides and cancels.
> $$ 50.0(80.0 - T_f) & = 100.0(T_f - 20.0)
> $$ 4000 - 50.0\,T_f & = 100.0\,T_f - 2000
> $$ 150.0\,T_f & = 6000
> $$ T_f & = 40.0\ ^\circ\text{C}
>
> **Answer:** 40.0 °C. The specific heat cancels because both samples are water. **Check:** the final temperature lies between 20.0 and 80.0 °C, closer to the larger sample's starting temperature. ✓

> [!warn] Common confusions
> - **"Cold flows into the warm object."** Only energy flows, and always from hotter to colder.
> - **"At equilibrium the particles stop exchanging energy."** Exchanges continue in both directions; the *net* transfer is zero.
> - **"Equal energy transfer means equal temperature change."** The temperature change depends on each object's mass and specific heat.

??? A 10 g iron nail at 200 °C is dropped into 1.0 kg of water at 20 °C. Which object's temperature changes more, and why?
: The nail's. Both exchange the same amount of energy, but the water has a far larger heat capacity (more mass and a higher specific heat), so its temperature hardly changes.

## 6.4 Heat Capacity and Calorimetry

**Why it matters.** Calorimetry is the main laboratory method for measuring ΔH, and q = mcΔT appears in almost every thermochemistry free-response question.

**Specific heat and heat capacity.**
- **Specific heat capacity, c:** energy to raise 1 g by 1 °C. Water: 4.18 J/(g·°C), unusually high because of hydrogen bonding. Metals are low (copper 0.385, iron 0.449, aluminum 0.897 J/(g·°C)).
- **Heat capacity, C:** energy to raise a whole object by 1 °C (C = mc), in J/°C.
- **Molar heat capacity:** energy to raise 1 mol by 1 °C.

$$ q = mc\Delta T \qquad \Delta T = T_{\text{final}} - T_{\text{initial}}

A change of 1 °C equals a change of 1 K, so ΔT has the same value in either unit.

**Coffee-cup calorimetry.** A reaction runs in water inside an insulated cup at constant (atmospheric) pressure, so the heat measured is ΔH. The solution absorbs (or supplies) the heat:
$$ q_{\text{rxn}} = -q_{\text{soln}} = -m_{\text{soln}}\,c\,\Delta T

!fig ap-chem/calorimeter.svg | A simple constant-pressure calorimeter: nested foam cups and a lid reduce heat loss; the thermometer reads the solution temperature. || A foam cup inside a second foam cup, with a lid, a thermometer and a stirrer dipping into the solution. || 440x292 || Original diagram by PolyFive.

**The steps for ΔH from calorimetry data.**
1. Find the mass of the solution (volume × density; assume 1.00 g/mL for dilute aqueous solutions unless told otherwise). Include the mass of any dissolved solid.
2. Compute q(solution) = mcΔT with the sign of ΔT.
3. q(reaction) = −q(solution).
4. Divide by the moles of the limiting reactant (scaled to the coefficients) to get ΔH in kJ/mol.

**Assumptions and error.** The method assumes no heat is lost to the cup or the air, the solution's density and specific heat equal water's, and the reaction is complete. Heat loss to the surroundings makes the measured |ΔT|, and so |ΔH|, too small for both exothermic and endothermic processes.

> [!example] Heat to warm water
> **Given:** 250.0 g of water is heated from 21.0 °C to 34.5 °C. **Asked:** the heat absorbed.
> $$ q = (250.0\ \text{g})(4.184\ \text{J/(g·°C)})(13.5\ ^\circ\text{C}) = 1.41 \times 10^4\ \text{J} = 14.1\ \text{kJ}
>
> **Answer:** 14.1 kJ, positive because the water gained energy. **Check:** about 1 kJ per degree for 250 g, which matches 250 × 4.18 ≈ 1050 J/°C. ✓

> [!example] Identifying a metal by its specific heat
> **Given:** 50.0 g of a metal at 95.0 °C is placed in 100.0 g of water at 22.0 °C; the final temperature is 25.2 °C. **Asked:** the metal's specific heat.
> $$ q_{\text{water}} & = (100.0)(4.184)(25.2 - 22.0) = 1.34 \times 10^3\ \text{J}
> $$ q_{\text{metal}} & = -1.34 \times 10^3\ \text{J}
> $$ c_{\text{metal}} & = \frac{-1.34 \times 10^3\ \text{J}}{(50.0\ \text{g})(25.2 - 95.0)\ ^\circ\text{C}} = 0.38\ \text{J/(g·°C)}
>
> **Answer:** 0.38 J/(g·°C), consistent with copper (0.385). ΔT of the water, 3.2 °C, has two significant figures, which limits the answer. **Check:** a metal's specific heat is far below water's, as expected. ✓

> [!example] Enthalpy of neutralization
> **Given:** 50.0 mL of 1.00 M HCl and 50.0 mL of 1.00 M NaOH, both at 21.0 °C, are mixed in a coffee-cup calorimeter. The temperature rises to 27.7 °C. Assume the solution's density is 1.00 g/mL and c = 4.184 J/(g·°C). **Asked:** ΔH for H⁺(aq) + OH⁻(aq) → H₂O(l).
> $$ q_{\text{soln}} & = (100.0\ \text{g})(4.184)(6.7\ ^\circ\text{C}) = 2.8 \times 10^3\ \text{J}
> $$ q_{\text{rxn}} & = -2.8 \times 10^3\ \text{J}
> $$ n(\ce{H2O}) & = (0.0500\ \text{L})(1.00\ \text{M}) = 0.0500\ \text{mol}
> $$ \Delta H & = \frac{-2.8\ \text{kJ}}{0.0500\ \text{mol}} = -56\ \text{kJ/mol}
>
> **Answer:** about −56 kJ/mol. **Check:** the mass is the combined 100.0 g of solution, not 50.0 g; the sign is negative because the solution warmed. Accepted values for strong acid–strong base neutralization are close to −56 kJ/mol. ✓

> [!example] Enthalpy of solution (a cold pack)
> **Given:** 5.00 g of NH₄NO₃ (molar mass 80.04 g/mol) dissolves in 100.0 g of water and the temperature falls by 3.6 °C. Use c = 4.184 J/(g·°C). **Asked:** ΔH of solution in kJ/mol.
> $$ q_{\text{soln}} & = (105.0\ \text{g})(4.184)(-3.6\ ^\circ\text{C}) = -1.6 \times 10^3\ \text{J}
> $$ q_{\text{rxn}} & = +1.6 \times 10^3\ \text{J}
> $$ n & = 5.00\ \text{g} \div 80.04\ \text{g/mol} = 0.0625\ \text{mol}
> $$ \Delta H & = \frac{+1.58\ \text{kJ}}{0.0625\ \text{mol}} = +25\ \text{kJ/mol}
>
> **Answer:** about +25 kJ/mol (the reference value is about +25.7). The mass includes the dissolved solid. **Check:** the water cooled, so the process is endothermic and ΔH is positive. ✓

> [!warn] Common confusions
> - **Using the mass of the solid instead of the solution.** The temperature change is the solution's, so m is the solution's mass.
> - **Forgetting the sign flip.** The solution and the reaction have heats of opposite sign.
> - **Dividing by the wrong moles.** Use the limiting reactant. If 50.0 mL of 1.00 M HCl reacts with excess NaOH, n = 0.0500 mol, whatever the total volume.
> - **"More solution means a larger ΔH."** A larger mass of water gives a smaller ΔT for the same q; ΔH per mole is unchanged.

> [!tip] Exam angle
> Lab-based FRQs ask for the effect of an error. Heat lost to the cup or air → measured |ΔT| too small → |ΔH| too small. Spilled solid → fewer moles reacted, but the calculation still uses the weighed mass → |ΔH| too small. A thermometer that reads high at every point does not change ΔT. The CED's hand-warmer lab (an exothermic process measured with a calorimeter) uses exactly this reasoning.

??? Why does a coffee-cup calorimeter measure ΔH rather than some other kind of energy change?
: It is open to the atmosphere, so the reaction occurs at constant pressure, and heat at constant pressure is ΔH.

??? 100.0 g of solution warms by 4.0 °C when 0.020 mol of a solid dissolves. What is ΔH of solution? (c = 4.18 J/(g·°C))
: q(soln) = 100.0 × 4.18 × 4.0 = 1.67 × 10³ J, so q(rxn) = −1.67 kJ and ΔH = −1.67 kJ ÷ 0.020 mol ≈ −84 kJ/mol.

## 6.5 Energy of Phase Changes

**Why it matters.** Steam burns are worse than boiling-water burns, and sweating cools the body: both come from the large energies of phase changes. Heating-curve questions combine q = mcΔT with these energies.

**During a phase change the temperature is constant.** The energy added overcomes intermolecular attractions (potential energy rises), not the average kinetic energy, so temperature does not rise until the change is complete.
- **Enthalpy of fusion, ΔH_fus:** energy to melt 1 mol of solid at its melting point. Water: 6.01 kJ/mol.
- **Enthalpy of vaporization, ΔH_vap:** energy to vaporize 1 mol of liquid at its boiling point. Water: 40.7 kJ/mol at 100 °C.
- Freezing and condensation release the same amounts: ΔH_freeze = −ΔH_fus and ΔH_cond = −ΔH_vap.

**Why ΔH_vap is much larger than ΔH_fus.** Melting only loosens the structure; molecules in the liquid still touch and attract one another. Vaporizing separates the molecules almost completely, so nearly all attractions must be overcome.

**Stronger intermolecular forces → larger ΔH_vap and higher boiling point.** This links Unit 3 to Unit 6.

!fig ap-chem/heating-curve.svg | Sloped segments: q = mcΔT for one phase. Flat segments: q = n × ΔH for the phase change. Boiling takes by far the most energy. || Heating curve of 1.00 mol of water: a short rise for ice, a short flat segment at 0 °C, a rise for liquid water, a long flat segment at 100 °C and a short rise for steam. || 480x296 || Original diagram by PolyFive; computed from the data in the text.

> [!example] Melting ice
> **Given:** 36.0 g of ice at 0 °C. ΔH_fus = 6.01 kJ/mol. **Asked:** the heat needed to melt it.
> $$ n = \frac{36.0\ \text{g}}{18.02\ \text{g/mol}} = 2.00\ \text{mol} \qquad q = (2.00\ \text{mol})(6.01\ \text{kJ/mol}) = 12.0\ \text{kJ}
>
> **Answer:** 12.0 kJ absorbed. **Check:** no ΔT appears, because the temperature stays at 0 °C while the ice melts. ✓

> [!example] A multi-step heating calculation
> **Given:** 18.0 g of ice at −10.0 °C is heated to liquid water at 25.0 °C. c(ice) = 2.09 J/(g·°C), c(water) = 4.184 J/(g·°C), ΔH_fus = 6.01 kJ/mol. **Asked:** the total heat.
> $$ q_1 & = (18.0)(2.09)(10.0) = 376\ \text{J}
> $$ q_2 & = (0.999\ \text{mol})(6010\ \text{J/mol}) = 6.00 \times 10^3\ \text{J}
> $$ q_3 & = (18.0)(4.184)(25.0) = 1.88 \times 10^3\ \text{J}
> $$ q & = 376 + 6003 + 1883 = 8.26 \times 10^3\ \text{J}
>
> **Answer:** 8.26 kJ. Step 1 warms the ice to 0 °C, step 2 melts it, step 3 warms the liquid. **Check:** melting is the largest step, as the heating curve shows. Use one unit (J here) throughout. ✓

> [!warn] Common confusions
> - **"Adding heat always raises the temperature."** Not during a phase change.
> - **"Boiling breaks covalent bonds in water."** Boiling separates molecules; the O–H bonds stay intact.
> - **Using q = mcΔT across a phase change.** Split the problem into separate steps at each phase boundary.

??? Why does steam at 100 °C cause a worse burn than the same mass of water at 100 °C?
: Steam that condenses on the skin releases ΔH_vap (40.7 kJ/mol) before the resulting water even begins to cool, so it delivers much more energy.

??? Substance X has a larger ΔH_vap than substance Y. What does that suggest about their intermolecular forces and boiling points?
: X has stronger intermolecular attractions, so it likely has the higher boiling point.

## 6.6 Introduction to Enthalpy of Reaction

**Why it matters.** A thermochemical equation tells you exactly how much energy accompanies a given amount of reaction, so energy can be treated like any other stoichiometric quantity.

**Reading a thermochemical equation.**
$$ \ce{N2(g) + 3H2(g) -> 2NH3(g)} \qquad \Delta H = -92.2\ \text{kJ}

This means 92.2 kJ is released for every 1 mol N₂ and 3 mol H₂ that react, forming 2 mol NH₃. The value is "per mole of reaction" as written.

**Rules for manipulating ΔH** (used again in Hess's law):
- **Reverse the equation:** change the sign of ΔH. 2NH₃ → N₂ + 3H₂ has ΔH = +92.2 kJ.
- **Multiply the coefficients by a factor:** multiply ΔH by the same factor. ½N₂ + ³⁄₂H₂ → NH₃ has ΔH = −46.1 kJ.
- **States matter:** forming H₂O(l) releases more energy than forming H₂O(g), because condensation is also exothermic.

**Enthalpy as a stoichiometric quantity.** Treat the ΔH as "kJ per the moles shown in the equation" and use it as a conversion factor.

> [!example] Heat released when ammonia forms
> **Given:** N₂ + 3H₂ → 2NH₃, ΔH = −92.2 kJ. **Asked:** the heat released when 10.0 g of NH₃ (17.03 g/mol) forms.
> $$ n(\ce{NH3}) & = 10.0\ \text{g} \div 17.03\ \text{g/mol} = 0.587\ \text{mol}
> $$ q & = 0.587\ \text{mol}\ \ce{NH3} \times \frac{-92.2\ \text{kJ}}{2\ \text{mol}\ \ce{NH3}} = -27.1\ \text{kJ}
>
> **Answer:** 27.1 kJ is released. **Check:** 0.587 mol is about 0.3 of the 2 mol in the equation, and 0.3 × 92.2 ≈ 27. ✓

> [!example] Energy from burning methane
> **Given:** CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = −890.5 kJ (calculated in 6.8). **Asked:** the heat released by burning 8.00 g of CH₄ (16.04 g/mol).
> $$ n = 8.00 \div 16.04 = 0.499\ \text{mol} \qquad q = 0.499 \times (-890.5\ \text{kJ}) = -444\ \text{kJ}
>
> **Answer:** 444 kJ is released. **Check:** half a mole releases about half of 890 kJ. ✓

> [!warn] Common confusions
> - **"ΔH is per gram."** It is per mole of reaction as written; convert grams to moles first.
> - **Forgetting to divide by the coefficient** of the substance you are given.
> - **Ignoring states.** The same equation with H₂O(g) instead of H₂O(l) has a different ΔH.

??? For 2H₂(g) + O₂(g) → 2H₂O(l), ΔH = −571.6 kJ. What is ΔH for H₂O(l) → H₂(g) + ½O₂(g)?
: Reverse and halve: +285.8 kJ.

## 6.7 Bond Enthalpies

**Why it matters.** Bond enthalpies explain *why* a reaction is exothermic or endothermic, and they let you estimate ΔH when no formation data are available.

**The idea.** Imagine the reaction in two steps: break every bond in the reactants (energy absorbed, positive), then form every bond in the products (energy released, negative).
$$ \Delta H \approx \sum D(\text{bonds broken}) - \sum D(\text{bonds formed})

A reaction is exothermic when the bonds formed are stronger, in total, than the bonds broken.

**Bond enthalpy facts.**
- Always positive: breaking a bond always takes energy.
- Multiple bonds between the same atoms are stronger than single bonds (C≡C > C=C > C–C), and shorter.
- Tabulated values are *averages* over many compounds, so the result is an estimate. It assumes all species are gases.

!fig ap-chem/bond-enthalpy-steps.svg | Breaking all the bonds in CH₄ and 2O₂ absorbs 2642 kJ; forming all the bonds in CO₂ and 2H₂O releases 3466 kJ, so the reaction releases about 824 kJ overall. || Energy diagram: an upward arrow from reactants to separated atoms (+2642 kJ), a downward arrow from separated atoms to products (−3466 kJ), and ΔH ≈ −824 kJ between reactants and products. || 480x246 || Original diagram by PolyFive; values from the worked example.

> [!example] Combustion of methane from bond enthalpies
> **Given (typical average bond enthalpies, kJ/mol, as supplied with a problem):** C–H 413, O=O 495, C=O 799, O–H 467. Reaction: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g). **Asked:** an estimate of ΔH.
> $$ \text{broken} & = 4(413) + 2(495) = 2642\ \text{kJ}
> $$ \text{formed} & = 2(799) + 4(467) = 3466\ \text{kJ}
> $$ \Delta H & \approx 2642 - 3466 = -824\ \text{kJ}
>
> **Answer:** about −824 kJ. **Check:** the value from enthalpies of formation (topic 6.8, with H₂O(g)) is −802.5 kJ. The difference shows that average bond enthalpies give an estimate. Count the bonds: CH₄ has 4 C–H; each CO₂ has 2 C=O; each H₂O has 2 O–H. ✓

> [!example] Hydrogen chloride
> **Given:** H–H 436, Cl–Cl 243, H–Cl 431 kJ/mol. **Asked:** ΔH for H₂(g) + Cl₂(g) → 2HCl(g).
> $$ \Delta H \approx (436 + 243) - 2(431) = -183\ \text{kJ}
>
> **Answer:** about −183 kJ, close to 2 × ΔH°f(HCl) = 2(−92.3) = −184.6 kJ. **Check:** two H–Cl bonds form, so 431 is doubled. ✓

**Physical processes follow the same logic.** Dissolving an ionic solid means separating the ions (absorbs energy), separating some water molecules (absorbs energy) and forming ion–dipole attractions (releases energy). The sign of the enthalpy of solution depends on the balance.

!fig ap-chem/dissolution-energy.svg | For NH₄NO₃ the energy released by hydration is slightly less than the energy needed to separate the ions and the water molecules, so dissolving is endothermic overall. || Energy diagram: upward steps for separating ions and separating water molecules, a downward step for forming hydrated ions, ending slightly above the starting level. || 480x246 || Original diagram by PolyFive; schematic, not to scale.

> [!warn] Common confusions
> - **Writing formed − broken.** The bond-enthalpy equation is broken − formed; the formation equation is products − reactants. Mixing them flips the sign.
> - **"Bonds store energy that is released when they break."** Breaking a bond always absorbs energy; the energy released in a reaction comes from forming new, stronger bonds.
> - **Counting bonds in a formula rather than in a structure.** Draw the Lewis structure: O₂ has one O=O double bond, CO₂ has two C=O double bonds.

> [!tip] Exam angle
> "Explain why the reaction is exothermic in terms of bonds" → "More energy is released forming the bonds in the products than is absorbed breaking the bonds in the reactants." Name the specific bonds when you can.

??? Using bond enthalpies, why is the combustion of hydrocarbons strongly exothermic?
: The products contain very strong C=O and O–H bonds; the energy released forming them exceeds the energy absorbed breaking the C–H, C–C and O=O bonds of the reactants.

## 6.8 Enthalpy of Formation

**Why it matters.** A single table of standard enthalpies of formation lets you calculate ΔH for thousands of reactions without measuring each one.

**Definition.** The standard enthalpy of formation, ΔH°f, is ΔH for forming **1 mol** of a compound from its elements **in their standard states** (the most stable form at 1 bar and the stated temperature, usually 25 °C). Example:
$$ \ce{C(s) + 2H2(g) -> CH4(g)} \qquad \Delta H^\circ_f = -74.6\ \text{kJ/mol}

- ΔH°f of an element in its standard state is **zero**: O₂(g), N₂(g), C(graphite), Fe(s), Br₂(l).
- O₃(g), C(diamond) and Br₂(g) are not standard states, so their ΔH°f is not zero.

**The equation.**
$$ \Delta H^\circ_{\text{rxn}} = \sum n\,\Delta H^\circ_f(\text{products}) - \sum n\,\Delta H^\circ_f(\text{reactants})

Multiply each ΔH°f by the substance's coefficient n.

!fig ap-chem/formation-path.svg | The formation equation is Hess's law: take the reactants apart into elements (−ΣΔH°f of reactants), then build the products (+ΣΔH°f of products). || Diagram with reactants, products and elements in standard states as three levels; arrows from reactants down to elements and from elements up to products; a direct arrow from reactants to products labeled ΔH°rxn. || 480x252 || Original diagram by PolyFive.

| Substance | ΔH°f (kJ/mol, 25 °C, rounded standard values) |
|---|---|
| CH₄(g) | −74.6 |
| CO(g) | −110.5 |
| CO₂(g) | −393.5 |
| H₂O(l) | −285.8 |
| H₂O(g) | −241.8 |
| HCl(g) | −92.3 |
| O₂(g), H₂(g), C(graphite) | 0 |

> [!example] Combustion of methane from formation data
> **Given:** the table above. **Asked:** ΔH°rxn for CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l).
> $$ \text{products} & = (-393.5) + 2(-285.8) = -965.1\ \text{kJ}
> $$ \text{reactants} & = (-74.6) + 2(0) = -74.6\ \text{kJ}
> $$ \Delta H^\circ_{\text{rxn}} & = -965.1 - (-74.6) = -890.5\ \text{kJ}
>
> **Answer:** −890.5 kJ. With H₂O(g) instead, products = −877.1 kJ and ΔH° = −802.5 kJ; the 88 kJ difference is the energy released when 2 mol of steam condenses (2 × 44.0 kJ at 25 °C). **Check:** O₂ contributes zero. ✓

> [!example] Burning carbon monoxide
> **Given:** the table above. **Asked:** ΔH° for 2CO(g) + O₂(g) → 2CO₂(g).
> $$ \Delta H^\circ = 2(-393.5) - [2(-110.5) + 0] = -787.0 + 221.0 = -566.0\ \text{kJ}
>
> **Answer:** −566.0 kJ, which is 2 × (−283.0 kJ), the value used in the Hess's law cycle in 6.9. ✓

> [!example] Working backward to an unknown ΔH°f
> **Given:** C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l), ΔH° = −1366.8 kJ. **Asked:** ΔH°f of ethanol.
> $$ -1366.8 & = [2(-393.5) + 3(-285.8)] - [\Delta H^\circ_f + 0]
> $$ \Delta H^\circ_f & = -1644.4 + 1366.8 = -277.6\ \text{kJ/mol}
>
> **Answer:** −277.6 kJ/mol, matching the tabulated value for liquid ethanol (about −277.6 to −277.7 kJ/mol). **Check:** solving for one unknown in the sum is just algebra. ✓

> [!warn] Common confusions
> - **Reactants − products.** It is products − reactants for formation data.
> - **Forgetting coefficients**, especially for water.
> - **Giving elements a nonzero ΔH°f**, or giving a non-standard form (O₃, diamond) a zero.
> - **Writing a formation equation for 2 mol.** A formation equation always makes exactly 1 mol of product, so fractional coefficients are fine (H₂ + ½O₂ → H₂O).

??? Write the formation equation for NH₃(g).
: ½N₂(g) + ³⁄₂H₂(g) → NH₃(g). One mole of product, elements in their standard states.

## 6.9 Hess's Law

**Why it matters.** Many reactions cannot be measured directly: they are too slow, give mixtures of products, or are dangerous. Hess's law calculates their ΔH from reactions that can be measured.

**The law.** If a reaction can be written as the sum of steps, its ΔH is the sum of the steps' ΔH values. Enthalpy depends only on the starting and ending states, not on the path.

**The three moves** (the same rules as in 6.6):
1. **Reverse** a step → change the sign of its ΔH.
2. **Multiply** a step by a factor → multiply its ΔH by the factor.
3. **Add** the steps → add their ΔH values. Species that appear on both sides cancel.

!fig ap-chem/hess-cycle.svg | Whether carbon burns straight to CO₂ or stops at CO first, the total enthalpy change is the same. || Enthalpy levels for C + O₂, CO + ½O₂ and CO₂. A single arrow of −393.5 kJ matches two arrows of −110.5 and −283.0 kJ. || 480x260 || Original diagram by PolyFive.

**Strategy.** Look at the target equation. For each substance that appears in only one given equation, choose the direction and factor that puts it on the correct side with the correct coefficient. Then check that everything else cancels.

> [!example] Enthalpy of formation of carbon monoxide
> **Given:**
> - (1) C(s) + O₂(g) → CO₂(g), ΔH = −393.5 kJ
> - (2) CO(g) + ½O₂(g) → CO₂(g), ΔH = −283.0 kJ
>
> **Asked:** ΔH for C(s) + ½O₂(g) → CO(g). (This cannot be measured directly, because burning carbon in limited oxygen gives a mixture of CO and CO₂.)
> - Keep (1): C is a reactant in the target. ΔH = −393.5 kJ.
> - Reverse (2): CO must be a product. CO₂(g) → CO(g) + ½O₂(g), ΔH = +283.0 kJ.
> - Add: CO₂ cancels, and O₂ (1 on the left, ½ on the right) leaves ½O₂ on the left.
> $$ \Delta H = -393.5 + 283.0 = -110.5\ \text{kJ}
>
> **Answer:** −110.5 kJ, the tabulated ΔH°f of CO. ✓

> [!example] Acetylene from combustion data
> **Given:**
> - (1) C(s) + O₂(g) → CO₂(g), ΔH = −393.5 kJ
> - (2) H₂(g) + ½O₂(g) → H₂O(l), ΔH = −285.8 kJ
> - (3) C₂H₂(g) + ⁵⁄₂O₂(g) → 2CO₂(g) + H₂O(l), ΔH = −1299.6 kJ
>
> **Asked:** ΔH for 2C(s) + H₂(g) → C₂H₂(g).
> - Double (1): 2C + 2O₂ → 2CO₂, ΔH = −787.0 kJ.
> - Keep (2): ΔH = −285.8 kJ.
> - Reverse (3): 2CO₂ + H₂O → C₂H₂ + ⁵⁄₂O₂, ΔH = +1299.6 kJ.
> - O₂: 2 + ½ on the left cancels ⁵⁄₂ on the right; CO₂ and H₂O cancel.
> $$ \Delta H = -787.0 - 285.8 + 1299.6 = +226.8\ \text{kJ}
>
> **Answer:** +226.8 kJ, so acetylene is less stable than its elements. **Check:** list every species after adding; only 2C, H₂ and C₂H₂ remain. ✓

> [!warn] Common confusions
> - **Reversing a step but not changing the sign**, or multiplying the equation but not ΔH.
> - **Assuming every given equation is used once as written.** Each may need to be reversed or scaled.
> - **Stopping before checking.** Always add the adjusted equations and confirm they give exactly the target.

> [!tip] Exam angle
> Show each adjusted equation with its adjusted ΔH, then the sum. Free-response scoring usually gives credit for correct manipulation even if an arithmetic slip follows. Hess's law, bond enthalpies and formation enthalpies are three routes to the same quantity; a question may ask you to compare the bond-enthalpy estimate with a formation-enthalpy value and explain why they differ (bond enthalpies are averages, and they assume gas-phase species).

??? Reaction A → B has ΔH = +40 kJ and B → C has ΔH = −65 kJ. What is ΔH for C → A?
: A → C is +40 + (−65) = −25 kJ, so C → A is +25 kJ.

??? Why can Hess's law be used at all?
: Enthalpy depends only on the initial and final states, so any route between the same reactants and products has the same total ΔH.

## Choosing a method

| You are given | Use | Watch for |
|---|---|---|
| Masses, ΔT, a calorimeter | q = mcΔT, then q(rxn) = −q(soln), then ÷ moles | mass of the solution; sign; limiting reactant |
| A phase change | q = n × ΔH_fus or ΔH_vap | no ΔT during the change; split multi-step problems |
| A thermochemical equation and an amount | ΔH as a conversion factor | per mole of reaction as written |
| Bond enthalpies | broken − formed | count bonds from Lewis structures; gas phase; estimate |
| ΔH°f values | products − reactants | coefficients; elements are zero |
| Several reactions with ΔH | Hess's law | reverse → change sign; multiply → multiply ΔH |

## Unit 6 review

**Review checklist.** Can you:
- decide from a temperature change whether a process is endothermic or exothermic, and give the sign of ΔH?
- draw and label energy diagrams for both cases?
- explain heat flow and thermal equilibrium in terms of particle collisions?
- use q = mcΔT, find a final temperature or a specific heat, and get ΔH (kJ/mol) from calorimetry data?
- explain why temperature stays constant during a phase change, and calculate the heat for a multi-step heating process?
- use ΔH as a stoichiometric conversion factor and adjust it when an equation is reversed or scaled?
- estimate ΔH from bond enthalpies and explain the sign in terms of bonds broken and formed?
- calculate ΔH° from enthalpies of formation, and write formation equations?
- combine equations with Hess's law?

**Last-minute review.**
- Temperature of the solution rises → exothermic, ΔH < 0. Falls → endothermic, ΔH > 0.
- q = mcΔT; q(rxn) = −q(soln); ΔH = q(rxn) ÷ mol. m is the solution's mass.
- Heat flows hot → cold until equal temperatures; q(hot) + q(cold) = 0.
- Phase change: constant T; q = nΔH; ΔH_vap ≫ ΔH_fus.
- Breaking attractions absorbs energy; forming them releases energy.
- Bond enthalpies: broken − formed. Formation: products − reactants; elements in standard states = 0.
- Hess: reverse → flip sign; ×n → ΔH × n; add.

**Connections.** Intermolecular forces (Unit 3) explain the sizes of ΔH_vap and ΔH_fus. Stoichiometry (Unit 4) supplies the moles. Energy profiles (Unit 5) show ΔH together with activation energy. In Unit 9, ΔH combines with entropy in ΔG° = ΔH° − TΔS° to decide thermodynamic favorability, and galvanic cells convert chemical energy into electrical work.

**Practice.** Use *Practice → AP Chemistry → Unit 6* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 6 (topic list, learning objectives, equation-sheet relationships, exclusions and the hand-warmer lab; paraphrased). OpenStax, *Chemistry 2e*, chapter 5 (thermochemistry: specific heat, calorimetry, enthalpy, Hess's law and standard enthalpies of formation), chapter 7 (bond energies) and chapter 10 (phase changes and heating curves), CC BY 4.0. Enthalpies of formation, fusion and vaporization and specific heats are rounded standard values from those tables; average bond enthalpies vary slightly between textbooks and are labeled as given with each problem. Calorimetry data in the worked examples are hypothetical but chosen to match accepted values.

# Unit 7 — Equilibrium

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). Equilibrium reasoning (Q versus K, Le Châtelier's principle, ICE tables, Ksp) also runs through Unit 8 (acids, bases and buffers) and Unit 9 (ΔG° and K), so it appears in many free-response questions. **Reading time:** about 55 minutes. **Prerequisites:** Unit 4 (molarity, stoichiometry, net ionic equations), Unit 5 (rates and collisions), Unit 6 (ΔH and the sign of energy changes).
> **The big idea:** most reactions are reversible. When the forward and reverse rates become equal, concentrations stop changing even though both reactions continue. The equilibrium constant K summarizes the composition at equilibrium; comparing the reaction quotient Q with K tells you which way a mixture will move, and Le Châtelier's principle predicts how an equilibrium responds when it is disturbed.

**Learning objectives (paraphrased from the CED):**
- 7.1.A Explain the relationship between the occurrence of a reversible reaction and the forward and reverse rates at equilibrium.
- 7.2.A Explain the relationship between the direction of a reversible reaction and the relative rates of the forward and reverse reactions.
- 7.3.A Represent the reaction quotient Q (Qc or Qp) for a reversible reaction and relate it to the equilibrium constant K.
- 7.4.A Calculate K from equilibrium concentrations or partial pressures.
- 7.5.A Explain the relationship between the magnitude of K and the relative amounts of reactants and products at equilibrium.
- 7.6.A Represent K for a reaction that is reversed, multiplied by a factor, or a sum of reactions.
- 7.7.A Identify equilibrium concentrations or partial pressures from initial conditions and K.
- 7.8.A Represent a system at equilibrium with particle diagrams and relate the diagram to K.
- 7.9.A Identify the response of an equilibrium system to a stress, using Le Châtelier's principle.
- 7.10.A Explain the relationships among Q, K and the direction of shift after a disturbance.
- 7.11.A Calculate the solubility of a salt from Ksp, and Ksp from solubility.
- 7.12.A Identify the solubility of a salt and explain the effect of a common ion.

| Term | Meaning |
|---|---|
| Reversible reaction | A reaction that can proceed in both directions, written with ⇌ |
| Dynamic equilibrium | Forward and reverse rates are equal, so concentrations stay constant while both reactions continue |
| Equilibrium constant (K) | Ratio of product to reactant concentrations (or pressures) at equilibrium, each raised to its coefficient; fixed at a given temperature |
| Kc / Kp | K written with molar concentrations / with partial pressures (gases) |
| Reaction quotient (Q) | Same expression as K, evaluated with the current (not necessarily equilibrium) values |
| ICE table | Initial, Change, Equilibrium rows used to organize an equilibrium calculation |
| Le Châtelier's principle | A system at equilibrium that is disturbed shifts in the direction that partly counteracts the disturbance |
| Solubility product (Ksp) | K for a slightly soluble salt dissolving into its ions |
| Molar solubility (s) | Moles of a salt that dissolve per liter of a saturated solution |
| Common-ion effect | A salt is less soluble in a solution that already contains one of its ions |

**Equation-sheet relationships used in this unit:** for aA + bB ⇌ cC + dD, Kc = [C]^c[D]^d / ([A]^a[B]^b) and Kp = (P_C)^c(P_D)^d / ((P_A)^a(P_B)^b).

## 7.1 Introduction to Equilibrium

**Why it matters.** Many important reactions (ammonia synthesis, acid dissociation, dissolving salts) never go to completion. Knowing that they stop at a mixture, and why, is the starting point for everything in Units 7 and 8.

**How equilibrium is reached.** Start with only reactants in a closed container. The forward reaction is fast at first because reactant concentrations are high, and the reverse rate is zero because there are no products. As products form, the forward rate falls (fewer reactant collisions) and the reverse rate rises (more product collisions). Eventually the two rates are equal. From then on, every forward event is matched by a reverse event, so no concentration changes.

!fig ap-chem/eq-rates.svg | The forward rate falls and the reverse rate rises until they are equal; after that the system is at dynamic equilibrium. || Rate versus time: the forward-rate curve falls from a high value and the reverse-rate curve rises from zero until both level off at the same value. || 440x280 || Original diagram by PolyFive; schematic.

!fig ap-chem/eq-approach.svg | At equilibrium the concentrations are constant, but they are not equal to each other. || Concentration versus time for N₂O₄ ⇌ 2NO₂: [N₂O₄] falls from 0.100 M to 0.080 M and [NO₂] rises from zero to 0.040 M, both leveling off by about 30 s. || 440x290 || Original diagram by PolyFive; computed curve.

**Features of an equilibrium.**
- **Dynamic:** both reactions continue at the molecular level; isotope-labeling experiments show atoms moving between reactants and products at equilibrium.
- **Constant composition:** concentrations (and therefore color, pressure and other properties) stop changing.
- **Closed system:** nothing can enter or leave; if a product escapes (a gas bubbling out), the reaction can go to completion instead.
- **Reachable from either side:** starting from pure NO₂ gives the same kind of mixture as starting from pure N₂O₄.

> [!warn] Common confusions
> - **"At equilibrium the reactions stop."** They continue at equal rates.
> - **"At equilibrium the concentrations are equal."** They are constant; their values depend on K and the starting amounts.
> - **"Equilibrium means half reactants and half products."** K can be very large or very small.

??? How can you tell from a concentration–time graph that a system has reached equilibrium?
: All the concentrations have become constant (the curves are flat), even though they are generally not equal.

## 7.2 Direction of Reversible Reactions

**Why it matters.** Whether a reaction makes more products or more reactants at a given moment depends only on which rate is larger. That is the particle-level meaning behind Q and K.

- Forward rate > reverse rate: net conversion of reactants to products; reactant concentrations fall.
- Reverse rate > forward rate: net conversion of products to reactants.
- Equal rates: no net change (equilibrium).

**Color as evidence.** N₂O₄ is colorless and NO₂ is brown. A sealed tube of N₂O₄ turns brown until the color stops changing; the steady color shows that equilibrium has been reached, not that the reactions have stopped.

**Connecting rates and K.** For a reaction that occurs in one elementary step, A ⇌ B, the forward rate is k_f[A] and the reverse rate is k_r[B]. At equilibrium the rates are equal, so k_f[A] = k_r[B] and K = [B]/[A] = k_f/k_r. A large K means the forward rate constant is much larger than the reverse one. (For multistep reactions K still exists, but it is not simply one ratio of rate constants.)

> [!example] Which rate is larger?
> **Given:** for A ⇌ B, a mixture has [A] = 0.50 M and [B] = 0.50 M, with k_f = 0.30 s⁻¹ and k_r = 0.10 s⁻¹. **Asked:** which way does the net reaction go, and what is K?
> $$ 	ext{forward rate} & = (0.30)(0.50) = 0.15\ 	ext{M/s}
> $$ 	ext{reverse rate} & = (0.10)(0.50) = 0.050\ 	ext{M/s}
>
> **Answer:** the forward rate is larger, so there is a net conversion of A to B. K = k_f/k_r = 3.0, and Q = 1.0 < K, which agrees. **Check:** the net reaction stops when [B]/[A] = 3.0. ✓

??? In a mixture not yet at equilibrium, the concentration of a product is decreasing. Which rate is larger?
: The reverse rate; there is a net conversion of products back to reactants.

## 7.3 Reaction Quotient and Equilibrium Constant

**Why it matters.** K packs the equilibrium composition into one number, and Q lets you predict the direction of change for any mixture.

**Writing the expression.** For aA + bB ⇌ cC + dD:
$$ K_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} \qquad K_p = \frac{(P_{\text{C}})^c(P_{\text{D}})^d}{(P_{\text{A}})^a(P_{\text{B}})^b}

- Products over reactants; each concentration is raised to its coefficient in the balanced equation. (Unlike rate-law orders, these exponents always come from the equation.)
- **Pure solids and pure liquids are left out** (their "concentrations" do not change). Water is left out when it is the solvent.
- Kp uses partial pressures and only gases appear in it.
- K values are written without units.

**Q has the same form as K** but uses the current concentrations or pressures. Comparing them predicts the direction of net change:

!fig ap-chem/q-k-direction.svg | If Q < K the reaction runs forward until Q rises to K; if Q > K it runs in reverse. || A number line with K in the middle: Q less than K points to a net forward reaction, Q greater than K to a net reverse reaction, and Q equal to K means equilibrium. || 480x156 || Original diagram by PolyFive.

> [!example] Writing equilibrium expressions
> **Asked:** Kc for 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), and Kp for CaCO₃(s) ⇌ CaO(s) + CO₂(g).
> $$ K_c = \frac{[\ce{SO3}]^2}{[\ce{SO2}]^2[\ce{O2}]}
> $$ K_p = P_{\ce{CO2}}
>
> **Answer:** as shown. The two solids in the second reaction are left out, so its K depends only on the CO₂ pressure. **Check:** every exponent matches a coefficient. ✓

> [!example] Predicting the direction with Q
> **Given:** H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 51 at about 450 °C. A mixture contains [H₂] = 0.020 M, [I₂] = 0.020 M and [HI] = 0.200 M. **Asked:** is it at equilibrium? If not, which way does it shift?
> $$ Q_c = \frac{(0.200)^2}{(0.020)(0.020)} = 100
>
> **Answer:** Q (100) > K (51), so the reaction proceeds in reverse: HI decomposes until Q falls to 51. **Check:** too many products relative to equilibrium, so products are consumed. ✓

> [!warn] Common confusions
> - **Including solids or liquids in K.** Leave them out.
> - **Using coefficients as multipliers instead of exponents.**
> - **"Q > K means more products will form."** It means there are already too many products; the reaction runs in reverse.

??? Write Kc for Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq).
: Kc = [FeSCN²⁺] / ([Fe³⁺][SCN⁻]).

## 7.4 Calculating the Equilibrium Constant

**Why it matters.** K is found by measuring an equilibrium mixture, often only one species directly (by color, pH or pressure) and the rest by stoichiometry.

**Two routes.**
1. **All equilibrium values known:** substitute them into the expression.
2. **Initial values and one equilibrium value known:** use an ICE table. The Change row follows the coefficients.

> [!example] K from equilibrium concentrations
> **Given:** at equilibrium for H₂(g) + I₂(g) ⇌ 2HI(g) (hypothetical data at about 450 °C): [H₂] = [I₂] = 0.0110 M, [HI] = 0.0786 M. **Asked:** Kc.
> $$ K_c = \frac{(0.0786)^2}{(0.0110)(0.0110)} = 51
>
> **Answer:** Kc ≈ 51. **Check:** K > 1, consistent with mostly HI at equilibrium. ✓

> [!example] K from an ICE table
> **Given:** 0.100 M N₂O₄ is placed in a flask; at equilibrium [NO₂] = 0.0400 M. **Asked:** Kc for N₂O₄(g) ⇌ 2NO₂(g).
> - I: [N₂O₄] = 0.100, [NO₂] = 0.
> - C: [N₂O₄] −x, [NO₂] +2x. Since 2x = 0.0400, x = 0.0200.
> - E: [N₂O₄] = 0.0800, [NO₂] = 0.0400.
> $$ K_c = \frac{(0.0400)^2}{0.0800} = 0.0200
>
> **Answer:** Kc = 0.0200. These are the values plotted in the approach-to-equilibrium graph. **Check:** the change in NO₂ is twice the change in N₂O₄, matching the coefficients. ✓

> [!example] Kp from partial pressures
> **Given:** at equilibrium, P(NO₂) = 0.40 atm and P(N₂O₄) = 0.20 atm. **Asked:** Kp for N₂O₄(g) ⇌ 2NO₂(g).
> $$ K_p = \frac{(0.40)^2}{0.20} = 0.80
>
> **Answer:** Kp = 0.80. Kp and Kc for the same reaction generally have different values; use the one the question asks for. ✓

??? In an ICE table for 2A ⇌ B, the change in A is −0.30 M. What is the change in B?
: +0.15 M; B changes by half as much as A because of the 2 : 1 coefficients.

## 7.5 Magnitude of the Equilibrium Constant

**Why it matters.** The size of K tells you, at a glance, whether a reaction essentially goes to completion, barely happens, or gives a real mixture.

| K | Composition at equilibrium |
|---|---|
| K ≫ 1 (for example 10¹⁰) | Mostly products; the reaction is "product favored" and nearly complete |
| K ≈ 1 | Significant amounts of both |
| K ≪ 1 (for example 10⁻¹⁰) | Mostly reactants; very little product forms |

**K says nothing about speed.** A reaction with a huge K can be very slow (kinetics, Unit 5). K only describes where the reaction ends up.

**K depends on temperature only.** Changing concentrations, pressures or adding a catalyst does not change K. Changing temperature does (topic 7.9).

> [!example] What a large or small K means in numbers
> **Given:** A(aq) ⇌ B(aq), started with 1.0 M A (hypothetical values). **Asked:** the fraction converted to B if K = 1.0 × 10⁻⁴, and if K = 1.0 × 10⁴.
> - At equilibrium [B]/[A] = K, and [A] + [B] = 1.0 M.
> - K = 1.0 × 10⁻⁴: [B] = 1.0 × 10⁻⁴ M, so about 0.01% of A has reacted.
> - K = 1.0 × 10⁴: [A] = 1.0 × 10⁻⁴ M, so about 99.99% of A has reacted.
>
> **Answer:** 0.01% and 99.99%. **Check:** the two K values are reciprocals, so the two mixtures are mirror images. ✓

> [!warn] Common confusions
> - **"A large K means a fast reaction."** K is about the final composition; the rate depends on the activation energy.
> - **"K < 1 means no reaction."** Some product always forms; a small K means little product, not none.

??? For Ag⁺(aq) + 2NH₃(aq) ⇌ Ag(NH₃)₂⁺(aq), K is about 10⁷. Describe the equilibrium mixture.
: Almost all of the silver is present as Ag(NH₃)₂⁺; very little free Ag⁺ remains, because K is very large.

## 7.6 Properties of the Equilibrium Constant

**Why it matters.** As with ΔH in Hess's law, you can find K for a new reaction by combining reactions with known K values, but the rules are multiplicative, not additive.

| Change to the equation | Change to K |
|---|---|
| Reverse it | K_new = 1/K |
| Multiply coefficients by n | K_new = K^n |
| Add two reactions | K_new = K₁ × K₂ |

**Why the rules work.** Reversing an equation swaps the numerator and denominator of the expression, so K becomes 1/K. Doubling every coefficient doubles every exponent, which squares the whole expression. Adding two equations multiplies their expressions, and any intermediate that appears on both sides cancels.

> [!example] Manipulating K
> **Given:** N₂(g) + 3H₂(g) ⇌ 2NH₃(g), K = 6.0 × 10⁻² at a certain temperature (hypothetical value). **Asked:** K for (a) 2NH₃ ⇌ N₂ + 3H₂ and (b) ½N₂ + ³⁄₂H₂ ⇌ NH₃.
> $$ K_a = \frac{1}{6.0 \times 10^{-2}} = 17
> $$ K_b = (6.0 \times 10^{-2})^{1/2} = 0.24
>
> **Answer:** (a) 17; (b) 0.24. **Check:** reversing a reactant-favored reaction gives a product-favored one (K > 1). ✓

> [!example] Adding reactions
> **Given:** A ⇌ B, K₁ = 2.0; B ⇌ C, K₂ = 5.0. **Asked:** K for A ⇌ C.
> $$ K = K_1 K_2 = (2.0)(5.0) = 10.
>
> **Answer:** 10. **Check:** written out, [B]/[A] × [C]/[B] = [C]/[A]; the intermediate cancels. ✓

> [!warn] Common confusions
> - **Adding K values** (that is the rule for ΔH, not for K).
> - **Multiplying K by n** when the equation is multiplied by n; K is raised to the power n.

## 7.7 Calculating Equilibrium Concentrations

**Why it matters.** Given K and the starting amounts, you can predict the equilibrium composition: how much product a process will actually give.

**Method.**
1. Compute Q to find the direction (if products are absent, the reaction must go forward).
2. Set up an ICE table with x in the Change row, scaled by coefficients.
3. Substitute the Equilibrium row into K and solve for x.
4. Check by substituting back into K.

AP problems are designed so that the quadratic formula is not needed: either the expression is a perfect square, or K is small enough that x is negligible compared with the initial concentration.

**The small-x approximation.** If K is very small, little reaction occurs, so (initial − x) ≈ initial. Check afterward: if x is less than about 5% of the initial value, the approximation is acceptable.

> [!example] A perfect-square problem
> **Given:** H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 51. Initially [H₂] = [I₂] = 0.100 M and no HI. **Asked:** the equilibrium concentrations.
> - E row: [H₂] = [I₂] = 0.100 − x; [HI] = 2x.
> $$ 51 & = \frac{(2x)^2}{(0.100 - x)^2}
> $$ \sqrt{51} = 7.14 & = \frac{2x}{0.100 - x}
> $$ 9.14x & = 0.714
> $$ x & = 0.0781
>
> **Answer:** [HI] = 0.156 M; [H₂] = [I₂] = 0.0219 M. **Check:** (0.156)² ÷ (0.0219)² ≈ 51. ✓

> [!example] Using the small-x approximation
> **Given:** COCl₂(g) ⇌ CO(g) + Cl₂(g), Kc = 1.0 × 10⁻⁶ at a certain temperature (hypothetical value). Initially [COCl₂] = 0.500 M. **Asked:** [CO] at equilibrium.
> $$ \frac{x^2}{0.500 - x} \approx \frac{x^2}{0.500} = 1.0 \times 10^{-6}
> $$ x = \sqrt{5.0 \times 10^{-7}} = 7.1 \times 10^{-4}\ \text{M}
>
> **Answer:** [CO] = [Cl₂] = 7.1 × 10⁻⁴ M; [COCl₂] ≈ 0.499 M. **Check:** x is 0.14% of 0.500, far below 5%, so dropping it was justified. ✓

> [!warn] Common confusions
> - **Putting initial concentrations into K.** Only equilibrium values go into K.
> - **Forgetting coefficients in the Change row** (2x for 2HI).
> - **Using moles instead of molarity** for Kc. Divide by the volume first.

??? 0.40 mol of a gas is placed in a 2.0 L flask. What initial concentration goes in the ICE table?
: 0.40 mol ÷ 2.0 L = 0.20 M.

## 7.8 Representations of Equilibrium

**Why it matters.** The exam often shows particle diagrams instead of numbers, and asks you to compute K or decide whether a mixture is at equilibrium.

**Counting particles.** Treat the number of particles as proportional to concentration. If the numbers of gas molecules on the two sides of the equation are equal, the volume cancels and you can use the counts directly.

!fig ap-chem/eq-particles.svg | With 2 gas molecules on each side of A₂ + B₂ ⇌ 2AB, K can be calculated directly from particle counts. || A box with 4 A₂, 2 B₂ and 8 AB molecules; K = 8² ÷ (4 × 2) = 8. || 440x252 || Original diagram by PolyFive.

**Other representations.** A concentration–time graph that has leveled off; a bar chart of equilibrium amounts; a table of measurements over time. In each case, equilibrium is shown by quantities that have stopped changing, not by equal amounts.

> [!example] When the volume does not cancel
> **Given:** for A(g) ⇌ 2B(g) in a 1.0 L box at equilibrium, each particle represents 0.10 mol; the box shows 3 A and 6 B. **Asked:** Kc.
> - [A] = 0.30 M and [B] = 0.60 M.
> $$ K_c = \frac{(0.60)^2}{0.30} = 1.2
>
> **Answer:** 1.2. **Check:** using raw counts (6² ÷ 3 = 12) would be wrong by a factor of 10, because the two sides have different numbers of gas particles, so the scale does not cancel. ✓

??? A second box for the same reaction contains 3 A₂, 3 B₂ and 6 AB. Is it at equilibrium (K = 8)? If not, which way will it shift?
: Q = 6² ÷ (3 × 3) = 4, which is less than 8, so it is not at equilibrium; it shifts forward, forming more AB.

## 7.9 Introduction to Le Châtelier's Principle

**Why it matters.** Industrial chemists choose temperature and pressure to push equilibria toward the products they want, and the body relies on shifting equilibria (oxygen binding to hemoglobin, blood pH). Le Châtelier questions are among the most common in Unit 7.

**The principle.** If a system at equilibrium is disturbed, it shifts in the direction that partly counteracts the disturbance, reaching a new equilibrium.

**Responses for N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92.2 kJ:**

| Disturbance | Shift | Why | K changes? |
|---|---|---|---|
| Add N₂ or H₂ | Right | Uses up some of the added reactant | No |
| Remove NH₃ | Right | Replaces some of the removed product | No |
| Decrease volume (increase pressure) | Right | 4 mol gas → 2 mol gas lowers the pressure | No |
| Add an inert gas at constant volume | None | Partial pressures of the reacting gases are unchanged | No |
| Raise temperature | Left | Exothermic forward: heat acts like a product, so it is used up | Yes, K decreases |
| Add a catalyst | None | Speeds both directions equally | No |

**Temperature is special.** It is the only change that alters K. For an exothermic reaction, raising T lowers K; for an endothermic reaction, raising T raises K.

!fig ap-chem/lechat-conc.svg | Adding H₂ makes Q < K; the system shifts right, using some of the added H₂ (and some I₂) to make more HI. || Concentration versus time: [H₂] jumps when H₂ is added, then falls partway back; [I₂] falls; [HI] rises to a new constant value. || 480x290 || Original diagram by PolyFive; computed from K = 51.

> [!example] Predicting shifts
> **Given:** 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH < 0. **Asked:** the effect on the amount of SO₃ of (a) removing O₂, (b) halving the volume, (c) cooling.
> - (a) Left: less SO₃, because the system replaces some of the lost O₂.
> - (b) Right: more SO₃, because 3 mol of gas becomes 2 mol, which reduces the pressure.
> - (c) Right: more SO₃, because cooling an exothermic reaction favors the side that releases heat; K increases.
>
> **Check:** only (c) changes K. ✓

> [!warn] Common confusions
> - **"Adding a solid shifts the equilibrium."** Solids are not in Q, so adding more solid has no effect.
> - **"A catalyst increases the yield."** It only gets the system to equilibrium sooner.
> - **"The shift fully undoes the change."** It only partly counteracts it: after H₂ is added, the new [H₂] is still higher than before.
> - **"Higher pressure always shifts right."** It shifts toward the side with fewer moles of gas; with equal moles of gas, there is no shift.

> [!tip] Exam angle
> Justify a shift with Q and K whenever you can: "Adding H₂ increases the denominator of Q, so Q < K and the reaction proceeds forward until Q = K." For a temperature change, say that K itself changes. This wording earns more credit than "Le Châtelier's principle says so."

## 7.10 Reaction Quotient and Le Châtelier's Principle

**Why it matters.** Q gives a quantitative reason for each shift, and it is the reasoning the exam rewards.

- **Concentration change:** the disturbance changes Q, while K stays the same. Q < K → forward; Q > K → reverse.
- **Volume change for gases:** halving the volume doubles every concentration. If there are more moles of gas on one side, the terms of Q change by different factors. For N₂ + 3H₂ ⇌ 2NH₃, Q is multiplied by 2²/(2 × 2³) = ¼, so Q < K and the reaction shifts right.
- **Temperature change:** Q does not change at the moment of the change, but K does, so Q ≠ K and the system shifts.

> [!example] Q after a disturbance
> **Given:** the H₂/I₂/HI mixture at equilibrium from 7.7 ([H₂] = [I₂] = 0.0219 M, [HI] = 0.156 M, K = 51). [HI] is suddenly raised to 0.300 M. **Asked:** the direction of shift.
> $$ Q = \frac{(0.300)^2}{(0.0219)^2} = 188
>
> **Answer:** Q (188) > K (51), so the reaction shifts left, forming H₂ and I₂ until Q = 51. **Check:** adding a product should shift the equilibrium toward reactants. ✓

??? When the volume of N₂O₄(g) ⇌ 2NO₂(g) is halved, how does Q change and which way does the system shift?
: All concentrations double; Q = [NO₂]²/[N₂O₄] becomes 2² ÷ 2 = 2 times larger, so Q > K and the system shifts left toward N₂O₄ (fewer moles of gas).

## 7.11 Introduction to Solubility Equilibria

**Why it matters.** "Insoluble" salts dissolve slightly, and the amount matters: kidney stones, water hardness, tooth enamel and lab precipitation tests all depend on Ksp.

**The equilibrium.** In a saturated solution, undissolved solid is in equilibrium with its ions. The solid is left out of the expression:
$$ \ce{AgCl(s) <=> Ag+(aq) + Cl^-(aq)} \qquad K_{sp} = [\ce{Ag+}][\ce{Cl^-}]

!fig ap-chem/saturated-solution.svg | In a saturated solution, ions leave the solid and rejoin it at equal rates. || A beaker with solid AgCl at the bottom and a few Ag⁺ and Cl⁻ ions in the solution; arrows show dissolving and precipitating. || 440x292 || Original diagram by PolyFive.

**Ksp and molar solubility, s.** Let s be the moles of salt that dissolve per liter. Each formula unit releases ions in the ratio of its formula:
- AgCl → s Ag⁺ + s Cl⁻: Ksp = s².
- CaF₂ → s Ca²⁺ + 2s F⁻: Ksp = (s)(2s)² = 4s³.
- Ag₂CrO₄ → 2s Ag⁺ + s CrO₄²⁻: Ksp = (2s)²(s) = 4s³.

**Comparing solubilities.** Compare Ksp values directly only for salts with the same ion ratio. Otherwise, calculate s.

**Will a precipitate form?** Calculate Q (the ion product) with the concentrations after mixing. Q > Ksp → precipitate forms; Q < Ksp → no precipitate; Q = Ksp → saturated.

> [!example] Solubility from Ksp
> **Given:** Ksp of AgCl = 1.8 × 10⁻¹⁰ at 25 °C (value used here; tables vary slightly). **Asked:** the molar solubility.
> $$ s^2 = 1.8 \times 10^{-10} \qquad s = 1.3 \times 10^{-5}\ \text{M}
>
> **Answer:** 1.3 × 10⁻⁵ mol of AgCl dissolves per liter. **Check:** a tiny Ksp gives a tiny s. ✓

> [!example] Ksp from solubility
> **Given:** the molar solubility of CaF₂ is 2.1 × 10⁻⁴ M (hypothetical measurement). **Asked:** Ksp.
> $$ K_{sp} = (s)(2s)^2 = 4s^3 = 4(2.1 \times 10^{-4})^3 = 3.7 \times 10^{-11}
>
> **Answer:** 3.7 × 10⁻¹¹. **Check:** [F⁻] is 2s, and it is squared in the expression. ✓

> [!example] Smaller Ksp, yet more soluble
> **Given:** Ksp(AgCl) = 1.8 × 10⁻¹⁰; Ksp(Ag₂CrO₄) = 1.1 × 10⁻¹² (values used here). **Asked:** which salt has the greater molar solubility?
> $$ s(\ce{Ag2CrO4}) = \left( \frac{1.1 \times 10^{-12}}{4} \right)^{1/3} = 6.5 \times 10^{-5}\ \text{M}
>
> **Answer:** Ag₂CrO₄ (6.5 × 10⁻⁵ M) is more soluble than AgCl (1.3 × 10⁻⁵ M) even though its Ksp is smaller, because its Ksp contains three ion factors. **Check:** compare Ksp values directly only for salts with the same formula pattern. ✓

> [!example] Predicting precipitation
> **Given:** equal volumes of 2.0 × 10⁻³ M AgNO₃ and 2.0 × 10⁻³ M NaCl are mixed. **Asked:** does AgCl precipitate?
> $$ [\ce{Ag+}] = [\ce{Cl^-}] = 1.0 \times 10^{-3}\ \text{M after mixing} \qquad Q = (1.0 \times 10^{-3})^2 = 1.0 \times 10^{-6}
>
> **Answer:** Q > Ksp (1.8 × 10⁻¹⁰), so AgCl precipitates. **Check:** mixing equal volumes halves each concentration. ✓

> [!warn] Common confusions
> - **Forgetting the coefficient inside the parentheses**: (2s)², not 2s².
> - **Using the concentrations before mixing.**
> - **"A smaller Ksp always means less soluble."** Only for salts with the same ion ratio.

## 7.12 Common-Ion Effect

**Why it matters.** Adding a soluble salt that shares an ion is the standard way to make a precipitation more complete, and it explains why salts are less soluble in seawater-like solutions.

**The effect.** Adding Cl⁻ (from NaCl) to saturated AgCl increases Q above Ksp, so AgCl precipitates until Q = Ksp again. The solubility of AgCl is lower than in pure water.

!fig ap-chem/common-ion.svg | The chloride already present lowers the solubility of AgCl by a factor of several thousand. || Two beakers of AgCl: pure water with s = 1.3 × 10⁻⁵ M, and 0.10 M NaCl with many Cl⁻ and Na⁺ ions and s = 1.8 × 10⁻⁹ M. || 480x292 || Original diagram by PolyFive; values from the worked example.

> [!example] Solubility of AgCl in 0.10 M NaCl
> **Given:** Ksp(AgCl) = 1.8 × 10⁻¹⁰; [Cl⁻] = 0.10 M from NaCl. **Asked:** the molar solubility.
> - E row: [Ag⁺] = s; [Cl⁻] = 0.10 + s ≈ 0.10, because s is tiny.
> $$ s(0.10) = 1.8 \times 10^{-10} \qquad s = 1.8 \times 10^{-9}\ \text{M}
>
> **Answer:** 1.8 × 10⁻⁹ M, about 7000 times less than in pure water. **Check:** s ≪ 0.10, so the approximation holds. ✓

> [!warn] Common confusions
> - **Forgetting the exponent on the common ion.** For CaF₂ in 0.010 M NaF, Ksp = s(0.010)², not s(0.010).
> - **"The common ion changes Ksp."** Ksp is fixed at a given temperature; the solubility changes because Q changes.
> - **Using the common-ion concentration before mixing.** If solutions are mixed, use the diluted concentration.

??? Will Mg(OH)₂ be more or less soluble in a solution of MgCl₂ than in pure water? Why?
: Less soluble. The Mg²⁺ already present raises Q, so the equilibrium Mg(OH)₂(s) ⇌ Mg²⁺ + 2OH⁻ shifts left.

## Unit 7 review

**Review checklist.** Can you:
- explain dynamic equilibrium in terms of forward and reverse rates, and recognize equilibrium on a graph?
- write Kc, Kp, Q and Ksp expressions, leaving out solids and pure liquids?
- predict the direction of change by comparing Q with K?
- calculate K from equilibrium data or from an ICE table?
- relate the magnitude of K to the composition at equilibrium?
- find K for a reversed, scaled or combined reaction?
- calculate equilibrium concentrations (perfect square or small-x approximation) and check the approximation?
- calculate K or Q from a particle diagram?
- predict and justify shifts caused by changes in concentration, volume, temperature, inert gas and catalysts?
- convert between Ksp and molar solubility, compare solubilities, and predict precipitation?
- explain the common-ion effect?

**Last-minute review.**
- Equilibrium: rates equal, concentrations constant (not equal), reactions continue.
- K = products over reactants with coefficients as exponents; no solids or pure liquids; K depends only on T.
- Q < K → forward; Q > K → reverse; Q = K → at equilibrium.
- Reverse → 1/K; ×n → K^n; add → multiply K values.
- ICE: changes follow coefficients; only equilibrium values go into K; small x valid if < 5%.
- Le Châtelier: add → away from; remove → toward; smaller volume → fewer gas moles; T changes K; catalyst and inert gas (constant V) → no shift.
- Ksp: AB → s²; AB₂ or A₂B → 4s³. Common ion lowers s.

**Connections.** Rates from Unit 5 explain why equilibrium is dynamic, and a catalyst does not change K. ΔH from Unit 6 decides how temperature changes K. In Unit 8, Ka, Kb and Kw are equilibrium constants, buffers are an application of Le Châtelier's principle, and topic 8.11 shows how pH changes solubility. Topic 9.6 explains solubility in terms of ΔH and ΔS. In Unit 9, ΔG° = −RT ln K links thermodynamic favorability to K.

**Practice.** Use *Practice → AP Chemistry → Unit 7* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 7 (topic list, learning objectives, equation-sheet relationships and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapter 13 (equilibrium constants, Le Châtelier's principle and equilibrium calculations) and chapter 15 (solubility equilibria, Ksp and the common-ion effect), CC BY 4.0. The ΔH value for ammonia synthesis is the rounded standard value also used in Unit 6. Ksp values for AgCl and Ag₂CrO₄ are typical tabulated values that vary slightly between sources; other K values and measurements in the worked examples are labeled hypothetical.

# Unit 8 — Acids and Bases

> [!key] Unit at a glance
> **Exam weight:** 11–15% of the multiple-choice section (College Board CED, Fall 2024), one of the largest units. Titration curves, buffers and pH calculations appear in free-response questions almost every year. **Reading time:** about 60 minutes. **Prerequisites:** Unit 2 (electronegativity, bond polarity, resonance), Unit 4 (Brønsted–Lowry reactions, titration stoichiometry), Unit 7 (K expressions, ICE tables, Le Châtelier's principle, small-x approximation, Ksp), logarithms.
> **The big idea:** acids donate protons and bases accept them. Strong acids and bases react completely with water; weak ones establish an equilibrium described by Ka or Kb. pH is a logarithmic measure of [H₃O⁺]. A weak acid mixed with its conjugate base forms a buffer that resists pH change, and titration curves show all of these ideas on one graph.

**Learning objectives (paraphrased from the CED):**
- 8.1.A Calculate pH and pOH from [H₃O⁺] or [OH⁻], using Kw, and explain the temperature dependence of Kw.
- 8.2.A Calculate pH and pOH for solutions of strong acids and strong bases.
- 8.3.A Explain the relationship among Ka (or Kb), concentration, pH and percent ionization of a weak acid or base.
- 8.4.A Explain the results of mixing acids and bases, and calculate the pH of the resulting solution.
- 8.5.A Explain the results of acid–base titrations, including titration curves, equivalence points and half-equivalence points.
- 8.6.A Explain the relationship between molecular structure and acid strength.
- 8.7.A Explain the relationship between the pH of a solution and the pKa of an acid in it (which form predominates).
- 8.8.A Explain the relationship between the composition of a buffer and its ability to maintain pH.
- 8.9.A Identify the pH of a buffer using the Henderson–Hasselbalch equation.
- 8.10.A Explain the relationship between buffer capacity and the concentrations of the buffer components.
- 8.11.A Identify the qualitative effect of pH on the solubility of a salt.

| Term | Meaning |
|---|---|
| Brønsted–Lowry acid / base | Proton (H⁺) donor / proton acceptor |
| Conjugate acid–base pair | Two species that differ by one H⁺, such as CH₃COOH and CH₃COO⁻ |
| Amphoteric (amphiprotic) | Able to act as an acid or a base (H₂O, HCO₃⁻, H₂PO₄⁻) |
| pH, pOH | −log[H₃O⁺], −log[OH⁻] |
| Kw | [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C |
| Ka, Kb | Equilibrium constants for a weak acid donating, or a weak base accepting, a proton from water |
| pKa | −log Ka; a smaller pKa means a stronger acid |
| Percent ionization | [H₃O⁺] at equilibrium ÷ initial [HA] × 100% |
| Equivalence point | The point in a titration where moles of added titrant exactly react with the analyte |
| Half-equivalence point | Half the titrant needed for equivalence; for a weak acid, pH = pKa there |
| Buffer | A solution of a weak acid and its conjugate base (or weak base and conjugate acid) in similar amounts that resists pH change |
| Buffer capacity | How much strong acid or base a buffer can absorb before its pH changes significantly |

**Equation-sheet relationships used in this unit:** pH = −log[H⁺]; pOH = −log[OH⁻]; Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C; pH + pOH = 14 at 25 °C; Ka = [H⁺][A⁻]/[HA]; Kb = [OH⁻][HB⁺]/[B]; Kw = Ka × Kb; pKa = −log Ka, pKb = −log Kb; pH = pKa + log([A⁻]/[HA]).

> [!note] Significant figures in pH
> The number of decimal places in a pH equals the number of significant figures in [H₃O⁺]. [H₃O⁺] = 2.5 × 10⁻³ M (two significant figures) gives pH = 2.60 (two decimal places).

## 8.1 Introduction to Acids and Bases

**Why it matters.** pH controls enzyme activity, blood chemistry, corrosion, the solubility of minerals and drugs, and the color of indicators. Every later topic in this unit depends on the definitions here.

**Brønsted–Lowry definitions.** An acid donates a proton; a base accepts one. In water a proton never exists alone; it bonds to a water molecule as H₃O⁺ (hydronium). H⁺ and H₃O⁺ are used interchangeably in calculations.
$$ \ce{HF(aq) + H2O(l) <=> H3O+(aq) + F^-(aq)}

HF and F⁻ are a conjugate pair; H₂O and H₃O⁺ are a conjugate pair. Water acted as a base here; with NH₃ it acts as an acid (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻), so water is amphoteric.

**Autoionization of water.** Pure water contains a tiny equilibrium amount of ions:
$$ \ce{2H2O(l) <=> H3O+(aq) + OH^-(aq)} \qquad K_w = [\ce{H3O+}][\ce{OH^-}] = 1.0 \times 10^{-14}\ \text{at } 25\ ^\circ\text{C}

At 25 °C, neutral water has [H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ M, so pH = 7.00. Because pH = −log[H₃O⁺], each pH unit is a tenfold change in [H₃O⁺], and pH + pOH = 14.00 at 25 °C.

!fig ap-chem/ph-scale.svg | Lower pH means higher [H₃O⁺]; each step of one unit is a factor of 10. || A colored pH scale from 0 to 14 with typical values: stomach acid about 1.5, lemon juice about 2.4, coffee about 5, pure water 7.00, blood about 7.4, seawater about 8.1, household ammonia about 11.5. || 480x278 || Original diagram by PolyFive; typical values.

**Kw depends on temperature.** Autoionization is endothermic (it breaks O–H bonds), so Kw increases as temperature rises (about 5.5 × 10⁻¹⁴ at 50 °C). Neutral water at 50 °C has pH ≈ 6.63, yet it is still neutral because [H₃O⁺] = [OH⁻]. "Neutral" means equal concentrations, not pH 7.

> [!example] Converting among pH, pOH and concentrations
> **Given:** a solution at 25 °C has [OH⁻] = 2.5 × 10⁻³ M. **Asked:** pOH, pH and [H₃O⁺].
> $$ \text{pOH} & = -\log(2.5 \times 10^{-3}) = 2.60
> $$ \text{pH} & = 14.00 - 2.60 = 11.40
> $$ [\ce{H3O+}] & = 10^{-11.40} = 4.0 \times 10^{-12}\ \text{M}
>
> **Answer:** pOH 2.60, pH 11.40, [H₃O⁺] = 4.0 × 10⁻¹² M; the solution is basic. **Check:** [H₃O⁺][OH⁻] = (4.0 × 10⁻¹²)(2.5 × 10⁻³) = 1.0 × 10⁻¹⁴. ✓

> [!warn] Common confusions
> - **"pH 7 is always neutral."** Only at 25 °C. At other temperatures, neutral means [H₃O⁺] = [OH⁻].
> - **"pH 4 is twice as acidic as pH 2."** pH 2 has 100 times the [H₃O⁺] of pH 4.
> - **Mixing up conjugate pairs.** A conjugate pair differs by exactly one H⁺: H₂SO₄/HSO₄⁻, not H₂SO₄/SO₄²⁻.

??? Identify the conjugate pairs in NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.
: NH₄⁺/NH₃ (NH₃ is the base) and H₂O/OH⁻ (H₂O is the acid).

??? Water at 37 °C has pH 6.8. Is it acidic, basic or neutral?
: Neutral, if it is pure water: [H₃O⁺] = [OH⁻]. Kw is larger at 37 °C, so neutral pH is below 7.

## 8.2 pH and pOH of Strong Acids and Bases

**Why it matters.** Strong acids and bases are the simplest case because they react completely; their pH follows directly from their concentration.

**The strong acids to know:** HCl, HBr, HI, HNO₃, HClO₄ and H₂SO₄ (first proton). They ionize completely: [H₃O⁺] = the acid's concentration.

**Strong bases:** the hydroxides of Group 1 (LiOH, NaOH, KOH) and the heavier Group 2 metals (Ca(OH)₂, Sr(OH)₂, Ba(OH)₂). They dissociate completely; count the OH⁻ per formula unit.

> [!example] Strong acid
> **Given:** 0.025 M HCl. **Asked:** pH.
> $$ \text{pH} = -\log(0.025) = 1.60
>
> **Answer:** 1.60. **Check:** between pH 1 (0.1 M) and pH 2 (0.01 M). ✓

> [!example] Strong base with two hydroxides
> **Given:** 0.0050 M Ba(OH)₂. **Asked:** pH at 25 °C.
> $$ [\ce{OH^-}] = 2(0.0050) = 0.010\ \text{M} \qquad \text{pOH} = 2.00 \qquad \text{pH} = 12.00
>
> **Answer:** 12.00. **Check:** each Ba(OH)₂ gives two OH⁻. ✓

> [!warn] Common confusions
> - **Using Ka for a strong acid.** Strong acids ionize completely; no equilibrium calculation is needed.
> - **Forgetting the 2 in Ba(OH)₂ or Ca(OH)₂.**
> - **Very dilute strong acids.** For 1.0 × 10⁻⁸ M HCl the pH is not 8; water's own ions dominate and the pH is just below 7. (This is a conceptual point; such calculations are not typical exam items.)

??? What is the pH of 0.0010 M KOH at 25 °C?
: [OH⁻] = 1.0 × 10⁻³ M, pOH = 3.00, pH = 11.00.

## 8.3 Weak Acid and Base Equilibria

**Why it matters.** Most acids and bases in biology, food and the environment are weak (acetic acid, carbonic acid, ammonia, amino acids). Their pH depends on both concentration and Ka or Kb.

**Weak acids** ionize only partly:
$$ \ce{HA + H2O <=> H3O+ + A^-} \qquad K_a = \frac{[\ce{H3O+}][\ce{A^-}]}{[\ce{HA}]}

!fig ap-chem/strong-weak-acid.svg | At the same concentration a strong acid is fully ionized; a weak acid is mostly intact molecules, so its [H₃O⁺] and conductivity are much lower. || Two beakers: HCl shown entirely as H₃O⁺ and Cl⁻; HF shown as mostly HF molecules with one H₃O⁺ and one F⁻. || 480x262 || Original diagram by PolyFive.

**The standard calculation.** ICE table with x = [H₃O⁺]; if Ka is small, use the small-x approximation:
$$ x \approx \sqrt{K_a C_0}

**Percent ionization** = x ÷ C₀ × 100%. It *increases* as the acid is diluted (Le Châtelier: dilution favors the side with more dissolved particles), even though [H₃O⁺] decreases.

**Weak bases** accept a proton from water: B + H₂O ⇌ BH⁺ + OH⁻, Kb = [BH⁺][OH⁻]/[B]. Ammonia and amines (such as CH₃NH₂) are the common examples. The same method gives x = [OH⁻].

**Conjugates and salts.** For a conjugate pair, Ka × Kb = Kw. The stronger the acid, the weaker its conjugate base.
- Anions of strong acids (Cl⁻, NO₃⁻) are negligible bases; cations of strong bases (Na⁺, K⁺) are negligible acids. NaCl solution is neutral.
- Anions of weak acids (CH₃COO⁻, F⁻, CO₃²⁻) are weak bases: CH₃COONa solution is basic.
- Conjugate acids of weak bases (NH₄⁺) are weak acids: NH₄Cl solution is acidic.

> [!example] pH and percent ionization of a weak acid
> **Given:** 0.100 M CH₃COOH, Ka = 1.8 × 10⁻⁵. **Asked:** pH and percent ionization.
> $$ \frac{x^2}{0.100 - x} \approx \frac{x^2}{0.100} = 1.8 \times 10^{-5}
> $$ x = 1.3 \times 10^{-3}\ \text{M} \qquad \text{pH} = 2.87
>
> **Answer:** pH 2.87; percent ionization = 1.3 × 10⁻³ ÷ 0.100 = 1.3%. **Check:** 1.3% < 5%, so the approximation holds; 0.100 M HCl would have pH 1.00. ✓

> [!example] Ka from a measured pH
> **Given:** a 0.050 M solution of a weak acid HA has pH 3.00. **Asked:** Ka.
> $$ [\ce{H3O+}] & = [\ce{A^-}] = 1.0 \times 10^{-3}\ \text{M}
> $$ [\ce{HA}] & = 0.050 - 0.0010 = 0.049\ \text{M}
> $$ K_a & = \frac{(1.0 \times 10^{-3})^2}{0.049} = 2.0 \times 10^{-5}
>
> **Answer:** Ka = 2.0 × 10⁻⁵. **Check:** close to acetic acid's value, a typical weak acid. ✓

> [!example] pH of a weak base
> **Given:** 0.15 M NH₃, Kb = 1.8 × 10⁻⁵. **Asked:** pH at 25 °C.
> $$ [\ce{OH^-}] = \sqrt{(1.8 \times 10^{-5})(0.15)} = 1.6 \times 10^{-3}\ \text{M} \qquad \text{pOH} = 2.78 \qquad \text{pH} = 11.22
>
> **Answer:** 11.22. **Check:** basic, but far below the pH of 0.15 M NaOH (13.18). ✓

> [!example] pH of a salt solution
> **Given:** 0.10 M CH₃COONa; Ka of CH₃COOH = 1.8 × 10⁻⁵. **Asked:** pH at 25 °C.
> $$ K_b = \frac{K_w}{K_a} = \frac{1.0 \times 10^{-14}}{1.8 \times 10^{-5}} = 5.6 \times 10^{-10}
> $$ [\ce{OH^-}] = \sqrt{(5.6 \times 10^{-10})(0.10)} = 7.5 \times 10^{-6}\ \text{M} \qquad \text{pH} = 8.87
>
> **Answer:** 8.87; acetate is a weak base, so the solution is mildly basic. **Check:** Na⁺ has no effect on pH. ✓

> [!warn] Common confusions
> - **"A weak acid is a dilute acid."** Strength is the extent of ionization; concentration is how much is dissolved. Concentrated acetic acid is still weak.
> - **"Dilution lowers percent ionization."** It raises it.
> - **"Salts are neutral."** Only salts of a strong acid and a strong base.
> - **Using x ≈ √(KaC) when Ka is not small** relative to C. Check the 5% rule.

??? Rank 0.1 M solutions of HCl, CH₃COOH, NaCl, NH₄Cl and NaOH by pH, lowest first.
: HCl < CH₃COOH < NH₄Cl < NaCl < NaOH. (NH₄Cl is weakly acidic because NH₄⁺ is a weak acid; acetic acid, with Ka = 1.8 × 10⁻⁵, is a stronger acid than NH₄⁺, with Ka = 5.6 × 10⁻¹⁰.)

## 8.4 Acid–Base Reactions and Buffers

**Why it matters.** Mixing acids and bases is the basis of titrations, antacids and buffer preparation. The key is to do the reaction first (stoichiometry) and the equilibrium second.

**Strategy: react, then equilibrate.**
1. Convert everything to moles.
2. Let the strong species react completely with whatever it can react with (a strong acid with a base, or a strong base with an acid).
3. Look at what remains and choose the calculation:

| What remains | pH calculation |
|---|---|
| Excess strong acid or strong base | From its concentration in the total volume |
| A weak acid only | Ka calculation (8.3) |
| A weak base only (such as a conjugate base at equivalence) | Kb calculation (8.3) |
| A weak acid and its conjugate base | Buffer: Henderson–Hasselbalch (8.9) |

> [!example] Strong acid + strong base
> **Given:** 25.0 mL of 0.200 M HCl is mixed with 15.0 mL of 0.200 M NaOH. **Asked:** pH.
> $$ n(\ce{H3O+}) & = 5.00\ \text{mmol}, \quad n(\ce{OH^-}) = 3.00\ \text{mmol}
> $$ \text{excess } \ce{H3O+} & = 2.00\ \text{mmol} \div 40.0\ \text{mL} = 0.0500\ \text{M}
> $$ \text{pH} & = 1.30
>
> **Answer:** 1.30. **Check:** divide by the total volume (25.0 + 15.0 mL). ✓

> [!example] Weak acid + some strong base
> **Given:** 50.0 mL of 0.100 M CH₃COOH (pKa 4.74) is mixed with 20.0 mL of 0.100 M NaOH. **Asked:** pH.
> - Reaction: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O. Start 5.00 mmol HA and 2.00 mmol OH⁻.
> - After: 3.00 mmol HA and 2.00 mmol A⁻, which is a buffer.
> $$ \text{pH} = 4.74 + \log\frac{2.00}{3.00} = 4.56
>
> **Answer:** 4.56. **Check:** less base than acid remains, so pH < pKa. The volume cancels in the ratio. ✓

??? Equal moles of NH₃ and HCl are mixed. Is the resulting solution acidic, basic or neutral?
: Acidic. They react completely to give NH₄⁺, a weak acid (and Cl⁻, which has no effect).

## 8.5 Acid–Base Titrations

**Why it matters.** Titration is how the concentration of an acid or base is measured, and its curve reveals whether the acid is strong or weak, its pKa, and how many protons it donates.

**Reading a titration curve.**
- **Equivalence point:** moles of base added = moles of acid originally present (for a monoprotic acid). The *volume* at equivalence depends only on the amounts, not on acid strength.
- **pH at equivalence:** strong acid + strong base → 7 (at 25 °C); weak acid + strong base → above 7 (the conjugate base is basic); weak base + strong acid → below 7.
- **Half-equivalence point** (weak acid): half of HA has become A⁻, so [HA] = [A⁻] and **pH = pKa**.
- **Buffer region:** the flat part of a weak-acid curve before equivalence, where both HA and A⁻ are present.

!fig ap-chem/titration-strong.svg | Strong acid with strong base: low starting pH, steep jump, equivalence at pH 7. || Titration curve of 25.00 mL of 0.100 M HCl with 0.100 M NaOH: pH 1.00 at the start, a near-vertical rise at 25.00 mL through pH 7.00, then a plateau above 12. || 480x296 || Original diagram by PolyFive; computed from the charge balance.

!fig ap-chem/titration-weak.svg | Weak acid with strong base: higher starting pH, a buffer region, pH = pKa at half-equivalence, and equivalence above pH 7. || Titration curve of 25.00 mL of 0.100 M acetic acid with 0.100 M NaOH: starting near pH 2.9, a gentle buffer region passing pH 4.74 at 12.50 mL, a steep rise to the equivalence point at pH 8.72, then a plateau. || 480x296 || Original diagram by PolyFive; computed from the charge balance.

!fig ap-chem/titration-base.svg | Weak base with strong acid: the curve falls, and the equivalence point lies below pH 7. || Titration curve of 25.00 mL of 0.100 M ammonia with 0.100 M HCl: starting at pH 11.13, passing pH 9.26 at 12.50 mL, dropping steeply through the equivalence point at pH 5.28. || 480x296 || Original diagram by PolyFive; computed from the charge balance.

**Indicators.** An indicator is a weak acid whose acid and base forms have different colors; it changes color over roughly pKa(indicator) ± 1. Choose one whose color change falls within the steep part of the curve, ideally near the equivalence pH: phenolphthalein (changes at about pH 8–10) suits a weak acid titrated with a strong base; methyl red (about pH 4–6) suits a weak base titrated with a strong acid. The *end point* is where the indicator changes color; with a well-chosen indicator it is very close to the equivalence point.

**Polyprotic acids** donate protons one at a time, with Ka1 > Ka2 > Ka3 (each later proton is removed from a more negative ion, which is harder). Their curves show one equivalence point per proton when the Ka values differ enough.

!fig ap-chem/titration-diprotic.svg | A diprotic acid shows two equivalence points; the second needs the same additional volume as the first. || Titration of 20.00 mL of 0.100 M H₂A (hypothetical pKa values 3.00 and 7.00) with 0.100 M NaOH: equivalence points at 20.00 and 40.00 mL; pH equals pKa2 at 30.00 mL. || 480x296 || Original diagram by PolyFive; computed, hypothetical acid.

> [!example] Concentration from a titration
> **Given:** 25.00 mL of an HCl solution requires 18.40 mL of 0.1000 M NaOH to reach the end point. **Asked:** [HCl].
> $$ n(\ce{NaOH}) & = (0.01840\ \text{L})(0.1000\ \text{M}) = 1.840 \times 10^{-3}\ \text{mol}
> $$ [\ce{HCl}] & = 1.840 \times 10^{-3}\ \text{mol} \div 0.02500\ \text{L} = 0.07360\ \text{M}
>
> **Answer:** 0.07360 M. **Check:** the acid needed a smaller volume of 0.1000 M base than its own volume, so it is less concentrated than 0.1000 M. ✓

> [!example] pH at the equivalence point of a weak acid
> **Given:** 25.00 mL of 0.100 M CH₃COOH titrated with 0.100 M NaOH (Ka = 1.8 × 10⁻⁵). **Asked:** pH at equivalence.
> - At equivalence: 2.50 mmol CH₃COO⁻ in 50.00 mL, so [CH₃COO⁻] = 0.0500 M.
> $$ K_b = 5.6 \times 10^{-10} \qquad [\ce{OH^-}] = \sqrt{(5.6 \times 10^{-10})(0.0500)} = 5.3 \times 10^{-6}\ \text{M}
> $$ \text{pOH} = 5.28 \qquad \text{pH} = 8.72
>
> **Answer:** 8.72, matching the curve. **Check:** include the added titrant in the total volume (50.00 mL). ✓

> [!warn] Common confusions
> - **"At the equivalence point the pH is always 7."** Only for strong acid + strong base.
> - **"A weaker acid needs less base to reach equivalence."** The same moles need the same base; strength changes the pH, not the volume.
> - **Confusing the end point with the equivalence point.** One is an observation (color change), the other a stoichiometric condition.
> - **Using pH = pKa at the equivalence point.** It applies at half-equivalence.

> [!tip] Exam angle
> From a weak-acid titration curve you should be able to read: the equivalence volume (center of the steep rise), the analyte concentration (from moles of titrant), pKa (pH at half the equivalence volume), whether the acid is weak (starting pH and equivalence pH above 7), and a suitable indicator. State the reasoning: "At half-equivalence, [HA] = [A⁻], so pH = pKa."

??? In a weak-acid titration, 30.0 mL of base reaches equivalence and the pH at 15.0 mL is 3.85. What is Ka?
: pKa = 3.85 (pH at half-equivalence), so Ka = 10⁻³·⁸⁵ = 1.4 × 10⁻⁴.

## 8.6 Molecular Structure of Acids and Bases

**Why it matters.** Structure explains why some acids are strong and others weak, and the exam asks you to justify a ranking with a structural reason.

**The central idea.** An acid is stronger when its H–A bond breaks more easily and when its conjugate base A⁻ is more stable (better able to carry the negative charge).

**Binary acids (H–X).** Down a group, the H–X bond gets longer and weaker, so acidity increases: HF (weak) < HCl < HBr < HI (all strong). HF is weak despite fluorine's high electronegativity, because the H–F bond is very strong.

**Oxyacids (H–O–Y).**
- **More electronegative Y** pulls electron density away from the O–H bond and stabilizes the anion: HOCl > HOBr > HOI.
- **More oxygen atoms on Y** withdraw electron density and spread the negative charge of the conjugate base over more atoms (resonance): HClO < HClO₂ < HClO₃ < HClO₄.

**Carboxylic acids.** The conjugate base (carboxylate, –COO⁻) is stabilized by resonance between two equivalent O atoms, so carboxylic acids are much more acidic than alcohols. Electronegative atoms near the –COOH group strengthen the acid further: chloroacetic acid (ClCH₂COOH) is stronger than acetic acid.

| Comparison | Stronger acid | Main reason |
|---|---|---|
| HF vs HCl | HCl | Weaker, longer H–Cl bond |
| HOCl vs HOI | HOCl | More electronegative Cl withdraws electron density |
| HClO₂ vs HClO₄ | HClO₄ | More O atoms; more resonance delocalization in the anion |
| CH₃COOH vs CH₃CH₂OH | CH₃COOH | Resonance-stabilized carboxylate ion |
| CH₃COOH vs ClCH₂COOH | ClCH₂COOH | Electron-withdrawing Cl stabilizes the anion |

> [!warn] Common confusions
> - **"More electronegative X always means a stronger binary acid."** Across a period that trend holds (CH₄ < NH₃ < H₂O < HF), but down a group bond strength dominates.
> - **"More H atoms means a stronger acid."** Strength depends on how easily a given H⁺ is released, not how many H atoms there are.

> [!example] Ranking acids by structure
> **Asked:** rank CH₃COOH, ClCH₂COOH and Cl₂CHCOOH from weakest to strongest acid, and justify the ranking.
> - All three lose the H⁺ from the same –COOH group, so the difference must come from the rest of the molecule.
> - Each Cl atom is electronegative and pulls electron density toward itself through the bonds, which spreads out the negative charge of the carboxylate ion and stabilizes it.
>
> **Answer:** CH₃COOH < ClCH₂COOH < Cl₂CHCOOH. **Check:** more electron-withdrawing atoms near the acidic group means a more stable conjugate base and a stronger acid. ✓

??? Explain why HClO₄ is a stronger acid than HClO.
: In ClO₄⁻ the negative charge is delocalized over four O atoms by resonance, making it a very stable (weak) base; the extra O atoms also pull electron density from the O–H bond, so it ionizes completely.

## 8.7 pH and pKa

**Why it matters.** Knowing which form of an acid predominates at a given pH explains drug absorption, indicator colors and the behavior of amino acids.

**The rule.** For any conjugate pair:
- pH < pKa → the acid form (HA) predominates.
- pH = pKa → [HA] = [A⁻].
- pH > pKa → the base form (A⁻) predominates.
Each pH unit away from pKa changes the ratio [A⁻]/[HA] by a factor of 10.

!fig ap-chem/species-ph.svg | Below pKa the acid form dominates, above pKa the base form; the curves cross at pH = pKa. || Fraction of acetic acid and acetate versus pH; the acid curve falls and the acetate curve rises, crossing at 50% at pH 4.74. || 480x280 || Original diagram by PolyFive; computed curve.

> [!example] Which form predominates?
> **Given:** acetic acid, pKa 4.74, in a solution buffered at pH 6.74. **Asked:** the ratio [CH₃COO⁻]/[CH₃COOH].
> $$ \log\frac{[\ce{A^-}]}{[\ce{HA}]} = 6.74 - 4.74 = 2.00 \qquad \frac{[\ce{A^-}]}{[\ce{HA}]} = 100
>
> **Answer:** acetate outnumbers acetic acid 100 to 1. **Check:** pH > pKa, so the base form dominates. ✓

> [!example] Fraction in each form
> **Given:** a weak acid with pKa 5.00 in a solution at pH 6.00. **Asked:** the percentage present as A⁻.
> - [A⁻]/[HA] = 10^(6.00 − 5.00) = 10, so for every 1 HA there are 10 A⁻.
> - Fraction as A⁻ = 10 ÷ (10 + 1) = 0.91.
>
> **Answer:** about 91% A⁻. **Check:** one pH unit above pKa, the base form should be the large majority. ✓

> [!warn] Common confusions
> - **Mixing up pH and pKa.** pKa is a fixed property of the acid; pH is a property of the solution it is in.
> - **"pH = pKa means the solution is neutral."** It means [HA] = [A⁻], at whatever pH that is.

??? An indicator HIn has pKa 9.0; HIn is colorless and In⁻ is pink. What color is it at pH 7 and at pH 11?
: Colorless at pH 7 (HIn dominates, pH < pKa); pink at pH 11 (In⁻ dominates).

## 8.8 Properties of Buffers

**Why it matters.** Blood (pH about 7.4), many lab reactions and biological processes need a nearly constant pH; buffers provide it.

**How a buffer works.** It contains a weak acid HA and its conjugate base A⁻ in comparable amounts. Each component neutralizes one kind of addition:

!fig ap-chem/buffer-action.svg | Added strong acid is consumed by A⁻; added strong base is consumed by HA. Each strong species is converted into a weak one. || Diagram: a buffer of HA and A⁻; adding H₃O⁺ reacts with A⁻ to make HA; adding OH⁻ reacts with HA to make A⁻ and water. || 480x240 || Original diagram by PolyFive.

- Add H₃O⁺: A⁻ + H₃O⁺ → HA + H₂O.
- Add OH⁻: HA + OH⁻ → A⁻ + H₂O.

The pH depends on the ratio [A⁻]/[HA]; small additions change the ratio only slightly, so the pH barely changes.

**Making a buffer.** (1) Mix a weak acid with a salt of its conjugate base (CH₃COOH + CH₃COONa), or (2) partly neutralize a weak acid with a strong base (8.4 example), or a weak base with a strong acid. A strong acid with its conjugate base (HCl + NaCl) is *not* a buffer, because Cl⁻ cannot react with added H₃O⁺.

**Dilution** of a buffer leaves the ratio, and so the pH, nearly unchanged (but lowers its capacity).

> [!warn] Common confusions
> - **"A buffer keeps pH exactly constant."** It minimizes the change.
> - **"Any acid and its salt make a buffer."** Only a weak acid (or weak base) and its conjugate.
> - **"A buffer has pH 7."** Its pH is near the pKa of its acid.

??? Which mixture is a buffer: (a) HNO₃ + NaNO₃, (b) NH₃ + NH₄Cl, (c) HCl + NaOH?
: (b): a weak base and its conjugate acid in comparable amounts.

## 8.9 Henderson–Hasselbalch Equation

**Why it matters.** It gives the pH of a buffer in one line and shows how to design a buffer for a target pH.

$$ \text{pH} = \text{p}K_a + \log\frac{[\ce{A^-}]}{[\ce{HA}]}

Because both species are in the same volume, mole ratios can replace concentration ratios.

> [!example] pH of a buffer
> **Given:** 0.20 M CH₃COOH and 0.30 M CH₃COONa; pKa = 4.74. **Asked:** pH.
> $$ \text{pH} = 4.74 + \log\frac{0.30}{0.20} = 4.74 + 0.18 = 4.92
>
> **Answer:** 4.92. **Check:** more base than acid, so pH > pKa. ✓

> [!example] Adding strong acid to the buffer
> **Given:** 1.00 L of the buffer above (0.20 mol HA, 0.30 mol A⁻); 0.020 mol HCl is added. **Asked:** the new pH, compared with adding the same HCl to 1.00 L of pure water.
> - A⁻ + H₃O⁺ → HA: A⁻ becomes 0.28 mol; HA becomes 0.22 mol.
> $$ \text{pH} = 4.74 + \log\frac{0.28}{0.22} = 4.84
>
> **Answer:** the buffer's pH falls only from 4.92 to 4.84. In pure water, 0.020 M HCl would give pH 1.70, a drop of more than 5 units. **Check:** the added acid lowered the ratio, so pH decreased slightly. ✓

> [!example] Designing a buffer
> **Asked:** the ratio [CH₃COO⁻]/[CH₃COOH] for a buffer at pH 5.00.
> $$ \log\frac{[\ce{A^-}]}{[\ce{HA}]} = 5.00 - 4.74 = 0.26 \qquad \frac{[\ce{A^-}]}{[\ce{HA}]} = 1.8
>
> **Answer:** 1.8 : 1. **Check:** choose an acid whose pKa is within about 1 unit of the target pH; acetic acid (4.74) suits pH 5.00. ✓

??? A buffer is made from equal moles of a weak acid and its conjugate base. Its pH is 6.20. What is Ka?
: pH = pKa when the ratio is 1, so pKa = 6.20 and Ka = 6.3 × 10⁻⁷.

## 8.10 Buffer Capacity

**Why it matters.** Two buffers can have the same pH but very different ability to absorb acid or base; capacity decides which one works in practice.

**Capacity depends on the amounts.** Larger concentrations of HA and A⁻ absorb more strong acid or base before the ratio changes much. A buffer resists added acid best when it has a lot of A⁻, and added base best when it has a lot of HA; equal amounts give the best capacity in both directions. Once one component is used up, the buffer fails and the pH changes sharply.

> [!example] Comparing capacity
> **Given:** two 1.00 L buffers, both with pH 4.92: buffer A is 0.20 M HA and 0.30 M A⁻; buffer B is 0.020 M HA and 0.030 M A⁻ (pKa 4.74). **Asked:** the pH of each after adding 0.010 mol HCl.
> $$ \text{A:}\quad \text{pH} & = 4.74 + \log\frac{0.29}{0.21} = 4.88
> $$ \text{B:}\quad \text{pH} & = 4.74 + \log\frac{0.020}{0.030} = 4.56
>
> **Answer:** buffer A changes by 0.04 units; buffer B changes by 0.36 units. **Check:** the same ratio gives the same pH, but the more concentrated buffer has the greater capacity. ✓

> [!warn] Common confusions
> - **"A more concentrated buffer has a different pH."** The pH depends on the ratio; concentration affects capacity.
> - **"Capacity is unlimited."** Adding more acid than there is A⁻ destroys the buffer.

> [!tip] Exam angle
> "Which buffer has the greater capacity?" → the one with larger amounts of both components (justify with moles). "Which component should be increased to resist added base?" → the weak acid.

## 8.11 pH and Solubility

**Why it matters.** Acid dissolves limestone, tooth enamel (hydroxyapatite) and many mineral deposits. The reason is an equilibrium shift.

**The rule.** If a salt's anion is a base (OH⁻, F⁻, CO₃²⁻, PO₄³⁻, S²⁻), adding acid removes the anion (H⁺ combines with it), Q falls below Ksp, and more salt dissolves. If the anion is the conjugate base of a strong acid (Cl⁻, Br⁻, I⁻, NO₃⁻), adding acid has essentially no effect on solubility.

!fig ap-chem/solubility-ph.svg | Acid removes OH⁻, so Q falls below Ksp and more Mg(OH)₂ dissolves. || Flow chart from the solubility equilibrium of Mg(OH)₂, to H⁺ removing OH⁻, to Q < Ksp, to more solid dissolving. || 480x300 || Original diagram by PolyFive.

**Conversely**, raising the pH (adding OH⁻) lowers the solubility of hydroxides by the common-ion effect.

> [!example] Which salts dissolve better in acid?
> **Asked:** which of CaCO₃, AgBr and CaF₂ become more soluble as pH decreases?
>
> **Answer:** CaCO₃ and CaF₂. Carbonate and fluoride are bases that react with H⁺ (forming HCO₃⁻/H₂CO₃ and HF), so their concentrations fall and more solid dissolves. Br⁻ is the conjugate base of a strong acid and does not react with H⁺, so AgBr's solubility is unchanged. ✓

> [!warn] Common confusions
> - **"Acid dissolves every salt."** Only salts whose anions are bases respond to acid.
> - **"Acid changes Ksp."** Ksp is unchanged; acid lowers the anion concentration, so Q falls below Ksp.

??? Why does adding NaOH lower the solubility of Mg(OH)₂, while adding HCl raises it?
: NaOH adds OH⁻, a common ion, raising Q above Ksp; HCl removes OH⁻ as water, lowering Q below Ksp, so more solid dissolves.

## Choosing a method

| Situation | Method |
|---|---|
| Strong acid or strong base alone | pH = −log[H₃O⁺] from its concentration (count OH⁻ per formula unit) |
| Weak acid or weak base alone | ICE table with Ka or Kb; x ≈ √(KC); check 5% |
| Salt solution | Identify the weak acid or weak base ion; Kb = Kw/Ka (or Ka = Kw/Kb) |
| Weak acid + its conjugate base | Henderson–Hasselbalch |
| Any mixture of acid and base | React completely first (moles), then choose one of the rows above |
| Titration point | Before equivalence: buffer; half-equivalence: pH = pKa; equivalence: conjugate alone; after: excess titrant |

## Unit 8 review

**Review checklist.** Can you:
- identify Brønsted–Lowry acids, bases and conjugate pairs, and explain amphoteric behavior?
- convert among pH, pOH, [H₃O⁺] and [OH⁻], and explain why Kw changes with temperature?
- calculate the pH of strong acids and bases, weak acids and bases, and salt solutions?
- relate Ka, concentration and percent ionization, including the effect of dilution?
- calculate pH after mixing acids and bases (react, then equilibrate)?
- read and sketch titration curves for strong and weak acids and bases and for diprotic acids, and find pKa and concentration from them?
- choose an indicator?
- rank acid strength from structure and justify the ranking?
- predict the dominant form from pH and pKa?
- explain how a buffer works, calculate buffer pH with Henderson–Hasselbalch, design a buffer, and compare buffer capacities?
- predict how pH affects the solubility of a salt?

**Last-minute review.**
- pH = −log[H₃O⁺]; pH + pOH = 14.00 at 25 °C; Kw rises with T, neutral means [H₃O⁺] = [OH⁻].
- Strong acids: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄. Strong bases: Group 1 hydroxides, Ca/Sr/Ba(OH)₂.
- Weak: x ≈ √(KC). Ka × Kb = Kw. Dilution raises percent ionization.
- Mixtures: react first, then equilibrium. Excess strong → use it; weak + conjugate → buffer.
- Titration: half-equivalence pH = pKa; equivalence pH > 7 for a weak acid, < 7 for a weak base, 7 for strong + strong.
- Structure: weaker H–A bond or more stable A⁻ → stronger acid.
- pH < pKa → HA dominates; pH > pKa → A⁻ dominates.
- Buffer pH from the ratio; capacity from the amounts.
- Basic anions (OH⁻, F⁻, CO₃²⁻): salt more soluble at low pH; Cl⁻, Br⁻, I⁻, NO₃⁻ salts: no pH effect.

**Connections.** Ka, Kb and Kw are equilibrium constants (Unit 7), and the common-ion effect is why a buffer's pH is set by the ratio. Topic 8.11 combines Ksp (Unit 7) with proton transfer. Structure–acidity arguments use electronegativity and resonance from Unit 2. In Unit 9, ΔG° = −RT ln K connects Ka to thermodynamics.

**Practice.** Use *Practice → AP Chemistry → Unit 8* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 8 (topic list, learning objectives, equation-sheet relationships and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapter 14 (Brønsted–Lowry acids and bases, pH and pOH, the temperature dependence of Kw, relative strengths and molecular structure, hydrolysis of salts, polyprotic acids, buffers and titrations) and chapter 15 (effect of pH on solubility), CC BY 4.0. Ka and Kb values (acetic acid, ammonia) are rounded standard values; the diprotic acid and the unknown acid in the worked examples are hypothetical. The pH values on the scale are typical values, not measurements. Titration curves were computed by PolyFive from the charge balance.

# Unit 9 — Thermodynamics and Electrochemistry

> [!key] Unit at a glance
> **Exam weight:** 7–9% of the multiple-choice section (College Board CED, Fall 2024). Free-response questions often combine ΔG°, K and E° with an earlier unit's setting (an equilibrium, a calorimetry experiment or a redox reaction). **Reading time:** about 55 minutes. **Prerequisites:** Unit 4 (redox and oxidation numbers), Unit 5 (activation energy), Unit 6 (ΔH° and enthalpies of formation), Unit 7 (K and Q), logarithms.
> **The big idea:** whether a process is thermodynamically favorable depends on two tendencies: toward lower energy (ΔH < 0) and toward greater dispersal of matter and energy (ΔS > 0). Gibbs free energy, ΔG = ΔH − TΔS, combines them. ΔG° connects to the equilibrium constant (ΔG° = −RT ln K) and, for redox reactions, to the cell potential (ΔG° = −nFE°), so thermodynamics, equilibrium and electrochemistry are three views of the same driving force.

**Learning objectives (paraphrased from the CED):**
- 9.1.A Identify the sign and relative magnitude of the entropy change for a chemical or physical process.
- 9.2.A Calculate the entropy change for a reaction from standard molar entropies.
- 9.3.A Explain whether a process is thermodynamically favorable using ΔG° or the signs of ΔH° and ΔS°.
- 9.4.A Explain why a thermodynamically favorable process may not occur at a measurable rate.
- 9.5.A Explain the relationship between ΔG° and the equilibrium constant K.
- 9.6.A Explain the relationship between the solubility of a salt and the enthalpy and entropy changes on dissolving.
- 9.7.A Explain how an external source of energy or a coupled favorable reaction can drive an unfavorable process.
- 9.8.A Explain the relationship between the physical components of a galvanic or electrolytic cell and the overall reaction.
- 9.9.A Explain the relationship among the cell potential, ΔG° and K, and determine whether a cell reaction is favorable.
- 9.10.A Explain the effect of nonstandard conditions (concentrations) on the cell potential.
- 9.11.A Calculate the amount of substance produced or consumed, or the current or time needed, in an electrolysis.

| Term | Meaning |
|---|---|
| Entropy (S) | A measure of the dispersal of matter and energy (the number of ways a system can arrange its particles and energy); units J/(mol·K) |
| Standard molar entropy (S°) | Absolute entropy of 1 mol of a substance at 1 bar; positive for every substance above 0 K |
| Gibbs free energy change (ΔG) | ΔH − TΔS; negative for a thermodynamically favorable process at constant T and P |
| Thermodynamically favorable | Tends to proceed without continual outside intervention (ΔG < 0); says nothing about rate |
| Kinetic control | A favorable process that does not occur at a measurable rate because its activation energy is too high |
| Coupled reactions | An unfavorable reaction driven by sharing an intermediate with a favorable one, so that the sum has ΔG < 0 |
| Galvanic (voltaic) cell | Uses a favorable redox reaction to produce electrical energy |
| Electrolytic cell | Uses an external electrical source to drive an unfavorable redox reaction |
| Anode / cathode | Electrode where oxidation / reduction occurs (in every type of cell) |
| Standard cell potential (E°cell) | The voltage of a cell under standard conditions (1 M, 1 bar, usually 25 °C) |
| Faraday constant (F) | Charge of 1 mol of electrons, 96,485 C/mol |

**Equation-sheet relationships used in this unit:** ΔS° = ΣS°(products) − ΣS°(reactants); ΔH° = ΣΔH°f(products) − ΣΔH°f(reactants); ΔG° = ΣΔG°f(products) − ΣΔG°f(reactants); ΔG° = ΔH° − TΔS°; ΔG° = −RT ln K; ΔG° = −nFE°; I = q/t. Constants: R = 8.314 J/(mol·K); F = 96,485 C/mol e⁻.

> [!note] Watch the units
> ΔH° and ΔG° are usually in kJ, but ΔS° is in J/K. Convert ΔS° to kJ/K (divide by 1000) before using ΔG° = ΔH° − TΔS°. In ΔG° = −RT ln K and ΔG° = −nFE°, ΔG° comes out in J. Temperature is always in kelvins.

## 9.1 Introduction to Entropy

**Why it matters.** Energy alone cannot explain why ice melts above 0 °C, why NH₄NO₃ dissolves although it absorbs heat, or why gases mix. Entropy is the second tendency that decides favorability.

**What entropy measures.** Entropy is a measure of how dispersed matter and energy are: the more ways a system's particles and energy can be arranged, the higher its entropy. Spontaneous processes in an isolated system increase the total entropy (the second law of thermodynamics).

!fig ap-chem/entropy-states.svg | Gas > liquid > solid: particles in a gas have far more positions and motions available. || Particle views: a solid with particles in a fixed grid, a liquid with touching but disordered particles, and a gas with a few widely spaced particles; an arrow shows entropy increasing. || 480x246 || Original diagram by PolyFive.

**Predicting the sign of ΔS.** Entropy increases (ΔS > 0) when:
- **a phase changes toward gas:** solid → liquid → gas; the biggest increase is forming a gas;
- **the number of moles of gas increases** in a reaction (the most important rule for reactions);
- **a solid or liquid dissolves** (usually; particles spread through a larger volume);
- **temperature rises** (particles have a wider range of kinetic energies);
- **a gas expands** into a larger volume.

> [!example] Predicting signs of ΔS
> **Asked:** the sign of ΔS for (a) H₂O(l) → H₂O(g); (b) 2SO₂(g) + O₂(g) → 2SO₃(g); (c) CaCO₃(s) → CaO(s) + CO₂(g); (d) Ag⁺(aq) + Cl⁻(aq) → AgCl(s).
> - (a) Positive: liquid to gas.
> - (b) Negative: 3 mol of gas become 2 mol.
> - (c) Positive: a gas forms from a solid.
> - (d) Negative: dissolved ions become an ordered solid.
>
> **Check:** in each case, count moles of gas first; if gas moles do not change, compare phases. ✓

> [!warn] Common confusions
> - **"Entropy is disorder."** Disorder is a useful picture, but entropy is about the number of ways matter and energy can be dispersed.
> - **"A process with ΔS < 0 cannot happen."** It can, if it releases enough heat to increase the entropy of the surroundings (ΔG < 0). Water freezing below 0 °C is an example.
> - **Counting all moles instead of gas moles.** Solids and liquids contribute little.

??? Which has the greater molar entropy at 25 °C: Br₂(l) or Br₂(g)? Why?
: Br₂(g). Gas particles move freely through a much larger volume, so there are far more ways to arrange them and their energy.

## 9.2 Absolute Entropy and Entropy Change

**Why it matters.** Unlike enthalpy, entropy has an absolute zero point, so tabulated S° values let you calculate ΔS° exactly.

**The third law.** A perfect crystal at 0 K has zero entropy. Every substance above 0 K has S° > 0, including elements (unlike ΔH°f, S° of an element is not zero).

**Trends in S°.** Gases ≫ liquids > solids; for similar substances, larger and more complex molecules have higher S° (more atoms, more ways to vibrate and rotate); softer solids have higher S° than hard, strongly bonded ones (diamond has a very low S°).

$$ \Delta S^\circ_{\text{rxn}} = \sum n\,S^\circ(\text{products}) - \sum n\,S^\circ(\text{reactants})

> [!example] ΔS° for ammonia synthesis
> **Given (rounded standard values used here, J/(mol·K)):** N₂(g) 191.6, H₂(g) 130.7, NH₃(g) 192.8. **Asked:** ΔS° for N₂(g) + 3H₂(g) → 2NH₃(g).
> $$ \Delta S^\circ & = 2(192.8) - [191.6 + 3(130.7)]
> $$ & = 385.6 - 583.7 = -198.1\ \text{J/K}
>
> **Answer:** −198.1 J/K. **Check:** 4 mol of gas become 2 mol, so ΔS° should be negative. ✓

**Predicting before calculating.** The sign of ΔS° is usually set by the change in moles of gas, because gases have far higher entropies than solids or liquids. If the moles of gas do not change, look at phases (dissolving a solid usually raises entropy) and at the number and complexity of the particles. A quick prediction is the best check on a calculated sign.

> [!warn] Common confusions
> - **Setting S° of elements to zero.** That rule applies to ΔH°f and ΔG°f, not to S°.
> - **Forgetting to multiply by coefficients.**
> - **Mixing J and kJ** when ΔS° is used later with ΔH°.

??? S° values (J/(mol·K)): CaCO₃(s) 92.9, CaO(s) 39.8, CO₂(g) 213.8. Calculate ΔS° for CaCO₃(s) → CaO(s) + CO₂(g), and explain its sign.
: ΔS° = 39.8 + 213.8 − 92.9 = +160.7 J/K; positive because a gas is produced from a solid.

## 9.3 Gibbs Free Energy and Thermodynamic Favorability

**Why it matters.** ΔG combines energy and entropy into one test of favorability, and it explains why some processes are favorable only at high or only at low temperature.

$$ \Delta G^\circ = \Delta H^\circ - T\Delta S^\circ

- **ΔG° < 0:** thermodynamically favorable under standard conditions.
- **ΔG° > 0:** not favorable; the reverse process is favorable.
- **ΔG° = 0:** the system is at equilibrium under standard conditions.

ΔG° can also be calculated from standard free energies of formation: ΔG° = ΣΔG°f(products) − ΣΔG°f(reactants), with ΔG°f = 0 for elements in their standard states.

**The four sign cases.**

| ΔH° | ΔS° | Favorable when | Example |
|---|---|---|---|
| − | + | At all temperatures | Combustion of a fuel to more moles of gas |
| + | − | Never (reverse is always favorable) | Forming O₃ from O₂ |
| − | − | At low temperature (below T = ΔH°/ΔS°) | Freezing; ammonia synthesis |
| + | + | At high temperature (above T = ΔH°/ΔS°) | Melting; decomposing CaCO₃ |

!fig ap-chem/dg-temperature.svg | For an endothermic reaction with ΔS° > 0, ΔG° falls as T rises and becomes negative above T = ΔH°/ΔS°. || ΔG° versus temperature for CaCO₃ decomposition: a falling straight line crossing zero near 1110 K. || 480x290 || Original diagram by PolyFive; computed from ΔH° and ΔS°, assumed constant.

> [!example] ΔG° for ammonia synthesis at 298 K
> **Given:** N₂ + 3H₂ → 2NH₃, ΔH° = −92.2 kJ, ΔS° = −198.1 J/K. **Asked:** ΔG° at 298 K, and the temperature above which the reaction is no longer favorable.
> $$ \Delta G^\circ & = -92.2\ \text{kJ} - (298\ \text{K})(-0.1981\ \text{kJ/K})
> $$ & = -92.2 + 59.0 = -33.2\ \text{kJ}
> $$ T & = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{-92.2\ \text{kJ}}{-0.1981\ \text{kJ/K}} = 465\ \text{K}
>
> **Answer:** ΔG° = −33.2 kJ, favorable at 298 K. Above about 465 K, −TΔS° outweighs ΔH° and ΔG° becomes positive (assuming ΔH° and ΔS° do not change with temperature). **Check:** the free energies of formation give 2(−16.4) = −32.8 kJ, in close agreement. ✓

> [!example] When does limestone decompose?
> **Given (rounded standard values):** ΔH°f: CaCO₃(s) −1206.9, CaO(s) −635.1, CO₂(g) −393.5 kJ/mol. S°: CaCO₃ 92.9, CaO 39.8, CO₂ 213.8 J/(mol·K). **Asked:** ΔH°, ΔS°, ΔG° at 298 K, and the crossover temperature for CaCO₃(s) → CaO(s) + CO₂(g).
> $$ \Delta H^\circ & = (-635.1 - 393.5) - (-1206.9) = +178.3\ \text{kJ}
> $$ \Delta S^\circ & = (39.8 + 213.8) - 92.9 = +160.7\ \text{J/K}
> $$ \Delta G^\circ_{298} & = 178.3 - 298(0.1607) = +130.4\ \text{kJ}
> $$ T & = 178.3 \div 0.1607 = 1.11 \times 10^3\ \text{K}
>
> **Answer:** not favorable at 298 K (limestone is stable at room temperature), but favorable above about 1110 K, which is why lime kilns operate at high temperature. **Check:** + ΔH° and + ΔS° → favorable only at high T. ✓

> [!warn] Common confusions
> - **"Exothermic reactions are always favorable."** Only if ΔS° is not too negative at that temperature.
> - **Forgetting to convert ΔS° to kJ/K** (an error of a factor of 1000).
> - **"Favorable means fast."** Favorability and rate are independent (topic 9.4).
> - **Using °C for T.**

> [!tip] Exam angle
> "Explain why the reaction is favorable only at high temperature" → "ΔH° > 0 and ΔS° > 0; at high T the −TΔS° term is large and negative and outweighs ΔH°, so ΔG° < 0." Always name both signs and the term that dominates.

??? A reaction has ΔH° = −50 kJ and ΔS° = +100 J/K. Is it favorable at 25 °C? At 1000 °C?
: Yes at both temperatures: ΔH° < 0 and −TΔS° < 0, so ΔG° is negative at every temperature.

## 9.4 Thermodynamic and Kinetic Control

**Why it matters.** Many favorable reactions do not happen on any useful timescale (wood in air, diamond becoming graphite, sugar oxidizing). This is why catalysts, enzymes and ignition matter.

**The distinction.** ΔG° tells you *whether* a process can proceed; the activation energy tells you *how fast*. A favorable process with a large activation energy may have a negligible rate: it is under **kinetic control**.

!fig ap-chem/kinetic-control.svg | Diamond is less stable than graphite (ΔG° < 0 for diamond → graphite), but the barrier is so high that diamonds persist. || A free energy profile from diamond over a very high activation barrier down to graphite, slightly lower in free energy. || 480x246 || Original diagram by PolyFive; schematic, not to scale.

**Examples.**
- C(diamond) → C(graphite): ΔG° ≈ −2.9 kJ/mol at 25 °C, yet no change is observed.
- Combustion of methane or paper: very favorable, but nothing happens until a spark or flame supplies energy to get some molecules over the barrier; the heat released then sustains the reaction.
- A catalyst lowers the barrier and can make a favorable but slow reaction observable; it cannot make an unfavorable reaction favorable.

> [!warn] Common confusions
> - **"If nothing happens, ΔG° must be positive."** The reaction may be favorable but slow.
> - **"A catalyst changes ΔG°."** It changes only the path and the rate.

??? A mixture of H₂ and O₂ can sit unchanged for years, yet ΔG° for forming water is very negative. Explain.
: The reaction is thermodynamically favorable but has a large activation energy, so at room temperature almost no collisions have enough energy to react; the reaction is under kinetic control until a spark or catalyst starts it.

## 9.5 Free Energy and Equilibrium

**Why it matters.** This relationship links the thermodynamic tables of Units 6 and 9 to the equilibrium constants of Units 7 and 8.

$$ \Delta G^\circ = -RT\ln K

- ΔG° < 0 ⟺ K > 1 (products favored at equilibrium).
- ΔG° > 0 ⟺ K < 1 (reactants favored).
- ΔG° = 0 ⟺ K = 1.

!fig ap-chem/dg-k.svg | At 298 K, each change of about 5.7 kJ/mol in ΔG° changes K by a factor of 10. || A straight line of ΔG° against log K through the origin with negative slope; negative ΔG° corresponds to K > 1. || 480x290 || Original diagram by PolyFive; computed.

**ΔG° versus ΔG.** ΔG° refers to standard conditions (all concentrations 1 M, pressures 1 bar). ΔG refers to the actual mixture and depends on Q. As a reaction proceeds, ΔG approaches zero; at equilibrium ΔG = 0 (but ΔG° is still whatever constant value it was). A reaction with ΔG° > 0 still forms some products, because K is not zero.

> [!example] K from ΔG°
> **Given:** ΔG° = −33.2 kJ for N₂ + 3H₂ ⇌ 2NH₃ at 298 K. **Asked:** K.
> $$ \ln K & = \frac{-\Delta G^\circ}{RT} = \frac{33{,}200\ \text{J}}{(8.314)(298)} = 13.40
> $$ K & = e^{13.40} = 6.6 \times 10^5
>
> **Answer:** K ≈ 6.6 × 10⁵; products are strongly favored at 298 K (although the reaction is slow without a catalyst). **Check:** negative ΔG° gives K > 1. ✓

> [!example] ΔG° from K
> **Given:** a weak acid has Ka = 1.0 × 10⁻⁵ at 298 K. **Asked:** ΔG° for its ionization.
> $$ \Delta G^\circ = -(8.314)(298)\ln(1.0 \times 10^{-5}) = +2.9 \times 10^4\ \text{J} = +29\ \text{kJ}
>
> **Answer:** +29 kJ/mol. Ionization of a weak acid is not favorable under standard conditions, which is why only a small fraction ionizes. **Check:** K < 1 gives ΔG° > 0. ✓

> [!warn] Common confusions
> - **Using kJ for ΔG° with R in J.** Convert to joules.
> - **"ΔG° = 0 at equilibrium."** ΔG = 0 at equilibrium; ΔG° = 0 only if K = 1.
> - **"ΔG° > 0 means no products form."** It means K < 1; some products still form.

??? For a reaction at 298 K, K = 1.0 × 10³. Is ΔG° positive or negative, and roughly how large?
: Negative; three factors of 10 at about 5.7 kJ/mol each gives ΔG° ≈ −17 kJ/mol.

## 9.6 Free Energy of Dissolution

**Why it matters.** Whether a salt dissolves depends on both energy and dispersal, which links Unit 6 (ΔH), Unit 7 (Ksp) and this unit (ΔG).

**Two factors.**
- **Enthalpy, ΔH_soln:** the balance between energy absorbed separating ions (and separating water molecules) and energy released forming ion–dipole attractions. It can be positive or negative (see the dissolution diagram in topic 6.7).
- **Entropy, ΔS_soln:** ions spreading through the solution usually increase dispersal (ΔS > 0), although water molecules held in ordered shells around small, highly charged ions can make ΔS smaller or even negative.

**Favorability.** Dissolving is thermodynamically favorable when ΔG° = ΔH° − TΔS° is negative. NH₄NO₃ dissolves readily even though ΔH_soln > 0, because the entropy increase is large enough that TΔS° exceeds ΔH°. A very small Ksp (≪ 1) means ΔG° for dissolving is positive (ΔG° = −RT ln Ksp): the salt dissolves only slightly.

> [!example] Interpreting a cold pack
> **Given:** NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq) has ΔH° ≈ +25.7 kJ/mol (topic 6.4) and dissolves readily at 25 °C. **Asked:** what must be true about ΔS°, and why?
>
> **Answer:** ΔG° < 0 although ΔH° > 0, so −TΔS° must be more negative than −25.7 kJ: ΔS° must be positive and greater than 25.7 kJ ÷ 298 K ≈ 86 J/K. The ions are dispersed through the solution, which greatly increases the entropy. ✓

??? A salt has Ksp = 1 × 10⁻³⁰. What is the sign of ΔG° for dissolving it, and what does that mean?
: Positive (very large): K ≪ 1, so dissolving is not favorable under standard conditions and the salt is extremely insoluble.

## 9.7 Coupled Reactions

**Why it matters.** Living cells, industrial smelting and rechargeable batteries all run reactions that would never go on their own. They do it by supplying energy, either from an outside source or by coupling with a favorable reaction.

**Two ways to drive an unfavorable process (ΔG > 0).**
1. **An external energy source:** electrical energy in electrolysis (topic 9.11) and in charging a battery; light energy in photosynthesis.
2. **Coupling to a favorable reaction:** the two reactions share an intermediate so that they occur together; their ΔG values add, and the overall ΔG is negative.

!fig ap-chem/coupled-reactions.svg | Free energy changes add: an unfavorable step (+13.8 kJ/mol) is driven by a more favorable one (−30.5 kJ/mol). || Three boxes: glucose phosphorylation with ΔG°′ = +13.8 kJ/mol, ATP hydrolysis with −30.5 kJ/mol, and their sum, glucose + ATP → glucose 6-phosphate + ADP, with −16.7 kJ/mol. || 480x234 || Original diagram by PolyFive; standard biochemical values (ΔG°′, pH 7) as commonly tabulated in biochemistry textbooks.

**Why it works.** Free energy is a state function in the same sense that ΔH is in Hess's law: ΔG for the sum of reactions is the sum of the ΔG values. If the reactions add, so do their free energies; and K for the sum is the product of the K values (topic 7.6).

> [!example] Smelting by coupling
> **Given (hypothetical values for illustration):** MO(s) → M(s) + ½O₂(g), ΔG° = +120 kJ; C(s) + ½O₂(g) → CO(g), ΔG° = −137 kJ. **Asked:** ΔG° for MO(s) + C(s) → M(s) + CO(g).
> $$ \Delta G^\circ = +120 + (-137) = -17\ \text{kJ}
>
> **Answer:** −17 kJ; carbon can reduce this metal oxide even though the oxide alone does not decompose. **Check:** ½O₂ cancels when the equations are added. ✓

??? Why can a cell use the hydrolysis of ATP to drive a reaction with ΔG°′ = +20 kJ/mol, but not one with ΔG°′ = +40 kJ/mol (by coupling to one ATP)?
: The coupled sum is +20 + (−30.5) = −10.5 kJ/mol (favorable) in the first case, but +40 + (−30.5) = +9.5 kJ/mol (still unfavorable) in the second.

## 9.8 Galvanic (Voltaic) and Electrolytic Cells

**Why it matters.** Batteries, fuel cells, electroplating and the production of aluminum and chlorine all use electrochemical cells. Free-response questions often show a cell diagram and ask you to label it.

**Galvanic cell.** A favorable redox reaction is split into two half-reactions in separate compartments so that electrons must travel through an external wire, doing electrical work.

!fig ap-chem/galvanic-cell.svg | Electrons flow through the wire from the anode (oxidation) to the cathode (reduction); ions in the salt bridge keep each solution electrically neutral. || A zinc electrode in Zn²⁺ solution and a copper electrode in Cu²⁺ solution, joined by a wire with a voltmeter and by a KNO₃ salt bridge; electron arrows point from zinc to copper. || 480x340 || Original diagram by PolyFive.

**How to label any cell.**
- **Anode:** oxidation ("an ox"). **Cathode:** reduction ("red cat").
- **Electrons** flow through the wire from anode to cathode.
- **Salt bridge:** anions move toward the anode compartment (where positive ions are being produced); cations move toward the cathode compartment (where positive ions are being used). Without it, charge would build up and the current would stop.
- In a galvanic cell the anode is negative and the cathode positive; in an electrolytic cell the signs are reversed, but oxidation still occurs at the anode.
- **Mass changes:** the anode metal dissolves (loses mass); metal plates onto the cathode (gains mass).

**Standard cell potential.** Using standard reduction potentials (table values for half-reactions written as reductions):
$$ E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}

The half-reaction with the more positive E° is reduced (it is the cathode). E° values are intensive: **do not multiply E° by coefficients** when balancing electrons.

**Electrolytic cell.** An external power source forces electrons to flow the other way, driving a nonfavorable reaction (E°cell < 0, ΔG° > 0).

!fig ap-chem/electrolytic-cell.svg | In electrolysis, the battery pushes electrons onto the cathode, where Na⁺ is reduced, and removes them at the anode, where Cl⁻ is oxidized. || Molten NaCl between two inert electrodes connected to a battery; sodium forms at the negative cathode and chlorine at the positive anode. || 480x300 || Original diagram by PolyFive.

> [!example] Cell potential and the cell reaction
> **Given:** Ag⁺ + e⁻ → Ag, E° = +0.80 V; Cu²⁺ + 2e⁻ → Cu, E° = +0.34 V. **Asked:** the cell reaction and E°cell for the galvanic cell.
> - Ag⁺ has the more positive E°, so it is reduced (cathode); Cu is oxidized (anode).
> - Balance electrons: 2Ag⁺ + Cu → 2Ag + Cu²⁺.
> $$ E^\circ_{\text{cell}} = 0.80\ \text{V} - 0.34\ \text{V} = +0.46\ \text{V}
>
> **Answer:** 2Ag⁺(aq) + Cu(s) → 2Ag(s) + Cu²⁺(aq), E°cell = +0.46 V. The silver half-reaction was doubled, but its E° was not. **Check:** E°cell > 0, as a galvanic cell requires. ✓

> [!warn] Common confusions
> - **"The anode is always negative."** True for galvanic cells; in electrolytic cells the anode is positive. Oxidation always occurs at the anode.
> - **"Electrons flow through the salt bridge."** Only ions move through the solutions and the bridge; electrons move only through the wire.
> - **Multiplying E° by a coefficient.**
> - **Subtracting the wrong way.** The cathode is the half-reaction with the more positive reduction potential.

??? In the Zn/Cu cell, which electrode gains mass and which solution becomes less colored over time?
: The copper cathode gains mass as Cu²⁺ is reduced to Cu; the blue Cu²⁺ solution becomes paler as Cu²⁺ is used up.

## 9.9 Cell Potential and Free Energy

**Why it matters.** Cell potential is a direct measure of free energy: it lets you predict favorability and K for redox reactions from a voltage.

$$ \Delta G^\circ = -nFE^\circ

Here n is the moles of electrons transferred in the balanced equation and F = 96,485 C/mol. Because ΔG° is also −RT ln K, the three quantities agree in sign:

| E°cell | ΔG° | K | Under standard conditions |
|---|---|---|---|
| > 0 | < 0 | > 1 | Favorable (galvanic) |
| < 0 | > 0 | < 1 | Not favorable (needs electrolysis) |
| = 0 | = 0 | = 1 | At equilibrium |

> [!example] ΔG° and K for the Zn/Cu cell
> **Given:** Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E° = +1.10 V, n = 2. **Asked:** ΔG° and K at 298 K.
> $$ \Delta G^\circ & = -(2)(96{,}485)(1.10) = -2.12 \times 10^5\ \text{J} = -212\ \text{kJ}
> $$ \ln K & = \frac{2.12 \times 10^5}{(8.314)(298)} = 85.7
> $$ K & = e^{85.7} \approx 1.6 \times 10^{37}
>
> **Answer:** ΔG° = −212 kJ; K ≈ 1.6 × 10³⁷, so the reaction goes essentially to completion. **Check:** a positive E° of about 1 V corresponds to an enormous K. ✓

> [!example] ΔG° for the Ag/Cu cell
> **Given:** 2Ag⁺ + Cu → 2Ag + Cu²⁺, E° = +0.46 V. **Asked:** ΔG°.
> $$ \Delta G^\circ = -(2)(96{,}485)(0.46) = -8.9 \times 10^4\ \text{J} = -89\ \text{kJ}
>
> **Answer:** −89 kJ. n = 2 because two electrons are transferred (one to each of two Ag⁺), even though each Ag⁺ gains only one. ✓

??? A redox reaction has E° = −0.25 V. Is it favorable? What is the sign of ΔG°, and is K larger or smaller than 1?
: Not favorable under standard conditions: ΔG° > 0 and K < 1. The reverse reaction is favorable.

## 9.10 Cell Potential Under Nonstandard Conditions

**Why it matters.** Real batteries do not run at 1 M; their voltage drops as they discharge and reaches zero when they are "dead." This topic explains that behavior with Q.

**The qualitative rule** (the focus of the exam): the cell potential depends on how far the reaction is from equilibrium.
- **Q < 1** (more reactant ions than product ions): E > E°.
- **Q = 1:** E = E°.
- **Q > 1:** E < E°.
- **Q = K:** E = 0; the cell is at equilibrium and can do no more work.

For reference, these trends come from the Nernst equation, E = E° − (RT/nF) ln Q.

!fig ap-chem/cell-q.svg | As a galvanic cell runs, Q increases and E falls; E reaches zero only at equilibrium. || Cell potential of the Zn/Cu cell versus log Q: a gently falling line through 1.10 V at Q = 1. || 480x304 || Original diagram by PolyFive; computed.

**Le Châtelier reasoning works too.** Increasing [Cu²⁺] (a reactant) pushes the reaction forward and raises E; increasing [Zn²⁺] (a product) lowers E.

**Concentration cells.** Two identical electrodes in solutions of different concentration (for example, Cu in 0.010 M and in 1.0 M Cu²⁺) have E° = 0 but E > 0, because Q < 1. The dilute side is the anode, where Cu dissolves and raises [Cu²⁺], and the concentrated side is the cathode; the voltage falls to zero when the concentrations become equal.

> [!example] Predicting the effect of concentration
> **Given:** the Zn/Cu cell with [Zn²⁺] = 0.010 M and [Cu²⁺] = 1.0 M. **Asked:** is E greater or less than 1.10 V?
>
> **Answer:** Q = [Zn²⁺]/[Cu²⁺] = 0.010 < 1, so E > 1.10 V. (The Nernst equation gives 1.10 + 0.0592 ≈ 1.16 V at 25 °C.) **Check:** a low product concentration makes the forward reaction more favorable. ✓

??? Why does a battery's voltage decrease as it is used?
: As the reaction proceeds, reactants are consumed and products accumulate, so Q increases toward K and E decreases toward zero.

## 9.11 Electrolysis and Faraday's Law

**Why it matters.** Electrolysis produces aluminum, chlorine, sodium hydroxide and electroplated coatings; the amount of product depends only on the charge passed.

**The relationships.**
$$ q = It \qquad n(e^-) = \frac{q}{F}

where I is the current in amperes (C/s), t the time in seconds and F = 96,485 C/mol e⁻. The half-reaction gives the mole ratio of electrons to product.

!fig ap-chem/faraday-roadmap.svg | Current × time gives charge; charge ÷ F gives moles of electrons; the half-reaction converts to moles and then mass. || Flow chart: current and time → charge → moles of electrons → moles of metal → mass. || 480x160 || Original diagram by PolyFive.

**Predicting products of electrolysis.** In a molten salt, the metal cation is reduced at the cathode and the anion oxidized at the anode. In aqueous solution, water may be reduced or oxidized instead (for example, electrolysis of aqueous NaCl gives H₂, not Na, at the cathode); the species that is easiest to reduce or oxidize reacts.

> [!example] Copper plating
> **Given:** a current of 2.00 A passes through a Cu²⁺ solution for 30.0 min. **Asked:** the mass of Cu deposited.
> $$ q & = (2.00\ \text{A})(1800\ \text{s}) = 3600\ \text{C}
> $$ n(e^-) & = 3600 \div 96{,}485 = 0.03731\ \text{mol}
> $$ n(\ce{Cu}) & = 0.03731 \div 2 = 0.01866\ \text{mol}
> $$ m & = 0.01866 \times 63.55 = 1.19\ \text{g}
>
> **Answer:** 1.19 g of Cu. **Check:** convert minutes to seconds; Cu²⁺ needs 2 electrons per atom. ✓

> [!example] Time needed for silver plating
> **Given:** 5.00 g of Ag (107.87 g/mol) is to be plated from Ag⁺ with a current of 1.50 A. **Asked:** the time required.
> $$ n(\ce{Ag}) & = n(e^-) = 5.00 \div 107.87 = 0.04635\ \text{mol}
> $$ q & = 0.04635 \times 96{,}485 = 4472\ \text{C}
> $$ t & = 4472\ \text{C} \div 1.50\ \text{A} = 2.98 \times 10^3\ \text{s}
>
> **Answer:** 2.98 × 10³ s, about 49.7 min. **Check:** one electron per Ag⁺. ✓

> [!warn] Common confusions
> - **Using minutes or hours in q = It.** Time must be in seconds.
> - **Forgetting the electrons per ion** (2 for Cu²⁺, 3 for Al³⁺).
> - **Assuming a metal always forms from an aqueous solution.** Water can be reduced instead, especially for active metals such as Na and K.

> [!tip] Exam angle
> Set up the conversions as a chain with units: A × s → C → mol e⁻ → mol product → g. Show the electron ratio from the half-reaction. Many FRQs ask for the time or the current instead of the mass; the same chain runs backward.

## Choosing a method

| You are given | Use | Watch for |
|---|---|---|
| S° values | ΔS° = ΣnS°(products) − ΣnS°(reactants) | Elements have S° > 0; units J/K |
| ΔH° and ΔS° | ΔG° = ΔH° − TΔS° | Convert ΔS° to kJ/K; T in K |
| ΔG°f values | products − reactants | Elements are zero |
| ΔG° ↔ K | ΔG° = −RT ln K | ΔG° in J |
| E° values | E°cell = E°cathode − E°anode | Do not scale E° |
| E° ↔ ΔG° | ΔG° = −nFE° | n = electrons in the balanced equation |
| Current and time | q = It; n(e⁻) = q/F | t in seconds; electrons per ion |

## Unit 9 review

**Review checklist.** Can you:
- predict the sign of ΔS for physical and chemical processes, and calculate ΔS° from S° values?
- calculate ΔG° from ΔH° and ΔS°, or from ΔG°f values, and decide whether a process is favorable?
- use the four sign cases and find the temperature at which favorability changes?
- explain why a favorable reaction can be under kinetic control?
- convert between ΔG° and K, and explain the difference between ΔG° and ΔG?
- explain the solubility of a salt in terms of ΔH and ΔS?
- explain how coupling or an external energy source drives an unfavorable process?
- label a galvanic or electrolytic cell (anode, cathode, electron flow, ion flow, mass changes) and calculate E°cell?
- convert among E°, ΔG° and K?
- predict how concentrations change E, and explain why a battery runs down?
- calculate mass, current or time in electrolysis?

**Last-minute review.**
- ΔS > 0: more gas moles, solid → liquid → gas, dissolving, heating.
- ΔG° = ΔH° − TΔS° (ΔS° in kJ/K). −/+ always favorable; +/− never; −/− low T; +/+ high T; crossover T = ΔH°/ΔS°.
- Favorable ≠ fast (kinetic control).
- ΔG° = −RT ln K: negative ΔG° ⟺ K > 1. ΔG = 0 at equilibrium.
- ΔG values add for coupled reactions.
- An ox, red cat; electrons anode → cathode in the wire; anions to the anode through the bridge.
- E°cell = E°cathode − E°anode; never scale E°. ΔG° = −nFE°.
- Q < 1 → E > E°; Q = K → E = 0.
- q = It; mol e⁻ = q/96,485; divide by electrons per ion.

**Connections.** ΔH° comes from Unit 6 and K from Unit 7; ΔG° = −RT ln K joins them. Redox and oxidation numbers come from Unit 4, and activation energy (kinetic control) from Unit 5. Ka and Ksp from Units 7 and 8 are equilibrium constants with their own ΔG° values.

**Practice.** Use *Practice → AP Chemistry → Unit 9* for the unit quiz, or the flashcards for this unit.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), Unit 9 (topic list, learning objectives, equation-sheet relationships and exclusions; paraphrased). OpenStax, *Chemistry 2e*, chapter 16 (entropy, the second and third laws, Gibbs free energy, free energy and equilibrium) and chapter 17 (galvanic cells, standard reduction potentials, the Nernst equation, batteries and electrolysis), CC BY 4.0. Standard entropies, enthalpies and free energies of formation and reduction potentials are rounded standard values from those tables. The ATP coupling values (ΔG°′ at pH 7) are standard biochemical values as commonly tabulated; the metal-oxide smelting values are hypothetical.

# Course Review — Equations, Methods and Skills

> [!key] How to use this review
> Use these pages in the last two or three weeks before the exam. Each table points back to the unit where the idea is taught. Work the mixed self-tests at the end without notes, then reread the topics you missed. **Draft status:** this guide has not yet been reviewed by a human subject expert.

## Equation reference: provided versus memorized

The exam supplies a periodic table and an equations-and-constants sheet; data such as reduction potentials or standard enthalpies are given in the individual question when they are needed. Check the current College Board version before the exam; the lists below summarize the relationships this guide expects you to use and whether you should expect to find them on the sheet.

| Relationship | Unit | On the sheet? | Notes |
|---|---|---|---|
| E = hν; c = λν | 1 | Yes | h = 6.626 × 10⁻³⁴ J·s; c = 2.998 × 10⁸ m/s |
| n = m/M; M = mol/L | 1, 3 | Yes (M = moles of solute per liter) | Molar mass from the periodic table |
| PV = nRT; P_A = P_total × X_A | 3 | Yes | R = 0.08206 L·atm/(mol·K) or 8.314 J/(mol·K) |
| KE = ½mv² | 3 | Yes | Use for the kinetic-molecular model |
| A = εbc | 3 | Yes | Beer–Lambert law; A is proportional to c |
| q = mcΔT | 6 | Yes | c of water = 4.18 J/(g·°C) |
| ΔH°, ΔS°, ΔG° from tables (products − reactants) | 6, 9 | Yes | Elements: ΔH°f = ΔG°f = 0 but S° > 0 |
| Integrated rate laws and t½ = 0.693/k | 5 | Yes | Half-life formula is for first order only |
| Kc, Kp, Ka, Kb, Kw expressions; pH and pOH | 7, 8 | Yes | Kw = 1.0 × 10⁻¹⁴ at 25 °C |
| pH = pKa + log([A⁻]/[HA]) | 8 | Yes | Henderson–Hasselbalch |
| ΔG° = ΔH° − TΔS°; ΔG° = −RT ln K; ΔG° = −nFE° | 9 | Yes | Watch J versus kJ |
| I = q/t | 9 | Yes | F = 96,485 C/mol e⁻ |
| Nernst equation | 9 | Yes | Exam questions stress the qualitative trend with Q |
| D = m/V; Coulomb's law proportionality | 1, 2 | Yes | Coulombic force ∝ q₁q₂/r² |
| M₁V₁ = M₂V₂ (dilution) | 3, 4 | Derive it | Moles of solute are unchanged on dilution |
| Percent yield; percent error; percent composition | 1, 4 | Derive them | (actual ÷ theoretical) × 100 |
| E°cell = E°cathode − E°anode | 9 | Derive it | Table gives reduction potentials only |
| pKa + pKb = 14; Ka × Kb = Kw | 8 | Derive it | Conjugate pairs at 25 °C |
| Crossover T = ΔH°/ΔS° | 9 | Derive it | Set ΔG° = 0 |
| Q compared with K | 7 | Derive it | Q < K: forward; Q > K: reverse |

**Also memorize (not provided):** solubility of all sodium, potassium, ammonium and nitrate salts; the common strong acids (HCl, HBr, HI, HNO₃, H₂SO₄ for its first proton, HClO₄) and strong bases (group 1 hydroxides and the heavier group 2 hydroxides); oxidation-number rules; the shapes and bond angles from VSEPR; common polyatomic ions.

## Choosing a method across the course

| The question asks for | First check | Method | Unit |
|---|---|---|---|
| Mass, moles or volume of a product | Is there a limiting reactant? | Moles → mole ratio → moles → target | 4 |
| Empirical formula | Percent or mass data? | Mass → moles → smallest whole-number ratio | 1 |
| Gas quantity | Changing conditions or one state? | Combined gas law, or PV = nRT | 3 |
| Concentration from color | Is there a calibration line? | A = εbc, read concentration from the line | 3 |
| Rate law | Initial-rate table or concentration–time data? | Compare experiments, or find which plot is linear | 5 |
| Heat of reaction | Calorimetry, bond, formation or Hess data? | q = mcΔT; bonds broken − formed; products − reactants; add equations | 6 |
| Equilibrium amounts | Initial values and K? | ICE table; small-x check | 7 |
| pH | Strong, weak, buffer or titration point? | See the Unit 8 method table | 8 |
| Favorability | Sign data, K or E°? | ΔG° = ΔH° − TΔS°, −RT ln K or −nFE° | 9 |
| Electrolysis amount | Current and time? | q = It → mol e⁻ → mol product | 9 |

## Math skills

- **Significant figures.** Multiplication and division: keep the fewest significant figures in the data. Addition and subtraction: keep the fewest decimal places. Round only at the end.
- **Logarithms and pH.** The number of decimal places in a pH equals the number of significant figures in [H⁺]: [H⁺] = 2.5 × 10⁻⁴ M gives pH 3.60. A change of 1 pH unit is a factor of 10 in [H⁺].
- **Scientific notation.** Multiply the coefficients and add the exponents; divide the coefficients and subtract the exponents. Check that the final coefficient is between 1 and 10.
- **Estimating without a calculator.** Many multiple-choice items reward estimation: log 2 ≈ 0.3, log 3 ≈ 0.5, log 5 ≈ 0.7; e⁻⁰·⁶⁹³ = ½.
- **Proportional reasoning.** Doubling a concentration in a second-order term quadruples the rate; doubling the absolute temperature of a gas at constant volume doubles its pressure; doubling the path length doubles the absorbance.
- **Units as a check.** Carry units through every step. A rate constant's units reveal the overall order (s⁻¹ is first order; M⁻¹·s⁻¹ is second order).

> [!example] A significant-figure trap
> **Given:** 0.0250 L of 0.100 M NaOH reacts with HCl. **Asked:** moles of NaOH.
> $$ (0.0250\ \text{L})(0.100\ \text{mol/L}) = 2.50 \times 10^{-3}\ \text{mol}
>
> **Answer:** 2.50 × 10⁻³ mol (three significant figures: both data values have three). **Check:** leading zeros are not significant; trailing zeros after a decimal point are. ✓

## Laboratory review

Free-response questions often describe an experiment and ask about procedure, data analysis or error. The table summarizes the experiments that appear most often in the course.

| Experiment | What is measured | Key calculation | Typical error question |
|---|---|---|---|
| Gravimetric analysis (precipitate) | Mass of a dried precipitate | Mass → moles → percent of the analyte | Precipitate not fully dried: mass too high, percent too high |
| Hydrate dehydration | Mass before and after heating | Moles of water ÷ moles of anhydrous salt | Not heated to constant mass: water left, ratio too low |
| Acid–base titration | Volume of titrant at the equivalence point | Moles of titrant → moles of analyte | Buret not rinsed with titrant: titrant diluted, volume too high, concentration too high |
| Calorimetry | Temperature change of the solution | q = mcΔT; ΔH = −q/n | Heat lost to the surroundings: |ΔT| too small, |ΔH| too small |
| Spectrophotometry | Absorbance at λmax | Calibration line, A = εbc | Fingerprints or a scratched cuvette: absorbance too high |
| Kinetics | Concentration or absorbance versus time | Linear plot gives the order; slope gives k | Temperature not controlled: k changes during the run |
| Gas collection over water | Volume, T and total pressure | Subtract water's vapor pressure; PV = nRT | Water vapor ignored: moles of gas too high |
| Chromatography | Distance traveled (Rf) | Rf = spot distance ÷ solvent distance | Polar solvent moves polar compounds farther |
| Distillation | Boiling temperature of fractions | Separation by intermolecular forces | Heating too fast: poor separation |
| Electrochemical cell | Cell voltage | E°cell = E°cathode − E°anode | Salt bridge missing: no current, 0 V |
| Buffer preparation | pH of a weak acid and its salt | pH = pKa + log([A⁻]/[HA]) | Choose an acid with pKa near the target pH |

**Answering error questions.** State the specific error, the measured quantity it changes, the direction of that change, and the effect on the final result. "Human error" earns no credit.

**Glassware precision.** Volumetric flasks, volumetric pipets and burets are precise; beakers and graduated cylinders are not. Read a 50 mL buret to two decimal places (the last digit estimated).

## Misconceptions across the course

- **"Bond breaking releases energy."** Breaking bonds always absorbs energy; forming bonds releases it (Units 2 and 6).
- **"Boiling breaks covalent bonds."** Boiling a molecular substance overcomes intermolecular forces only (Unit 3).
- **"A larger K means a faster reaction."** K describes the equilibrium position; rate depends on activation energy (Units 5 and 7).
- **"A catalyst shifts equilibrium."** It speeds up both directions equally; K and the equilibrium amounts do not change (Units 5 and 7).
- **"At equilibrium, concentrations are equal."** They are constant, not equal (Unit 7).
- **"Strong acid means concentrated."** Strength is the extent of ionization; concentration is the amount per liter (Unit 8).
- **"pH 7 at every equivalence point."** Only for strong acid–strong base titrations (Unit 8).
- **"A buffer keeps the pH constant."** It resists change until one component is used up (Unit 8).
- **"Exothermic means favorable."** Favorability depends on ΔG, which includes ΔS (Unit 9).
- **"Favorable means fast."** Thermodynamics and kinetics are independent (Unit 9).
- **"E° is multiplied by coefficients."** Cell potentials are intensive (Unit 9).
- **"Ions in a solid are free to move."** Ionic solids conduct only when melted or dissolved (Units 2 and 3).

## Key reference tables

**Periodic trends (Unit 1).**

| Property | Across a period (left → right) | Down a group | Main reason |
|---|---|---|---|
| Atomic radius | Decreases | Increases | Effective nuclear charge; added shells |
| First ionization energy | Generally increases | Decreases | Attraction of the nucleus for the outer electron |
| Electronegativity | Increases | Decreases | Same as ionization energy |
| Ionic radius | Cations smaller, anions larger than their atoms | Increases | Electrons lost or gained change repulsion |

**Intermolecular forces (Unit 3).**

| Force | Present in | Relative strength | Example |
|---|---|---|---|
| London dispersion | All particles | Grows with the number of electrons (polarizability) | I₂ is a solid at room temperature |
| Dipole–dipole | Polar molecules | Moderate | CH₃Cl |
| Hydrogen bonding | H bonded to N, O or F, near another N, O or F | Strongest among molecules | H₂O, NH₃ |
| Ion–dipole | Ions in a polar solvent | Strong | NaCl(aq) |

**Types of solids (Units 2 and 3).**

| Solid | Particles | Bonding | Properties |
|---|---|---|---|
| Ionic | Cations and anions | Ionic attractions | High melting point; brittle; conducts when molten or dissolved |
| Covalent network | Atoms | Covalent bonds throughout | Very high melting point; hard (diamond, SiO₂) |
| Metallic | Cations in a sea of electrons | Metallic bonding | Conducts as a solid; malleable |
| Molecular | Molecules | Intermolecular forces | Low melting point; does not conduct |

**Reaction types (Unit 4).**

| Type | Recognize it by | Example |
|---|---|---|
| Precipitation | Two solutions form an insoluble solid | Ag⁺ + Cl⁻ → AgCl(s) |
| Acid–base (Brønsted–Lowry) | Proton transfer | NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ |
| Redox | Oxidation numbers change | Zn + Cu²⁺ → Zn²⁺ + Cu |
| Combustion | A fuel reacts with O₂ | CH₄ + 2O₂ → CO₂ + 2H₂O |

## Cumulative review: mixed self-tests

??? Why does HF have a higher boiling point than HCl, although HCl has more electrons?
: HF molecules form hydrogen bonds, which are stronger than the additional dispersion forces in HCl.

??? A reaction is first order. How long do 3 half-lives take if k = 0.0231 s⁻¹?
: t½ = 0.693 ÷ 0.0231 = 30.0 s, so 3 half-lives take 90.0 s (12.5% remains).

??? Adding a catalyst to an equilibrium mixture changes which of these: K, the rate of the forward reaction, the equilibrium concentrations?
: Only the rate of the forward reaction (and of the reverse reaction, equally). K and the equilibrium concentrations are unchanged.

??? 25.00 mL of HCl is titrated to the equivalence point with 18.40 mL of 0.1000 M NaOH. What is [HCl]?
: 0.001840 mol NaOH = 0.001840 mol HCl; 0.001840 ÷ 0.02500 L = 0.07360 M.

??? Why is ΔS negative for 2NO₂(g) → N₂O₄(g), and at which temperatures is this exothermic reaction favorable?
: Two moles of gas become one, so dispersal decreases (ΔS < 0). With ΔH < 0 and ΔS < 0, the reaction is favorable at low temperatures.

??? A buffer contains 0.20 M HA (pKa 4.74) and 0.10 M A⁻. What is its pH?
: pH = 4.74 + log(0.10/0.20) = 4.74 − 0.30 = 4.44.

??? Why does adding NaCl lower the solubility of AgCl?
: The added Cl⁻ is a common ion: it increases Q for AgCl(s) ⇌ Ag⁺ + Cl⁻ above Ksp, so the equilibrium shifts toward the solid.

??? A galvanic cell has E°cell = +0.46 V and n = 2. Is K greater or less than 1, and what is ΔG°?
: K > 1; ΔG° = −(2)(96,485)(0.46) = −8.9 × 10⁴ J = −89 kJ.

??? A sample's absorbance is 0.60 on a calibration line where a 0.010 M standard gives 0.40 (same cuvette and wavelength). What is the sample's concentration?
: A is proportional to c, so c = 0.010 × (0.60 ÷ 0.40) = 0.015 M.

??? What is the shape and approximate bond angle of NH₃, and is the molecule polar?
: Trigonal pyramidal (four electron domains, one lone pair), about 107°; polar, because the bond dipoles do not cancel.

## Final checklist

- Know which relationships are on the equation sheet and practice finding them quickly.
- For every free-response calculation, show the setup with units, then the answer with correct significant figures.
- For every explanation, name the particle-level cause (forces, collisions, electron structure) and connect it to the observation.
- Practice error analysis: specific error, direction, effect on the result.
- Review the misconceptions above; many multiple-choice distractors are built on them.

**Sources.** College Board, *AP Chemistry Course and Exam Description* (Fall 2024), science practices, laboratory investigations and equation sheet (paraphrased; check the current sheet before the exam). OpenStax, *Chemistry 2e* (CC BY 4.0), chapters 1–17 and appendices. All examples and self-tests are original.
`;
