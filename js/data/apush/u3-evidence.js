// AP U.S. History Unit 3: evidence (see docs/apush-plan.md). Compact helper E; schema as H.ev.
(function () {
  const H = window.HIST;
  const OST = { 4: 'Rule Britannia! The English Empire, 1660-1763', 5: 'Imperial Reforms and Colonial Protests, 1763-1774', 6: "America's War for Independence, 1775-1783", 7: 'Creating Republican Governments, 1776-1790', 8: 'Growing Pains: The New Republic, 1790-1820' };
  const OS = n => ({ t: 'OpenStax, U.S. History, ch. ' + n + ': ' + OST[n], url: 'https://openstax.org/books/us-history/pages/' + n + '-introduction' });
  const NARA = (slug, t) => ({ t: 'National Archives, Milestone Documents: ' + t, url: 'https://www.archives.gov/milestone-documents/' + slug });
  const E = (id, t, type, name, date, y, def, ctx, sig, use, th, rel, src, o) => H.ev(Object.assign({ id: 'ev-' + id, u: 3, t: [t], sk: ['cause', 'cc'], type, name, date, y, def, ctx, sig, th, rel: rel.map(r => 'ev-' + r), use, src }, o));

  // 3.1 / 3.2 Seven Years' War
  E('seven-years-war', '3.2', 'war', "Seven Years' War (French and Indian War)", '1754-1763', 1754,
    'Global war between Britain and France; in North America it began over the Ohio Valley and ended with Britain controlling eastern North America.',
    'Competing French and British claims, Native alliances and colonial land speculators converged in the Ohio Valley; the war began with George Washington\'s clash at Fort Necessity (1754).',
    'Britain won Canada and land to the Mississippi but emerged deeply in debt, which led to new taxes and regulations that provoked colonial resistance.',
    'Use as the starting point for causation essays on the American Revolution: war debt led to imperial reform.', ['WOR', 'PCE', 'GEO'], ['treaty-of-paris-1763', 'proclamation-of-1763', 'sugar-act', 'albany-plan'], [OS(4)],
    { y2: 1763, causes: 'Competition for the Ohio Valley, fur trade and Native alliances.', effects: 'British debt, the Proclamation of 1763, taxation of the colonies, removal of the French threat that had kept colonists dependent on Britain.', essays: ['causes of the Revolution', 'British imperial policy'] });
  E('treaty-of-paris-1763', '3.2', 'diplomacy', 'Treaty of Paris (1763)', '1763', 1763,
    'Peace treaty ending the Seven Years\' War: France ceded Canada and land east of the Mississippi to Britain and Louisiana west of it to Spain.',
    'Britain had won the war but faced the cost of defending a vastly larger empire.',
    'It removed France from mainland North America, ending a counterweight that had made colonists rely on British protection.',
    'Cite when arguing that victory in 1763 helped create the conditions for conflict between Britain and its colonies.', ['WOR', 'GEO'], ['seven-years-war', 'proclamation-of-1763'], [OS(4)]);
  E('albany-plan', '3.2', 'event', 'Albany Plan of Union', '1754', 1754,
    'Benjamin Franklin\'s proposal for a colonial union with a president-general and grand council to coordinate defense and Native relations.',
    'Delegates met at Albany in 1754 as war with France loomed, and they also sought Iroquois support.',
    'Colonial assemblies and Britain rejected it, but it showed early ideas of intercolonial cooperation.',
    'Use for continuity or early evidence of unity, while noting its failure showed colonial rivalries.', ['PCE', 'WOR'], ['seven-years-war'], [OS(4)]);
  E('pontiacs-rebellion', '3.2', 'war', "Pontiac's Rebellion", '1763-1766', 1763,
    'Native uprising led by the Ottawa leader Pontiac and allies against British forts and settlers in the Great Lakes and Ohio Valley after the Seven Years\' War.',
    'British officials cut gifts and trade and settlers pressed onto Native land after French withdrawal.',
    'It led Britain to issue the Proclamation of 1763 and station troops in North America, which colonists resented.',
    'Use for Native-American responses to British victory and as a cause of the Proclamation Line.', ['MIG', 'WOR', 'GEO'], ['proclamation-of-1763', 'seven-years-war'], [OS(4)], { y2: 1766 });
  E('proclamation-of-1763', '3.2', 'law', 'Proclamation of 1763', 'October 1763', 1763,
    'British decree forbidding colonial settlement west of the Appalachian Mountains.',
    'Britain wanted to prevent costly wars with Native nations after Pontiac\'s Rebellion and to control westward settlement.',
    'Colonists and land speculators, including Washington, saw it as a restriction on their expansion, adding to resentment of imperial rule.',
    'Use as evidence that Britain\'s post-1763 policies limited colonial opportunities.', ['GEO', 'MIG', 'PCE'], ['pontiacs-rebellion', 'quebec-act', 'seven-years-war'], [OS(5)]);
  E('declaration-of-independence', '3.4', 'source', 'Declaration of Independence', 'July 4, 1776', 1776,
    'Document adopted by the Second Continental Congress announcing the colonies\' separation from Britain, drafted mainly by Thomas Jefferson.',
    'Written after a year of war, it justified independence through natural-rights ideas from Locke and a list of grievances against George III.',
    'It declared that all men are created equal and that governments derive power from consent, ideals later invoked by abolitionists, women\'s rights advocates and civil rights leaders.',
    'Use for the power of revolutionary ideals and for contradictions between liberty and slavery.', ['NAT', 'PCE', 'WOR'], ['common-sense', 'john-locke', 'second-continental-congress', 'abigail-adams-remember-ladies'], [NARA('declaration-of-independence', 'Declaration of Independence (1776)'), OS(6)],
    { sk: ['src', 'cause'], essays: ['revolutionary ideals', 'natural rights'] });
  E('constitutional-convention', '3.8', 'event', 'Constitutional Convention', 'May-September 1787', 1787,
    'Meeting in Philadelphia of state delegates, called to revise the Articles of Confederation, that wrote a new Constitution.',
    'Weakness of the Articles, Shays\' Rebellion and trade disputes convinced leaders that a stronger national government was needed.',
    'It created a federal system with separation of powers and compromises over representation and slavery.',
    'Use for debates over federal power and for compromises that protected slavery.', ['PCE', 'NAT'], ['great-compromise', 'three-fifths-compromise', 'articles-of-confederation', 'shays-rebellion'], [NARA('constitution', 'Constitution of the United States (1787)'), OS(7)]);
  E('first-party-system', '3.10', 'movement', 'First party system', '1790s-1810s', 1792,
    'Political rivalry between Federalists (Hamilton, Adams) and Democratic-Republicans (Jefferson, Madison).',
    'Disputes over Hamilton\'s financial plan, the Jay Treaty and relations with Britain and France divided leaders despite Washington\'s warning against parties.',
    'It established parties as a lasting part of American politics, with differing views of federal power, commerce and foreign policy.',
    'Use as evidence of emerging political parties or of continuing debate over federal power.', ['PCE', 'WOR'], ['hamilton-financial-plan', 'jay-treaty', 'farewell-address', 'alien-sedition-acts'], [OS(8)], { y2: 1816 });

  // 3.3 Imperial crisis
  E('sugar-act', '3.3', 'law', 'Sugar Act (1764)', '1764', 1764,
    'Parliamentary law lowering the tax on foreign molasses but enforcing collection and creating vice-admiralty courts without juries.',
    'Parliament needed revenue to pay Seven Years\' War debt and to enforce navigation laws.',
    'Colonists objected to the lack of jury trials and to Parliament taxing for revenue, beginning the debate over representation.',
    'Use as an early example of British revenue measures that provoked protest.', ['PCE', 'WXT'], ['stamp-act', 'seven-years-war'], [OS(5)]);
  E('stamp-act', '3.3', 'law', 'Stamp Act (1765)', '1765', 1765,
    'Parliamentary tax requiring stamps on printed materials such as newspapers, legal documents and playing cards.',
    'Britain sought colonial help paying war debt; it was the first direct internal tax on the colonies.',
    'Widespread protest, boycotts and violence by the Sons of Liberty forced repeal in 1766, establishing resistance tactics and the slogan "no taxation without representation".',
    'Use as the key early turning point in the colonists\' argument about representation.', ['PCE', 'WXT'], ['stamp-act-congress', 'declaratory-act', 'nonimportation-boycotts'], [OS(5)]);
  E('stamp-act-congress', '3.3', 'event', 'Stamp Act Congress', 'October 1765', 1765,
    'Delegates from nine colonies met in New York and declared that only colonial legislatures could tax colonists.',
    'It was the first major intercolonial protest and drew on arguments about virtual versus actual representation.',
    'It showed growing colonial unity and the principle of consent to taxation.',
    'Use as evidence of colonial unity before 1774.', ['PCE'], ['stamp-act', 'declaratory-act'], [OS(5)]);
  E('declaratory-act', '3.3', 'law', 'Declaratory Act (1766)', '1766', 1766,
    'Law passed with the Stamp Act\'s repeal asserting Parliament\'s right to make laws binding the colonies "in all cases whatsoever".',
    'Parliament repealed the tax to end the boycott but wanted to affirm its authority.',
    'It showed that the underlying dispute over sovereignty remained unresolved.',
    'Use to show that repeal of a tax did not end the constitutional conflict.', ['PCE'], ['stamp-act', 'townshend-acts'], [OS(5)]);
  E('townshend-acts', '3.3', 'law', 'Townshend Acts (1767)', '1767', 1767,
    'Parliamentary duties on imported glass, lead, paint, paper and tea, with revenue used to pay colonial governors and judges.',
    'Charles Townshend argued that colonists had accepted only internal taxes, so external duties would be accepted.',
    'Colonists denounced them, John Dickinson\'s "Letters from a Farmer in Pennsylvania" argued revenue duties were unconstitutional, and boycotts resumed; most duties were repealed in 1770 except tea.',
    'Use to show escalation of the imperial conflict after 1766.', ['PCE', 'WXT'], ['nonimportation-boycotts', 'boston-massacre', 'declaratory-act'], [OS(5)]);
  E('nonimportation-boycotts', '3.3', 'movement', 'Nonimportation movement (boycotts)', '1765-1775', 1765,
    'Colonial agreements not to import or consume British goods, enforced by merchants, Daughters of Liberty and local committees.',
    'Boycotts used economic pressure when petitions failed.',
    'They organized broad participation, including women who spun cloth, and helped force repeal of the Stamp Act and most Townshend duties.',
    'Use as evidence of colonial strategies and of women\'s roles in the resistance.', ['WXT', 'PCE', 'SOC'], ['stamp-act', 'townshend-acts', 'first-continental-congress'], [OS(5)], { y2: 1775 });
  E('boston-massacre', '3.3', 'event', 'Boston Massacre', 'March 5, 1770', 1770,
    'Clash in which British soldiers fired on a Boston crowd and killed five colonists.',
    'Tension grew over the troops stationed in Boston after the Townshend Acts; John Adams defended the soldiers in court.',
    'Patriots such as Samuel Adams and Paul Revere used it as propaganda against British occupation.',
    'Use as an example of how events were used to build opposition to Britain.', ['PCE', 'WOR'], ['townshend-acts', 'committees-of-correspondence'], [OS(5)]);
  E('committees-of-correspondence', '3.3', 'institution', 'Committees of correspondence', '1772-1775', 1772,
    'Networks of colonial committees that shared news and coordinated resistance to British policy.',
    'Samuel Adams helped set up the first in Boston in 1772, and Virginia created an intercolonial system in 1773.',
    'They built the communication networks that led to the First Continental Congress.',
    'Use as evidence of organization that connected colonies.', ['PCE'], ['boston-massacre', 'first-continental-congress'], [OS(5)], { y2: 1775 });
  E('boston-tea-party', '3.3', 'event', 'Boston Tea Party', 'December 16, 1773', 1773,
    'Protest in which colonists dumped British East India Company tea into Boston Harbor.',
    'The Tea Act (1773) let the company undercut colonial merchants while keeping the Townshend tea duty, which colonists saw as a tax trick.',
    'Parliament answered with the Coercive Acts, escalating the crisis toward war.',
    'Use as the immediate trigger for the Coercive Acts.', ['WXT', 'PCE'], ['coercive-acts', 'committees-of-correspondence'], [OS(5)]);
  E('coercive-acts', '3.3', 'law', 'Coercive (Intolerable) Acts', '1774', 1774,
    'Laws closing Boston Harbor, restricting town meetings, allowing trials to be moved, and requiring quartering of troops.',
    'Parliament punished Massachusetts for the Tea Party and tried to isolate it.',
    'Other colonies saw their own rights threatened and sent delegates to the First Continental Congress.',
    'Use as evidence that British punishment increased unity.', ['PCE'], ['boston-tea-party', 'quebec-act', 'first-continental-congress'], [OS(5)]);
  E('quebec-act', '3.3', 'law', 'Quebec Act (1774)', '1774', 1774,
    'Law extending Quebec\'s boundaries to the Ohio River and protecting the Catholic Church and French civil law.',
    'It passed alongside the Coercive Acts.',
    'Colonists saw it as another blocked western path and feared Catholic influence, so they grouped it among the "Intolerable Acts".',
    'Use as a westward-expansion and religion-related grievance.', ['GEO', 'PCE'], ['coercive-acts', 'proclamation-of-1763'], [OS(5)]);
  E('first-continental-congress', '3.3', 'event', 'First Continental Congress', 'September-October 1774', 1774,
    'Meeting in Philadelphia of delegates from twelve colonies who responded to the Coercive Acts.',
    'Delegates petitioned the king, endorsed Massachusetts\' resistance and organized a boycott through the Continental Association.',
    'It was the first unified colonial government action and prepared the way for war.',
    'Use for unity and escalation before Lexington and Concord.', ['PCE', 'WOR'], ['coercive-acts', 'nonimportation-boycotts', 'second-continental-congress'], [OS(5)]);

  // 3.4 Philosophy
  E('common-sense', '3.4', 'source', 'Common Sense (1776)', 'January 1776', 1776,
    'Pamphlet by Thomas Paine arguing for independence and republican government and attacking monarchy.',
    'It was written in plain language and sold in the hundreds of thousands, reaching ordinary colonists.',
    'It shifted public opinion toward independence by presenting reconciliation as impossible.',
    'Use as evidence of Enlightenment ideas and of the spread of revolutionary ideology.', ['NAT', 'PCE'], ['declaration-of-independence', 'john-locke'], [OS(6)], { sk: ['src', 'cause'] });
  E('john-locke', '3.4', 'person', 'John Locke and natural rights', '1689-1690', 1690,
    'English philosopher whose Two Treatises of Government argued that people have natural rights to life, liberty and property and that governments rest on consent.',
    'Locke\'s ideas, along with Montesquieu\'s separation of powers and republican traditions, shaped colonial thinking.',
    'Jefferson adapted Lockean ideas in the Declaration of Independence.',
    'Use as the intellectual background for revolutionary ideology.', ['NAT', 'PCE'], ['declaration-of-independence', 'common-sense'], [OS(6)], { sk: ['src', 'cause'] });

  // 3.5 Revolution
  E('lexington-concord', '3.5', 'war', 'Lexington and Concord', 'April 19, 1775', 1775,
    'First battles of the Revolution, when British troops marching to seize arms met militia in Massachusetts.',
    'After the Coercive Acts, Massachusetts organized militia and stored weapons.',
    'The "shot heard round the world" began open war and rallied support.',
    'Use as the start of armed conflict.', ['WOR', 'PCE'], ['second-continental-congress', 'first-continental-congress'], [OS(6)]);
  E('second-continental-congress', '3.5', 'institution', 'Second Continental Congress', '1775-1781', 1775,
    'Body of delegates that managed the war, created the Continental Army under Washington, issued the Declaration of Independence and drafted the Articles of Confederation.',
    'It met after Lexington and Concord and acted as the de facto national government.',
    'It showed that colonial unity could be sustained during war.',
    'Use for the Revolution\'s governing institutions.', ['PCE', 'WOR'], ['declaration-of-independence', 'articles-of-confederation', 'lexington-concord'], [OS(6)], { y2: 1781 });
  E('dunmores-proclamation', '3.5', 'event', "Dunmore's Proclamation", 'November 1775', 1775,
    'Offer by Virginia\'s royal governor to free enslaved people who joined British forces against rebels.',
    'Lord Dunmore tried to weaken planters by promising freedom to enslaved men owned by patriots.',
    'Thousands of enslaved people sought freedom with the British, exposing the contradiction of fighting for liberty while holding slaves.',
    'Use as evidence that the war created opportunities for African Americans and angered white Southerners.', ['SOC', 'WOR', 'NAT'], ['loyalists', 'gradual-emancipation'], [OS(6)]);
  E('loyalists', '3.5', 'movement', 'Loyalists', '1775-1783', 1775,
    'Colonists who remained loyal to Britain, perhaps 15-20 percent of the white population.',
    'Loyalists included officeholders, Anglican clergy, merchants and some farmers, and many enslaved people and Native peoples who saw Britain as a better ally.',
    'Tens of thousands left after the war, and their property was often confiscated; the war was also a civil war.',
    'Use to show that colonists were not united behind independence.', ['PCE', 'WOR'], ['dunmores-proclamation', 'joseph-brant'], [OS(6)]);
  E('joseph-brant', '3.5', 'person', 'Joseph Brant (Thayendanegea)', '1775-1783', 1775,
    'Mohawk leader who allied with the British and led Haudenosaunee fighters against American frontier settlements.',
    'The Iroquois Confederacy split over the war, and many Native nations feared American expansion.',
    'American campaigns such as the 1779 Sullivan expedition devastated Iroquois towns, and the peace treaty ignored Native interests.',
    'Use as evidence of Native nations\' role in the war and of loss of land afterward.', ['MIG', 'WOR', 'GEO'], ['loyalists', 'treaty-of-paris-1783', 'northwest-indian-war'], [OS(6)]);
  E('saratoga', '3.5', 'war', 'Battle of Saratoga', 'October 1777', 1777,
    'American victory in New York in which General Burgoyne\'s army surrendered.',
    'It followed a British plan to cut off New England and was led by Horatio Gates and Benedict Arnold.',
    'It persuaded France to ally with the United States.',
    'Use as the turning point of the war.', ['WOR'], ['franco-american-alliance'], [OS(6)]);
  E('franco-american-alliance', '3.5', 'diplomacy', 'Franco-American alliance (1778)', 'February 1778', 1778,
    'Treaty in which France recognized the United States and joined the war, providing money, troops and a navy.',
    'Benjamin Franklin\'s diplomacy and the victory at Saratoga convinced France to support the Americans against its rival Britain.',
    'French aid was decisive at Yorktown and widened the war.',
    'Use to show the importance of foreign aid in winning independence.', ['WOR'], ['saratoga', 'yorktown'], [OS(6)]);
  E('yorktown', '3.5', 'war', 'Siege of Yorktown', 'October 1781', 1781,
    'Final major battle in which Washington and French forces trapped Cornwallis\'s army in Virginia, forcing its surrender.',
    'French naval control of Chesapeake Bay prevented British rescue.',
    'It effectively ended fighting and led Britain to negotiate peace.',
    'Use as the decisive victory and example of Franco-American cooperation.', ['WOR'], ['franco-american-alliance', 'treaty-of-paris-1783'], [OS(6)]);
  E('treaty-of-paris-1783', '3.5', 'diplomacy', 'Treaty of Paris (1783)', 'September 1783', 1783,
    'Treaty in which Britain recognized American independence and set boundaries from the Atlantic to the Mississippi and from Canada to Florida.',
    'American negotiators (Franklin, Jay, Adams) secured generous terms.',
    'It gave the new nation vast western lands, which created conflict with Native nations and raised the question of how to govern the territory.',
    'Use for the outcome of the war and the origin of western policy.', ['WOR', 'GEO'], ['yorktown', 'northwest-ordinance', 'joseph-brant'], [NARA('treaty-of-paris', 'Treaty of Paris (1783)'), OS(6)]);

  // 3.6 Revolutionary ideals
  E('abigail-adams-remember-ladies', '3.6', 'source', 'Abigail Adams: "Remember the Ladies" (1776)', 'March 1776', 1776,
    'Letter from Abigail Adams asking John Adams to "remember the ladies" in the new laws and warning that women would rebel against laws in which they had no voice.',
    'John Adams answered jokingly; women could not vote and married women lost most legal rights under coverture.',
    'It shows that some women applied revolutionary ideals to their own status, although change was limited.',
    'Use as a primary source on gender and the Revolution.', ['SOC', 'NAT'], ['republican-motherhood', 'declaration-of-independence'], [OS(7)], { sk: ['src', 'cc'] });
  E('republican-motherhood', '3.6', 'idea', 'Republican motherhood', '1780s-1800s', 1785,
    'Ideal that mothers would raise virtuous citizens for the republic, which supported expanded education for girls.',
    'Women were excluded from politics, so reformers gave them a civic role in the home.',
    'It expanded female education while keeping women in a domestic role.',
    'Use for change and continuity in women\'s roles after the Revolution.', ['SOC', 'NAT'], ['abigail-adams-remember-ladies'], [OS(7)]);
  E('gradual-emancipation', '3.6', 'reform', 'Gradual emancipation in the North', '1780-1804', 1780,
    'Northern state laws (beginning with Pennsylvania, 1780) that freed the children of enslaved mothers after they reached adulthood, or ended slavery in stages.',
    'Revolutionary ideals, Quaker antislavery and the small economic role of slavery in the North led to these laws.',
    'Slavery largely ended in the North by 1830 but expanded in the South, deepening a sectional divide.',
    'Use as evidence that Revolutionary ideals had limited antislavery effects.', ['SOC', 'NAT', 'ARC'], ['brom-bett-v-ashley', 'dunmores-proclamation'], [OS(7)], { y2: 1804 });
  E('brom-bett-v-ashley', '3.6', 'court', 'Brom and Bett v. Ashley', '1781', 1781,
    'Massachusetts case in which an enslaved woman, Elizabeth Freeman, and Brom sued for freedom, arguing that the state constitution\'s statement that all men are born free and equal ended slavery.',
    'Freeman had heard the constitution read and used it to claim freedom.',
    'The jury freed them, and a 1783 ruling in another case helped end slavery in Massachusetts.',
    'Use as an example of enslaved people using revolutionary language to claim freedom.', ['SOC', 'NAT'], ['gradual-emancipation'], [OS(7)]);
  E('virginia-statute-religious-freedom', '3.6', 'law', 'Virginia Statute for Religious Freedom', '1786', 1786,
    'Law drafted by Jefferson and passed through Madison\'s efforts that disestablished the Anglican Church in Virginia and guaranteed religious liberty.',
    'Dissenting Baptists and Enlightenment thinkers pushed for separating church and state.',
    'It influenced the First Amendment\'s religion clauses.',
    'Use as evidence of revolutionary ideals applied to religion.', ['NAT', 'PCE'], ['declaration-of-independence', 'bill-of-rights'], [OS(7)]);
  E('haitian-revolution', '3.6', 'war', 'Haitian Revolution', '1791-1804', 1791,
    'Enslaved people in the French colony of Saint-Domingue, led by Toussaint Louverture, overthrew slavery and French rule and founded Haiti.',
    'The French Revolution\'s ideals inspired the rebellion.',
    'It frightened Southern slaveholders and inspired enslaved people; it also pushed Napoleon to sell Louisiana.',
    'Use as an Atlantic-world influence and for U.S. reactions to slave rebellion.', ['WOR', 'SOC', 'NAT'], ['gradual-emancipation', 'xyz-quasi-war'], [OS(8)], { y2: 1804 });

  // 3.7 Articles
  E('articles-of-confederation', '3.7', 'law', 'Articles of Confederation', '1777-1789', 1777,
    'The first U.S. constitution, creating a weak national government with a one-house Congress, one vote per state, and no power to tax or regulate trade.',
    'Fear of centralized power shaped it; ratified in 1781 after a delay over western land claims.',
    'It won the war and passed the Northwest Ordinances, but weakness in finance, trade and defense led to the Constitutional Convention.',
    'Use as evidence of early difficulties in governing and of fears of strong central power.', ['PCE'], ['land-ordinance-1785', 'northwest-ordinance', 'shays-rebellion', 'constitutional-convention'], [NARA('articles-of-confederation', 'Articles of Confederation (1777)'), OS(7)], { y2: 1789 });
  E('land-ordinance-1785', '3.7', 'law', 'Land Ordinance of 1785', '1785', 1785,
    'Law surveying the Northwest Territory into townships of 36 sections and setting aside one section for public schools.',
    'Congress needed revenue from land sales and a way to organize settlement.',
    'It created the grid survey system that shaped much of the Midwest.',
    'Use for the federal government\'s success under the Articles.', ['GEO', 'PCE'], ['northwest-ordinance', 'articles-of-confederation'], [OS(7)]);
  E('northwest-ordinance', '3.7', 'law', 'Northwest Ordinance (1787)', '1787', 1787,
    'Law creating a process for admitting new states from the Northwest Territory as equals and banning slavery there.',
    'Congress wanted orderly expansion and a bill of rights for settlers.',
    'It set a precedent for adding states as equals, but Native peoples resisted settlement, and enslaved people were still held in practice in some areas.',
    'Use for expansion policy and slavery restrictions.', ['GEO', 'PCE', 'ARC'], ['land-ordinance-1785', 'northwest-indian-war', 'three-fifths-compromise'], [NARA('northwest-ordinance', 'Northwest Ordinance (1787)'), OS(7)]);
  E('shays-rebellion', '3.7', 'event', "Shays' Rebellion", '1786-1787', 1786,
    'Uprising of indebted Massachusetts farmers, led by Daniel Shays, who closed courts to stop foreclosures.',
    'High taxes and debts after the war and limited currency hurt farmers.',
    'The weak national government could not respond, which convinced many leaders to call the Constitutional Convention.',
    'Use as evidence of the Articles\' weakness.', ['PCE', 'WXT'], ['articles-of-confederation', 'constitutional-convention'], [OS(7)], { y2: 1787 });

  // 3.8 Constitution debates
  E('great-compromise', '3.8', 'event', 'Great (Connecticut) Compromise', 'July 1787', 1787,
    'Agreement creating a two-house Congress: a Senate with equal state representation and a House based on population.',
    'Large states favored the Virginia Plan and small states the New Jersey Plan.',
    'It saved the Convention and balanced state and popular representation.',
    'Use for compromise at the Convention.', ['PCE'], ['three-fifths-compromise', 'constitutional-convention'], [OS(7)]);
  E('three-fifths-compromise', '3.8', 'event', 'Three-Fifths Compromise', '1787', 1787,
    'Agreement counting three-fifths of the enslaved population for representation and direct taxes.',
    'Southern delegates wanted enslaved people counted for representation; Northerners objected.',
    'It increased Southern power in the House and Electoral College, and the Constitution also protected the slave trade until 1808 and required return of fugitives.',
    'Use as evidence of how the Constitution accommodated slavery.', ['PCE', 'ARC', 'SOC'], ['great-compromise', 'constitutional-convention'], [OS(7)]);
  E('federalist-papers', '3.8', 'source', 'The Federalist Papers', '1787-1788', 1787,
    'Essays by Hamilton, Madison and Jay defending the Constitution; Federalist No. 10 argued a large republic would control factions, and No. 51 explained checks and balances.',
    'They were written to persuade New York voters to ratify.',
    'They remain an authoritative statement of the framers\' reasoning.',
    'Use as a primary source for the case for ratification.', ['PCE', 'NAT'], ['anti-federalists', 'constitutional-convention'], [OS(7)], { sk: ['src', 'arg'], y2: 1788 });
  E('anti-federalists', '3.8', 'movement', 'Anti-Federalists', '1787-1788', 1787,
    'Opponents of ratification such as Patrick Henry and George Mason, who feared a distant central government, a standing army and no bill of rights.',
    'They argued republics worked only in small communities.',
    'Their demands led to the Bill of Rights.',
    'Use as the opposing side in ratification debates.', ['PCE', 'NAT'], ['federalist-papers', 'bill-of-rights'], [OS(7)]);

  // 3.9
  E('bill-of-rights', '3.9', 'law', 'Bill of Rights', '1791', 1791,
    'The first ten amendments, protecting freedoms of religion, speech and press, the right to bear arms, due process, jury trial and reserving other powers to states and people.',
    'Madison introduced them to answer Anti-Federalist concerns.',
    'They limited federal power and became the basis of later civil liberties cases.',
    'Use for how ratification debates shaped the Constitution.', ['PCE', 'NAT'], ['anti-federalists', 'virginia-statute-religious-freedom'], [NARA('bill-of-rights', 'Bill of Rights (1791)'), OS(7)]);

  // 3.10 New republic
  E('hamilton-financial-plan', '3.10', 'economic', "Hamilton's financial plan", '1790-1791', 1790,
    'Alexander Hamilton\'s program to assume state war debts, fund the national debt, create a national bank and promote manufacturing through tariffs.',
    'Hamilton wanted to build national credit and tie wealthy interests to the new government.',
    'It strengthened federal finances but angered Southern farmers and led to the first party system.',
    'Use for debates over federal power and economic policy.', ['WXT', 'PCE'], ['first-bank-us', 'whiskey-rebellion', 'first-party-system'], [OS(8)], { y2: 1791 });
  E('first-bank-us', '3.10', 'institution', 'First Bank of the United States', '1791', 1791,
    'National bank chartered by Congress to manage government funds and credit.',
    'Jefferson argued it was unconstitutional; Hamilton defended it under the "necessary and proper" clause.',
    'It set the precedent of loose construction later affirmed in McCulloch v. Maryland.',
    'Use for strict versus loose constitutional interpretation.', ['WXT', 'PCE'], ['hamilton-financial-plan'], [OS(8)]);
  E('whiskey-rebellion', '3.10', 'event', 'Whiskey Rebellion', '1794', 1794,
    'Protest by western Pennsylvania farmers against a federal excise tax on whiskey.',
    'Farmers turned grain into whiskey for easier transport and resented the tax.',
    'Washington led troops against them, showing the new government\'s willingness to enforce federal law.',
    'Use as a test of federal authority.', ['PCE', 'WXT'], ['hamilton-financial-plan', 'shays-rebellion'], [OS(8)]);
  E('neutrality-proclamation', '3.10', 'law', 'Proclamation of Neutrality', '1793', 1793,
    'Washington\'s declaration that the United States would stay neutral in the war between Britain and France.',
    'Many Americans sympathized with revolutionary France; the nation was weak.',
    'It set the precedent of avoiding European conflicts.',
    'Use for early foreign policy and party division.', ['WOR'], ['jay-treaty', 'farewell-address'], [OS(8)]);
  E('jay-treaty', '3.10', 'diplomacy', "Jay's Treaty", '1794-1795', 1794,
    'Treaty in which Britain agreed to leave forts in the Northwest Territory and allow limited trade, but did not stop impressment.',
    'The United States was weak and wanted to avoid war with Britain.',
    'Republicans denounced it as pro-British, which hardened party divisions.',
    'Use to show how foreign policy fed political conflict.', ['WOR', 'PCE'], ['neutrality-proclamation', 'pinckney-treaty', 'first-party-system'], [OS(8)], { y2: 1795 });
  E('pinckney-treaty', '3.10', 'diplomacy', "Pinckney's Treaty", '1795', 1795,
    'Treaty with Spain granting Americans free navigation of the Mississippi and the right of deposit at New Orleans.',
    'Spain feared a British-American alliance after Jay\'s Treaty.',
    'It opened western trade, supporting settlers.',
    'Use for expansion and trade rights.', ['WOR', 'GEO', 'WXT'], ['jay-treaty', 'northwest-indian-war'], [OS(8)]);
  E('farewell-address', '3.10', 'source', "Washington's Farewell Address", '1796', 1796,
    'Washington\'s published statement advising against permanent alliances and warning about political parties and sectionalism.',
    'It was written partly with Hamilton\'s help as party conflict intensified.',
    'It shaped the tradition of avoiding entangling alliances.',
    'Use as a primary source on early foreign policy.', ['WOR', 'PCE'], ['neutrality-proclamation', 'first-party-system'], [OS(8)], { sk: ['src', 'cc'] });
  E('xyz-quasi-war', '3.10', 'war', 'XYZ Affair and Quasi-War', '1797-1800', 1797,
    'Diplomatic incident in which French agents demanded bribes from American envoys, followed by an undeclared naval conflict with France.',
    'France seized American ships after Jay\'s Treaty.',
    'Adams built up the navy but sought peace; the crisis fueled the Alien and Sedition Acts.',
    'Use for foreign policy tensions and party conflict.', ['WOR', 'PCE'], ['alien-sedition-acts', 'jay-treaty'], [OS(8)], { y2: 1800 });
  E('alien-sedition-acts', '3.10', 'law', 'Alien and Sedition Acts', '1798', 1798,
    'Four laws lengthening the residency requirement for citizenship, allowing deportation of foreigners, and criminalizing false criticism of the government.',
    'Federalists, fearing French radicals and Republican critics, passed them during the Quasi-War.',
    'Republicans saw them as violations of free speech; the Sedition Act was used against newspaper editors, and the acts expired by 1801.',
    'Use for tension between security and civil liberties.', ['PCE', 'NAT'], ['kentucky-virginia-resolutions', 'xyz-quasi-war'], [OS(8)]);
  E('kentucky-virginia-resolutions', '3.10', 'source', 'Kentucky and Virginia Resolutions', '1798-1799', 1798,
    'Statements by Jefferson (Kentucky) and Madison (Virginia) arguing states could judge federal laws unconstitutional.',
    'They were responses to the Alien and Sedition Acts.',
    'They became a source of later states\' rights and nullification arguments.',
    'Use for the origin of states\' rights doctrine.', ['PCE'], ['alien-sedition-acts'], [OS(8)], { sk: ['src', 'cause'], y2: 1799 });

  // 3.11, 3.12
  E('crevecoeur-letters', '3.11', 'source', 'Crèvecoeur, Letters from an American Farmer', '1782', 1782,
    'Essays by J. Hector St. John de Crèvecoeur asking "What is an American?" and describing a new people formed from many nations.',
    'The book presented an idealized view of American society after the Revolution.',
    'It is an early statement of the melting-pot idea and an example of developing American identity.',
    'Use as a primary source on American identity.', ['NAT', 'MIG'], ['declaration-of-independence'], [OS(7)], { sk: ['src', 'cc'] });
  E('northwest-indian-war', '3.12', 'war', 'Northwest Indian War', '1785-1795', 1785,
    'Conflict between the United States and a Native confederacy (Miami, Shawnee, and others) over the Ohio country, ending in the U.S. victory at Fallen Timbers (1794) and the Treaty of Greenville (1795).',
    'American settlers entered lands claimed by Native nations under the 1783 treaty.',
    'Native nations ceded much of Ohio, showing the cost of U.S. westward expansion for Native peoples.',
    'Use for conflict over land in the early republic.', ['MIG', 'GEO', 'WOR'], ['northwest-ordinance', 'joseph-brant', 'pinckney-treaty'], [OS(8)], { y2: 1795 });
  E('california-missions', '3.12', 'institution', 'Spanish missions in the Southwest and California', '1769-1821', 1769,
    'Chain of missions, presidios and pueblos founded by Spain, beginning with San Diego (1769), to convert Native peoples and secure the frontier.',
    'Franciscan missionaries led by Junípero Serra gathered Native people to labor and to adopt Catholic and Spanish practices.',
    'Disease, forced labor and loss of land devastated Native populations; the mission economy shaped later California.',
    'Use for Spanish movement and Native experiences outside the English colonies.', ['MIG', 'WOR', 'GEO'], ['northwest-indian-war'], [OS(8)], { y2: 1821 });
  // Extra flashcards (comparisons and definitions), added 2026-12-08
  H.card({ id: 'ush3-c01', u: 3, t: '3.3', f: 'Sugar Act (1764) vs. Stamp Act (1765)', b: 'Sugar Act: lowered the molasses duty but enforced collection, tried smugglers in vice-admiralty courts; an external trade tax. Stamp Act: a direct internal tax on printed paper (newspapers, legal documents, cards). The Stamp Act provoked far wider protest: the Stamp Act Congress, boycotts and the Sons of Liberty. Repealed 1766 with the Declaratory Act.' });
  H.card({ id: 'ush3-c02', u: 3, t: '3.3', f: 'Virtual representation vs. actual representation', b: 'Virtual: British claim that Parliament represented all subjects, including colonists who elected no members. Actual: colonial view that only representatives they elected (their assemblies) could tax them. Core of "no taxation without representation."' });
  H.card({ id: 'ush3-c03', u: 3, t: '3.4', f: 'Patriots vs. Loyalists', b: 'Patriots: supported independence; strongest in New England and Virginia; included many merchants, planters, artisans. Loyalists (perhaps 15-20% of whites): royal officials, Anglican clergy, some merchants, many in the Middle Colonies and backcountry South; about 60,000-80,000 left, many to Canada.' });
  H.card({ id: 'ush3-c04', u: 3, t: '3.5', f: 'Saratoga (1777) vs. Yorktown (1781)', b: 'Saratoga: American victory in New York that persuaded France to sign the 1778 alliance (turning point). Yorktown: Cornwallis surrendered to Washington with French army and navy support; effectively ended major fighting and led to the Treaty of Paris (1783).' });
  H.card({ id: 'ush3-c05', u: 3, t: '3.6', f: 'Republican motherhood', b: 'Idea that women served the republic by raising virtuous, educated citizens. Justified more education for girls but kept women in the domestic sphere; women gained no vote (except briefly in New Jersey, 1776-1807).' });
  H.card({ id: 'ush3-c06', u: 3, t: '3.7', f: 'Land Ordinance (1785) vs. Northwest Ordinance (1787)', b: '1785: surveyed western land into townships of 36 sections, one reserved for public schools. 1787: government for the Northwest Territory, path to statehood on equal terms (60,000 people), banned slavery north of the Ohio, guaranteed civil liberties. Both were achievements of the Articles.' });
  H.card({ id: 'ush3-c07', u: 3, t: '3.8', f: 'Virginia Plan vs. New Jersey Plan vs. Great Compromise', b: 'Virginia: two houses, both by population (favored large states). New Jersey: one house, equal votes per state (small states). Great (Connecticut) Compromise: House by population, Senate with two senators per state.' });
  H.card({ id: 'ush3-c08', u: 3, t: '3.9', f: 'Federalists vs. Anti-Federalists', b: 'Federalists (Madison, Hamilton, Jay): strong national government, large republic controls factions (Federalist No. 10), checks and balances. Anti-Federalists (Henry, Mason, "Brutus"): feared consolidation and a distant elite, wanted a bill of rights and power kept in the states. Result: ratification plus the Bill of Rights (1791).' });
  H.card({ id: 'ush3-c09', u: 3, t: '3.10', f: 'Hamilton vs. Jefferson on the national bank', b: 'Hamilton: loose construction, the necessary and proper clause implies the power to charter a bank. Jefferson: strict construction, the power is not listed, so it belongs to the states or people. Washington signed the bank bill (1791).' });
  H.card({ id: 'ush3-c10', u: 3, t: '3.10', f: 'Jay Treaty (1794) vs. Pinckney Treaty (1795)', b: 'Jay: Britain agreed to leave western forts, but impressment continued; unpopular with Republicans as pro-British. Pinckney: Spain granted navigation of the Mississippi and the right of deposit at New Orleans and set the Florida border; very popular in the West.' });
})();
