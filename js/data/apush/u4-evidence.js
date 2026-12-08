// AP U.S. History Unit 4: evidence (see docs/apush-plan.md). Uses window.HIST helpers from core.js.
(function () {
  const H = window.HIST;
  const OST = { 8: 'Growing Pains: The New Republic, 1790-1820', 9: 'Industrial Transformation in the North, 1800-1850', 10: 'Jacksonian Democracy, 1820-1840',
    11: 'A Nation on the Move: Westward Expansion, 1800-1860', 12: 'Cotton is King: The Antebellum South, 1800-1860', 13: 'Antebellum Idealism and Reform Impulses, 1820-1860' };
  const OS = n => ({ t: 'OpenStax, U.S. History, ch. ' + n + ': ' + OST[n], url: 'https://openstax.org/books/us-history/pages/' + n + '-introduction' });
  const NARA = (slug, t) => ({ t: 'National Archives, Milestone Documents: ' + t, url: 'https://www.archives.gov/milestone-documents/' + slug });
  const OYEZ = (cite, t) => ({ t: 'Oyez (Cornell LII and Chicago-Kent): ' + t, url: 'https://www.oyez.org/cases/1789-1850/' + cite });

  // ---------- 4.2 Parties and the era of Jefferson ----------
  H.ev({ id: 'ev-election-of-1800', u: 4, t: ['4.2'], sk: ['cc', 'cause'], type: 'event', name: 'Election of 1800 ("Revolution of 1800")', date: '1800-1801', y: 1800, y2: 1801,
    def: 'The presidential election in which Thomas Jefferson\'s Democratic-Republicans defeated John Adams\'s Federalists; a tie between Jefferson and Aaron Burr in the Electoral College was settled by the House of Representatives.',
    ctx: 'Federalist policies such as the Alien and Sedition Acts and taxes to fund a possible war with France had made the party unpopular, while the first party system had hardened over Hamilton\'s financial program and foreign policy.',
    sig: 'It was the first transfer of power between opposing parties under the Constitution and showed that the system could survive bitter partisanship without violence. Jefferson called it a revolution in principles.',
    causes: 'Backlash against the Alien and Sedition Acts and the Quasi-War, Federalist divisions between Adams and Hamilton, and Republican organizing among farmers and artisans.',
    effects: 'Republicans controlled the presidency and Congress for a generation; the tie led to the Twelfth Amendment (1804), which separated electoral votes for president and vice president.',
    th: ['PCE', 'NAT'], rel: ['ev-marbury-v-madison', 'ev-louisiana-purchase'],
    use: 'Use as evidence of continuity in constitutional government (a peaceful transfer of power) and of change in the party system when arguing about the development of political parties, 1790s-1820s.',
    essays: ['rise of political parties', 'Jeffersonian democracy'], src: [OS(8)] });

  H.ev({ id: 'ev-marbury-v-madison', u: 4, t: ['4.2'], sk: ['cause', 'cc'], type: 'court', name: 'Marbury v. Madison', date: '1803', y: 1803,
    def: 'Supreme Court case in which Chief Justice John Marshall ruled that part of the Judiciary Act of 1789 was unconstitutional, establishing the Court\'s power of judicial review over acts of Congress.',
    ctx: 'William Marbury was one of the "midnight judges" appointed by Adams in his last days; Jefferson\'s secretary of state James Madison withheld his commission.',
    sig: 'Marshall avoided a confrontation with Jefferson (Marbury did not get his job) while claiming a lasting and much larger power for the judiciary.',
    causes: 'Partisan conflict between outgoing Federalists and incoming Republicans; the Judiciary Act of 1801 and Adams\'s last-minute appointments.',
    effects: 'Made the Supreme Court a co-equal branch able to strike down federal laws; set up later Marshall Court rulings that strengthened federal power.',
    th: ['PCE'], rel: ['ev-john-marshall', 'ev-election-of-1800'],
    use: 'Cite to show how a Federalist-led Court shaped federal power even after the Federalists lost elections, a useful complexity point in essays on Jeffersonian Republicans.',
    essays: ['federal power vs states', 'Marshall Court'], src: [NARA('marbury-v-madison', 'Marbury v. Madison (1803)'), OYEZ('5us137', 'Marbury v. Madison')] });

  H.ev({ id: 'ev-john-marshall', u: 4, t: ['4.2', '4.3'], sk: ['cc'], type: 'person', name: 'John Marshall', date: 'Chief Justice 1801-1835', y: 1801, y2: 1835,
    def: 'Federalist Chief Justice of the United States from 1801 to 1835 whose decisions established judicial review, protected contracts and property, and affirmed national supremacy over the states.',
    ctx: 'Appointed by John Adams just before Jefferson took office, Marshall led the Court through decades of Republican and then Democratic control of the elected branches.',
    sig: 'His Court built the legal foundation for a strong national government and an integrated national market.',
    causes: 'Federalist desire to keep influence in the judiciary after losing the 1800 election.',
    effects: 'Key rulings include Marbury v. Madison (1803), Fletcher v. Peck (1810), Dartmouth College v. Woodward (1819), McCulloch v. Maryland (1819), Gibbons v. Ogden (1824) and Worcester v. Georgia (1832).',
    th: ['PCE', 'WXT'], rel: ['ev-marbury-v-madison', 'ev-mcculloch-v-maryland', 'ev-gibbons-v-ogden', 'ev-worcester-v-georgia'],
    use: 'Use Marshall\'s rulings as a group to argue that the judiciary promoted nationalism and economic development (WXT, PCE) in the early republic.',
    essays: ['federal power vs states', 'nationalism after 1815'], src: [OS(8)] });

  H.ev({ id: 'ev-louisiana-purchase', u: 4, t: ['4.2', '4.4'], sk: ['cause', 'cc'], type: 'diplomacy', name: 'Louisiana Purchase', date: '1803', y: 1803,
    def: 'Purchase from France of roughly 828,000 square miles west of the Mississippi River for about 15 million dollars, roughly doubling the size of the United States.',
    ctx: 'Napoleon, having lost his army in Saint-Domingue (Haiti) and expecting war with Britain, abandoned plans for an American empire; Jefferson had sought only New Orleans to secure western farmers\' trade on the Mississippi.',
    sig: 'Jefferson, a strict constructionist, accepted a purchase the Constitution did not explicitly authorize, showing pragmatism over ideology; it secured the Mississippi and opened vast lands to settlement.',
    causes: 'The Haitian Revolution, French strategic needs, and American concern over access to New Orleans.',
    effects: 'Lewis and Clark Expedition (1804-1806); expansion of farming and, in the South, of slavery; later disputes over slavery in the territory led to the Missouri Compromise.',
    th: ['GEO', 'WOR', 'PCE'], rel: ['ev-missouri-compromise', 'ev-election-of-1800'],
    use: 'Use to show that Jeffersonian Republicans expanded federal power in practice despite their strict-construction ideas, or as a cause of sectional debates over slavery in the West.',
    essays: ['westward expansion', 'Jefferson and federal power'], src: [NARA('louisiana-purchase-treaty', 'Louisiana Purchase Treaty (1803)'), OS(8)] });

  H.ev({ id: 'ev-embargo-act', u: 4, t: ['4.2', '4.4'], sk: ['cause'], type: 'law', name: 'Embargo Act of 1807', date: '1807', y: 1807,
    def: 'Law pushed by Jefferson that barred American ships from sailing to foreign ports, meant to pressure Britain and France to respect American neutral rights.',
    ctx: 'During the Napoleonic Wars both Britain and France seized American ships; the British also impressed American sailors, and in 1807 HMS Leopard fired on USS Chesapeake.',
    sig: 'It hurt the United States far more than Europe, crushing New England shipping and reviving the Federalist Party in the Northeast.',
    causes: 'British impressment and the Chesapeake-Leopard affair; Jefferson\'s preference for economic pressure over war.',
    effects: 'Repealed in 1809 and replaced by the Non-Intercourse Act; encouraged some American manufacturing; continuing tensions led toward the War of 1812.',
    th: ['WOR', 'WXT'], rel: ['ev-war-of-1812', 'ev-hartford-convention'],
    use: 'Use as a cause of the War of 1812 and as evidence of regional (New England vs. South and West) divisions over foreign policy.',
    essays: ['causes of the War of 1812', 'neutral rights'], src: [OS(8)] });

  // ---------- 4.3 Politics and regional interests ----------
  H.ev({ id: 'ev-american-system', u: 4, t: ['4.3', '4.5'], sk: ['cause', 'comp'], type: 'idea', name: 'American System (Henry Clay)', date: '1815-1830s', y: 1816,
    def: 'Henry Clay\'s economic program of a protective tariff, a national bank, and federally funded internal improvements (roads and canals) to tie the regions into one national market.',
    ctx: 'The War of 1812 exposed weak transportation, dependence on British manufactures, and financial chaos after the First Bank\'s charter lapsed in 1811.',
    sig: 'It defined the nationalist, pro-development side of politics and later became the core of the Whig Party\'s platform.',
    causes: 'Postwar nationalism, the needs of manufacturers and western farmers, and wartime lessons.',
    effects: 'Tariff of 1816, Second Bank of the United States (1816), funding for the National Road; Madison (1817) and later presidents vetoed some internal improvement bills on constitutional grounds.',
    th: ['WXT', 'PCE'], rel: ['ev-second-bank', 'ev-tariff-of-abominations', 'ev-whig-party', 'ev-erie-canal'],
    use: 'Use to explain how sectional economic interests shaped national politics: the Northeast backed tariffs, the West wanted roads, and the South increasingly opposed both.',
    essays: ['market revolution and government', 'sectionalism'], src: [OS(10), OS(9)] });

  H.ev({ id: 'ev-second-bank', u: 4, t: ['4.3', '4.8'], sk: ['cause', 'cc'], type: 'institution', name: 'Second Bank of the United States', date: '1816-1836', y: 1816, y2: 1836,
    def: 'A federally chartered national bank, partly owned by the government, created in 1816 for twenty years to stabilize the currency and handle federal funds.',
    ctx: 'After the First Bank\'s charter expired in 1811, state banks issued notes freely and wartime finance became chaotic.',
    sig: 'Its policies contributed to the Panic of 1819, its constitutionality was upheld in McCulloch v. Maryland, and it became the target of Jackson\'s Bank War.',
    causes: 'Postwar financial disorder and Clay\'s and Calhoun\'s nationalist program.',
    effects: 'Jackson vetoed its recharter in 1832 and removed federal deposits; its federal charter ended in 1836.',
    th: ['WXT', 'PCE'], rel: ['ev-mcculloch-v-maryland', 'ev-bank-war', 'ev-panic-of-1819', 'ev-american-system'],
    use: 'Use to trace continuity and change in debates over federal economic power from Hamilton\'s First Bank through Jackson\'s veto.',
    essays: ['federal role in the economy', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-mcculloch-v-maryland', u: 4, t: ['4.3'], sk: ['cause'], type: 'court', name: 'McCulloch v. Maryland', date: '1819', y: 1819,
    def: 'Supreme Court ruling that Congress had implied power to charter a national bank under the necessary and proper clause and that a state could not tax a federal institution.',
    ctx: 'Maryland taxed the Baltimore branch of the Second Bank, which many blamed for the Panic of 1819.',
    sig: 'Marshall\'s broad reading of implied powers and federal supremacy (a state tax power could destroy a federal institution) became a cornerstone of national authority.',
    causes: 'State resentment of the Second Bank and the 1819 depression.',
    effects: 'Strengthened federal power over the states; states\' rights advocates in the South attacked the ruling, foreshadowing later nullification arguments.',
    th: ['PCE'], rel: ['ev-second-bank', 'ev-john-marshall', 'ev-panic-of-1819'],
    use: 'Use as specific evidence that the federal government (through the courts) gained power over the states after 1815, contrasted with Jackson\'s later veto of the same bank.',
    essays: ['federal power vs states', 'Marshall Court'], src: [NARA('mcculloch-v-maryland', 'McCulloch v. Maryland (1819)'), OYEZ('17us316', 'McCulloch v. Maryland')] });

  H.ev({ id: 'ev-gibbons-v-ogden', u: 4, t: ['4.3', '4.5'], sk: ['cause'], type: 'court', name: 'Gibbons v. Ogden', date: '1824', y: 1824,
    def: 'Supreme Court ruling that Congress\'s power to regulate interstate commerce included navigation, striking down a New York steamboat monopoly.',
    ctx: 'New York had granted a monopoly on steamboat traffic in its waters, raising prices and blocking competition as steam navigation spread.',
    sig: 'It broadly defined interstate commerce and opened waterways to competition, encouraging a national market.',
    causes: 'Rapid growth of steamboat transportation and conflicting state and federal licenses.',
    effects: 'Lower fares and more steamboat service; became the basis for later federal regulation of interstate commerce.',
    th: ['WXT', 'PCE'], rel: ['ev-john-marshall', 'ev-steamboat'],
    use: 'Use to connect Marshall Court decisions to the Market Revolution: national law cleared the way for interstate trade.',
    essays: ['market revolution and government', 'federal power vs states'], src: [NARA('gibbons-v-ogden', 'Gibbons v. Ogden (1824)'), OYEZ('22us1', 'Gibbons v. Ogden')] });

  H.ev({ id: 'ev-era-of-good-feelings', u: 4, t: ['4.3'], sk: ['cc'], type: 'idea', name: 'Era of Good Feelings', date: '1815-1825', y: 1817, y2: 1825,
    def: 'Label for the presidency of James Monroe (1817-1825), when the Federalist Party collapsed and the Democratic-Republicans faced little organized national opposition.',
    ctx: 'The Federalists were discredited by the Hartford Convention and by the war\'s patriotic ending; a Boston newspaper popularized the phrase during Monroe\'s 1817 tour.',
    sig: 'The label hides real sectional conflict (the Panic of 1819 and the Missouri crisis) and the splitting of the Republicans into factions by 1824.',
    causes: 'Postwar nationalism and the decline of the Federalists.',
    effects: 'One-party rule broke apart in the 1824 election, leading to the second party system of Democrats and Whigs.',
    th: ['PCE', 'NAT'], rel: ['ev-hartford-convention', 'ev-missouri-compromise', 'ev-panic-of-1819', 'ev-corrupt-bargain'],
    use: 'Use to show complexity: national unity at the party level coexisted with growing sectional tension, a strong qualification in CCOT essays.',
    essays: ['nationalism vs sectionalism', 'party systems'], src: [OS(8)] });

  H.ev({ id: 'ev-panic-of-1819', u: 4, t: ['4.3', '4.5'], sk: ['cause'], type: 'economic', name: 'Panic of 1819', date: '1819', y: 1819,
    def: 'The first major financial panic and depression in U.S. history, marked by bank failures, foreclosures and unemployment.',
    ctx: 'Land speculation in the West, loose lending by state banks, and falling European demand for American farm goods followed the war; the Second Bank then tightened credit.',
    sig: 'It made many farmers and workers distrust banks, especially the national bank, feeding the later Jacksonian movement.',
    causes: 'Speculation, contraction of credit by the Second Bank, and falling crop prices.',
    effects: 'Hostility to the Second Bank, demands for debt relief and state laws protecting debtors, support for protective tariffs in some regions.',
    th: ['WXT', 'PCE'], rel: ['ev-second-bank', 'ev-mcculloch-v-maryland', 'ev-panic-of-1837'],
    use: 'Use as evidence that the Market Revolution brought boom-and-bust cycles and as a long-term cause of Jacksonian hostility to the Bank.',
    essays: ['market revolution effects', 'Jacksonian democracy'], src: [OS(9)] });

  H.ev({ id: 'ev-missouri-compromise', u: 4, t: ['4.3', '4.13'], sk: ['cause', 'cc'], type: 'law', name: 'Missouri Compromise', date: '1820', y: 1820,
    def: 'Agreement admitting Missouri as a slave state and Maine as a free state, and banning slavery in the rest of the Louisiana Purchase north of 36 degrees 30 minutes latitude.',
    ctx: 'Representative James Tallmadge proposed gradual emancipation in Missouri (1819), threatening the balance of free and slave states in the Senate.',
    sig: 'It kept the sectional balance for a generation but revealed how expansion could split the Union over slavery; Jefferson called the crisis a "fire bell in the night" (letter to John Holmes, 1820).',
    causes: 'Westward expansion into the Louisiana Purchase and the equal number of free and slave states.',
    effects: 'Temporarily settled the issue; the 36-30 line was later overturned by the Kansas-Nebraska Act (1854) and ruled unconstitutional in Dred Scott (1857).',
    th: ['PCE', 'GEO', 'SOC'], rel: ['ev-louisiana-purchase', 'ev-era-of-good-feelings', 'ev-cotton-kingdom'],
    use: 'Use as a turning point in sectionalism and connect forward to Period 5 compromises (1850, 1854) in causation or CCOT essays.',
    essays: ['sectionalism and slavery', 'causes of the Civil War'], src: [NARA('missouri-compromise', 'Missouri Compromise (1820)'), OS(8)] });

  H.ev({ id: 'ev-tariff-of-abominations', u: 4, t: ['4.3', '4.8'], sk: ['cause'], type: 'law', name: 'Tariff of 1828 ("Tariff of Abominations")', date: '1828', y: 1828,
    def: 'A high protective tariff on imported manufactured goods and raw materials that Southern critics labeled the "Tariff of Abominations."',
    ctx: 'Northern manufacturers wanted protection, while Southern planters, who sold cotton abroad and bought manufactured goods, saw tariffs as a tax on their region.',
    sig: 'It sparked John C. Calhoun\'s anonymous South Carolina Exposition and Protest, the theoretical basis for nullification.',
    causes: 'Protectionist pressure from the Northeast and West and political maneuvering before the 1828 election.',
    effects: 'Southern outrage and, after the Tariff of 1832 gave little relief, the Nullification Crisis.',
    th: ['WXT', 'PCE'], rel: ['ev-nullification-crisis', 'ev-american-system'],
    use: 'Use to show that economic differences between regions drove political conflict over federal power before slavery became the central issue.',
    essays: ['sectionalism', 'states rights'], src: [OS(10)] });

  H.ev({ id: 'ev-nullification-crisis', u: 4, t: ['4.3', '4.8'], sk: ['cause', 'cc'], type: 'event', name: 'Nullification Crisis', date: '1832-1833', y: 1832, y2: 1833,
    def: 'South Carolina declared the tariffs of 1828 and 1832 void within the state; Jackson denounced nullification, Congress passed the Force Bill and Clay\'s Compromise Tariff, and the state backed down.',
    ctx: 'Calhoun, Jackson\'s vice president, argued that a state could nullify an unconstitutional federal law, building on the Virginia and Kentucky Resolutions; the Webster-Hayne debate (1830) aired the issue in the Senate.',
    sig: 'The most serious challenge to federal authority before secession; it showed Jackson defending the Union even while favoring limited government.',
    causes: 'Protective tariffs, South Carolina\'s economic decline, and fear that a strong federal government might one day act against slavery.',
    effects: 'Compromise Tariff of 1833 lowered rates gradually; Calhoun resigned the vice presidency; states\' rights theory remained available for later secessionists.',
    th: ['PCE'], rel: ['ev-tariff-of-abominations', 'ev-andrew-jackson'],
    use: 'Use as evidence of continuity in states\' rights arguments from the Kentucky Resolutions (1798) to secession (1860-1861), or to qualify claims that Jackson always opposed federal power.',
    essays: ['states rights', 'federal power vs states', 'causes of the Civil War'], src: [OS(10)] });

  // ---------- 4.4 America on the world stage ----------
  H.ev({ id: 'ev-war-of-1812', u: 4, t: ['4.4'], sk: ['cause', 'cc'], type: 'war', name: 'War of 1812', date: '1812-1815', y: 1812, y2: 1815,
    def: 'War between the United States and Great Britain over neutral rights, impressment, and British support for Native resistance in the Northwest; it ended in a draw.',
    ctx: '"War Hawks" such as Henry Clay and John C. Calhoun pushed for war; New England Federalists opposed it. American invasions of Canada failed and the British burned Washington in 1814.',
    sig: 'Though militarily inconclusive, it boosted nationalism, destroyed the Federalists, and broke Native resistance east of the Mississippi.',
    causes: 'Impressment, trade restrictions, British aid to Tecumseh\'s confederacy, and western desire for land.',
    effects: 'Treaty of Ghent (1814) restored prewar borders; surge of nationalism and domestic manufacturing; Andrew Jackson became a national hero.',
    th: ['WOR', 'NAT', 'PCE'], rel: ['ev-embargo-act', 'ev-treaty-of-ghent', 'ev-tecumseh', 'ev-hartford-convention'],
    use: 'Use as a turning point toward nationalism and economic independence, or as evidence of regional conflict over foreign policy.',
    essays: ['nationalism after 1815', 'foreign policy 1800-1848'], src: [OS(8)] });

  H.ev({ id: 'ev-treaty-of-ghent', u: 4, t: ['4.4'], sk: ['cause'], type: 'diplomacy', name: 'Treaty of Ghent and Battle of New Orleans', date: '1814-1815', y: 1814, y2: 1815,
    def: 'The treaty signed in December 1814 ended the War of 1812 on prewar terms; news traveled slowly, and Jackson\'s victory at New Orleans came in January 1815, after signing.',
    ctx: 'Both sides were war-weary; Britain had just finished fighting Napoleon and wanted peace.',
    sig: 'The treaty resolved none of the original grievances, yet the timing of New Orleans let Americans see the war as a victory.',
    causes: 'Military stalemate and British war-weariness.',
    effects: 'Postwar agreements such as the Rush-Bagot Agreement (1817) and the Convention of 1818 improved Anglo-American relations; Jackson\'s fame launched his political career.',
    th: ['WOR', 'NAT'], rel: ['ev-war-of-1812', 'ev-andrew-jackson'],
    use: 'Use to explain why the war fed nationalism despite a stalemate and to connect it to Jackson\'s rise.',
    essays: ['nationalism after 1815'], src: [OS(8)] });

  H.ev({ id: 'ev-hartford-convention', u: 4, t: ['4.3', '4.4'], sk: ['cause'], type: 'event', name: 'Hartford Convention', date: '1814-1815', y: 1814, y2: 1815,
    def: 'A meeting of New England Federalists who opposed the War of 1812 and proposed constitutional amendments to limit Southern and Western power, such as ending the three-fifths clause\'s effect on representation.',
    ctx: 'New England\'s trade suffered from the embargo and the war; some delegates hinted at secession, though moderates prevailed.',
    sig: 'Its demands arrived in Washington just as news of victory and peace did, making Federalists look disloyal.',
    causes: 'Opposition to the war and the economic damage of trade restrictions.',
    effects: 'Collapse of the Federalist Party and the one-party Era of Good Feelings.',
    th: ['PCE'], rel: ['ev-war-of-1812', 'ev-era-of-good-feelings', 'ev-embargo-act'],
    use: 'Use as evidence that states\' rights and secession talk was not only Southern, a useful complexity point in essays on sectionalism.',
    essays: ['states rights', 'party systems'], src: [OS(8)] });

  H.ev({ id: 'ev-tecumseh', u: 4, t: ['4.4'], sk: ['cause'], type: 'person', name: 'Tecumseh and the pan-Indian confederacy', date: '1805-1813', y: 1811,
    def: 'Shawnee leader who, with his brother Tenskwatawa (the Prophet), built a multi-tribal confederacy to resist American expansion in the Old Northwest.',
    ctx: 'Land cessions forced by treaties such as the Treaty of Fort Wayne (1809) and the pressure of settlers moving into Indiana and Ohio.',
    sig: 'The largest Native resistance movement of the era; its defeat opened the Northwest to settlement.',
    causes: 'Land loss, Tenskwatawa\'s religious revival urging rejection of American ways, and British support.',
    effects: 'Harrison\'s forces destroyed Prophetstown at Tippecanoe (1811); Tecumseh allied with Britain and was killed at the Battle of the Thames (1813).',
    th: ['MIG', 'GEO', 'WOR'], rel: ['ev-war-of-1812', 'ev-indian-removal-act'],
    use: 'Use as evidence of American Indian resistance and cross-tribal alliances, comparing it with Pontiac\'s War (1763) for continuity in Native responses to expansion.',
    essays: ['American Indian resistance', 'westward expansion'], src: [OS(8)] });

  H.ev({ id: 'ev-adams-onis-treaty', u: 4, t: ['4.4'], sk: ['cause'], type: 'diplomacy', name: 'Adams-Onis Treaty', date: '1819', y: 1819,
    def: 'Treaty in which Spain ceded Florida to the United States and set the western boundary of the Louisiana Purchase, with Spain giving up claims to the Pacific Northwest.',
    ctx: 'Andrew Jackson\'s 1818 invasion of Spanish Florida during the First Seminole War showed Spain could not defend the region; Secretary of State John Quincy Adams negotiated.',
    sig: 'A major diplomatic success that extended U.S. claims to the Pacific and removed a foreign base on the southern border.',
    causes: 'Seminole raids, refuge for escaped enslaved people in Florida, and Spain\'s weakening empire.',
    effects: 'Florida became U.S. territory (ratified 1821); strengthened later American claims to Oregon.',
    th: ['WOR', 'GEO'], rel: ['ev-monroe-doctrine'],
    use: 'Use as evidence of expansion through diplomacy backed by military pressure, linking to Manifest Destiny in Period 5.',
    essays: ['foreign policy 1800-1848', 'westward expansion'], src: [OS(8)] });

  H.ev({ id: 'ev-monroe-doctrine', u: 4, t: ['4.4'], sk: ['cc', 'cause'], type: 'source', name: 'Monroe Doctrine', date: '1823', y: 1823,
    def: 'Statement in President Monroe\'s 1823 annual message, largely drafted by John Quincy Adams, warning European powers against new colonization in the Americas and promising U.S. non-interference in European affairs.',
    ctx: 'Latin American colonies had won independence from Spain, and Americans feared European monarchies might help Spain retake them; Britain proposed a joint statement, which Adams rejected.',
    sig: 'It asserted an American sphere of influence; at first the U.S. lacked power to enforce it, and the British navy did more to keep Europe out.',
    causes: 'Latin American independence movements, Russian claims on the Pacific coast, and growing American nationalism.',
    effects: 'Became a foundation of U.S. foreign policy, later expanded by the Roosevelt Corollary (1904).',
    th: ['WOR', 'NAT'], rel: ['ev-adams-onis-treaty'],
    use: 'Use for continuity and change in foreign policy: from a defensive declaration (1823) to a justification for intervention in Latin America (1900s).',
    essays: ['foreign policy 1800-1848', 'America in the world over time'], src: [NARA('monroe-doctrine', 'Monroe Doctrine (1823)'), OS(8)] });

  // ---------- 4.5 Market Revolution: industrialization ----------
  H.ev({ id: 'ev-market-revolution', u: 4, t: ['4.5', '4.6'], sk: ['cause', 'cc'], type: 'economic', name: 'Market Revolution', date: 'c. 1815-1850', y: 1815, y2: 1850,
    def: 'The shift from local, household-based production toward regional and national markets, driven by new transportation, manufacturing, banking and commercial agriculture.',
    ctx: 'Population growth, westward migration, government support (tariffs, charters, roads and canals) and new technology such as the steamboat, canal, railroad and telegraph.',
    sig: 'It reshaped work, family life, regional economies and politics, binding the North and West more closely while tying the South to cotton exports.',
    causes: 'Transportation improvements, mechanization, available capital, and state and federal promotion.',
    effects: 'Factory wage labor, urban growth, a new middle class, regional specialization (Northern manufacturing, Western grain, Southern cotton), and boom-and-bust cycles.',
    th: ['WXT', 'GEO', 'SOC'], rel: ['ev-erie-canal', 'ev-lowell-system', 'ev-steamboat', 'ev-railroads', 'ev-cotton-gin'],
    use: 'Use as an umbrella development and support it with specific evidence (Erie Canal, Lowell mills, steel plow) in causation or CCOT essays on the economy, 1800-1848.',
    essays: ['market revolution effects', 'regional economies'], src: [OS(9)] });

  H.ev({ id: 'ev-cotton-gin', u: 4, t: ['4.5', '4.13'], sk: ['cause'], type: 'economic', name: 'Cotton gin and interchangeable parts (Eli Whitney)', date: '1793', y: 1793,
    def: 'Eli Whitney\'s cotton gin quickly separated seeds from short-staple cotton; Whitney also promoted interchangeable parts for manufacturing muskets.',
    ctx: 'British textile mills created huge demand for raw cotton, but cleaning short-staple cotton by hand was slow.',
    sig: 'It made short-staple cotton profitable across the Deep South and revived and expanded slavery instead of letting it decline.',
    causes: 'Industrial demand for cotton and the search for a new cash crop.',
    effects: 'Spread of cotton and slavery into the Deep South, growth of the domestic slave trade, and Northern textile manufacturing using Southern cotton.',
    th: ['WXT', 'SOC', 'GEO'], rel: ['ev-cotton-kingdom', 'ev-domestic-slave-trade', 'ev-lowell-system'],
    use: 'Use as a cause of slavery\'s expansion and of economic links between Northern mills and Southern plantations, an unintended consequence of technology.',
    essays: ['expansion of slavery', 'market revolution effects'], src: [OS(12), OS(9)] });

  H.ev({ id: 'ev-lowell-system', u: 4, t: ['4.5', '4.6'], sk: ['cause', 'comp'], type: 'economic', name: 'Lowell system and early textile mills', date: '1813-1840s', y: 1823,
    def: 'Integrated textile factories built by Boston investors (the Boston Associates) at Waltham and Lowell, Massachusetts, which hired young unmarried New England farm women and housed them in supervised boardinghouses.',
    ctx: 'Samuel Slater had brought British spinning technology to Rhode Island in 1790; the embargo and the War of 1812 encouraged domestic manufacturing.',
    sig: 'An early model of the factory system and wage labor; the mill workers organized some of the first strikes by women in the 1830s.',
    causes: 'Capital from merchants, water power, protective tariffs and Southern cotton.',
    effects: 'Growth of factory towns; by the 1840s wage cuts and speed-ups led mills to replace Yankee women with Irish immigrants.',
    th: ['WXT', 'SOC'], rel: ['ev-market-revolution', 'ev-cotton-gin', 'ev-irish-german-immigration', 'ev-early-labor'],
    use: 'Use as evidence of changing work and gender roles, and of labor conflict caused by industrialization.',
    essays: ['market revolution effects', 'women and work'], src: [OS(9)] });

  H.ev({ id: 'ev-erie-canal', u: 4, t: ['4.5'], sk: ['cause'], type: 'economic', name: 'Erie Canal', date: '1817-1825', y: 1817, y2: 1825,
    def: 'A state-funded canal of about 363 miles across New York connecting the Hudson River at Albany to Lake Erie at Buffalo, completed in 1825.',
    ctx: 'Governor DeWitt Clinton pushed the project after the federal government declined to fund it.',
    sig: 'It sharply cut shipping costs between the Great Lakes and the Atlantic, made New York City the nation\'s leading port, and tied the Old Northwest to the Northeast.',
    causes: 'The need to move Western farm goods east and New York\'s competition with other ports.',
    effects: 'A canal-building boom in other states; growth of cities such as Buffalo and Rochester; Northern and Western economic links that later mattered politically.',
    th: ['WXT', 'GEO'], rel: ['ev-market-revolution', 'ev-american-system', 'ev-second-great-awakening'],
    use: 'Use as specific evidence of transportation\'s role in the Market Revolution and of the North-West economic alliance.',
    essays: ['market revolution effects', 'regional economies'], src: [OS(9)] });

  H.ev({ id: 'ev-steamboat', u: 4, t: ['4.5'], sk: ['cause'], type: 'economic', name: 'Steamboats', date: '1807 onward', y: 1807,
    def: 'Steam-powered boats, made commercially practical by Robert Fulton\'s Clermont on the Hudson in 1807, that could travel upstream against the current.',
    ctx: 'Western farmers depended on rivers, especially the Mississippi and Ohio, to get crops to market.',
    sig: 'Made two-way river trade practical and helped New Orleans and river towns grow.',
    causes: 'Advances in steam engine technology and demand for river transport.',
    effects: 'Cheaper shipping on Western rivers; legal battles over monopolies resolved in Gibbons v. Ogden (1824).',
    th: ['WXT', 'GEO'], rel: ['ev-gibbons-v-ogden', 'ev-market-revolution'],
    use: 'Use with Gibbons v. Ogden to show how technology and law together created a national market.',
    essays: ['market revolution effects'], src: [OS(9)] });

  H.ev({ id: 'ev-railroads', u: 4, t: ['4.5'], sk: ['cause', 'cc'], type: 'economic', name: 'Early railroads and the telegraph', date: '1830s-1840s', y: 1830,
    def: 'Steam railroads, beginning with lines such as the Baltimore and Ohio (chartered 1827), spread rapidly in the Northeast in the 1830s and 1840s; Samuel Morse\'s telegraph line between Washington and Baltimore (1844) began instant long-distance communication.',
    ctx: 'Cities and states competed for trade; railroads could run year-round and go where canals could not.',
    sig: 'By the 1850s railroads overtook canals and further linked the North and West, with far less mileage in the South.',
    causes: 'Competition among port cities, British technology, and state and private investment.',
    effects: 'Faster travel, new towns, telegraph lines strung along rail routes, faster price information and news, and a growing gap in transportation infrastructure between the North and South.',
    th: ['WXT', 'GEO'], rel: ['ev-market-revolution'],
    use: 'Use as evidence of regional difference: the North built a dense rail network while the South relied on rivers, which mattered in the Civil War.',
    essays: ['regional economies', 'market revolution effects'], src: [OS(9)] });

  H.ev({ id: 'ev-farm-machines', u: 4, t: ['4.5'], sk: ['cause'], type: 'economic', name: 'Steel plow and mechanical reaper', date: '1830s', y: 1837,
    def: 'John Deere\'s steel plow (1837) cut the tough prairie soil, and Cyrus McCormick\'s mechanical reaper (patented 1834) harvested grain far faster than by hand.',
    ctx: 'Settlers moving into the Midwest faced heavy prairie sod and a shortage of farm labor.',
    sig: 'Turned the Midwest into a commercial grain region selling surpluses to Eastern cities and abroad.',
    causes: 'Westward migration and labor scarcity on large farms.',
    effects: 'Commercial agriculture, larger farms, and stronger economic ties between the Midwest and the Northeast.',
    th: ['WXT', 'GEO'], rel: ['ev-market-revolution'],
    use: 'Use to show that the Market Revolution changed agriculture as well as manufacturing, especially in the West.',
    essays: ['regional economies'], src: [OS(9)] });

  // ---------- 4.6 Market Revolution: society and culture ----------
  H.ev({ id: 'ev-irish-german-immigration', u: 4, t: ['4.6'], sk: ['cause', 'comp'], type: 'social', name: 'Irish and German immigration', date: '1830s-1850s', y: 1845, y2: 1855,
    def: 'Large waves of immigrants, especially Irish fleeing poverty and the potato famine (1845-1849) and Germans fleeing economic hardship and the failed revolutions of 1848.',
    ctx: 'Cheaper transatlantic travel and demand for labor in Northern cities, canals, railroads and factories.',
    sig: 'Changed the ethnic and religious makeup of Northern cities, with large Catholic populations, and drew immigrants into politics, often as Democrats.',
    causes: 'Famine, land shortages and political upheaval in Europe; jobs in the United States.',
    effects: 'Irish immigrants concentrated in Eastern cities in low-wage jobs; many Germans settled as farmers and artisans in the Midwest; nativist backlash.',
    th: ['MIG', 'SOC', 'ARC'], rel: ['ev-nativism', 'ev-lowell-system'],
    use: 'Use to compare Irish and German settlement patterns, or as a cause of nativism and of the labor supply behind Northern industry.',
    essays: ['immigration', 'market revolution effects'], src: [OS(9)] });

  H.ev({ id: 'ev-nativism', u: 4, t: ['4.6'], sk: ['cause', 'cc'], type: 'movement', name: 'Nativism', date: '1830s-1850s', y: 1834, y2: 1856,
    def: 'Hostility toward immigrants, especially Irish Catholics, among native-born Protestant Americans who feared job competition and Catholic influence.',
    ctx: 'Rising immigration in the 1830s and 1840s; anti-Catholic writing and violence, such as the burning of a Charlestown, Massachusetts, convent (1834) and the Philadelphia riots of 1844.',
    sig: 'Led in the 1850s to the American (Know-Nothing) Party and set a pattern of anti-immigrant politics seen again in later periods.',
    causes: 'Immigration, religious prejudice and economic competition.',
    effects: 'Ethnic conflict in cities; anti-immigrant political organizing.',
    th: ['NAT', 'MIG'], rel: ['ev-irish-german-immigration'],
    use: 'Use for continuity: compare 1840s nativism with the Chinese Exclusion Act (1882) or the quotas of the 1920s.',
    essays: ['immigration', 'national identity'], src: [OS(9)] });

  H.ev({ id: 'ev-cult-of-domesticity', u: 4, t: ['4.6', '4.11'], sk: ['cause', 'cc'], type: 'idea', name: 'Cult of domesticity (separate spheres)', date: '1820s-1850s', y: 1830,
    def: 'A middle-class ideal holding that women belonged in the private sphere of home and family as moral guardians, while men worked in the public sphere of business and politics.',
    ctx: 'The Market Revolution moved paid work out of the home for many middle-class families, separating workplace and household.',
    sig: 'It limited women\'s roles but also gave them a moral basis to enter reform movements such as temperance and abolition.',
    causes: 'Industrialization, the growth of the middle class, and evangelical religion.',
    effects: 'Women\'s reform activism; tension between the ideal and the realities of working-class, enslaved and immigrant women.',
    th: ['SOC', 'ARC'], rel: ['ev-seneca-falls', 'ev-temperance', 'ev-market-revolution'],
    use: 'Use to explain how economic change reshaped gender roles and why women became central to antebellum reform.',
    essays: ['women in the early republic', 'market revolution effects'], src: [OS(9), OS(13)] });

  H.ev({ id: 'ev-early-labor', u: 4, t: ['4.6'], sk: ['cause'], type: 'court', name: 'Early labor organizing and Commonwealth v. Hunt', date: '1830s-1842', y: 1842,
    def: 'Workers formed early unions and workingmen\'s parties seeking a ten-hour day and better wages; in Commonwealth v. Hunt (1842) the Massachusetts high court ruled that unions were not illegal conspiracies.',
    ctx: 'Factory work and the decline of the artisan system turned many skilled craftsmen into wage workers.',
    sig: 'It gave unions a legal footing, though the labor movement stayed weak and was hurt by depressions such as the Panic of 1837.',
    causes: 'Wage cuts, long hours and loss of artisan independence.',
    effects: 'Some states adopted ten-hour laws; organized labor grew slowly until after the Civil War.',
    th: ['WXT', 'SOC'], rel: ['ev-lowell-system', 'ev-panic-of-1837'],
    use: 'Use as evidence that industrialization produced conflict between workers and employers, connecting forward to Gilded Age labor unions.',
    essays: ['labor and industrialization'], src: [OS(9), { t: 'Commonwealth v. Hunt, 45 Mass. 111 (1842), Massachusetts Supreme Judicial Court' }] });

  // ---------- 4.7 Expanding democracy ----------
  H.ev({ id: 'ev-white-male-suffrage', u: 4, t: ['4.7'], sk: ['cc', 'comp'], type: 'reform', name: 'Expansion of white male suffrage', date: '1810s-1840s', y: 1821,
    def: 'Most states dropped property qualifications for voting by white men, while many restricted or eliminated voting by free Black men and kept women from voting.',
    ctx: 'New Western states entered with broad suffrage, and older states rewrote constitutions (for example, New York in 1821 removed property requirements for white men but kept a high one for Black men).',
    sig: 'Created a mass electorate and a new style of popular politics, but democracy was defined by race and gender.',
    causes: 'Western egalitarianism, the Market Revolution, and competition among parties for voters.',
    effects: 'Higher turnout, party conventions, popular campaigning, and the election of Jackson; Pennsylvania disfranchised Black men in 1838.',
    th: ['PCE', 'NAT', 'SOC'], rel: ['ev-election-of-1828', 'ev-whig-party', 'ev-free-black-communities'],
    use: 'Use to argue that democracy both expanded and contracted in this period, the key complexity point in essays on political participation.',
    essays: ['political participation', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-corrupt-bargain', u: 4, t: ['4.7'], sk: ['cause'], type: 'event', name: 'Election of 1824 and the "corrupt bargain"', date: '1824-1825', y: 1824,
    def: 'Andrew Jackson won the most popular and electoral votes but no majority; the House chose John Quincy Adams, who then named Henry Clay secretary of state.',
    ctx: 'The Democratic-Republicans split into factions; four candidates ran, all claiming the party label.',
    sig: 'Jackson\'s supporters charged a "corrupt bargain" and organized for 1828, beginning the second party system.',
    causes: 'Collapse of one-party politics and regional candidates.',
    effects: 'Adams\'s nationalist program was blocked; Jacksonian Democrats organized nationally under Martin Van Buren.',
    th: ['PCE'], rel: ['ev-election-of-1828', 'ev-era-of-good-feelings'],
    use: 'Use as a short-term cause of Jacksonian Democracy and the rise of mass parties.',
    essays: ['party systems', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-election-of-1828', u: 4, t: ['4.7'], sk: ['cause', 'cc'], type: 'event', name: 'Election of 1828', date: '1828', y: 1828,
    def: 'Andrew Jackson defeated John Quincy Adams in a bitter campaign marked by mass rallies, partisan newspapers and personal attacks.',
    ctx: 'Expanded suffrage and the anger over 1824 created a new popular style of politics organized by Martin Van Buren.',
    sig: 'Often seen as the start of the era of the "common man," with Jackson presented as a self-made Westerner against Eastern elites.',
    causes: 'The corrupt bargain charge, expanded suffrage and party organizing.',
    effects: 'Jackson\'s presidency, the spoils system, and the formation of the Democratic Party; opponents later formed the Whigs.',
    th: ['PCE', 'NAT'], rel: ['ev-corrupt-bargain', 'ev-andrew-jackson', 'ev-white-male-suffrage', 'ev-spoils-system'],
    use: 'Use as evidence of change in political participation and campaign style compared with the deferential politics of the 1790s.',
    essays: ['political participation', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-whig-party', u: 4, t: ['4.7', '4.8'], sk: ['comp'], type: 'institution', name: 'Whig Party and the second party system', date: '1834-1854', y: 1834, y2: 1854,
    def: 'The party formed in the 1830s by opponents of Jackson, led by Henry Clay and Daniel Webster, which favored the American System, a strong Congress and moral reform.',
    ctx: 'Opposition to Jackson\'s Bank War and use of executive power; the name recalled British opponents of royal power.',
    sig: 'With the Democrats it formed the second party system, which had strong support in every region and helped hold the Union together until it broke down over slavery in the 1850s.',
    causes: 'Reaction against "King Andrew" and support for government-led economic development.',
    effects: 'Won the presidency in 1840 with William Henry Harrison using "log cabin" campaign methods; split over slavery and collapsed after 1852.',
    th: ['PCE'], rel: ['ev-american-system', 'ev-bank-war', 'ev-andrew-jackson'],
    use: 'Use to compare Democrats and Whigs on the role of government, the economy and reform.',
    essays: ['party systems', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-spoils-system', u: 4, t: ['4.7', '4.8'], sk: ['cc'], type: 'idea', name: 'Spoils system (rotation in office)', date: '1829 onward', y: 1829,
    def: 'The practice of rewarding party supporters with government jobs; Jackson defended rotation in office as democratic, saying ordinary citizens could do government work.',
    ctx: 'Jackson saw long-serving officials as an entrenched elite; Senator William Marcy later defended the practice as the victors\' right to the spoils.',
    sig: 'Strengthened party organizations and loyalty but encouraged corruption and incompetence.',
    causes: 'Jackson\'s democratic ideology and the needs of mass parties.',
    effects: 'Patronage dominated federal hiring until civil service reform (Pendleton Act, 1883).',
    th: ['PCE'], rel: ['ev-election-of-1828', 'ev-andrew-jackson'],
    use: 'Use for CCOT linking Jacksonian patronage to Gilded Age civil service reform.',
    essays: ['Jacksonian democracy', 'political participation'], src: [OS(10)] });

  // ---------- 4.8 Jackson and federal power ----------
  H.ev({ id: 'ev-andrew-jackson', u: 4, t: ['4.7', '4.8'], sk: ['cc', 'comp'], type: 'person', name: 'Andrew Jackson', date: 'President 1829-1837', y: 1829, y2: 1837,
    def: 'Seventh president, a Tennessee planter, slaveholder and War of 1812 hero, who claimed to represent the common man against privileged elites.',
    ctx: 'Rose from the Battle of New Orleans and the 1824 controversy; his supporters built the Democratic Party.',
    sig: 'He expanded presidential power through vetoes and direct appeals to voters while opposing the national bank and federal internal improvements.',
    causes: 'Expanded suffrage, Western growth and resentment of Eastern economic power.',
    effects: 'Bank War, Indian removal, the Nullification Crisis, the spoils system and the rise of the Whig opposition.',
    th: ['PCE', 'NAT'], rel: ['ev-bank-war', 'ev-indian-removal-act', 'ev-nullification-crisis', 'ev-election-of-1828'],
    use: 'Use to argue whether Jackson expanded democracy or executive power; strong essays note that both were true and that his democracy excluded Native Americans, Black Americans and women.',
    essays: ['Jacksonian democracy', 'presidential power'], src: [OS(10)] });

  H.ev({ id: 'ev-bank-war', u: 4, t: ['4.8'], sk: ['cause'], type: 'event', name: 'Bank War', date: '1832-1836', y: 1832, y2: 1836,
    def: 'Jackson\'s campaign against the Second Bank of the United States: he vetoed its recharter in 1832 and then moved federal deposits to state "pet banks."',
    ctx: 'Clay and bank president Nicholas Biddle pushed early recharter to make it an election issue; Jackson saw the bank as an unconstitutional monopoly serving the wealthy.',
    sig: 'His veto message framed the conflict as the people against privilege, and Jackson won reelection in 1832.',
    causes: 'Distrust of banks after 1819, Jackson\'s strict construction and political strategy.',
    effects: 'Loose lending by state banks, inflation and speculation, the Specie Circular (1836), and the Panic of 1837; opponents formed the Whig Party.',
    th: ['PCE', 'WXT'], rel: ['ev-second-bank', 'ev-panic-of-1837', 'ev-andrew-jackson', 'ev-whig-party'],
    use: 'Use as evidence of debate over federal power in the economy and of Jackson\'s expansion of presidential power through the veto.',
    essays: ['federal role in the economy', 'Jacksonian democracy'], src: [OS(10)] });

  H.ev({ id: 'ev-panic-of-1837', u: 4, t: ['4.8'], sk: ['cause'], type: 'economic', name: 'Panic of 1837', date: '1837', y: 1837,
    def: 'A financial crisis followed by a depression lasting into the early 1840s, with bank failures, unemployment and falling prices.',
    ctx: 'Speculation fueled by state bank lending after the Bank War, Jackson\'s Specie Circular requiring gold or silver for public land, and a British credit contraction.',
    sig: 'It damaged Martin Van Buren\'s presidency and helped the Whigs win in 1840.',
    causes: 'Speculation, the Specie Circular, and international financial pressures.',
    effects: 'Van Buren\'s Independent Treasury; weakened labor unions; Whig victory in 1840.',
    th: ['WXT', 'PCE'], rel: ['ev-bank-war', 'ev-panic-of-1819', 'ev-early-labor'],
    use: 'Use as an effect of Jackson\'s bank policy and as an example of the boom-and-bust cycles of the Market Revolution.',
    essays: ['federal role in the economy'], src: [OS(10)] });

  H.ev({ id: 'ev-indian-removal-act', u: 4, t: ['4.8'], sk: ['cause', 'cc'], type: 'law', name: 'Indian Removal Act', date: '1830', y: 1830,
    def: 'Law authorizing the president to negotiate treaties exchanging Native lands east of the Mississippi for lands in the West, mainly in present-day Oklahoma.',
    ctx: 'Southern states, especially Georgia, wanted Cherokee, Creek, Choctaw, Chickasaw and Seminole lands for cotton; gold was found on Cherokee land in 1829.',
    sig: 'It turned removal into federal policy and led to the forced relocation of tens of thousands of Native people.',
    causes: 'Demand for cotton land, Jackson\'s views and state pressure.',
    effects: 'Removal treaties, the Trail of Tears, the Second Seminole War (1835-1842), and the Black Hawk War (1832).',
    th: ['MIG', 'GEO', 'PCE'], rel: ['ev-worcester-v-georgia', 'ev-trail-of-tears', 'ev-andrew-jackson', 'ev-cotton-kingdom'],
    use: 'Use to qualify the claim that the Jacksonian era expanded democracy, and as evidence of the link between cotton expansion and Native dispossession.',
    essays: ['American Indian policy', 'Jacksonian democracy'], src: [NARA('jacksons-message-to-congress-on-indian-removal', 'President Andrew Jackson\'s Message to Congress "On Indian Removal" (1830)'), OS(10)] });

  H.ev({ id: 'ev-worcester-v-georgia', u: 4, t: ['4.8'], sk: ['cause'], type: 'court', name: 'Cherokee Nation v. Georgia and Worcester v. Georgia', date: '1831-1832', y: 1831, y2: 1832,
    def: 'In Cherokee Nation v. Georgia (1831) the Court called the Cherokee a "domestic dependent nation" and declined to hear the case; in Worcester v. Georgia (1832) it ruled that Georgia\'s laws had no force in Cherokee territory.',
    ctx: 'The Cherokee had adopted a written constitution, a syllabary, a newspaper and farming practices, and used the courts to resist Georgia\'s seizure of their land.',
    sig: 'Jackson and Georgia did not enforce Worcester, showing that a court ruling depends on the executive to carry it out.',
    causes: 'Georgia laws extending state authority over Cherokee land after the Indian Removal Act.',
    effects: 'A minority faction signed the Treaty of New Echota (1835); the Cherokee were forcibly removed in 1838-1839.',
    th: ['PCE', 'MIG'], rel: ['ev-indian-removal-act', 'ev-trail-of-tears', 'ev-john-marshall'],
    use: 'Use to show the limits of judicial power and how Native nations used American legal institutions to resist removal.',
    essays: ['American Indian policy', 'federal power vs states'], src: [OYEZ('31us515', 'Worcester v. Georgia'), OYEZ('30us1', 'Cherokee Nation v. Georgia')] });

  H.ev({ id: 'ev-trail-of-tears', u: 4, t: ['4.8'], sk: ['cause'], type: 'event', name: 'Trail of Tears', date: '1838-1839', y: 1838, y2: 1839,
    def: 'The forced removal of the Cherokee by the U.S. Army from the Southeast to Indian Territory; an estimated 4,000 or more died from disease, exposure and hunger.',
    ctx: 'Most Cherokee rejected the Treaty of New Echota, which a small faction signed in 1835; under Van Buren the army rounded people into camps before the march.',
    sig: 'A defining example of the human cost of removal; the Choctaw, Creek, Chickasaw and Seminole also suffered forced relocations in the 1830s.',
    causes: 'The Indian Removal Act, the Treaty of New Echota and Southern demand for land.',
    effects: 'Opened millions of acres to white settlement and cotton slavery; Native nations rebuilt governments in Indian Territory.',
    th: ['MIG', 'GEO', 'SOC'], rel: ['ev-indian-removal-act', 'ev-worcester-v-georgia'],
    use: 'Use as specific evidence of the effects of federal Indian policy in LEQs on westward expansion or American Indian resistance.',
    essays: ['American Indian policy', 'westward expansion'], src: [OS(10), { t: 'Library of Congress Research Guides: Indian Removal Act, Primary Documents in American History', url: 'https://guides.loc.gov/indian-removal-act' }] });

  // ---------- 4.9 American culture ----------
  H.ev({ id: 'ev-transcendentalism', u: 4, t: ['4.9'], sk: ['comp'], type: 'movement', name: 'Transcendentalism', date: '1830s-1850s', y: 1836,
    def: 'A New England intellectual movement led by Ralph Waldo Emerson, Henry David Thoreau and Margaret Fuller that stressed intuition, individualism, nature and self-reliance over tradition and institutions.',
    ctx: 'Influenced by European Romanticism and a reaction against both rationalist religion and the materialism of the Market Revolution.',
    sig: 'Shaped a distinctly American literature and inspired reform, including Thoreau\'s idea of civil disobedience.',
    causes: 'Romanticism, liberal religion in New England, and unease with commercial society.',
    effects: 'Emerson\'s "Nature" (1836), Fuller\'s "Woman in the Nineteenth Century" (1845), Thoreau\'s "Resistance to Civil Government" (1849); Brook Farm community.',
    th: ['ARC', 'NAT'], rel: ['ev-hudson-river-school', 'ev-utopian-communities'],
    use: 'Use as evidence of a distinctly American culture and of how intellectual movements fed reform.',
    essays: ['American culture', 'reform movements'], src: [OS(13)] });

  H.ev({ id: 'ev-hudson-river-school', u: 4, t: ['4.9'], sk: ['comp'], type: 'social', name: 'Hudson River School and American Romanticism', date: '1825-1870s', y: 1836,
    def: 'Landscape painters such as Thomas Cole who portrayed American wilderness as grand and spiritual, alongside writers such as Washington Irving and James Fenimore Cooper who used American settings.',
    ctx: 'After 1815, Americans sought a national culture independent of Europe, while industrialization and settlement were transforming the landscape.',
    sig: 'Defined nature as part of American identity; Cole\'s "The Oxbow" (1836) contrasts wilderness and cultivated land.',
    causes: 'Nationalism, Romanticism and anxiety about rapid change.',
    effects: 'A national artistic tradition; ideas that later fed the conservation movement.',
    th: ['ARC', 'NAT', 'GEO'], rel: ['ev-transcendentalism'],
    use: 'Use as a visual source for national identity; in a DBQ, analyze an image\'s view of progress and nature.',
    essays: ['American culture', 'national identity'], src: [OS(13)] });

  H.ev({ id: 'ev-utopian-communities', u: 4, t: ['4.9', '4.11'], sk: ['comp'], type: 'movement', name: 'Utopian communities', date: '1820s-1840s', y: 1841,
    def: 'Experimental communities that tried to build ideal societies, such as the Shakers, Robert Owen\'s New Harmony (1825), Brook Farm (1841) and the Oneida Community (1848).',
    ctx: 'Religious revival, Romantic idealism and discontent with competition and inequality in the market economy.',
    sig: 'Most were short-lived, but they show how widely Americans questioned the new industrial order and traditional family structures.',
    causes: 'The Second Great Awakening, socialist ideas from Europe and Transcendentalism.',
    effects: 'Few lasting communities; influenced debates over work, property and gender.',
    th: ['ARC', 'SOC'], rel: ['ev-transcendentalism', 'ev-second-great-awakening'],
    use: 'Use as evidence of reactions against the Market Revolution in comparisons of reform strategies.',
    essays: ['reform movements', 'market revolution effects'], src: [OS(13)] });

  // ---------- 4.10 Second Great Awakening ----------
  H.ev({ id: 'ev-second-great-awakening', u: 4, t: ['4.10', '4.11'], sk: ['cause', 'comp'], type: 'movement', name: 'Second Great Awakening', date: 'c. 1800-1840s', y: 1801, y2: 1840,
    def: 'A wave of Protestant revivalism that emphasized personal conversion, free will and the possibility of perfecting oneself and society.',
    ctx: 'Began with frontier camp meetings such as Cane Ridge, Kentucky (1801) and spread through upstate New York and Northern towns in the 1820s-1830s.',
    sig: 'Methodist and Baptist churches grew rapidly, and the belief in human perfectibility drove reform movements such as temperance and abolition.',
    causes: 'Social change from the Market Revolution, westward migration and reaction against rationalism.',
    effects: 'Reform movements, new denominations such as the Latter-day Saints, and expanded public roles for women in churches and benevolent societies.',
    th: ['ARC', 'SOC', 'NAT'], rel: ['ev-charles-finney', 'ev-mormons', 'ev-temperance', 'ev-garrison-liberator'],
    use: 'Use as the main cause of antebellum reform; compare with the First Great Awakening for continuity and change in American religion.',
    essays: ['religion and reform', 'Second Great Awakening'], src: [OS(13)] });

  H.ev({ id: 'ev-charles-finney', u: 4, t: ['4.10'], sk: ['cause'], type: 'person', name: 'Charles Grandison Finney and the burned-over district', date: '1820s-1830s', y: 1830,
    def: 'Revivalist preacher whose emotional meetings, especially in Rochester, New York (1830-1831), urged listeners to choose salvation and work to end sin in society.',
    ctx: 'Upstate New York along the Erie Canal was swept by so many revivals it was called the "burned-over district."',
    sig: 'Linked conversion to social action; many converts joined temperance and antislavery societies.',
    causes: 'Rapid economic change along the canal and middle-class anxiety about social disorder.',
    effects: 'Reform activism and new religious movements in the region.',
    th: ['ARC', 'SOC'], rel: ['ev-second-great-awakening', 'ev-erie-canal'],
    use: 'Use to connect the Market Revolution (Erie Canal), religion and reform in a causation chain.',
    essays: ['religion and reform'], src: [OS(13)] });

  H.ev({ id: 'ev-mormons', u: 4, t: ['4.10'], sk: ['cause'], type: 'movement', name: 'Church of Jesus Christ of Latter-day Saints (Mormons)', date: '1830-1847', y: 1830, y2: 1847,
    def: 'A new religion founded by Joseph Smith in upstate New York in 1830, after he published the Book of Mormon.',
    ctx: 'Grew out of the religious ferment of the burned-over district; Mormons faced hostility for their beliefs, communal economics and later polygamy.',
    sig: 'Persecution drove Mormons from Ohio, Missouri and Illinois; after Smith was killed in 1844, Brigham Young led them to the Great Salt Lake (1846-1847).',
    causes: 'Second Great Awakening religious innovation.',
    effects: 'Settlement of Utah and later federal conflict over polygamy.',
    th: ['ARC', 'MIG'], rel: ['ev-second-great-awakening'],
    use: 'Use to show religious diversity and conflict, and as a link between religion and westward migration.',
    essays: ['religion and reform', 'westward expansion'], src: [OS(13)] });

  // ---------- 4.11 An age of reform ----------
  H.ev({ id: 'ev-temperance', u: 4, t: ['4.11'], sk: ['cause'], type: 'reform', name: 'Temperance movement', date: '1826 onward', y: 1826,
    def: 'The campaign to reduce or end alcohol consumption, organized through the American Temperance Society (1826) and later groups.',
    ctx: 'Per-capita drinking was very high in the early 1800s; reformers linked alcohol to poverty, crime and family abuse.',
    sig: 'The largest reform movement of the period, with heavy participation by women; Maine passed a statewide prohibition law in 1851.',
    causes: 'Evangelical religion, middle-class values and the discipline needed for factory work.',
    effects: 'Falling alcohol consumption by the 1840s; a tradition leading to the 18th Amendment (1919).',
    th: ['SOC', 'ARC'], rel: ['ev-second-great-awakening', 'ev-cult-of-domesticity'],
    use: 'Use as evidence of reform rooted in religion and women\'s moral authority; connect to Prohibition for CCOT.',
    essays: ['reform movements'], src: [OS(13)] });

  H.ev({ id: 'ev-horace-mann', u: 4, t: ['4.11'], sk: ['cause'], type: 'reform', name: 'Horace Mann and the common school movement', date: '1837 onward', y: 1837,
    def: 'Movement for free, tax-supported public schools led by Horace Mann, first secretary of the Massachusetts Board of Education (1837).',
    ctx: 'Reformers believed educated citizens were needed in a democracy with broad white male suffrage and growing immigrant populations.',
    sig: 'Established public education as a state responsibility, with teacher training and longer school terms; many teachers were women.',
    causes: 'Expanding democracy, industrialization and concern about assimilating immigrants.',
    effects: 'Public schooling spread across the North; the South lagged; Catholic immigrants objected to Protestant content.',
    th: ['SOC', 'NAT'], rel: ['ev-white-male-suffrage', 'ev-irish-german-immigration'],
    use: 'Use as evidence that reformers sought to shape citizens and assimilate immigrants, linking democracy and reform.',
    essays: ['reform movements'], src: [OS(13)] });

  H.ev({ id: 'ev-dorothea-dix', u: 4, t: ['4.11'], sk: ['cause'], type: 'reform', name: 'Dorothea Dix and asylum reform', date: '1840s', y: 1843,
    def: 'Reformer who documented the treatment of mentally ill people in jails and almshouses and lobbied state legislatures, beginning with Massachusetts in 1843, to build hospitals.',
    ctx: 'Part of a broader movement to reform prisons and asylums on the belief that people could be rehabilitated.',
    sig: 'Led many states to found or expand state mental hospitals.',
    causes: 'Belief in perfectibility and humanitarian concern.',
    effects: 'New state institutions; models for later social welfare reform.',
    th: ['SOC'], rel: ['ev-second-great-awakening'],
    use: 'Use as an example of a reformer working through state governments to create institutions.',
    essays: ['reform movements', 'women in reform'], src: [OS(13)] });

  H.ev({ id: 'ev-seneca-falls', u: 4, t: ['4.11'], sk: ['cause', 'cc'], type: 'event', name: 'Seneca Falls Convention and Declaration of Sentiments', date: '1848', y: 1848,
    def: 'The first women\'s rights convention, organized by Elizabeth Cady Stanton and Lucretia Mott in Seneca Falls, New York, which adopted a Declaration of Sentiments modeled on the Declaration of Independence.',
    ctx: 'Women active in abolition and other reforms faced exclusion, for example at the 1840 World Anti-Slavery Convention in London.',
    sig: 'Launched the organized women\'s rights movement; the resolution for woman suffrage was the most controversial, and Frederick Douglass spoke in support.',
    causes: 'Women\'s experience in reform, the limits of separate spheres, and legal inequality such as coverture.',
    effects: 'More conventions; a long struggle leading to the 19th Amendment (1920).',
    th: ['SOC', 'PCE', 'NAT'], rel: ['ev-cult-of-domesticity', 'ev-garrison-liberator', 'ev-frederick-douglass'],
    use: 'Use as a primary source in DBQs on women\'s rights (note how it adapts the Declaration of Independence) and as a starting point for CCOT essays on the suffrage movement.',
    essays: ['women in reform', 'political participation'], src: [OS(13), { t: 'National Park Service, Women\'s Rights National Historical Park', url: 'https://www.nps.gov/wori/index.htm' }] });

  H.ev({ id: 'ev-garrison-liberator', u: 4, t: ['4.11'], sk: ['comp', 'cause'], type: 'source', name: 'William Lloyd Garrison and The Liberator', date: '1831', y: 1831,
    def: 'Garrison\'s Boston newspaper, first published January 1, 1831, demanded immediate, uncompensated emancipation; he helped found the American Anti-Slavery Society in 1833.',
    ctx: 'Earlier antislavery efforts favored gradual emancipation or colonization; Garrison rejected both.',
    sig: 'Shifted abolitionism toward immediatism and moral persuasion; Garrison later called the Constitution a pro-slavery document.',
    causes: 'Evangelical ideas of sin and moral urgency, and Black abolitionist critiques of colonization.',
    effects: 'Southern states banned abolitionist mail; the House adopted a gag rule on antislavery petitions (1836-1844); the movement split in 1840 over women\'s roles and political action.',
    th: ['SOC', 'PCE', 'NAT'], rel: ['ev-american-colonization-society', 'ev-frederick-douglass', 'ev-second-great-awakening'],
    use: 'Use to compare abolitionist strategies (immediatism vs. colonization vs. political action through the Liberty Party).',
    essays: ['abolitionism', 'reform movements'], src: [OS(13)] });

  H.ev({ id: 'ev-frederick-douglass', u: 4, t: ['4.11', '4.12'], sk: ['comp'], type: 'person', name: 'Frederick Douglass', date: '1845 narrative', y: 1845,
    def: 'Formerly enslaved abolitionist, orator and writer whose Narrative of the Life of Frederick Douglass (1845) exposed slavery\'s brutality; he founded the North Star newspaper in 1847.',
    ctx: 'Escaped slavery in Maryland in 1838 and became a lecturer for Garrison\'s movement before breaking with Garrison over political action.',
    sig: 'Made Black voices central to abolitionism and supported women\'s rights at Seneca Falls.',
    causes: 'His experience of slavery and the growth of the abolitionist movement.',
    effects: 'Widened Northern antislavery sentiment; later advised Lincoln and advocated Black military service and voting rights.',
    th: ['SOC', 'NAT'], rel: ['ev-garrison-liberator', 'ev-seneca-falls', 'ev-free-black-communities'],
    use: 'Use as a primary source author whose point of view (formerly enslaved) gives his testimony special authority in a sourcing analysis.',
    essays: ['abolitionism', 'African Americans in the early republic'], src: [OS(13), OS(12)] });

  H.ev({ id: 'ev-american-colonization-society', u: 4, t: ['4.11', '4.12'], sk: ['comp'], type: 'institution', name: 'American Colonization Society', date: '1816-1817', y: 1816,
    def: 'Organization founded by white Americans to send free Black Americans to Africa; it established the colony of Liberia in the early 1820s.',
    ctx: 'Members included some who opposed slavery and some slaveholders who saw free Black people as a threat to slavery.',
    sig: 'Most free Black Americans rejected colonization and insisted on their rights as Americans.',
    causes: 'White belief that the races could not live together equally; fear of free Black communities.',
    effects: 'Several thousand emigrants went to Liberia; opposition to colonization helped push abolitionists toward immediatism.',
    th: ['SOC', 'MIG', 'NAT'], rel: ['ev-garrison-liberator', 'ev-free-black-communities'],
    use: 'Use to show the range of antislavery thought and the limits of white reformers\' racial views.',
    essays: ['abolitionism'], src: [OS(13)] });

  // ---------- 4.12 African Americans ----------
  H.ev({ id: 'ev-free-black-communities', u: 4, t: ['4.12'], sk: ['comp', 'cc'], type: 'social', name: 'Free Black communities and institutions', date: '1790s-1840s', y: 1816,
    def: 'Free African Americans in Northern cities such as Philadelphia and New York, and in parts of the Upper South, built churches, schools, mutual aid societies and newspapers.',
    ctx: 'Gradual emancipation laws in Northern states increased the free Black population, but most faced segregation, job discrimination and loss of voting rights.',
    sig: 'Institutions such as Richard Allen\'s African Methodist Episcopal Church (organized as a denomination in 1816) became centers of community life and abolitionist activism.',
    causes: 'Northern emancipation, manumissions after the Revolution and racial exclusion from white institutions.',
    effects: 'Black abolitionism, the Colored Conventions movement (from 1830) and the Underground Railroad.',
    th: ['SOC', 'ARC', 'NAT'], rel: ['ev-american-colonization-society', 'ev-david-walker', 'ev-frederick-douglass', 'ev-white-male-suffrage'],
    use: 'Use to show African American agency and to compare the conditions of free and enslaved Black Americans.',
    essays: ['African Americans in the early republic', 'abolitionism'], src: [OS(13), OS(12)] });

  H.ev({ id: 'ev-david-walker', u: 4, t: ['4.12'], sk: ['comp'], type: 'source', name: 'David Walker\'s Appeal', date: '1829', y: 1829,
    def: 'Pamphlet by David Walker, a free Black Bostonian, condemning slavery and racism and calling on enslaved people to resist, by force if necessary.',
    ctx: 'Published amid colonization proposals and rising Southern defensiveness; it was smuggled into Southern ports.',
    sig: 'Its militancy alarmed white Southerners, who tightened laws against Black literacy and abolitionist literature.',
    causes: 'Experience of racism and religious conviction.',
    effects: 'Southern crackdowns; influenced radical abolitionists.',
    th: ['SOC', 'NAT'], rel: ['ev-free-black-communities', 'ev-nat-turner'],
    use: 'Use with Nat Turner to compare forms of resistance and to explain Southern fears in the early 1830s.',
    essays: ['African Americans in the early republic', 'abolitionism'], src: [OS(12), OS(13)] });

  H.ev({ id: 'ev-nat-turner', u: 4, t: ['4.12', '4.13'], sk: ['cause'], type: 'event', name: 'Nat Turner\'s Rebellion', date: '1831', y: 1831,
    def: 'A revolt led by the enslaved preacher Nat Turner in Southampton County, Virginia, in August 1831, in which about 55 to 60 white people were killed before it was crushed.',
    ctx: 'Followed earlier plots such as Gabriel\'s conspiracy (1800) and the alleged Denmark Vesey plot (1822); came months after The Liberator began publishing.',
    sig: 'The deadliest slave revolt in U.S. history; it ended Southern discussion of gradual emancipation and hardened slavery.',
    causes: 'The brutality of slavery and Turner\'s religious visions.',
    effects: 'Execution of Turner and others, killings of many uninvolved Black people by white mobs, and stricter slave codes limiting literacy, assembly and Black preaching; Virginia\'s 1831-1832 legislative debate rejected emancipation.',
    th: ['SOC', 'PCE'], rel: ['ev-david-walker', 'ev-cotton-kingdom'],
    use: 'Use as a turning point in Southern defense of slavery, explaining the shift toward the "positive good" argument.',
    essays: ['slave resistance', 'Southern society'], src: [OS(12)] });

  // ---------- 4.13 Southern society ----------
  H.ev({ id: 'ev-cotton-kingdom', u: 4, t: ['4.13'], sk: ['cause', 'comp'], type: 'economic', name: 'The Cotton Kingdom and planter society', date: '1800-1850', y: 1820, y2: 1850,
    def: 'The expansion of cotton plantations worked by enslaved people from South Carolina and Georgia into Alabama, Mississippi, Louisiana and Texas, making cotton the nation\'s leading export.',
    ctx: 'The cotton gin, British textile demand, removal of Native nations and fertile Deep South soils.',
    sig: 'A small planter elite held great wealth and political power; most white Southerners were yeoman farmers who owned few or no slaves but many supported the system.',
    causes: 'Industrial demand for cotton, the cotton gin and Indian removal.',
    effects: 'Southern dependence on agriculture and slavery; less urbanization, immigration and manufacturing than the North; the "positive good" defense of slavery by figures such as Calhoun.',
    th: ['WXT', 'SOC', 'GEO'], rel: ['ev-cotton-gin', 'ev-domestic-slave-trade', 'ev-indian-removal-act', 'ev-missouri-compromise', 'ev-nat-turner'],
    use: 'Use to compare Northern and Southern economic development and to explain why the South defended slavery so strongly.',
    essays: ['Southern society', 'regional economies', 'expansion of slavery'], src: [OS(12)] });

  H.ev({ id: 'ev-domestic-slave-trade', u: 4, t: ['4.12', '4.13'], sk: ['cause', 'cc'], type: 'economic', name: 'End of the international slave trade and rise of the domestic slave trade', date: '1808 onward', y: 1808,
    def: 'Congress banned the importation of enslaved people from January 1, 1808; afterward, roughly a million enslaved people were moved from the Upper South to the Deep South between 1790 and 1860, much of it by sale.',
    ctx: 'The Constitution had barred Congress from ending the import trade before 1808; tobacco regions had surplus enslaved labor while cotton regions demanded more.',
    sig: 'Families were broken apart on a massive scale, and the enslaved population grew mainly through natural increase.',
    causes: 'The 1808 ban, expansion of cotton and declining tobacco profits.',
    effects: 'Slave markets in cities such as New Orleans; enslaved people became the South\'s most valuable form of property.',
    th: ['SOC', 'MIG', 'WXT'], rel: ['ev-cotton-kingdom', 'ev-cotton-gin'],
    use: 'Use as evidence that slavery expanded and became more central to the Southern economy after 1808, despite the import ban.',
    essays: ['expansion of slavery', 'African Americans in the early republic'], src: [OS(12)] });

  // ---------- Flashcards: comparisons and commonly confused pairs ----------
  H.card({ id: 'ush4-c01', u: 4, t: '4.3', f: 'McCulloch v. Maryland vs. Gibbons v. Ogden', b: 'McCulloch (1819): implied powers (national bank is constitutional) and states cannot tax federal institutions. Gibbons (1824): Congress controls interstate commerce, including navigation; struck down a state steamboat monopoly.' });
  H.card({ id: 'ush4-c02', u: 4, t: '4.8', f: 'Cherokee Nation v. Georgia (1831) vs. Worcester v. Georgia (1832)', b: 'Cherokee Nation: the Cherokee are a "domestic dependent nation," so the Court would not hear their suit. Worcester: Georgia law has no force in Cherokee territory. Neither stopped removal, because Jackson and Georgia did not enforce Worcester.' });
  H.card({ id: 'ush4-c03', u: 4, t: '4.7', f: 'Democrats vs. Whigs (second party system)', b: 'Democrats: limited federal government, opposed the national bank and federal internal improvements, strong in the South and among immigrants and small farmers. Whigs: Clay\'s American System, strong Congress, moral reform, strong among Northern Protestants and business interests.' });
  H.card({ id: 'ush4-c04', u: 4, t: '4.3', f: 'Hartford Convention (1814) vs. Nullification Crisis (1832)', b: 'Both asserted state or regional resistance to federal policy. Hartford: New England Federalists opposed the War of 1812 and proposed amendments. Nullification: South Carolina declared tariffs void. Shows states\' rights arguments were not only Southern.' });
  H.card({ id: 'ush4-c05', u: 4, t: '4.11', f: 'Garrison vs. American Colonization Society', b: 'Garrison (The Liberator, 1831): immediate, uncompensated emancipation and equal rights. Colonization Society (1816): gradual removal of free Black Americans to Africa (Liberia). Most free Black Americans rejected colonization.' });
  H.card({ id: 'ush4-c06', u: 4, t: '4.10', f: 'First vs. Second Great Awakening', b: 'First (1730s-1740s): Calvinist preachers such as Edwards and Whitefield; challenged church authority. Second (c. 1800-1840s): free will and human perfectibility (Finney); fed organized social reform such as temperance and abolition.' });
  H.card({ id: 'ush4-c07', u: 4, t: '4.5', f: 'Northern vs. Southern economy by the 1840s', b: 'North: factories, wage labor, canals and railroads, cities, immigrants. South: cotton plantations, enslaved labor, rivers for transport, few cities or factories, little immigration. The West sold grain to the North and became tied to it by canals and rails.' });
  H.card({ id: 'ush4-c08', u: 4, t: '4.3', f: 'Missouri Compromise terms (1820)', b: 'Missouri entered as a slave state, Maine as a free state, and slavery was barred in the rest of the Louisiana Purchase north of 36 degrees 30 minutes. Overturned by the Kansas-Nebraska Act (1854).' });
  H.card({ id: 'ush4-c09', u: 4, t: '4.8', f: 'Bank War sequence', b: 'Recharter bill and Jackson\'s veto (1832), reelection (1832), removal of federal deposits to "pet banks" (1833), speculation and Specie Circular (1836), Panic of 1837 under Van Buren.' });
  H.card({ id: 'ush4-c10', u: 4, t: '4.4', f: 'Monroe Doctrine: what it said vs. what enforced it', b: 'Said (1823): no new European colonization in the Americas; the U.S. stays out of European affairs. In practice the British navy kept Europe out, since the U.S. Navy was small. It became a powerful precedent later.' });
  H.card({ id: 'ush4-c11', u: 4, t: '4.7', f: 'Did democracy expand in the Jacksonian era?', b: 'Yes for white men: property tests dropped, turnout rose, conventions and mass campaigns. No for others: free Black men lost votes in several states, women remained excluded, and Native nations were removed. Strong essays argue both.' });
  H.card({ id: 'ush4-c12', u: 4, t: '4.9', f: 'Transcendentalism vs. Second Great Awakening', b: 'Both stressed individual spiritual experience and inspired reform. Transcendentalism was an intellectual, literary movement of New England elites (Emerson, Thoreau). The Awakening was a mass evangelical revival (Finney, Methodists, Baptists).' });
  H.card({ id: 'ush4-c13', u: 4, t: '4.6', f: 'Irish vs. German immigrants in the 1840s', b: 'Irish: mostly poor Catholics fleeing famine, settled in Eastern cities, unskilled labor, faced intense nativism. Germans: more often had money or skills, many Catholics and Protestants, settled as farmers and artisans in the Midwest.' });
})();
