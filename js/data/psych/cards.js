// AP Psychology flashcards (u is 0-based).
(function () {
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  const add = (u, list) => list.forEach(([f, b]) => H.cards.push({ c: 'ap-psych', u, f, b }));
  add(0, [
    ['Heritability', 'The proportion of variation in a trait within a group that is due to genetic differences. Describes groups, never one person.'],
    ['Twin and adoption studies', 'Compare identical and fraternal twins, or adoptees with biological and adoptive parents, to separate genetic from environmental influence.'],
    ['Epigenetics', 'Environmental influences that turn genes on or off without changing the DNA sequence.'],
    ['Sympathetic vs. parasympathetic', 'Sympathetic arouses (fight or flight: heart up, digestion down); parasympathetic calms (rest and digest).'],
    ['Reflex arc', 'Sensory neuron to spinal interneuron to motor neuron: the response happens before the brain registers the stimulus.'],
    ['All-or-none principle', 'A neuron fires at full strength or not at all once threshold (about -55 mV) is reached; intensity is coded by firing rate.'],
    ['Action potential', 'Na+ rushes in (depolarization), K+ flows out (repolarization), then a refractory period before the neuron can fire again.'],
    ['Agonist vs. antagonist', 'An agonist mimics or increases a neurotransmitter\'s effect; an antagonist blocks it. Reuptake inhibitors keep a neurotransmitter in the synapse longer.'],
    ['Key neurotransmitters', 'Acetylcholine: movement and memory. Dopamine: reward and movement. Serotonin: mood. GABA: inhibition. Glutamate: excitation, memory. Endorphins: pain relief.'],
    ['Hypothalamus', 'Regulates hunger, thirst, temperature and sex drive; controls the pituitary gland, linking the nervous and endocrine systems.'],
    ['Broca\'s vs. Wernicke\'s area', 'Broca\'s (left frontal): speech production. Wernicke\'s (left temporal): language comprehension.'],
    ['Split-brain patients', 'Corpus callosum cut. Information shown to the left visual field reaches the right hemisphere: the left hand can respond, but the person usually cannot name it.'],
    ['Brain-imaging tools', 'EEG: electrical activity, precise timing. fMRI and PET: activity during tasks. CT and MRI: structure.'],
    ['Sleep stages', 'N1 (light), N2 (sleep spindles), N3 (deep, slow waves, mostly early), REM (vivid dreams, paralyzed muscles, longer toward morning). Cycles about every 90 minutes.'],
    ['Theories of dreaming', 'Activation-synthesis: the brain interprets random brainstem activity. Consolidation: dreams help process and store memories.'],
    ['Absolute threshold vs. JND', 'Absolute threshold: minimum stimulus detected 50% of the time. Difference threshold (JND): smallest detectable change, a constant proportion (Weber\'s law).'],
    ['Trichromatic vs. opponent-process', 'Three cone types (red, green, blue) detect color at the retina; opponent cells (red-green, blue-yellow) explain afterimages.'],
    ['Place vs. frequency theory', 'Place: pitch depends on where the basilar membrane vibrates (high pitches). Frequency: pitch matches the rate of neural firing (low pitches).'],
  ]);
})();
