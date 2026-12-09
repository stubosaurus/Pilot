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
  add(1, [
    ['Top-down vs. bottom-up processing', 'Top-down: knowledge, expectations and context guide perception. Bottom-up: perception built from sensory features.'],
    ['Perceptual set', 'A mental readiness, shaped by expectations, context and culture, to perceive something in a particular way.'],
    ['Inattentional vs. change blindness', 'Inattentional: missing a visible object while attending elsewhere. Change: missing a change in a scene.'],
    ['Binocular depth cues', 'Retinal disparity (different images in each eye; more difference = closer) and convergence (eyes turn inward for near objects).'],
    ['Monocular depth cues', 'Relative size, interposition, relative clarity, texture gradient, linear perspective, light and shadow.'],
    ['Algorithm vs. heuristic', 'Algorithm: step-by-step procedure that guarantees a solution. Heuristic: fast mental shortcut that can lead to errors.'],
    ['Representativeness vs. availability', 'Representativeness: judging by similarity to a prototype, ignoring base rates. Availability: judging by how easily examples come to mind.'],
    ['Mental set and functional fixedness', 'Mental set: reusing an old method that no longer fits. Functional fixedness: seeing objects only in their usual use.'],
    ['Framing, sunk cost, gambler\'s fallacy', 'Framing: wording changes choices. Sunk cost: sticking with an investment because of past costs. Gambler\'s fallacy: expecting random streaks to reverse.'],
    ['Working memory (Baddeley)', 'Central executive (directs attention), phonological loop (sounds, words), visuospatial sketchpad (images), episodic buffer (links to long-term memory).'],
    ['Explicit vs. implicit memory', 'Explicit (declarative): episodic and semantic, consciously recalled; hippocampus. Implicit: procedural skills, conditioning, priming; cerebellum and basal ganglia.'],
    ['Encoding strategies', 'Deep (elaborative) processing, self-reference, chunking, mnemonics, method of loci, spacing (distributed practice).'],
    ['Serial position effect', 'Primacy (first items rehearsed into long-term memory) and recency (last items still in short-term memory; fades with delay).'],
    ['Anterograde vs. retrograde amnesia', 'Anterograde: cannot form new memories after injury (hippocampus). Retrograde: loses memories formed before the injury.'],
    ['Retrieval cues', 'Context-dependent (same place), state-dependent (same internal state), mood-congruent (memories match current mood). Testing effect: retrieval practice strengthens memory.'],
    ['Proactive vs. retroactive interference', 'Proactive: old learning disrupts new. Retroactive: new learning disrupts old.'],
    ['Misinformation effect', 'Misleading information after an event distorts memory of it (Loftus and Palmer: "smashed" vs. "hit").'],
    ['Reliability vs. validity', 'Reliability: consistent scores. Validity: measures or predicts what it claims. Reliable is required for valid, but not enough.'],
    ['Normal curve of IQ', 'Mean 100, SD 15: about 68% score 85-115, about 95% score 70-130.'],
    ['Flynn effect and stereotype threat', 'Flynn: average scores rose across generations (environmental causes). Stereotype threat: fear of confirming a stereotype lowers performance.'],
  ]);
})();
