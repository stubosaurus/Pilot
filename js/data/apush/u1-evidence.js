// AP U.S. History Unit 1: evidence (see docs/apush-plan.md). Uses window.HIST helpers from core.js.
(function () {
  const H = window.HIST;
  const OS = 'https://openstax.org/books/us-history/pages/';
  const os11 = { t: 'OpenStax U.S. History, 1.1 The Americas', url: OS + '1-1-the-americas' };
  const os12 = { t: 'OpenStax U.S. History, 1.2 Europe on the Brink of Change', url: OS + '1-2-europe-on-the-brink-of-change' };
  const os13 = { t: 'OpenStax U.S. History, 1.3 West Africa and the Role of Slavery', url: OS + '1-3-west-africa-and-the-role-of-slavery' };
  const os21 = { t: 'OpenStax U.S. History, 2.1 Portuguese Exploration and Spanish Conquest', url: OS + '2-1-portuguese-exploration-and-spanish-conquest' };
  const os22 = { t: 'OpenStax U.S. History, 2.2 Religious Upheavals in the Developing Atlantic World', url: OS + '2-2-religious-upheavals-in-the-developing-atlantic-world' };
  const os23 = { t: 'OpenStax U.S. History, 2.3 Challenges to Spain\'s Supremacy', url: OS + '2-3-challenges-to-spains-supremacy' };
  const os24 = { t: 'OpenStax U.S. History, 2.4 New Worlds in the Americas: Labor, Commerce, and the Columbian Exchange', url: OS + '2-4-new-worlds-in-the-americas-labor-commerce-and-the-columbian-exchange' };
  const os31 = { t: 'OpenStax U.S. History, 3.1 Spanish Exploration and Colonial Society', url: OS + '3-1-spanish-exploration-and-colonial-society' };
  const os32 = { t: 'OpenStax U.S. History, 3.2 Colonial Rivalries: Dutch and French Colonial Ambitions', url: OS + '3-2-colonial-rivalries-dutch-and-french-colonial-ambitions' };
  const os33 = { t: 'OpenStax U.S. History, 3.3 English Settlements in America', url: OS + '3-3-english-settlements-in-america' };
  const loc1492 = { t: 'Library of Congress, 1492: An Ongoing Voyage (exhibition)', url: 'https://www.loc.gov/exhibits/1492/' };

  // ---- 1.2 Native American societies ----
  H.ev({ id: 'ev-maize-cultivation', u: 1, t: ['1.2', '1.1'], sk: ['cause'], type: 'economic', name: 'Spread of maize cultivation', date: 'Domesticated in Mesoamerica thousands of years before 1491',
    def: 'Maize (corn), domesticated from a wild grass in southern Mexico, spread north into the Southwest, Mississippi Valley and Eastern Woodlands, often grown with beans and squash.',
    ctx: 'Native peoples adapted maize to many climates over centuries, long before European contact.',
    sig: 'Maize surpluses supported larger populations, permanent villages and more hierarchical societies.',
    causes: 'Domestication in Mesoamerica and diffusion through trade and migration; suitable soils and water in river valleys.',
    effects: 'Settled farming towns, social and political hierarchy, and later a key crop in the Columbian Exchange.',
    th: ['GEO', 'WXT', 'SOC'], rel: ['ev-pueblo-peoples', 'ev-cahokia', 'ev-eastern-woodlands-peoples', 'ev-columbian-exchange'],
    use: 'Use it as the cause in a causation argument explaining why some Native societies became settled and complex while others in drier or colder regions stayed mobile.',
    essays: ['Native societies and environment', 'Causes of social complexity'], src: [os11] });

  H.ev({ id: 'ev-pueblo-peoples', u: 1, t: ['1.2'], sk: ['comp'], type: 'social', name: 'Ancestral Puebloans and Pueblo peoples', date: 'c. 900s–1300s (Chaco, Mesa Verde); Pueblo towns in 1491', y: 900, y2: 1300,
    def: 'Southwestern farming peoples who built multistory stone and adobe dwellings and grew maize, beans and squash using irrigation and water management.',
    ctx: 'They adapted to an arid environment where water was scarce and unpredictable.',
    sig: 'A clear example of the CED point that maize agriculture and environmental adaptation produced settled, complex societies.',
    causes: 'Spread of maize from Mesoamerica; techniques to capture and channel scarce water.',
    effects: 'Permanent towns such as those of the Hopi, Zuni and Rio Grande pueblos, which later faced Spanish colonization under Onate.',
    th: ['GEO', 'SOC', 'MIG'], rel: ['ev-maize-cultivation', 'ev-plains-nomads', 'ev-juan-de-onate'],
    use: 'Contrast with mobile Plains or Great Basin peoples in a comparison essay to show how environment and agriculture shaped settlement patterns.',
    essays: ['Native societies and environment', 'Spanish colonization of the Southwest'],
    src: [os11, { t: 'National Park Service, Chaco Culture National Historical Park', url: 'https://www.nps.gov/chcu/' }, { t: 'National Park Service, Mesa Verde National Park', url: 'https://www.nps.gov/meve/' }] });

  H.ev({ id: 'ev-plains-nomads', u: 1, t: ['1.2'], sk: ['comp'], type: 'social', name: 'Great Plains and Great Basin peoples', date: 'Before European contact',
    def: 'Plains peoples hunted bison on foot and often moved seasonally, while some river-valley groups farmed; Great Basin peoples lived in small mobile hunting and gathering bands.',
    ctx: 'Grasslands and deserts with limited water made large-scale farming difficult in much of the region.',
    sig: 'Shows that mobility was an adaptation to environment, not a lack of sophistication.',
    causes: 'Arid climate, scarce water and wide-ranging bison herds.',
    effects: 'Flexible, mobile societies that later adopted the horse and transformed Plains life in the 1600s and 1700s.',
    th: ['GEO', 'MIG'], rel: ['ev-pueblo-peoples', 'ev-horse-on-the-plains'],
    use: 'Use as the mobile counterpart in a comparison of Native societies, and as a before picture for continuity and change after the horse arrived.',
    essays: ['Native societies and environment', 'Effects of the Columbian Exchange'], src: [os11] });

  H.ev({ id: 'ev-northwest-coast-peoples', u: 1, t: ['1.2'], sk: ['comp'], type: 'social', name: 'Pacific Northwest peoples', date: 'Before European contact',
    def: 'Peoples such as the Chinook, Tlingit and Kwakwaka\'wakw who lived in permanent villages of cedar plank houses, relying on salmon, marine life and forest resources.',
    ctx: 'The coast offered abundant fish and timber, so food surpluses did not require farming.',
    sig: 'A counterexample to the idea that only agriculture produced settled, ranked societies.',
    causes: 'Rich fisheries and forests of the northern Pacific coast.',
    effects: 'Ranked social structures, large villages and gift-giving ceremonies (potlatches) that displayed status.',
    th: ['GEO', 'SOC', 'ARC'], rel: ['ev-maize-cultivation', 'ev-plains-nomads'],
    use: 'Use to qualify a claim that maize caused social complexity: environment could produce surpluses in other ways, which strengthens a complex argument.',
    essays: ['Native societies and environment'], src: [os11] });

  H.ev({ id: 'ev-cahokia', u: 1, t: ['1.2', '1.1'], sk: ['cause', 'cc'], type: 'place', name: 'Cahokia and Mississippian societies', date: 'c. 1050–1200 (height)', y: 1050, y2: 1200,
    def: 'The largest Mississippian mound-building center, near present-day St. Louis, organized as a chiefdom with large earthen mounds, plazas and a farming population.',
    ctx: 'Mississippian societies grew on fertile floodplains where maize farming and river trade flourished.',
    sig: 'Evidence of large, hierarchical, urban Native societies in North America centuries before contact.',
    causes: 'Maize surpluses, river trade networks and centralized religious and political authority.',
    effects: 'Influenced Mississippian culture across the Southeast; Cahokia declined by about 1350, and later chiefdoms met the de Soto expedition in the 1540s.',
    th: ['GEO', 'SOC', 'PCE'], rel: ['ev-maize-cultivation', 'ev-de-soto-expedition'],
    use: 'Use as specific evidence against the myth of an empty, unchanging America and to show that Native societies rose and declined on their own before 1492.',
    essays: ['Native societies before contact', 'Continuity and change in Native America'],
    src: [os11, { t: 'UNESCO World Heritage Centre, Cahokia Mounds State Historic Site', url: 'https://whc.unesco.org/en/list/198' }] });

  H.ev({ id: 'ev-eastern-woodlands-peoples', u: 1, t: ['1.2'], sk: ['comp'], type: 'social', name: 'Eastern Woodlands peoples', date: 'Before European contact',
    def: 'Native peoples of the Northeast and Atlantic coast who combined farming of maize, beans and squash with hunting, fishing and gathering in permanent or seasonal villages.',
    ctx: 'Forests, rivers and a temperate climate supported a mixed economy.',
    sig: 'These were the peoples English and French colonists met first, so their land use and alliances shaped Period 2.',
    causes: 'Diffusion of maize agriculture; abundant forest and river resources.',
    effects: 'Villages, longhouses and confederacies; land held by communities and used by custom rather than sold as private property.',
    th: ['GEO', 'SOC'], rel: ['ev-haudenosaunee-confederacy', 'ev-maize-cultivation', 'ev-roanoke-colony'],
    use: 'Use to explain why Native and English ideas about land clashed: communal use rights versus private ownership.',
    essays: ['Native societies and environment', 'Native-European land conflict'], src: [os11] });

  H.ev({ id: 'ev-haudenosaunee-confederacy', u: 1, t: ['1.2'], sk: ['comp', 'cc'], type: 'institution', name: 'Haudenosaunee (Iroquois) Confederacy', date: 'Formed before European contact (date debated)',
    def: 'An alliance of five Iroquoian nations (Mohawk, Oneida, Onondaga, Cayuga, Seneca) governed by a council under the Great Law of Peace, with clan mothers choosing chiefs.',
    ctx: 'Formed to end warfare among the member nations; scholars date its founding anywhere from the 1100s to the 1500s.',
    sig: 'Shows political complexity and the influence of women through matrilineal clans in Native societies.',
    causes: 'Desire to end intertribal warfare; shared language family and culture.',
    effects: 'Became a major diplomatic and military power in the colonial era; the Tuscarora joined in the early 1700s.',
    th: ['PCE', 'SOC'], rel: ['ev-eastern-woodlands-peoples'],
    use: 'Use as evidence of sophisticated Native political institutions; for a link to the Constitution, present the influence claim as a debated interpretation.',
    essays: ['Native societies before contact', 'Native diplomacy across periods'], src: [os11] });

  // ---- 1.3 European exploration ----
  H.ev({ id: 'ev-portuguese-exploration', u: 1, t: ['1.3', '1.1', '1.7'], sk: ['cause'], type: 'event', name: 'Portuguese exploration of Africa and the route to Asia', date: '1400s–1498', y: 1415, y2: 1498,
    def: 'Portuguese voyages, encouraged by Prince Henry the Navigator, explored the West African coast; Dias rounded southern Africa in 1488 and da Gama reached India in 1498.',
    ctx: 'Portugal sought gold, enslaved labor and a sea route to Asian spices that bypassed Muslim and Italian middlemen.',
    sig: 'Created the model of coastal trading posts and sugar plantations worked by enslaved Africans that later spread to the Americas.',
    causes: 'Desire for Asian trade, royal sponsorship, new ship designs and navigation tools.',
    effects: 'Portuguese trading empire in Africa and Asia, Atlantic island sugar plantations, claim to Brazil after 1500.',
    th: ['WOR', 'WXT'], rel: ['ev-navigation-technology', 'ev-treaty-of-tordesillas', 'ev-sugar-plantations', 'ev-transatlantic-slave-trade-early'],
    use: 'Use to explain the economic causes of exploration and the origins of Atlantic plantation slavery before Columbus.',
    essays: ['Causes of European exploration', 'Origins of the Atlantic slave trade'], src: [os13, os21] });

  H.ev({ id: 'ev-navigation-technology', u: 1, t: ['1.3', '1.7'], sk: ['cause'], type: 'economic', name: 'Navigation and ship technology', date: '1400s',
    def: 'Tools and techniques such as the caravel, magnetic compass, astrolabe and improved charts, plus the printing press, that made long ocean voyages feasible.',
    ctx: 'Europeans adapted many of these from Chinese, Arab and Mediterranean sources.',
    sig: 'A necessary means of exploration; without it, motives alone could not have produced transatlantic voyages.',
    causes: 'Cross-cultural transfer of knowledge; investment by Portuguese and Spanish rulers.',
    effects: 'Reliable ocean voyages, faster spread of geographic knowledge and accounts of the Americas.',
    th: ['WXT', 'WOR'], rel: ['ev-portuguese-exploration', 'ev-columbus-voyages'],
    use: 'Use alongside motives (wealth, religion, rivalry) to show you distinguish between why Europeans explored and how they were able to.',
    essays: ['Causes of European exploration'], src: [os12, os21] });

  H.ev({ id: 'ev-reconquista', u: 1, t: ['1.3', '1.7'], sk: ['cause'], type: 'war', name: 'Reconquista', date: 'Completed January 1492', y: 1492,
    def: 'The centuries-long Christian campaign to retake the Iberian Peninsula from Muslim rulers, ending with Ferdinand and Isabella\'s conquest of Granada in 1492.',
    ctx: 'The marriage of Ferdinand of Aragon and Isabella of Castile unified Spain under Catholic monarchs.',
    sig: 'Freed Spanish resources and fed a crusading religious zeal and a class of soldiers seeking land and status, which carried into conquest overseas.',
    causes: 'Religious conflict, dynastic consolidation and ambitions of Castile and Aragon.',
    effects: 'Spanish unification, expulsion of Jews in 1492, royal sponsorship of Columbus the same year.',
    th: ['PCE', 'WOR', 'ARC'], rel: ['ev-columbus-voyages', 'ev-requerimiento'],
    use: 'Use as a cause of Spanish exploration and to explain why Spanish colonization stressed religious conversion and military conquest.',
    essays: ['Causes of European exploration', 'Spanish colonization goals'], src: [os12, os21] });

  H.ev({ id: 'ev-columbus-voyages', u: 1, t: ['1.3'], sk: ['cause'], type: 'event', name: 'Columbus\'s voyages', date: '1492–1504', y: 1492, y2: 1504,
    def: 'Four Spanish-funded voyages by the Genoese navigator Christopher Columbus, who reached the Bahamas in October 1492 and went on to Cuba and Hispaniola.',
    ctx: 'Columbus sought a western route to Asia and underestimated the size of the Earth.',
    sig: 'Began sustained contact between the Eastern and Western Hemispheres, starting the Columbian Exchange and Spanish colonization.',
    causes: 'Search for Asian trade, Spanish royal sponsorship after the Reconquista, navigation technology.',
    effects: 'Spanish settlement of the Caribbean, enslavement and population collapse of the Taino, Treaty of Tordesillas.',
    th: ['WOR', 'MIG'], rel: ['ev-columbus-letter-1493', 'ev-treaty-of-tordesillas', 'ev-columbian-exchange', 'ev-reconquista'],
    use: 'Use as the turning point that opens a causation or CCOT essay on how contact transformed the Americas.',
    essays: ['Causes and effects of contact'], src: [os21, loc1492] });

  H.ev({ id: 'ev-columbus-letter-1493', u: 1, t: ['1.3', '1.6'], sk: ['cause'], type: 'source', name: 'Columbus\'s letter on his first voyage', date: '1493', y: 1493,
    def: 'Columbus\'s report on his first voyage, printed in 1493 and quickly reprinted across Europe, describing the islands, their resources and the Taino people.',
    ctx: 'Written to his royal sponsors and their officials to justify the voyage and win support for more.',
    sig: 'Shaped early European images of the Americas as rich lands with people who could be converted and put to work.',
    causes: 'Columbus\'s need to prove the value of his voyage; the printing press spread it.',
    effects: 'Encouraged further Spanish expeditions and helped spread news of the voyages across Europe.',
    th: ['WOR', 'ARC'], rel: ['ev-columbus-voyages'],
    use: 'Use for sourcing: Columbus had a clear purpose (securing funding and rewards), so his praise of the land and claims about its people should be read with that in mind.',
    essays: ['European views of Native peoples'], src: [loc1492, { t: 'Christopher Columbus, letter on the first voyage, 1493 (many editions)' }] });

  H.ev({ id: 'ev-treaty-of-tordesillas', u: 1, t: ['1.3'], sk: ['cause'], type: 'diplomacy', name: 'Treaty of Tordesillas', date: '1494', y: 1494,
    def: 'Agreement between Spain and Portugal that drew a north-south line in the Atlantic, giving lands west of it to Spain and east of it to Portugal.',
    ctx: 'Followed a 1493 papal decree and Portugal\'s objections to Spanish claims after Columbus.',
    sig: 'Defined early Iberian empires and explains why Brazil became Portuguese; other European powers rejected it.',
    causes: 'Competing claims after Columbus\'s first voyage; papal mediation.',
    effects: 'Portuguese Brazil, Spanish claims to most of the Americas, and later challenges by England, France and the Netherlands.',
    th: ['WOR', 'PCE'], rel: ['ev-columbus-voyages', 'ev-portuguese-exploration'],
    use: 'Use as evidence that European rivalry shaped colonization from the start and that Europeans divided land without consulting Native peoples.',
    essays: ['European rivalry in the Americas'], src: [os21] });

  H.ev({ id: 'ev-protestant-reformation', u: 1, t: ['1.3', '1.7'], sk: ['cause'], type: 'movement', name: 'Protestant Reformation', date: 'Began 1517', y: 1517,
    def: 'Religious movement begun by Martin Luther\'s challenge to the Catholic Church that split Western Christianity into Catholic and Protestant camps.',
    ctx: 'Spread by the printing press; England broke with Rome under Henry VIII in the 1530s.',
    sig: 'Turned European rivalry in the Americas into a religious contest, adding motives for England and the Dutch to challenge Catholic Spain.',
    causes: 'Criticism of church corruption, new theology, printing, political ambitions of rulers.',
    effects: 'Religious wars in Europe, Catholic missionary efforts in the Americas, English and Dutch anti-Spanish propaganda, and later Puritan migration.',
    th: ['ARC', 'WOR'], rel: ['ev-black-legend', 'ev-roanoke-colony', 'ev-spanish-missions'],
    use: 'Use as a religious cause of colonial rivalry and as a link to Period 2 Protestant migration to New England.',
    essays: ['Causes of European exploration', 'European rivalry in the Americas'], src: [os22] });

  // ---- 1.4 Columbian Exchange and conquest ----
  H.ev({ id: 'ev-columbian-exchange', u: 1, t: ['1.4', '1.1', '1.7'], sk: ['cause', 'cc'], type: 'economic', name: 'Columbian Exchange', date: 'After 1492', y: 1492,
    def: 'The transfer of plants, animals, people, diseases and ideas between the Eastern and Western Hemispheres after Columbus\'s voyages; the term was popularized by historian Alfred Crosby in 1972.',
    ctx: 'Sustained contact connected ecosystems that had been separated for thousands of years.',
    sig: 'Transformed diets, populations, landscapes and economies worldwide.',
    causes: 'Columbus\'s voyages and the Spanish and Portuguese colonization that followed.',
    effects: 'Native population collapse from disease; American crops such as maize and potatoes fed population growth elsewhere; livestock changed American landscapes; enslaved Africans brought to the Americas.',
    th: ['GEO', 'WXT', 'WOR'], rel: ['ev-smallpox-epidemics', 'ev-horse-on-the-plains', 'ev-maize-cultivation', 'ev-potosi-silver'],
    use: 'Use for an LEQ on the effects of contact, comparing effects in the Americas (population loss) with effects in Europe (new crops, silver, population growth).',
    essays: ['Effects of the Columbian Exchange', 'Causes and effects of contact'], src: [os24] });

  H.ev({ id: 'ev-smallpox-epidemics', u: 1, t: ['1.4', '1.7'], sk: ['cause'], type: 'social', name: 'Epidemic disease and Native population decline', date: 'From the 1490s; smallpox in Mexico 1520', y: 1518,
    def: 'Old World diseases such as smallpox, measles and influenza killed vast numbers of Native Americans, who had no prior immunity.',
    ctx: 'Epidemics often spread ahead of Europeans along Native trade routes.',
    sig: 'The largest single cause of Native population collapse; many scholars estimate losses of up to 50 to 90 percent in some regions, though totals are debated.',
    causes: 'Contact with Europeans and Africans carrying Old World diseases; lack of prior exposure.',
    effects: 'Weakened the Mexica and Inca empires before conquest, caused labor shortages, and helped drive the turn to African slavery.',
    th: ['GEO', 'MIG', 'SOC'], rel: ['ev-columbian-exchange', 'ev-cortes-aztec-conquest', 'ev-pizarro-inca-conquest', 'ev-transatlantic-slave-trade-early'],
    use: 'Use as a primary cause of Spanish success and of the rise of African slavery, while noting that historians debate the scale and weigh it against Native alliances.',
    essays: ['Effects of the Columbian Exchange', 'Causes of the Spanish conquest'], src: [os24, os21] });

  H.ev({ id: 'ev-cortes-aztec-conquest', u: 1, t: ['1.4'], sk: ['cause'], type: 'war', name: 'Cortes and the conquest of the Mexica (Aztec) Empire', date: '1519–1521', y: 1519, y2: 1521,
    def: 'Hernan Cortes, with thousands of Native allies such as the Tlaxcalans and the interpreter Malintzin (La Malinche), conquered the Mexica capital Tenochtitlan in 1521.',
    ctx: 'Many subject peoples resented Mexica tribute demands; a smallpox epidemic struck the city in 1520.',
    sig: 'Gave Spain its first great mainland empire, which became the core of New Spain.',
    causes: 'Native alliances, disease, Spanish steel weapons and horses, and divisions within the Mexica empire.',
    effects: 'Spanish rule over central Mexico, encomienda grants, conversion campaigns, and a model for later conquests.',
    th: ['WOR', 'PCE'], rel: ['ev-smallpox-epidemics', 'ev-pizarro-inca-conquest', 'ev-encomienda-system'],
    use: 'Use to argue multiple causation in conquest, ranking disease and Native alliances against Spanish technology to earn complexity.',
    essays: ['Causes of the Spanish conquest'], src: [os21] });

  H.ev({ id: 'ev-pizarro-inca-conquest', u: 1, t: ['1.4'], sk: ['cause', 'comp'], type: 'war', name: 'Pizarro and the conquest of the Inca Empire', date: '1532–1533', y: 1532, y2: 1533,
    def: 'Francisco Pizarro captured the Inca ruler Atahualpa at Cajamarca in 1532, collected a vast ransom of gold and silver, and had him executed in 1533.',
    ctx: 'The Inca Empire had been weakened by epidemic disease and a civil war between rival heirs.',
    sig: 'Gave Spain control of the Andes and access to its silver and labor.',
    causes: 'Disease, Inca civil war, Spanish weapons and horses, and the capture of the ruler.',
    effects: 'Spanish rule in Peru, discovery of Potosi silver in 1545, use of the mita labor draft.',
    th: ['WOR', 'PCE'], rel: ['ev-cortes-aztec-conquest', 'ev-potosi-silver', 'ev-smallpox-epidemics'],
    use: 'Compare with the conquest of the Mexica to show a pattern: internal divisions and disease enabled small Spanish forces to topple large empires.',
    essays: ['Causes of the Spanish conquest'], src: [os21] });

  H.ev({ id: 'ev-potosi-silver', u: 1, t: ['1.4', '1.5'], sk: ['cause'], type: 'economic', name: 'Potosi silver and the mita', date: 'Silver discovered 1545', y: 1545,
    def: 'A huge silver deposit at Potosi in the Andes (present-day Bolivia), mined largely by Native workers drafted under the mita, an adapted Inca labor system.',
    ctx: 'Spain sought precious metals to fund its empire; Zacatecas in Mexico was found soon after.',
    sig: 'American silver financed Spanish power, caused inflation in Europe and linked Europe, the Americas and Asia in global trade.',
    causes: 'Spanish conquest of the Inca and search for bullion.',
    effects: 'Spanish wealth and wars, European price inflation, silver exports to China, and heavy loss of life among Native miners.',
    th: ['WXT', 'WOR'], rel: ['ev-mercantilism', 'ev-commercial-revolution', 'ev-pizarro-inca-conquest', 'ev-encomienda-system'],
    use: 'Use as specific evidence of how colonization changed the European economy and of coerced Native labor in Spanish America.',
    essays: ['Effects of the Columbian Exchange', 'Labor systems in the Americas'], src: [os24, os21] });

  H.ev({ id: 'ev-mercantilism', u: 1, t: ['1.4'], sk: ['cc'], type: 'idea', name: 'Mercantilism', date: '1500s–1700s', y: 1550,
    def: 'An economic theory holding that national wealth depends on accumulating gold and silver and keeping a favorable balance of trade, with colonies supplying raw materials and markets.',
    ctx: 'Competing European states saw trade and colonies as tools of national power.',
    sig: 'Guided Spanish colonial policy and later British policy such as the Navigation Acts.',
    causes: 'Rise of centralized states, inflow of American bullion, competition among European powers.',
    effects: 'Colonies regulated for the benefit of the home country; trade restrictions that later fueled colonial resentment.',
    th: ['WXT', 'PCE', 'WOR'], rel: ['ev-potosi-silver', 'ev-commercial-revolution'],
    use: 'Use as a continuity running from Spanish colonial policy in Period 1 to British trade laws in Periods 2 and 3.',
    essays: ['Colonial economies', 'Continuity in imperial policy'], src: [os24] });

  H.ev({ id: 'ev-commercial-revolution', u: 1, t: ['1.4', '1.3'], sk: ['cause', 'cc'], type: 'economic', name: 'Shift from feudalism toward capitalism', date: '1400s–1600s',
    def: 'The growth of banking, trade, joint-stock ventures and wage labor in Europe, accelerated by American silver and new transatlantic commerce.',
    ctx: 'European economies were recovering from the Black Death and expanding long-distance trade.',
    sig: 'The CED links Spanish colonization and the Columbian Exchange to Europe\'s shift from feudalism toward capitalism.',
    causes: 'Growth of towns and commerce, new financial tools, inflow of American bullion.',
    effects: 'Private investment in exploration, joint-stock companies that later funded English colonies such as Jamestown.',
    th: ['WXT', 'WOR'], rel: ['ev-potosi-silver', 'ev-mercantilism'],
    use: 'Use to explain long-term effects of colonization on Europe and to connect Period 1 finance to the joint-stock companies that founded English colonies in Period 2.',
    essays: ['Effects of the Columbian Exchange', 'Causes of English colonization'], src: [os12, os24] });

  H.ev({ id: 'ev-de-soto-expedition', u: 1, t: ['1.4', '1.6'], sk: ['cause'], type: 'event', name: 'Hernando de Soto expedition', date: '1539–1543', y: 1539, y2: 1543,
    def: 'A Spanish expedition that marched through the Southeast searching for gold, fighting and enslaving Native people; de Soto died near the Mississippi in 1542.',
    ctx: 'Spaniards hoped to find another wealthy empire like those of the Mexica and Inca.',
    sig: 'Recorded encounters with Mississippian chiefdoms that later collapsed; historians debate how much the expedition\'s violence and diseases contributed.',
    causes: 'Search for riches after the conquests of Mexico and Peru.',
    effects: 'No Spanish settlement, but disruption of Southeastern societies and later reorganization of Native peoples in the region.',
    th: ['WOR', 'GEO'], rel: ['ev-cahokia', 'ev-coronado-expedition'],
    use: 'Use as evidence that Spanish contact disrupted Native societies far beyond the areas Spain actually colonized.',
    essays: ['Spanish exploration of North America'], src: [os31, { t: 'National Park Service, De Soto National Memorial', url: 'https://www.nps.gov/deso/' }] });

  H.ev({ id: 'ev-coronado-expedition', u: 1, t: ['1.4'], sk: ['comp'], type: 'event', name: 'Coronado expedition', date: '1540–1542', y: 1540, y2: 1542,
    def: 'Francisco Vazquez de Coronado led a Spanish expedition through the Southwest and onto the Plains seeking the legendary rich cities of Cibola, attacking Zuni and other pueblos.',
    ctx: 'Rumors of wealthy cities north of Mexico followed the conquests of the Mexica and Inca.',
    sig: 'Found no gold, which slowed Spanish colonization of the Southwest until Onate in 1598.',
    causes: 'Search for riches; rumors of the Seven Cities of Cibola.',
    effects: 'Spanish knowledge of the Southwest and Plains, violent encounters with Pueblo peoples, temporary withdrawal.',
    th: ['WOR', 'GEO'], rel: ['ev-de-soto-expedition', 'ev-juan-de-onate', 'ev-pueblo-peoples'],
    use: 'Use to show the limits of Spanish power and why Spain\'s northern frontier was colonized late and thinly.',
    essays: ['Spanish exploration of North America'], src: [os31, { t: 'National Park Service, Coronado National Memorial', url: 'https://www.nps.gov/coro/' }] });

  // ---- 1.5 Labor, slavery and caste ----
  H.ev({ id: 'ev-encomienda-system', u: 1, t: ['1.5', '1.7'], sk: ['cc', 'cause'], type: 'institution', name: 'Encomienda system', date: 'Early 1500s', y: 1503,
    def: 'A Spanish crown grant giving colonists the right to demand labor and tribute from Native people in an area, in exchange for protecting them and teaching them Christianity.',
    ctx: 'Began in the Caribbean and spread to Mexico and Peru as Spain sought to reward conquistadors and exploit Native labor.',
    sig: 'Led to widespread abuse and contributed to Native population collapse; its criticism launched debates over Native rights.',
    causes: 'Spanish demand for labor in mines and fields; reward system for conquerors.',
    effects: 'Exploitation and population decline, protests by Las Casas, the New Laws of 1542, and a gradual shift to repartimiento and African slavery.',
    th: ['WXT', 'SOC'], rel: ['ev-new-laws-1542', 'ev-las-casas', 'ev-transatlantic-slave-trade-early', 'ev-potosi-silver'],
    use: 'Use as the starting point in a CCOT essay on labor: coerced Native labor (encomienda) gave way over time to repartimiento and African slavery.',
    essays: ['Labor systems in the Americas', 'Spanish treatment of Native peoples'], src: [os24, os31] });

  H.ev({ id: 'ev-new-laws-1542', u: 1, t: ['1.5'], sk: ['cc'], type: 'law', name: 'New Laws of 1542', date: '1542', y: 1542,
    def: 'Spanish royal laws that banned the enslavement of Native people and tried to phase out encomiendas by ending their inheritance.',
    ctx: 'Issued by Charles I (Emperor Charles V) after reports of abuse, including those of Las Casas.',
    sig: 'Showed royal concern for Native subjects and royal fear of a powerful colonial aristocracy, but enforcement was weak.',
    causes: 'Reformers\' protests and the crown\'s desire to limit encomenderos\' power.',
    effects: 'Colonist resistance, including revolt in Peru; the inheritance rule was softened in 1545; encomienda declined over time as Native populations fell.',
    th: ['PCE', 'SOC'], rel: ['ev-encomienda-system', 'ev-las-casas'],
    use: 'Use to qualify claims about Spanish policy: the crown tried to limit exploitation, but colonial resistance and weak enforcement limited change.',
    essays: ['Spanish treatment of Native peoples', 'Labor systems in the Americas'], src: [os31] });

  H.ev({ id: 'ev-casta-system', u: 1, t: ['1.5'], sk: ['comp'], type: 'social', name: 'Casta system', date: '1500s–1700s',
    def: 'The Spanish colonial social hierarchy that ranked people by ancestry and birthplace: peninsulares, criollos, mestizos, mixed African groups, Native people and enslaved Africans.',
    ctx: 'Intermarriage among Spaniards, Native people and Africans produced mixed populations that Spanish authorities categorized.',
    sig: 'Tied status to race and birthplace, shaping Latin American societies for centuries; illustrated in casta paintings of the 1700s.',
    causes: 'Small numbers of Spanish women, intermarriage, desire to preserve Spanish privilege.',
    effects: 'Racial hierarchy; criollo resentment of peninsulares that later contributed to Latin American independence movements.',
    th: ['SOC', 'NAT'], rel: ['ev-encomienda-system', 'ev-cultural-syncretism'],
    use: 'Use in a comparison with English colonies, where intermarriage was less common and racial lines were drawn more sharply.',
    essays: ['Comparing Spanish and English colonies', 'Race and social structure'], src: [os31] });

  H.ev({ id: 'ev-transatlantic-slave-trade-early', u: 1, t: ['1.5', '1.7'], sk: ['cause', 'cc'], type: 'economic', name: 'Beginnings of the transatlantic slave trade', date: 'Early 1500s; direct shipments licensed 1518', y: 1518,
    def: 'The forced transport of enslaved Africans to the Americas, beginning in the Spanish Caribbean in the early 1500s and expanding with sugar plantations in the Caribbean and Brazil.',
    ctx: 'Portugal had already traded in enslaved Africans for Atlantic island plantations in the 1400s.',
    sig: 'Began the forced migration of millions of Africans and linked slavery to race in the Americas.',
    causes: 'Native population collapse, restrictions on Native enslavement, demand for plantation and mining labor.',
    effects: 'African populations and cultures in the Americas; the plantation economy that shaped later British colonies and the United States.',
    th: ['MIG', 'WXT', 'SOC'], rel: ['ev-sugar-plantations', 'ev-portuguese-exploration', 'ev-smallpox-epidemics', 'ev-encomienda-system'],
    use: 'Use to explain causation linking disease, labor demand and the rise of African slavery, and as a long-term continuity into Periods 2 to 5.',
    essays: ['Origins of slavery in the Americas', 'Labor systems in the Americas'], src: [os13, os24] });

  H.ev({ id: 'ev-sugar-plantations', u: 1, t: ['1.5'], sk: ['cause'], type: 'economic', name: 'Sugar plantations', date: '1400s (Atlantic islands); 1500s (Caribbean, Brazil)',
    def: 'Large estates growing sugarcane for export, worked mostly by enslaved Africans under brutal conditions.',
    ctx: 'Portugal developed the model on Madeira and Sao Tome; Spain and Portugal carried it to Hispaniola and Brazil.',
    sig: 'Sugar drove the expansion of the African slave trade and became the model for later plantation economies.',
    causes: 'European demand for sugar, suitable tropical climates, availability of enslaved labor through Portuguese trade.',
    effects: 'Mass importation of enslaved Africans, high mortality, and wealth for European merchants and planters.',
    th: ['WXT', 'GEO', 'SOC'], rel: ['ev-transatlantic-slave-trade-early', 'ev-portuguese-exploration'],
    use: 'Use as the economic engine behind African slavery when explaining why slavery grew in the Atlantic world.',
    essays: ['Origins of slavery in the Americas'], src: [os13, os24] });

  H.ev({ id: 'ev-las-casas', u: 1, t: ['1.5', '1.6'], sk: ['cc'], type: 'person', name: 'Bartolome de Las Casas', date: '1484–1566', y: 1514,
    def: 'A Spanish colonist and former encomendero who became a Dominican friar and the best-known critic of Spanish abuse of Native peoples.',
    ctx: 'He witnessed conquest in the Caribbean and gave up his encomienda around 1514.',
    sig: 'His advocacy influenced the New Laws of 1542 and the Valladolid debate; he at first suggested African labor as a substitute but later condemned African slavery too.',
    causes: 'Personal witness of cruelty and religious conviction.',
    effects: 'Reforms in Spanish law, wide European awareness of Spanish abuses, and material later used in anti-Spanish propaganda.',
    th: ['ARC', 'SOC', 'PCE'], rel: ['ev-new-laws-1542', 'ev-valladolid-debate', 'ev-las-casas-short-account', 'ev-encomienda-system'],
    use: 'Use as evidence that Spaniards themselves debated conquest, and for sourcing: he wrote to persuade the crown, so he stressed cruelty.',
    essays: ['Spanish treatment of Native peoples', 'European views of Native peoples'], src: [os31, os23] });

  // ---- 1.6 Cultural interactions ----
  H.ev({ id: 'ev-valladolid-debate', u: 1, t: ['1.6', '1.5'], sk: ['comp'], type: 'event', name: 'Valladolid debate', date: '1550–1551', y: 1550, y2: 1551,
    def: 'A formal debate before a Spanish royal council in which Juan Gines de Sepulveda argued Native peoples could be conquered as natural slaves and Las Casas argued they were rational people with rights.',
    ctx: 'Spain\'s king called the debate amid controversy over the morality of conquest and the encomienda.',
    sig: 'Shows Europeans seriously disputing the justice of conquest; no clear ruling was issued.',
    causes: 'Reports of abuse, the New Laws controversy, and theological questions about Native humanity.',
    effects: 'Did not end conquest or exploitation but kept debates over Native rights alive in Spanish law and thought.',
    th: ['ARC', 'NAT', 'SOC'], rel: ['ev-las-casas', 'ev-requerimiento', 'ev-new-laws-1542'],
    use: 'Use to compare two European views of Native peoples, a common SAQ task, and to show complexity in European attitudes.',
    essays: ['European views of Native peoples'], src: [os31, { t: 'Lewis Hanke, All Mankind Is One (1974), study of the Valladolid debate' }] });

  H.ev({ id: 'ev-las-casas-short-account', u: 1, t: ['1.6'], sk: ['cc'], type: 'source', name: 'A Short Account of the Destruction of the Indies', date: 'Written 1542; published 1552', y: 1552,
    def: 'Las Casas\'s account of Spanish atrocities against Native peoples, written for the Spanish crown and published in 1552.',
    ctx: 'Written to push the crown toward reform during the debates over the encomienda.',
    sig: 'Translated widely in Protestant Europe, where it became a foundation of anti-Spanish propaganda.',
    causes: 'Las Casas\'s reform campaign and personal witness.',
    effects: 'Spread awareness of Spanish abuses; fed the Black Legend in England and the Netherlands.',
    th: ['ARC', 'WOR'], rel: ['ev-las-casas', 'ev-black-legend'],
    use: 'Use for sourcing practice: purpose (persuading the crown) and later use by Spain\'s rivals both affect how historians read it.',
    essays: ['Spanish treatment of Native peoples'], src: [os23, { t: 'Bartolome de Las Casas, A Short Account of the Destruction of the Indies, 1552' }] });

  H.ev({ id: 'ev-requerimiento', u: 1, t: ['1.6'], sk: ['cause'], type: 'source', name: 'Requerimiento', date: '1513', y: 1513,
    def: 'A Spanish legal declaration read to Native peoples, usually in Spanish, demanding that they accept Spanish rule and Christianity or face war and enslavement.',
    ctx: 'Drafted for the crown to give conquest a legal and religious justification.',
    sig: 'Illustrates how Spain used legal and religious claims to justify conquest, even when listeners could not understand the words.',
    causes: 'Spanish desire to legitimize conquest under Catholic and royal authority.',
    effects: 'Provided cover for violent conquest; later criticized by reformers such as Las Casas.',
    th: ['PCE', 'ARC'], rel: ['ev-reconquista', 'ev-valladolid-debate'],
    use: 'Use as a primary source showing the religious justification of conquest and the gap between legal form and reality.',
    essays: ['European views of Native peoples', 'Spanish colonization goals'], src: [os31, { t: 'Requerimiento (Spanish royal proclamation), 1513' }] });

  H.ev({ id: 'ev-spanish-missions', u: 1, t: ['1.6'], sk: ['cc'], type: 'institution', name: 'Spanish missions', date: '1500s onward',
    def: 'Religious outposts run by Catholic orders, especially Franciscans, that sought to convert Native peoples and settle them near churches, farms and workshops.',
    ctx: 'Conversion was a central stated goal of Spanish colonization and a means of frontier control.',
    sig: 'Brought Christianity, European crops and livestock, and coerced labor to Native communities; produced religious blending.',
    causes: 'Catholic missionary zeal, especially after the Reformation; crown policy.',
    effects: 'Conversions, cultural blending, forced labor and suppression of Native religion that provoked resistance such as the Pueblo Revolt of 1680.',
    th: ['ARC', 'SOC', 'PCE'], rel: ['ev-juan-de-onate', 'ev-cultural-syncretism', 'ev-protestant-reformation'],
    use: 'Use as evidence of Spanish goals of conversion and to show both cultural blending and Native resistance.',
    essays: ['Spanish colonization goals', 'Native responses to Europeans'], src: [os31] });

  H.ev({ id: 'ev-juan-de-onate', u: 1, t: ['1.6', '1.4'], sk: ['cause'], type: 'person', name: 'Juan de Onate and the Acoma massacre', date: '1598–1599', y: 1598, y2: 1599,
    def: 'Onate led Spanish colonization of New Mexico in 1598; after a clash at Acoma Pueblo he ordered a brutal assault and harsh punishments, including amputations and forced servitude, in 1599.',
    ctx: 'Spain returned to the Southwest decades after Coronado, with settlers, soldiers and Franciscan missionaries.',
    sig: 'Shows the violence behind Spanish colonization and conversion; Onate was later tried and punished by Spanish authorities for abuses.',
    causes: 'Spanish hopes for wealth and converts; Pueblo resistance to tribute demands.',
    effects: 'Spanish colony in New Mexico (Santa Fe by about 1610); grievances that fed the Pueblo Revolt of 1680.',
    th: ['PCE', 'MIG', 'SOC'], rel: ['ev-pueblo-peoples', 'ev-spanish-missions', 'ev-coronado-expedition'],
    use: 'Use to show cause and effect between Spanish coercion and later Pueblo resistance, bridging Periods 1 and 2.',
    essays: ['Spanish colonization of the Southwest', 'Native responses to Europeans'], src: [os31] });

  H.ev({ id: 'ev-st-augustine', u: 1, t: ['1.6'], sk: ['comp'], type: 'place', name: 'St. Augustine', date: '1565', y: 1565,
    def: 'A Spanish fort and town in Florida founded by Pedro Menendez de Aviles, the oldest continuously occupied European-founded city in the continental United States.',
    ctx: 'Spain wanted to protect its treasure fleets and drive out French Protestants at nearby Fort Caroline.',
    sig: 'Shows Spanish colonization in North America was defensive and strategic, driven by rivalry with France and England.',
    causes: 'Imperial rivalry, Catholic-Protestant conflict, need to guard shipping lanes.',
    effects: 'Spanish presence in Florida, missions among Native peoples there, and a base against English and French rivals.',
    th: ['WOR', 'MIG'], rel: ['ev-protestant-reformation', 'ev-spanish-missions'],
    use: 'Use to show that European rivalry, not just wealth, shaped where Spain settled in North America.',
    essays: ['European rivalry in the Americas'], src: [os31, { t: 'National Park Service, Castillo de San Marcos National Monument', url: 'https://www.nps.gov/casa/' }] });

  H.ev({ id: 'ev-jacques-cartier', u: 1, t: ['1.3', '1.6'], sk: ['comp'], type: 'person', name: 'Jacques Cartier', date: '1534–1542', y: 1534, y2: 1542,
    def: 'A French navigator who made three voyages to the St. Lawrence River region seeking a Northwest Passage and riches, claiming the area for France.',
    ctx: 'France challenged Spanish and Portuguese claims but was slowed by religious wars at home.',
    sig: 'Laid the basis for French claims in Canada, later developed through the fur trade and alliances with Native peoples.',
    causes: 'Search for a passage to Asia and wealth; royal rivalry with Spain.',
    effects: 'French claims along the St. Lawrence; permanent settlement came with Champlain at Quebec in 1608.',
    th: ['WOR', 'MIG'], rel: ['ev-roanoke-colony', 'ev-treaty-of-tordesillas'],
    use: 'Use in a comparison of European approaches: France\'s later trade-and-alliance model versus Spanish conquest.',
    essays: ['Comparing European colonization'], src: [os32] });

  H.ev({ id: 'ev-roanoke-colony', u: 1, t: ['1.6', '1.3'], sk: ['comp'], type: 'event', name: 'Roanoke colony', date: '1585–1590', y: 1587,
    def: 'English attempts, sponsored by Sir Walter Raleigh, to settle Roanoke Island; the 1587 colony had vanished when John White returned in 1590, leaving only the word CROATOAN carved on a post.',
    ctx: 'England sought a base against Spain and a share of American wealth; war with Spain delayed resupply.',
    sig: 'Showed the difficulty of English colonization without strong financing and supply, lessons applied at Jamestown in 1607.',
    causes: 'Anglo-Spanish rivalry, private sponsorship, interest in American resources.',
    effects: 'Failure of the colony; the settlers\' fate is unknown; England turned to joint-stock companies.',
    th: ['WOR', 'MIG'], rel: ['ev-protestant-reformation', 'ev-jacques-cartier', 'ev-eastern-woodlands-peoples'],
    use: 'Use to contrast early English failures with Spanish success and as a bridge to Jamestown in Period 2.',
    essays: ['Comparing European colonization', 'Causes of English colonization'], src: [os33, { t: 'National Park Service, Fort Raleigh National Historic Site', url: 'https://www.nps.gov/fora/' }] });

  H.ev({ id: 'ev-horse-on-the-plains', u: 1, t: ['1.6', '1.4'], sk: ['cc'], type: 'social', name: 'The horse and Plains societies', date: 'Spread mainly in the 1600s–1700s',
    def: 'Horses brought by the Spanish spread northward through trade and capture and transformed many Plains peoples into mounted bison hunters and traders.',
    ctx: 'Spanish settlements in the Southwest were the main source; horses spread widely after the Pueblo Revolt of 1680.',
    sig: 'A key example of Native peoples adapting a European introduction on their own terms.',
    causes: 'Columbian Exchange; trade and raiding with Spanish settlements.',
    effects: 'Greater mobility, more efficient bison hunting, new wealth differences, more warfare and some groups moving onto the Plains.',
    th: ['GEO', 'MIG', 'WXT'], rel: ['ev-columbian-exchange', 'ev-plains-nomads'],
    use: 'Use for a CCOT argument on Plains peoples, or to show Native agency in the Columbian Exchange.',
    essays: ['Effects of the Columbian Exchange', 'Native responses to Europeans'], src: [os24] });

  H.ev({ id: 'ev-cultural-syncretism', u: 1, t: ['1.6'], sk: ['cc'], type: 'social', name: 'Cultural blending in Spanish America', date: '1500s onward',
    def: 'The mixing of European, Native and African religions, languages, foods and arts in Spanish America, as in devotion to the Virgin of Guadalupe and mixed mestizo communities.',
    ctx: 'Intermarriage, missions and the presence of enslaved Africans brought cultures into daily contact.',
    sig: 'Shows that contact produced new cultures, not just the replacement of Native ways by European ones.',
    causes: 'Conversion efforts, intermarriage, forced migration of Africans, Native adaptation.',
    effects: 'Distinct Latin American religious and cultural traditions; mixed populations recognized in the casta system.',
    th: ['ARC', 'SOC', 'NAT'], rel: ['ev-casta-system', 'ev-spanish-missions'],
    use: 'Use to argue continuity and change: Native and African traditions survived but changed through blending with Catholicism.',
    essays: ['Cultural interactions after contact'], src: [os31, os24] });

  H.ev({ id: 'ev-black-legend', u: 1, t: ['1.6'], sk: ['comp'], type: 'idea', name: 'The Black Legend', date: 'Term coined in the early 1900s; propaganda from the late 1500s',
    def: 'A label historians use for the anti-Spanish propaganda, spread especially by English and Dutch Protestants, that portrayed Spaniards as uniquely cruel colonizers.',
    ctx: 'Drew heavily on Las Casas\'s writings and grew amid Protestant-Catholic and imperial rivalry.',
    sig: 'Shows how religious and imperial rivalry shaped the history of colonization; historians debate how much it exaggerated Spanish cruelty compared with other colonizers.',
    causes: 'Protestant-Catholic conflict, Anglo-Spanish rivalry, publication of Las Casas.',
    effects: 'Justified English and Dutch challenges to Spain and shaped later English-language views of Spanish colonization.',
    th: ['WOR', 'ARC'], rel: ['ev-las-casas-short-account', 'ev-protestant-reformation'],
    use: 'Use for a sourcing or interpretation point: explain how a rival\'s purpose could shape a source while noting that Spanish abuses were real.',
    essays: ['European rivalry in the Americas', 'Interpreting Spanish colonization'], src: [os23] });

  // ---- Cards: comparisons and commonly confused pairs ----
  H.card({ id: 'ush1-c01', u: 1, t: '1.5', f: 'Encomienda vs. repartimiento', b: 'Encomienda: a grant of Native labor and tribute to a colonist in exchange for protection and conversion. Repartimiento: later rotating drafts of compulsory, nominally paid Native labor organized by officials.' });
  H.card({ id: 'ush1-c02', u: 1, t: '1.5', f: 'Peninsulares vs. criollos', b: 'Peninsulares were born in Spain and held top offices; criollos were of Spanish descent but born in the Americas and were often excluded from the highest posts.' });
  H.card({ id: 'ush1-c03', u: 1, t: '1.5', f: 'Mestizo vs. mulatto vs. zambo', b: 'Mestizo: Spanish and Native ancestry. Mulatto: European and African ancestry. Zambo: African and Native ancestry. All were categories in the casta system.' });
  H.card({ id: 'ush1-c04', u: 1, t: '1.2', f: 'Pueblo vs. Plains peoples before contact', b: 'Pueblo peoples farmed maize with irrigation in permanent towns; most Plains peoples hunted bison on foot and moved seasonally, with some river-valley farming.' });
  H.card({ id: 'ush1-c05', u: 1, t: '1.2', f: 'Why were Northwest Coast peoples settled without farming?', b: 'Abundant salmon, marine life and cedar forests provided food surpluses and materials, supporting permanent villages and social ranks.' });
  H.card({ id: 'ush1-c06', u: 1, t: '1.4', f: 'Columbian Exchange: Americas to Old World vs. Old World to Americas', b: 'Americas to Old World: maize, potatoes, tomatoes, cacao, tobacco, silver. Old World to Americas: wheat, sugarcane, rice, horses, cattle, pigs, smallpox and other diseases, enslaved Africans.' });
  H.card({ id: 'ush1-c07', u: 1, t: '1.4', f: 'Conquest of the Mexica vs. conquest of the Inca', b: 'Both: small Spanish forces, epidemic disease, internal divisions. Mexica (Cortes, 1519–1521): Native allies such as the Tlaxcalans were decisive. Inca (Pizarro, 1532–1533): civil war between heirs and capture of Atahualpa.' });
  H.card({ id: 'ush1-c08', u: 1, t: '1.3', f: 'Treaty of Tordesillas vs. later European claims', b: 'Tordesillas (1494) split new lands between Spain and Portugal only; England, France and the Netherlands rejected it and made their own claims.' });
  H.card({ id: 'ush1-c09', u: 1, t: '1.6', f: 'Sepulveda vs. Las Casas at Valladolid', b: 'Sepulveda: Native peoples were natural slaves who could justly be conquered. Las Casas: they were rational people with rights who should be converted peacefully.' });
  H.card({ id: 'ush1-c10', u: 1, t: '1.3', f: 'Spanish vs. French vs. English goals in Period 1', b: 'Spain: gold, silver, land, labor and conversion through conquest. France: Northwest Passage, later furs and Native alliances. England: Northwest Passage, rivalry with Spain, later settlement (Roanoke, then Jamestown).' });
  H.card({ id: 'ush1-c11', u: 1, t: '1.5', f: 'Spanish vs. English colonial labor and race', b: 'Spanish colonies relied on coerced Native labor plus enslaved Africans and named many mixed categories; English colonies (Period 2) used indentured servants, then enslaved Africans, and drew a sharper racial line.' });
  H.card({ id: 'ush1-c12', u: 1, t: '1.7', f: 'Means vs. motives of European exploration', b: 'Motives: wealth, Asian trade, religion, rivalry, glory. Means: centralized monarchies, caravels, compass, astrolabe, maps, printing, investment capital.' });
  H.card({ id: 'ush1-c13', u: 1, t: '1.4', f: 'Mercantilism vs. capitalism', b: 'Mercantilism: state policy to gain bullion and a favorable trade balance, with colonies serving the home country. Capitalism: private investment and markets for profit. American silver encouraged both.' });
  H.card({ id: 'ush1-c14', u: 1, t: '1.6', f: 'Black Legend: fact or interpretation?', b: 'Interpretation. Spanish abuses were real, but the term names Protestant rivals\' propaganda that portrayed Spain as uniquely cruel; historians debate how much it exaggerated.' });
})();
