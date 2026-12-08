// AP U.S. History Unit 2: evidence (see docs/apush-plan.md). Uses window.HIST helpers from core.js.
(function () {
  const H = window.HIST;
  const OS = 'https://openstax.org/books/us-history/pages/';
  const os = (slug, title) => ({ t: 'OpenStax, U.S. History, ' + title, url: OS + slug });
  const SPAIN = os('3-1-spanish-exploration-and-colonial-society', '3.1 Spanish Exploration and Colonial Society');
  const RIVALS = os('3-2-colonial-rivalries-dutch-and-french-colonial-ambitions', '3.2 Colonial Rivalries: Dutch and French Colonial Ambitions');
  const ENGLISH = os('3-3-english-settlements-in-america', '3.3 English Settlements in America');
  const IMPACT = os('3-4-the-impact-of-colonization', '3.4 The Impact of Colonization');
  const RESTORATION = os('4-1-charles-ii-and-the-restoration-colonies', '4.1 Charles II and the Restoration Colonies');
  const GLORIOUS = os('4-2-the-glorious-revolution-and-the-english-empire', '4.2 The Glorious Revolution and the English Empire');
  const SLAVERY = os('4-3-an-empire-of-slavery-and-the-consumer-revolution', '4.3 An Empire of Slavery and the Consumer Revolution');
  const AWAKENING = os('4-4-great-awakening-and-enlightenment', '4.4 Great Awakening and Enlightenment');
  const WARS = os('4-5-wars-for-empire', '4.5 Wars for Empire');

  // 2.1 and 2.2: European colonization
  H.ev({ id: 'ev-virginia-company-joint-stock', u: 2, t: ['2.1', '2.2'], sk: ['cause', 'comp'], type: 'institution', name: 'Joint-stock companies (Virginia Company)', date: '1606', y: 1606,
    def: 'Business ventures in which many investors pooled money by buying shares and shared both profits and risks; the Virginia Company of London, chartered by James I in 1606, funded Jamestown.',
    ctx: 'English merchants wanted a share of American wealth but no single investor could afford the risk of founding a colony.',
    sig: 'Private investment, not the Crown, paid for the first permanent English colony, which explains Jamestown\'s focus on profit.',
    causes: 'Growth of English commerce and capital, rivalry with Spain, and earlier failures such as Roanoke that showed colonization was costly.',
    effects: 'Jamestown was founded in 1607; the company\'s search for profit led to tobacco and the headright system. The Crown revoked the charter and made Virginia a royal colony in 1624.',
    th: ['WXT', 'WOR'], rel: ['ev-jamestown', 'ev-headright-system', 'ev-british-mercantilism'],
    use: 'In a comparison of colonial motives, contrast the profit-seeking Virginia Company with the religious aims of the Massachusetts Bay Puritans.',
    essays: ['motives for colonization', 'Chesapeake vs. New England'], src: [ENGLISH] });

  H.ev({ id: 'ev-jamestown', u: 2, t: ['2.2', '2.3'], sk: ['cause', 'comp'], type: 'place', name: 'Jamestown', date: '1607', y: 1607,
    def: 'The first permanent English settlement in North America, founded on the James River in Virginia in 1607 by the Virginia Company.',
    ctx: 'England sought to compete with Spain and profit from American resources; earlier attempts such as Roanoke had failed.',
    sig: 'Its survival through tobacco established the Chesapeake model of commercial, staple-crop colonization that later relied on servants and enslaved Africans.',
    causes: 'Joint-stock investment, hopes of gold and trade, and English rivalry with Spain.',
    effects: 'Near collapse in the "starving time" of 1609 to 1610, then growth through tobacco; conflict with the Powhatan Confederacy; the first representative assembly in 1619.',
    th: ['MIG', 'WXT', 'GEO'], rel: ['ev-virginia-company-joint-stock', 'ev-tobacco-chesapeake', 'ev-powhatan-wars', 'ev-house-of-burgesses'],
    use: 'Use Jamestown to show that English colonization in the Chesapeake was driven by profit and depended on a cash crop and coerced labor.',
    essays: ['motives for colonization', 'Chesapeake development'], src: [ENGLISH, { t: 'National Park Service, Historic Jamestowne', url: 'https://www.nps.gov/jame/index.htm' }] });

  H.ev({ id: 'ev-headright-system', u: 2, t: ['2.2', '2.3'], sk: ['cause'], type: 'economic', name: 'Headright system', date: 'from 1618', y: 1618,
    def: 'A Virginia (and later Maryland) land policy granting 50 acres for each person whose passage to the colony someone paid.',
    ctx: 'The Virginia Company needed settlers and laborers for tobacco and offered land as the incentive.',
    sig: 'It rewarded planters who imported laborers, concentrating land in the hands of wealthy planters and fueling indentured servitude.',
    causes: 'Labor shortages, high mortality, and the profitability of tobacco.',
    effects: 'Large estates and a stream of indentured servants; landless freed servants pushed onto the frontier, a tension behind Bacon\'s Rebellion.',
    th: ['WXT', 'MIG', 'SOC'], rel: ['ev-indentured-servitude', 'ev-tobacco-chesapeake', 'ev-bacons-rebellion'],
    use: 'Explain how the headright system linked land, labor, and inequality in the Chesapeake in a causation argument about colonial social structure.',
    essays: ['Chesapeake labor', 'colonial social structure'], src: [ENGLISH] });

  H.ev({ id: 'ev-mayflower-compact', u: 2, t: ['2.2', '2.3'], sk: ['comp', 'cc'], type: 'source', name: 'Mayflower Compact', date: '1620', y: 1620,
    def: 'A short agreement signed by adult male passengers of the Mayflower in 1620 to form a "civil body politic" and obey laws made for the general good of the colony.',
    ctx: 'The Separatist Pilgrims landed outside the Virginia Company\'s territory, so they had no legal charter for their government at Plymouth.',
    sig: 'An early example of government based on the consent of the governed in English America, though it affirmed loyalty to the king.',
    causes: 'Landing outside their patent and fear of disorder among non-Separatist passengers.',
    effects: 'Provided the basis for Plymouth\'s self-government; later cited as a symbol of American self-rule.',
    th: ['PCE', 'NAT'], rel: ['ev-massachusetts-bay', 'ev-fundamental-orders', 'ev-house-of-burgesses'],
    use: 'Cite it as early evidence of self-government by consent when explaining the roots of colonial political traditions before the Revolution.',
    essays: ['colonial self-government', 'roots of the Revolution'], src: [ENGLISH, { t: 'Avalon Project, Yale Law School, Mayflower Compact 1620', url: 'https://avalon.law.yale.edu/17th_century/mayflower.asp' }] });

  H.ev({ id: 'ev-new-france-fur-trade', u: 2, t: ['2.1', '2.2', '2.5'], sk: ['comp'], type: 'place', name: 'New France and the fur trade', date: '1608 onward', y: 1608,
    def: 'France\'s North American empire, begun with Samuel de Champlain\'s founding of Quebec in 1608, built on trading posts, missions, and the fur trade along the St. Lawrence, Great Lakes, and Mississippi.',
    ctx: 'European demand for beaver pelts and French competition with Spain and England drove expansion inland.',
    sig: 'With few settlers, France depended on alliances, trade, and intermarriage with American Indians, a sharp contrast with English settlement colonies.',
    causes: 'Profits of the fur trade, Catholic missionary goals, and imperial rivalry.',
    effects: 'Alliances with the Huron and Algonquian peoples, warfare with the Iroquois, Jesuit missions, and later French and Native cooperation in the Seven Years\' War.',
    th: ['WOR', 'WXT', 'MIG'], rel: ['ev-iroquois-confederacy', 'ev-new-netherland', 'ev-pueblo-revolt'],
    use: 'In a comparison LEQ, contrast French trade alliances with English land-taking and explain the difference by population size and economic goals.',
    essays: ['comparison of European empires', 'Native-European relations'], src: [RIVALS] });

  H.ev({ id: 'ev-new-netherland', u: 2, t: ['2.2', '2.3'], sk: ['comp', 'cc'], type: 'place', name: 'New Netherland', date: '1614–1664', y: 1614, y2: 1664,
    def: 'The Dutch colony in the Hudson River valley, run by the Dutch West India Company with its port at New Amsterdam on Manhattan, seized by England in 1664 and renamed New York.',
    ctx: 'The Netherlands was Europe\'s leading commercial power in the early 1600s and sought furs and trade rather than large-scale settlement.',
    sig: 'Its commercial focus and diverse population shaped New York, which remained the most ethnically and religiously diverse English colony.',
    causes: 'Dutch commercial ambitions, Henry Hudson\'s 1609 voyage, and the fur trade with the Iroquois.',
    effects: 'Anglo-Dutch rivalry, partly fought through the Navigation Acts; English conquest in 1664; a lasting multiethnic population in New York.',
    th: ['WOR', 'WXT', 'MIG'], rel: ['ev-new-france-fur-trade', 'ev-navigation-acts', 'ev-iroquois-confederacy'],
    use: 'Use it to explain the diversity of the Middle colonies or to compare a commercial empire with English settlement colonies.',
    essays: ['Middle colonies', 'comparison of European empires'], src: [RIVALS, RESTORATION] });

  H.ev({ id: 'ev-pueblo-revolt', u: 2, t: ['2.1', '2.2', '2.5'], sk: ['cause', 'comp'], type: 'war', name: 'Pueblo Revolt', date: '1680', y: 1680,
    def: 'A coordinated uprising of Pueblo peoples in New Mexico, led by Popé, that killed about 400 Spanish colonists and drove the Spanish out of the region until 1692.',
    ctx: 'Spanish officials and Franciscan missionaries demanded labor and tribute through the encomienda and tried to suppress Pueblo religion, while drought and raids worsened conditions.',
    sig: 'One of the most successful Native revolts against European colonization; it forced Spain to accommodate Pueblo culture after reconquest.',
    causes: 'Forced labor, religious persecution, punishment of Pueblo religious leaders, drought, and famine.',
    effects: 'Spain withdrew for about twelve years; after reconquest in 1692 Spain allowed more Pueblo religious practice and eased some labor demands; horses spread more widely to Plains peoples.',
    th: ['WOR', 'ARC', 'SOC'], rel: ['ev-king-philips-war', 'ev-new-france-fur-trade', 'ev-bacons-rebellion'],
    use: 'Pair with King Philip\'s War to compare Native resistance in the Spanish and English colonies, or use it as evidence that Spanish labor and religious policies provoked resistance.',
    essays: ['Native resistance', 'Spanish vs. English colonization'], src: [SPAIN, IMPACT] });

  // 2.3: regions
  H.ev({ id: 'ev-tobacco-chesapeake', u: 2, t: ['2.2', '2.3', '2.4'], sk: ['cause'], type: 'economic', name: 'Tobacco in the Chesapeake', date: '1610s onward', y: 1612,
    def: 'The cash crop, first exported from Virginia in the 1610s after John Rolfe planted a milder West Indian variety, that became the economic base of Virginia and Maryland.',
    ctx: 'The Virginia Company found no gold and needed a profitable export; European demand for tobacco was rising.',
    sig: 'Tobacco saved Jamestown financially and created a land- and labor-hungry plantation economy.',
    causes: 'European demand, Rolfe\'s experiments, and the Chesapeake\'s river system and climate.',
    effects: 'Expansion onto Powhatan lands, demand for indentured servants and later enslaved Africans, scattered settlement, and soil exhaustion.',
    th: ['WXT', 'GEO', 'SOC'], rel: ['ev-jamestown', 'ev-indentured-servitude', 'ev-powhatan-wars', 'ev-slave-codes'],
    use: 'Use tobacco to explain how environment and a cash crop produced the Chesapeake labor system, contrasting it with New England\'s mixed economy.',
    essays: ['regional economies', 'labor systems'], src: [ENGLISH] });

  H.ev({ id: 'ev-indentured-servitude', u: 2, t: ['2.3', '2.6'], sk: ['cause', 'cc'], type: 'social', name: 'Indentured servitude', date: '1600s–1700s', y: 1620,
    def: 'A labor contract under which a person, usually a young English man, worked for a master for a set term, often four to seven years, in exchange for passage to the colonies and "freedom dues" at the end.',
    ctx: 'Chesapeake tobacco planters needed many workers, and England had many poor, underemployed young people.',
    sig: 'The main labor source in the Chesapeake for most of the 1600s, before planters shifted to enslaved Africans.',
    causes: 'Labor demand for tobacco, the headright system, and poverty in England.',
    effects: 'Many servants died before finishing their terms; freed servants who struggled to get good land fueled frontier tension and Bacon\'s Rebellion; declining servant supply encouraged the turn to slavery.',
    th: ['WXT', 'MIG', 'SOC'], rel: ['ev-headright-system', 'ev-tobacco-chesapeake', 'ev-bacons-rebellion', 'ev-slave-codes'],
    use: 'For a CCOT essay on colonial labor, trace the shift from indentured servants to enslaved Africans in the Chesapeake after about 1675 and explain why it happened.',
    essays: ['colonial labor', 'shift to slavery'], src: [ENGLISH, SLAVERY] });

  H.ev({ id: 'ev-house-of-burgesses', u: 2, t: ['2.3', '2.7'], sk: ['cc', 'comp'], type: 'institution', name: 'Virginia House of Burgesses', date: '1619', y: 1619,
    def: 'The elected assembly of Virginia, first meeting in 1619, the earliest representative legislature in English America.',
    ctx: 'The Virginia Company created the assembly with other reforms to attract settlers to its struggling colony.',
    sig: 'Established a tradition of representative self-government that colonists later defended against Parliament.',
    causes: 'The company\'s need to attract settlers and English traditions of representation.',
    effects: 'Continued after Virginia became a royal colony in 1624; later a center of resistance in the 1760s and 1770s.',
    th: ['PCE', 'NAT'], rel: ['ev-jamestown', 'ev-colonial-assemblies', 'ev-mayflower-compact'],
    use: 'Use it to show continuity in colonial self-government from 1619 to the Revolution, or to note that the same year marked both representation for some and the arrival of enslaved Africans.',
    essays: ['colonial self-government', 'roots of the Revolution'], src: [ENGLISH] });

  H.ev({ id: 'ev-massachusetts-bay', u: 2, t: ['2.2', '2.3'], sk: ['comp', 'cause'], type: 'place', name: 'Massachusetts Bay Colony and the Great Migration', date: '1630', y: 1630,
    def: 'The Puritan colony founded in 1630 under Governor John Winthrop, which drew roughly 20,000 migrants, many in family groups, during the Great Migration of the 1630s.',
    ctx: 'Puritans wanted to purify the Church of England and faced growing pressure under Charles I and Archbishop William Laud.',
    sig: 'Created the New England model of towns, family farms, Congregational churches, and close ties between religion and government.',
    causes: 'Religious persecution of Puritans in England, economic hardship, and a royal charter for the Massachusetts Bay Company.',
    effects: 'Rapid population growth; town meetings; expulsion of dissenters who founded Rhode Island and Connecticut; conflict with Native peoples.',
    th: ['MIG', 'ARC', 'PCE'], rel: ['ev-city-upon-a-hill', 'ev-roger-williams', 'ev-anne-hutchinson', 'ev-pequot-war'],
    use: 'Contrast its family-based religious migration with the male, profit-driven migration to the Chesapeake in a regional comparison.',
    essays: ['New England vs. Chesapeake', 'religion and colonization'], src: [ENGLISH] });

  H.ev({ id: 'ev-city-upon-a-hill', u: 2, t: ['2.3', '2.7'], sk: ['cc'], type: 'source', name: 'Winthrop, "A Model of Christian Charity"', date: '1630', y: 1630,
    def: 'A sermon or lay address attributed to John Winthrop in 1630 that urged Puritan colonists to form a unified, charitable community, warning that they would be like a "city upon a hill" watched by others.',
    ctx: 'Written as the Puritans prepared to found Massachusetts Bay as a model Christian commonwealth.',
    sig: 'Expresses the Puritan goal of a covenanted community; the image was later used by politicians to describe American exceptionalism, a meaning historians caution differs from the original.',
    causes: 'Puritan covenant theology and the desire to reform English Protestantism by example.',
    effects: 'Shaped New England\'s sense of mission; later revived in political rhetoric about America\'s role in the world.',
    th: ['NAT', 'ARC'], rel: ['ev-massachusetts-bay', 'ev-first-great-awakening'],
    use: 'Use as a primary source on Puritan goals, and in a CCOT argument about American identity show how a religious ideal became a national symbol.',
    essays: ['Puritan society', 'American identity'], src: [ENGLISH] });

  H.ev({ id: 'ev-roger-williams', u: 2, t: ['2.3', '2.7'], sk: ['comp'], type: 'person', name: 'Roger Williams and Rhode Island', date: '1636', y: 1636,
    def: 'A Puritan minister banished from Massachusetts Bay who founded Providence in 1636; Rhode Island separated church and state and tolerated diverse faiths.',
    ctx: 'Massachusetts leaders enforced religious conformity and punished those who challenged their authority.',
    sig: 'Rhode Island became an early model of religious liberty and separation of church and state in English America.',
    causes: 'Williams argued that magistrates should not enforce religious duties and that the charter did not justify taking Native land without purchase.',
    effects: 'Rhode Island attracted dissenters, including Anne Hutchinson\'s followers, Baptists, Quakers, and Jews, and received a royal charter in 1663.',
    th: ['ARC', 'PCE'], rel: ['ev-massachusetts-bay', 'ev-anne-hutchinson', 'ev-maryland-toleration-act'],
    use: 'Use him to complicate the claim that the Puritans came for religious freedom: they sought freedom for their own faith and expelled dissenters.',
    essays: ['religious freedom', 'Puritan society'], src: [ENGLISH] });

  H.ev({ id: 'ev-anne-hutchinson', u: 2, t: ['2.3', '2.7'], sk: ['cc'], type: 'person', name: 'Anne Hutchinson', date: '1637', y: 1637,
    def: 'A Boston woman who held religious meetings and criticized most ministers for preaching salvation by good works; she was tried in 1637 and banished, settling in Rhode Island.',
    ctx: 'Puritan leaders feared that challenges to clerical authority, especially from a woman, threatened order in the colony.',
    sig: 'Her trial shows the limits of religious dissent and of women\'s roles in Puritan society.',
    causes: 'The Antinomian Controversy, a dispute over grace and works, and her popularity among Boston colonists.',
    effects: 'Banishment to Rhode Island; reinforced the Massachusetts leaders\' determination to enforce orthodoxy.',
    th: ['ARC', 'SOC'], rel: ['ev-roger-williams', 'ev-massachusetts-bay', 'ev-colonial-women'],
    use: 'Use as evidence of both religious intolerance and gender hierarchy in New England in a social-structures argument.',
    essays: ['religious dissent', 'women in colonial society'], src: [ENGLISH] });

  H.ev({ id: 'ev-fundamental-orders', u: 2, t: ['2.3'], sk: ['cc'], type: 'source', name: 'Fundamental Orders of Connecticut', date: '1639', y: 1639,
    def: 'A frame of government adopted in 1639 by the Connecticut River towns of Windsor, Hartford, and Wethersfield, setting up an elected governor and general court.',
    ctx: 'Puritan migrants led by Thomas Hooker moved to the Connecticut valley in 1636 seeking land and somewhat broader political participation.',
    sig: 'Often described as one of the first written frames of government in English America, showing colonists\' habit of forming governments by agreement.',
    causes: 'Migration from Massachusetts, the absence of a charter, and Puritan covenant ideas.',
    effects: 'Governed Connecticut until the royal charter of 1662, which kept much of its structure.',
    th: ['PCE', 'NAT'], rel: ['ev-mayflower-compact', 'ev-massachusetts-bay', 'ev-colonial-assemblies'],
    use: 'Use alongside the Mayflower Compact as evidence of written, consent-based colonial government that preceded the Revolution.',
    essays: ['colonial self-government', 'colonial unity'], src: [ENGLISH, { t: 'Avalon Project, Yale Law School, Fundamental Orders of 1639', url: 'https://avalon.law.yale.edu/17th_century/order.asp' }] });

  H.ev({ id: 'ev-maryland-toleration-act', u: 2, t: ['2.3', '2.7'], sk: ['comp'], type: 'law', name: 'Maryland Toleration Act', date: '1649', y: 1649,
    def: 'A Maryland law protecting the free exercise of religion for Christians who believed in the Trinity, while setting death as a penalty for denying the Trinity.',
    ctx: 'Maryland was founded in 1634 by the Catholic Calvert family (Lords Baltimore) as a refuge for Catholics, but Protestants soon outnumbered Catholics.',
    sig: 'An early but limited legal guarantee of religious toleration, designed largely to protect the Catholic minority.',
    causes: 'Catholic-Protestant tensions in Maryland and the English Civil War.',
    effects: 'Repealed in 1654 under Protestant control and later restored; Maryland eventually established the Church of England after the Glorious Revolution.',
    th: ['ARC', 'PCE'], rel: ['ev-roger-williams', 'ev-william-penn-pennsylvania'],
    use: 'Use to show that colonial religious toleration was limited and practical; compare with Rhode Island and Pennsylvania.',
    essays: ['religious freedom', 'Chesapeake society'], src: [ENGLISH] });

  H.ev({ id: 'ev-william-penn-pennsylvania', u: 2, t: ['2.3', '2.5', '2.7'], sk: ['comp'], type: 'place', name: 'William Penn and Pennsylvania', date: '1681', y: 1681,
    def: 'The proprietary colony granted to the Quaker William Penn in 1681 as a "holy experiment," offering religious toleration and an elected assembly.',
    ctx: 'Quakers were persecuted in England; Charles II owed Penn\'s father a debt and granted the land to repay it.',
    sig: 'Became the most religiously and ethnically diverse colony, with Philadelphia a major port, and early relations with the Lenape were comparatively peaceful.',
    causes: 'Quaker beliefs in the equality of believers and pacifism, Penn\'s royal connections, and Restoration-era colonial expansion.',
    effects: 'Migration of English, Welsh, German, and Scots-Irish settlers; a grain-exporting economy; later land disputes such as the Walking Purchase.',
    th: ['MIG', 'ARC', 'PCE'], rel: ['ev-walking-purchase', 'ev-maryland-toleration-act', 'ev-germantown-protest'],
    use: 'Use Pennsylvania as the clearest example of Middle colony diversity and toleration, contrasting with Puritan Massachusetts.',
    essays: ['Middle colonies', 'religious freedom'], src: [RESTORATION] });

  H.ev({ id: 'ev-carolina-barbados', u: 2, t: ['2.3', '2.6'], sk: ['cause', 'comp'], type: 'place', name: 'Carolina and the Barbados connection', date: '1663–1670', y: 1670,
    def: 'The proprietary colony chartered in 1663, with Charles Town founded in 1670, settled in large part by planters from Barbados who brought the West Indian plantation and slave system.',
    ctx: 'Barbados had filled its land with sugar plantations, so younger planters sought new land on the mainland.',
    sig: 'Made South Carolina the mainland colony most like the West Indies, with an enslaved majority by the early 1700s.',
    causes: 'Restoration grants by Charles II, Barbadian land scarcity, and the search for profitable exports.',
    effects: 'A harsh slave code modeled on Barbados; the Indian slave trade; a rice and indigo economy dependent on enslaved Africans.',
    th: ['MIG', 'WXT', 'SOC'], rel: ['ev-lowcountry-rice', 'ev-slave-codes', 'ev-yamasee-war', 'ev-stono-rebellion'],
    use: 'Explain how West Indian planters carried the sugar-island model to the mainland, a cause of South Carolina\'s distinct slave society.',
    essays: ['Lower South', 'origins of slavery'], src: [RESTORATION, SLAVERY] });

  H.ev({ id: 'ev-georgia-colony', u: 2, t: ['2.3'], sk: ['cc'], type: 'place', name: 'Georgia', date: '1732–1733', y: 1732,
    def: 'The last of the thirteen colonies, chartered in 1732 to trustees led by James Oglethorpe, with Savannah founded in 1733.',
    ctx: 'Britain wanted a buffer between South Carolina and Spanish Florida, and reformers hoped to give poor Britons a fresh start.',
    sig: 'Its early ban on slavery and its later reversal show how strongly plantation economics pulled the Lower South toward slavery.',
    causes: 'Imperial rivalry with Spain and philanthropic reform ideas.',
    effects: 'Trustees banned slavery in 1735, but settler pressure led to repeal effective 1751; Georgia then developed a rice plantation economy like South Carolina\'s.',
    th: ['WOR', 'SOC', 'GEO'], rel: ['ev-carolina-barbados', 'ev-lowcountry-rice', 'ev-stono-rebellion'],
    use: 'Use the slavery ban and its repeal in a CCOT argument to show the economic pressures that entrenched slavery in the Lower South.',
    essays: ['Lower South', 'expansion of slavery'], src: [WARS] });

  // 2.4: transatlantic trade
  H.ev({ id: 'ev-british-mercantilism', u: 2, t: ['2.1', '2.4'], sk: ['cause'], type: 'idea', name: 'Mercantilism', date: '1600s–1700s', y: 1651,
    def: 'An economic theory holding that a nation grows powerful by exporting more than it imports and accumulating wealth, using colonies as sources of raw materials and markets for manufactured goods.',
    ctx: 'European states competed for wealth and power, and Spain\'s silver seemed to prove that colonies built national strength.',
    sig: 'The guiding logic of British imperial policy toward the colonies in Period 2 and the basis of the Navigation Acts.',
    causes: 'Competition among European states and the growth of state power and overseas trade.',
    effects: 'Navigation Acts and trade regulations; colonial dependence on British manufactures; later colonial resentment when enforcement tightened.',
    th: ['WXT', 'WOR'], rel: ['ev-navigation-acts', 'ev-molasses-act', 'ev-salutary-neglect'],
    use: 'Use as the context for British trade laws and as the starting point for an argument about rising imperial tension after 1754.',
    essays: ['British imperial policy', 'colonial economy'], src: [GLORIOUS] });

  H.ev({ id: 'ev-navigation-acts', u: 2, t: ['2.4'], sk: ['cause', 'cc'], type: 'law', name: 'Navigation Acts', date: '1651–1696', y: 1651, y2: 1696,
    def: 'A series of English laws (main acts 1651, 1660, 1663, 1673, 1696) requiring colonial trade to use English or colonial ships, sending enumerated goods such as tobacco and sugar only to England, and routing most European imports through English ports.',
    ctx: 'England competed with the Dutch for Atlantic trade and applied mercantilist ideas to its colonies.',
    sig: 'Defined the legal framework of the British Atlantic economy and created friction whenever Britain tried to enforce it.',
    causes: 'Mercantilism, rivalry with the Netherlands, and the Crown\'s need for customs revenue.',
    effects: 'Growth of English and colonial shipping, protected markets for colonial staples, widespread smuggling, and enforcement efforts such as the Dominion of New England.',
    th: ['WXT', 'WOR', 'PCE'], rel: ['ev-british-mercantilism', 'ev-dominion-of-new-england', 'ev-salutary-neglect', 'ev-new-netherland'],
    use: 'For a CCOT essay on imperial relations, show that the laws stayed in place but enforcement varied, and connect renewed enforcement after 1763 to colonial resistance.',
    essays: ['British imperial policy', 'causes of the Revolution'], src: [GLORIOUS] });

  H.ev({ id: 'ev-triangular-trade', u: 2, t: ['2.4', '2.6'], sk: ['cause'], type: 'economic', name: 'Atlantic ("triangular") trade', date: '1600s–1700s', y: 1700,
    def: 'The network of Atlantic trade linking Britain, West Africa, the Caribbean, and the mainland colonies, often simplified as a triangle of manufactured goods, enslaved Africans, and plantation products.',
    ctx: 'Plantation colonies needed labor and food; Britain wanted raw materials and markets.',
    sig: 'Tied the prosperity of northern merchants and farmers, as well as southern planters, to slavery and the slave trade.',
    causes: 'Mercantilist policy, plantation agriculture, and European demand for sugar and tobacco.',
    effects: 'Growth of port cities such as Boston, Newport, and New York; New England rum distilling; the forced migration of millions of Africans.',
    th: ['WXT', 'WOR', 'SOC'], rel: ['ev-middle-passage-colonial', 'ev-molasses-act', 'ev-british-mercantilism'],
    use: 'Use it to show that slavery was a national economic system in the colonial era, not just a southern one; note that the triangle is a simplification.',
    essays: ['Atlantic economy', 'slavery and the North'], src: [SLAVERY] });

  H.ev({ id: 'ev-molasses-act', u: 2, t: ['2.4'], sk: ['cc'], type: 'law', name: 'Molasses Act', date: '1733', y: 1733,
    def: 'A Parliamentary law placing a heavy duty of sixpence per gallon on molasses imported into the mainland colonies from non-British (mainly French) West Indian islands.',
    ctx: 'British sugar planters wanted to stop New England distillers from buying cheaper French molasses.',
    sig: 'Its weak enforcement and widespread evasion illustrate salutary neglect; its replacement, the Sugar Act of 1764, marked the end of that era.',
    causes: 'Lobbying by British West Indian planters and mercantilist policy.',
    effects: 'Widespread smuggling and bribery of customs officials; later the Sugar Act lowered the duty but tried to enforce it.',
    th: ['WXT', 'PCE'], rel: ['ev-salutary-neglect', 'ev-navigation-acts', 'ev-triangular-trade'],
    use: 'Contrast the lax enforcement of the Molasses Act with the strict enforcement of the Sugar Act to show change in British policy after 1763.',
    essays: ['salutary neglect', 'causes of the Revolution'], src: [GLORIOUS] });

  H.ev({ id: 'ev-dominion-of-new-england', u: 2, t: ['2.4', '2.7'], sk: ['cause', 'cc'], type: 'event', name: 'Dominion of New England', date: '1686–1689', y: 1686, y2: 1689,
    def: 'An administrative union created by James II that combined the New England colonies, later adding New York and New Jersey, under Governor Edmund Andros, who abolished their assemblies.',
    ctx: 'The Crown wanted to enforce the Navigation Acts and tighten control over self-governing colonies such as Massachusetts, whose charter had been revoked in 1684.',
    sig: 'An early test of royal centralization that colonists resisted, showing their attachment to their own assemblies.',
    causes: 'Colonial evasion of the Navigation Acts and James II\'s preference for centralized rule.',
    effects: 'Colonists overthrew Andros in 1689 after England\'s Glorious Revolution; Massachusetts received a new charter in 1691 with a royal governor but an elected assembly.',
    th: ['PCE', 'WOR'], rel: ['ev-navigation-acts', 'ev-salutary-neglect', 'ev-colonial-assemblies'],
    use: 'Use as an early example of colonial resistance to imperial centralization that foreshadows the 1760s.',
    essays: ['colonial resistance', 'British imperial policy'], src: [GLORIOUS] });

  H.ev({ id: 'ev-salutary-neglect', u: 2, t: ['2.1', '2.4', '2.7'], sk: ['cause', 'cc'], type: 'idea', name: 'Salutary neglect', date: 'c. 1690s–1754', y: 1721, y2: 1754,
    def: 'The pattern of loose British enforcement of trade laws and limited interference in colonial affairs, especially under Prime Minister Robert Walpole (1721 to 1742); the phrase comes from Edmund Burke in 1775.',
    ctx: 'After the Glorious Revolution Britain prioritized stability and profitable trade, and the colonies were distant and loyal.',
    sig: 'Let colonial assemblies gain power and colonists develop expectations of self-rule, which clashed with tighter British control after 1763.',
    causes: 'Walpole\'s political priorities, the profitability of colonial trade, and the cost of enforcement.',
    effects: 'Widespread smuggling, strong colonial assemblies, and colonial resentment when Britain began enforcing laws and taxing colonists after the Seven Years\' War.',
    th: ['PCE', 'WOR'], rel: ['ev-colonial-assemblies', 'ev-molasses-act', 'ev-navigation-acts', 'ev-dominion-of-new-england'],
    use: 'Use it in contextualization for any essay on the causes of the Revolution to explain why colonists saw post-1763 policies as a break with the past.',
    essays: ['causes of the Revolution', 'colonial self-government'], src: [GLORIOUS, WARS] });

  H.ev({ id: 'ev-consumer-revolution', u: 2, t: ['2.4', '2.7'], sk: ['cc', 'cause'], type: 'economic', name: 'Consumer revolution and Anglicization', date: '1700s', y: 1740,
    def: 'The rapid growth in the 1700s of colonial purchases of British manufactured goods such as tea, cloth, and ceramics, along with the imitation of British fashions and culture.',
    ctx: 'Rising colonial incomes and cheaper British manufacturing made consumer goods widely available.',
    sig: 'Historian T. H. Breen argues that shared consumption made colonists feel British and later gave them a common tool, the boycott, for resistance.',
    causes: 'British industrial growth, colonial prosperity, and the expansion of Atlantic trade and credit.',
    effects: 'Growing colonial debt to British merchants; Anglicized elite culture; later nonimportation movements in the 1760s and 1770s.',
    th: ['WXT', 'ARC', 'NAT'], rel: ['ev-triangular-trade', 'ev-british-mercantilism', 'ev-franklin-poor-richard'],
    use: 'Use for a complex argument that colonists became more British culturally while their economic interests diverged, labeling Breen\'s view as an interpretation.',
    essays: ['colonial identity', 'causes of the Revolution'], src: [SLAVERY] });

  // 2.5: American Indians and Europeans
  H.ev({ id: 'ev-powhatan-wars', u: 2, t: ['2.5'], sk: ['cause'], type: 'war', name: 'Anglo-Powhatan wars', date: '1610–1646', y: 1622, y2: 1646,
    def: 'A series of conflicts between Virginia colonists and the Powhatan Confederacy, including Opechancanough\'s coordinated attacks of 1622, which killed roughly 350 colonists, and 1644.',
    ctx: 'The Powhatan at first traded food with Jamestown, but tobacco cultivation pushed English settlement onto their land.',
    sig: 'Broke Powhatan power and established the Chesapeake pattern of English expansion through war and displacement.',
    causes: 'Expansion of tobacco plantations, English demands for food, and violence on both sides.',
    effects: 'The Virginia Company collapsed and Virginia became a royal colony in 1624; English campaigns destroyed Powhatan villages; a 1646 treaty confined the Powhatan to reserved lands.',
    th: ['GEO', 'WOR', 'MIG'], rel: ['ev-jamestown', 'ev-tobacco-chesapeake', 'ev-bacons-rebellion'],
    use: 'Use as evidence that English demand for farmland, unlike the French fur trade, produced recurring war with American Indians.',
    essays: ['Native-European relations', 'Chesapeake development'], src: [ENGLISH] });

  H.ev({ id: 'ev-pequot-war', u: 2, t: ['2.5'], sk: ['cause', 'comp'], type: 'war', name: 'Pequot War', date: '1636–1637', y: 1636, y2: 1637,
    def: 'A war in which Massachusetts Bay, Connecticut, and their Narragansett and Mohegan allies defeated the Pequot; the 1637 attack on a fortified village at Mystic killed hundreds of Pequot, many of them women and children.',
    ctx: 'English settlement in the Connecticut River valley competed with the Pequot for land and trade.',
    sig: 'The first major war between New England colonists and a Native nation, showing English willingness to use total war and divide-and-rule alliances.',
    causes: 'Competition over land and the wampum and fur trade, and the killing of English traders.',
    effects: 'The Pequot nation was nearly destroyed; survivors were killed, enslaved, or absorbed by other nations; English expansion in Connecticut accelerated.',
    th: ['WOR', 'GEO'], rel: ['ev-king-philips-war', 'ev-massachusetts-bay'],
    use: 'Use with King Philip\'s War to show a pattern of escalating conflict over land in New England, and to note that Native nations allied with colonists against rivals.',
    essays: ['Native-European relations', 'New England expansion'], src: [IMPACT] });

  H.ev({ id: 'ev-king-philips-war', u: 2, t: ['2.5'], sk: ['cause', 'comp'], type: 'war', name: 'King Philip\'s War (Metacom\'s War)', date: '1675–1676', y: 1675, y2: 1676,
    def: 'A war led by Metacom (called King Philip by the English), sachem of the Wampanoag, and allied nations against the New England colonies; it ended in Native defeat.',
    ctx: 'Decades of English expansion, legal pressure, and missionary activity eroded Wampanoag land and autonomy.',
    sig: 'Relative to population, among the deadliest wars in American history; it ended independent Native power in southern New England.',
    causes: 'Land loss, colonial courts asserting jurisdiction over Native people, and the execution of three Wampanoag men by Plymouth in 1675.',
    effects: 'Dozens of English towns destroyed; thousands of Native people killed, displaced, or sold into slavery in the West Indies; a hardening of English hostility toward Native peoples.',
    th: ['WOR', 'GEO', 'SOC'], rel: ['ev-pequot-war', 'ev-pueblo-revolt', 'ev-bacons-rebellion'],
    use: 'Compare it with the Pueblo Revolt to explain why one Native resistance movement succeeded temporarily and the other failed.',
    essays: ['Native resistance', 'New England expansion'], src: [IMPACT] });

  H.ev({ id: 'ev-bacons-rebellion', u: 2, t: ['2.5', '2.6'], sk: ['cause', 'comp'], type: 'event', name: 'Bacon\'s Rebellion', date: '1676', y: 1676,
    def: 'An uprising in Virginia led by Nathaniel Bacon, in which frontier settlers, servants, and some enslaved people attacked American Indians and rebelled against Governor William Berkeley, burning Jamestown.',
    ctx: 'Freed servants struggled to find good land, tobacco prices were low, and Berkeley refused to authorize war against Native peoples on the frontier.',
    sig: 'Many historians, notably Edmund Morgan, argue that it pushed Virginia elites to replace indentured servants with enslaved Africans and to draw sharper racial lines.',
    causes: 'Land hunger, low tobacco prices, high taxes, frontier raids, and resentment of Berkeley\'s favoritism.',
    effects: 'The rebellion collapsed after Bacon died in 1676; harsher campaigns against Native peoples; a shift toward enslaved labor and racial slavery laws.',
    th: ['SOC', 'PCE', 'GEO'], rel: ['ev-indentured-servitude', 'ev-slave-codes', 'ev-powhatan-wars', 'ev-headright-system'],
    use: 'Use it as a cause of the shift to racial slavery in the Chesapeake (labeling Morgan\'s argument as an interpretation) or as an example of class conflict in colonial society.',
    essays: ['shift to slavery', 'colonial social conflict'], src: [SLAVERY, ENGLISH] });

  H.ev({ id: 'ev-iroquois-confederacy', u: 2, t: ['2.5'], sk: ['comp', 'cc'], type: 'institution', name: 'Haudenosaunee (Iroquois) Confederacy and play-off diplomacy', date: '1600s–1754', y: 1701,
    def: 'A confederacy of the Mohawk, Oneida, Onondaga, Cayuga, and Seneca nations, joined by the Tuscarora in the early 1700s, that used alliances and neutrality to balance rival European empires.',
    ctx: 'The Iroquois sat between New France and the English colonies and competed with French-allied nations for furs.',
    sig: 'Shows that Native nations shaped imperial politics; through the Covenant Chain with the English and the 1701 peace with France, they preserved autonomy into the 1750s.',
    causes: 'The fur trade, wars with French-allied peoples, and the strategic location of Iroquoia.',
    effects: 'Long-term influence over the colonial balance of power; Iroquois leaders attended the 1754 Albany Congress; their alliances were tested in the Seven Years\' War.',
    th: ['WOR', 'PCE'], rel: ['ev-new-france-fur-trade', 'ev-new-netherland', 'ev-walking-purchase'],
    use: 'Use it to argue that American Indians were active diplomatic players, not passive victims, adding complexity to an essay on Native-European relations.',
    essays: ['Native diplomacy', 'imperial rivalry'], src: [RIVALS, WARS] });

  H.ev({ id: 'ev-walking-purchase', u: 2, t: ['2.5'], sk: ['cc'], type: 'event', name: 'Walking Purchase', date: '1737', y: 1737,
    def: 'A land deal in which Pennsylvania\'s proprietors, sons of William Penn, used a disputed older deed and hired fast runners to claim a vast area of Lenape (Delaware) land measured by a day and a half\'s walk.',
    ctx: 'Growing immigration to Pennsylvania increased demand for land, and the Penn family needed revenue.',
    sig: 'Marked a break with William Penn\'s earlier, more peaceful dealings and left lasting Lenape grievances.',
    causes: 'Land pressure from new migrants and the proprietors\' financial needs.',
    effects: 'Lenape displacement westward; the Iroquois backed Pennsylvania\'s claim; Lenape grievances fed into frontier warfare during the Seven Years\' War.',
    th: ['GEO', 'MIG', 'WOR'], rel: ['ev-william-penn-pennsylvania', 'ev-iroquois-confederacy'],
    use: 'Use it in a CCOT essay to show that even tolerant Pennsylvania moved toward the English pattern of displacing American Indians as population grew.',
    essays: ['Native land loss', 'Middle colonies'], src: [{ t: 'Pennsylvania Historical and Museum Commission, Pennsylvania history resources (Walking Purchase)' }] });

  H.ev({ id: 'ev-yamasee-war', u: 2, t: ['2.5', '2.6'], sk: ['cause'], type: 'war', name: 'Yamasee War', date: '1715–1717', y: 1715, y2: 1717,
    def: 'A war in which the Yamasee and many other southeastern nations attacked South Carolina, nearly destroying the colony before it survived with the help of Cherokee allies.',
    ctx: 'Carolina traders had built a large trade in deerskins and Native captives sold into slavery, and many Native peoples were in debt to traders.',
    sig: 'Ended the large-scale Indian slave trade in Carolina and pushed the colony to rely even more on enslaved Africans.',
    causes: 'Traders\' abuses, debts, enslavement of Native people, and land encroachment.',
    effects: 'Hundreds of colonists killed; reorganization of the Indian trade; Carolina proprietors lost control and South Carolina became a royal colony.',
    th: ['WOR', 'WXT', 'SOC'], rel: ['ev-carolina-barbados', 'ev-lowcountry-rice'],
    use: 'Use as evidence that Native slavery was part of the colonial economy and that resistance shaped colonial labor choices.',
    essays: ['Native-European relations', 'colonial labor'], src: [SLAVERY] });

  // 2.6: slavery
  H.ev({ id: 'ev-first-africans-1619', u: 2, t: ['2.6'], sk: ['cc'], type: 'event', name: 'First recorded Africans in English Virginia', date: '1619', y: 1619,
    def: 'In August 1619, an English privateer brought about twenty captive Africans, originally from West Central Africa (Angola), to Point Comfort, Virginia, where colonists bought them.',
    ctx: 'The captives had been taken from a Portuguese slave ship; Virginia\'s tobacco economy needed labor.',
    sig: 'The beginning of African presence in English Virginia; their exact legal status was not yet fixed, and racial slavery was built by later laws.',
    causes: 'The Atlantic slave trade, privateering, and Chesapeake labor demand.',
    effects: 'A small African population grew slowly; some, such as Anthony Johnson, gained freedom before laws hardened racial slavery after the 1660s.',
    th: ['SOC', 'MIG', 'WXT'], rel: ['ev-slave-codes', 'ev-indentured-servitude', 'ev-middle-passage-colonial'],
    use: 'Use it with the 1662 and 1705 laws in a CCOT essay to show that racial slavery developed over decades rather than arriving fully formed.',
    essays: ['origins of slavery', 'Chesapeake society'], src: [ENGLISH, SLAVERY] });

  H.ev({ id: 'ev-slave-codes', u: 2, t: ['2.6'], sk: ['cc', 'cause'], type: 'law', name: 'Colonial slave codes (Virginia 1662–1705)', date: '1661–1705', y: 1662, y2: 1705,
    def: 'Laws that defined slavery as hereditary, lifelong, and race-based, including Virginia\'s 1662 law making a child\'s status follow the mother, its 1667 law that baptism did not free, and its comprehensive 1705 slave codes; Barbados\'s 1661 code was a model for South Carolina.',
    ctx: 'As planters relied more on enslaved Africans, they used law to secure their property and control a growing enslaved population.',
    sig: 'Turned a fluid labor system into chattel slavery defined by race, shaping American racial hierarchy for centuries.',
    causes: 'Growing reliance on enslaved labor, fear of revolt, and elite reaction to unrest such as Bacon\'s Rebellion.',
    effects: 'Enslaved people lost legal protections; free Black people faced restrictions; racial lines between white servants and Black slaves hardened.',
    th: ['SOC', 'PCE', 'NAT'], rel: ['ev-first-africans-1619', 'ev-bacons-rebellion', 'ev-carolina-barbados', 'ev-stono-rebellion'],
    use: 'Cite the 1662 and 1705 laws as specific evidence that colonial governments created race-based, hereditary slavery through legislation.',
    essays: ['origins of slavery', 'social structures'], src: [SLAVERY] });

  H.ev({ id: 'ev-middle-passage-colonial', u: 2, t: ['2.4', '2.6'], sk: ['cause', 'comp'], type: 'event', name: 'Middle Passage and the Atlantic slave trade', date: '1500s–1800s (peak 1700s)', y: 1700,
    def: 'The forced voyage of captive Africans across the Atlantic; about 12.5 million people were embarked over the whole history of the trade, most bound for Brazil and the Caribbean, with roughly 400,000 carried directly to mainland North America.',
    ctx: 'Plantation economies in the Americas demanded labor, and European traders bought captives from African states and merchants along the coast.',
    sig: 'The largest forced migration in history before the 1800s; it made enslaved Africans central to the British Atlantic economy.',
    causes: 'Demand for plantation labor, European trading companies such as the Royal African Company, and warfare and trade networks in Africa.',
    effects: 'High mortality at sea; growth of African populations in the colonies; mainland enslaved populations later grew mainly through natural increase, unlike the Caribbean.',
    th: ['MIG', 'WXT', 'SOC'], rel: ['ev-triangular-trade', 'ev-first-africans-1619', 'ev-lowcountry-rice'],
    use: 'Use the comparison of mainland North America and the Caribbean to explain different demographic patterns in slave societies.',
    essays: ['Atlantic slave trade', 'comparison of slave societies'], src: [SLAVERY, { t: 'SlaveVoyages (Trans-Atlantic Slave Trade Database)', url: 'https://www.slavevoyages.org/' }] });

  H.ev({ id: 'ev-lowcountry-rice', u: 2, t: ['2.3', '2.6'], sk: ['comp'], type: 'economic', name: 'Lowcountry rice, the task system, and Gullah culture', date: '1690s–1750s', y: 1700,
    def: 'The rice (and later indigo) plantation economy of coastal South Carolina and Georgia, worked by an enslaved African majority, often under a task system that allowed some time for their own work.',
    ctx: 'Carolina planters found rice profitable, and many enslaved Africans came from West African rice-growing regions with relevant skills.',
    sig: 'Created the mainland society most like the Caribbean, with an enslaved majority and distinctive African American cultures such as Gullah.',
    causes: 'The Barbados connection, suitable wetlands, and African agricultural knowledge.',
    effects: 'Great wealth for planters; harsh slave codes; cultural survival through language, crafts, and religion; fears of revolt realized in the Stono Rebellion.',
    th: ['WXT', 'SOC', 'ARC'], rel: ['ev-carolina-barbados', 'ev-stono-rebellion', 'ev-georgia-colony', 'ev-middle-passage-colonial'],
    use: 'Compare Lowcountry rice slavery with Chesapeake tobacco slavery to show regional variation within slavery.',
    essays: ['regional comparison', 'African American culture'], src: [SLAVERY] });

  H.ev({ id: 'ev-stono-rebellion', u: 2, t: ['2.6'], sk: ['cause'], type: 'event', name: 'Stono Rebellion', date: '1739', y: 1739,
    def: 'The largest slave uprising in the British mainland colonies, in which dozens of enslaved people near the Stono River in South Carolina killed about twenty colonists and marched toward Spanish Florida before militia defeated them.',
    ctx: 'South Carolina had an enslaved majority, and Spanish Florida promised freedom to runaways from British colonies.',
    sig: 'Showed that enslaved people resisted violently and that imperial rivalry shaped resistance; it led to harsher controls.',
    causes: 'Brutal conditions, the promise of freedom in Spanish Florida, and the presence of enslaved people with military experience from West Central Africa.',
    effects: 'The Negro Act of 1740 restricted movement, assembly, education, and the growing of food by enslaved people; a temporary duty to slow slave imports.',
    th: ['SOC', 'WOR'], rel: ['ev-slave-codes', 'ev-lowcountry-rice', 'ev-georgia-colony'],
    use: 'Use as specific evidence of armed resistance by enslaved people and of how colonial governments responded by tightening slave codes.',
    essays: ['resistance to slavery', 'Lower South'], src: [SLAVERY] });

  H.ev({ id: 'ev-germantown-protest', u: 2, t: ['2.6', '2.7'], sk: ['cc'], type: 'source', name: 'Germantown Quaker Protest', date: '1688', y: 1688,
    def: 'A written protest against slavery drafted by Quakers in Germantown, Pennsylvania, in 1688, one of the earliest known antislavery documents in the English colonies.',
    ctx: 'Some German and Dutch Quakers objected that buying and holding people contradicted Christian principles, including the golden rule.',
    sig: 'Shows that opposition to slavery existed early, though most colonists, including many Quakers, accepted it until the mid-1700s.',
    causes: 'Quaker beliefs about equality before God and the growing presence of slavery in Pennsylvania.',
    effects: 'Little immediate effect; Quaker meetings later turned against slaveholding in the second half of the 1700s.',
    th: ['SOC', 'ARC'], rel: ['ev-william-penn-pennsylvania', 'ev-slave-codes'],
    use: 'Use for complexity: slavery was widely accepted, but religious objections appeared early and later fed abolitionism.',
    essays: ['antislavery origins', 'religion and reform'], src: [{ t: 'Haverford College, Quaker and Special Collections: 1688 Germantown Quaker Petition Against Slavery' }] });

  // 2.7: society and culture
  H.ev({ id: 'ev-salem-witch-trials', u: 2, t: ['2.7'], sk: ['cause'], type: 'event', name: 'Salem witch trials', date: '1692', y: 1692,
    def: 'A series of witchcraft accusations and trials in and around Salem, Massachusetts, in which 19 people were hanged and one man was pressed to death.',
    ctx: 'Massachusetts faced political uncertainty after the fall of the Dominion of New England, frontier war with the French and Wabanaki, and local disputes.',
    sig: 'Revealed the social, religious, and gender tensions in late Puritan society and discredited spectral evidence.',
    causes: 'Historians point to factional and economic rivalries in Salem Village, fears from frontier warfare, Puritan beliefs about the devil, and gender expectations; the weight of each is debated.',
    effects: 'Governor William Phips ended the special court; several judges and jurors later apologized; the trials contributed to the decline of Puritan clerical authority.',
    th: ['ARC', 'SOC'], rel: ['ev-dominion-of-new-england', 'ev-colonial-women', 'ev-anne-hutchinson'],
    use: 'Use it to illustrate religious and social anxiety in late-1600s New England and the decline of Puritan authority before the Great Awakening.',
    essays: ['Puritan society', 'women in colonial society'], src: [AWAKENING] });

  H.ev({ id: 'ev-first-great-awakening', u: 2, t: ['2.7'], sk: ['cause', 'comp'], type: 'movement', name: 'First Great Awakening', date: '1730s–1740s', y: 1734, y2: 1745,
    def: 'A wave of Protestant revivals across the colonies that stressed personal conversion, emotional preaching, and individual religious experience.',
    ctx: 'Ministers worried about declining piety, and evangelical movements were also spreading in Britain and Europe.',
    sig: 'Split churches into New Lights and Old Lights, weakened established clergy, and gave colonists one of their first shared intercolonial experiences.',
    causes: 'Concern about religious decline, the preaching of Jonathan Edwards and George Whitefield, and expanding print and transatlantic networks.',
    effects: 'New denominations and colleges (such as the College of New Jersey); more religious diversity; some historians argue it encouraged habits of questioning authority that fed the Revolution, a debated claim.',
    th: ['ARC', 'NAT', 'SOC'], rel: ['ev-jonathan-edwards', 'ev-george-whitefield', 'ev-colonial-enlightenment', 'ev-city-upon-a-hill'],
    use: 'Use it as a cause of a shared colonial identity and of challenges to authority, qualifying its link to the Revolution for the complexity point.',
    essays: ['colonial identity', 'causes of the Revolution', 'religion in America'], src: [AWAKENING] });

  H.ev({ id: 'ev-jonathan-edwards', u: 2, t: ['2.7'], sk: ['cc'], type: 'person', name: 'Jonathan Edwards', date: '1730s–1740s', y: 1741,
    def: 'A Massachusetts minister and theologian whose revivals in Northampton and sermons, including "Sinners in the Hands of an Angry God" (1741), helped launch the Great Awakening.',
    ctx: 'Edwards worked within the Calvinist tradition and sought to revive emotional, heartfelt faith.',
    sig: 'The leading intellectual of the Awakening; he defended emotional religious experience against critics.',
    causes: 'Concern about declining piety and Calvinist theology of sin and grace.',
    effects: 'Spread of revivals in New England; influence on later American evangelical thought.',
    th: ['ARC'], rel: ['ev-first-great-awakening', 'ev-george-whitefield'],
    use: 'Cite Edwards as a specific example of Great Awakening preaching that emphasized individual conversion over formal church authority.',
    essays: ['Great Awakening', 'religion in America'], src: [AWAKENING] });

  H.ev({ id: 'ev-george-whitefield', u: 2, t: ['2.7'], sk: ['cc'], type: 'person', name: 'George Whitefield', date: '1739–1740s', y: 1739,
    def: 'An English Anglican evangelist whose preaching tours of the colonies from 1739 drew enormous crowds from Georgia to New England.',
    ctx: 'Colonial newspapers and printers, including Benjamin Franklin, publicized his tours.',
    sig: 'Made the Awakening an intercolonial event and showed the power of print and itinerant preaching.',
    causes: 'The transatlantic evangelical movement and growing colonial print networks.',
    effects: 'Mass revivals; conflict with established clergy who objected to itinerant preaching; new congregations.',
    th: ['ARC', 'NAT'], rel: ['ev-first-great-awakening', 'ev-jonathan-edwards', 'ev-franklin-poor-richard'],
    use: 'Use his tours as evidence that the Awakening linked the colonies and helped create a shared colonial culture.',
    essays: ['colonial identity', 'Great Awakening'], src: [AWAKENING] });

  H.ev({ id: 'ev-colonial-enlightenment', u: 2, t: ['2.7'], sk: ['cause', 'comp'], type: 'idea', name: 'The Enlightenment in the colonies', date: '1700s', y: 1730,
    def: 'An intellectual movement emphasizing reason, natural law, science, and progress; John Locke\'s argument that government rests on consent and protects natural rights was widely read in the colonies.',
    ctx: 'Ideas from European thinkers spread through books, newspapers, colleges, and learned societies.',
    sig: 'Supplied the political vocabulary of natural rights and consent later used in the Declaration of Independence.',
    causes: 'The Scientific Revolution, English political upheavals of the 1600s, and expanding print culture.',
    effects: 'Learned societies, scientific experiments, deism among some elites, and a habit of judging institutions by reason.',
    th: ['ARC', 'PCE', 'NAT'], rel: ['ev-franklin-poor-richard', 'ev-first-great-awakening', 'ev-zenger-trial'],
    use: 'Use it to explain the intellectual roots of revolutionary ideas, and compare it with the Great Awakening as a different challenge to authority.',
    essays: ['causes of the Revolution', 'colonial culture'], src: [AWAKENING] });

  H.ev({ id: 'ev-franklin-poor-richard', u: 2, t: ['2.7'], sk: ['cc'], type: 'person', name: 'Benjamin Franklin (colonial career)', date: '1730s–1750s', y: 1732,
    def: 'A Philadelphia printer, writer, and scientist who published Poor Richard\'s Almanack (from 1732), experimented with electricity, and organized civic institutions such as a subscription library and the American Philosophical Society.',
    ctx: 'Growing colonial cities and print culture created audiences for practical knowledge and civic improvement.',
    sig: 'Embodied the colonial Enlightenment and the ideal of self-improvement; later a leader of colonial unity and independence.',
    causes: 'Enlightenment ideas, the expansion of colonial printing, and urban growth.',
    effects: 'Spread of practical knowledge; civic institutions in Philadelphia; international fame that later aided American diplomacy.',
    th: ['ARC', 'NAT', 'WXT'], rel: ['ev-colonial-enlightenment', 'ev-george-whitefield', 'ev-consumer-revolution'],
    use: 'Use Franklin as a concrete example of Enlightenment values (reason, science, self-improvement) in colonial society.',
    essays: ['colonial culture', 'Enlightenment'], src: [AWAKENING] });

  H.ev({ id: 'ev-zenger-trial', u: 2, t: ['2.7'], sk: ['cc'], type: 'court', name: 'Zenger trial', date: '1735', y: 1735,
    def: 'The trial of New York printer John Peter Zenger for seditious libel after his newspaper criticized Governor William Cosby; his lawyer Andrew Hamilton argued that truthful criticism should not be punished, and the jury acquitted.',
    ctx: 'Political factions in New York used newspapers to attack and defend royal officials.',
    sig: 'A symbol of freedom of the press and of jury independence, though it did not change the legal definition of libel at the time.',
    causes: 'Factional conflict with Governor Cosby and the growth of a colonial press.',
    effects: 'Encouraged colonial printers to criticize officials; later cited in debates over press freedom.',
    th: ['PCE', 'NAT'], rel: ['ev-colonial-assemblies', 'ev-colonial-enlightenment'],
    use: 'Use as evidence of a colonial political culture that valued criticism of officials, qualifying its legal impact.',
    essays: ['colonial political culture', 'roots of American rights'], src: [AWAKENING] });

  H.ev({ id: 'ev-colonial-assemblies', u: 2, t: ['2.7'], sk: ['cc', 'cause'], type: 'institution', name: 'Colonial assemblies and the power of the purse', date: '1600s–1754', y: 1700,
    def: 'Elected lower houses of colonial legislatures that controlled taxation and spending, often including royal officials\' salaries, giving them leverage over appointed governors.',
    ctx: 'Colonists claimed the rights of Englishmen, and wide landownership let a larger share of white men vote than in Britain.',
    sig: 'Assemblies became training grounds for self-government and led resistance to Parliament after 1763.',
    causes: 'English traditions of representation, distance from London, and salutary neglect.',
    effects: 'Recurring conflicts with royal governors; a strong sense among colonists that only their own assemblies could tax them.',
    th: ['PCE', 'NAT'], rel: ['ev-house-of-burgesses', 'ev-salutary-neglect', 'ev-dominion-of-new-england', 'ev-zenger-trial'],
    use: 'Use it in contextualization or as evidence for an argument that colonial self-government was well established before the Revolution.',
    essays: ['colonial self-government', 'causes of the Revolution'], src: [GLORIOUS] });

  H.ev({ id: 'ev-colonial-women', u: 2, t: ['2.7'], sk: ['comp', 'cc'], type: 'social', name: 'Women and coverture in colonial society', date: '1600s–1700s', y: 1700,
    def: 'Under the English legal doctrine of coverture, a married woman\'s legal identity was absorbed into her husband\'s, so she generally could not own property, sign contracts, or sue in her own name.',
    ctx: 'Colonial households were economic units in which women\'s labor in production, childbearing, and household management was essential.',
    sig: 'Defines the patriarchal social structure that later reformers challenged; widows and some women in trade had more legal independence.',
    causes: 'English common law, religious ideas about household order, and economic dependence.',
    effects: 'Limited legal and political rights for women; women\'s religious participation grew in the Great Awakening; later debates over women\'s rights.',
    th: ['SOC'], rel: ['ev-anne-hutchinson', 'ev-salem-witch-trials', 'ev-first-great-awakening'],
    use: 'Use as baseline evidence in a CCOT essay on women\'s roles from the colonial era through Republican Motherhood and the Seneca Falls Convention.',
    essays: ['women\'s roles', 'social structures'], src: [ENGLISH] });

  // Extra flashcards: comparisons and commonly confused pairs
  H.card({ id: 'ush2-c01', u: 2, t: '2.3', f: 'New England vs. Chesapeake: settlers and demography', b: 'New England: Puritan families, balanced sex ratio, healthier climate, long lives, fast natural growth. Chesapeake: mostly young male servants, high death rates from disease, slow natural growth until the late 1600s.' });
  H.card({ id: 'ush2-c02', u: 2, t: '2.6', f: 'Indentured servitude vs. chattel slavery', b: 'Servitude: a contract for a fixed term (often 4 to 7 years) ending in freedom, mostly for Europeans. Chattel slavery: lifelong, hereditary through the mother, race-based, and the enslaved person was legally property.' });
  H.card({ id: 'ush2-c03', u: 2, t: '2.2', f: 'Pilgrims vs. Puritans', b: 'Pilgrims (Plymouth, 1620): Separatists who left the Church of England; small colony. Puritans (Massachusetts Bay, 1630): sought to reform the Church of England from within; much larger migration. Plymouth merged into Massachusetts in 1691.' });
  H.card({ id: 'ush2-c04', u: 2, t: '2.2', f: 'Joint-stock vs. proprietary vs. royal colony', b: 'Joint-stock: founded by investors (Virginia Company). Proprietary: granted to an individual or group who governed it (Maryland, Pennsylvania, Carolina). Royal: governed directly by the Crown through an appointed governor (Virginia after 1624).' });
  H.card({ id: 'ush2-c05', u: 2, t: '2.5', f: 'Pequot War vs. King Philip\'s War', b: 'Pequot War (1636 to 1637): English and Narragansett and Mohegan allies destroyed the Pequot. King Philip\'s War (1675 to 1676): Metacom\'s broad Native alliance attacked many towns but lost, ending Native power in southern New England.' });
  H.card({ id: 'ush2-c06', u: 2, t: '2.8', f: 'Bacon\'s Rebellion vs. Pueblo Revolt', b: 'Bacon\'s Rebellion (1676): colonists in Virginia rebelled against their governor to take more Native land. Pueblo Revolt (1680): Native Pueblos expelled Spanish colonizers. Both were violent challenges to colonial authority; their relationships to colonization were opposite.' });
  H.card({ id: 'ush2-c07', u: 2, t: '2.7', f: 'First Great Awakening vs. Enlightenment', b: 'Awakening: emotional faith and personal conversion; popular audience; Edwards, Whitefield. Enlightenment: reason, science, natural rights; educated audience; Locke, Franklin. Both challenged established authority.' });
  H.card({ id: 'ush2-c08', u: 2, t: '2.4', f: 'Navigation Acts vs. Molasses Act', b: 'Navigation Acts (1651 to 1696): regulated shipping and routed colonial trade through England. Molasses Act (1733): a duty on foreign molasses meant to favor British sugar islands. Both were mercantilist; both were widely evaded.' });
  H.card({ id: 'ush2-c09', u: 2, t: '2.4', f: 'Dominion of New England vs. salutary neglect', b: 'Dominion (1686 to 1689): strict central control, assemblies abolished, overthrown in 1689. Salutary neglect (about 1720s to 1754): lax enforcement that let assemblies grow powerful.' });
  H.card({ id: 'ush2-c10', u: 2, t: '2.3', f: 'Rhode Island vs. Maryland vs. Pennsylvania: religious toleration', b: 'Rhode Island (Roger Williams): separation of church and state, broad toleration. Maryland: Toleration Act of 1649 protected Trinitarian Christians to shield Catholics. Pennsylvania (Penn, Quakers): wide toleration and diversity.' });
  H.card({ id: 'ush2-c11', u: 2, t: '2.6', f: 'Chesapeake vs. Lowcountry slavery', b: 'Chesapeake: tobacco, smaller plantations, gang labor, enslaved minority, natural increase by the 1700s. Lowcountry: rice and indigo, enslaved majority, task system, strong African cultural survival such as Gullah.' });
  H.card({ id: 'ush2-c12', u: 2, t: '2.6', f: 'Mainland North America vs. British West Indies slavery', b: 'West Indies: sugar, very high mortality, population sustained by constant imports, enslaved large majority. Mainland: received a small share of the trade (roughly 400,000); population grew by natural increase in the 1700s.' });
  H.card({ id: 'ush2-c13', u: 2, t: '2.2', f: 'French vs. English relations with American Indians', b: 'French: few settlers, fur trade, alliances, intermarriage, Jesuit missions. English: many settlers seeking farmland, displacement and wars, some trade alliances (Covenant Chain).' });
  H.card({ id: 'ush2-c14', u: 2, t: '2.3', f: 'Royal colony in 1624 vs. 1691 charter', b: 'Virginia became a royal colony in 1624 after the Virginia Company collapsed. Massachusetts lost its original charter in 1684 and received a new charter in 1691 with a royal governor but an elected assembly.' });
})();
