# AP Macroeconomics plan (binding; owner decision 2026-12-09)

Framework: AP Macroeconomics Course and Exam Description, effective Fall 2022 (checked 2026-12-09 against the PDF on AP Central; an Oct 2025 clarifications note changes no topics). Exam: 60 MCQ in 70 min (66.65%); 3 FRQ in 60 min incl. 10-min reading (Q1 long, 10 pts; Q2-Q3 short, 5 pts each); four-function calculator allowed.

## Units, weights and targets
| Unit | Weight | Topics | MCQ target | FRQ target |
|---|---|---|---|---|
| 1 Basic Economic Concepts | 5-10% | 1.1-1.6 | 30 | 2 short |
| 2 Economic Indicators and the Business Cycle | 12-17% | 2.1-2.7 | 45 | 2 short |
| 3 National Income and Price Determination | 17-27% | 3.1-3.9 | 60 | 1 long, 2 short |
| 4 Financial Sector | 18-23% | 4.1-4.7 | 60 | 1 long, 2 short |
| 5 Long-Run Consequences of Stabilization Policies | 20-30% | 5.1-5.7 | 60 | 1 long, 2 short |
| 6 Open Economy: International Trade and Finance | 10-13% | 6.1-6.6 | 45 | 1 long, 2 short |
Totals: 300 MCQ (at least 25% with a graph, table or calculation), 16 FRQ with point rubrics and model answers, 1 full exam (60 MCQ + 3 FRQ, CED weights).

Topics (42): 1.1 Scarcity; 1.2 Opportunity Cost and the PPC; 1.3 Comparative Advantage and Gains from Trade; 1.4 Demand; 1.5 Supply; 1.6 Market Equilibrium, Disequilibrium, and Changes in Equilibrium; 2.1 Circular Flow and GDP; 2.2 Limitations of GDP; 2.3 Unemployment; 2.4 Price Indices and Inflation; 2.5 Costs of Inflation; 2.6 Real v. Nominal GDP; 2.7 Business Cycles; 3.1 Aggregate Demand; 3.2 Multipliers; 3.3 Short-Run Aggregate Supply; 3.4 Long-Run Aggregate Supply; 3.5 Equilibrium in the AD-AS Model; 3.6 Changes in the AD-AS Model in the Short Run; 3.7 Long-Run Self-Adjustment; 3.8 Fiscal Policy; 3.9 Automatic Stabilizers; 4.1 Financial Assets; 4.2 Nominal v. Real Interest Rates; 4.3 Definition, Measurement, and Functions of Money; 4.4 Banking and the Expansion of the Money Supply; 4.5 The Money Market; 4.6 Monetary Policy; 4.7 The Loanable Funds Market; 5.1 Fiscal and Monetary Policy Actions in the Short Run; 5.2 The Phillips Curve; 5.3 Money Growth and Inflation; 5.4 Government Deficits and the National Debt; 5.5 Crowding Out; 5.6 Economic Growth; 5.7 Public Policy and Economic Growth; 6.1 Balance of Payments Accounts; 6.2 Exchange Rates; 6.3 The Foreign Exchange Market; 6.4 Effect of Changes in Policies and Economic Conditions on the Foreign Exchange Market; 6.5 Changes in the Foreign Exchange Market and Net Exports; 6.6 Real Interest Rates and International Capital Flows.

## Guide
js/guides/ap-macro.js, `## N.M Title` per CED topic, at least 400 words each (about 20k words total): definitions, the graph to draw and how to label it, a worked example, common mistakes, a self-test. Graphs as original SVG or described step by step.

## Data
js/data/macro/core.js helpers (window.MAC): `mcq({id,u,t,d,q,ch,a,why})` (why for every choice; answer position balanced by id, as in APUSH), `num`, `frq({id,u,t,kind:'long'|'short',q,rubric:[[pts,criterion,guidance]],sample})`. Files js/data/macro/u{N}.js, ids `mac{N}-m###` / `mac{N}-f##`, never renumber. Loaded on demand via COURSE_META['ap-macro'].files.

## Sources and accuracy
Original writing. Facts from OpenStax Principles of Macroeconomics 3e (CC BY 4.0) and U.S. government data (BEA, BLS, Federal Reserve; public domain). No copyrighted College Board questions. Formulas and graph conventions as in the CED. Status: `node tools/macro-status.js`.
