// Step-through tours for process diagrams (AP Biology and AP Chemistry). Boxes are [x, y, width, height] in the SVG's own coordinates.
// Each explanation restates what the diagram itself shows; check the diagram and the guide text when editing either.
window.FIGSTEPS = {
  'ap-bio/central-dogma.svg': { w: 720, h: 472, steps: [
    ['Transcription', [24, 70, 452, 82], 'In the nucleus, RNA polymerase reads the DNA of a gene and builds a complementary pre-mRNA strand.'],
    ['RNA processing', [30, 150, 440, 92], 'The pre-mRNA gets a 5′ cap and a poly-A tail, introns are spliced out, and the exons are joined into mature mRNA.'],
    ['mRNA exits the nucleus', [262, 236, 160, 58], 'Mature mRNA leaves the nucleus through a nuclear pore and enters the cytoplasm.'],
    ['Translation', [36, 262, 410, 118], 'A ribosome reads the mRNA codons 5′ to 3′ and links amino acids into a growing polypeptide, which folds into a functional protein.'],
    ['Prokaryotes', [500, 24, 216, 270], 'Prokaryotes have no nucleus: ribosomes translate the mRNA while it is still being made, and with no introns there is no splicing.']] },
  'ap-bio/respiration-overview.svg': { w: 720, h: 500, steps: [
    ['Glycolysis', [14, 62, 340, 146], 'In the cytosol, glycolysis splits glucose into 2 pyruvate for a net gain of 2 ATP and 2 NADH. It needs no oxygen.'],
    ['Pyruvate oxidation', [360, 78, 300, 70], 'With oxygen present, pyruvate enters the mitochondrial matrix and is converted to acetyl CoA, releasing CO₂ and making NADH.'],
    ['Krebs cycle', [470, 196, 200, 86], 'In the matrix, the Krebs (citric acid) cycle releases CO₂ and makes NADH, FADH₂ and a small amount of ATP.'],
    ['Electron transport and chemiosmosis', [470, 300, 240, 190], 'NADH and FADH₂ deliver electrons to the electron transport chain in the inner membrane. Chemiosmosis then makes most of the ATP, and oxygen, the final electron acceptor, forms water.'],
    ['Fermentation', [14, 226, 346, 146], 'Without oxygen, fermentation turns pyruvate into lactate or ethanol and CO₂. It regenerates NAD⁺ so glycolysis can continue, but makes no additional ATP.']] },
  'ap-bio/signal-transduction.svg': { w: 720, h: 435, steps: [
    ['Reception', [30, 8, 220, 214], 'A signaling molecule (ligand) binds a G protein-coupled receptor. The receptor activates a G protein, whose α subunit swaps GDP for GTP.'],
    ['Second messenger', [196, 60, 304, 176], 'The active G protein turns on adenylyl cyclase, which converts ATP into cAMP, a second messenger that spreads the signal inside the cell.'],
    ['Kinase cascade', [226, 240, 382, 180], 'A protein kinase cascade follows: each active kinase phosphorylates and activates the next. Because each enzyme activates many molecules, the signal is amplified.'],
    ['Response', [586, 8, 130, 340], 'The cascade changes what the cell does, for example by activating an enzyme or changing gene expression.']] },
  'ap-chem/heating-curve.svg': { w: 480, h: 296, steps: [
    ['Ice warms', [62, 196, 32, 44], 'Heat raises the temperature of the solid ice from about −20 °C to 0 °C. The slope depends on the specific heat of ice.'],
    ['Melting', [74, 196, 50, 20], 'At 0 °C the temperature stays constant while 6.00 kJ melts 1.00 mol of ice. The energy goes into overcoming intermolecular forces, not into raising the average kinetic energy.'],
    ['Liquid warms', [110, 64, 64, 148], 'Liquid water warms from 0 °C to 100 °C. The line is less steep than for ice or steam because liquid water has a larger specific heat.'],
    ['Boiling', [156, 44, 276, 34], 'At 100 °C the temperature is constant again while 40.7 kJ vaporizes the water. This plateau is much longer than melting because boiling separates the molecules completely.'],
    ['Steam warms', [410, 34, 66, 46], 'Once all the water is gas, added heat raises the temperature of the steam above 100 °C.']] },
  'ap-chem/multistep-profile.svg': { w: 460, h: 290, steps: [
    ['Reactants', [40, 148, 92, 32], 'The reaction starts at the energy of the reactants.'],
    ['Step 1', [108, 52, 120, 124], 'Step 1 has the largest activation energy (Ea1) and the highest transition state, TS 1, so it is the slowest step and determines the rate.'],
    ['Intermediate', [192, 140, 86, 40], 'The valley between the two peaks is an intermediate: it is made in step 1 and used up in step 2, so it does not appear in the overall equation.'],
    ['Step 2', [246, 88, 100, 84], 'Step 2 has a smaller activation energy (Ea2) from the intermediate, so it is fast compared with step 1.'],
    ['Products', [330, 180, 104, 32], 'The products end lower than the reactants, so the overall reaction is exothermic.']] },
  'ap-chem/titration-weak.svg': { w: 480, h: 296, steps: [
    ['Starting pH', [64, 186, 112, 44], 'Before any base is added, the 0.100 M acetic acid is only slightly ionized, so the pH starts near 2.9, higher than a strong acid of the same concentration.'],
    ['Buffer region', [78, 150, 150, 62], 'As NaOH is added, it converts CH₃COOH to CH₃COO⁻. With both present, the solution is a buffer and the pH rises slowly.'],
    ['Half-equivalence', [140, 160, 92, 52], 'At 12.50 mL, half the acid has been neutralized, so [HA] = [A⁻] and pH = pKa = 4.74.'],
    ['Equivalence point', [222, 100, 152, 42], 'At 25.00 mL all the acid has become acetate, a weak base, so the pH at equivalence is above 7 (8.72).'],
    ['Excess base', [250, 52, 168, 44], 'After equivalence, the excess OH⁻ controls the pH, and the curve levels off near the pH of the NaOH solution.']] },
  'ap-chem/galvanic-cell.svg': { w: 480, h: 340, steps: [
    ['Anode', [40, 160, 140, 155], 'Zinc is oxidized at the anode: Zn → Zn²⁺ + 2e⁻. The anode is the negative electrode, and the zinc electrode loses mass.'],
    ['Electron flow', [130, 30, 220, 50], 'Electrons travel through the external wire and voltmeter from the anode (Zn) to the cathode (Cu).'],
    ['Cathode', [300, 160, 140, 155], 'Copper(II) ions are reduced at the cathode: Cu²⁺ + 2e⁻ → Cu. The cathode is positive and gains mass.'],
    ['Salt bridge', [160, 84, 160, 72], 'Ions in the salt bridge keep each half-cell neutral: K⁺ moves toward the cathode, and NO₃⁻ moves toward the anode.'],
    ['Cell potential', [150, 312, 180, 22], 'E°cell = E°cathode − E°anode = +0.34 V − (−0.76 V) = +1.10 V. The positive value means the cell is spontaneous.']] },
  'ap-chem/faraday-roadmap.svg': { w: 480, h: 160, steps: [
    ['Charge', [10, 48, 222, 76], 'Multiply current by time in seconds: q = It. For 2.00 A for 30.0 min, q = 2.00 A × 1800 s = 3600 C.'],
    ['Moles of electrons', [198, 48, 152, 76], 'Divide the charge by the Faraday constant: 3600 C ÷ 96,485 C/mol = 0.0373 mol e⁻.'],
    ['Moles and mass of metal', [318, 48, 156, 76], 'Divide by the electrons per ion: Cu²⁺ needs 2, so 0.0373 ÷ 2 = 0.0187 mol Cu. Multiply by 63.55 g/mol to get 1.19 g.'],
    ['Worked example', [20, 134, 448, 28], 'The whole chain: Cu²⁺ + 2e⁻ → Cu at 2.00 A for 30.0 min deposits 1.19 g of Cu.']] },
};
