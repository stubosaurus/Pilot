// AP Macroeconomics flashcards: key terms and formulas by unit (u is 0-based). Shown with the guide's self-test cards.
(function () {
  const H = window.HIST = window.HIST || { stims: {}, evidence: [], cards: [] };
  const add = (u, list) => list.forEach(([f, b]) => H.cards.push({ c: 'ap-macro', u, f, b }));
  add(0, [
    ['Scarcity', 'Unlimited wants exceed the limited resources (land, labor, capital, entrepreneurship) available to satisfy them, so every society must choose.'],
    ['Opportunity cost', 'The value of the next-best alternative given up when a choice is made.'],
    ['Production possibilities curve (PPC)', 'All combinations of two goods an economy can produce with full, efficient use of its resources and technology. Inside is inefficient; outside is unattainable.'],
    ['Bowed-out PPC', 'Shows increasing opportunity costs because resources are not equally suited to producing both goods.'],
    ['Absolute advantage', 'Producing more of a good than another producer with the same resources.'],
    ['Comparative advantage', 'Producing a good at a lower opportunity cost than another producer; the basis of mutually beneficial trade.'],
    ['Terms of trade that benefit both', 'A price for a good that lies between the two producers\' opportunity costs of making it.'],
    ['Demand shifters', 'Income (normal and inferior goods), prices of substitutes and complements, tastes, expectations and the number of buyers.'],
    ['Supply shifters', 'Input prices, technology, prices of other goods the firm could make, taxes and subsidies, expectations and the number of sellers.'],
    ['Shortage and surplus', 'Shortage: quantity demanded exceeds quantity supplied (price below equilibrium). Surplus: quantity supplied exceeds quantity demanded (price above equilibrium).']
  ]);
  add(1, [
    ['GDP', 'The market value of all final goods and services produced within a country in a given period.'],
    ['Expenditure approach', 'GDP = C + I + G + (X − M): consumption, gross private investment, government purchases and net exports.'],
    ['Excluded from GDP', 'Intermediate goods, used goods, financial transactions, transfer payments and nonmarket or underground activity.'],
    ['Unemployment rate', '(Number unemployed ÷ labor force) × 100. The labor force is employed plus unemployed people actively seeking work.'],
    ['Types of unemployment', 'Frictional (between jobs), structural (skills or location mismatch) and cyclical (caused by recessions).'],
    ['Natural rate of unemployment', 'Frictional plus structural unemployment; the rate at full-employment output.'],
    ['Price index', '(Cost of the market basket in the current year ÷ cost in the base year) × 100.'],
    ['Inflation rate', '((Index this year − index last year) ÷ index last year) × 100.'],
    ['Real vs. nominal', 'Real value = nominal value ÷ price index × 100. Real interest rate ≈ nominal rate − inflation rate.'],
    ['Unanticipated inflation', 'Hurts lenders, savers and people on fixed incomes; helps borrowers who repay with cheaper dollars.'],
    ['Business cycle', 'Short-run swings in real GDP around its long-run trend: expansion, peak, contraction (recession) and trough.']
  ]);
  add(2, [
    ['Aggregate demand (AD) slopes down', 'Because of the real-wealth effect, the interest-rate effect and the exchange-rate (net export) effect of a change in the price level.'],
    ['Marginal propensity to consume (MPC)', 'The fraction of an additional dollar of disposable income that is spent. MPC + MPS = 1.'],
    ['Spending multiplier', '1 ÷ MPS (or 1 ÷ (1 − MPC)). Change in real GDP = multiplier × initial change in spending.'],
    ['Tax multiplier', '−MPC ÷ MPS. It is smaller in absolute value than the spending multiplier.'],
    ['Balanced-budget multiplier', 'Equal increases in government spending and taxes raise real GDP by the amount of the spending increase (multiplier of 1).'],
    ['SRAS shifters', 'Input prices such as nominal wages and oil, productivity, business taxes and subsidies, and expectations of inflation.'],
    ['Long-run aggregate supply (LRAS)', 'Vertical at full-employment (potential) output; shifts only with changes in resources or technology.'],
    ['Recessionary gap', 'Output below full employment. Without policy, nominal wages fall and SRAS shifts right.'],
    ['Inflationary gap', 'Output above full employment. Without policy, nominal wages rise and SRAS shifts left.'],
    ['Stagflation', 'Rising price level with falling output, typically from a decrease in SRAS such as an oil price shock.'],
    ['Expansionary fiscal policy', 'Increase government spending or cut taxes to shift AD right and close a recessionary gap.']
  ]);
  add(3, [
    ['Functions of money', 'Medium of exchange, unit of account and store of value.'],
    ['M1 and M2', 'M1: currency, checkable deposits and (since 2020) savings deposits. M2: M1 plus small time deposits and retail money market funds.'],
    ['Bond prices and interest rates', 'Move in opposite directions: when market interest rates rise, existing bond prices fall.'],
    ['Required reserves', 'Deposits × required reserve ratio. Excess reserves are reserves above the required amount.'],
    ['Money multiplier', '1 ÷ required reserve ratio. Maximum change in the money supply = excess reserves × money multiplier.'],
    ['Money market', 'Vertical money supply set by the central bank and downward-sloping money demand; the price is the nominal interest rate.'],
    ['Open-market operations', 'Buying bonds adds reserves and lowers rates (expansionary); selling bonds drains reserves and raises rates (contractionary).'],
    ['Ample-reserves tools', 'The Fed sets the policy rate range mainly by changing administered rates, especially the interest on reserve balances.'],
    ['Loanable funds market', 'Supply from saving; demand from borrowing for investment. The price is the real interest rate.'],
    ['Crowding out', 'Government deficit borrowing raises the real interest rate and reduces private investment.']
  ]);
  add(4, [
    ['Short-run Phillips curve (SRPC)', 'Downward-sloping trade-off between inflation and unemployment; AD changes move the economy along it.'],
    ['Long-run Phillips curve (LRPC)', 'Vertical at the natural rate of unemployment; no long-run trade-off.'],
    ['SRPC shifts', 'Higher expected inflation or a negative supply shock shifts the SRPC right (up); the reverse shifts it left.'],
    ['Quantity theory of money', 'MV = PY. If V and Y are stable, money growth leads to inflation in the long run.'],
    ['Budget deficit vs. national debt', 'A deficit is one year\'s excess of spending over revenue; the debt is the accumulated total of past deficits minus surpluses.'],
    ['Automatic stabilizers', 'Taxes and transfers that change with income without new legislation, such as unemployment insurance.'],
    ['Policy lags', 'Recognition, decision (legislative) and implementation lags delay fiscal policy; monetary policy acts faster but still with lags.'],
    ['Economic growth', 'An increase in potential output: the PPC and LRAS shift outward.'],
    ['Sources of growth', 'More physical capital, human capital, technology and natural resources, supported by institutions and public policy.'],
    ['Productivity', 'Output per worker or per hour of work; the main driver of rising living standards.']
  ]);
  add(5, [
    ['Current account', 'Net exports of goods and services plus net income and net transfers from abroad.'],
    ['Financial account', 'Net purchases of assets: foreign purchases of domestic assets minus domestic purchases of foreign assets.'],
    ['Balance of payments', 'Current account + financial account (+ capital account) = 0 when measured correctly.'],
    ['Exchange rate', 'The price of one currency in terms of another, such as euros per dollar.'],
    ['Appreciation', 'A currency buys more foreign currency; that country\'s exports become more expensive abroad and imports cheaper.'],
    ['Depreciation', 'A currency buys less foreign currency; that country\'s exports become cheaper abroad and net exports tend to rise.'],
    ['Demand for a currency', 'Comes from foreigners buying that country\'s goods, services and assets.'],
    ['Real interest rates and capital flows', 'A higher real interest rate attracts financial capital, increasing demand for the currency and appreciating it.'],
    ['Expansionary monetary policy (open economy)', 'Lower interest rates cause capital outflow, depreciate the currency and raise net exports.'],
    ['Tariff or quota', 'Raises the domestic price, increases domestic production, reduces imports and creates deadweight loss.']
  ]);
})();
