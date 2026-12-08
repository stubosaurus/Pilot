// AP U.S. History Unit 9: evidence (see docs/apush-plan.md). Uses window.HIST helpers from core.js.
(function () {
  const H = window.HIST;
  const OS = s => ({ t: 'OpenStax, U.S. History, ' + s[0], url: 'https://openstax.org/books/us-history/pages/' + s[1] });
  const S311 = OS(['31.1 The Reagan Revolution', '31-1-the-reagan-revolution']);
  const S312 = OS(['31.2 Political and Cultural Fusions', '31-2-political-and-cultural-fusions']);
  const S313 = OS(['31.3 A New World Order', '31-3-a-new-world-order']);
  const S314 = OS(['31.4 Bill Clinton and the New Economy', '31-4-bill-clinton-and-the-new-economy']);
  const S321 = OS(['32.1 The War on Terror', '32-1-the-war-on-terror']);
  const S322 = OS(['32.2 The Domestic Mission', '32-2-the-domestic-mission']);
  const S323 = OS(['32.3 New Century, Old Disputes', '32-3-new-century-old-disputes']);
  const S324 = OS(['32.4 Hope and Change', '32-4-hope-and-change']);
  const S325 = OS(['32.5 Political Divides and Social Movements', '32-5-political-divides-and-social-movements']);
  const CG = (t, c, b) => ({ t: 'Congress.gov, ' + t, url: 'https://www.congress.gov/bill/' + c + '/' + b });

  // 9.1 / 9.2 Reagan and conservatism
  H.ev({ id: 'ev-election-1980', u: 9, t: ['9.1', '9.2', '9.7'], sk: ['cause', 'cc'], type: 'event', name: 'Election of 1980', date: 'November 1980', y: 1980,
    def: "Ronald Reagan defeated President Jimmy Carter, carrying 44 states, and Republicans won control of the Senate for the first time since the 1950s.",
    ctx: "Voters faced stagflation, high interest rates, the second oil shock and the Iran hostage crisis, after a decade of distrust caused by Vietnam and Watergate.",
    sig: "It marked the start of a conservative era that shifted national debate toward lower taxes, deregulation and a tougher Cold War stance.",
    causes: "Economic distress under Carter, the hostage crisis, the mobilization of the religious right, Sun Belt growth and the movement of white Southern voters to the Republican Party.",
    effects: "Tax cuts, deregulation, a military buildup and conservative judicial appointments; many working-class 'Reagan Democrats' crossed party lines.",
    th: ['PCE', 'NAT'], rel: ['ev-reagan', 'ev-religious-right', 'ev-reaganomics'],
    use: "Use it as the turning point in a CCOT essay on the role of government from the New Deal to the present, or as the effect in a causation essay on the 1970s crises.",
    essays: ['rise of conservatism', 'role of government 1932-2000', 'party realignment'], src: [S311] });

  H.ev({ id: 'ev-reagan', u: 9, t: ['9.2', '9.3'], sk: ['cause', 'cc'], type: 'person', name: 'Ronald Reagan', date: 'President 1981–1989', y: 1981, y2: 1989,
    def: "Former actor and governor of California who served two terms as president and became the leading figure of modern American conservatism.",
    ctx: "He had become a conservative spokesman in Barry Goldwater's 1964 campaign and won the presidency amid economic and foreign policy crises.",
    sig: "His administration cut taxes, reduced regulation, confronted organized labor and expanded the military, then negotiated major arms reductions with the Soviet Union.",
    causes: "Backlash against 1960s liberalism and 1970s economic failure gave his message of limited government and national strength wide appeal.",
    effects: "Large deficits, a long economic expansion after 1982, rising inequality, conservative courts and a lasting shift in the national agenda; his second term saw the INF Treaty and the Iran-Contra scandal.",
    th: ['PCE', 'WOR', 'NAT'], rel: ['ev-election-1980', 'ev-reaganomics', 'ev-reagan-doctrine', 'ev-inf-treaty'],
    use: "Use Reagan to show both change (attack on New Deal liberalism) and continuity (Cold War anticommunism) in essays on the post-1945 era.",
    essays: ['rise of conservatism', 'end of the Cold War'], src: [S311, S313] });

  H.ev({ id: 'ev-religious-right', u: 9, t: ['9.2'], sk: ['cause'], type: 'movement', name: 'Religious right and the Moral Majority', date: '1979–1990s', y: 1979,
    def: "A political movement of evangelical and other conservative Christians, organized through groups such as Jerry Falwell's Moral Majority (founded 1979), that sought to bring traditional moral values into public policy.",
    ctx: "Many religious conservatives reacted against Roe v. Wade (1973), the Equal Rights Amendment, school prayer rulings and the sexual revolution of the 1960s.",
    sig: "It brought millions of previously less active evangelical voters into politics and made them a core part of the Republican coalition.",
    causes: "Court decisions on prayer and abortion, the feminist and gay rights movements, televangelism and conservative organizing networks.",
    effects: "Helped elect Reagan, shaped Republican platforms on abortion and family issues and fueled the culture wars of later decades.",
    th: ['PCE', 'ARC', 'SOC'], rel: ['ev-election-1980', 'ev-culture-wars'],
    use: "Use it as evidence that the conservative revival had social and religious causes, not only economic ones, which strengthens a multi-causal argument.",
    essays: ['rise of conservatism', 'religion and politics'], src: [S311, S312] });

  H.ev({ id: 'ev-reaganomics', u: 9, t: ['9.2', '9.4', '9.7'], sk: ['cause', 'comp'], type: 'idea', name: 'Reaganomics (supply-side economics)', date: '1980s', y: 1981,
    def: "The economic program of the Reagan administration, based on the theory that lower taxes on income and investment, reduced regulation and slower growth in domestic spending would spur growth.",
    ctx: "Keynesian policies seemed unable to cure stagflation in the 1970s, and conservative economists argued that high taxes discouraged work and investment.",
    sig: "It reversed the New Deal assumption that government should actively manage demand and redistribute income, and became a lasting Republican principle.",
    causes: "Stagflation, the tax revolt of the late 1970s and the influence of free-market economists and think tanks.",
    effects: "Lower top tax rates, large deficits, growth after the 1981–1982 recession, and a debate (still unresolved among economists) over its effect on inequality.",
    th: ['WXT', 'PCE'], rel: ['ev-erta-1981', 'ev-deregulation', 'ev-income-inequality'],
    use: "Compare it with Keynesian New Deal policy in a comparison essay on the federal role in the economy, or with 1920s Republican tax policy to show continuity.",
    essays: ['role of government in economy', 'rise of conservatism'], src: [S311] });

  H.ev({ id: 'ev-erta-1981', u: 9, t: ['9.2'], sk: ['cause'], type: 'law', name: 'Economic Recovery Tax Act', date: 'August 1981', y: 1981,
    def: "Law that cut individual income tax rates by about a quarter over three years and lowered the top marginal rate from 70 percent to 50 percent.",
    ctx: "Reagan won bipartisan support in Congress for his tax plan in his first year, with help from conservative Southern Democrats.",
    sig: "The centerpiece of supply-side policy; it showed Reagan's ability to turn his mandate into law.",
    causes: "Supply-side theory, the 1980 election results and public frustration with inflation that pushed taxpayers into higher brackets.",
    effects: "Combined with defense increases, it contributed to large federal deficits; later laws partly reversed it (1982) and further cut top rates (Tax Reform Act of 1986).",
    th: ['PCE', 'WXT'], rel: ['ev-reaganomics', 'ev-reagan'],
    use: "Cite it as specific evidence of the conservative shift in tax policy; it pairs well with a point about deficits to show complexity.",
    essays: ['rise of conservatism', 'role of government in economy'], src: [S311, CG('H.R.4242, Economic Recovery Tax Act of 1981', '97th-congress', 'house-bill/4242')] });

  H.ev({ id: 'ev-patco-strike', u: 9, t: ['9.2', '9.4'], sk: ['cause', 'cc'], type: 'event', name: 'PATCO strike', date: 'August 1981', y: 1981,
    def: "Strike by the Professional Air Traffic Controllers Organization, a federal employees' union; Reagan fired more than 11,000 strikers who ignored his order to return to work, and the union was decertified.",
    ctx: "Federal employees were legally barred from striking, and unions were already losing members as manufacturing declined.",
    sig: "It signaled that the government would side with employers, and many private firms became more willing to replace striking workers.",
    causes: "Disputes over pay, hours and working conditions, and the administration's determination to enforce the no-strike law.",
    effects: "Weakened organized labor and contributed to the long decline in union membership and strikes after 1980.",
    th: ['WXT', 'PCE', 'SOC'], rel: ['ev-reagan', 'ev-deindustrialization'],
    use: "Use it in a CCOT essay on labor from the Gilded Age to the present: compare federal intervention against strikers in 1877 and 1894 with 1981, and contrast with New Deal support for unions.",
    essays: ['labor movement', 'rise of conservatism'], src: [S311] });

  H.ev({ id: 'ev-deregulation', u: 9, t: ['9.2', '9.4'], sk: ['cause', 'cc'], type: 'economic', name: 'Deregulation', date: 'Late 1970s–2000s', y: 1978, y2: 2000,
    def: "Reduction of government rules on industries such as airlines, trucking, banking, telecommunications and energy, and looser enforcement of some environmental and workplace rules.",
    ctx: "It began under Carter (airline deregulation, 1978) and accelerated under Reagan, who argued regulation stifled growth; Congress later loosened financial rules in the 1990s.",
    sig: "It reversed the Progressive and New Deal trend toward regulating business and reflected growing faith in markets across both parties.",
    causes: "Stagflation, business lobbying, free-market economics and distrust of federal bureaucracy.",
    effects: "Lower prices in some industries, the savings and loan crisis of the late 1980s and riskier financial practices that contributed to the 2008 crisis.",
    th: ['WXT', 'PCE'], rel: ['ev-reaganomics', 'ev-great-recession'],
    use: "Use it to trace the changing role of government in the economy from the Progressive Era to 2008; the savings and loan crisis and 2008 crash supply complexity.",
    essays: ['role of government in economy', 'Progressivism compared'], src: [S311, S322] });

  H.ev({ id: 'ev-aids-crisis', u: 9, t: ['9.2', '9.6'], sk: ['cause', 'cc'], type: 'social', name: 'AIDS epidemic', date: '1981 onward', y: 1981,
    def: "Epidemic of acquired immunodeficiency syndrome, caused by HIV, first identified among American gay men in 1981; it killed tens of thousands of Americans during the 1980s.",
    ctx: "It emerged as the religious right was gaining influence and the gay rights movement was growing after Stonewall.",
    sig: "The epidemic increased stigma against gay men but also mobilized activists, who pressed for research funding and faster drug approval.",
    causes: "A new virus spread through sexual contact, shared needles and blood transfusions before testing existed.",
    effects: "Activism by groups such as ACT UP, the Ryan White CARE Act (1990), new treatments in the mid-1990s and a stronger, more organized LGBTQ rights movement.",
    th: ['SOC', 'PCE', 'ARC'], rel: ['ev-culture-wars', 'ev-obergefell'],
    use: "Use it to show how the gay rights movement changed from the 1970s to 2015 and how activists pressured government to act.",
    essays: ['civil rights movements expand', 'culture wars'], src: [S312] });

  H.ev({ id: 'ev-contract-with-america', u: 9, t: ['9.2'], sk: ['cause', 'cc'], type: 'event', name: 'Contract with America and the 1994 midterm elections', date: '1994', y: 1994,
    def: "Republican campaign platform led by Newt Gingrich promising tax cuts, welfare reform, a balanced budget and other measures; Republicans won both houses of Congress, the House for the first time in four decades.",
    ctx: "Clinton's failed health care plan and a 1993 tax increase on high earners energized conservative voters.",
    sig: "It confirmed that conservatism had outlived Reagan and pushed Clinton toward the political center.",
    causes: "Backlash against Clinton's early agenda, continued Southern realignment and effective national campaigning on a single platform.",
    effects: "Government shutdowns in 1995–1996, welfare reform in 1996 and balanced budgets late in the decade.",
    th: ['PCE'], rel: ['ev-welfare-reform', 'ev-clinton-third-way'],
    use: "Use it to argue that conservative goals continued to shape policy in the 1990s even under a Democratic president.",
    essays: ['rise of conservatism', 'party politics'], src: [S311, S314] });

  H.ev({ id: 'ev-clinton-third-way', u: 9, t: ['9.2', '9.4'], sk: ['comp', 'cc'], type: 'person', name: "Bill Clinton and the 'New Democrats'", date: 'President 1993–2001', y: 1993, y2: 2001,
    def: "Democratic president who pursued a centrist 'Third Way' combining support for free trade, deficit reduction and welfare reform with moderate social programs.",
    ctx: "After three straight Republican presidential victories, Democrats such as Clinton argued the party had to accept parts of the conservative agenda to win.",
    sig: "His presidency showed conservatism's influence on both parties; in 1996 he declared that 'the era of big government is over.'",
    causes: "Reagan's electoral success and the 1994 Republican takeover of Congress.",
    effects: "NAFTA, welfare reform, budget surpluses (1998–2001) and a strong 1990s economy; his impeachment in 1998 deepened partisan conflict.",
    th: ['PCE', 'WXT'], rel: ['ev-welfare-reform', 'ev-nafta', 'ev-contract-with-america'],
    use: "Use him for complexity: a Democrat who adopted conservative positions shows how far the political center moved after 1980.",
    essays: ['rise of conservatism', 'role of government'], src: [S314] });

  H.ev({ id: 'ev-welfare-reform', u: 9, t: ['9.2'], sk: ['cc', 'cause'], type: 'law', name: 'Personal Responsibility and Work Opportunity Reconciliation Act (welfare reform)', date: '1996', y: 1996,
    def: "Law that ended Aid to Families with Dependent Children and replaced it with Temporary Assistance for Needy Families, block grants to states with work requirements and a five-year lifetime limit on benefits.",
    ctx: "Conservatives had long criticized welfare as encouraging dependency, and Clinton had promised to 'end welfare as we know it.'",
    sig: "It ended a federal cash-assistance entitlement that dated to the Social Security Act of 1935.",
    causes: "The 1994 Republican Congress, Clinton's centrism and public criticism of welfare programs.",
    effects: "Welfare rolls fell sharply; scholars still debate its effects on poverty, especially during later recessions.",
    th: ['PCE', 'SOC'], rel: ['ev-contract-with-america', 'ev-clinton-third-way'],
    use: "Use it as a bookend with the Social Security Act (1935) in a CCOT essay on the federal safety net.",
    essays: ['New Deal legacy', 'role of government'], src: [S314, CG('H.R.3734, Personal Responsibility and Work Opportunity Reconciliation Act of 1996', '104th-congress', 'house-bill/3734')] });

  H.ev({ id: 'ev-culture-wars', u: 9, t: ['9.1', '9.2', '9.6'], sk: ['cc', 'comp'], type: 'social', name: 'Culture wars', date: '1980s–present', y: 1988,
    def: "Ongoing political conflicts over values and identity, including abortion, school prayer, gun rights, LGBTQ rights, the teaching of history and the role of religion in public life.",
    ctx: "The social changes of the 1960s and 1970s divided Americans along lines of religion, region and education.",
    sig: "These conflicts drove party polarization, so that religious practice and urban or rural residence became strong predictors of voting.",
    causes: "The sexual revolution, Roe v. Wade, the religious right, secularization and new rights movements.",
    effects: "Bitter fights over judicial nominations, state ballot measures and federal policies such as Don't Ask, Don't Tell (1993) and the Defense of Marriage Act (1996).",
    th: ['ARC', 'NAT', 'PCE'], rel: ['ev-religious-right', 'ev-obergefell', 'ev-aids-crisis'],
    use: "Use it to explain continuity in debates over national identity and values, comparing the 1920s (Scopes trial, Prohibition) with the 1980s–2000s.",
    essays: ['1920s compared', 'polarization', 'national identity'], src: [S312, S325] });

  // 9.3 End of the Cold War
  H.ev({ id: 'ev-reagan-doctrine', u: 9, t: ['9.3', '9.7'], sk: ['cause', 'comp'], type: 'idea', name: 'Reagan Doctrine', date: '1980s', y: 1985,
    def: "Policy of supporting anticommunist insurgents fighting Soviet-backed governments, including the mujahideen in Afghanistan and the Contras in Nicaragua.",
    ctx: "Détente had collapsed after the Soviet invasion of Afghanistan (1979), and Reagan sought to roll back, not only contain, Soviet influence.",
    sig: "It raised the cost of Soviet commitments abroad but drew the United States into controversial covert wars.",
    causes: "Reagan's anticommunism and the view that détente had allowed Soviet expansion.",
    effects: "Soviet withdrawal from Afghanistan (1988–1989), the Iran-Contra scandal and, as an unintended effect, a heavily armed Afghanistan where the Taliban and al-Qaeda later operated.",
    th: ['WOR'], rel: ['ev-iran-contra', 'ev-sdi', 'ev-afghanistan-war'],
    use: "Use it to compare containment under Truman with rollback in the 1980s, or as a long-term cause of later conflicts in Afghanistan.",
    essays: ['Cold War foreign policy', 'end of the Cold War'], src: [S313] });

  H.ev({ id: 'ev-sdi', u: 9, t: ['9.3'], sk: ['cause'], type: 'event', name: "Strategic Defense Initiative ('Star Wars')", date: 'March 1983', y: 1983,
    def: "Reagan's proposal for a system of space- and ground-based weapons to destroy incoming Soviet nuclear missiles.",
    ctx: "It came during a sharp military buildup and rising Cold War tension early in Reagan's presidency.",
    sig: "Critics doubted it could work and said it undermined deterrence; Soviet leaders feared they could not afford to match it.",
    causes: "Reagan's dislike of mutually assured destruction and his confidence in American technology.",
    effects: "It complicated arms talks (it was a sticking point at the 1986 Reykjavik summit) and added pressure on the strained Soviet economy.",
    th: ['WOR', 'WXT'], rel: ['ev-reagan-doctrine', 'ev-gorbachev', 'ev-inf-treaty'],
    use: "Use it as evidence for the interpretation that U.S. pressure helped end the Cold War, and balance it with Soviet internal causes.",
    essays: ['end of the Cold War'], src: [S313] });

  H.ev({ id: 'ev-iran-contra', u: 9, t: ['9.3'], sk: ['comp', 'cause'], type: 'event', name: 'Iran-Contra affair', date: 'Revealed November 1986', y: 1986,
    def: "Scandal in which Reagan administration officials secretly sold arms to Iran, hoping to free American hostages in Lebanon, and diverted profits to the Nicaraguan Contras despite a congressional ban on such aid (the Boland Amendment).",
    ctx: "The administration was committed to the Contras under the Reagan Doctrine, while Congress had cut off military aid to them.",
    sig: "It raised constitutional questions about executive power and secret foreign policy, echoing Watergate.",
    causes: "Determination to aid the Contras and to free hostages, and a National Security Council staff acting outside normal oversight.",
    effects: "Congressional hearings, an independent counsel, convictions of several officials (some later overturned or pardoned) and damage to Reagan's reputation.",
    th: ['PCE', 'WOR'], rel: ['ev-reagan-doctrine', 'ev-reagan'],
    use: "Compare it with Watergate and the Pentagon Papers to argue that conflicts over executive power and secrecy continued from Period 8 into Period 9.",
    essays: ['executive power', 'Cold War foreign policy'], src: [S311, S313] });

  H.ev({ id: 'ev-gorbachev', u: 9, t: ['9.3', '9.7'], sk: ['cause'], type: 'person', name: 'Mikhail Gorbachev', date: 'Soviet leader 1985–1991', y: 1985, y2: 1991,
    def: "Leader of the Soviet Union who introduced glasnost (political openness) and perestroika (economic restructuring) and negotiated arms reductions with the United States.",
    ctx: "He took power as the Soviet economy stagnated and the war in Afghanistan drained resources.",
    sig: "His reforms and his refusal to use force to keep Eastern European communist governments in power made a peaceful end to the Cold War possible.",
    causes: "Soviet economic decline, generational change in leadership and pressure from the arms race.",
    effects: "The INF Treaty, the revolutions of 1989, German reunification and, unintentionally, the breakup of the Soviet Union in 1991.",
    th: ['WOR'], rel: ['ev-inf-treaty', 'ev-fall-berlin-wall', 'ev-soviet-collapse'],
    use: "Use him to qualify a 'Reagan won the Cold War' argument by showing that Soviet internal choices were also decisive.",
    essays: ['end of the Cold War'], src: [S313] });

  H.ev({ id: 'ev-inf-treaty', u: 9, t: ['9.3'], sk: ['cc', 'comp'], type: 'diplomacy', name: 'Intermediate-Range Nuclear Forces (INF) Treaty', date: 'December 1987', y: 1987,
    def: "Treaty signed by Reagan and Gorbachev that eliminated all U.S. and Soviet ground-launched missiles with ranges of roughly 500 to 5,500 kilometers.",
    ctx: "It followed summits at Geneva (1985) and Reykjavik (1986) and a European controversy over new missiles deployed in the early 1980s.",
    sig: "It was the first treaty to abolish an entire class of nuclear weapons and included on-site inspections.",
    causes: "Gorbachev's need to reduce military spending and Reagan's shift toward negotiation in his second term.",
    effects: "Built trust that led to further arms control (START I, 1991); the United States withdrew from the treaty in 2019, citing Russian violations.",
    th: ['WOR'], rel: ['ev-gorbachev', 'ev-sdi', 'ev-reagan'],
    use: "Use it to show change within Reagan's own presidency, from confrontation to negotiation, in a CCOT essay on Cold War diplomacy.",
    essays: ['end of the Cold War', 'arms control'], src: [S313] });

  H.ev({ id: 'ev-tear-down-this-wall', u: 9, t: ['9.3'], sk: ['cause'], type: 'source', name: "Reagan's Brandenburg Gate speech ('Tear down this wall')", date: 'June 12, 1987', y: 1987,
    def: "Speech in West Berlin in which Reagan challenged the Soviet leader: 'Mr. Gorbachev, tear down this wall!'",
    ctx: "Delivered as Gorbachev was promoting reform, when the Berlin Wall still symbolized the division of Europe.",
    sig: "It expressed Reagan's view that freedom and markets would defeat communism and became a famous symbol of the late Cold War.",
    causes: "Reagan's moral framing of the Cold War and the desire to test Gorbachev's commitment to openness.",
    effects: "Its immediate impact was limited, but it is often cited after the wall opened in 1989; historians caution against treating it as a cause of the Soviet collapse on its own.",
    th: ['WOR', 'NAT'], rel: ['ev-fall-berlin-wall', 'ev-gorbachev'],
    use: "In a DBQ or SAQ, source it carefully: a public speech aimed at Western and Eastern European audiences, useful for showing the administration's purpose and ideology.",
    essays: ['end of the Cold War'], src: [{ t: 'Ronald Reagan Presidential Library, Remarks on East-West Relations at the Brandenburg Gate in West Berlin (1987)', url: 'https://www.reaganlibrary.gov/archives/speech/remarks-east-west-relations-brandenburg-gate-west-berlin' }, S313] });

  H.ev({ id: 'ev-fall-berlin-wall', u: 9, t: ['9.3'], sk: ['cause'], type: 'event', name: 'Fall of the Berlin Wall', date: 'November 9, 1989', y: 1989,
    def: "East German authorities opened the border crossings in the Berlin Wall, and crowds began tearing it down, during the largely peaceful revolutions of 1989 in Eastern Europe.",
    ctx: "Gorbachev had signaled that the Soviet Union would not intervene militarily, and reform movements were spreading across Eastern Europe.",
    sig: "It symbolized the end of the division of Europe and of communist rule in Eastern Europe.",
    causes: "Mass protests and emigration from East Germany, Gorbachev's non-intervention and economic failure in the Soviet bloc.",
    effects: "German reunification within NATO (1990) and pressure that contributed to the breakup of the Soviet Union.",
    th: ['WOR'], rel: ['ev-tear-down-this-wall', 'ev-soviet-collapse', 'ev-gorbachev'],
    use: "Use it as the symbolic end point in an essay on the Cold War from 1945 (Berlin crisis) to 1989.",
    essays: ['end of the Cold War', 'Cold War 1945-1991'], src: [S311, S313] });

  H.ev({ id: 'ev-soviet-collapse', u: 9, t: ['9.3', '9.7'], sk: ['cause', 'cc'], type: 'event', name: 'Collapse of the Soviet Union', date: 'December 1991', y: 1991,
    def: "The Soviet Union dissolved into 15 independent countries after a failed hard-line coup in August 1991 weakened Gorbachev and the central government.",
    ctx: "Economic crisis, nationalist movements in the republics and the loss of Eastern Europe undermined Soviet authority.",
    sig: "It ended the Cold War and left the United States as the world's only superpower.",
    causes: "Long-term economic stagnation, the costs of the arms race and Afghanistan, Gorbachev's reforms and U.S. and Western pressure; historians weigh these differently.",
    effects: "A search for a new U.S. foreign policy, reduced defense budgets in the 1990s ('peace dividend'), NATO expansion and new regional conflicts.",
    th: ['WOR'], rel: ['ev-gorbachev', 'ev-fall-berlin-wall', 'ev-persian-gulf-war'],
    use: "Use it as the endpoint of a causation essay on the end of the Cold War; ranking internal and external causes earns complexity.",
    essays: ['end of the Cold War', 'U.S. role in the world'], src: [S313] });

  H.ev({ id: 'ev-persian-gulf-war', u: 9, t: ['9.3'], sk: ['comp'], type: 'war', name: 'Persian Gulf War (Operation Desert Storm)', date: '1990–1991', y: 1991,
    def: "War in which a U.S.-led, UN-authorized coalition expelled Iraqi forces from Kuwait after Saddam Hussein's invasion in August 1990; the ground campaign lasted about 100 hours.",
    ctx: "The Cold War was ending, so the Soviet Union did not block UN action; the Persian Gulf's oil made the region strategically vital.",
    sig: "It displayed U.S. military dominance, and President George H. W. Bush described the hope of a cooperative 'new world order.'",
    causes: "Iraq's seizure of Kuwait, fears for Saudi Arabia and Gulf oil supplies, and the new possibility of great-power cooperation.",
    effects: "Saddam Hussein remained in power; U.S. troops stayed in the region, which Osama bin Laden cited as a grievance, and conflict with Iraq continued until the 2003 invasion.",
    th: ['WOR'], rel: ['ev-soviet-collapse', 'ev-iraq-war'],
    use: "Compare it with the 2003 Iraq War: broad coalition and limited goals in 1991 versus regime change with weaker international support in 2003.",
    essays: ['U.S. role in the world', 'post-Cold War foreign policy'], src: [S313] });

  H.ev({ id: 'ev-balkans-intervention', u: 9, t: ['9.3'], sk: ['comp', 'cc'], type: 'war', name: 'Interventions in Somalia, Bosnia and Kosovo', date: '1992–1999', y: 1995, y2: 1999,
    def: "Post-Cold War U.S. military actions for humanitarian and peacekeeping goals: a mission in Somalia that ended after a deadly 1993 battle in Mogadishu, NATO air strikes that helped end the Bosnian war (Dayton Accords, 1995) and a NATO air campaign over Kosovo (1999).",
    ctx: "With the Soviet threat gone, Americans debated whether to use force to stop ethnic violence and genocide abroad; the United States did not intervene in Rwanda (1994).",
    sig: "They showed both the reach and the limits of U.S. power and willingness in a world without a rival superpower.",
    causes: "The breakup of Yugoslavia, ethnic cleansing, state collapse in Somalia and televised humanitarian crises.",
    effects: "Peace agreements in the Balkans, U.S. peacekeepers in Bosnia, and lasting caution about ground troops in humanitarian missions.",
    th: ['WOR'], rel: ['ev-persian-gulf-war', 'ev-clinton-third-way'],
    use: "Use it to compare post-Cold War debates over intervention with the debate over imperialism in the 1890s or isolationism in the 1930s.",
    essays: ['U.S. role in the world', 'interventionism'], src: [S314] });

  // 9.4 A changing economy
  H.ev({ id: 'ev-deindustrialization', u: 9, t: ['9.4', '9.7'], sk: ['cause', 'cc'], type: 'economic', name: 'Deindustrialization and the Rust Belt', date: '1970s–2000s', y: 1980, y2: 2000,
    def: "Steep decline in manufacturing employment, especially in steel, autos and textiles, in the industrial Northeast and Midwest, which became known as the Rust Belt.",
    ctx: "Foreign competition, high energy costs and automation hit American factories from the 1970s, and companies moved production to the Sun Belt and abroad.",
    sig: "It ended the era of high-wage blue-collar jobs that had built the postwar middle class and weakened unions.",
    causes: "Global competition, automation, plant relocation and, later, trade agreements and imports from China.",
    effects: "Job losses and population decline in industrial cities, growth of the service economy, union decline and political resentment in affected regions.",
    th: ['WXT', 'GEO', 'SOC'], rel: ['ev-patco-strike', 'ev-nafta', 'ev-income-inequality', 'ev-sun-belt-growth'],
    use: "Use it for a CCOT essay on the economy from 1945 to 2000 or to explain regional shifts in population and political power.",
    essays: ['economy after 1945', 'labor', 'regional change'], src: [S313] });

  H.ev({ id: 'ev-digital-revolution', u: 9, t: ['9.4', '9.1'], sk: ['cc', 'comp'], type: 'economic', name: 'Digital revolution: personal computers and the internet', date: '1980s–2000s', y: 1991,
    def: "Spread of personal computers in the 1980s and of the internet and World Wide Web in the 1990s, followed by mobile phones and social media, which transformed work, communication and commerce.",
    ctx: "The internet grew out of a Defense Department research network begun in the 1960s; companies such as Apple, IBM and Microsoft brought computers into homes and offices.",
    sig: "It created new industries and wealth, raised demand for educated workers and reshaped how Americans got news and took part in politics.",
    causes: "Government-funded research, cheaper microchips, venture capital and commercial opening of the internet in the early 1990s.",
    effects: "The 1990s boom and dot-com bubble, e-commerce, automation of routine jobs and new debates over privacy and misinformation.",
    th: ['WXT', 'ARC'], rel: ['ev-dot-com-bubble', 'ev-income-inequality'],
    use: "Compare it with the market revolution or the second industrial revolution in an essay on how technology changed the economy and society.",
    essays: ['technology and society', 'industrialization compared'], src: [S311, S314] });

  H.ev({ id: 'ev-dot-com-bubble', u: 9, t: ['9.4'], sk: ['cause', 'comp'], type: 'economic', name: 'Dot-com boom and bust', date: '1995–2001', y: 1999, y2: 2001,
    def: "Speculative surge in the stock prices of internet companies in the late 1990s, followed by a crash in 2000–2001 that wiped out many firms.",
    ctx: "The 1990s saw low inflation, rising productivity and enthusiasm for the 'new economy' of computers and the internet.",
    sig: "It showed both the transformative promise of technology and the risks of speculative investment.",
    causes: "Rapid internet growth, easy access to investment capital and investor optimism.",
    effects: "A mild recession in 2001; surviving firms such as Amazon and Google became dominant; low interest rates afterward helped fuel the housing boom.",
    th: ['WXT'], rel: ['ev-digital-revolution', 'ev-great-recession'],
    use: "Compare it with speculation in the 1920s stock market to show continuity in boom-bust cycles.",
    essays: ['economic cycles', 'technology and society'], src: [S314] });

  H.ev({ id: 'ev-nafta', u: 9, t: ['9.4'], sk: ['cause', 'comp'], type: 'diplomacy', name: 'North American Free Trade Agreement (NAFTA)', date: 'Took effect January 1, 1994', y: 1994,
    def: "Agreement that phased out most tariffs and trade barriers among the United States, Canada and Mexico.",
    ctx: "Negotiated under George H. W. Bush and passed in 1993 with Clinton's support and more Republican than Democratic votes in Congress.",
    sig: "It symbolized the bipartisan embrace of globalization and free trade in the 1990s.",
    causes: "Faith in free markets, business support for access to Mexican labor and markets, and post-Cold War economic optimism.",
    effects: "Trade among the three countries grew greatly; critics blamed it for manufacturing job losses; it was replaced by the USMCA in 2020.",
    th: ['WXT', 'WOR'], rel: ['ev-deindustrialization', 'ev-clinton-third-way'],
    use: "Use it as evidence of globalization in an essay on the economy, and pair it with union opposition to show a debate over its effects.",
    essays: ['globalization', 'economy after 1945'], src: [S314, CG('H.R.3450, North American Free Trade Agreement Implementation Act', '103rd-congress', 'house-bill/3450')] });

  H.ev({ id: 'ev-income-inequality', u: 9, t: ['9.4', '9.6'], sk: ['cause', 'cc'], type: 'economic', name: 'Rising income inequality', date: '1980–present', y: 1980,
    def: "Widening gap between the highest earners and other Americans after about 1980, as real wages for many workers stagnated while top incomes and wealth rose sharply.",
    ctx: "It reversed the mid-century trend toward a more equal income distribution.",
    sig: "It became a central political issue, raised in movements such as Occupy Wall Street (2011) and in debates over taxes and trade.",
    causes: "Economists debate the weight of technological change, globalization, deindustrialization, union decline and tax policy.",
    effects: "Pressure on the middle class, increased household debt and political discontent on both left and right.",
    th: ['WXT', 'SOC'], rel: ['ev-reaganomics', 'ev-deindustrialization', 'ev-great-recession'],
    use: "Compare it with the Gilded Age in a comparison essay; label the 'second Gilded Age' idea as an interpretation.",
    essays: ['Gilded Age compared', 'economy after 1945'], src: [S313, S322] });

  H.ev({ id: 'ev-great-recession', u: 9, t: ['9.4', '9.6', '9.7'], sk: ['cause', 'comp'], type: 'economic', name: 'Financial crisis and Great Recession', date: '2007–2009', y: 2008,
    def: "Severe economic downturn triggered by the collapse of the housing bubble and the failure of major financial institutions, including Lehman Brothers in September 2008.",
    ctx: "Deregulated financial markets had sold complex securities based on risky subprime mortgages.",
    sig: "It was the worst downturn since the Great Depression and renewed debates over regulation, bailouts and inequality.",
    causes: "A housing bubble, risky lending, high leverage at financial firms and weak oversight.",
    effects: "TARP bank rescues (2008), a large stimulus (2009), the Dodd-Frank financial reform law (2010), unemployment near 10 percent in 2009, and political movements such as the Tea Party and Occupy Wall Street.",
    th: ['WXT', 'PCE'], rel: ['ev-deregulation', 'ev-income-inequality', 'ev-obama-election'],
    use: "Compare it with the Great Depression: similar speculative causes, but a faster and larger federal response shaped by the lessons of the 1930s.",
    essays: ['Great Depression compared', 'role of government in economy'], src: [S322, S324] });

  // 9.5 Migration and immigration
  H.ev({ id: 'ev-immigration-since-1965', u: 9, t: ['9.5', '9.7'], sk: ['cause', 'comp'], type: 'social', name: 'Immigration from Latin America and Asia', date: '1970s–2000s', y: 1990,
    def: "Large-scale immigration, mostly from Mexico, Central America, the Caribbean and Asia, that made the United States far more diverse; by the early 2000s Hispanic Americans were the largest minority group.",
    ctx: "The Immigration and Nationality Act of 1965 ended national-origins quotas, and economic and political crises abroad pushed many to emigrate.",
    sig: "It changed the country's demographic makeup, language, religion, food and politics.",
    causes: "The 1965 act's family-reunification preferences, wars in Central America and Southeast Asia, Mexican economic crises and U.S. demand for labor.",
    effects: "Growth of Latino and Asian American communities, new nativist movements, debates over unauthorized immigration and shifts in party coalitions.",
    th: ['MIG', 'NAT', 'SOC'], rel: ['ev-irca', 'ev-prop-187', 'ev-sun-belt-growth', 'ev-daca'],
    use: "Compare it with the 1880–1924 wave (sources, destinations, nativist responses) in a comparison or CCOT essay on immigration.",
    essays: ['immigration compared', 'national identity'], src: [S323] });

  H.ev({ id: 'ev-irca', u: 9, t: ['9.5'], sk: ['comp', 'cc'], type: 'law', name: 'Immigration Reform and Control Act (IRCA)', date: '1986', y: 1986,
    def: "Law signed by Reagan that granted legal status to unauthorized immigrants who had lived in the United States since before 1982 (about 3 million eventually qualified) and penalized employers who knowingly hired unauthorized workers.",
    ctx: "Unauthorized immigration from Mexico and Central America had grown, and Congress sought a compromise between legalization and enforcement.",
    sig: "It was the largest legalization program in U.S. history and the first federal penalty on employers for hiring unauthorized workers.",
    causes: "Rising unauthorized immigration, agricultural labor needs and bipartisan pressure for reform.",
    effects: "Legalized millions, but weak enforcement of employer penalties meant unauthorized immigration continued, shaping later debates.",
    th: ['MIG', 'PCE'], rel: ['ev-immigration-since-1965', 'ev-prop-187'],
    use: "Use it as a balanced example of immigration policy; contrast it with the restrictive quota acts of the 1920s.",
    essays: ['immigration policy'], src: [S323, CG('S.1200, Immigration Reform and Control Act of 1986', '99th-congress', 'senate-bill/1200')] });

  H.ev({ id: 'ev-prop-187', u: 9, t: ['9.5'], sk: ['comp'], type: 'event', name: 'California Proposition 187', date: '1994', y: 1994,
    def: "California ballot measure, approved by voters, that sought to deny most public services, including public schooling and non-emergency health care, to unauthorized immigrants; courts blocked it from taking effect.",
    ctx: "A recession in California and fast growth of the immigrant population fueled anxiety about costs.",
    sig: "It showed renewed nativism and the role of states in immigration politics.",
    causes: "Economic recession, perceived fiscal burdens and fears of cultural change.",
    effects: "Court rulings struck it down; Latino political mobilization in California increased and shifted the state toward the Democratic Party.",
    th: ['MIG', 'NAT', 'PCE'], rel: ['ev-immigration-since-1965', 'ev-irca'],
    use: "Compare it with the Know-Nothings or the 1920s nativist movement to show continuity in responses to immigration.",
    essays: ['nativism compared', 'immigration'], src: [S314, S322] });

  H.ev({ id: 'ev-daca', u: 9, t: ['9.5', '9.6'], sk: ['cc'], type: 'reform', name: 'Deferred Action for Childhood Arrivals (DACA)', date: 'June 2012', y: 2012,
    def: "Executive branch policy that allowed many unauthorized immigrants brought to the country as children to apply for temporary protection from deportation and for work permits.",
    ctx: "Congress had repeatedly failed to pass the DREAM Act and comprehensive immigration reform.",
    sig: "It showed the shift of immigration policy from Congress to executive action and the courts.",
    causes: "Congressional deadlock and activism by young immigrants known as 'Dreamers.'",
    effects: "Hundreds of thousands received protection, but the policy faced repeated legal and political challenges.",
    th: ['MIG', 'PCE'], rel: ['ev-immigration-since-1965', 'ev-obama-election'],
    use: "Use it to show continuity in unresolved immigration debates after IRCA and the growing use of executive power.",
    essays: ['immigration policy', 'executive power'], src: [S325, { t: 'U.S. Citizenship and Immigration Services, Consideration of Deferred Action for Childhood Arrivals (DACA)' }] });

  H.ev({ id: 'ev-sun-belt-growth', u: 9, t: ['9.5', '9.2'], sk: ['cause', 'cc'], type: 'place', name: 'Growth of the Sun Belt', date: '1970s–2000s', y: 1990,
    def: "Rapid population and economic growth of the Southern and Western states, from Florida and Georgia to Texas, Arizona and California.",
    ctx: "Growth began with World War II and Cold War defense spending and accelerated as industry and retirees moved south and west.",
    sig: "Through reapportionment the region gained House seats and electoral votes, and its suburbs became centers of conservative politics.",
    causes: "Defense and aerospace industries, air conditioning, lower costs and taxes, weaker unions and retirement migration.",
    effects: "A shift of political power away from the Northeast and Midwest; growing Latino populations later made some Sun Belt states more competitive.",
    th: ['MIG', 'GEO', 'PCE'], rel: ['ev-deindustrialization', 'ev-immigration-since-1965', 'ev-election-1980'],
    use: "Use it as a geographic cause of conservatism's rise and as evidence of continuity in westward and southward migration since 1945.",
    essays: ['migration after 1945', 'rise of conservatism'], src: [S311, { t: 'U.S. Census Bureau, apportionment results for the 1980–2020 decennial censuses' }] });

  // 9.6 Challenges of the 21st century
  H.ev({ id: 'ev-bush-v-gore', u: 9, t: ['9.6'], sk: ['cause'], type: 'court', name: 'Bush v. Gore', date: 'December 12, 2000', y: 2000,
    def: "Supreme Court decision that halted the recount of presidential ballots in Florida, effectively deciding the 2000 election for George W. Bush, who had lost the national popular vote.",
    ctx: "Florida's result was extremely close, and counties used different standards to judge disputed ballots.",
    sig: "It intensified partisan distrust and questions about the Electoral College and the Court's role in politics.",
    causes: "A razor-thin margin, flawed ballots and disputes over recount standards.",
    effects: "Bush's presidency; later election reforms such as the Help America Vote Act (2002); lasting partisan bitterness.",
    th: ['PCE'], rel: ['ev-culture-wars', 'ev-september-11'],
    use: "Use it as evidence of growing polarization and of the courts' expanding role in political disputes.",
    essays: ['polarization', 'Supreme Court and politics'], src: [{ t: 'Oyez, Bush v. Gore (2000)', url: 'https://www.oyez.org/cases/2000/00-949' }, S314] });

  H.ev({ id: 'ev-september-11', u: 9, t: ['9.6', '9.1', '9.7'], sk: ['cause'], type: 'event', name: 'September 11 attacks', date: 'September 11, 2001', y: 2001,
    def: "Coordinated attacks by al-Qaeda hijackers who crashed airliners into the World Trade Center and the Pentagon; a fourth plane crashed in Pennsylvania. Nearly 3,000 people were killed.",
    ctx: "Al-Qaeda, led by Osama bin Laden, had attacked U.S. targets in the 1990s and opposed the U.S. military presence in the Middle East.",
    sig: "The deadliest attack on U.S. soil, it redefined foreign and domestic policy around counterterrorism.",
    causes: "Islamist extremism, grievances against U.S. policy in the Middle East and failures in intelligence sharing identified by the 9/11 Commission.",
    effects: "Wars in Afghanistan and Iraq, the PATRIOT Act, the Department of Homeland Security, debates over civil liberties and a rise in anti-Muslim discrimination.",
    th: ['WOR', 'PCE', 'NAT'], rel: ['ev-afghanistan-war', 'ev-patriot-act', 'ev-dhs', 'ev-iraq-war'],
    use: "Use it as the turning point in an essay on U.S. foreign policy after the Cold War, or compare its effects with those of Pearl Harbor.",
    essays: ['U.S. role in the world', 'security and civil liberties'], src: [{ t: 'National Commission on Terrorist Attacks Upon the United States, The 9/11 Commission Report (2004)', url: 'https://www.9-11commission.gov/report/' }, S321] });

  H.ev({ id: 'ev-afghanistan-war', u: 9, t: ['9.6'], sk: ['cause', 'comp'], type: 'war', name: 'War in Afghanistan', date: '2001–2021', y: 2001, y2: 2021,
    def: "U.S.-led war that began in October 2001 to destroy al-Qaeda and overthrow the Taliban government that sheltered it; it became the longest war in U.S. history.",
    ctx: "It followed the 9/11 attacks and had broad domestic and international support, including NATO's first invocation of its mutual-defense clause.",
    sig: "It began the War on Terror and showed the difficulty of nation-building against an insurgency.",
    causes: "The 9/11 attacks and the Taliban's refusal to hand over bin Laden.",
    effects: "The Taliban fell in 2001 but regrouped; U.S. forces killed bin Laden in Pakistan in 2011; the United States withdrew in 2021 and the Taliban returned to power.",
    th: ['WOR'], rel: ['ev-september-11', 'ev-reagan-doctrine', 'ev-iraq-war'],
    use: "Compare it with Vietnam to discuss the limits of U.S. military power against insurgencies.",
    essays: ['War on Terror', 'Vietnam compared'], src: [S321, S324] });

  H.ev({ id: 'ev-patriot-act', u: 9, t: ['9.6'], sk: ['cc', 'comp'], type: 'law', name: 'USA PATRIOT Act', date: 'October 2001', y: 2001,
    def: "Law passed weeks after 9/11 that expanded the government's powers of surveillance, searches and information sharing to investigate terrorism.",
    ctx: "Congress acted quickly and with large majorities in the climate of fear after the attacks.",
    sig: "It became the center of a debate over how much liberty Americans should give up for security.",
    causes: "The 9/11 attacks and evidence that agencies had failed to share intelligence.",
    effects: "Expanded surveillance programs, later revealed in part and partly curtailed by the USA FREEDOM Act (2015); continuing civil liberties challenges.",
    th: ['PCE', 'NAT'], rel: ['ev-september-11', 'ev-dhs'],
    use: "Use it in a CCOT essay on civil liberties in wartime alongside the Alien and Sedition Acts, the Espionage Act and Japanese American incarceration.",
    essays: ['security and civil liberties'], src: [S321, CG('H.R.3162, USA PATRIOT Act', '107th-congress', 'house-bill/3162')] });

  H.ev({ id: 'ev-dhs', u: 9, t: ['9.6', '9.5'], sk: ['cc'], type: 'institution', name: 'Department of Homeland Security', date: 'Created 2002', y: 2002,
    def: "Cabinet department created by the Homeland Security Act of 2002 that merged 22 federal agencies, including immigration, customs, the Coast Guard and emergency management.",
    ctx: "It was the largest federal reorganization since the creation of the Defense Department after World War II.",
    sig: "It made border and immigration control part of national security policy.",
    causes: "The 9/11 attacks and criticism of poor coordination among agencies.",
    effects: "Expanded border enforcement and airport security; its emergency agency, FEMA, was criticized for its response to Hurricane Katrina (2005).",
    th: ['PCE', 'MIG'], rel: ['ev-september-11', 'ev-patriot-act'],
    use: "Compare it with the National Security Act of 1947 to show how new threats reshaped the federal government.",
    essays: ['growth of federal power', 'security and civil liberties'], src: [S321, CG('H.R.5005, Homeland Security Act of 2002', '107th-congress', 'house-bill/5005')] });

  H.ev({ id: 'ev-iraq-war', u: 9, t: ['9.6', '9.7'], sk: ['cause', 'comp'], type: 'war', name: 'Iraq War', date: '2003–2011', y: 2003, y2: 2011,
    def: "War in which the United States and a smaller coalition invaded Iraq and overthrew Saddam Hussein, citing claims about weapons of mass destruction and terrorist links; no stockpiles of such weapons were found.",
    ctx: "After 9/11 the Bush administration argued for preventive action against potential threats (the 'Bush Doctrine').",
    sig: "It divided Americans and allies and became a model of the risks of preventive war and occupation.",
    causes: "Fears heightened by 9/11, flawed intelligence, unresolved conflict with Iraq since 1991 and the administration's goal of spreading democracy in the region.",
    effects: "Thousands of American and far more Iraqi deaths, an insurgency and sectarian violence, the rise of the Islamic State, and a U.S. withdrawal in 2011.",
    th: ['WOR', 'PCE'], rel: ['ev-persian-gulf-war', 'ev-september-11', 'ev-afghanistan-war'],
    use: "Compare it with the Spanish-American War or Vietnam in an essay on debates over American intervention abroad.",
    essays: ['War on Terror', 'interventionism'], src: [S321, S324] });

  H.ev({ id: 'ev-obama-election', u: 9, t: ['9.6'], sk: ['cc'], type: 'event', name: 'Election of Barack Obama', date: 'November 2008', y: 2008,
    def: "Barack Obama, a Democratic senator from Illinois, was elected the first African American president, during the financial crisis and the wars in Iraq and Afghanistan.",
    ctx: "Discontent with the Iraq War and the economic collapse hurt Republicans; young and minority voters turned out in large numbers.",
    sig: "A landmark in the history of civil rights, though racial inequality and tension continued.",
    causes: "The Great Recession, opposition to the Iraq War and a changing, more diverse electorate.",
    effects: "Stimulus spending, the Affordable Care Act, the end of U.S. combat in Iraq and strong conservative opposition (the Tea Party).",
    th: ['PCE', 'NAT', 'SOC'], rel: ['ev-affordable-care-act', 'ev-great-recession', 'ev-black-lives-matter'],
    use: "Use it to show both change and continuity in the civil rights story from Reconstruction to the 21st century.",
    essays: ['civil rights CCOT', 'polarization'], src: [S324] });

  H.ev({ id: 'ev-affordable-care-act', u: 9, t: ['9.6'], sk: ['cc', 'comp'], type: 'law', name: 'Patient Protection and Affordable Care Act', date: 'March 2010', y: 2010,
    def: "Health care law that expanded Medicaid, created subsidized insurance marketplaces, barred insurers from denying coverage for preexisting conditions and required most people to have insurance.",
    ctx: "Earlier efforts at national health insurance, under Truman and Clinton, had failed; millions of Americans lacked coverage.",
    sig: "The largest expansion of the social safety net since the Great Society, passed without Republican votes.",
    causes: "Rising health costs, the number of uninsured and Democratic control of Congress and the presidency.",
    effects: "A sharp drop in the uninsured rate; repeated repeal attempts; the Supreme Court upheld most of it (NFIB v. Sebelius, 2012) but made Medicaid expansion optional for states.",
    th: ['PCE', 'SOC'], rel: ['ev-obama-election', 'ev-welfare-reform'],
    use: "Use it to show that debates over the federal safety net continued from the New Deal and Great Society into the 21st century.",
    essays: ['role of government', 'Great Society compared'], src: [S324, CG('H.R.3590, Patient Protection and Affordable Care Act', '111th-congress', 'house-bill/3590')] });

  H.ev({ id: 'ev-climate-change', u: 9, t: ['9.6'], sk: ['cc'], type: 'idea', name: 'Climate change and energy policy debates', date: '1990s–present', y: 1997,
    def: "Political debates over how to respond to scientific evidence that human burning of fossil fuels is warming the planet, and over U.S. dependence on imported oil.",
    ctx: "The environmental movement of the 1960s and 1970s and the oil shocks had already made energy and pollution national issues.",
    sig: "Energy and climate became sharply partisan issues and shaped U.S. relations with other nations.",
    causes: "Growing scientific consensus, extreme weather, and economic interests tied to fossil fuels and to renewable energy.",
    effects: "The Kyoto Protocol (1997, never ratified by the Senate), the Paris Agreement (2015), repeated U.S. withdrawals and re-entries, and expanded domestic oil and gas production through hydraulic fracturing.",
    th: ['GEO', 'WOR', 'PCE'], rel: ['ev-obama-election', 'ev-september-11'],
    use: "Connect it to the environmental movement of Period 8 in a CCOT essay on environmental policy since the 1960s.",
    essays: ['environment CCOT', 'energy policy'], src: [S323, S324] });

  H.ev({ id: 'ev-black-lives-matter', u: 9, t: ['9.6'], sk: ['cc', 'comp'], type: 'movement', name: 'Black Lives Matter', date: '2013–present', y: 2013,
    def: "Movement protesting police violence and systemic racism, which began as a social media hashtag in 2013 after the acquittal in the killing of Trayvon Martin and grew through protests in Ferguson (2014) and nationwide in 2020.",
    ctx: "Despite civil rights laws and an African American president, disparities in policing, incarceration and wealth persisted.",
    sig: "It brought new attention to racial injustice and showed how digital media could organize mass protest.",
    causes: "High-profile police killings of unarmed Black Americans, video recordings shared online and long-term inequality.",
    effects: "Large protests, debates over police reform and public memory (such as Confederate monuments) and counter-movements.",
    th: ['SOC', 'NAT', 'PCE'], rel: ['ev-obama-election', 'ev-digital-revolution'],
    use: "Use it to show continuity in the African American freedom struggle from the 1960s civil rights movement to the 21st century, and change in organizing methods.",
    essays: ['civil rights CCOT'], src: [S325] });

  H.ev({ id: 'ev-obergefell', u: 9, t: ['9.6'], sk: ['cc'], type: 'court', name: 'Obergefell v. Hodges', date: 'June 26, 2015', y: 2015,
    def: "Supreme Court decision holding that the Fourteenth Amendment requires all states to license and recognize same-sex marriages.",
    ctx: "Gay rights activism since Stonewall (1969), the AIDS crisis, state court rulings and United States v. Windsor (2013), which struck down part of the Defense of Marriage Act, prepared the way.",
    sig: "A landmark in the expansion of civil rights through the courts, comparable in method to Brown v. Board of Education.",
    causes: "Decades of LGBTQ activism, changing public opinion and litigation in the states.",
    effects: "Same-sex marriage became legal nationwide; debates continued over religious liberty and LGBTQ rights.",
    th: ['SOC', 'PCE', 'NAT'], rel: ['ev-culture-wars', 'ev-aids-crisis'],
    use: "Use it to show how the Fourteenth Amendment has been used to expand rights from Brown (1954) to 2015.",
    essays: ['civil rights movements expand', 'Supreme Court and rights'], src: [{ t: 'Oyez, Obergefell v. Hodges (2015)', url: 'https://www.oyez.org/cases/2014/14-556' }, S324] });

  // Cards: comparisons and commonly confused pairs
  H.card({ id: 'ush9-c01', u: 9, t: '9.6', f: 'Persian Gulf War (1991) vs. Iraq War (2003)', b: '1991: UN-authorized broad coalition, limited goal of freeing Kuwait, Saddam left in power. 2003: smaller coalition, regime change justified by WMD claims that proved false, long occupation and insurgency.' });
  H.card({ id: 'ush9-c02', u: 9, t: '9.6', f: 'War in Afghanistan vs. Iraq War', b: 'Afghanistan (2001): direct response to 9/11 against al-Qaeda and the Taliban, broad support. Iraq (2003): preventive war against Saddam Hussein, far more divisive at home and abroad.' });
  H.card({ id: 'ush9-c03', u: 9, t: '9.2', f: 'Keynesian vs. supply-side economics', b: 'Keynesian (New Deal onward): government spending boosts demand in downturns. Supply-side (Reagan): tax cuts on income and investment boost production and growth.' });
  H.card({ id: 'ush9-c04', u: 9, t: '9.3', f: 'Glasnost vs. perestroika', b: 'Glasnost: political openness and freer speech. Perestroika: restructuring of the Soviet economy. Both were Gorbachev reforms in the late 1980s.' });
  H.card({ id: 'ush9-c05', u: 9, t: '9.3', f: 'Containment vs. the Reagan Doctrine', b: 'Containment (Truman, 1947): stop the spread of communism. Reagan Doctrine (1980s): actively support anticommunist rebels to roll back Soviet-backed governments.' });
  H.card({ id: 'ush9-c06', u: 9, t: '9.3', f: 'INF Treaty (1987) vs. START I (1991)', b: 'INF: Reagan and Gorbachev eliminate all intermediate-range ground-launched missiles. START I: George H. W. Bush and Gorbachev cut long-range strategic weapons.' });
  H.card({ id: 'ush9-c07', u: 9, t: '9.3', f: 'Iran-Contra vs. Watergate', b: 'Both: executive officials acted secretly outside the law and faced congressional hearings. Watergate (1972–1974) was domestic political spying and cover-up and led to Nixon\'s resignation; Iran-Contra (1986) involved secret foreign policy and Reagan stayed in office.' });
  H.card({ id: 'ush9-c08', u: 9, t: '9.5', f: '1965 Immigration Act vs. IRCA (1986)', b: '1965: ended national-origins quotas, opening the way to Latin American and Asian immigration. 1986 IRCA: legalized about 3 million unauthorized immigrants and penalized employers who hired unauthorized workers.' });
  H.card({ id: 'ush9-c09', u: 9, t: '9.5', f: 'Immigration 1880–1924 vs. after 1965', b: 'Then: mostly southern and eastern Europeans to industrial cities; answered by Chinese Exclusion and quotas. Now: mostly Latin Americans and Asians to the Sun Belt, West and suburbs; debates over legal status and border enforcement.' });
  H.card({ id: 'ush9-c10', u: 9, t: '9.4', f: 'Gilded Age vs. late 20th-century economy', b: 'Similar: new technology, huge fortunes, inequality, weak labor, debates over regulation. Different: 1880s growth was in manufacturing; after 1980 manufacturing jobs fell as services, finance and tech grew.' });
  H.card({ id: 'ush9-c11', u: 9, t: '9.4', f: 'Great Depression vs. Great Recession', b: 'Both followed speculative bubbles and bank failures. The 2008–2009 federal response (TARP, stimulus, Federal Reserve action) came much faster than in 1929–1933, and unemployment peaked near 10 percent rather than about 25 percent.' });
  H.card({ id: 'ush9-c12', u: 9, t: '9.6', f: 'Cold War vs. War on Terror', b: 'Cold War: rival superpower, containment and deterrence, Red Scare. War on Terror: non-state networks, intervention and homeland security, PATRIOT Act and Guantanamo debates.' });
  H.card({ id: 'ush9-c13', u: 9, t: '9.2', f: 'AFDC vs. TANF', b: 'AFDC (from the 1935 Social Security Act): federal cash-assistance entitlement. TANF (1996 welfare reform): state block grants with work requirements and a five-year lifetime limit.' });
  H.card({ id: 'ush9-c14', u: 9, t: '9.2', f: 'Moral Majority vs. Contract with America', b: 'Moral Majority (1979): Jerry Falwell\'s religious-right organization focused on social issues. Contract with America (1994): Newt Gingrich\'s Republican campaign platform on taxes, welfare and budgets.' });
})();
