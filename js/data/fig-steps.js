// Step-through tours for process diagrams (AP Biology). Boxes are [x, y, width, height] in the SVG's own coordinates.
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
};
