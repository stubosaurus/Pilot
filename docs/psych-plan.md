# AP Psychology plan (owner priority 2026-12-09)

Benchmark: AP Biology, APUSH and AP Macroeconomics. Status stays `draft` until a human subject expert reviews it.

## Framework (College Board AP Psychology CED, effective fall 2024; checked against the AP Central "Course at a Glance" PDF, 2026-12-09)
Each unit is 15-25% of the exam. Exam: 75 MCQ in 90 min (about 67%); 2 FRQs in 70 min (about 33%): Article Analysis Question (AAQ, 7 points) and Evidence-Based Question (EBQ, 7 points). Science practices: concept application, research methods and design, data interpretation, argumentation.

| Unit | Topics |
|---|---|
| 1 Biological Bases of Behavior | 1.1 Interaction of Heredity and Environment; 1.2 Overview of the Nervous System; 1.3 The Neuron and Neural Firing; 1.4 The Brain; 1.5 Sleep; 1.6 Sensation |
| 2 Cognition | 2.1 Perception; 2.2 Thinking, Problem-Solving, Judgments, and Decision-Making; 2.3 Introduction to Memory; 2.4 Encoding Memories; 2.5 Storing Memories; 2.6 Retrieving Memories; 2.7 Forgetting and Other Memory Challenges; 2.8 Intelligence and Achievement |
| 3 Development and Learning | 3.1 Themes and Methods in Developmental Psychology; 3.2 Physical Development Across the Lifespan; 3.3 Gender and Sexual Orientation; 3.4 Cognitive Development Across the Lifespan; 3.5 Communication and Language Development; 3.6 Social-Emotional Development Across the Lifespan; 3.7 Classical Conditioning; 3.8 Operant Conditioning; 3.9 Social, Cognitive, and Neurological Factors in Learning |
| 4 Social Psychology and Personality | 4.1 Attribution Theory and Person Perception; 4.2 Attitude Formation and Attitude Change; 4.3 Psychology of Social Situations; 4.4 Psychodynamic and Humanistic Theories of Personality; 4.5 Social-Cognitive and Trait Theories of Personality; 4.6 Motivation; 4.7 Emotion |
| 5 Mental and Physical Health | 5.1 Introduction to Health Psychology; 5.2 Positive Psychology; 5.3 Explaining and Classifying Psychological Disorders; 5.4 Selection of Categories of Psychological Disorders; 5.5 Treatment of Psychological Disorders |

## Targets (binding until the owner changes them)
- Guide: every topic >= 400 words (35 topics; aim >= 20k words), worked research-method examples, self-tests (`???`).
- MCQ: 60 per unit (300), 4 choices, a `why` for every choice, data/study-based stimuli for >= 20%.
- FRQ: per unit >= 1 AAQ and >= 1 EBQ (>= 10), 7-point rubrics, model answers.
- Flashcards: >= 15 per unit beyond self-tests.
- Diagrams (original SVG, img/ap-psych/): neuron and action potential, brain regions, sleep cycle, eye and ear, memory model, forgetting curve, normal curve of intelligence scores, Piaget stages, classical and operant conditioning, research design (experiment), correlation scatterplots.
- 2 full-length exams (75 MCQ by unit weight + AAQ + EBQ).

## Data schema
js/data/psych/core.js (helpers `PSY.M/num/frq/G`, stimuli, retires old ap-psych items); u1-u5.js (ids `psy{N}-m###`, `psy{N}-f##`, never renumber); cards.js. Guide drafts docs/ap-psych-drafts (intro.md, u1-u5.md, outro.md) built by `node tools/build-guide.js ap-psych`. Status: `node tools/psych-status.js`.

## Sources
OpenStax Psychology 2e (CC BY 4.0) for concepts; original wording. Classic studies described in our own words with researcher and year; no copyrighted test items; DSM-5-TR category names only (no copied criteria text). Statistics verified (NIMH, CDC) or labeled approximate.
