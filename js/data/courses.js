window.COURSES = [
  { id: 'ap-bio', name: 'AP Biology', cat: 'Science', exam: 'AP', units: ['Chemistry of Life', 'Cells', 'Cellular Energetics', 'Cell Communication & Cycle', 'Heredity', 'Gene Expression & Regulation', 'Natural Selection', 'Ecology'] },
  { id: 'ap-chem', name: 'AP Chemistry', cat: 'Science', exam: 'AP', units: ['Atomic Structure & Properties', 'Compound Structure & Bonding', 'Properties of Substances & Mixtures', 'Chemical Reactions', 'Kinetics', 'Thermochemistry', 'Equilibrium', 'Acids & Bases', 'Thermodynamics & Electrochemistry'] },
  { id: 'ap-phys1', name: 'AP Physics 1', cat: 'Science', exam: 'AP', units: ['Kinematics', 'Force & Dynamics', 'Work, Energy & Power', 'Linear Momentum', 'Torque & Rotation', 'Rotational Energy & Momentum', 'Oscillations', 'Fluids'] },
  { id: 'ap-calc-ab', name: 'AP Calculus AB', cat: 'Math', exam: 'AP', units: ['Limits & Continuity', 'Derivatives: Definition', 'Derivatives: Chain & Implicit', 'Contextual Applications', 'Analytical Applications', 'Integration & Accumulation', 'Differential Equations', 'Applications of Integration'] },
  { id: 'ap-stats', name: 'AP Statistics', cat: 'Math', exam: 'AP', units: ['One-Variable Data', 'Two-Variable Data', 'Collecting Data', 'Probability & Random Variables', 'Sampling Distributions', 'Inference: Proportions', 'Inference: Means', 'Inference: Chi-Square', 'Inference: Slopes'] },
  { id: 'apush', name: 'AP US History', cat: 'History & Social Science', exam: 'AP', units: ['1491–1607', '1607–1754', '1754–1800', '1800–1848', '1844–1877', '1865–1898', '1890–1945', '1945–1980', '1980–Present'] },
  { id: 'ap-world', name: 'AP World History', cat: 'History & Social Science', exam: 'AP', units: ['Global Tapestry', 'Networks of Exchange', 'Land-Based Empires', 'Transoceanic Interconnections', 'Revolutions', 'Industrialization', 'Global Conflict', 'Cold War & Decolonization', 'Globalization'] },
  { id: 'ap-psych', name: 'AP Psychology', cat: 'History & Social Science', exam: 'AP', units: ['Biological Bases', 'Cognition', 'Development & Learning', 'Social Psych & Personality', 'Mental & Physical Health'] },
  { id: 'ap-macro', name: 'AP Macroeconomics', cat: 'History & Social Science', exam: 'AP', units: ['Basic Concepts', 'Indicators & Business Cycle', 'National Income & Price', 'Financial Sector', 'Stabilization Policies', 'Open Economy'] },
  { id: 'ap-lang', name: 'AP English Language', cat: 'English', exam: 'AP', units: ['Rhetorical Situation', 'Claims & Evidence', 'Reasoning & Organization', 'Style'] },
  { id: 'sat-math', name: 'SAT Math', cat: 'SAT', exam: 'SAT', units: ['Algebra', 'Advanced Math', 'Problem-Solving & Data', 'Geometry & Trig'] },
  { id: 'sat-rw', name: 'SAT Reading & Writing', cat: 'SAT', exam: 'SAT', units: ['Craft & Structure', 'Information & Ideas', 'Standard English Conventions', 'Expression of Ideas'] },
];
window.courseById = id => COURSES.find(c => c.id === id);
// Course status drives catalog badges and placeholders: 'ready' (reviewed against the CED), 'draft' (early content), 'planned'.
window.COURSE_META = {
  apush: { status: 'draft', blurb: 'All 9 periods of the CED: a topic-by-topic guide, stimulus-based questions, SAQ, DBQ and LEQ practice with rubrics, an evidence bank, timelines and 3 full-length exams. Draft: not yet reviewed by a subject expert.',
    weights: ['4–6%', '6–8%', '10–17%', '10–17%', '10–17%', '10–17%', '10–17%', '10–17%', '4–6%'],
    files: ['js/data/apush/core.js', 'js/data/apush/images.js', ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(n => ['evidence', 'mcq', 'frq'].map(k => `js/data/apush/u${n}-${k}.js`)), 'js/data/apush/leq-a.js', 'js/data/apush/leq-b.js', 'js/data/apush/leq-c.js', 'js/data/apush/leq-d.js', 'js/data/apush/u8-dbq.js', 'js/data/apush/u4-dbq.js', 'js/data/apush/u7-dbq.js', 'js/data/apush/saq-img.js'] },
  'ap-bio': { status: 'ready', reviewed: 'December 2026', figures: 55, blurb: 'All 8 units of the 2025 Course and Exam Description, with diagrams, micrographs, worked FRQs, and unit quizzes.',
    weights: ['8–11%', '10–13%', '12–16%', '10–15%', '8–11%', '12–16%', '13–20%', '10–15%'],
    // Released FRQs on AP Central (it keeps the last three years), mapped by unit: [year, question]
    released: { url: 'https://apcentral.collegeboard.org/media/pdf/ap{y}-frq-biology.pdf', units: [[[23, 1], [24, 2]], [[24, 3], [25, 1]], [[23, 2], [23, 4], [24, 2], [25, 5]], [[23, 1], [25, 2]], [[24, 1], [25, 6]], [[23, 6], [24, 6], [25, 1]], [[23, 5], [24, 5], [25, 4]], [[23, 3], [24, 4], [25, 3]]] } },
};
COURSE_META['ap-macro'] = Object.assign(COURSE_META['ap-macro'] || {}, { blurb: 'All 6 units and 42 topics of the AP Macroeconomics CED: a topic-by-topic guide with worked examples, 333 practice questions with explanations (33 read original graphs), 20 free-response questions with rubrics and model graphs, 62 flashcards and 3 full-length exams. Draft: not yet reviewed by a subject expert.', files: ['js/data/macro/core.js', ...[1, 2, 3, 4, 5, 6].map(n => `js/data/macro/u${n}.js`), 'js/data/macro/cards.js'] });
COURSES.forEach(c => Object.assign(c, { status: 'draft', blurb: 'Early draft guide and a small question set. Full course coming later.' }, COURSE_META[c.id] || {}));
