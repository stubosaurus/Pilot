GUIDES['ap-bio'] = String.raw`
AP Biology is built on four big ideas: **evolution**, **energetics**, **information storage and transmission**, and **systems interactions**. The exam rarely asks you to recite a fact on its own. It asks you to *use* facts: predict what happens when something changes, justify a claim with data, or read an experiment. This guide covers every topic in the eight units of the Course and Exam Description (CED). For each unit it gives the facts you need, worked examples in the exam's style, the traps students fall into, and self-test questions with hidden answers.

> [!tip] How to use this guide
> - **First time through a unit**: read the core sections, then the deep dives, then answer the self-tests without peeking.
> - **Rapid exam review**: jump to each unit's **exam review** (CED checklist, frequently confused pairs, exam traps, practice MCQs), then *Condensed facts* and *Test yourself*.
> - Callouts marked **Required vs. supplementary** separate what the CED requires from textbook depth included to help you reason.

# How the exam works

| Section | Questions | Time | Share of score |
|---|---|---|---|
| I: Multiple choice | 60 (single items and sets built on data or a passage) | 90 min | 50% |
| II: Free response | 6: 2 long (9 pts each) + 4 short (4 pts each) | 90 min | 50% |

The six free-response questions always follow the same pattern:
1. **Long FRQ 1 (9 pts): Interpreting and evaluating experimental results**: describe the biology, identify experimental design elements, analyze data, and make predictions.
2. **Long FRQ 2 (9 pts): Interpreting and evaluating experimental results with graphing**: you must construct a graph from a data table.
3. **Short: Scientific investigation**: identify variables, controls, and hypotheses, and justify a design.
4. **Short: Conceptual analysis**: explain a biological process and predict the effect of a change.
5. **Short: Analyze a model or visual representation**: a diagram, pedigree, or food web.
6. **Short: Analyze data**: a table or graph, sometimes with statistics (error bars, chi-square).

| Unit | Exam weight |
|---|---|
| 1 Chemistry of Life | 8–11% |
| 2 Cells | 10–13% |
| 3 Cellular Energetics | 12–16% |
| 4 Cell Communication and Cell Cycle | 10–15% |
| 5 Heredity | 8–11% |
| 6 Gene Expression and Regulation | 12–16% |
| 7 Natural Selection | 13–20% |
| 8 Ecology | 10–15% |

> [!tip] What the scoring really rewards
> FRQ points go to **specific, causal sentences**. "The enzyme denatures" earns less than "high temperature disrupts the hydrogen bonds that hold the enzyme's tertiary structure, so the active site changes shape and substrate can no longer bind." Name the structure, the mechanism, and the consequence.

## The official equations and formulas sheet
You get this sheet on exam day (2025 CED, Appendix). Know what each variable means and when to use each formula.

| Formula | Variables and use |
|---|---|
| Mean: x̄ = (1/n) Σ xᵢ | Sum of data ÷ number of data points |
| Standard deviation: s = √[Σ(xᵢ − x̄)² ÷ (n − 1)] | Spread of individual data points around the mean |
| Standard error: SE = s ÷ √n | Precision of the sample mean; error bars usually show ±2 SE (about a 95% confidence interval) |
| Chi-square: χ² = Σ (o − e)² ÷ e | o = observed, e = expected; df = number of outcome categories − 1 |
| Probability: P(A or B) = P(A) + P(B) for mutually exclusive events; P(A and B) = P(A) × P(B) for independent events | Genetics crosses |
| Hardy–Weinberg: p + q = 1; p² + 2pq + q² = 1 | p, q = allele frequencies |
| Rate: dY/dt | Amount of change ÷ change in time (slope) |
| Population growth: dN/dt = B − D | B = births, D = deaths |
| Exponential growth: dN/dt = r_max N | r_max = maximum per capita growth rate |
| Logistic growth: dN/dt = r_max N (K − N) ÷ K | K = carrying capacity |
| Simpson's diversity index: 1 − Σ(n/N)² | n = individuals of one species, N = all individuals |
| Water potential: Ψ = Ψp + Ψs; Ψs = −iCRT | i = ionization constant (1.0 for sucrose), C = molarity, R = 0.0831 L·bar/(mol·K), T = °C + 273 |
| Surface area and volume | Sphere SA = 4πr², V = (4/3)πr³; rectangular solid SA = 2lh + 2lw + 2wh, V = lwh; cylinder SA = 2πrh + 2πr², V = πr²h; cube SA = 6s², V = s³ |
| Mode, median, range | Most frequent value; middle value; maximum − minimum |

Chi-square critical values at p = 0.05: df 1 = 3.84, 2 = 5.99, 3 = 7.81, 4 = 9.49, 5 = 11.07, 6 = 12.59, 7 = 14.07, 8 = 15.51. If χ² is **greater** than the critical value, **reject the null hypothesis**.

> [!note] Not on the sheet (supplementary)
> - **Percent change** = (new − old) ÷ old × 100: you still need it, so memorize it.
> - **Primary productivity**: GPP = NPP + respiration (Unit 8 lab skill).
> - **Q10** = (k₂/k₁)^(10/(T₂ − T₁)) appears in textbooks and older AP materials but is not on the current sheet.
> - The CED states the **Gibbs free energy equation is beyond the scope** of the exam: you need the concept of energy release and input, not ΔG = ΔH − TΔS.

> [!warn] Experimental-design vocabulary graders insist on
> - **Independent variable**: what the experimenter changes.
> - **Dependent variable**: what is measured.
> - **Negative control**: a group that is not expected to change. It shows what "no effect" looks like.
> - **Positive control**: a group with a known effect. It shows the method can detect an effect.
> - **Controlled (constant) variables**: kept the same in every group.
> - **Null hypothesis**: there is no difference or no relationship.
>
> Students often call a control a "constant." The control is a *group*; the constants are *conditions*.

# Unit 1 — Chemistry of Life

## Water and hydrogen bonding

!fig ap-bio/water-hbonds.svg | Polar water molecules joined by hydrogen bonds, and the properties that result. Original diagram.

Water is **polar**: oxygen is more electronegative than hydrogen, so oxygen carries a partial negative charge (δ−) and each hydrogen a partial positive charge (δ+). The δ+ hydrogen of one molecule is attracted to the δ− oxygen of another. That attraction is a **hydrogen bond**. Each water molecule can form up to four hydrogen bonds. Almost every property the exam asks about follows from this.

| Property | Cause | Biological consequence |
|---|---|---|
| Cohesion | H-bonds between water molecules | Water columns pulled up the xylem by transpiration; surface tension |
| Adhesion | H-bonds between water and other polar surfaces | Capillary action in narrow xylem vessels |
| High specific heat | Energy goes into breaking H-bonds before temperature rises | Oceans and cells resist temperature change |
| High heat of vaporization | Evaporating water must break H-bonds | Evaporative cooling (sweating, transpiration) |
| Ice is less dense than liquid water | H-bonds lock molecules into an open lattice | Ice floats and insulates the water below, so lakes don't freeze solid |
| Universal solvent | Polar water surrounds ions and polar molecules | The medium for the cell's chemistry |

**Hydrophilic** substances (polar or charged) dissolve in water. **Hydrophobic** substances (nonpolar, such as hydrocarbons and fats) cluster together because water excludes them. This hydrophobic effect drives membrane formation and protein folding.

## Elements of life
Living matter is mostly C, H, O, N, P, and S. Know where each element ends up:
- **Carbon**: the backbone of every macromolecule; it forms four covalent bonds.
- **Nitrogen**: amino groups of proteins; nitrogenous bases of nucleic acids.
- **Phosphorus**: phosphate groups in nucleic acids, phospholipids, and ATP.
- **Sulfur**: the amino acids cysteine and methionine, and disulfide bridges.

Organisms take these elements from the environment. Nitrogen and phosphorus cycle through ecosystems (see Unit 8).

## Building and breaking polymers

!fig ap-bio/dehydration-hydrolysis.svg | Dehydration synthesis removes water to build a polymer; hydrolysis adds water to break it. Original diagram.

- **Dehydration synthesis (condensation)**: monomers join and a water molecule is **released**, which builds a polymer.
- **Hydrolysis**: water is **added** to break the bond between monomers. Digestion is hydrolysis.

## Carbohydrates
- Monomers are **monosaccharides** (glucose, fructose, galactose, ribose). They are joined by **glycosidic** linkages.
- **Polysaccharides**:
  - **Starch** (plant energy storage): α-glucose; helical amylose and branched amylopectin.
  - **Glycogen** (animal energy storage in liver and muscle): α-glucose, highly branched.
  - **Cellulose** (plant cell walls): β-glucose. Every other glucose is flipped, so the straight chains hydrogen-bond into strong fibers. Most animals cannot hydrolyze β linkages.
  - **Chitin**: arthropod exoskeletons and fungal cell walls. It is β-glucose with nitrogen-containing groups.

## Lipids
Lipids are hydrophobic and are **not true polymers**.
- **Triglycerides (fats)** are glycerol plus three fatty acids joined by **ester** linkages.
  - **Saturated** fatty acids have no C=C double bonds, so the chains are straight, pack tightly, and are solid at room temperature (animal fats).
  - **Unsaturated** fatty acids have one or more C=C double bonds, whose **kinks** prevent tight packing, so they are liquid (plant oils).
- **Phospholipids** are glycerol plus two fatty acid tails and a phosphate head. They are **amphipathic**: a hydrophilic head and hydrophobic tails. In water they form **bilayers**.
- **Steroids** have four fused rings. Examples are cholesterol (it buffers membrane fluidity) and the sex hormones.

## Proteins

!fig ap-bio/protein-structure.svg | The four levels of protein structure. Original diagram.

Monomers are **amino acids**. Each has a central carbon bonded to an amino group, a carboxyl group, a hydrogen, and an **R group** (side chain). The R group determines the amino acid's chemistry: nonpolar, polar, acidic (negatively charged), or basic (positively charged). Amino acids are joined by **peptide bonds**, formed by dehydration between the carboxyl group of one and the amino group of the next. A chain has **directionality**, running from the N-terminus to the C-terminus.

| Level | What holds it | Description |
|---|---|---|
| Primary | Peptide (covalent) bonds | The sequence of amino acids, encoded by DNA |
| Secondary | H-bonds between **backbone** atoms | α-helix and β-pleated sheet |
| Tertiary | **R-group** interactions: hydrophobic clustering, H-bonds, ionic bonds, disulfide bridges | The overall 3D shape of one polypeptide |
| Quaternary | The same interactions, between polypeptides | Several subunits (hemoglobin has 4) |

**Shape determines function.** Heat, pH changes, or salts can **denature** a protein by disrupting the non-covalent interactions of secondary and tertiary structure. Denaturing does not break peptide bonds.

> [!example] Predict the effect of a mutation on protein structure
> A mutation replaces a nonpolar amino acid buried in a protein's core with a charged one. Predict the effect.
>
> **Answer:** The charged R group cannot take part in the hydrophobic interactions of the core and is pushed toward the watery surface. This disrupts tertiary structure, so the protein may misfold. If the change alters the active site or a binding surface, function is reduced or lost.

## Nucleic acids
Monomers are **nucleotides**: a five-carbon sugar, a phosphate, and a nitrogenous base.

| Feature | DNA | RNA |
|---|---|---|
| Sugar | Deoxyribose (no –OH on the 2′ carbon) | Ribose |
| Bases | A, T, G, C | A, **U**, G, C |
| Strands | Double helix, antiparallel | Usually single-stranded |

- **Purines** (A, G) have two rings; **pyrimidines** (C, T, U) have one.
- Base pairing: A–T (2 H-bonds) and G–C (3 H-bonds), so GC-rich DNA is more stable.
- Nucleotides are joined by **phosphodiester** bonds, which make a sugar–phosphate backbone with a **5′ end** (phosphate) and a **3′ end** (–OH).
- The strands are **antiparallel**: one runs 5′→3′ and the other 3′→5′.

??? Which macromolecule contains nitrogen but no phosphorus in its monomers, and which bond links those monomers?
: Proteins. Amino acids contain N (in the amino group) and are linked by peptide bonds. Some contain S, but no phosphorus.

??? Why can't humans digest cellulose even though it is made of glucose?
: Cellulose uses β-1,4 glycosidic linkages. Human digestive enzymes, such as amylase, are shaped to hydrolyze α linkages, not β linkages.

??? A student heats an enzyme to 90 °C. Which levels of protein structure are disrupted?
: Secondary, tertiary, and quaternary structure, which depend on H-bonds and other weak interactions. Primary structure (the peptide bonds) stays intact.

## Deep dive: properties of water in living systems

!fig ap-bio/photo/water-strider.jpg | Cohesion and surface tension let a water strider stand on water. Source: OpenStax Biology 2e, Fig. 2.18, CC BY 4.0 (credit: Tim Vickers).
Every special property of water traces back to two facts: the O–H bonds are **polar covalent** (oxygen is far more electronegative than hydrogen), and the molecule is **bent** (about 104.5°). The bent shape means the partial charges don't cancel, so each water molecule is a **dipole** that can form up to **four hydrogen bonds** with neighbors.

| Property | Molecular cause | Biological consequence |
|---|---|---|
| **Cohesion** | Water molecules hydrogen-bond to each other | Transpiration pulls a continuous water column up xylem; surface tension lets insects walk on ponds |
| **Adhesion** | Water hydrogen-bonds to other polar surfaces (cellulose) | Capillary action in xylem vessels and soil |
| **High specific heat** | Energy must break hydrogen bonds before molecules speed up | Oceans and body fluids resist temperature change; coastal climates are mild |
| **High heat of vaporization** | Many hydrogen bonds must break for a molecule to escape | Evaporative cooling (sweating, transpiration) |
| **Ice floats** | Hydrogen bonds lock molecules into an open lattice, less dense than liquid | Ice insulates lakes so life survives winter beneath |
| **Universal solvent** | Partial charges surround ions and polar molecules (hydration shells) | Cytoplasm, blood, and sap can dissolve and transport solutes |

> [!example] Applying the table on an FRQ
> "Explain how the structure of water allows water to move from roots to leaves."
> Strong answer: water is polar, so molecules form hydrogen bonds with one another (**cohesion**) and with the cellulose walls of xylem (**adhesion**). As water evaporates from leaves during transpiration, cohesion pulls the column of water upward, and adhesion counteracts gravity.

### Hydrophilic vs. hydrophobic
- **Hydrophilic** substances are polar or charged (sugars, ions, amino acids with charged R groups). They dissolve in water.
- **Hydrophobic** substances are nonpolar (hydrocarbons, fats, the tails of phospholipids). They cluster together in water, not because they attract each other strongly, but because water molecules hydrogen-bond to each other and exclude them. This **hydrophobic effect** drives membrane formation and protein folding.
- **Amphipathic** molecules (phospholipids, detergents) have both regions, so they form **bilayers** and **micelles** in water.

### pH and buffers
- pH = −log[H⁺]. Each pH unit is a **tenfold** change: pH 4 has 10× more H⁺ than pH 5 and 1,000× more than pH 7.
- **Buffers** resist pH changes by accepting or donating H⁺. Human blood uses the **carbonic acid–bicarbonate** buffer: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Blood is held near **pH 7.4**.
- Enzymes and other proteins depend on pH because H⁺ concentration changes the charges on R groups, which changes ionic bonds and hydrogen bonds that maintain shape.

??? A solution at pH 3 is compared with one at pH 6. How many times more H⁺ does the pH 3 solution have?
: 10³ = **1,000 times** more.

??? Why does sweating cool the body?
: Water has a high heat of vaporization. The molecules that evaporate carry away a lot of heat energy as their hydrogen bonds break, lowering the temperature of the skin.

## Deep dive: macromolecule structure and function
### Carbohydrates in detail
- **Monosaccharides**: glucose, fructose, galactose (C₆H₁₂O₆ isomers); ribose and deoxyribose (5-carbon). Glucose exists as **α** and **β** ring forms, which differ only in the position of the –OH on carbon 1.
- **Disaccharides** form by **dehydration synthesis** (a glycosidic linkage): sucrose = glucose + fructose; lactose = glucose + galactose; maltose = glucose + glucose.
- **Polysaccharides**:

| Polysaccharide | Monomer and linkage | Function | Organisms |
|---|---|---|---|
| **Starch** (amylose, amylopectin) | α-glucose, α 1–4 (some 1–6 branches) | Energy storage | Plants |
| **Glycogen** | α-glucose, highly branched | Energy storage (liver, muscle) | Animals |
| **Cellulose** | β-glucose, β 1–4 (every other glucose flipped) | Structure: straight chains hydrogen-bond into strong microfibrils | Plant cell walls |
| **Chitin** | β-glucose with a nitrogen group | Structure | Arthropod exoskeletons, fungal walls |

- Most animals can't digest cellulose because their enzymes can't hydrolyze β linkages. Cows and termites rely on **symbiotic microbes**.

### Lipids in detail
- Lipids are not polymers; they're grouped because they're **hydrophobic**.
  - **Trans fats** (artificially hydrogenated) pack like saturated fats and are linked to heart disease.
- **Phospholipids**: glycerol + 2 fatty acids + a phosphate group. The hydrophilic head faces water; the hydrophobic tails face inward.
- **Steroids**: four fused carbon rings. **Cholesterol** sits in animal membranes and is the precursor of steroid hormones (testosterone, estrogen).
- Fats store about **twice as much energy per gram** as carbohydrates (9 vs. 4 kcal/g) because they have more C–H bonds.

### Proteins in detail
- 20 amino acids share a central carbon bonded to an **amino group**, a **carboxyl group**, a hydrogen, and an **R group** (side chain). R groups determine the amino acid's chemistry:
  - **Nonpolar** (hydrophobic): glycine, alanine, valine, leucine, phenylalanine. Found in protein interiors and membrane-spanning regions.
  - **Polar** (hydrophilic): serine, threonine, asparagine, glutamine.
  - **Charged**: acidic (aspartate, glutamate: negative) and basic (lysine, arginine, histidine: positive).
- **Peptide bonds** form between the carboxyl group of one amino acid and the amino group of the next, so a polypeptide has an **N-terminus** and a **C-terminus** (directionality).

| Level | What holds it | Example |
|---|---|---|
| **Primary** | Peptide bonds (covalent) | The amino acid sequence |
| **Secondary** | Hydrogen bonds between **backbone** atoms | α-helix, β-pleated sheet |
| **Tertiary** | **R-group interactions**: hydrophobic effect, hydrogen bonds, ionic bonds, **disulfide bridges** | A folded enzyme |
| **Quaternary** | Interactions between multiple polypeptides | Hemoglobin (4 subunits) |

- **Denaturation**: heat, pH extremes, or salts disrupt the weak bonds of secondary, tertiary, and quaternary structure. The primary sequence stays intact, but function is lost.
- **Sickle-cell disease**: one amino acid change (glutamic acid → valine, polar charged → nonpolar) in hemoglobin's β chain makes molecules stick together, deforming red blood cells. It's the classic example of **primary structure determining function**.

### Nucleic acids in detail
- **Nucleotide** = phosphate + 5-carbon sugar + nitrogenous base.
- **Purines** (two rings): adenine, guanine. **Pyrimidines** (one ring): cytosine, thymine (DNA), uracil (RNA).
- **Phosphodiester bonds** link the 3′ carbon of one sugar to the 5′ phosphate of the next, giving each strand a **5′ → 3′ direction**.
- DNA strands are **antiparallel**. A pairs with T by **two** hydrogen bonds; G pairs with C by **three**, so GC-rich DNA is more stable (higher melting temperature).
- **DNA vs. RNA**: deoxyribose vs. ribose; T vs. U; usually double- vs. single-stranded.

??? A protein has a region of nonpolar amino acids that spans the membrane. Explain where these amino acids sit and why.
: In the **hydrophobic interior of the lipid bilayer**. Nonpolar R groups interact favorably with the fatty-acid tails and are excluded from water, anchoring the protein in the membrane.

??? Which bonds are broken when a protein is denatured by heat? Which aren't?
: Weak bonds (hydrogen bonds, ionic bonds, hydrophobic interactions) of secondary, tertiary, and quaternary structure break. **Peptide bonds** (primary structure) are not broken.

??? Why is GC-rich DNA harder to separate than AT-rich DNA?
: G–C pairs have **three** hydrogen bonds; A–T pairs have **two**. More energy is required to separate GC-rich strands.

## Deep dive: chemical bonds, isotopes, and functional groups (supplementary)
### Bond types, strongest to weakest (in a cell's watery environment)
| Bond or interaction | What happens to electrons | Biological example |
|---|---|---|
| **Nonpolar covalent** | Shared equally (similar electronegativity) | C–H bonds in fatty acid tails; O₂ |
| **Polar covalent** | Shared unequally; partial charges (δ⁺, δ⁻) | O–H bonds in water and sugars; N–H in amino groups |
| **Ionic** | Transferred, forming oppositely charged ions that attract | Na⁺Cl⁻; salt bridges between charged R groups |
| **Hydrogen bond** | Attraction between a δ⁺ hydrogen and a δ⁻ O or N on another molecule (or another part of the same one) | Between water molecules; DNA base pairs; protein secondary structure |
| **Hydrophobic interaction / van der Waals** | Nonpolar molecules cluster away from water; weak, brief attractions between close atoms | Protein folding; gecko feet; membrane bilayers |

- **Electronegativity** (an atom's pull on shared electrons) decides whether a bond is polar. Oxygen and nitrogen are highly electronegative, so bonds between them and hydrogen are polar. That's why molecules rich in O–H and N–H groups are **hydrophilic**.
- Ionic bonds are strong in a dry crystal but weak in water, where ions become surrounded by water molecules (**hydration shells**).

### Isotopes and radioactive tracers
- **Isotopes** are atoms of the same element with different numbers of **neutrons** (¹²C, ¹³C, ¹⁴C). They behave the same chemically, so cells use them normally.
- **Radioisotopes** decay at a constant rate (**half-life**), which makes them useful for:
  - **Tracing** atoms through pathways: ³⁵S labels protein and ³²P labels DNA (Hershey–Chase); ¹⁸O showed that photosynthetic O₂ comes from water; ¹⁴C traced carbon through the Calvin cycle; ¹⁵N and ¹⁴N showed semiconservative replication (Meselson–Stahl).
  - **Radiometric dating** of fossils and rocks (Unit 7).

> [!example] Tracer logic on the exam
> Which molecules become labeled if cells are fed ³²P? Anything containing **phosphorus**: DNA, RNA, ATP, and phospholipids. Not proteins (unless phosphorylated) and not carbohydrates. Which become labeled with ³⁵S? Proteins (some amino acids contain sulfur), but not nucleic acids.

### Carbon and functional groups
Carbon forms **four covalent bonds**, so it builds chains, branches, and rings: the skeletons of all macromolecules. **Functional groups** attached to those skeletons give molecules their chemical behavior.

| Functional group | Structure | Property | Found in |
|---|---|---|---|
| **Hydroxyl** | –OH | Polar; makes molecules water-soluble | Sugars, alcohols |
| **Carbonyl** | C=O | Polar | Sugars (aldehydes and ketones) |
| **Carboxyl** | –COOH | **Acidic** (releases H⁺, becomes –COO⁻) | Amino acids, fatty acids |
| **Amino** | –NH₂ | **Basic** (accepts H⁺, becomes –NH₃⁺) | Amino acids |
| **Phosphate** | –OPO₃²⁻ | Acidic, negatively charged; stores energy in ATP | Nucleotides, ATP, phospholipids |
| **Sulfhydryl** | –SH | Forms **disulfide bridges** (–S–S–) | Cysteine in proteins |
| **Methyl** | –CH₃ | Nonpolar; alters gene expression when added to DNA | Methylated DNA, steroids |

- **Isomers** have the same formula but different arrangements, and often different functions. Glucose and fructose are **structural isomers**; α- and β-glucose differ only in the position of one –OH, which is why starch is digestible and cellulose isn't. **Enantiomers** are mirror images; cells usually use only one form (L-amino acids, D-sugars).

### Protein folding helpers
- **Chaperone proteins** help newly made polypeptides fold correctly and refold misfolded ones; they don't determine the final shape (the amino acid sequence does).
- Misfolded proteins can aggregate and cause disease (prion diseases; amyloid plaques in Alzheimer's disease).

??? Why does a carboxyl group make a molecule acidic?
: It **releases H⁺** into solution, leaving a negatively charged –COO⁻ group.

??? Cells are grown in ³²P. Which macromolecules are labeled, and why aren't proteins?
: **Nucleic acids** (and ATP and phospholipids) because they contain phosphate groups. Proteins generally contain no phosphorus in their backbone or R groups.

## Unit 1 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 1.1 Structure of water and hydrogen bonding | Water and hydrogen bonding; Deep dive: properties of water | Explain how polarity and hydrogen bonding cause cohesion, adhesion, surface tension, and water's biological roles |
| 1.2 Elements of life | Elements of life | Say which elements build which macromolecules (S → proteins; P → phospholipids and nucleic acids; N → proteins and nucleic acids) |
| 1.3 Introduction to macromolecules | Building and breaking polymers | Describe dehydration synthesis and hydrolysis |
| 1.4 Carbohydrates | Carbohydrates; Deep dive | Describe monosaccharides as monomers; linear vs. branched polymers |
| 1.5 Lipids | Lipids; Deep dive | Saturated vs. unsaturated; roles of fats, steroids, phospholipids |
| 1.6 Nucleic acids | Nucleic acids; Deep dive | Nucleotide parts; 5′ → 3′ directionality; antiparallel pairing; DNA vs. RNA |
| 1.7 Proteins | Proteins; Deep dive | Peptide bonds; R-group categories; four levels of structure determine function |

> [!note] Required vs. supplementary in Unit 1
> The CED's exclusion statements say the **molecular structures of specific carbohydrate polymers, specific nucleotides, and amino acids are beyond the scope** of the exam. The tables of glycosidic linkages (α 1–4, β 1–4), purine/pyrimidine ring counts, and named amino acids in this guide are **supplementary** (textbook depth): they help you reason, but you won't be asked to draw or identify them. What **is** required: R-group *categories* (nonpolar, polar, charged), the 3′ and 5′ ends, and how structure determines function.

### Connections to later units
- **Hydrogen bonds** reappear in base pairing (Unit 6), protein secondary structure, and water transport in plants.
- **Nucleotide directionality** (Unit 1) explains why DNA polymerase builds only 5′ → 3′ and why there's a lagging strand (Unit 6).
- **R-group chemistry** explains membrane protein orientation (Unit 2), enzyme active sites and pH sensitivity (Unit 3), and the effect of missense mutations (Unit 6).
- **Phosphorus and nitrogen** in macromolecules connect to biogeochemical cycles (Unit 8).

### Frequently confused
| Pair | The difference |
|---|---|
| Dehydration synthesis vs. hydrolysis | Synthesis **removes** water to make a bond; hydrolysis **adds** water to break one |
| Hydrogen bond vs. covalent bond | Hydrogen bonds are weak attractions **between** molecules (or distant parts of one); covalent bonds share electrons **within** a molecule |
| Secondary vs. tertiary structure | Secondary: hydrogen bonds between **backbone** atoms. Tertiary: interactions between **R groups** |
| Saturated vs. unsaturated | Saturated = only single C–C bonds, straight, solid. Unsaturated = at least one C=C double bond, kinked, liquid |
| Cohesion vs. adhesion | Cohesion: water to water. Adhesion: water to another surface |

### Original practice MCQs
??? 1. A mutation replaces a polar amino acid on a protein's surface with a nonpolar one. Which is the most likely direct effect? (A) The peptide bonds of the protein break (B) The protein's solubility in water decreases (C) The protein's primary structure is unchanged (D) Hydrogen bonds between water molecules are disrupted
: **(B)**. A nonpolar R group on the surface can't hydrogen-bond with water, so solubility decreases (and the protein may aggregate, as in sickle-cell hemoglobin). (C) is wrong: changing an amino acid **is** a change in primary structure.

??? 2. Radioactive ³⁵S is supplied to cells. Which molecules will become labeled? (A) DNA (B) Proteins (C) Phospholipids (D) Carbohydrates
: **(B)**. Sulfur is found in some amino acids (in proteins), not in nucleic acids, phospholipids, or carbohydrates. This is the logic of the Hershey–Chase experiment.

??? 3. A nucleotide is added to a growing DNA strand. To which part of the existing strand does it attach? (A) The 5′ phosphate (B) The 3′ hydroxyl (C) The nitrogenous base (D) Either end
: **(B)**. Nucleotides are always added to the **3′ –OH** end, forming a covalent phosphodiester bond; that's why strands grow 5′ → 3′.

??? 4. Which property of water most directly allows a lake to stay liquid beneath a layer of ice in winter? (A) High specific heat (B) Cohesion (C) Ice is less dense than liquid water (D) Water is a good solvent
: **(C)**. Ice floats and insulates the water below. High specific heat slows temperature change but isn't why the ice stays on top.

??? 5. Heating a protein to 90 °C causes it to lose function. Which level of structure remains intact? (A) Primary (B) Secondary (C) Tertiary (D) Quaternary
: **(A)**. Heat breaks weak interactions (hydrogen bonds, hydrophobic and ionic interactions) but not covalent peptide bonds.

# Unit 2 — Cells

## Organelles and their jobs

!fig ap-bio/cell-compare.svg | Prokaryotic vs. eukaryotic cells, with structures unique to plant cells. Original diagram.

| Structure | Function | Found in |
|---|---|---|
| Ribosome (rRNA + protein) | Protein synthesis. Free ribosomes make cytosolic proteins; bound ribosomes on the rough ER make secreted, membrane, and lysosomal proteins | All cells |
| Rough ER | Folds and modifies proteins (glycosylation) that enter the endomembrane system | Eukaryotes |
| Smooth ER | Lipid synthesis, detoxification, Ca²⁺ storage | Eukaryotes |
| Golgi complex | Modifies, sorts, and packages proteins; adds tags for delivery | Eukaryotes |
| Lysosome | Hydrolytic enzymes (acidic pH) for digestion, autophagy, apoptosis | Animal cells |
| Vacuole | Storage. The plant central vacuole maintains turgor pressure | Plants, fungi, some protists |
| Mitochondrion | Cellular respiration. A double membrane; the inner membrane is folded into **cristae**; the **matrix** inside | Nearly all eukaryotes |
| Chloroplast | Photosynthesis. A double membrane, **thylakoids** stacked in grana, and the fluid **stroma** | Plants and algae |
| Nucleus | Stores DNA; the nuclear envelope has pores; rRNA is made in the nucleolus | Eukaryotes |
| Cell wall | Structural support: cellulose in plants, chitin in fungi, peptidoglycan in bacteria | Plants, fungi, prokaryotes |
| Cytoskeleton | Shape, movement, transport: microtubules, microfilaments (actin), intermediate filaments | Eukaryotes |

**Prokaryotes** have no nucleus and no membrane-bound organelles. They have a nucleoid, ribosomes (70S, smaller than eukaryotic 80S ribosomes), a plasma membrane, and usually a cell wall. **Eukaryotes** have membrane-bound compartments that let incompatible reactions run at the same time, such as acidic digestion inside lysosomes while the cytosol stays neutral.

## Endosymbiotic theory
Mitochondria and chloroplasts came from free-living prokaryotes that were engulfed by an ancestral cell. The evidence:
- They have a **double membrane**.
- They carry their own **circular DNA**.
- They have **70S ribosomes**, like bacteria.
- They divide by a **fission**-like process.
- Their inner-membrane proteins resemble bacterial ones.

## Surface area to volume ratio

!fig ap-bio/photo/microvilli.jpg | Microvilli on intestinal cells (electron micrograph) increase surface area for absorption. Source: OpenStax Biology 2e, Fig. 4.10, CC BY 4.0 (credit "micrograph": modification of work by Louisa Howard).
As a cell grows, its volume (∝ r³) increases faster than its surface area (∝ r²). The SA:V ratio falls, so the membrane cannot exchange nutrients, wastes, and heat fast enough to supply the volume. That is why cells stay small. Organisms increase surface area with root hairs, microvilli, alveoli, and flattened shapes.

> [!example] Comparing SA:V
> Compare cubes with sides of 1 cm and 3 cm.
> - 1 cm cube: SA = 6 cm², V = 1 cm³, so SA:V = **6:1**.
> - 3 cm cube: SA = 54 cm², V = 27 cm³, so SA:V = **2:1**.
>
> The smaller cube has three times the relative surface for exchange.

## The plasma membrane: fluid mosaic model

!fig ap-bio/membrane.svg | Fluid mosaic model: phospholipid bilayer with integral and peripheral proteins, cholesterol, and glycoproteins. Original diagram.

- A **phospholipid bilayer** with embedded proteins.
  - **Integral** (transmembrane) proteins are amphipathic and span the bilayer.
  - **Peripheral** proteins sit loosely on the surface.
- **Cholesterol** keeps fluidity moderate: it restrains movement when warm and prevents tight packing when cold.
- **Glycoproteins and glycolipids** act in cell recognition.
- **Selective permeability**:
  - Small nonpolar molecules (O₂, CO₂, N₂) and small amounts of water cross the bilayer directly.
  - Water crosses quickly through **aquaporins**.

## Transport across membranes
| Type | Energy? | Direction | Examples |
|---|---|---|---|
| Simple diffusion | No | Down the concentration gradient | O₂, CO₂ |
| Facilitated diffusion | No | Down the gradient, through channel or carrier proteins | Aquaporins, ion channels, GLUT glucose transporters |
| Active transport | Yes (ATP) | **Against** the gradient | **Na⁺/K⁺ pump**: 3 Na⁺ out, 2 K⁺ in per ATP |
| Cotransport (secondary active) | Uses a gradient that ATP built | One solute moves down its gradient and drags another against its gradient | Na⁺–glucose symporter |
| Endocytosis / exocytosis | Yes | Bulk transport in vesicles | Phagocytosis, pinocytosis, receptor-mediated endocytosis; secretion of insulin |

The Na⁺/K⁺ pump makes the membrane potential (inside negative) and keeps up the gradients that neurons use.

## Tonicity and osmosis

!fig ap-bio/photo/contractile-vacuole.jpg | Contractile vacuoles in a freshwater Paramecium pump out excess water (light micrograph). Source: OpenStax Biology 2e, Fig. 5.15, CC BY 4.0 (credit: modification of work by NIH; scale-bar data from Matt Russell).

!fig ap-bio/tonicity.svg | Animal and plant cells in hypotonic, isotonic, and hypertonic solutions. Original diagram.

**Osmosis** is the diffusion of water across a selectively permeable membrane, from **low solute (high Ψ)** to **high solute (low Ψ)**.

| Outside solution | Animal cell | Plant cell |
|---|---|---|
| Hypotonic (less solute outside) | Swells and may **lyse** | **Turgid**, which is the healthy state; the wall prevents bursting |
| Isotonic | Normal | **Flaccid** |
| Hypertonic (more solute outside) | **Shrivels (crenates)** | **Plasmolyzed**: the membrane pulls away from the wall |

Freshwater protists pump out excess water with a **contractile vacuole**.

## Water potential

!fig ap-bio/photo/wilted-plant.jpg | A plant that has lost turgor pressure wilts (left); after watering, turgor returns (right). Source: OpenStax Biology 2e, Fig. 5.14, CC BY 4.0 (credit: Victor M. Vicente Selvas).
Ψ = Ψs + Ψp. Pure water at atmospheric pressure has Ψ = 0. Adding solute makes Ψs negative; pressure (turgor) makes Ψp positive. **Water moves from higher Ψ to lower Ψ.**

> [!example] Calculating solute potential
> Find Ψs of a 0.2 M sucrose solution at 22 °C. Sucrose does not ionize, so i = 1.
>
> Ψs = −iCRT = −(1)(0.2 mol/L)(0.0831 L·bar/mol·K)(295 K) = **−4.9 bar**.
>
> For 0.2 M NaCl, i = 2, so Ψs ≈ −9.8 bar.

> [!example] Finding a tissue's water potential from potato cores
> Potato cores are placed in sucrose solutions of increasing molarity. Graph the percent change in mass against molarity. The **x-intercept**, where the change in mass is zero, is the molarity whose Ψ equals the potato cells' Ψ.

> [!warn] Pitfall: osmosis and solute movement
> Water moves; **solutes generally do not** cross in osmosis questions. Saying "the salt moved into the cell" loses the point. Water moved *out* toward the lower water potential.

## Compartmentalization
Membranes let cells keep separate chemical environments and increase the area for reactions. The inner mitochondrial membrane holds the electron transport chain; thylakoid membranes hold the photosystems. Folding (cristae, stacked thylakoids) increases surface area, which increases the rate of ATP production.

??? A cell is treated with a drug that blocks ATP synthesis. Which transport processes stop?
: Active transport (the Na⁺/K⁺ pump), endocytosis, and exocytosis stop. Secondary active transport also fails gradually as the gradients run down. Simple and facilitated diffusion continue.

??? Why does a plant cell in a hypotonic solution not burst?
: Water enters and the central vacuole swells, but the rigid cell wall pushes back. That raises turgor pressure (Ψp) until Ψ inside equals Ψ outside, so net water movement stops.

??? Give two lines of evidence for endosymbiosis.
: Any two of: double membranes; their own circular DNA; 70S bacterial-type ribosomes; replication by binary fission; antibiotic sensitivity similar to bacteria.

## Deep dive: the cytoskeleton, cell junctions, and the endomembrane system
### Cytoskeleton
| Component | Structure | Functions |
|---|---|---|
| **Microtubules** | Hollow tubes of **tubulin** | Spindle fibers in division; tracks for **motor proteins** (kinesin, dynein); cilia and flagella (9+2 arrangement); centrioles |
| **Microfilaments** | Two twisted strands of **actin** | Muscle contraction (with myosin); cytoplasmic streaming; amoeboid movement; **cleavage furrow** in animal cytokinesis |
| **Intermediate filaments** | Various fibrous proteins (keratin) | Tension-bearing; anchor the nucleus; nuclear lamina |

### The endomembrane system in sequence

!fig ap-bio/endomembrane.svg | The secretory pathway: rough ER → transport vesicle → Golgi → secretory vesicle → exocytosis. Original diagram.

Follow a secreted protein (e.g., insulin) from gene to exit:
1. **Nucleus**: the gene is transcribed; mRNA exits through nuclear pores.
2. A **ribosome** begins translation; a **signal peptide** directs it to the **rough ER**.
3. In the **rough ER lumen**, the protein folds and may be glycosylated.
4. A **transport vesicle** buds from the ER and fuses with the **cis face of the Golgi**.
5. The **Golgi** modifies (adds or trims carbohydrates), sorts, and packages the protein; vesicles leave the **trans face**.
6. A secretory vesicle fuses with the plasma membrane: **exocytosis**.

> [!warn] Free vs. bound ribosomes
> Ribosomes are identical; location depends on the protein being made. **Free ribosomes** (in cytosol) make proteins used in the cytosol. **Bound ribosomes** (on rough ER) make proteins for **secretion, membranes, or lysosomes**.

### Other membrane structures
- **Smooth ER**: lipid synthesis, detoxification (abundant in liver cells), **Ca²⁺ storage** in muscle (sarcoplasmic reticulum).
- **Lysosomes**: hydrolytic enzymes work at **acidic pH (~5)**; digest food vacuoles and worn-out organelles (**autophagy**). Defective lysosomal enzymes cause storage diseases (Tay-Sachs).
- **Vacuoles**: the plant **central vacuole** stores water and ions and maintains **turgor pressure**; **contractile vacuoles** pump excess water out of freshwater protists.
- **Peroxisomes**: break down fatty acids and detoxify; produce and destroy H₂O₂.

### Cell walls and junctions
- **Plant cell walls**: cellulose; **plasmodesmata** connect cytoplasm of adjacent cells.
- **Fungi**: chitin walls. **Bacteria**: **peptidoglycan** walls (target of penicillin).
- **Animal cells** have an **extracellular matrix** (collagen, fibronectin, integrins) and junctions:
  - **Tight junctions**: seal cells together, preventing leakage (intestinal lining).
  - **Desmosomes**: anchor cells together like rivets (skin, heart).
  - **Gap junctions**: channels between cells for ions and small molecules (heart muscle).

## Deep dive: membrane transport mechanisms
### Membrane structure and permeability
- **Fluidity** increases with **unsaturated** fatty acids and higher temperature. **Cholesterol** is a fluidity buffer: it restrains movement at warm temperatures and prevents tight packing at cold temperatures.
- **Selective permeability**: small nonpolar molecules (O₂, CO₂, N₂) and small amounts of water pass directly. **Ions** and **large polar molecules** (glucose) need **transport proteins**.
- **Membrane proteins**: **integral** (span or embed in the bilayer; amphipathic) and **peripheral** (attached to the surface). Functions: transport, enzymatic activity, signal reception, cell recognition (**glycoproteins**), intercellular joining, attachment to the cytoskeleton.

### Transport summary
| Type | Energy? | Direction | Protein? | Example |
|---|---|---|---|---|
| **Simple diffusion** | No | Down gradient | No | O₂, CO₂ |
| **Facilitated diffusion** | No | Down gradient | Channel or carrier | Glucose via GLUT; water via **aquaporins**; ions via channels |
| **Primary active transport** | ATP directly | **Against** gradient | Pump | Na⁺/K⁺-ATPase; proton pumps |
| **Secondary active transport (cotransport)** | Uses a gradient made by a pump | One substance down, one against | Cotransporter | Na⁺–glucose symport; H⁺–sucrose cotransport in plants |
| **Endocytosis** | Yes | Into cell | Vesicles | **Phagocytosis** (solids), **pinocytosis** (fluids), **receptor-mediated** (LDL) |
| **Exocytosis** | Yes | Out of cell | Vesicles | Neurotransmitter release, insulin secretion |

### The sodium-potassium pump
1. The pump binds **3 Na⁺** from the cytoplasm.
2. ATP **phosphorylates** the pump, changing its shape; it releases the 3 Na⁺ outside.
3. It binds **2 K⁺** from outside; the phosphate is released.
4. The pump returns to its original shape, releasing 2 K⁺ inside.

Net result: the inside of the cell becomes **negative** relative to the outside (a **membrane potential** of about −70 mV in neurons), which powers nerve impulses and secondary active transport.

??? A drug blocks the Na⁺/K⁺ pump. Predict the effect on glucose uptake by an intestinal cell that uses a Na⁺–glucose cotransporter.
: Glucose uptake **decreases**. Without the pump, the Na⁺ gradient dissipates, so there's no downhill Na⁺ flow to drive glucose in against its gradient.

??? Why can O₂ cross a membrane without a protein but Na⁺ cannot?
: O₂ is small and **nonpolar**, so it dissolves through the hydrophobic interior. Na⁺ is **charged** and is surrounded by a hydration shell, so it can't pass the hydrophobic core.

## Deep dive: water potential calculations
- **Ψ = Ψs + Ψp**. Water moves from **higher** (less negative) Ψ to **lower** Ψ.
- **Solute potential**: Ψs = −iCRT
  - i = ionization constant (1 for sucrose and glucose; 2 for NaCl).
  - C = molar concentration (mol/L).
  - R = 0.0831 L·bar/(mol·K).
  - T = temperature in **kelvin** (°C + 273).
- Pure water at atmospheric pressure has Ψ = 0. Adding solute makes Ψs **negative**. In an open beaker, Ψp = 0.

> [!example] Worked calculation
> Find the solute potential of 0.2 M sucrose at 22 °C.
> Ψs = −(1)(0.2)(0.0831)(295) = **−4.9 bar**.
> A plant cell with Ψ = −3.0 bar is placed in this solution. Water moves from the cell (−3.0) to the solution (−4.9), so the cell **loses water** and may plasmolyze.

??? A 0.1 M NaCl solution and a 0.2 M glucose solution are at the same temperature. Which has the lower solute potential?
: They're **equal**: NaCl has i = 2, so iC = 0.2 for both.

## Deep dive: studying cells, and transport protein vocabulary (supplementary)
### Cell theory and microscopy

!fig ap-bio/photo/microscopy-salmonella.jpg | Salmonella bacteria under (a) a light microscope and (b) a scanning electron microscope, invading human cells. Source: OpenStax Biology 2e, Fig. 4.3, CC BY 4.0 (credit a: modification of work by CDC/Armed Forces Institute of Pathology, Charles N. Farmer, Rocky Mountain Laboratories; credit b: modification of work by NIAID, NIH; scale-bar data from Matt Russell).
- **Cell theory**: all living things are made of one or more cells; the cell is the basic unit of life; all cells arise from pre-existing cells.
- **Light microscopes** view living cells in color but are limited to about 0.2 μm resolution (bacteria, nuclei, chloroplasts).
- **Electron microscopes** (transmission for internal structure, scanning for surfaces) resolve much finer detail (ribosomes, membranes) but require dead, specially prepared samples.
- **Cell fractionation** (centrifugation at increasing speeds) separates organelles by size and density so their functions can be studied, which is how mitochondria were shown to perform respiration.

### Transporter types
| Transporter | Moves | Example |
|---|---|---|
| **Uniporter** | One substance in one direction | GLUT glucose transporters (facilitated diffusion) |
| **Symporter** | Two substances in the **same** direction | Na⁺–glucose cotransporter in the intestine |
| **Antiporter** | Two substances in **opposite** directions | Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in) |

- The Na⁺/K⁺ pump is **electrogenic**: by moving more positive charge out than in, it helps generate the membrane potential.
- **Bulk transport**: **phagocytosis** ("cell eating"; white blood cells engulf bacteria), **pinocytosis** ("cell drinking"; nonspecific uptake of fluid), and **receptor-mediated endocytosis** (specific; coated pits capture particular molecules such as LDL cholesterol). Defective LDL receptors cause **familial hypercholesterolemia**, a classic example of a transport defect causing disease.

??? Why can't a light microscope show ribosomes, while an electron microscope can?
: Ribosomes (about 25 nm) are far smaller than a light microscope's resolution limit (about 200 nm). Electron beams have much shorter wavelengths, giving much higher resolution.

## Unit 2 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 2.1 Cell structure: subcellular components | Organelles and their jobs; Deep dive: endomembrane system | Describe ribosomes, ER, Golgi, mitochondria, lysosomes, vacuoles, chloroplasts |
| 2.2 Cell size | Surface area to volume ratio | Explain how SA:V limits size and affects exchange of materials and heat |
| 2.3 Plasma membrane | Fluid mosaic model; Deep dive: membrane transport | Phospholipid orientation; membrane protein regions; fluid mosaic components |
| 2.4 Membrane permeability | Transport across membranes; Deep dive | Which molecules cross freely; role of cell walls |
| 2.5 Membrane transport | Transport across membranes | Passive vs. active; endocytosis and exocytosis |
| 2.6 Facilitated diffusion | Transport table; aquaporins | Channel and carrier proteins; ions polarizing membranes |
| 2.7 Tonicity and osmoregulation | Tonicity and osmosis; Water potential | Predict water movement; osmoregulation |
| 2.8 Mechanisms of transport | Sodium-potassium pump; cotransport | ATP-driven pumps maintain electrochemical gradients |
| 2.9 Cell compartmentalization | Compartmentalization | Explain how membranes separate reactions and increase surface area |
| 2.10 Origins of compartmentalization | Endosymbiotic theory | Endosymbiosis evidence; prokaryotes' specialized internal regions |

### Gap fills
- **Ribosomes and common ancestry (2.1)**: ribosomes are built of rRNA and protein, have **no membrane**, and are found in **every** known cell. Their universal presence and similar structure are evidence that all life shares a common ancestor.
- **Glycolipids and glycoproteins (2.3)**: carbohydrate chains attached to lipids or proteins on the **outer** surface; they act as identification tags in cell recognition (blood types, immune self-recognition).
- **Cell walls (2.4)**: found in **Bacteria, Archaea, fungi, and plants**. Besides support, walls are a permeability barrier and protect against **osmotic lysis** in hypotonic environments.
- **Membrane polarization (2.6)**: when ion channels or pumps move charged ions unequally, one side of the membrane becomes more positive: an **electrochemical gradient** (a combined concentration and charge gradient). Neurons and the Na⁺/K⁺ pump are the classic examples.
- **Osmoregulation (2.7)**: organisms balance water and solute levels. Freshwater fish excrete dilute urine; freshwater protists pump out water with contractile vacuoles; marine fish drink seawater and excrete salt.
- **Why internal membranes help (2.9)**: they **minimize competing interactions** (digestive enzymes stay inside lysosomes) and **increase surface area** for reactions (inner mitochondrial cristae, thylakoid stacks).
- **Prokaryotic specialization (2.10)**: prokaryotes lack membrane-bound organelles but still have specialized internal regions, such as the **nucleoid** and infoldings of the plasma membrane used in photosynthesis in some bacteria.

### Connections to other units
- **Membrane transport → Unit 3**: ATP synthase and proton gradients rely on a membrane that's impermeable to H⁺.
- **Receptors → Unit 4**: membrane proteins receive signals; hydrophobic hormones cross membranes freely.
- **Endosymbiosis → Unit 7**: evidence of evolution and common ancestry.
- **SA:V → Unit 8**: small endotherms lose heat faster.

### Exam traps
- **Hypertonic and hypotonic describe solutions relative to each other**, not absolute states. Always say "the solution is hypertonic **to the cell**."
- **Water moves toward the hypertonic side** (lower water potential), not toward "more water."
- **Facilitated diffusion is passive**: it uses a protein but no ATP.
- **Active transport isn't always uphill**: the CED notes it requires a **direct energy input** and is *sometimes* used to move substances against a gradient.
- A **plant cell in pure water doesn't burst**: the wall's pressure (Ψp) rises until net water movement stops.

### Original practice MCQs
??? 1. A cell is 10 μm wide (a cube). Another is 20 μm wide. How does the SA:V ratio of the larger cell compare with the smaller? (A) Twice as large (B) Half as large (C) The same (D) Four times as large
: **(B)**. For a cube, SA:V = 6s² ÷ s³ = 6/s. Doubling s halves the ratio (0.6 → 0.3 μm⁻¹), so the larger cell exchanges materials less efficiently per unit volume.

??? 2. A drug makes the inner mitochondrial membrane freely permeable to H⁺. Which process is most directly disrupted? (A) Glycolysis (B) Diffusion of O₂ into the matrix (C) ATP synthesis by ATP synthase (D) Transcription of mitochondrial DNA
: **(C)**. ATP synthase depends on the H⁺ gradient that the membrane maintains. Glycolysis happens in the cytosol and isn't directly affected.

??? 3. Red blood cells are placed in a solution and swell and burst. The solution was: (A) Hypertonic to the cells (B) Hypotonic to the cells (C) Isotonic to the cells (D) At the same water potential as the cells
: **(B)**. Water moved **into** the cells, toward the region of higher solute concentration (the cell interior).

??? 4. Which observation is the strongest evidence that chloroplasts descended from free-living prokaryotes? (A) Chloroplasts contain chlorophyll (B) Chloroplasts have their own circular DNA and ribosomes similar to bacterial ones (C) Chloroplasts are found in plant cells (D) Chloroplasts produce glucose
: **(B)**. Circular DNA, bacterial-type ribosomes, double membranes, and binary fission all match prokaryotes. The other choices describe function, not ancestry.

??? 5. A protein spans the membrane. Its regions inside the bilayer most likely have which R groups? (A) Charged (B) Polar (C) Nonpolar (D) Acidic
: **(C)**. The bilayer interior is hydrophobic, so membrane-spanning regions have **nonpolar** R groups; regions facing the cytosol or exterior are polar or charged.

# Unit 3 — Cellular Energetics

## Enzymes

!fig ap-bio/enzyme-energy.svg | An enzyme lowers activation energy but does not change ΔG. Original diagram.

Enzymes are biological catalysts, usually proteins. They **lower the activation energy** (Eₐ) of a reaction. They do **not** change ΔG or the equilibrium of the reaction. The substrate binds the **active site**, whose shape and charge complement the substrate's. Binding is **induced fit**: the enzyme changes shape slightly as the substrate binds.

Factors that affect enzyme activity:
- **pH**: changes the charges on R groups and so the shape of the active site. Each enzyme has an optimum pH (pepsin about 2, trypsin about 8).
- **Enzyme concentration**: more enzyme gives a higher rate when substrate is in excess.
- **Inhibitors**:
  - **Competitive** inhibitors bind the active site. Adding more substrate can outcompete them; Vmax is unchanged.
  - **Noncompetitive (allosteric)** inhibitors bind elsewhere and change the enzyme's shape. Extra substrate cannot rescue activity; Vmax decreases.
- **Cofactors**: inorganic helpers such as Mg²⁺ and Zn²⁺. **Coenzymes** are organic cofactors, often vitamins (NAD⁺ from niacin, FAD from riboflavin).

> [!example] Reading an inhibition graph
> A graph shows reaction rate against substrate concentration. Inhibitor X lowers the rate at low [S], but at high [S] the curve reaches the same maximum as the control.
>
> **Answer:** X is a competitive inhibitor. High substrate concentration outcompetes it for the active site.

## Energy and metabolism
- **Exergonic** reactions release free energy (ΔG < 0) and are spontaneous. **Endergonic** reactions require energy (ΔG > 0).
- Cells **couple** endergonic reactions to ATP hydrolysis (ATP → ADP + Pᵢ, ΔG ≈ −7.3 kcal/mol). They usually do this by **phosphorylating** an intermediate.
- **Metabolic pathways** are chains of enzymes. Products are often recycled, and a pathway is commonly controlled by **feedback inhibition**: the end product allosterically inhibits an early enzyme.
- Organisms must take in energy constantly to maintain order. Living systems are not exceptions to the second law of thermodynamics; they increase entropy around them.

## Photosynthesis: overview
6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. It happens in two linked stages.

### Light-dependent reactions (thylakoid membranes)

!fig ap-bio/light-reactions.svg | Light reactions in the thylakoid membrane: PSII, electron transport, PSI, and ATP synthase. Original diagram.

1. Light excites electrons in chlorophyll at **photosystem II** (P680).
2. The excited electrons pass down an **electron transport chain**. The plastoquinone/cytochrome complex pumps H⁺ **into the thylakoid lumen**.
3. **Photolysis**: water is split to replace PSII's electrons. This releases **O₂** (the source of all atmospheric O₂) and H⁺ into the lumen.
4. At **photosystem I** (P700), electrons are re-excited and passed to NADP⁺ reductase, making **NADPH**.
5. **Chemiosmosis**: H⁺ flows from the lumen back to the stroma through **ATP synthase**, making ATP. This is **photophosphorylation**.

Cyclic electron flow uses PSI only. It makes extra ATP but no NADPH and no O₂.

### Calvin cycle (stroma), also called the light-independent reactions
1. **Carbon fixation**: **rubisco** attaches CO₂ to RuBP (5C). The unstable 6C product splits into two 3-PGA.
2. **Reduction**: ATP and NADPH convert 3-PGA to **G3P**.
3. **Regeneration**: most of the G3P is rearranged, using ATP, to regenerate RuBP.

Fixing 3 CO₂ costs 9 ATP and 6 NADPH and yields 1 net G3P. Two G3P make one glucose.

> [!note] Photosynthesis variants (useful context)
> Rubisco also binds O₂. That causes **photorespiration**, which wastes energy in hot, dry conditions when stomata close.
> - **C4 plants** (corn) first fix CO₂ with PEP carboxylase in mesophyll cells, then deliver it to bundle-sheath cells. This is a *spatial* separation.
> - **CAM plants** (cacti) open their stomata at night and store CO₂ as organic acids. This is a *temporal* separation.

## Cellular respiration

!fig ap-bio/respiration-overview.svg | Overview of cellular respiration and fermentation: where each stage happens and what it makes. Original diagram.

C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (about 30–32 ATP).

| Stage | Location | Inputs | Outputs per glucose |
|---|---|---|---|
| Glycolysis | Cytosol | Glucose, 2 ATP, 2 NAD⁺ | 2 pyruvate, **net 2 ATP** (substrate-level), 2 NADH |
| Pyruvate oxidation | Mitochondrial matrix | 2 pyruvate | 2 acetyl-CoA, 2 CO₂, 2 NADH |
| Krebs (citric acid) cycle | Matrix | 2 acetyl-CoA | 4 CO₂, 2 ATP (or GTP), 6 NADH, 2 FADH₂ |
| Electron transport chain and chemiosmosis | **Inner mitochondrial membrane** | NADH, FADH₂, **O₂** | About 26–28 ATP (oxidative phosphorylation), H₂O |

How the electron transport chain works:
- NADH and FADH₂ hand electrons to protein complexes in the inner membrane.
- As electrons move to carriers of higher electronegativity, the complexes pump **H⁺ from the matrix into the intermembrane space**.
- **O₂ is the final electron acceptor**; it combines with electrons and H⁺ to form water.
- The **proton-motive force** drives H⁺ back into the matrix through **ATP synthase**, which phosphorylates ADP.

**Uncouplers** (such as DNP, or thermogenin in brown fat) make the membrane leaky to H⁺. Electron transport continues, but energy is released as **heat** instead of being captured in ATP.

## Fermentation
Without O₂, the electron transport chain stops and NAD⁺ runs out. Fermentation **regenerates NAD⁺** so glycolysis can continue, yielding 2 ATP per glucose.

> [!example] Predicting the effect of a poison
> Cyanide binds the last complex of the electron transport chain (cytochrome c oxidase). What happens to O₂ consumption, the proton gradient, and ATP production?
>
> **Answer:** Electrons cannot be passed to O₂, so O₂ consumption drops. H⁺ pumping stops, so the gradient dissipates. ATP synthase stops making ATP. NADH builds up and NAD⁺ is depleted, so the Krebs cycle also slows. Cells fall back on glycolysis, and most cannot meet their energy needs.

> [!warn] Pitfall: ATP synthase is powered by the gradient
> ATP synthase is driven by **H⁺ moving down its gradient**, not directly by electrons. Name the gradient in FRQ explanations of chemiosmosis.

## Comparing photosynthesis and respiration
| Feature | Chloroplast | Mitochondrion |
|---|---|---|
| H⁺ pumped into | Thylakoid lumen | Intermembrane space |
| ATP made on the side facing | Stroma | Matrix |
| Final electron acceptor | NADP⁺ | O₂ |
| Electron source | H₂O | Glucose, via NADH and FADH₂ |

??? In which compartment is the H⁺ concentration highest in an illuminated chloroplast?
: The thylakoid lumen. H⁺ is pumped in by the electron transport chain and also released there by the splitting of water.

??? Why does a plant still need mitochondria if it photosynthesizes?
: Photosynthesis stores energy in sugar. All cells, including non-green roots and green cells at night, need respiration to convert that sugar into usable ATP.

??? A competitive inhibitor is added. How could you restore the reaction rate?
: Increase the substrate concentration, so that substrate outcompetes the inhibitor for the active site.

## Deep dive: enzyme kinetics and regulation

!fig ap-bio/enzyme-graphs.svg | Enzyme activity vs. temperature, pH, and substrate concentration, and the effects of inhibitors. Original diagram.

### How enzymes work
- Enzymes lower the **activation energy (Ea)** by stabilizing the **transition state**, straining substrate bonds, orienting substrates, or providing a favorable microenvironment (such as an acidic pocket).
- They don't change **ΔG**, the equilibrium, or whether a reaction is spontaneous; they only change the **rate**.
- **Induced fit**: the active site changes shape slightly as the substrate binds, tightening the fit.
- **Cofactors** (inorganic, such as Zn²⁺ and Mg²⁺) and **coenzymes** (organic, often vitamin-derived, such as NAD⁺ and FAD) assist many enzymes.

### Rate graphs
- **Substrate concentration**: rate rises, then **plateaus** when all active sites are occupied (saturation, Vmax).
- **Temperature**: rate rises with more collisions, peaks at the **optimum** (about 37 °C for human enzymes), then drops steeply as the enzyme **denatures**.
- **pH**: bell-shaped curve. Pepsin (stomach) peaks near **pH 2**; trypsin (small intestine) near **pH 8**.

### Inhibition
| Type | Binds | Effect of more substrate | Effect on Vmax |
|---|---|---|---|
| **Competitive** | Active site | **Overcomes** inhibition | Unchanged (reachable) |
| **Noncompetitive** | **Allosteric site** (elsewhere) | Doesn't overcome | **Lowered** |

- **Allosteric regulation**: activators stabilize the active form; inhibitors stabilize the inactive form.
- **Feedback inhibition**: the **end product** of a pathway inhibits an **early enzyme**, preventing wasteful overproduction. Example: ATP allosterically inhibits **phosphofructokinase** in glycolysis.
- **Cooperativity**: binding of one substrate makes the other subunits' active sites more receptive (also seen in hemoglobin's O₂ binding).

??? An inhibitor's effect disappears when substrate concentration is greatly increased. What type of inhibitor is it, and why?
: **Competitive**. It competes with the substrate for the active site, so at high substrate concentration substrate molecules almost always win the site.

## Deep dive: photosynthesis in detail
### The light reactions, step by step
1. Light excites electrons in the **reaction-center chlorophyll a** of **photosystem II (P680)**.
2. The excited electron passes to the **primary electron acceptor**, then down an **electron transport chain** (plastoquinone, cytochrome complex, plastocyanin).
3. **Photolysis**: an enzyme splits water (2H₂O → 4H⁺ + 4e⁻ + O₂) to replace PSII's electrons. **This is the source of the O₂ released**.
4. As electrons pass through the cytochrome complex, it **pumps H⁺ into the thylakoid space**.
5. At **photosystem I (P700)**, light re-energizes the electrons, which pass to **ferredoxin** and then **NADP⁺ reductase**, making **NADPH** in the stroma.
6. The H⁺ gradient (high in the **thylakoid lumen**) drives H⁺ through **ATP synthase** into the stroma: **chemiosmosis** (photophosphorylation).

- **Cyclic electron flow**: electrons from PSI cycle back to the cytochrome complex, making **extra ATP but no NADPH or O₂**. The Calvin cycle uses more ATP than NADPH (3 ATP : 2 NADPH per CO₂), so cyclic flow balances the ratio.
- **Pigments**: chlorophyll a (main), chlorophyll b and carotenoids (accessory pigments that broaden the absorption spectrum; carotenoids also protect against excess light). Chlorophyll absorbs **blue and red** light best and reflects green.
- **Action spectrum vs. absorption spectrum**: the action spectrum (rate of photosynthesis by wavelength) roughly matches the combined absorption spectra of the pigments (Engelmann's experiment).

### The Calvin cycle in three phases
1. **Carbon fixation**: **rubisco** attaches CO₂ to **RuBP** (5C), forming an unstable 6C molecule that splits into two **3-PGA**.
2. **Reduction**: ATP and NADPH convert 3-PGA to **G3P** (glyceraldehyde 3-phosphate).
3. **Regeneration**: most G3P is rearranged, using ATP, to regenerate RuBP.

- For **one net G3P**, the cycle turns **3 times**: 3 CO₂, **9 ATP, 6 NADPH**. Two G3P make one glucose (6 turns).

### Photorespiration and adaptations
- **Rubisco** also binds **O₂**. On hot, dry days stomata close, CO₂ falls and O₂ builds up, and rubisco fixes O₂: **photorespiration**, which wastes energy and releases CO₂.
- **C₄ plants** (corn, sugarcane): **PEP carboxylase** (which has no affinity for O₂) fixes CO₂ in **mesophyll cells**; the 4-carbon product moves to **bundle-sheath cells**, where CO₂ is released for the Calvin cycle. This is spatial separation.
- **CAM plants** (cacti, pineapple): open stomata **at night** and store CO₂ as organic acids; close stomata by day and release CO₂ for the Calvin cycle. This is temporal separation, which saves water.

??? Where does the O₂ produced by photosynthesis come from, and how would you show it?
: From **water** split at PSII. Experiments with ¹⁸O-labeled water show the label appears in released O₂, while ¹⁸O-labeled CO₂ puts the label into sugar, not O₂.

??? A herbicide blocks electron flow from PSII. What happens to NADPH and ATP production, and to the Calvin cycle?
: Noncyclic electron flow stops, so NADPH production stops and ATP production falls (only some cyclic flow can continue). Without NADPH, the Calvin cycle **stops** at the reduction step and RuBP isn't regenerated.

## Deep dive: cellular respiration in detail

!fig ap-bio/photo/mitochondrion-tem.jpg | Transmission electron micrograph of a mitochondrion: outer and inner membranes, cristae, and matrix. Source: OpenStax Biology 2e, Fig. 4.14, CC BY 4.0 (credit: modification of work by Matthew Britton; scale-bar data from Matt Russell).
### Glycolysis (cytoplasm, no O₂ required)
- **Energy investment phase**: 2 ATP are used to phosphorylate glucose; the 6C molecule splits into two 3C G3P.
- **Payoff phase**: each G3P is oxidized, making **NADH**, and **substrate-level phosphorylation** makes ATP.
- Net yield per glucose: **2 pyruvate, 2 ATP (net), 2 NADH**.
- **Phosphofructokinase** is the key regulatory enzyme: inhibited by **ATP** and citrate; activated by **AMP**.

### Pyruvate oxidation (mitochondrial matrix)
- Each pyruvate (3C) loses a **CO₂**, is oxidized (making **NADH**), and joins **coenzyme A** to form **acetyl CoA** (2C).
- Per glucose: 2 acetyl CoA, **2 CO₂, 2 NADH**.

### Krebs (citric acid) cycle (matrix)
- Acetyl CoA (2C) + oxaloacetate (4C) → **citrate** (6C). The cycle releases 2 CO₂ and regenerates oxaloacetate.
- Per glucose (two turns): **4 CO₂, 6 NADH, 2 FADH₂, 2 ATP** (or GTP).
- By the end of the Krebs cycle, all six carbons of glucose have left as **CO₂**.

### Oxidative phosphorylation (inner mitochondrial membrane)

!fig ap-bio/etc-chemiosmosis.svg | Electron transport chain and chemiosmosis: H⁺ pumped into the intermembrane space flows back through ATP synthase. Original diagram.

1. **NADH** donates electrons to complex I; **FADH₂** enters later (complex II), so it produces less ATP.
2. Electrons move down the chain to progressively more **electronegative** carriers, releasing energy in small steps.
3. Complexes I, III, and IV **pump H⁺** from the matrix into the **intermembrane space**.
4. **O₂ is the final electron acceptor**, combining with electrons and H⁺ to form **water**.
5. H⁺ flows back through **ATP synthase** (which rotates like a turbine), making about **26–28 ATP**.

- Total: about **30–32 ATP per glucose** (older texts say 36–38). Only about 4 come from substrate-level phosphorylation.

| Stage | Location | Inputs (per glucose) | Outputs (per glucose) |
|---|---|---|---|
| Glycolysis | Cytoplasm | Glucose, 2 ATP, 2 NAD⁺ | 2 pyruvate, 4 ATP (2 net), 2 NADH |
| Pyruvate oxidation | Matrix | 2 pyruvate, 2 NAD⁺, 2 CoA | 2 acetyl CoA, 2 CO₂, 2 NADH |
| Krebs cycle | Matrix | 2 acetyl CoA | 4 CO₂, 6 NADH, 2 FADH₂, 2 ATP |
| ETC + chemiosmosis | Inner membrane | 10 NADH, 2 FADH₂, 6 O₂ | ~26–28 ATP, 6 H₂O |

### Poisons and uncouplers (favorite FRQ scenarios)
- **Cyanide** and **carbon monoxide** block **complex IV**: electrons can't reach O₂, so H⁺ pumping and ATP synthesis stop.
- **Oligomycin** blocks **ATP synthase**: the H⁺ gradient builds up, and electron transport slows because pumping against the steep gradient becomes impossible.
- **Uncouplers** (DNP; **thermogenin** in brown fat) make the inner membrane **leaky to H⁺**: electron transport and O₂ consumption continue or increase, but ATP synthesis drops and the energy is released as **heat**. Brown fat uses this to keep hibernating mammals and newborns warm.

### Anaerobic respiration and fermentation
- **Anaerobic respiration** (some prokaryotes) uses an ETC with a final acceptor other than O₂ (such as sulfate).
- **Fermentation** regenerates **NAD⁺** so glycolysis can continue, yielding only **2 ATP**:
  - **Alcohol fermentation** (yeast): pyruvate → CO₂ + ethanol.
  - **Lactic acid fermentation** (muscle cells, some bacteria): pyruvate → lactate.
- **Obligate anaerobes**, **facultative anaerobes** (yeast, E. coli), **obligate aerobes**.

??? Why does a cell treated with an uncoupler consume MORE oxygen even though it makes LESS ATP?
: The leaky membrane keeps the H⁺ gradient small, so electron transport runs without resistance. Electrons flow rapidly to O₂, increasing O₂ use, but the energy is lost as heat instead of driving ATP synthase.

??? Why does fermentation allow glycolysis to continue without oxygen?
: Glycolysis needs **NAD⁺** to oxidize G3P. Fermentation transfers electrons from NADH to pyruvate (or acetaldehyde), regenerating NAD⁺.

## Deep dive: redox, energy coupling, and how pathways connect (supplementary)
### Oxidation and reduction
- **Oxidation** = loss of electrons (often with H atoms); **reduction** = gain of electrons. Memory aid: **OIL RIG** (Oxidation Is Loss, Reduction Is Gain).
- In respiration, glucose is **oxidized** to CO₂ and O₂ is **reduced** to H₂O. In photosynthesis, water is **oxidized** to O₂ and CO₂ is **reduced** to sugar.
- **NAD⁺ → NADH** and **FAD → FADH₂** are reductions: these carriers pick up high-energy electrons and deliver them to the electron transport chain. **NADP⁺ → NADPH** does the same job in photosynthesis.
- Electrons release energy as they move to more **electronegative** acceptors; O₂ is the most electronegative acceptor in the mitochondrial chain, which is why aerobic respiration yields so much ATP.

### Energy and ATP
- **Potential energy** is stored energy (in chemical bonds, concentration gradients); **kinetic energy** is energy of motion (heat, moving molecules).
- **ATP** releases usable energy when its terminal phosphate is removed by **hydrolysis** (ATP + H₂O → ADP + Pᵢ). The products are more stable than ATP, so the reaction releases energy.
- **Energy coupling**: cells drive energy-requiring reactions by linking them to ATP hydrolysis, usually by transferring a phosphate to a reactant or protein (**phosphorylation**), which changes its shape or reactivity. Example: the Na⁺/K⁺ pump changes shape when phosphorylated.

### Connections among metabolic pathways
Glucose isn't the only fuel. Other macromolecules feed into respiration at different points, and the same intermediates supply building blocks for synthesis.

| Fuel | How it enters respiration |
|---|---|
| **Polysaccharides** (glycogen, starch) | Hydrolyzed to glucose → glycolysis |
| **Fats** | Glycerol → enters glycolysis; fatty acids are broken into 2-carbon units (**beta-oxidation**) → acetyl CoA → Krebs cycle |
| **Proteins** | Amino acids lose their amino group (**deamination**; nitrogen is excreted as ammonia, urea, or uric acid) → carbon skeletons enter glycolysis or the Krebs cycle |

- Fats yield more ATP per gram than carbohydrates because fatty acids are highly **reduced** (many C–H bonds) and produce many acetyl CoA, NADH, and FADH₂.
- Pathway intermediates are drawn off for **biosynthesis** (for example, acetyl CoA → fatty acids; Krebs intermediates → amino acids), so the cycle both breaks down and builds molecules.

### Regulation of respiration
- Respiration speeds up or slows down to match the cell's ATP needs, mainly through **allosteric enzymes** early in glycolysis and at key Krebs cycle steps.
- **High ATP** (energy plentiful) inhibits; **high ADP or AMP** (energy needed) activates. Citrate buildup also slows glycolysis. This is **feedback inhibition** applied to metabolism.

### How photosystems capture light
- A **photosystem** contains a **light-harvesting (antenna) complex** of hundreds of pigment molecules that absorb photons and pass the energy inward to a **reaction center**, where a special pair of chlorophyll a molecules loses an excited electron to a primary electron acceptor.
- A **photon** is a packet of light energy; shorter wavelengths (blue) carry more energy than longer ones (red).

??? Why do fats provide more energy per gram than carbohydrates?
: Fatty acids are more **reduced** (more C–H bonds, fewer O atoms), so oxidizing them releases more electrons to NADH and FADH₂ and produces more ATP through the ETC.

??? A person on a high-protein diet excretes more urea. Explain the connection to respiration.
: Amino acids used for energy are **deaminated**; the removed nitrogen is converted to urea for excretion, while the carbon skeletons enter glycolysis or the Krebs cycle.

??? In glucose oxidation during respiration, which molecule is oxidized and which is reduced?
: **Glucose** is oxidized (loses electrons, becomes CO₂); **O₂** is reduced (gains electrons, becomes H₂O).

## Unit 3 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 3.1 Enzymes | Enzymes; Deep dive: enzyme kinetics | Explain active-site specificity and lowering of activation energy |
| 3.2 Environmental impacts on enzyme function | Enzymes; Deep dive | Predict effects of temperature, pH, substrate and product concentration, and inhibitors |
| 3.3 Cellular energy | Energy and metabolism | Explain energy input, the laws of thermodynamics, sequential pathways, conserved pathways |
| 3.4 Photosynthesis | Photosynthesis sections; Deep dive | Light reactions make ATP and NADPH; ETC, proton gradient, ATP synthase; Calvin cycle in the stroma |
| 3.5 Cellular respiration | Cellular respiration; Deep dive | Glycolysis, pyruvate oxidation, Krebs cycle, ETC, chemiosmosis, fermentation |

### Gap fills
- **Reversible denaturation (3.2)**: some denatured enzymes **refold and regain activity** when normal conditions return (for example, after a mild pH shift is reversed). Extreme denaturation, such as boiling, is usually permanent.
- **Substrate and product concentrations (3.2)**: reaction efficiency depends on the **relative** amounts of substrate and product. Product buildup slows the net forward reaction; removing product (by the next enzyme in a pathway) keeps it running.
- **Sequential pathways (3.3)**: energy is released in **small, controlled steps**. Each reaction's product is the next reaction's reactant, so energy can be captured (in ATP, NADH) rather than lost all at once as heat.
- **Conserved pathways (3.3)**: glycolysis and oxidative phosphorylation are found in **Archaea, Bacteria, and Eukarya**, evidence of common ancestry. Glycolysis needs no oxygen and no organelles, consistent with early life in an oxygen-poor atmosphere.
- **ETCs everywhere (3.4.B.1)**: electron transport chains operate in chloroplasts (thylakoid membrane), mitochondria (inner membrane), and **across the plasma membranes of prokaryotes**, which have no organelles.

> [!note] Required vs. supplementary in Unit 3
> Per the CED's exclusion statements, **memorizing the steps of glycolysis, the Krebs cycle, and the Calvin cycle, the structures of their molecules, and the names of their enzymes is beyond the scope** of the exam. **ATP synthase** is the one enzyme you must name. The CED also excludes the **Gibbs free energy equation**. So in this guide, names such as phosphofructokinase, rubisco, 3-PGA, G3P, citrate, P680/P700, and complex I–IV, plus ΔG values, are **supplementary** depth. What's required: where each stage occurs, its inputs and outputs, how electrons flow, how the proton gradient forms and drives ATP synthase, and why fermentation regenerates NAD⁺.

### Process flowcharts
**Photosynthesis (energy flow)**
1. Light → excites electrons in chlorophyll (PSII)
2. Water is split → replaces electrons; releases O₂
3. Electrons flow through the ETC → H⁺ pumped into the thylakoid space
4. PSI re-energizes electrons → NADPH
5. H⁺ flows through ATP synthase → ATP
6. ATP + NADPH → Calvin cycle (stroma) → CO₂ fixed into sugar

**Cellular respiration (carbon and electron flow)**
1. Glucose → (glycolysis, cytosol) → pyruvate + ATP + NADH
2. Pyruvate → (matrix) → acetyl CoA + CO₂ + NADH
3. Acetyl CoA → (Krebs cycle) → CO₂ + NADH + FADH₂ + ATP
4. NADH, FADH₂ → electrons to the ETC (inner membrane) → H⁺ pumped to the intermembrane space
5. O₂ accepts electrons → water
6. H⁺ flows through ATP synthase → most of the ATP

### Connections to other units
- **ATP from Unit 3** powers active transport (Unit 2), signaling cascades (Unit 4), and translation (Unit 6).
- **Photosynthesis and respiration** drive the **carbon cycle** and **energy flow** through ecosystems (Unit 8).
- **Enzyme shape** depends on protein structure (Unit 1); mutations that change active sites alter fitness (Unit 7).

### Exam traps
- Enzymes **don't** change the energy released by a reaction or make a non-spontaneous reaction spontaneous.
- **Plants do cellular respiration too**, in their mitochondria, day and night.
- The O₂ from photosynthesis comes from **water**, not CO₂. The O₂ consumed in respiration ends up in **water**, not CO₂.
- At high temperature, rate falls because of **denaturation**, not because molecules move "too fast."
- Noncompetitive inhibition **can't** be overcome by adding more substrate.

### Original practice MCQs
??? 1. An enzyme's activity is measured at increasing substrate concentrations. The rate rises and then levels off. What explains the plateau? (A) The enzyme has denatured (B) All active sites are occupied (saturated) (C) The substrate has run out (D) The product activates the enzyme
: **(B)**. At high substrate concentration, every enzyme molecule is working at its maximum rate, so adding substrate can't increase the rate further.

??? 2. In a chloroplast, where is the H⁺ concentration highest during the light reactions? (A) Stroma (B) Thylakoid space (lumen) (C) Cytosol (D) Intermembrane space of the mitochondrion
: **(B)**. The ETC pumps H⁺ into the thylakoid space; H⁺ flows back to the stroma through ATP synthase.

??? 3. Yeast are moved from aerobic to anaerobic conditions. Which change is expected? (A) More ATP per glucose (B) Ethanol and CO₂ production increases; ATP per glucose drops (C) The Krebs cycle speeds up (D) Glycolysis stops
: **(B)**. Without O₂, the ETC stops; yeast ferment to regenerate NAD⁺, producing ethanol and CO₂, and yield only 2 ATP per glucose.

??? 4. Which statement best describes why metabolic energy is released in a series of steps? (A) It allows energy to be captured in small, usable amounts rather than lost as heat (B) It violates the second law of thermodynamics (C) It prevents enzymes from being used (D) It makes reactions endergonic
: **(A)**. Sequential pathways allow controlled transfer of energy to carriers like ATP and NADH.

??? 5. A noncompetitive inhibitor is added to an enzyme reaction. Which result is expected? (A) Vmax decreases; adding substrate does not restore it (B) Vmax is unchanged at high substrate concentration (C) The inhibitor binds the active site (D) The enzyme's primary structure changes
: **(A)**. Binding at an allosteric site changes the enzyme's shape, so fewer enzymes function no matter how much substrate is added.

# Unit 4 — Cell Communication and Cell Cycle

## Types of signaling
- **Direct contact**: gap junctions in animals, plasmodesmata in plants, and immune cells checking surface antigens.
- **Local (paracrine) signaling**: growth factors and neurotransmitters at synapses.
- **Long-distance (endocrine) signaling**: hormones carried in the blood.
- **Quorum sensing**: bacteria release signaling molecules. Once the population is dense enough, they coordinate behavior such as bioluminescence or biofilm formation.

## Signal transduction pathway
1. **Reception**: a **ligand** binds a receptor.
   - **Membrane receptors** (G protein-coupled receptors, receptor tyrosine kinases, ligand-gated ion channels) bind hydrophilic or large ligands (peptide hormones such as insulin).
   - **Intracellular receptors** bind small hydrophobic ligands that cross the membrane (steroid hormones, thyroid hormone, NO). The hormone–receptor complex often acts directly as a **transcription factor**.
2. **Transduction**: the receptor changes shape and starts a **cascade**. Kinases phosphorylate other proteins; phosphatases remove the phosphates. **Second messengers** (cAMP, Ca²⁺, IP₃) spread the signal. Each step **amplifies** it.
3. **Response**: the cell changes gene expression, enzyme activity, cytoskeleton, or secretion. It may also undergo apoptosis.

> [!example] The epinephrine pathway (the classic GPCR example)
> 1. Epinephrine binds a G protein-coupled receptor.
> 2. The G protein exchanges GDP for GTP and activates **adenylyl cyclase**.
> 3. Adenylyl cyclase converts ATP to **cAMP**.
> 4. cAMP activates **protein kinase A**.
> 5. A phosphorylation cascade activates glycogen phosphorylase.
> 6. Glycogen is broken down into glucose 1-phosphate, which supplies energy for "fight or flight."
>
> One epinephrine molecule can cause the release of millions of glucose molecules. That is **amplification**.

**Mutations in pathway proteins** cause disease. A receptor stuck in the "on" state, or a Ras protein that cannot hydrolyze GTP, signals continuously. That can drive uncontrolled division (cancer).

## Feedback

!fig ap-bio/feedback-loops.svg | Negative feedback (blood glucose) returns to a set point; positive feedback (childbirth) amplifies change. Original diagram.

- **Negative feedback** returns a variable to its set point, which keeps **homeostasis**. Examples: blood glucose (insulin lowers it, glucagon raises it); body temperature; blood osmolarity (ADH).
- **Positive feedback** amplifies a change until some end point. Examples: oxytocin during childbirth contractions; fruit ripening (ethylene); blood clotting.

> [!example] Blood glucose regulation
> 1. After a meal, blood glucose rises.
> 2. **β cells** in the pancreas release **insulin**.
> 3. Cells take up glucose (GLUT4 transporters move to the membrane), and the liver stores glucose as glycogen.
> 4. Blood glucose falls back to the set point.
>
> When glucose is low, **α cells** release **glucagon**, which stimulates glycogen breakdown. In type 1 diabetes, no insulin is made; in type 2, cells are resistant to it.

## The cell cycle

!fig ap-bio/cell-cycle.svg | The cell cycle: G1, S, G2, and M phases with the G1, G2, and M checkpoints. Original diagram.

- **Interphase** (about 90% of the cycle):
  - **G1**: growth and normal function.
  - **S**: DNA replication; each chromosome becomes two sister chromatids.
  - **G2**: preparation for division.
  - Cells that stop dividing exit to **G0** (mature neurons, for example).
- **Mitosis (M phase)**:
  - **Prophase**: chromosomes condense and the spindle forms.
  - **Prometaphase**: the nuclear envelope breaks down and kinetochores attach to the spindle.
  - **Metaphase**: chromosomes line up at the metaphase plate.
  - **Anaphase**: sister chromatids separate.
  - **Telophase**: nuclei re-form.
- **Cytokinesis** follows: a cleavage furrow in animal cells, a cell plate in plant cells.
- Mitosis produces **two genetically identical diploid cells**. Its roles are growth, tissue repair, and asexual reproduction.

## Regulation of the cell cycle
- **Checkpoints**:
  - **G1**: checks cell size, nutrients, growth factors, and DNA damage. This is the main "restriction point."
  - **G2**: checks that DNA replication is complete and the DNA is undamaged.
  - **M (spindle)**: checks that all kinetochores are attached before anaphase begins.
- **Cyclins** rise and fall in concentration and activate **cyclin-dependent kinases (Cdks)**. **MPF** (maturation-promoting factor, a cyclin–Cdk complex) pushes the cell into mitosis.
- **Tumor suppressors** brake the cycle: **p53** halts it for DNA repair or triggers apoptosis.
- **Proto-oncogenes** promote division (Ras, growth-factor receptors). Mutated into **oncogenes**, they act like a stuck accelerator.
- Cancer usually needs several mutations: oncogenes activated **and** tumor suppressors lost.
- **Apoptosis** is programmed cell death, carried out by caspase enzymes. It shapes development (separating fingers, for example).

??? Steroid hormones can act without a membrane receptor. Why?
: Steroids are small, nonpolar lipids. They diffuse through the phospholipid bilayer and bind receptors in the cytoplasm or nucleus. The hormone–receptor complex then regulates transcription.

??? A mutation makes a receptor active even without its ligand. Predict the effect on the cell.
: The pathway is always on, so the response happens continuously even with no signal. If the pathway promotes division, the cell may divide uncontrollably.

??? What is the difference between a proto-oncogene and a tumor-suppressor gene?
: A proto-oncogene normally promotes division; a gain-of-function mutation makes it an oncogene, and one mutant allele is enough to have an effect. A tumor suppressor normally inhibits division; usually *both* alleles must lose function before control is lost.

## Deep dive: signal transduction pathways
### Three stages
1. **Reception**: a **ligand** binds a receptor protein, changing its shape.
2. **Transduction**: a cascade of molecular interactions relays and **amplifies** the signal.
3. **Response**: the cell changes: gene expression, enzyme activity, cytoskeleton rearrangement, opening of channels, or apoptosis.

### Receptor types
| Receptor | Location | How it works | Example |
|---|---|---|---|
| **G protein-coupled receptor (GPCR)** | Plasma membrane | Ligand binding activates a **G protein** (GDP swapped for GTP), which activates an enzyme such as **adenylyl cyclase** | Epinephrine (adrenaline) |
| **Receptor tyrosine kinase (RTK)** | Plasma membrane | Ligand binding causes two receptors to **dimerize** and **phosphorylate** each other's tyrosines; relay proteins bind and activate | Insulin, growth factors |
| **Ligand-gated ion channel** | Plasma membrane | Ligand binding opens a channel for ions | Acetylcholine at neuromuscular junctions |
| **Intracellular receptor** | Cytoplasm or nucleus | **Hydrophobic** ligands cross the membrane; the hormone–receptor complex acts as a **transcription factor** | Steroid hormones (testosterone, estrogen), thyroid hormone |

### The epinephrine pathway (the classic example)
1. Epinephrine binds a **GPCR** on a liver cell.
2. The G protein activates **adenylyl cyclase**, which converts ATP to **cAMP** (second messenger).
3. cAMP activates **protein kinase A**.
4. A **phosphorylation cascade** activates **glycogen phosphorylase**, which breaks **glycogen into glucose-1-phosphate**.
5. Glucose is released into the blood: energy for "fight or flight."

- **Amplification**: each enzyme in the cascade activates many of the next, so one hormone molecule can release millions of glucose molecules.
- **Turning signals off**: **phosphatases** remove phosphates; **phosphodiesterase** converts cAMP to AMP; G proteins hydrolyze GTP back to GDP. Without these off-switches, a cell would stay "on."
- **Ca²⁺ and IP₃** are other second messengers: IP₃ opens channels in the ER, releasing Ca²⁺.

### When signaling goes wrong
- **Cholera toxin** keeps a G protein permanently active, so cAMP stays high and intestinal cells secrete chloride and water: severe diarrhea.
- **Ras** mutations that keep the protein locked "on" cause constant growth signaling and contribute to about 30% of cancers.
- **Type 1 diabetes**: no insulin is made. **Type 2**: cells respond poorly to insulin (receptor or pathway defects).

??? A mutation prevents a G protein from hydrolyzing GTP. Predict the effect on the cell's response to epinephrine.
: The G protein stays **permanently active**, so adenylyl cyclase keeps making cAMP and the response (glycogen breakdown) continues even after epinephrine is removed.

??? Why can steroid hormones bind intracellular receptors but peptide hormones cannot?
: Steroids are **nonpolar** and diffuse through the lipid bilayer. Peptide hormones are large and polar, so they bind receptors on the cell surface.

## Deep dive: homeostasis and feedback
- **Negative feedback** reverses a change, returning the variable to its set point:
  - **Blood glucose**: high glucose → pancreas β cells release **insulin** → cells take up glucose, liver stores glycogen → glucose falls. Low glucose → α cells release **glucagon** → liver breaks down glycogen → glucose rises.
  - **Thermoregulation**: the hypothalamus triggers sweating and vasodilation when hot, shivering and vasoconstriction when cold.
- **Positive feedback** amplifies a change toward an endpoint:
  - **Childbirth**: pressure on the cervix → **oxytocin** release → stronger contractions → more oxytocin, until birth.
  - **Blood clotting**: activated platelets release chemicals that attract more platelets.
  - **Fruit ripening**: ripening fruit releases **ethylene**, which triggers more ripening in neighboring fruit.

??? Explain why insulin and glucagon together are an example of negative feedback.
: Each hormone **opposes** the deviation that triggered it: insulin lowers high blood glucose, glucagon raises low glucose, keeping levels near a set point.

## Deep dive: mitosis and its regulation
### Phases of mitosis

!fig ap-bio/mitosis-phases.svg | The phases of mitosis in a cell with 2n = 4. Original diagram.

| Phase | Key events |
|---|---|
| **Prophase** | Chromatin condenses into visible chromosomes (sister chromatids joined at the centromere); spindle forms from centrosomes |
| **Prometaphase** | Nuclear envelope breaks down; **kinetochore** microtubules attach to chromosomes |
| **Metaphase** | Chromosomes line up at the **metaphase plate**; the spindle checkpoint verifies attachment |
| **Anaphase** | **Cohesin** is cleaved; sister chromatids separate and move to opposite poles; the cell elongates |
| **Telophase** | Nuclear envelopes re-form; chromosomes decondense |
| **Cytokinesis** | Animals: **cleavage furrow** (actin-myosin ring). Plants: **cell plate** from Golgi vesicles |

- **DNA content**: a diploid cell with 2n = 46 has 46 chromosomes throughout mitosis. DNA content doubles in **S phase** (from 2c to 4c) and halves at cytokinesis.
- **G₀**: a non-dividing state (most nerve and muscle cells).

### Cyclins and CDKs
- **Cyclin-dependent kinases (CDKs)** are always present but are only active when bound to **cyclins**, whose concentrations rise and fall through the cycle.
- **MPF** (maturation-promoting factor, a cyclin–CDK complex) peaks at the G₂/M transition and triggers mitosis; cyclin is then degraded, so MPF activity falls.
- **Checkpoints**:
  - **G₁** (the "restriction point"): is the cell big enough, are nutrients and growth factors present, is DNA undamaged?
  - **G₂**: is DNA fully and correctly replicated?
  - **M (spindle)**: are all chromosomes attached to the spindle?
- **Density-dependent inhibition** and **anchorage dependence** stop normal cells from dividing when crowded or detached. Cancer cells lose both.

### Cancer genes
- **Proto-oncogenes** promote division normally; a gain-of-function mutation makes them **oncogenes** (gas pedal stuck down). Example: *ras*.
- **Tumor suppressor genes** inhibit division or trigger repair; loss-of-function mutations remove the brakes. Example: **p53** ("guardian of the genome"), which activates p21 to halt the cycle at G₁ and can trigger **apoptosis**.
- Cancer usually needs **several** mutations (multistep model).
- **Apoptosis**: programmed cell death through **caspases**; important in development (separating fingers) and in eliminating damaged cells.

??? A graph shows MPF activity spiking just before each mitosis. Explain the relationship between cyclin and MPF activity.
: Cyclin accumulates during interphase and binds CDK, forming active MPF, which triggers mitosis. During anaphase, cyclin is degraded, so MPF activity drops and the cell exits mitosis.

??? Why do cancer cells form tumors in culture while normal cells form a single layer?
: Cancer cells have lost **density-dependent inhibition**, so they keep dividing and pile up instead of stopping at contact.

## Deep dive: signaling vocabulary, chromatin packing, and cancer genes (supplementary)
### Signal types by distance
| Signal type | Distance | Example |
|---|---|---|
| **Autocrine** | Acts on the **same** cell that released it | Some immune cells stimulating their own division |
| **Juxtacrine (direct contact)** | Neighboring cells via surface molecules or gap junctions | Immune cell antigen recognition; plasmodesmata |
| **Paracrine** | Nearby cells (local regulators) | Growth factors; neurotransmitters at **synapses** |
| **Endocrine** | Distant cells via the bloodstream | Hormones such as insulin, thyroid hormone, estrogen |

- **Signal integration**: a cell receives many signals at once; overlapping pathways combine them, so the response depends on the whole set of signals, not just one.
- **Yeast mating factors** and bacterial **autoinducers** (quorum sensing) show that cell signaling evolved in single-celled organisms long before multicellularity, evidence that signaling pathways are ancient and conserved.

### From chromatin to chromosomes
- DNA wraps around **histone** proteins to form **nucleosomes** ("beads on a string"), which coil further into chromatin fibers. Packing lets about 2 meters of DNA fit into a nucleus a few micrometers across.
- Before mitosis, **condensin** proteins compact chromatin into visible chromosomes, which makes separation possible without tangling.
- Each duplicated chromosome has two **sister chromatids** joined at the **centromere**, where the **kinetochore** attaches spindle microtubules.

### Positive and negative cell-cycle regulators
| Type | Role | Example | Cancer connection |
|---|---|---|---|
| **Positive regulators** | Push the cell forward | Cyclins and CDKs | Overactive (oncogenes) → excessive division |
| **Negative regulators** | Halt the cycle | **Rb** (blocks G1 → S until growth signals arrive), **p53** (halts on DNA damage), **p21** | Lost (tumor suppressors) → no brakes |

- **Rb (retinoblastoma protein)** binds transcription factors needed for S-phase genes; when growth signals lead to Rb phosphorylation by cyclin–CDK, the factors are released and the cell enters S phase.
- **Prokaryotes** divide by **binary fission**: the circular chromosome replicates from one origin, the copies move apart as the cell elongates, and a protein ring (FtsZ, related to tubulin) helps pinch the cell in two. There's no spindle and no mitosis.

!fig ap-bio/signal-transduction.svg | Reception, transduction, and response: a cAMP pathway with amplification at each step. Original diagram.

??? A cell lacks functional Rb protein. What happens at the G1 checkpoint, and why?
: The cell enters S phase **without the normal growth signals**: Rb normally holds back the transcription factors for S-phase genes. Losing this brake promotes uncontrolled division.

??? Why is quorum sensing considered evidence that signaling pathways are evolutionarily ancient?
: Single-celled bacteria already use receptor-based signaling to coordinate group behavior, suggesting signaling mechanisms predate multicellular life.

## Unit 4 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 4.1 Cell communication | Types of signaling | Direct contact, local regulators, long-distance (hormone) signaling |
| 4.2 Introduction to signal transduction | Signal transduction pathway; Deep dive | Reception, transduction (phosphorylation cascades, amplification), response |
| 4.3 Signal transduction and changes in pathways | Deep dive: signal transduction | Predict effects of mutations or chemicals that activate or inhibit any pathway component |
| 4.4 Feedback | Feedback; Deep dive: homeostasis | Negative vs. positive feedback with examples |
| 4.5 Cell cycle | The cell cycle; Deep dive: mitosis | Interphase (G1, S, G2), mitosis, cytokinesis; G0; role of mitosis |
| 4.6 Regulation of the cell cycle | Regulation; Deep dive | Checkpoints; cyclins and CDKs; cancer and apoptosis |

### Gap fills
- **Quorum sensing (4.1)**: bacteria release signaling molecules; when population density is high enough, the signal concentration crosses a threshold and the whole population switches on genes together (bioluminescence in *Vibrio fischeri*, biofilm formation). It's local signaling used to coordinate a group.
- **Morphogens (4.1)**: signals that diffuse through embryonic tissue, forming concentration gradients that tell cells their position and fate.
- **Plant immune responses (4.1)**: infected plant cells signal neighboring cells to strengthen walls and produce antimicrobial compounds.
- **Long-distance signals (4.1)**: hormones such as human growth hormone, thyroid hormones, testosterone, and estrogen travel through the blood to distant targets.
- **Chemicals that alter pathways (4.3)**: drugs, toxins, and microbial signals can **activate or inhibit** any step. Examples: β-blockers block adrenaline receptors (lowering heart rate); SSRIs keep serotonin in synapses; cholera toxin locks G proteins on.
- **Mitosis vs. other divisions (4.5)**: mitosis supports **growth, tissue repair, and asexual reproduction**, producing genetically identical cells. Prokaryotes divide by **binary fission**, not mitosis.

> [!note] Required vs. supplementary in Unit 4
> The CED excludes knowledge of **specific cyclin–CDK pairs or growth factors**. MPF, p21, and Ras in this guide are **supplementary** examples. Required: that checkpoints exist, that cyclins and CDKs interact to drive the cycle, and that disrupting regulation can cause **cancer** or **apoptosis**.

### Signal transduction as a flowchart
1. **Ligand** (first messenger) binds a receptor's ligand-binding domain
2. Receptor **changes shape**
3. **Relay proteins** and **second messengers** (cAMP, Ca²⁺) pass the signal
4. **Kinases phosphorylate** other proteins → a cascade with **amplification**
5. **Response**: change in gene expression, enzyme activity, secretion, growth, or **apoptosis**
6. **Termination**: phosphatases, second-messenger breakdown, ligand removal

> [!key] How to predict a mutation's effect in a pathway
> Ask two questions. (1) Is the mutant component **stuck on** or **stuck off**? (2) Is it **upstream** or **downstream** of the step being tested? A component stuck "on" produces a response even without the ligand. A broken component blocks everything **downstream** of it, but adding a downstream activator (such as extra cAMP) can bypass an upstream defect.

### Connections to other units
- **Receptors are proteins** (Unit 1) embedded in membranes (Unit 2).
- **Signals change gene expression** (Unit 6): steroid hormone–receptor complexes act as transcription factors.
- **Cell-cycle errors → mutations and cancer** (Unit 6); meiosis builds on the same chromosome mechanics (Unit 5).
- **Feedback loops** regulate populations and ecosystems too (Unit 8).

### Exam traps
- Signal transduction **amplifies** a signal: one ligand can trigger thousands of responses.
- The **same ligand** can cause **different responses** in different cells, because the cells have different receptors or relay proteins.
- In negative feedback the response **reduces the original stimulus**; in positive feedback it **increases** it.
- **DNA is replicated in S phase**, not during mitosis. Chromosome number doesn't change in S phase; DNA amount doubles.

### Original practice MCQs
??? 1. A mutation makes a receptor's relay protein permanently active, even without ligand. What is the most likely effect? (A) No response ever occurs (B) The cell responds continuously, whether or not the ligand is present (C) The ligand can no longer bind (D) The receptor is degraded
: **(B)**. A component stuck "on" sends the signal downstream regardless of reception, like a permanently active Ras in many cancers.

??? 2. A cell with a defective receptor is treated with a drug that raises cAMP inside the cell. If cAMP is downstream of the receptor, what happens? (A) Still no response (B) The response is restored (C) The receptor is repaired (D) The cell undergoes mitosis
: **(B)**. Raising the second messenger bypasses the broken upstream step.

??? 3. Which is an example of positive feedback? (A) Insulin release after a meal (B) Shivering when cold (C) Oxytocin release intensifying labor contractions (D) Sweating during exercise
: **(C)**. The response (stronger contractions) increases the stimulus (more oxytocin). The others counteract a change.

??? 4. A cell has twice as much DNA as it had in G1 but the same number of chromosomes. Which stage is it in? (A) G1 (B) G2 (C) Telophase after cytokinesis (D) G0
: **(B)**. After S phase each chromosome has two sister chromatids: DNA has doubled, chromosome count hasn't.

??? 5. A drug prevents cyclin from being degraded. What is the likely effect? (A) Cells stay arrested in G1 (B) Cyclin–CDK activity stays high, disrupting the normal exit from mitosis (C) DNA replication stops (D) Apoptosis is prevented in all cells
: **(B)**. Cyclin levels must rise and **fall**; without degradation, CDK stays active and the cycle can't reset normally.

# Unit 5 — Heredity

## Meiosis and genetic diversity

!fig ap-bio/meiosis.svg | Meiosis I separates homologs; meiosis II separates sister chromatids, giving four haploid cells. Original diagram.

Meiosis produces **four haploid, genetically unique gametes** from one diploid cell. It has two divisions after **one** round of DNA replication.
- **Meiosis I** (reductional division):
  - In **prophase I**, homologous chromosomes pair up (**synapsis**) and **crossing over** occurs at chiasmata.
  - In **metaphase I**, homologous *pairs* line up, each pair oriented independently (**independent assortment**).
  - In anaphase I, **homologs** separate.
- **Meiosis II** (equational division) resembles mitosis: **sister chromatids** separate.

Sources of variation:
- **Crossing over**.
- **Independent assortment**: 2ⁿ combinations; for humans 2²³ ≈ 8.4 million.
- **Random fertilization**.
- **Nondisjunction** (failure to separate) produces aneuploidy, such as trisomy 21 or Turner syndrome (XO).

| | Mitosis | Meiosis |
|---|---|---|
| Divisions | 1 | 2 |
| Daughter cells | 2, diploid, identical | 4, haploid, unique |
| Synapsis and crossing over | No | Yes (prophase I) |
| Purpose | Growth, repair, asexual reproduction | Gametes for sexual reproduction |

## Mendelian genetics
- **Law of independent assortment**: genes on **different chromosomes** (or far apart on the same one) assort independently.
- Standard ratios:
  - Monohybrid cross Aa × Aa → 3:1 phenotype, 1:2:1 genotype.
  - Dihybrid cross AaBb × AaBb → **9:3:3:1**.
  - Test cross AaBb × aabb → 1:1:1:1.
- **Probability rules**:
  - **Multiply** for independent events ("and"): P(aabb) = ¼ × ¼ = 1/16.
  - **Add** for mutually exclusive outcomes ("or"): P(Aa) = P(A from mom and a from dad) + P(a from mom and A from dad) = ¼ + ¼ = ½.

> [!example] A three-gene cross
> AaBbCc × AaBbCc. What is the probability of offspring with genotype AABbcc?
>
> P(AA) = ¼, P(Bb) = ½, P(cc) = ¼, so the probability is ¼ × ½ × ¼ = **1/32**.

## Non-Mendelian inheritance
| Pattern | Description | Example |
|---|---|---|
| Incomplete dominance | The heterozygote is intermediate; F2 ratio 1:2:1 | Red × white snapdragons → pink |
| Codominance | Both alleles fully expressed | AB blood type; roan cattle |
| Multiple alleles | More than two alleles in the population | ABO (Iᴬ, Iᴮ, i) |
| Sex-linked (X-linked) | The gene is on the X chromosome. Males are **hemizygous**, so recessive traits show more often in males | Color blindness, hemophilia, Duchenne muscular dystrophy |
| Polygenic | Many genes add up; produces a bell-curve distribution | Height, skin color |
| Pleiotropy | One gene affects many traits | Sickle-cell disease, Marfan syndrome |
| Epistasis | One gene masks another's expression; modified ratios such as 9:3:4 | Labrador coat color |
| Linked genes | Close together on one chromosome, so inherited together unless crossing over separates them | Fruit fly body color and wing size |
| Mitochondrial / maternal | Passed only through the egg's cytoplasm | Mitochondrial myopathies |
| Environment | Phenotype depends on conditions | Hydrangea color depends on soil pH; Himalayan rabbit fur depends on temperature; PKU and diet |

## Linkage and mapping
**Recombination frequency** = (recombinant offspring / total) × 100, and **1% = 1 map unit (centimorgan)**. Genes that are farther apart recombine more often. The maximum is 50%, which looks the same as independent assortment.

> [!example] Mapping three genes
> Recombination frequencies: A–B 8%, B–C 3%, A–C 11%. What is the gene order?
>
> 8 + 3 = 11, so B is in the middle: **A—B—C**.

## Pedigrees

!fig ap-bio/pedigree-patterns.svg | Pedigree symbols with autosomal recessive and X-linked recessive examples. Original diagram.

- **Autosomal recessive**: skips generations; two unaffected parents can have an affected child; males and females are affected equally.
- **Autosomal dominant**: every affected person has an affected parent; it does not skip generations.
- **X-linked recessive**: mostly males are affected. An affected father passes the allele to *all* daughters (carriers) and to *no* sons. Carrier mothers pass it to half their sons.

## Chi-square in genetics
> [!example] Testing a 9:3:3:1 prediction
> A dihybrid cross gives 1,600 offspring: 870, 310, 300, 120. Expected counts are 900, 300, 300, 100.
>
> χ² = 900/900 + 100/300 + 0/300 + 400/100 = 1 + 0.33 + 0 + 4 = **5.33**. With df = 3, the critical value is 7.81. Since 5.33 < 7.81, **fail to reject** the null hypothesis: the data are consistent with independent assortment.

??? Two parents with type A and type B blood have a type O child. What are the parents' genotypes?
: Iᴬi and Iᴮi. The child must be ii, so each parent carries a recessive i allele.

??? A color-blind man and a carrier woman have a son. What is the probability that he is color-blind?
: 1/2. A son gets his X from his mother, and she passes the recessive allele half the time. The father's X goes only to daughters.

??? Why can recombination frequency never exceed 50%?
: When genes are very far apart, multiple crossovers make recombinant and parental gametes equally likely. That 50:50 is exactly what independent assortment gives.

## Deep dive: meiosis vs. mitosis
| Feature | Mitosis | Meiosis |
|---|---|---|
| Number of divisions | 1 | 2 |
| Daughter cells | 2, **diploid** | 4, **haploid** |
| Genetic makeup | Identical to the parent | Genetically different |
| Synapsis and crossing over | No | Yes, in **prophase I** |
| Homologs line up | Individually at the plate | As **pairs (tetrads)** at metaphase I |
| Separated in anaphase | Sister chromatids | **Homologs** (anaphase I); sister chromatids (anaphase II) |
| Role | Growth, repair, asexual reproduction | Gamete formation (sexual reproduction) |

### Sources of genetic variation
1. **Crossing over** (prophase I): homologous **non-sister chromatids** exchange segments at **chiasmata**, creating recombinant chromosomes.
2. **Independent assortment** (metaphase I): each homologous pair orients randomly, giving **2ⁿ** combinations (2²³ ≈ 8.4 million in humans).
3. **Random fertilization**: any sperm can fuse with any egg (≈ 70 trillion zygote combinations before crossing over).

### Errors in meiosis

!fig ap-bio/nondisjunction.svg | Nondisjunction in meiosis I vs. meiosis II and the gametes that result. Original diagram.

- **Nondisjunction**: homologs (meiosis I) or sister chromatids (meiosis II) fail to separate, producing **aneuploid** gametes (n + 1 or n − 1).
  - **Trisomy 21** (Down syndrome); **Klinefelter syndrome** (XXY); **Turner syndrome** (XO, the only viable monosomy).
  - Nondisjunction in **meiosis I** affects all four gametes; in **meiosis II**, only two.
- **Polyploidy** (extra full sets of chromosomes) is common in plants and can cause instant speciation.
- **Chromosomal rearrangements**: deletions, duplications, inversions, translocations (the "Philadelphia chromosome" in chronic myeloid leukemia).

??? A cell with 2n = 8 undergoes meiosis. How many chromosomes are in each daughter cell, and how many combinations are possible from independent assortment alone?
: Each daughter has **4** chromosomes. Combinations = 2⁴ = **16**.

## Deep dive: genetics problem-solving toolkit
### Probability rules
- **Product rule (AND)**: multiply probabilities of independent events. P(aa from Aa × Aa AND bb from Bb × Bb) = 1/4 × 1/4 = 1/16.
- **Sum rule (OR)**: add probabilities of mutually exclusive events. P(heterozygous from Aa × Aa) = P(Aa) + P(aA) = 1/4 + 1/4 = 1/2.
- For multi-gene crosses, **split the cross into single-gene problems**, then multiply. Faster and safer than a 16-box Punnett square.

> [!example] Trihybrid shortcut
> AaBbCc × AaBbCc. What fraction of offspring is AaBBcc?
> P(Aa) = 1/2, P(BB) = 1/4, P(cc) = 1/4. Product = **1/32**.

### Classic ratios to recognize
| Ratio | Meaning |
|---|---|
| 3 : 1 | Monohybrid cross, complete dominance (Aa × Aa) |
| 1 : 2 : 1 | Monohybrid cross, incomplete dominance or codominance (phenotypes) |
| 1 : 1 | Testcross of a heterozygote (Aa × aa) |
| 9 : 3 : 3 : 1 | Dihybrid cross, unlinked genes, complete dominance |
| 1 : 1 : 1 : 1 | Dihybrid testcross, unlinked genes (AaBb × aabb) |
| 9 : 3 : 4 | **Recessive epistasis** (e.g., Labrador coat color) |
| Mostly parental types | **Linked** genes |

### Sex linkage
- **X-linked recessive** traits (hemophilia, red-green color blindness, Duchenne muscular dystrophy) appear more in **males** (hemizygous: only one X).
- An affected male passes the allele to **all daughters** (carriers) and **no sons**.
- **X-inactivation**: in female mammals one X condenses into a **Barr body**, making females mosaics (calico cats).

### Pedigree reasoning
- **Autosomal dominant**: every affected individual has an affected parent; two affected parents can have an unaffected child.
- **X-linked recessive**: mostly males; affected sons usually have carrier mothers.
- **Mitochondrial**: passed only from the **mother** to all her children.

### Environment and phenotype
- **Phenotypic plasticity**: hydrangea flower color varies with soil pH; Himalayan rabbits have dark fur on cold extremities.
- **Polygenic** traits (height, skin color) show continuous variation and a bell-shaped distribution.
- **Pleiotropy**: one gene affects many traits (sickle-cell, Marfan syndrome).

??? A woman whose father had hemophilia marries a man without hemophilia. What is the probability their son has hemophilia?
: She's a carrier (XᴴXʰ). Sons get her X: **1/2**.

??? Two unaffected parents have an affected daughter. What's the most likely mode of inheritance?
: **Autosomal recessive**. (It can't be X-linked recessive, because her unaffected father would have to pass a recessive X.)

## Deep dive: chi-square step by step
1. State the **null hypothesis**: there's no significant difference between observed and expected (e.g., the genes assort independently with a 9:3:3:1 ratio).
2. Calculate **expected** counts from the ratio and the total.
3. Compute χ² = Σ (O − E)² ÷ E.
4. **Degrees of freedom** = number of categories − 1.
5. Compare to the **critical value** at p = 0.05.
   - χ² **> critical value**: **reject** the null; the difference is significant (something other than chance, such as linkage).
   - χ² **≤ critical value**: **fail to reject** the null.

| df | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Critical value (p = 0.05) | 3.84 | 5.99 | 7.81 | 9.49 |

> [!example] Worked chi-square
> 160 offspring of a dihybrid cross: 98, 28, 26, 8. Expected (9:3:3:1): 90, 30, 30, 10.
> χ² = (8²/90) + (2²/30) + (4²/30) + (2²/10) = 0.71 + 0.13 + 0.53 + 0.40 = **1.77**.
> df = 3, critical value 7.81. 1.77 < 7.81, so **fail to reject** the null: the data fit independent assortment.

## Deep dive: classic experiments and chromosome-level inheritance (supplementary)
### Mendel's experimental approach
- Mendel used **pea plants**: many contrasting traits, fast generations, and control over pollination (self-pollination or deliberate cross-pollination, including **reciprocal crosses** to test whether the sex of the parent mattered).
- He started from **true-breeding** lines, crossed them (P → F₁ → F₂), and counted thousands of offspring. Applying **probability** to large samples is what revealed the 3:1 and 9:3:3:1 ratios.
- **Law of segregation**: the two alleles of a gene separate into different gametes (explained by homologs separating in **meiosis I**).
- **Law of independent assortment**: alleles of different genes assort independently (explained by random orientation of homologous pairs at **metaphase I**), for genes on different chromosomes.

### The chromosomal theory of inheritance
- **Sutton and Boveri** noticed that chromosomes behave like Mendel's factors: they come in pairs, separate in meiosis, and assort independently.
- **Thomas Hunt Morgan** (fruit flies) found the white-eye mutation was inherited differently in males and females, providing the first evidence that a specific gene sits on a specific chromosome (the X).
- **Alfred Sturtevant** used recombination frequencies to build the first **genetic map**: 1% recombination = 1 map unit (centimorgan).

### Chromosome-level analysis

!fig ap-bio/photo/karyotype.jpg | A human female karyotype: 22 pairs of autosomes plus two X chromosomes, arranged by size. Source: OpenStax Biology 2e, Fig. 10.3, CC BY 4.0 (credit: National Human Genome Project/NIH).

!fig ap-bio/photo/calico-cat.jpg | A tortoiseshell cat: random X inactivation in females produces patches expressing different coat-color alleles. Source: OpenStax Biology 2e, Fig. 13.9, CC BY 4.0 (credit: Michael Bodega).
- A **karyotype** is an image of a cell's chromosomes arranged in pairs by size and banding pattern; it reveals **aneuploidy** (trisomy 21) and large structural changes.
- **Autosomes** are all chromosomes except the sex chromosomes.
- **Structural changes**: **deletion**, **duplication**, **inversion** (a segment reversed), **translocation** (a segment moved to a nonhomologous chromosome).
- **X inactivation**: in female mammals, one X in each cell condenses into a **Barr body**. Which X is inactivated is random and is maintained in that cell's descendants, producing mosaic patterns (calico cats).

### Alleles and survival
- **Wild type** is the most common phenotype in natural populations; **mutant** alleles differ from it.
- **Lethal alleles** cause death when present in the right genotype. A **recessive lethal** allele kills only homozygotes (and can produce a 2:1 rather than 3:1 ratio among survivors, because the homozygous class never appears). **Dominant lethal** alleles are rare unless they act late in life (Huntington's disease), allowing transmission before symptoms appear.

??? In a cross of two heterozygotes, offspring appear in a 2:1 ratio instead of 3:1. Propose an explanation.
: The allele is **recessive lethal**: homozygous recessive offspring die before birth, leaving heterozygotes and dominant homozygotes in a 2:1 ratio.

??? Why was Morgan's white-eye result evidence that genes are on chromosomes?
: The trait's inheritance pattern matched the inheritance of the **X chromosome** (different results in males and females), linking a specific gene to a specific chromosome.

## Unit 5 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 5.1 Meiosis | Meiosis and genetic diversity; Deep dive: meiosis vs. mitosis | Steps of meiosis I and II; compare with mitosis |
| 5.2 Meiosis and genetic diversity | Deep dive: sources of variation | Crossing over, independent assortment, fertilization; correct separation yields haploid gametes |
| 5.3 Mendelian genetics | Mendelian genetics; Deep dive: toolkit | Segregation, independent assortment, probability, chi-square |
| 5.4 Non-Mendelian genetics | Non-Mendelian inheritance; Linkage; Pedigrees | Linkage, sex linkage, pleiotropy, non-nuclear inheritance |
| 5.5 Environmental effects on phenotype | Deep dive: environment and phenotype | Phenotypic plasticity |

### Meiosis step by step (required in the 2025 CED)
| Stage | Meiosis I | Meiosis II |
|---|---|---|
| **Prophase** | Homologs pair (**synapsis**) and condense; **crossing over** at chiasmata; spindle forms | Spindle forms; sister chromatids attach to it |
| **Metaphase** | **Homologous pairs** line up at the plate (random orientation) | Individual chromosomes line up at the plate |
| **Anaphase** | **Homologs** separate; sister chromatids stay together | **Sister chromatids** separate |
| **Telophase and cytokinesis** | Two **haploid** cells, each chromosome still with two chromatids | Four **haploid** cells, genetically distinct |

### Gap fills
- **Fertilization (5.3)**: two haploid gametes fuse, restoring the diploid number and creating new allele combinations.
- **Pleiotropy (5.4)**: because one gene produces several traits, those traits are inherited **together** and don't segregate independently.
- **Non-nuclear inheritance (5.4)**: mitochondria and chloroplasts are **randomly distributed** to gametes and daughter cells, so their traits don't follow Mendelian ratios. In animals, mitochondrial DNA comes from the **egg** (maternal inheritance). Variegated leaves can result from random sorting of normal and mutant chloroplasts.
- **Phenotypic plasticity (5.5)**: one genotype can produce different phenotypes in different environments. Examples: hydrangea flower color with soil pH; temperature-dependent sex determination in some reptiles; seasonal coat color in snowshoe hares; height of genetically identical plants at different altitudes.

> [!note] Required vs. supplementary in Unit 5
> The CED excludes **details of sexual reproduction cycles** in specific plants and animals (alternation of generations, for example). Epistasis ratios such as 9:3:4 are supplementary; the required skill is recognizing when data **deviate** from Mendelian predictions (using chi-square) and proposing a reason (linkage, sex linkage, pleiotropy, non-nuclear inheritance, environmental effects).

### Connections to other units
- **Meiosis builds genetic variation**, the raw material for natural selection (Unit 7).
- **Nondisjunction** (Unit 5) connects to cell-cycle checkpoints (Unit 4).
- **Alleles are DNA sequences**; dominance often reflects whether one functional copy makes enough protein (Unit 6).
- **Chi-square** is used again for Hardy–Weinberg and behavior experiments (Units 7 and 8).

### Exam traps
- Homologous chromosomes are **not** identical; sister chromatids **are** (until crossing over).
- **Independent assortment applies only to genes on different chromosomes** (or far apart on the same one).
- "Dominant" doesn't mean "more common" or "better."
- When you **fail to reject** the null in a chi-square test, you have **not proven** it true; the data are just consistent with it.

### Original practice MCQs
??? 1. A diploid cell with 2n = 12 completes meiosis I. How many chromosomes does each resulting cell have, and how many chromatids per chromosome? (A) 12; one (B) 6; two (C) 6; one (D) 12; two
: **(B)**. Homologs separate in meiosis I, so each cell has 6 chromosomes, each still made of two sister chromatids.

??? 2. In a cross of two heterozygous tall plants (Tt × Tt), 160 offspring are produced. How many are expected to be short? (A) 20 (B) 40 (C) 80 (D) 120
: **(B)**. 1/4 are tt: 160 × 1/4 = 40.

??? 3. A trait passes from mothers to all their offspring but never from fathers. The most likely explanation is that the trait is: (A) Autosomal dominant (B) X-linked recessive (C) Determined by mitochondrial DNA (D) Y-linked
: **(C)**. Mitochondria are inherited through the egg.

??? 4. Genetically identical Himalayan rabbits raised in cold conditions develop darker fur than those raised warm. This shows: (A) Pleiotropy (B) Phenotypic plasticity (C) Linkage (D) Nondisjunction
: **(B)**. The environment changes gene expression (a temperature-sensitive pigment enzyme), producing different phenotypes from one genotype.

??? 5. A dihybrid testcross produces 45% AB, 45% ab, 5% Ab, 5% aB. What best explains these results? (A) Independent assortment (B) The genes are linked, about 10 map units apart (C) The genes are on different chromosomes (D) Nondisjunction occurred
: **(B)**. Mostly parental types means linkage; recombinants = 5% + 5% = 10%, so 10 map units.

# Unit 6 — Gene Expression and Regulation

## DNA structure and replication
- **Griffith** (transformation), **Avery–MacLeod–McCarty** (the transforming principle is DNA), and **Hershey–Chase** (radioactive ³²P from phage DNA entered bacteria; ³⁵S from protein did not) showed that DNA is the genetic material.
- Prokaryotes have a circular chromosome plus **plasmids**. Eukaryotes have linear chromosomes wrapped around **histones**. Loosely packed **euchromatin** is active; tightly packed **heterochromatin** is mostly silent.
- Replication is **semiconservative** (Meselson–Stahl): each new double helix has one old strand and one new strand.

Replication enzymes:
- **Helicase** unwinds the helix and **topoisomerase** relieves the twisting strain ahead of it.
- **Primase** lays down RNA primers.
- **DNA polymerase III** (in prokaryotes) adds nucleotides **only to the 3′ end**, so new DNA grows **5′→3′**.
- The **leading strand** is made continuously. The **lagging strand** is made as **Okazaki fragments**; DNA polymerase I replaces the primers with DNA and **ligase** seals the gaps.
- **Telomeres** cap linear chromosomes. **Telomerase** extends them in stem cells and germ cells.

## Transcription (DNA → RNA)

!fig ap-bio/central-dogma.svg | From gene to protein: transcription, RNA processing, and translation in eukaryotes vs. prokaryotes. Original diagram.

- **RNA polymerase** binds the **promoter** (in eukaryotes, with transcription factors at the TATA box) and reads the **template (antisense) strand** 3′→5′.
- mRNA is built 5′→3′. Its sequence matches the **coding (sense) strand**, with U in place of T.

Eukaryotic **RNA processing** (in the nucleus):
- A **5′ GTP cap** and a **3′ poly-A tail** protect the mRNA from degradation and help it leave the nucleus and attach to the ribosome.
- **Splicing**: the **spliceosome** removes **introns** and joins **exons**.
- **Alternative splicing** lets one gene encode several proteins.

## Translation (mRNA → protein)

!fig ap-bio/translation.svg | Translation at the ribosome: E, P, and A sites, codon–anticodon pairing, and termination. Original diagram.

- **Codons** are triplets. There are 64: 61 code for amino acids and 3 are stops (UAA, UAG, UGA). The start codon is **AUG** (methionine).
- The code is **redundant**: several codons per amino acid, with the wobble position third. It is nearly **universal**, which is evidence of common ancestry.
- tRNA **anticodons** pair with codons. **Aminoacyl-tRNA synthetases** attach the correct amino acid to each tRNA.

Steps of translation:
1. **Initiation**: the small subunit binds the mRNA, the initiator tRNA (Met) pairs with AUG, and the large subunit joins.
2. **Elongation**: each tRNA enters the **A site**; a peptide bond forms (rRNA catalyzes it); the ribosome translocates, moving the tRNA to the **P site** and then the **E site**.
3. **Termination**: a release factor binds the stop codon and the chain is freed.

In prokaryotes, transcription and translation happen **together** in the cytoplasm.

## Regulation of gene expression
**Prokaryotes: operons**
- **lac operon** (inducible, for a catabolic pathway): the repressor normally binds the **operator**. **Allolactose** binds the repressor and removes it, so the genes are transcribed. When glucose is low, cAMP–CAP binds near the promoter and strongly increases transcription. Result: the genes are on only when lactose is present and glucose is absent.
- **trp operon** (repressible, for an anabolic pathway): the repressor is inactive alone. **Tryptophan** acts as a **corepressor**: it activates the repressor, which shuts off the operon when trp is plentiful.

**Eukaryotes**
- **Chromatin**: histone **acetylation** loosens chromatin and turns genes on; **DNA methylation** usually silences them. These changes are **epigenetic**: heritable but with no change in DNA sequence.
- **Transcription factors** bind promoters; **enhancers** can be distant and bind activators that loop the DNA toward the promoter.
- **Coordinated control**: genes with the same response elements are switched on together.
- **Post-transcriptional control**: alternative splicing; **microRNA/siRNA** degrade mRNA or block its translation; differences in mRNA lifespan.
- **Post-translational control**: protein folding, cleavage, phosphorylation, ubiquitin-tagged degradation.
- **Cell differentiation**: every cell has the same genome but expresses different genes because of different combinations of transcription factors.

## Mutations
| Type | Effect |
|---|---|
| **Silent** | A new codon for the same amino acid; usually no effect |
| **Missense** | A different amino acid. Effect ranges from none to severe (sickle cell: Glu→Val) |
| **Nonsense** | A premature stop codon; truncated protein, usually nonfunctional |
| **Frameshift** (insertion or deletion not a multiple of 3) | Changes every downstream codon; usually devastating |

Mutations arise from replication errors, mutagens (UV makes thymine dimers; chemicals; radiation), and transposons. They are the **ultimate source of new alleles**. In bacteria, **horizontal gene transfer** (transformation, transduction, conjugation) spreads genes such as antibiotic resistance. Viruses mutate fast; RNA viruses lack proofreading.

## Biotechnology

!fig ap-bio/photo/gel.jpg | (a) DNA fragments from seven samples on a gel, stained and viewed under UV light; (b) a researcher reviewing DNA profiles. Source: OpenStax Biology 2e, Fig. 17.4, CC BY 4.0 (credit: a: James Jacob, Tompkins Cortland Community College b: International Rice Research Institute).

!fig ap-bio/pcr-gel.svg | PCR amplifies DNA; gel electrophoresis separates fragments by size. Original diagram.

- **Gel electrophoresis**: DNA is negatively charged and runs toward the **+ electrode**. Smaller fragments run farther.
- **PCR**: denature (95 °C), anneal primers (about 55 °C), extend with heat-stable Taq polymerase (72 °C). Each cycle **doubles** the target, so 2ⁿ copies after n cycles.
- **Restriction enzymes** cut at specific palindromic sites and leave sticky ends. **Ligase** joins fragments, which makes recombinant DNA.
- **Bacterial transformation**: a plasmid carries the gene of interest plus an antibiotic-resistance marker. Plating on the antibiotic selects for transformed cells.
- **DNA sequencing**, **CRISPR-Cas9** gene editing, and gene cloning.

> [!example] Reading a gel
> A plasmid cut with EcoRI gives bands of 3 kb and 2 kb. Uncut, it would run as one (circular) form.
>
> The plasmid is 5 kb and has **two** EcoRI sites. A circle cut at n sites gives n fragments.

> [!warn] Pitfall: template strand versus mRNA
> The mRNA is **complementary to the template strand** and has the **same sequence as the coding strand** (with U for T). Check the 5′/3′ labels: codons are read 5′→3′ on the mRNA.

??? A lac operon mutant has a repressor that cannot bind allolactose. What happens when lactose is present?
: The repressor stays on the operator, so the lac genes are never transcribed. The operon is permanently off.

??? Why does a deletion of three nucleotides often do less harm than a deletion of one?
: Deleting three removes one amino acid but keeps the reading frame. Deleting one shifts the frame, so every codon downstream changes and a premature stop codon usually appears.

??? Every cell in your body has the same DNA. How can liver cells and neurons be different?
: Differential gene expression. Each cell type has a different set of transcription factors and different chromatin states, so it transcribes a different subset of genes.

## Deep dive: DNA replication machinery
| Enzyme or protein | Role |
|---|---|
| **Helicase** | Unwinds the double helix at the replication fork by breaking hydrogen bonds |
| **Single-strand binding proteins** | Keep separated strands from re-pairing |
| **Topoisomerase** | Relieves supercoiling ahead of the fork by breaking and rejoining DNA |
| **Primase** | Makes short **RNA primers** |
| **DNA polymerase III** | Adds nucleotides to the **3′ end** of a primer; synthesizes **5′ → 3′** |
| **DNA polymerase I** | Removes RNA primers and replaces them with DNA |
| **DNA ligase** | Joins **Okazaki fragments** by forming phosphodiester bonds |

- **Leading strand**: synthesized **continuously** toward the fork.
- **Lagging strand**: synthesized **discontinuously** away from the fork in Okazaki fragments, because polymerase can only add to the 3′ end.
- **Semiconservative replication**: each new DNA molecule has one old and one new strand (**Meselson–Stahl** experiment with ¹⁵N and ¹⁴N: after one generation, all DNA was hybrid density; after two, half hybrid and half light).
- **Proofreading**: DNA polymerase checks each nucleotide; **mismatch repair** and **nucleotide excision repair** fix remaining errors (excision repair fixes UV-induced thymine dimers).
- **Telomeres**: repetitive DNA at chromosome ends that shortens with each replication; **telomerase** extends them in germ cells, stem cells, and many cancer cells.
- **Prokaryotes**: one circular chromosome, one origin of replication. **Eukaryotes**: linear chromosomes, many origins.

## Deep dive: from gene to protein in eukaryotes
### Transcription
- **Initiation**: **transcription factors** bind the **promoter** (including the **TATA box**), recruiting **RNA polymerase II**.
- **Elongation**: RNA polymerase reads the **template (antisense) strand** 3′ → 5′, building mRNA **5′ → 3′**. The mRNA matches the **coding (sense) strand**, with U for T.
- **Termination**: in eukaryotes, polymerase continues past a polyadenylation signal, and the pre-mRNA is cut.

### RNA processing (eukaryotes only)
- **5′ cap** (modified guanine): protects from degradation and helps ribosomes attach.
- **Poly-A tail** (50–250 adenines at the 3′ end): stability and export.
- **Splicing**: **spliceosomes** (snRNPs) remove **introns** and join **exons**.
- **Alternative splicing**: different exon combinations make **different proteins from one gene**, which explains how humans make far more proteins than their ~20,000 genes.

### Translation
- **mRNA codons** (triplets) are read 5′ → 3′; **64 codons** code for 20 amino acids plus stop signals. The code is **redundant** (several codons per amino acid) but **unambiguous**, and nearly **universal** (evidence of common ancestry).
- **Start codon**: **AUG** (methionine). **Stop codons**: UAA, UAG, UGA (bound by release factors, not tRNA).
- **tRNA**: carries a specific amino acid; its **anticodon** pairs with the codon. **Aminoacyl-tRNA synthetases** attach the correct amino acid (using ATP).
- **Ribosome sites**: **A** (aminoacyl: new tRNA arrives), **P** (peptidyl: holds the growing chain), **E** (exit).
- Stages: **initiation** (small subunit + mRNA + initiator tRNA, then large subunit), **elongation** (codon recognition, peptide bond formation by rRNA, translocation), **termination**.
- **Prokaryotes**: transcription and translation are **coupled** (no nucleus, no processing); polyribosomes are common.

> [!example] Reading the genetic code
> Template strand: 3′-TAC GGA TTT ACT-5′
> mRNA: 5′-AUG CCU AAA UGA-3′
> Protein: Met–Pro–Lys–stop.

### Mutation types and effects
| Mutation | Effect | Example consequence |
|---|---|---|
| **Silent** | A base change yields the same amino acid (code redundancy) | No change in protein |
| **Missense** | One amino acid changes | Sickle-cell disease |
| **Nonsense** | Codon becomes a **stop** | Truncated, usually nonfunctional protein |
| **Frameshift** | Insertion or deletion not in multiples of 3 | Every downstream codon changes; often a premature stop |

- **Mutagens**: UV light (thymine dimers), X-rays, chemicals.
- Mutations are the **ultimate source of new alleles** and genetic variation.
- **Horizontal gene transfer** in prokaryotes: **transformation** (taking up DNA from the environment), **transduction** (viruses carry DNA), **conjugation** (direct transfer through a pilus, often plasmids carrying antibiotic resistance).

??? A deletion of three nucleotides occurs in the middle of a gene. Why is this usually less harmful than a deletion of one nucleotide?
: Deleting **three** nucleotides removes one amino acid but keeps the **reading frame**. Deleting one causes a **frameshift**, changing every downstream codon.

??? Explain how one gene can produce different proteins in different tissues.
: **Alternative splicing**: different combinations of exons are kept in the mature mRNA, producing different polypeptides.

## Deep dive: regulating gene expression
### Prokaryotes: operons

!fig ap-bio/lac-operon.svg | The lac operon with and without lactose: the repressor blocks transcription until allolactose inactivates it. Original diagram.

| Feature | **lac operon** (inducible) | **trp operon** (repressible) |
|---|---|---|
| Pathway | Catabolic (breaks down lactose) | Anabolic (makes tryptophan) |
| Default state | **Off**: the repressor binds the operator | **On**: the repressor is inactive |
| Signal | **Allolactose** binds and **inactivates** the repressor, turning genes on | **Tryptophan** (corepressor) binds and **activates** the repressor, turning genes off |
| Logic | Make enzymes only when the food is present | Stop making a product when there's enough |

- **Positive control of lac**: when glucose is low, **cAMP** rises and binds **CAP**, which helps RNA polymerase bind the promoter. Lac genes are strongly expressed only when **lactose is present AND glucose is absent**.

### Eukaryotes: many control points

!fig ap-bio/gene-regulation-euk.svg | Enhancers, activators, and chromatin state control eukaryotic transcription. Original diagram.

1. **Chromatin structure**:
   - **Histone acetylation** loosens chromatin, **increasing** transcription.
   - **DNA methylation** (cytosines) usually **silences** genes. Methylation patterns can be inherited: **epigenetics** (genomic imprinting, X-inactivation).
2. **Transcription initiation**:
   - **General transcription factors** and **specific transcription factors** (activators and repressors).
   - Activators bind **enhancers** (distal control elements), which may be far away; DNA bends so activators contact the promoter complex.
   - **Combinatorial control**: each cell type has its own set of activators, so the same genome produces different cell types (**cell differentiation**).
3. **RNA processing**: alternative splicing.
4. **mRNA degradation**: lifespan varies; **microRNAs (miRNAs)** and **siRNAs** bind complementary mRNA to block translation or trigger degradation (**RNA interference**).
5. **Translation**: initiation factors can be regulated.
6. **Protein processing and degradation**: cleavage, chemical modification, and **ubiquitin**-tagging for destruction by **proteasomes**.

### Development
- **Differential gene expression** drives cell specialization; all cells (except gametes and some immune cells) have the **same genome**.
- **Homeotic (Hox) genes** control body plan; mutations can put legs where antennae should be (*Drosophila*).
- **Morphogen gradients** (such as bicoid in fruit flies) set up the head–tail axis.
- **Induction**: signals from one group of cells change the gene expression of others.

??? E. coli is grown with both glucose and lactose. Is the lac operon highly expressed? Explain.
: **No** (only low levels). Lactose inactivates the repressor, but glucose keeps cAMP low, so **CAP** doesn't bind and RNA polymerase binds the promoter weakly.

??? A drug inhibits histone deacetylases. Predict the effect on gene expression.
: Histones stay **acetylated**, chromatin remains loose, and transcription of affected genes **increases**.

## Deep dive: biotechnology techniques
| Technique | What it does | Key details |
|---|---|---|
| **PCR** | Amplifies a DNA segment millions of times | Cycles: **denature** (~95 °C), **anneal** primers (~55–65 °C), **extend** with **Taq polymerase** (~72 °C). Doubles each cycle: 2ⁿ copies |
| **Gel electrophoresis** | Separates DNA by **size** | DNA is **negative** (phosphates), so it moves toward the **positive** electrode; **smaller fragments travel farther** |
| **Restriction enzymes** | Cut DNA at specific sequences | Often leave **sticky ends**; used to make recombinant DNA |
| **Bacterial transformation** | Inserts a plasmid into bacteria | Plasmid carries the gene plus an **antibiotic-resistance marker** for selection |
| **DNA sequencing** | Reads the base order | Sanger (dideoxy) and next-generation sequencing |
| **CRISPR-Cas9** | Edits genes | A guide RNA directs Cas9 to cut a specific sequence; the cell's repair inserts or disables genes |
| **Gene expression analysis** | Measures mRNA | RT-PCR, microarrays, RNA-seq |

- **Applications**: genetic testing, DNA fingerprinting (STR analysis in forensics and paternity), **GMOs** (Bt corn, golden rice), insulin production by bacteria, gene therapy.

> [!example] Reading a gel
> A suspect's DNA fingerprint matches crime-scene DNA if **all bands** line up at the same positions. A child's bands must each come from either the mother or the father.

??? After 10 cycles of PCR starting from one DNA molecule, about how many copies exist?
: 2¹⁰ = **1,024** copies.

??? Why do smaller DNA fragments move farther through an agarose gel?
: Smaller fragments slip through the pores of the gel matrix more easily, so they travel farther toward the positive electrode in the same time.

## Deep dive: how we learned DNA is the genetic material (supplementary)
| Experiment | What was done | Conclusion |
|---|---|---|
| **Griffith (1928)** | Heat-killed virulent pneumonia bacteria mixed with live harmless bacteria killed mice; live virulent bacteria were recovered | A "transforming principle" from dead cells changed harmless cells: **transformation** |
| **Avery, MacLeod, McCarty (1944)** | Destroyed protein, RNA, or DNA in the extract; only destroying DNA prevented transformation | The transforming principle is **DNA** |
| **Hershey–Chase (1952)** | Labeled phage protein with ³⁵S and DNA with ³²P; infected bacteria; separated phage coats from cells | Only ³²P (DNA) entered the cells: **DNA is the genetic material** |
| **Chargaff's rules** | Measured base composition across species | %A = %T and %G = %C; composition varies by species |
| **Franklin and Wilkins** | X-ray diffraction of DNA | Helical structure with a regular repeat |
| **Watson and Crick (1953)** | Built a model using the data above | Antiparallel double helix with complementary base pairing |
| **Meselson–Stahl (1958)** | Grew bacteria on ¹⁵N, then ¹⁴N; separated DNA by density | Replication is **semiconservative** |

> [!example] Chargaff calculation
> A DNA sample is 22% thymine. A = T = 22%, so A + T = 44%, leaving 56% for G + C. **G = C = 28%**.

### DNA repair (connects to mutations and cancer)
- **Proofreading**: DNA polymerase removes a mismatched nucleotide immediately.
- **Mismatch repair**: enzymes fix errors that escaped proofreading (defects cause some hereditary colon cancers).
- **Nucleotide excision repair**: a damaged segment, such as a **thymine dimer** from UV light, is cut out and replaced (defects cause **xeroderma pigmentosum**, extreme UV sensitivity).
- **Spontaneous mutations** arise from replication errors; **induced mutations** come from mutagens (radiation, chemicals).

### Gene regulation after transcription
- **Untranslated regions (UTRs)** at the 5′ and 3′ ends of mRNA contain sequences that regulatory proteins and microRNAs bind, controlling mRNA stability and translation.
- **microRNAs** load into a protein complex (**RISC**) that binds complementary mRNA and blocks translation or causes degradation.
- **Polysomes**: many ribosomes translate one mRNA at once, producing many copies of a protein quickly.
- **Cancer and gene regulation**: cancers can result from changes at any control point: methylation that silences tumor suppressors, amplified oncogenes, or miRNAs that are over- or under-expressed.

### Genome-scale biotechnology (purposes only)
- **DNA microarrays** and **RNA-seq** measure the expression of thousands of genes at once, comparing, for example, tumor and normal cells.
- **Single nucleotide polymorphisms (SNPs)** are single-base differences between individuals; they serve as **genetic markers** for disease risk and ancestry.
- **Whole-genome sequencing** reads an organism's entire DNA; **genomics** compares genomes, while **proteomics** studies the full set of proteins a cell makes.
- **Pharmacogenomics** uses a person's genotype to choose drugs and doses.

!fig ap-bio/replication-fork.svg | The replication fork: leading strand made continuously, lagging strand made in Okazaki fragments. Original diagram.

??? A DNA sample is 35% guanine. What percentage is adenine?
: G = C = 35%, so G + C = 70%; A + T = 30%, and **A = 15%**.

??? Why did Hershey and Chase use ³²P and ³⁵S?
: Phosphorus is in DNA but not most proteins; sulfur is in protein but not DNA. Tracking each label showed which molecule entered the bacteria.

## Unit 6 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 6.1 DNA and RNA structure | Nucleic acids (Unit 1); DNA structure and replication | Prokaryotic vs. eukaryotic chromosomes; plasmids; conserved base pairing |
| 6.2 Replication | DNA structure and replication; Deep dive: machinery | 5′ → 3′ synthesis; semiconservative; roles of helicase, topoisomerase, DNA polymerase, ligase; leading and lagging strands |
| 6.3 Transcription and RNA processing | Transcription; Deep dive | mRNA, tRNA, rRNA roles; template strand read 3′ → 5′; cap, tail, splicing |
| 6.4 Translation | Translation; Deep dive | Initiation, elongation, termination; codon chart; coupled in prokaryotes; retroviruses |
| 6.5 Regulation of gene expression | Regulation; Deep dive: regulating gene expression | Regulatory sequences; constitutive vs. inducible genes; epigenetics; operons |
| 6.6 Gene expression and cell specialization | Deep dive: regulating gene expression | Transcription factors, promoters, enhancers, repressors, small RNAs; differential expression |
| 6.7 Mutations | Mutations; Deep dive: mutation types | Effects of mutations; causes; chromosome-number errors; horizontal transfer |
| 6.8 Biotechnology | Biotechnology; Deep dive: techniques | Purpose of electrophoresis, PCR, bacterial transformation, sequencing |

### Gap fills
- **Genomes (6.1)**: prokaryotes usually have **circular** chromosomes; eukaryotes have multiple **linear** chromosomes. Both can carry **plasmids** (small, extra-chromosomal circular DNA), which often carry antibiotic-resistance genes. Some viruses store genetic information in **RNA**.
- **Retroviruses (6.4)**: information flows **RNA → DNA**. **Reverse transcriptase** copies the viral RNA genome into DNA, which **integrates into the host genome** and is then transcribed and translated (HIV is the classic example). This is the main exception to the usual direction of the central dogma.
- **Constitutive vs. inducible genes (6.5)**: **constitutive** genes are always expressed (housekeeping genes such as those for glycolysis enzymes); **inducible** genes are turned on in response to a signal (the lac operon).
- **Coordinated regulation in eukaryotes (6.5)**: genes with the **same regulatory sequences** respond to the same transcription factor, even when they're on different chromosomes (for example, genes responding to a steroid hormone).
- **Enhancers (6.6)**: can be **upstream or downstream** of the transcription start site, sometimes thousands of bases away.
- **Negative regulators (6.6)**: repressor proteins bind DNA and **block transcription**.
- **Chromosome-number errors (6.7)**: nondisjunction causes **aneuploidy** (trisomy 21); errors in whole sets cause **polyploidy** (triploidy), common in plants. Changes in chromosome **structure** (deletions, duplications, translocations) can also change phenotype.
- **Viral recombination (6.7)**: when two viruses infect the same cell, their genetic material can recombine, producing new strains (one reason new influenza strains appear).

> [!note] Required vs. supplementary in Unit 6
> For replication, the CED says **the names of steps and enzymes are beyond the scope, except DNA polymerase, ligase, RNA polymerase, helicase, and topoisomerase**. Primase, single-strand binding proteins, DNA polymerase I and III, and the A/P/E sites are **supplementary**. For biotechnology, you need each technique's **purpose and interpretation** (reading a gel, why PCR amplifies DNA), not the **details** of each technique, which the CED excludes.

### The central dogma and its exceptions
| Flow | Enzyme | Where |
|---|---|---|
| DNA → DNA (replication) | DNA polymerase | Nucleus (eukaryotes); cytoplasm (prokaryotes) |
| DNA → RNA (transcription) | RNA polymerase | Nucleus; cytoplasm in prokaryotes |
| RNA → protein (translation) | Ribosome (rRNA catalyzes peptide bonds) | Cytoplasm; rough ER |
| RNA → DNA (reverse transcription) | Reverse transcriptase | Retrovirus-infected cells |

### Connections to other units
- **Mutations → new alleles → natural selection** (Unit 7).
- **Transcription factors are often activated by signal transduction** (Unit 4).
- **Plasmid transfer of resistance genes** explains rapid evolution of antibiotic resistance (Unit 7).
- **Gene regulation responds to the environment**, producing phenotypic plasticity (Unit 5).

### Exam traps
- The mRNA sequence matches the **coding (non-template) strand**, with U for T, and is **complementary** to the template.
- **Every cell has the same DNA**; cells differ because of **which genes are expressed**.
- **Introns are removed from mRNA**, not from DNA.
- A **silent** mutation changes the DNA but not the amino acid; it's still a mutation.
- Smaller DNA fragments travel **farther** on a gel.

### Original practice MCQs
??? 1. A DNA template strand reads 3′-TAC CGA AAT-5′. What is the mRNA? (A) 5′-AUG GCU UUA-3′ (B) 5′-ATG GCT TTA-3′ (C) 3′-AUG GCU UUA-5′ (D) 5′-UAC CGA AAU-3′
: **(A)**. mRNA is complementary and antiparallel to the template, built 5′ → 3′, with U in place of T.

??? 2. A drug blocks reverse transcriptase. Which would it most directly affect? (A) Translation in human cells (B) Replication of a retrovirus such as HIV (C) Transcription of bacterial genes (D) DNA replication in human cells
: **(B)**. Only retroviruses depend on copying RNA into DNA.

??? 3. Muscle and nerve cells in the same person produce different proteins because they have: (A) Different genes (B) Different combinations of active transcription factors (C) Different genetic codes (D) Different numbers of chromosomes
: **(B)**. Same genome, different gene expression.

??? 4. Which mutation is most likely to have the largest effect on a protein? (A) A substitution in the third base of a codon (B) An insertion of one nucleotide near the start of the coding sequence (C) A substitution in an intron (D) A deletion of three nucleotides near the end of the gene
: **(B)**. A frameshift near the start changes nearly every downstream codon.

??? 5. A bacterium acquires a plasmid carrying an antibiotic-resistance gene from another species. This is: (A) Mutation (B) Horizontal gene transfer (C) Meiosis (D) Transcription
: **(B)**. Transfer between organisms other than parent to offspring, such as conjugation.

# Unit 7 — Natural Selection

## Natural selection
Darwin's logic:
1. Individuals in a population **vary**.
2. Some of that variation is **heritable**.
3. More offspring are produced than can survive, so they compete.
4. Individuals whose traits suit the environment survive and reproduce more, which is **differential reproductive success**.
5. The frequency of favorable alleles therefore rises over generations.

Selection acts on **phenotypes**, and populations evolve, not individuals. **Fitness** means reproductive success: how many offspring survive to reproduce.

**Artificial selection** (dog breeds, crops) shows the same mechanism under human control. The environment, both biotic and abiotic, is what does the selecting. When the environment changes, the "best" phenotype changes: the peppered moth, antibiotic resistance, Galápagos finch beaks in drought years.

## Modes of selection

!fig ap-bio/selection-modes.svg | Directional, stabilizing, and disruptive selection. Original diagram.

- **Directional**: one extreme is favored, so the mean shifts (giraffe necks, pesticide resistance).
- **Stabilizing**: intermediate values are favored, so variation shrinks (human birth weight).
- **Disruptive**: both extremes are favored and the middle is selected against. This can lead to speciation.
- **Sexual selection**: traits that improve mating success (peacock tails). This often leads to sexual dimorphism.
- **Balancing selection** maintains variation. **Heterozygote advantage**: sickle-cell carriers resist malaria. **Frequency-dependent selection**: rare phenotypes are favored.

## Other mechanisms of evolution
- **Genetic drift** is random change in allele frequency. It is strongest in **small populations**.
- **Gene flow (migration)** moves alleles between populations and makes them more alike.
- **Mutation** is the source of new alleles. It is slow but essential.
- **Nonrandom mating**, such as inbreeding or assortative mating, changes genotype frequencies.

## Hardy–Weinberg equilibrium

!fig ap-bio/hardy-weinberg.svg | Hardy–Weinberg equations, conditions, and a worked example. Original diagram.

A population is **not evolving** only if all five conditions hold:
1. No mutation.
2. Random mating.
3. No natural selection.
4. An extremely large population (no drift).
5. No gene flow.

If observed genotype frequencies differ from p², 2pq, and q², the population is evolving.

> [!example] Hardy–Weinberg calculation
> In a population, 9% have a recessive phenotype. Find the allele and genotype frequencies.
>
> q² = 0.09, so q = 0.3 and p = 0.7.
> - Homozygous dominant: p² = 0.49.
> - Heterozygous: 2pq = **0.42**.
> - Homozygous recessive: q² = 0.09.
>
> Check: 0.49 + 0.42 + 0.09 = 1.

> [!warn] Pitfall: start from q²
> Always start from **q²**, the homozygous recessive frequency, which is the only genotype you can see directly. Never take the dominant phenotype frequency as p²; it includes the heterozygotes.

## Evidence for evolution

!fig ap-bio/phylogeny-evidence.svg | Homologous forelimbs: the same bones modified for different functions. Original diagram.

- **Fossil record**: transitional forms (Tiktaalik, whale ancestors); dating by strata and radiometric decay.
- **Homologous structures**: the same ancestral structure, different function (the vertebrate forelimb). These show **divergent** evolution.
- **Analogous structures**: similar function, different origin (bird and insect wings). These show **convergent** evolution and are *not* evidence of close relatedness.
- **Vestigial structures**: whale pelvis, human appendix.
- **Embryology**: pharyngeal pouches and tails in all vertebrate embryos.
- **Molecular evidence**: DNA and protein sequence similarity, the universal genetic code, shared conserved genes (Hox, ribosomal RNA), and shared features such as membranes and ATP.
- **Biogeography**: island species resemble those on the nearest mainland.
- **Direct observation**: antibiotic resistance, HIV drug resistance, the Grants' finch studies.

## Phylogeny

!fig ap-bio/cladogram.svg | A vertebrate cladogram with shared derived characters. Original diagram.

- In **cladograms and phylogenetic trees**, nodes are common ancestors, the **root** is the oldest ancestor, and **sister taxa** share an immediate common ancestor.
- An **outgroup** lacks the shared derived characters. A **shared derived character** defines a clade.
- **Parsimony**: the simplest tree, with the fewest evolutionary changes, is preferred.
- **Molecular data** usually outrank morphology. More sequence differences mean more distant relatives.
- A **clade** (monophyletic group) is an ancestor plus *all* of its descendants.

> [!example] Building a tree from shared characters
> Traits:
> - Lamprey: vertebrae.
> - Frog: vertebrae, four limbs.
> - Lizard: vertebrae, four limbs, amniotic egg.
> - Rat: vertebrae, four limbs, amniotic egg, hair.
>
> Each new trait marks a branch point: the lamprey (outgroup) branches first, then the frog, then the lizard, then the rat.

## Speciation

!fig ap-bio/speciation.svg | Allopatric vs. sympatric speciation, and reproductive barriers. Original diagram.

- **Biological species concept**: organisms that can interbreed and produce **fertile, viable offspring**.
- **Sympatric speciation**: happens in the same place, through polyploidy (common in plants), habitat differentiation, or sexual selection.
- **Prezygotic barriers** act before fertilization: habitat, temporal, behavioral, mechanical, gametic isolation.
- **Postzygotic barriers** act after fertilization: reduced hybrid viability, reduced hybrid fertility (the mule), hybrid breakdown.
- **Tempo of speciation**:
  - **Gradualism**: slow, steady change.
  - **Punctuated equilibrium**: long stable periods broken by rapid change.
- **Adaptive radiation**: many species arise quickly to fill empty niches (Darwin's finches, mammals after the dinosaurs).
- **Extinction**: mass extinctions open niches. The current rate of extinction is elevated by human activity.

## Origin of life
1. The early Earth's atmosphere was reducing.
2. **Miller–Urey** showed that organic monomers (amino acids) form spontaneously under early-Earth conditions.
3. Monomers polymerized, perhaps on clay or at hydrothermal vents.
4. **Protocells** formed when lipids self-assembled into vesicles.
5. **The RNA world hypothesis**: RNA came first, because it can both store information and catalyze reactions as **ribozymes**.

??? Why can't natural selection create a perfectly adapted organism?
: Selection can act only on existing variation. Adaptations are compromises between competing needs, environments change, and evolution is constrained by history (structures are modified from older ones).

??? Bird wings and bat wings: homologous or analogous?
: As *forelimbs* they are homologous (the same tetrapod bones). As *wings* they are analogous, because flight evolved independently in each lineage.

??? Why is genetic drift a bigger concern for endangered species?
: Small populations lose alleles randomly. Genetic diversity falls and harmful alleles can become fixed, which reduces the population's ability to adapt.

## Deep dive: evolution in depth
### Natural selection: the logic
1. **Variation** exists among individuals in a population.
2. Some variation is **heritable**.
3. More offspring are produced than can survive (**overproduction**, competition).
4. Individuals with traits better suited to the environment survive and reproduce more (**differential reproductive success**).
5. Over generations, the frequency of favorable heritable traits **increases** in the population.

> [!warn] Common misconceptions on FRQs
> - **Individuals don't evolve; populations do**. Individuals are selected, but allele frequencies change in populations.
> - Organisms don't develop traits **because they need them**. Mutations arise **randomly**; selection acts on existing variation.
> - "Fitness" means **reproductive success**, not strength or speed.
> - Antibiotics don't cause resistance mutations; they **select** for bacteria that already had them.

### Modes of selection, illustrated
| Mode | What's favored | Effect on the distribution | Example |
|---|---|---|---|
| **Directional** | One extreme | Shifts the curve | Peppered moths during industrial pollution; antibiotic resistance |
| **Stabilizing** | Intermediate phenotypes | Narrows the curve | Human birth weight |
| **Disruptive** | Both extremes | Splits into two peaks | Seedcracker finches with large or small beaks |
| **Sexual selection** | Traits that improve mating success | Can produce **sexual dimorphism** | Peacock tails |

- **Artificial selection**: humans choose traits (dog breeds, crops from wild mustard).

### Hardy–Weinberg in depth
- Conditions: **no mutation**, **random mating**, **no natural selection**, **very large population** (no drift), **no gene flow**.
- p + q = 1 (allele frequencies). p² + 2pq + q² = 1 (genotype frequencies).
- **Start with q²** (the frequency of the recessive phenotype), take the square root to get q, then p = 1 − q.

> [!example] Hardy–Weinberg calculation
> In a population of 1,000 cats, 90 have white fur (recessive, ww).
> q² = 90/1,000 = 0.09, so q = 0.3 and p = 0.7.
> Heterozygotes: 2pq = 2(0.7)(0.3) = 0.42, or **420 cats**.
> Homozygous dominant: p² = 0.49, or **490 cats**.

- If observed genotype frequencies differ significantly from expected (use chi-square), at least one condition is violated: the population is **evolving**.

### Genetic drift
- Random changes in allele frequencies, strongest in **small populations**.
- **Bottleneck effect**: a disaster drastically reduces population size (northern elephant seals, cheetahs), cutting genetic diversity.
- **Founder effect**: a few individuals colonize a new area (high polydactyly rates in the Amish).
- Drift can fix harmful alleles or eliminate beneficial ones, and it **reduces variation**.

### Speciation
- **Allopatric speciation**: geographic isolation (a river, a mountain range), then divergence by selection and drift.
- **Reproductive barriers**:
  - **Prezygotic**: habitat, temporal (breeding seasons), behavioral (courtship), mechanical (incompatible structures), gametic (sperm can't fertilize the egg).
- **Tempo**: **gradualism** vs. **punctuated equilibrium** (long stasis, then rapid change).
- **Adaptive radiation**: rapid diversification into many niches (Darwin's finches, Hawaiian honeycreepers, mammals after the dinosaurs).

### Phylogenetic trees and cladograms
- **Nodes** represent common ancestors; **sister taxa** share an immediate common ancestor.
- Trees are built from **shared derived characters** (synapomorphies), and increasingly from **molecular data** (DNA and protein sequences). More shared sequence means a more recent common ancestor.
- **Outgroup**: a lineage that diverged before the group studied; it helps determine which traits are ancestral.
- Rotating branches around a node doesn't change relationships.

??? Use a phylogenetic tree principle to explain why humans and chimps share more DNA sequence than humans and mice.
: Humans and chimps share a **more recent common ancestor**, so there has been less time for mutations to accumulate independently in each lineage.

??? A population of 200 beetles has allele frequencies p = 0.6 and q = 0.4. If 50 beetles of genotype aa migrate in, which Hardy–Weinberg condition is violated?
: **No gene flow** (migration). The influx of aa individuals changes allele frequencies.

### Evidence for evolution, organized
| Type | Example |
|---|---|
| **Fossil record** | Transitional fossils (*Tiktaalik*, whale ancestors with legs); radiometric dating |
| **Comparative anatomy** | **Homologous structures** (vertebrate forelimbs), **vestigial structures** (human appendix, whale pelvis) |
| **Embryology** | Pharyngeal pouches and tails in vertebrate embryos |
| **Molecular biology** | Universal genetic code; shared genes (cytochrome c); sequence comparisons |
| **Biogeography** | Island species resemble nearby mainland species (Galápagos finches) |
| **Direct observation** | Antibiotic resistance; beak changes in finches during droughts |

## Deep dive: the origin of life
- Earth formed about **4.6 billion years ago**; the earliest fossil evidence of life (stromatolites) is about **3.5 billion years old**.
- **Miller–Urey experiment** (1953): electric sparks in a mix of gases thought to resemble the early atmosphere produced **amino acids**, supporting abiotic synthesis of organic molecules.
- **RNA world hypothesis**: RNA was the first genetic material because it can **store information** and **catalyze reactions** (ribozymes).
- **Protocells**: lipid vesicles that self-assemble and can enclose molecules.
- **Endosymbiosis** led to eukaryotes (mitochondria from aerobic bacteria; chloroplasts from cyanobacteria).

## Deep dive: population genetics vocabulary and sexual selection (supplementary)
- **Gene pool**: all the alleles in a population. **Microevolution** is a change in allele frequencies within a population; **macroevolution** is large-scale change above the species level (new groups, mass extinctions).
- **Modern synthesis**: the merger of Darwinian natural selection with Mendelian genetics, explaining evolution as changes in allele frequencies.
- **Relative fitness**: an individual's reproductive contribution compared with others in the population. Selection acts on **relative**, not absolute, success.
- **Heritability** describes how much of the variation in a trait among individuals in a population is due to genetic differences; only heritable variation responds to selection.
- **Inbreeding depression**: mating between relatives increases homozygosity, exposing harmful recessive alleles and reducing fitness (a concern for small, isolated populations such as Florida panthers).
- **Geographic variation**: allele frequencies differ among populations in different places, sometimes forming a **cline** (gradual change along a geographic gradient).

### Sexual selection

!fig ap-bio/photo/sexual-dimorphism.jpg | Sexual dimorphism in (a) peafowl, (b) Argiope spiders (the female is larger), and (c) wood ducks. Source: OpenStax Biology 2e, Fig. 19.10, CC BY 4.0 (credit “spiders”: modification of work by “Sanba38”/Wikimedia Commons; credit “duck”: modification of work by Kevin Cole).
- **Intrasexual selection**: competition **within** one sex for mates (male elk fighting with antlers).
- **Intersexual selection**: one sex **chooses** mates of the other based on traits (peahens choosing males with elaborate tails).
- The **good genes hypothesis** proposes that elaborate traits are **honest signals** of genetic quality: only healthy individuals can afford costly displays (the **handicap principle**).

### Speciation outcomes and reinforcement
- **Hybrid zones** form where diverging populations meet and interbreed. Outcomes:
  - **Reinforcement**: hybrids are less fit, so selection strengthens prezygotic barriers and the species diverge further.
  - **Fusion**: barriers weaken and the populations merge back into one.
  - **Stability**: hybrids continue to form at the zone.
- **Polyploidy** can produce instant speciation in plants: **autopolyploids** have extra sets from one species; **allopolyploids** result from hybridization of two species (wheat).

### Reading trees more carefully

!fig ap-bio/photo/analogous-wings.jpg | Analogous structures: bat (a), bird (b), and honeybee (c) wings serve the same function, but the insect wing has a different structure and origin. Source: OpenStax Biology 2e, Fig. 20.8, CC BY 4.0 (credit a: modification of work by U.S. DOI BLM; credit b: modification of work by Steve Hillebrand, USFWS; credit c: modification of work by Jon Sullivan).
- **Shared ancestral characters** are present in the common ancestor of the whole group (backbones in mammals): they don't help sort relationships within the group. **Shared derived characters** arose within the group (hair in mammals) and define clades.
- **Homologous** traits come from common ancestry; **analogous** traits arise by convergent evolution. Only homologous traits should be used to build trees.
- **Taxonomy** ranks organisms in nested groups (domain, kingdom, phylum, class, order, family, genus, species). **Binomial nomenclature** gives each species a two-part name (*Homo sapiens*). Ranks are human conventions; only clades reflect evolutionary history.
- A tree is a **hypothesis**: new data (especially DNA sequences) can change it.
- A **polytomy** is a node with more than two branches, meaning the relationships aren't yet resolved.
- **Horizontal gene transfer** among prokaryotes (and endosymbiosis) means the early "tree of life" is better described as a **web** at its base.

??? Peahens choose males with the most eyespots. Which form of selection is this, and why might the trait be an honest signal?
: **Intersexual selection** (mate choice). Large, elaborate tails are costly to grow and carry, so only healthy, well-fed males can maintain them, signaling good genes.

??? Why can't shared ancestral characters distinguish relationships within a clade?
: Every member inherited them from the common ancestor, so they don't separate subgroups; only **shared derived** characters identify which members share a more recent ancestor.

## Unit 7 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 7.1 Introduction to natural selection | Natural selection; Deep dive: the logic | Competition and differential survival; fitness = reproductive success; fluctuating environments |
| 7.2 Natural selection | Modes of selection | Selection acts on phenotypes; molecular variation increases survival across environments |
| 7.3 Artificial selection | Modes table | Humans change variation in other species |
| 7.4 Population genetics | Other mechanisms; Genetic drift | Mutation, drift (bottleneck, founder), migration; allele-frequency change = evolution |
| 7.5 Hardy–Weinberg equilibrium | Hardy–Weinberg sections | Five conditions; calculations |
| 7.6 Evidence of evolution | Evidence for evolution | Fossils, morphology, molecules, biogeography |
| 7.7 Common ancestry | Evidence; gap fills below | Shared features of all eukaryotes |
| 7.8 Continuing evolution | Gap fills below | Ongoing evolution: genomes, fossils, resistance, emerging diseases |
| 7.9 Phylogeny | Phylogeny; Deep dive: trees | Trees vs. cladograms; nodes; outgroups; trees as hypotheses |
| 7.10 Speciation | Speciation; Deep dive | Isolation, BSC, tempo, divergent and convergent evolution, barriers |
| 7.11 Variations in populations | Gap fills below | Genetic diversity and response to environmental change |
| 7.12 Origins of life on Earth | Origin of life; Deep dive | Geological evidence; RNA world |

### Gap fills
- **Molecular variation (7.2.B)**: populations with more **kinds** of molecules can survive in more environments. Examples:
  - Different **phospholipid** compositions keep membranes fluid at different temperatures.
  - Multiple **chlorophyll** types and accessory pigments absorb more wavelengths.
  - Different **hemoglobin** variants (fetal hemoglobin binds O₂ more tightly than adult; high-altitude populations).
  - **Antifreeze proteins** in polar fish.
  - **MHC** proteins in vertebrates recognize more pathogens.
- **Fluctuating environments (7.1.B.2)**: when conditions change, the trait that's favored can change too (finch beak size shifted during droughts and wet years), so evolution's direction and rate vary.
- **Common ancestry of eukaryotes (7.7)**: all eukaryotes share **membrane-bound organelles**, **linear chromosomes**, and **genes containing introns**. Universal features of all life (DNA/RNA, the genetic code, ribosomes, core metabolic pathways) point to a single origin.
- **Continuing evolution (7.8)**: evolution is ongoing.
  - **Genomic changes** over time.
  - **Continuous change in the fossil record**.
  - **Resistance** to antibiotics, pesticides, herbicides, and chemotherapy drugs.
  - **Pathogens** that evolve and cause **emerging diseases** (new influenza strains, coronaviruses).
- **Trees vs. cladograms (7.9.A.2)**: **phylogenetic trees** can show the **amount of change over time**, calibrated by fossils or a **molecular clock** (branch lengths matter). **Cladograms** show only branching order, with no time scale or amount of difference. Both are **hypotheses**, revised as new evidence appears.
- **Divergent vs. convergent evolution (7.10.B)**: divergent evolution produces diversity from a common ancestor (adaptive radiation of *Anolis* lizards on Caribbean islands); convergent evolution produces **similar traits in unrelated groups** under similar pressures (wings in birds and bats; streamlined bodies in sharks and dolphins).
- **Variation and survival (7.11)**: genetic diversity lets a population respond to environmental change. Low diversity (cheetahs; clonal crops like bananas and the 1840s Irish potatoes) makes populations vulnerable to disease and change.
- **Origin of life evidence (7.12)**:
  - **Geological evidence**: Earth formed about **4.6 billion years ago**; early Earth was too hostile for life until about **3.9 billion years ago**; the earliest fossils (stromatolites) date to about **3.5 billion years ago**.
  - **RNA world assumptions**: (1) genetic continuity was first maintained by **replication of RNA**; (2) DNA and proteins came later; (3) RNA **catalyzed** reactions (ribozymes) as well as storing information.

### Hardy–Weinberg conditions (memory aid: no Mutation, Random mating, No selection, Large population, No migration)
If any condition is violated, allele frequencies can change: the population is **evolving**.

### Connections to other units
- **Mutations (Unit 6) and meiosis (Unit 5)** create the variation selection acts on.
- **Endosymbiosis (Unit 2)** and **conserved pathways (Unit 3)** are evidence of common ancestry.
- **Heterozygote advantage** and **adaptations** reappear in Unit 8.

### Exam traps
- **Individuals don't evolve**; populations do.
- Mutations are **random**; the environment selects among variants that already exist.
- **Hardy–Weinberg is a null model**: real populations almost never meet all five conditions.
- **Genetic drift is random** and strongest in small populations; it isn't adaptive.
- Two species that look alike may not be closely related (**convergence**); use molecular data.

### Original practice MCQs
??? 1. In a population, the frequency of a recessive phenotype is 0.25. Assuming Hardy–Weinberg equilibrium, what fraction of the population is heterozygous? (A) 0.25 (B) 0.50 (C) 0.75 (D) 0.125
: **(B)**. q² = 0.25 → q = 0.5, p = 0.5; 2pq = 0.5.

??? 2. A pesticide is sprayed on a field each year, and the proportion of resistant insects rises over time. What best explains this? (A) The pesticide caused resistance mutations (B) Resistant insects already present survived and reproduced more (C) Insects learned to avoid the pesticide (D) Genetic drift
: **(B)**. Selection acts on existing variation; the pesticide doesn't cause the mutations.

??? 3. Which feature would be found in a cladogram but not reveal time since divergence? (A) Branch lengths scaled to a molecular clock (B) Branching order of lineages (C) Fossil dates on each node (D) The amount of genetic change
: **(B)**. Cladograms show only branching order (relationships).

??? 4. Sharks (fish) and dolphins (mammals) both have streamlined bodies and fins. This is best explained by: (A) Common ancestry of the fins (B) Convergent evolution (C) Genetic drift (D) Divergent evolution
: **(B)**. Similar selective pressures in water produced similar adaptations in unrelated lineages.

??? 5. A hurricane kills most of a lizard population at random; the survivors' allele frequencies differ from the original. This is: (A) Natural selection (B) Bottleneck effect (C) Gene flow (D) Founder effect
: **(B)**. A random catastrophe drastically reduced population size.

# Unit 8 — Ecology

## Responses to the environment
- **Behavior**:
  - Innate behavior: **taxis** (directed movement) and **kinesis** (random movement that changes with conditions).
- **Timing**: **photoperiodism** (flowering) and **circadian rhythms**.
- **Thermoregulation**:
  - **Endotherms** generate metabolic heat. Their metabolic rate is high, and a small endotherm loses heat faster because of its higher SA:V.
  - **Ectotherms** rely on their surroundings.

## Energy flow

!fig ap-bio/energy-pyramid.svg | Energy pyramid: roughly 10% of energy passes from each trophic level to the next. Original diagram.

- **Producers (autotrophs)** capture energy by photosynthesis or **chemosynthesis**. Chemosynthetic bacteria at deep-sea vents oxidize H₂S.
- Consumers come at successive trophic levels; **decomposers** (detritivores, fungi, bacteria) recycle nutrients.
- **10% rule**: only about 10% of the energy at one trophic level is stored as biomass at the next. The rest is lost as **heat** through respiration or is never eaten or absorbed. This limits food chains to about 4–5 levels.
- **GPP** is total photosynthesis. **NPP = GPP − R**: the energy available to consumers.
- **Biomagnification**: persistent toxins (DDT, mercury) concentrate at higher trophic levels.

> [!example] Energy calculation
> Grass captures 20,000 kJ. About how much energy reaches a hawk that is a tertiary consumer?
>
> 20,000 → 2,000 (grasshopper) → 200 (mouse) → **20 kJ** (hawk).

## Biogeochemical cycles

!fig ap-bio/carbon-cycle.svg | The carbon cycle. Original diagram.

!fig ap-bio/nitrogen-cycle.svg | The nitrogen cycle: fixation, nitrification, assimilation, ammonification, and denitrification. Original diagram.

- **Carbon**: photosynthesis removes CO₂; respiration, decomposition, and combustion return it. Fossil fuels are carbon stored long-term. Rising CO₂ drives climate change and ocean acidification.
- **Nitrogen**:
  - **Fixation**: N₂ → NH₃ by *Rhizobium* in legume root nodules, by cyanobacteria, and by lightning.
  - **Nitrification**: NH₄⁺ → NO₂⁻ → NO₃⁻.
  - **Assimilation**: plants take up nitrate.
  - **Ammonification**: decomposers release NH₄⁺.
  - **Denitrification**: NO₃⁻ → N₂, by anaerobic bacteria.
- **Phosphorus**: there is **no atmospheric phase**. Rocks weather into soil and water, then pass to organisms and sediments. It is often the limiting nutrient in fresh water. Fertilizer runoff causes **eutrophication**: algal blooms, then decomposition by bacteria, then **hypoxia** and fish kills.
- **Water**: evaporation, transpiration, condensation, precipitation, runoff, groundwater.

## Population ecology

!fig ap-bio/survivorship.svg | Type I, II, and III survivorship curves. Original diagram.

- **Logistic growth**: dN/dt = r_max·N·(K − N)/K, an S-shaped curve. Growth slows near the **carrying capacity K**. Growth is fastest at N = K/2.
- **Density-dependent factors** have stronger effects at high density: competition, predation, disease, waste buildup.
- **K-selected** species have few offspring with large investment and live near K (elephants, humans).
- **Survivorship curves**:
  - Type I: high survival until old age (humans).
  - Type II: constant mortality (birds).
  - Type III: high early mortality (oysters, plants).

> [!example] Logistic growth rate
> r_max = 0.1 per year, N = 400, K = 1,000. Find the growth rate.
>
> dN/dt = 0.1 × 400 × (600/1000) = **24 individuals per year**.

## Community ecology

!fig ap-bio/food-web.svg | A grassland food web: arrows show the direction of energy flow. Original diagram.

| Interaction | Effect on species A / B | Example |
|---|---|---|
| Competition | − / − | Two species of barnacle |
| Predation / herbivory | + / − | Lynx and hare |
| Parasitism | + / − | Tapeworm |
| Mutualism | + / + | Mycorrhizae; pollinators |
| Commensalism | + / 0 | Barnacles on whales |

- **Competitive exclusion principle**: two species cannot share an identical niche indefinitely.
  - **Resource partitioning** divides the niche, which can lead to **character displacement**.
  - A species' **fundamental niche** is what it could use; its **realized niche** is what it actually uses.
- **Simpson's diversity index**: D = 1 − Σ(n/N)². Higher D means more diversity, which reflects both richness and evenness.
- **Keystone species** have an effect far larger than their abundance suggests (sea otters keep sea urchins in check, which protects kelp forests). **Trophic cascades** follow when they are removed.
- **Ecological succession** (primary vs. secondary): see the deep dive below.
- **Defenses**: camouflage, aposematic (warning) coloration, **Batesian mimicry** (a harmless species copies a harmful one), **Müllerian mimicry** (two harmful species converge on the same signal).

## Ecosystem disruption
- **Biodiversity**: more diverse ecosystems are more resilient to disturbance.
- **Human impacts**: habitat loss and fragmentation, overharvesting, pollution, climate change, and ocean acidification (which harms calcifying organisms).
- **Adaptations and change**: rapid environmental change can outpace a population's ability to adapt, and extinction may follow.

??? Why do food chains rarely exceed five trophic levels?
: About 90% of the energy is lost at each transfer, mainly as heat from respiration. After 4–5 levels there is too little energy left to support another population.

??? A lake receives fertilizer runoff. Explain the chain of events that leads to fish deaths.
: Extra N and P cause an algal bloom. The algae die and are decomposed by aerobic bacteria. Their respiration uses up the dissolved O₂, and the resulting hypoxia suffocates the fish.

??? Is predation density-dependent or density-independent? Explain.
: Density-dependent. Predators encounter and catch prey more often, and their own numbers grow, when prey density is high, so mortality rises with density.

## Deep dive: population growth models

!fig ap-bio/population-growth.svg | Exponential (J-shaped) vs. logistic (S-shaped) growth; logistic growth levels off at carrying capacity K. Original diagram.

- **Exponential growth**: dN/dt = r_max·N. A **J-shaped** curve with unlimited resources (bacteria in fresh media; invasive species).
- **Density-dependent** factors (their effect intensifies with crowding): competition, predation, disease, waste accumulation.
- **Density-independent** factors (affect a population regardless of size): weather, fire, floods.
- **r-selected** species: many small offspring, little care, early maturity (insects, weeds). **K-selected** species: few large offspring, much care, populations near K (elephants, humans).
- **Survivorship curves**: Type I (most die old: humans), Type II (constant death rate: some birds), Type III (most die young: oysters, plants).

> [!example] Population growth calculation
> A population of 500 rabbits has r = 0.2 per month and K = 1,000. Find dN/dt.
> dN/dt = 0.2 × 500 × (1,000 − 500)/1,000 = **50 rabbits per month**.

??? Why does a logistic growth curve level off?
: As N approaches K, **density-dependent factors** (limited food, space, more disease) reduce birth rates and raise death rates until births equal deaths.

## Deep dive: community interactions and ecosystem energetics

!fig ap-bio/photo/primary-succession.jpg | Primary succession on lava in Hawaii: succulent plants are the pioneer species. Source: OpenStax Biology 2e, Fig. 45.32, CC BY 4.0 (credit: Forest and Kim Starr).
### Species interactions
| Interaction | Effect on species 1 / 2 | Example |
|---|---|---|
| **Competition** | − / − | Two bird species eating the same seeds |
| **Predation** | + / − | Lynx and hare (population cycles) |
| **Herbivory** | + / − | Deer eating shrubs |
| **Parasitism** | + / − | Tapeworms in mammals |
| **Mutualism** | + / + | Pollinators and flowers; mycorrhizae and roots |
| **Commensalism** | + / 0 | Barnacles on whales |

- **Competitive exclusion principle**: two species can't occupy the same **niche** indefinitely; one outcompetes the other (Gause's paramecium experiments). Coexistence happens through **resource partitioning** (anoles using different perches) and **character displacement**.
- **Fundamental niche** (where a species could live) vs. **realized niche** (where it actually lives, given competition).
- **Keystone species** have an outsized effect relative to their abundance: sea otters eat urchins, protecting kelp forests; removing *Pisaster* sea stars reduced tidepool diversity.
- **Trophic cascades**: wolves reintroduced to Yellowstone reduced elk browsing, allowing willows and aspens to recover.
- **Simpson's diversity index**: D = 1 − Σ(n/N)². Higher values mean greater diversity (both **richness** and **evenness** count).
- **Ecological succession**:
  - **Primary**: starts on bare rock (after a volcano or glacier); pioneer species such as **lichens and mosses** build soil.
  - **Secondary**: starts where soil remains (after a fire or abandoned farm); faster.

### Energy budgets
- **Gross primary productivity (GPP)**: total energy fixed by photosynthesis.
- **Net primary productivity (NPP)** = GPP − energy used in **plant respiration**. NPP is the energy available to consumers.
- Only about **10%** of energy passes to the next trophic level; the rest is lost as **heat** from respiration or never consumed or digested. That's why food chains rarely exceed 4–5 levels, and why **eating lower on the food chain** feeds more people.
- **Biomagnification**: fat-soluble toxins (DDT, mercury) become more concentrated at each trophic level, so top predators (eagles, tuna) carry the highest levels.

> [!example] NPP from a light/dark bottle experiment
> Initial dissolved O₂ = 8.0 mg/L. After 24 hours: light bottle 9.5 mg/L, dark bottle 6.5 mg/L.
> - Respiration = 8.0 − 6.5 = **1.5** mg O₂/L/day.
> - NPP = 9.5 − 8.0 = **1.5**.
> - GPP = NPP + respiration = **3.0**.

### Biogeochemical cycles, in depth
- **Carbon**: photosynthesis removes CO₂; respiration, decomposition, and **burning fossil fuels** release it. Fossil fuel burning and deforestation drive rising atmospheric CO₂ and **climate change**; oceans absorb CO₂, causing **ocean acidification**.
- **Nitrogen**: N₂ makes up 78% of air but is unusable by most organisms.
  - **Nitrogen fixation** (N₂ → NH₃) by bacteria such as *Rhizobium* in legume root nodules, and by lightning.
  - **Nitrification** (NH₄⁺ → NO₂⁻ → NO₃⁻) by soil bacteria.
  - **Assimilation** by plants (nitrogen goes into amino acids and nucleotides).
  - **Ammonification** (decomposers return NH₄⁺).
  - **Denitrification** (NO₃⁻ → N₂).
- **Phosphorus**: **no atmospheric component**; it cycles from rocks (weathering) to soil, organisms, and sediments. Needed for DNA, ATP, and phospholipids.
- **Eutrophication**: fertilizer runoff (N and P) causes **algal blooms**; when the algae die, decomposers use up O₂, creating **dead zones** (hypoxia) and fish kills.

### Disruptions to ecosystems
- **Invasive species** (zebra mussels, kudzu, cane toads) spread without natural predators and outcompete natives.
- **Habitat loss** is the leading cause of extinction.
- **Human impacts**: climate change, pollution, overharvesting.
- **Biodiversity** increases ecosystem **resilience**: diverse ecosystems recover faster from disturbance.
- **Genetic diversity** within a population increases its ability to survive environmental change (contrast: the Irish potato famine, where genetically identical crops were all susceptible).

??? A farmer applies excess nitrogen fertilizer near a lake. Describe the sequence that could lead to a fish kill.
: Runoff adds nitrogen, so **algae bloom**. When the algae die, **decomposers** break them down using up dissolved **O₂**. The water becomes hypoxic and fish suffocate.

??? Explain why a top predator might have very high mercury levels even though the water has only trace amounts.
: **Biomagnification**: mercury isn't excreted and accumulates in tissue. Each trophic level eats many organisms from the level below, concentrating the toxin up the food chain.

??? Using the 10% rule, how much energy reaches tertiary consumers from 50,000 kcal of producers?
: 50,000 → 5,000 → 500 → **50 kcal**.

## Deep dive: plant and animal responses (behavior and timing)

!fig ap-bio/photo/imprinting.jpg | Ducklings following their mother: imprinting, a form of learned behavior. Source: OpenStax Biology 2e, Fig. 45.39, CC BY 4.0 (credit: modification of work by Mark Harkin).
- **Tropisms**: **phototropism** (auxin accumulates on the shaded side, elongating those cells so the shoot bends toward light), **gravitropism**, **thigmotropism**.
- **Photoperiodism**: flowering responds to night length via **phytochrome** (short-day plants flower when nights are long).
- **Animal behavior**:
  - **Innate** behavior: **fixed action patterns** (stickleback aggression to red), **kinesis** (random movement change), **taxis** (directed movement toward or away from a stimulus).
  - **Learned** behavior: **imprinting**, **classical** and **operant conditioning**, **habituation**.
  - **Communication**: visual, auditory, chemical (**pheromones**), tactile (the honeybee **waggle dance**).
- **Cooperative behavior** increases fitness: **altruism** via kin selection (worker bees).
- **Circadian rhythms**: about 24-hour internal clocks.
- **Ectotherms** (body temperature set by the environment; less food needed) vs. **endotherms** (metabolic heat; more food, more activity in cold).
- **Metabolic rate** per gram is higher in smaller endotherms (larger surface area to volume ratio loses heat faster).

??? A shrew and an elephant are both endotherms. Which needs more food per gram of body mass, and why?
: The **shrew**. Its higher surface-area-to-volume ratio loses heat faster, so it has a higher mass-specific metabolic rate.

## Deep dive: population studies, life histories, and community patterns (supplementary)
### Measuring populations
- **Quadrat sampling**: count organisms in randomly placed squares, then scale up (for plants and slow-moving animals).
- **Mark-recapture**: capture and mark M individuals; later capture n individuals, of which m are marked. Estimated population size **N = (M × n) ÷ m**. It assumes marked individuals mix randomly and marks aren't lost.

> [!example] Mark-recapture estimate
> 40 fish are tagged and released. Later 50 are caught, and 8 are tagged. N = (40 × 50) ÷ 8 = **250 fish**.

- **Dispersion patterns**: **clumped** (around resources or in social groups; most common), **uniform** (territorial behavior or chemical competition), **random** (no strong interactions).
- **Age structure diagrams**: a wide base means rapid future growth; a column shape means stable; a narrow base means decline. Human populations with many young people will keep growing for decades even if birth rates fall.
- **Life tables** record survival and reproduction at each age; they produce **survivorship curves** (Types I, II, III).

### Life history strategies
- **Semelparity**: reproduce once, then die (Pacific salmon, many annual plants), usually when survival to breed again is unlikely.
- **Iteroparity**: reproduce repeatedly over a lifetime (most mammals, trees).
- **Trade-offs**: energy spent on reproduction can't go to growth or survival, so organisms balance offspring number against parental investment (connect to r- and K-selection).

### Community patterns

!fig ap-bio/photo/coral-reef.jpg | Corals are the foundation species of reef ecosystems. Source: OpenStax Biology 2e, Fig. 45.28, CC BY 4.0 (credit: Jim E. Maragos, USFWS).

!fig ap-bio/photo/keystone-seastar.jpg | The sea star Pisaster ochraceus is a keystone species: removing it lets mussels take over the rocky shore. Source: OpenStax Biology 2e, Fig. 45.30, CC BY 4.0 (credit: Jerry Kirkhart).

!fig ap-bio/photo/batesian-mimicry.jpg | Batesian mimicry: a harmless robber fly (b) resembles a stinging bumblebee (a). Source: OpenStax Biology 2e, Fig. 45.22, CC BY 4.0 (credit a, b: modification of work by Cory Zanker).
- **Species richness** is the number of species; **relative abundance** is how evenly individuals are spread among them. Simpson's index combines both.
- **Island biogeography**: larger islands and islands closer to the mainland have more species, because they have higher immigration rates (closer) and lower extinction rates (larger, with more habitats). The same logic applies to habitat "islands" such as fragmented forests.
- **Foundation species** physically create habitat (corals, kelp); **keystone species** have effects disproportionate to their abundance (sea otters).
- **Defensive coloration and mimicry**:
  - **Aposematic (warning) coloration** advertises toxicity (poison dart frogs).
  - **Batesian mimicry**: a harmless species copies a harmful one (hoverflies resembling wasps).
  - **Müllerian mimicry**: two harmful species resemble each other, reinforcing predators' learning (monarch and viceroy butterflies are now thought to fit this pattern).
- **Disturbance and succession**: communities change after disturbances; intermediate levels of disturbance often maintain the highest diversity.

### Ecosystem productivity and climate
- **Ecological pyramids** can show energy, biomass, or numbers. **Energy pyramids are never inverted**; biomass and number pyramids sometimes are (a single tree supports many insects; phytoplankton turn over rapidly).
- **Trophic level transfer efficiency** is usually 5–20% (about 10% is the rule of thumb).
- **Greenhouse effect**: CO₂, methane, and water vapor absorb infrared radiation emitted by Earth, warming the planet. Rising CO₂ from fossil fuels and deforestation intensifies this, driving **global climate change**: warming, sea-level rise, ocean acidification, and shifts in species ranges and seasonal timing (**phenology**).

### Biodiversity: why it matters and what threatens it
- **Ecosystem services**: pollination, water purification, soil formation, climate regulation, food, and medicines (many drugs come from plant compounds).
- **Threats**: habitat loss (the largest), invasive species, overharvesting, pollution, climate change, and disease (chytrid fungus in amphibians; white-nose syndrome in bats).
- Five past **mass extinctions** (the end-Permian was the largest; the end-Cretaceous ended the non-avian dinosaurs) were each followed by **adaptive radiations**. Current extinction rates are far above the background rate.
- **Biodiversity hotspots** are regions with many **endemic species** (found nowhere else) that are also under severe threat; protecting them saves many species per area.
- **Conservation tools**: protected areas, **wildlife corridors** that connect fragmented habitats, and seed banks.

### Animal behavior: proximate vs. ultimate causes
- **Proximate causes** explain **how** a behavior happens (hormones, nerves, stimuli). **Ultimate causes** explain **why** it evolved (how it increases fitness).
- **Optimal foraging**: animals tend to maximize energy gained per unit of time and risk.
- Mating systems (monogamy, polygyny, polyandry) reflect parental care needs and sexual selection.

??? Ten turtles are tagged. A later sample of 30 turtles includes 3 tagged ones. Estimate the population size.
: N = (10 × 30) ÷ 3 = **100 turtles**.

??? Why does a small, distant island usually have fewer species than a large, nearby island?
: **Fewer immigrants** reach a distant island, and a **small** island supports smaller populations with fewer habitats, so extinction rates are higher.

??? Explain the difference between a proximate and an ultimate cause of birdsong.
: Proximate: hormones triggered by lengthening days stimulate brain regions controlling song. Ultimate: singing attracts mates and defends territory, increasing reproductive success.

## Unit 8 exam review: CED checklist, traps, and practice
### CED topic checklist
| CED topic | Where it's covered | Must be able to… |
|---|---|---|
| 8.1 Responses to the environment | Responses to the environment; Deep dive: behavior | Behavioral and physiological responses; communication types; behavior and fitness |
| 8.2 Energy flow through ecosystems | Energy flow; Biogeochemical cycles; Deep dives | Energy strategies, trophic levels, cycles, autotrophs and heterotrophs, energy availability |
| 8.3 Population ecology | Population ecology; Deep dive: growth models | Growth depends on birth rate, death rate, and population size; exponential growth |
| 8.4 Effect of density of populations | Deep dive: growth models | Carrying capacity; density-dependent vs. -independent factors; logistic growth |
| 8.5 Community ecology | Community ecology; Deep dive: interactions | Species composition and diversity (Simpson's index); interactions and their effects |
| 8.6 Biodiversity | Deep dive: disruptions; gap fills below | Diversity and resilience; keystone species |
| 8.7 Disruptions to ecosystems | Ecosystem disruption; Deep dive | Adaptations, heterozygote advantage, invasive species, human impacts, geological and climate events |

### Gap fills
- **Communication signals (8.1.B)**: visual, auditory, tactile, **electrical** (electric fish), and chemical (pheromones). Examples: predator warning calls, plant chemical signals that attract predators of herbivores, bee dances. Behaviors that increase survival and reproduction are favored by natural selection; cooperative behaviors can increase fitness of the individual or its relatives.
- **Daily activity patterns (8.1)**: **nocturnal** and **diurnal** activity reduce competition and predation or conserve water and energy.
- **Reproductive strategies and energy (8.2.A.2)**: some organisms (aphids, *Daphnia*, many plants) **reproduce asexually when resources are abundant** (fast growth) and **sexually when conditions worsen** (variation for a changing environment).
- **Thermoregulation and energy (8.2.A.1)**: endotherms use metabolic heat (more food required); ectotherms rely on the environment (less food, activity limited by temperature). Smaller endotherms have higher metabolic rates per gram.
- **Water cycle (8.2.B.4)**: reservoirs are oceans, surface water, the atmosphere, groundwater, and organisms; processes include evaporation, transpiration, condensation, precipitation, and runoff.
- **Autotrophs and heterotrophs (8.2.D)**: autotrophs capture energy from **light** (photosynthesis) or **inorganic chemicals** (chemosynthesis, such as bacteria at deep-sea vents oxidizing hydrogen sulfide). Heterotrophs (herbivores, carnivores, omnivores, decomposers, scavengers) obtain energy by breaking down organic molecules.
- **Energy availability (8.2.C)**: less energy at the base (less sunlight, fewer producers) means fewer and smaller trophic levels and smaller populations; a sudden energy change can disrupt the whole ecosystem.
- **Resilience (8.6.A)**: ecosystems with **fewer parts and less diversity** (monoculture farms) are **less resilient** to environmental change. **Keystone species, producers, and essential abiotic factors** maintain diversity.
- **Adaptation and heterozygote advantage (8.7.A)**: an **adaptation** is a genetic variation favored by selection that gives an advantage in a particular environment. **Heterozygote advantage**: heterozygotes have higher fitness than either homozygote (sickle-cell heterozygotes resist malaria).
- **Geological and meteorological events (8.7.D)**: El Niño, continental drift, meteor impacts, and volcanic eruptions change habitats and ecosystem distribution; mass extinctions open niches for **adaptive radiation**.
- **Human impacts (8.7.C)**: biomagnification, eutrophication, habitat loss and fragmentation, climate change, overharvesting, pollution, and invasive species all accelerate extinction.

> [!note] Required vs. supplementary in Unit 8
> The CED excludes knowledge of **specific behavioral or physiological mechanisms**. Names such as fixed action pattern, auxin, and phytochrome are **supplementary** examples. Required: that organisms respond to and communicate about environmental changes, and that these responses affect fitness.

### Ecology calculations at a glance
| Quantity | Formula | Example |
|---|---|---|
| Population change | dN/dt = B − D | 80 births, 30 deaths → +50 |
| Exponential growth | dN/dt = r_max N | r = 0.1, N = 200 → 20 per unit time |
| Logistic growth | dN/dt = r_max N (K − N)/K | r = 0.1, N = 200, K = 400 → 10 |
| Simpson's index | 1 − Σ(n/N)² | Species counts 5, 5, 10 (N = 20) → 1 − (0.0625 + 0.0625 + 0.25) = 0.625 |
| Energy transfer | About 10% per level | 10,000 kcal producers → 100 kcal secondary consumers |

### Connections to other units
- **Photosynthesis and respiration** (Unit 3) power energy flow and the carbon cycle.
- **Signal transduction** (Unit 4) underlies organism responses to the environment.
- **Natural selection** (Unit 7) shapes behavior, life history strategies, and adaptations.
- **Nitrogen and phosphorus** (Unit 1) build proteins, nucleic acids, ATP, and phospholipids.

### Exam traps
- **Energy flows; matter cycles.** Energy is lost as heat at each level and doesn't recycle.
- Logistic growth is **fastest at K/2**, not at K.
- **Density-independent** factors (a flood) affect a population regardless of its size.
- **A higher Simpson's index means more diversity** (it includes evenness, not just species count).
- Invasive species succeed because they **lack predators or competitors** in the new habitat.

### Original practice MCQs
??? 1. A population of 1,000 has 120 births and 70 deaths per year, with no migration. What is dN/dt? (A) 190 per year (B) 50 per year (C) −50 per year (D) 0.05 per year
: **(B)**. dN/dt = B − D = 120 − 70 = 50 individuals per year.

??? 2. Which ecosystem is likely most resilient to a new plant disease? (A) A field of a single corn variety (B) A diverse prairie with many plant species (C) A greenhouse of cloned plants (D) A tree plantation of one species
: **(B)**. Higher diversity means more species and genotypes able to survive and maintain ecosystem functions.

??? 3. Sea otters are removed from a kelp forest, and kelp disappears as urchin populations grow. Sea otters are best described as: (A) Producers (B) A keystone species (C) An invasive species (D) Decomposers
: **(B)**. Their effect is large relative to their abundance; their removal collapses the community.

??? 4. Deep-sea vent bacteria produce organic molecules using energy from hydrogen sulfide. They are: (A) Photoautotrophs (B) Chemoautotrophs (C) Decomposers (D) Heterotrophs
: **(B)**. They capture energy from inorganic chemicals (chemosynthesis).

??? 5. A population is at N = 300 with K = 600 and r_max = 0.2. What is dN/dt? (A) 60 (B) 30 (C) 120 (D) 0
: **(B)**. 0.2 × 300 × (600 − 300)/600 = 30.

# Free-response strategy

## The experimental-design FRQ, step by step
1. **Identify the variables.** The independent variable goes on the x-axis; the dependent variable goes on the y-axis.
2. **State the null hypothesis**: "There will be no difference in [DV] between [groups]."
3. **Justify the control**: what does it rule out?
4. **Predict and justify.** Tie the prediction to a mechanism: "Because ___, ___ will ___."
5. **Graph correctly**:
   - Title the graph and label axes with units.
   - Use a **linear, evenly spaced scale**.
   - Use the correct type: a line graph for continuous x values; a bar graph for categories.
   - Add error bars when asked (mean ± 2 SE).
   - Make the key clear.

## Verbs and what they demand
| Verb | What a full-credit answer does |
|---|---|
| Identify | Names the thing; no explanation required |
| Describe | Gives the characteristics or the pattern (e.g., "as X increases, Y decreases") |
| Explain | Gives **how or why**: the mechanism behind the cause and effect |
| Justify | Supports a claim with evidence or reasoning |
| Predict | States the expected outcome. The question usually asks you to justify it too |
| Calculate | Shows the work and gives **units** |
| Construct / Represent | Draws a graph, diagram, or model accurately |

> [!tip] When you can't remember the term
> Describe the mechanism in plain words. Graders award points for correct biology, not vocabulary alone. "The protein that lets water through the membrane" can still earn credit if "aquaporin" escapes you.


## What recent released FRQs ask (2023–2025 scoring guidelines)
College Board's released scoring guidelines show the same small set of tasks again and again. Recent prompts asked students to:
- **Describe a function**: the function of ribosomes, of S phase, the role of water in ATP hydrolysis, a characteristic of an active site that makes catalysis specific.
- **Identify design elements**: a control group, the independent variable, why a variable (such as an equal number of cells per dish) was held constant, the null hypothesis.
- **Predict and justify** the effect of a disruption: an ATP synthase inhibitor on the proton gradient; nondisjunction on chromosome copy number; removing a keystone species or adding a predator to a community.
- **Explain a mechanism**: how a geographic barrier leads to speciation; how an invasive species changes the number of native species; how a post-zygotic barrier prevents gene flow.
- **Use data**: determine which treatment was affected, identify which group exceeded a threshold, decide whether error bars support a claim.

> [!key] How points are awarded
> - Each point is tied to **one specific idea**; extra correct statements earn nothing, but a contradictory statement can cost the point.
> - **Justify** points require the reasoning *after* the prediction ("because the proton gradient can no longer be used, it will increase").
> - The long graphing FRQ awards separate points for an **appropriate graph type**, **accurate plotting with error bars**, and **correct labels** (axes, units, legend).
> - "Examples of acceptable responses" lists show that **any one correct, specific example** is enough; vague phrases such as "it affects the cell" are not accepted.

# Worked free-response questions
Each worked FRQ below is modeled on the six official FRQ types. Try each one before opening the answers.

## FRQ type 1: Interpreting and evaluating experimental results (long)
> [!example] Scenario
> Researchers measured the rate of O₂ production by spinach leaf disks in sodium bicarbonate solutions of different concentrations (0%, 0.1%, 0.2%, 0.4%) under constant light at 25 °C. Mean rates (± 2 SE) were 0.0 ± 0.1, 1.8 ± 0.3, 3.1 ± 0.3, and 3.2 ± 0.4 μmol O₂/min.

??? (a) Describe the role of sodium bicarbonate in this experiment.
: It dissolves to supply **CO₂** (as bicarbonate), the substrate for **carbon fixation** in the Calvin cycle.

??? (b) Identify the independent variable, the dependent variable, and one controlled variable.
: IV: **bicarbonate concentration**. DV: **rate of O₂ production**. Controlled: light intensity, temperature, leaf disk size, or plant species.

??? (c) Identify the control treatment and justify it.
: The **0% bicarbonate** solution: it shows the rate without added CO₂, so differences can be attributed to bicarbonate.

??? (d) Based on the error bars, is the difference between 0.2% and 0.4% significant? Explain.
: **No**. The ±2 SE error bars overlap (2.8–3.4 vs. 2.8–3.6), so the difference isn't statistically significant.

??? (e) Explain why the rate levels off at high bicarbonate.
: Another factor becomes **limiting**: light intensity (the light reactions can only make ATP and NADPH so fast) or the amount of **rubisco**, which becomes saturated with CO₂.

??? (f) Predict the rate if the experiment were repeated at 0.4% bicarbonate but with lower light, and justify.
: The rate would **decrease**. Less light produces less ATP and NADPH, slowing the Calvin cycle even with plenty of CO₂.

## FRQ type 2: Interpreting and evaluating experimental results with graphing (long)
> [!example] Scenario
> A student measured the population of two species of *Paramecium* grown separately and together over 16 days.
> - Alone, *P. aurelia* reached about 200 cells/mL; *P. caudatum* reached about 65 cells/mL.
> - Together, *P. aurelia* reached about 180 cells/mL, while *P. caudatum* declined to near 0 by day 16.

??? (a) What type of graph is most appropriate, and what goes on each axis?
: A **line graph** (data change over time): **time (days)** on the x-axis and **population density (cells/mL)** on the y-axis, with separate lines for each species and condition, plus a key.

??? (b) Identify the interaction and the principle the data illustrate.
: **Interspecific competition**; the data illustrate the **competitive exclusion principle**: two species with the same niche can't coexist indefinitely.

??? (c) Predict what might happen if a second food source used only by *P. caudatum* were added. Justify.
: Both species might **coexist** through **resource partitioning**. Their niches would no longer fully overlap, reducing competition.

??? (d) Explain why *P. aurelia* reaches a lower density when grown with *P. caudatum* than alone.
: Even as it wins, *P. aurelia* shares resources with *P. caudatum* early on, so competition lowers its effective **carrying capacity** during the experiment.

## FRQ type 3: Scientific investigation (short)
??? A student hypothesizes that the enzyme amylase from saliva works best near pH 7. Describe an experimental design to test this, including a control and how results would be measured.
: Mix equal volumes of amylase and starch solution in buffers at pH 3, 5, 7, 9, and 11, at the same temperature (37 °C). At fixed time intervals, test samples with **iodine** (it turns blue-black with starch); measure the time until starch disappears or measure color intensity with a spectrophotometer. **Control**: starch + buffer with no enzyme (or boiled enzyme) at each pH, to show starch doesn't break down on its own. Repeat each trial at least three times.

??? Predict and justify the result of the above experiment at pH 2.
: Little or no starch breakdown. Strongly acidic conditions **denature** amylase by disrupting the ionic and hydrogen bonds that hold its active site shape.

## FRQ type 4: Conceptual analysis (short)
??? Explain how a mutation in the gene encoding a sodium channel could lead to reduced nerve signaling, connecting gene, protein structure, and function.
: The mutation changes the **DNA sequence**, so mRNA codons change during transcription and the **amino acid sequence** changes during translation. A different primary structure alters folding (tertiary structure), so the channel may not open properly. Fewer Na⁺ ions enter the neuron during depolarization, so action potentials are weaker or don't fire.

??? Explain how the structure of a phospholipid allows the formation of a membrane bilayer.
: Phospholipids are **amphipathic**: the phosphate head is hydrophilic and the fatty acid tails are hydrophobic. In water, the tails cluster away from water while the heads face the aqueous environment inside and outside the cell, forming a bilayer.

## FRQ type 5: Analyze model or visual representation (short)
> [!example] Model
> A diagram shows the inner mitochondrial membrane with complexes I–IV, ATP synthase, a high H⁺ concentration in the intermembrane space, and a low H⁺ concentration in the matrix.

??? Describe what the model shows about how ATP is made.
: Electron transport complexes use energy from electrons to **pump H⁺** into the intermembrane space, creating an electrochemical gradient. H⁺ flows back into the matrix through **ATP synthase**, which uses that energy to phosphorylate ADP: **chemiosmosis**.

??? Using the model, predict what happens to the pH of the intermembrane space if a toxin blocks complex IV.
: The pH **rises** (less acidic). Electron flow stops, so H⁺ is no longer pumped into the intermembrane space while existing H⁺ continues leaking or flowing back.

## FRQ type 6: Analyze data (short)
> [!example] Data
> Hardy–Weinberg data for a flower population: 360 red (RR), 480 pink (Rr), 160 white (rr) out of 1,000 plants.

??? Calculate the frequency of the R allele.
: R alleles = 2(360) + 480 = 1,200 out of 2,000 alleles, so **p = 0.6**.

??? Calculate the expected number of pink flowers if the population is in equilibrium. Is it?
: q = 0.4; 2pq = 0.48; expected pink = **480**, which matches observed. The population appears to be in **Hardy–Weinberg equilibrium** (no evidence of evolution at this locus).

??? Predict how allele frequencies would change if pollinators strongly preferred red flowers.
: Red-flowered plants would reproduce more, so the **R** allele frequency would **increase** and r would decrease (directional selection).

# Lab skills and data analysis
## The 13 investigations behind the exam
The CED's recommended labs are a frequent source of FRQ scenarios. Know the setup and the biological principle for each:

| Lab | What's measured | Principle |
|---|---|---|
| **Diffusion and osmosis** | Mass change of potato cores or dialysis bags in sucrose solutions | Water moves toward lower water potential; the x-intercept of the mass-change graph estimates the cell's solute concentration |
| **Photosynthesis** | Floating leaf disks (time for 50% to float) | O₂ production makes disks buoyant |
| **Cellular respiration** | O₂ consumption of germinating vs. dormant peas (respirometer) | Germinating seeds respire faster; KOH absorbs CO₂ |
| **Enzyme activity** | Rate of product formation (peroxidase, catalase) | Temperature, pH, and substrate effects |
| **Mitosis** | Counting cells in each phase in onion root tips | Proportion in a phase ∝ time spent in it |
| **Meiosis** | Crossing-over in *Sordaria* asci | Map distance = (% recombinant asci) ÷ 2 |
| **Artificial selection** | Trichome count in Wisconsin Fast Plants over generations | Selected traits shift the distribution |
| **Hardy–Weinberg modeling** | Simulated allele frequencies | Which conditions cause evolution |
| **BLAST** | Comparing gene sequences | Similarity infers relatedness |
| **Transformation** | Bacteria taking up a plasmid (pGLO) | Antibiotic selection; arabinose induces GFP |
| **Gel electrophoresis** | Separating restriction fragments | Size-based separation |
| **Energy dynamics** | Biomass of plants and butterflies | Energy transfer between levels |
| **Transpiration** | Water loss under different conditions | Wind, light, and humidity affect stomata and water loss |

> [!example] The Sordaria calculation
> 300 asci counted: 210 show the 4:4 parental arrangement; 90 show crossover arrangements (2:2:2:2 or 2:4:2).
> Percent recombinant = 90/300 = 30%. Map distance = 30 ÷ 2 = **15 map units** from the centromere (divide by 2 because only half the spores in each crossover ascus are recombinant).

## Statistics for AP Biology
- **Mean** and **standard deviation**: SD describes spread of individual data points.
- **Standard error of the mean (SEM)** = SD ÷ √n. It estimates how precisely the sample mean estimates the population mean.
- **Error bars of ± 2 SEM** approximate a 95% confidence interval. **If 2 SEM error bars don't overlap, the difference is likely significant**; if they overlap substantially, it likely isn't.
- **Chi-square**: compares observed vs. expected **counts** (genetics, behavior choice chambers).
- **Percent change** = (final − initial) ÷ initial × 100.
- **Rate** = change in the dependent variable ÷ change in time (the slope of the linear part of a graph).

??? A data set has mean 12.0, SD 3.0, and n = 9. What is the SEM, and what range do ± 2 SEM error bars span?
: SEM = 3.0 ÷ √9 = **1.0**. Error bars span **10.0 to 14.0**.

??? In the potato core osmosis lab, the line of percent mass change crosses zero at 0.3 M sucrose. What does this mean?
: At 0.3 M, there's **no net water movement**, so the potato cells' water potential equals that of 0.3 M sucrose: their solute concentration is about **0.3 M**.

## Graphing rules that earn points
1. Choose the right graph: **line graph** for continuous data over a range (time, temperature); **bar graph** for categories or treatment comparisons; **scatterplot** for correlations; **histogram** for distributions.
2. Put the **independent variable on the x-axis**.
3. Label both axes with **units**.
4. Use an evenly spaced, linear **scale** that uses most of the grid.
5. Plot points accurately; include **error bars** if data are given.
6. Add a **key** when there's more than one data series.
7. Don't connect points with a best-fit line unless asked; connecting data points directly is standard.

# Common pitfalls across the course
- Calling a mutation "adaptive" when it happens: mutations are **random**, and selection acts afterward.
- Saying an individual evolves: **populations** evolve.
- Mixing up **ATP synthase** (makes ATP from the H⁺ gradient) with **ATPase pumps** (use ATP).
- Forgetting that **glycolysis needs no O₂** and happens in all organisms.
- Assuming a homozygous dominant genotype from a dominant phenotype: the individual could be heterozygous.
- Treating the Calvin cycle as "dark reactions" that happen at night: it needs the ATP and NADPH that light produces.
- Saying enzymes are "used up": they are **reused**.
- Confusing **sister chromatids** with **homologous chromosomes**.
- In data questions, claiming a significant difference when the ±2 SE error bars overlap.

## Misconceptions that cost points, unit by unit
| Unit | Misconception | What's actually true |
|---|---|---|
| 1 | Hydrogen bonds hold atoms together within a water molecule. | Covalent bonds hold H and O together **within** a molecule; hydrogen bonds form **between** molecules (or between parts of a large molecule). |
| 1 | Breaking a bond releases energy. | **Breaking** bonds always **requires** energy; energy is released when new, more stable bonds **form**. "Energy in ATP's bonds" is shorthand for the energy released by the whole hydrolysis reaction. |
| 1 | Denaturation breaks peptide bonds. | Denaturation disrupts the weak interactions of secondary, tertiary, and quaternary structure; the **primary sequence** (peptide bonds) stays intact. |
| 1 | DNA and RNA differ only in T vs. U. | They also differ in sugar (deoxyribose vs. ribose) and usually in strandedness (double vs. single). |
| 2 | Prokaryotes have no ribosomes or no organelles at all. | They have **ribosomes** (smaller, 70S) and a plasma membrane but lack **membrane-bound** organelles. |
| 2 | Diffusion stops at equilibrium. | Molecules keep moving; only the **net** movement stops (dynamic equilibrium). |
| 2 | Larger cells are more efficient. | Larger cells have a **lower** surface-area-to-volume ratio, so exchange per unit volume is slower; that limits cell size. |
| 2 | Plant cells don't have mitochondria because they have chloroplasts. | Plant cells have **both**; they make ATP by respiration all the time. |
| 3 | Enzymes make reactions happen that otherwise wouldn't. | Enzymes only **speed up** reactions that are already thermodynamically possible, by lowering activation energy. |
| 3 | Cells store lots of ATP. | ATP is used and regenerated constantly; cells store energy as glycogen, starch, or fat instead. |
| 3 | Fermentation makes ATP from pyruvate. | Fermentation's job is to **regenerate NAD⁺** so glycolysis can continue; the only ATP comes from glycolysis (2 net per glucose). |
| 3 | Chlorophyll absorbs green light. | Chlorophyll **reflects** green light (that's why leaves look green) and absorbs mostly blue and red. |
| 4 | The signal molecule enters the cell and causes the response. | Most ligands (peptides) bind **surface** receptors and never enter; only small or hydrophobic signals (steroids) cross the membrane. |
| 4 | Cancer is caused by one mutation. | Cancer usually requires **several** mutations: activated oncogenes plus disabled tumor suppressors. |
| 4 | Mitosis makes the DNA copies. | DNA is copied in **S phase** of interphase; mitosis **separates** the copies. |
| 5 | Each gamete gets one copy of every chromosome from each parent. | Each gamete gets **one** member of each homologous pair, which may be maternal or paternal (independent assortment), often recombined. |
| 5 | Recessive alleles are rare or will disappear. | Allele frequency depends on selection and history, not dominance; recessive alleles can be very common (type O blood). |
| 5 | X-linked recessive traits can't appear in females. | They can, when a female inherits the allele from **both** parents (affected father and carrier or affected mother). |
| 6 | Each gene makes exactly one protein. | **Alternative splicing** lets one gene produce several different polypeptides. |
| 6 | A mutation always changes the protein. | **Silent** mutations don't; mutations in introns or noncoding regions often don't; regulatory mutations change **how much** protein, not its sequence. |
| 6 | Operons are found in eukaryotes too. | Operons are typical of **prokaryotes**; eukaryotic genes are usually transcribed individually, each with its own promoter. |
| 7 | Organisms adapt because they need to. | Variation arises **randomly** (mutation, recombination); selection only favors variants that already exist. |
| 7 | Humans evolved from chimpanzees. | Humans and chimpanzees share a **common ancestor**; neither descends from the other. |
| 7 | Taxa next to each other at the tips are most closely related. | Relatedness is read from the **most recent common ancestor (node)**, not from tip order; branches can rotate around nodes. |
| 7 | "Survival of the fittest" means the strongest survive. | Fitness means **reproductive success**: passing on more alleles to the next generation. |
| 8 | Energy is recycled in ecosystems. | Energy **flows** one way and leaves as heat; **matter** (C, N, P, water) cycles. |
| 8 | Decomposers are at the top of the food chain. | Decomposers process dead matter from **every** trophic level and return nutrients to producers. |
| 8 | Carrying capacity is a fixed number. | K changes with resources, climate, disease, and other species. |
| 8 | Removing a predator always helps its prey. | Prey may overshoot K and crash, and removing a **keystone** predator can collapse diversity (sea otters and kelp). |

# Condensed facts
- Water has four H-bonds per molecule. Cohesion explains the xylem; specific heat explains climate buffering.
- Bonds: glycosidic (carbohydrates), ester (lipids), peptide (proteins), phosphodiester (nucleic acids).
- The R group sets tertiary structure; the backbone sets secondary structure.
- Ψ = Ψs + Ψp, Ψs = −iCRT, and water moves to the lower Ψ.
- The Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in per ATP.
- Light reactions: H₂O → O₂; they make ATP and NADPH in the thylakoid. The Calvin cycle uses CO₂, ATP, and NADPH to make G3P in the stroma.
- Respiration: glycolysis 2 ATP, Krebs 2 ATP, oxidative phosphorylation about 26–28 ATP; O₂ is the final electron acceptor.
- Fermentation regenerates NAD⁺.
- In a GPCR pathway, cAMP is the second messenger and PKA the kinase.
- G1 checkpoint is the main control point; p53 is a tumor suppressor; Ras is a proto-oncogene.
- Meiosis I separates homologs; meiosis II separates sister chromatids.
- 9:3:3:1, 1 map unit = 1% recombination, χ² critical value 3.84 at df 1.
- lac is inducible (allolactose); trp is repressible (tryptophan is the corepressor).
- Hardy–Weinberg: start with q², then 2pq gives the carriers.
- 10% energy transfer; NPP = GPP − R.
- dN/dt = rN(K − N)/K; growth is fastest at K/2.

# Test yourself: mixed review

??? A cell has a high rate of protein secretion. Which organelles would be most abundant?
: Rough ER (with bound ribosomes), the Golgi complex, and secretory vesicles. Mitochondria too, to supply ATP.

??? Explain why fever can impair metabolism.
: Enzymes have temperature optima. Excessive heat disrupts the H-bonds and ionic interactions of tertiary structure. Active sites change shape and reactions slow.

??? Oligomycin blocks the H⁺ channel of ATP synthase. Predict the effect on the proton gradient.
: The gradient becomes **steeper** because H⁺ can no longer flow back. As it builds up, the electron transport chain eventually slows because pumping against a very steep gradient is too hard.

??? In fruit flies, red eyes (Xᴿ) are dominant to white eyes (Xʳ). A white-eyed female is crossed with a red-eyed male. Predict the offspring.
: Every daughter is XᴿXʳ (red-eyed carriers) and every son is XʳY (white-eyed).

??? A population of beetles has a 1:2:1 genotype ratio of 160 AA, 320 Aa, and 160 aa (total 640). Is it in Hardy–Weinberg equilibrium?
: p = (2·160 + 320)/(2·640) = 0.5 and q = 0.5. Expected counts are 0.25·640 = 160 AA, 0.5·640 = 320 Aa, and 160 aa. Observed matches expected, so yes, it is consistent with equilibrium.

??? Phosphorylation by a kinase usually does what to a target protein?
: It adds a charged phosphate group, which changes the protein's shape and therefore its activity. It often switches an enzyme on or off; phosphatases reverse the change.

??? What would happen to the Calvin cycle shortly after a plant is moved into darkness?
: ATP and NADPH from the light reactions run out. Reduction of 3-PGA to G3P stops, so 3-PGA builds up and RuBP is depleted. Carbon fixation stops.

# Sources and scope
- **Primary curriculum source**: College Board, *AP Biology Course and Exam Description*, effective Fall 2025 (apcentral.collegeboard.org). Unit titles, exam weights, exam format, FRQ types and point values, topic list, essential knowledge, exclusion statements, and the equations and formulas sheet in this guide follow that document.
- **Textbook reference**: *OpenStax Biology 2e* (Rice University, CC BY 4.0, openstax.org) chapters 2–20 and 44–47 were mapped to the eight units and used to find missing concepts; all explanations are original wording. Campbell Biology was **not accessed** (no authorized copy was available). Sections beyond the CED are marked as supplementary.
- **Diagrams** (36) are original SVGs drawn for this guide. **Photos and micrographs** (16) come from *OpenStax Biology 2e* (CC BY 4.0); each caption gives the figure number and credit, and img/ap-bio/photo/CREDITS.md lists them all.
- **Practice questions** in this guide are original and modeled on the CED's question types; they are not released College Board items.
`;
