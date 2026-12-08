// AP U.S. History Unit 5: evidence (see docs/apush-plan.md). Compact helper E; schema as H.ev.
(function () {
  const H = window.HIST;
  const OST = { 11: 'A Nation on the Move: Westward Expansion, 1800-1860', 12: 'Cotton is King: The Antebellum South, 1800-1860', 13: 'Antebellum Idealism and Reform Impulses, 1820-1860', 14: 'Troubled Times: The Tumultuous 1850s', 15: 'The Civil War, 1860-1865', 16: 'The Era of Reconstruction, 1865-1877' };
  const OS = n => ({ t: 'OpenStax, U.S. History, ch. ' + n + ': ' + OST[n], url: 'https://openstax.org/books/us-history/pages/' + n + '-introduction' });
  const NARA = (slug, t) => ({ t: 'National Archives, Milestone Documents: ' + t, url: 'https://www.archives.gov/milestone-documents/' + slug });
  const E = (id, t, type, name, date, y, def, ctx, sig, use, th, rel, src, o) => H.ev(Object.assign({ id: 'ev-' + id, u: 5, t: [t], sk: ['cause', 'cc'], type, name, date, y, def, ctx, sig, th, rel: rel.map(r => 'ev-' + r), use, src }, o));

  E('manifest-destiny', '5.2', 'idea', 'Manifest Destiny', '1840s', 1845,
    'Belief that the United States was destined to expand across the continent, named by journalist John L. O\'Sullivan in 1845.',
    'Economic hopes, national pride, racial and religious ideas of superiority and fear of British and Mexican power drove the idea.',
    'It justified the annexation of Texas, Oregon and the Mexican Cession, and it intensified the debate over whether slavery would spread.',
    'Use for causes of expansion and its effects on Native peoples, Mexicans and sectional conflict.', ['GEO', 'NAT', 'WOR', 'MIG'], ['texas-annexation-1845', 'oregon-treaty-1846', 'mexican-american-war'], [OS(11)], { y2: 1850 });
  E('texas-annexation-1845', '5.2', 'event', 'Annexation of Texas', '1845', 1845,
    'Admission of the Republic of Texas as a slave state through a joint resolution of Congress.',
    'Texas won independence from Mexico in 1836; annexation was delayed by fears it would upset the sectional balance, then supported by Polk\'s 1844 election.',
    'Mexico regarded annexation as hostile, and a border dispute helped lead to war in 1846.',
    'Use for the link among expansion, slavery and war.', ['GEO', 'ARC', 'WOR'], ['manifest-destiny', 'mexican-american-war'], [OS(11)]);
  E('oregon-treaty-1846', '5.2', 'diplomacy', 'Oregon Treaty', '1846', 1846,
    'Agreement with Britain dividing the Oregon Country at the 49th parallel.',
    'Polk\'s slogan "Fifty-four forty or fight" had stressed a more northern line, but he settled while preparing for war with Mexico.',
    'It gave the United States the Pacific Northwest without war.',
    'Use as an example of expansion by negotiation versus war.', ['GEO', 'WOR'], ['manifest-destiny', 'texas-annexation-1845'], [OS(11)]);
  E('california-gold-rush', '5.2', 'event', 'California Gold Rush', '1848-1855', 1848,
    'Mass migration to California after gold was discovered at Sutter\'s Mill in 1848.',
    'Tens of thousands of "forty-niners" came from the United States, Latin America, Europe and China.',
    'California\'s rapid growth led to statehood in 1850, but also to violence against Native Californians and discrimination against Chinese and Mexican miners.',
    'Use for migration and the effects of expansion.', ['MIG', 'GEO', 'WXT'], ['compromise-of-1850', 'manifest-destiny'], [OS(11)], { y2: 1855 });
  E('irish-german-immigration-1840s', '5.2', 'social', 'Irish and German immigration, 1840s-1850s', '1840s-1850s', 1845,
    'Large wave of Irish (potato famine) and German (economic hardship and political upheaval) immigrants to the United States.',
    'Most settled in Northern cities and the Midwest, and many Irish took low-wage jobs while Germans moved to farms and cities.',
    'Immigration fueled Northern growth and nativist reactions, and it increased the North\'s population advantage over the South.',
    'Use for immigration and its political effects.', ['MIG', 'PCE', 'WXT'], ['know-nothing-party'], [OS(11)], { y2: 1860 });
  E('know-nothing-party', '5.2', 'movement', 'Know-Nothing (American) Party', '1850s', 1854,
    'Nativist political movement opposing Catholic and immigrant influence.',
    'It rose with anti-Irish sentiment and the collapse of the Whigs, and won many local and state offices in 1854.',
    'It split over slavery and faded, with many members joining the Republicans.',
    'Use for nativism and party realignment.', ['MIG', 'PCE', 'NAT'], ['irish-german-immigration-1840s', 'republican-party-1854'], [OS(14)], { y2: 1856 });
  E('mexican-american-war', '5.3', 'war', 'Mexican–American War', '1846-1848', 1846,
    'War between the United States and Mexico that began over the Texas border and ended with U.S. conquest of northern Mexico.',
    'President Polk sent troops to the disputed zone; after a clash, he asked Congress for war. Whigs, including Abraham Lincoln, criticized it, and some abolitionists saw a "slave power" plot.',
    'The United States gained about half of Mexico\'s territory, and the question of slavery in the new lands split the parties.',
    'Use for expansion, its costs and its sectional consequences.', ['WOR', 'GEO', 'ARC'], ['treaty-guadalupe-hidalgo', 'wilmot-proviso', 'texas-annexation-1845'], [OS(11)], { y2: 1848 });
  E('treaty-guadalupe-hidalgo', '5.3', 'diplomacy', 'Treaty of Guadalupe Hidalgo', '1848', 1848,
    'Treaty ending the Mexican–American War: Mexico ceded California, Nevada, Utah and parts of other states for $15 million, and the Rio Grande became the Texas border.',
    'Mexican residents were promised citizenship and property rights, though these were often ignored.',
    'The Mexican Cession reopened the debate over slavery\'s expansion.',
    'Use for the territorial result of the war.', ['WOR', 'GEO'], ['mexican-american-war', 'mexican-cession-residents'], [NARA('treaty-of-guadalupe-hidalgo', 'Treaty of Guadalupe Hidalgo (1848)'), OS(11)]);
  E('mexican-cession-residents', '5.3', 'social', 'Mexicans in the Mexican Cession', '1848-1860s', 1848,
    'About 80,000 Mexicans in the ceded lands became U.S. residents, many losing land and political power to Anglo settlers.',
    'Courts and land commissions required proof of title, and speculation and legal costs forced many to sell.',
    'This produced a lasting Mexican American presence and a history of land dispossession.',
    'Use for the effects of expansion on conquered peoples.', ['MIG', 'GEO', 'NAT'], ['treaty-guadalupe-hidalgo'], [OS(11)]);
  E('wilmot-proviso', '5.3', 'law', 'Wilmot Proviso', '1846', 1846,
    'Proposed amendment by David Wilmot to ban slavery in any land acquired from Mexico.',
    'It passed the House but not the Senate.',
    'It showed that expansion would revive sectional conflict and led to the Free-Soil Party.',
    'Use for the start of the debate over slavery in the territories.', ['ARC', 'PCE', 'GEO'], ['free-soil-party', 'compromise-of-1850', 'popular-sovereignty'], [OS(14)]);
  E('free-soil-party', '5.3', 'movement', 'Free-Soil Party', '1848', 1848,
    'Political party opposing the expansion of slavery into the territories, with the slogan "Free soil, free labor, free men".',
    'It was formed by antislavery Whigs, Democrats and Liberty Party members and nominated Martin Van Buren in 1848.',
    'It split the Democratic vote and anticipated the Republican Party.',
    'Use for the politics of antislavery.', ['PCE', 'ARC'], ['wilmot-proviso', 'republican-party-1854', 'free-labor-ideology'], [OS(14)]);
  E('compromise-of-1850', '5.4', 'law', 'Compromise of 1850', '1850', 1850,
    'Set of laws admitting California as a free state, organizing Utah and New Mexico with popular sovereignty, banning the slave trade in Washington, D.C., and passing a stronger Fugitive Slave Act.',
    'Henry Clay, Daniel Webster and Stephen Douglas pushed it through after Clay\'s plan failed as a single bill.',
    'It postponed conflict but pleased neither side; the Fugitive Slave Act angered Northerners.',
    'Use as an example of failed compromise.', ['PCE', 'ARC'], ['fugitive-slave-act-1850', 'popular-sovereignty', 'california-gold-rush'], [NARA('compromise-of-1850', 'Compromise of 1850'), OS(14)]);
  E('fugitive-slave-act-1850', '5.4', 'law', 'Fugitive Slave Act (1850)', '1850', 1850,
    'Law requiring citizens to help capture escaped enslaved people and denying them jury trials.',
    'Commissioners were paid more for returning an alleged fugitive than for freeing one.',
    'It outraged many Northerners, strengthened the Underground Railroad and led some states to pass personal liberty laws.',
    'Use for why compromises deepened sectional hostility.', ['ARC', 'PCE', 'SOC'], ['compromise-of-1850', 'uncle-toms-cabin', 'douglass-fourth-of-july'], [OS(14)]);
  E('uncle-toms-cabin', '5.4', 'source', "Uncle Tom's Cabin", '1852', 1852,
    'Antislavery novel by Harriet Beecher Stowe that portrayed the cruelty of slavery to a wide audience.',
    'It responded to the Fugitive Slave Act and sold hundreds of thousands of copies.',
    'It increased Northern sympathy for abolitionists, and Southerners attacked it as unfair.',
    'Use for the cultural side of sectional conflict.', ['ARC', 'SOC', 'NAT'], ['fugitive-slave-act-1850'], [OS(14)], { sk: ['src', 'cause'] });
  E('douglass-fourth-of-july', '5.4', 'source', "Frederick Douglass, 'What to the Slave Is the Fourth of July?'", '1852', 1852,
    'Speech in Rochester, New York, in which Douglass condemned the nation\'s celebration of liberty while slavery persisted.',
    'He spoke at a time of the Fugitive Slave Act and growing sectional conflict.',
    'It is a leading example of Black abolitionists using the nation\'s ideals against slavery.',
    'Use as a primary source on abolitionism and revolutionary ideals.', ['NAT', 'SOC', 'ARC'], ['fugitive-slave-act-1850'], [OS(13)], { sk: ['src', 'cc'] });
  E('popular-sovereignty', '5.4', 'idea', 'Popular sovereignty', '1848-1860', 1848,
    'Idea that settlers in a territory should decide whether to allow slavery, promoted by Lewis Cass and Stephen Douglas.',
    'It avoided a congressional decision on the Wilmot Proviso.',
    'It appeared attractive but led to violence in Kansas and was undermined by the Dred Scott decision.',
    'Use for efforts to resolve the territory issue.', ['PCE', 'ARC', 'GEO'], ['compromise-of-1850', 'kansas-nebraska-act', 'bleeding-kansas', 'wilmot-proviso'], [OS(14)]);
  E('antebellum-regional-economies', '5.5', 'economic', 'Northern and Southern economies before the Civil War', '1840s-1860', 1850,
    'North: growing industry, cities, railroads and free labor; South: plantation agriculture based on enslaved labor and cotton exports.',
    'About 90 percent of the nation\'s manufacturing was in the North in 1860, which also had most of the rail network and population.',
    'The North\'s economic advantage helped the Union win, while Southern leaders believed "cotton is king".',
    'Use for comparing regions and explaining sectional tensions.', ['WXT', 'GEO', 'ARC'], ['free-labor-ideology', 'fitzhugh-cannibals-all', 'union-confederate-resources'], [OS(12)], { sk: ['comp', 'cause'] });
  E('free-labor-ideology', '5.5', 'idea', 'Free-labor ideology', '1850s', 1855,
    'Northern belief that free workers could rise through work and that slavery degraded labor and blocked opportunity.',
    'Republicans such as Lincoln stressed it to oppose slavery\'s expansion without calling for abolition in the South.',
    'It united Northern farmers, workers and businesses and helped define the Republican Party.',
    'Use for Northern attitudes toward slavery.', ['WXT', 'ARC', 'NAT'], ['republican-party-1854', 'free-soil-party', 'antebellum-regional-economies'], [OS(14)]);
  E('fitzhugh-cannibals-all', '5.5', 'source', "George Fitzhugh, Cannibals All!", '1857', 1857,
    'Proslavery book arguing that slavery was more humane than Northern wage labor.',
    'It was part of a Southern effort to defend slavery as a "positive good".',
    'It shows the hardening of Southern proslavery thought.',
    'Use as a primary source for Southern ideology.', ['ARC', 'WXT', 'NAT'], ['antebellum-regional-economies', 'free-labor-ideology'], [OS(12)], { sk: ['src', 'cc'] });
  E('kansas-nebraska-act', '5.6', 'law', 'Kansas-Nebraska Act', '1854', 1854,
    'Law creating Kansas and Nebraska territories and allowing popular sovereignty, effectively repealing the Missouri Compromise line.',
    'Stephen Douglas sought a northern route for the transcontinental railroad and agreed to open the territories to slavery.',
    'It outraged Northerners, destroyed the Whig Party, helped create the Republican Party and led to violence in Kansas.',
    'Use as a turning point toward civil war.', ['PCE', 'ARC', 'GEO'], ['bleeding-kansas', 'republican-party-1854', 'popular-sovereignty'], [OS(14)]);
  E('bleeding-kansas', '5.6', 'event', 'Bleeding Kansas', '1854-1859', 1854,
    'Violence between proslavery and antislavery settlers in Kansas, including the sack of Lawrence and John Brown\'s Pottawatomie killings (1856).',
    'Two rival governments formed, and "border ruffians" from Missouri influenced elections.',
    'It showed that popular sovereignty could produce violence rather than compromise.',
    'Use as evidence of the failure of compromise.', ['ARC', 'PCE'], ['kansas-nebraska-act', 'john-brown-harpers-ferry', 'popular-sovereignty'], [OS(14)], { y2: 1859 });
  E('republican-party-1854', '5.6', 'movement', 'Republican Party (founded 1854)', '1854-1860', 1854,
    'New party opposing the expansion of slavery into the territories, formed by antislavery Whigs, Free-Soilers and Democrats.',
    'It was strong only in the North and drew on free-labor ideals and anger at Kansas-Nebraska.',
    'Its 1860 victory led Southern states to secede.',
    'Use for realignment of the party system.', ['PCE', 'ARC'], ['kansas-nebraska-act', 'free-soil-party', 'free-labor-ideology', 'election-of-1860'], [OS(14)], { y2: 1860 });
  E('dred-scott-v-sandford', '5.6', 'court', 'Dred Scott v. Sandford', '1857', 1857,
    'Supreme Court decision holding that African Americans could not be citizens and that Congress could not ban slavery in the territories.',
    'Dred Scott sued for freedom after living in free territory; Chief Justice Taney\'s majority opinion declared the Missouri Compromise unconstitutional.',
    'It outraged Northerners, energized Republicans and seemed to open all territories to slavery.',
    'Use for the judicial role in the sectional crisis.', ['PCE', 'ARC', 'NAT'], ['republican-party-1854', 'lincoln-douglas-debates', 'popular-sovereignty'], [NARA('dred-scott-v-sandford', 'Dred Scott v. Sandford (1857)'), OS(14)]);
  E('lincoln-douglas-debates', '5.6', 'event', 'Lincoln-Douglas debates', '1858', 1858,
    'Seven debates in the Illinois Senate race in which Lincoln argued slavery was a moral wrong that should not expand and Douglas defended popular sovereignty.',
    'Douglas\'s "Freeport Doctrine" suggested settlers could keep out slavery despite Dred Scott, angering Southern Democrats.',
    'Douglas won the Senate seat, but Lincoln gained national prominence and Democrats split in 1860.',
    'Use for competing positions on slavery in the territories.', ['PCE', 'ARC'], ['dred-scott-v-sandford', 'election-of-1860'], [OS(14)]);
  E('john-brown-harpers-ferry', '5.6', 'event', "John Brown's raid on Harpers Ferry", 'October 1859', 1859,
    'Failed attempt by abolitionist John Brown and followers to seize a federal arsenal in Virginia and start a slave uprising.',
    'Brown had fought in Kansas and had financial support from some Northern abolitionists.',
    'He was hanged; many Northerners hailed him as a martyr while Southerners feared an organized Northern plot.',
    'Use for rising fear and sectional distrust.', ['ARC', 'SOC'], ['bleeding-kansas', 'election-of-1860'], [OS(14)]);
  E('election-of-1860', '5.7', 'event', 'Election of 1860', 'November 1860', 1860,
    'Four-way presidential race won by Republican Abraham Lincoln with about 40 percent of the popular vote and no Southern electoral votes.',
    'Democrats split between Douglas and Breckinridge, and John Bell ran for the Constitutional Union Party.',
    'Southern leaders saw Lincoln\'s election as a threat to slavery and began secession.',
    'Use as the immediate cause of secession.', ['PCE', 'ARC'], ['south-carolina-secession', 'republican-party-1854', 'lincoln-douglas-debates'], [OS(14)]);
  E('south-carolina-secession', '5.7', 'event', 'Secession of the Deep South', 'December 1860 - February 1861', 1860,
    'South Carolina seceded on December 20, 1860, followed by six other Deep South states, which formed the Confederate States of America.',
    'Declarations of causes, such as South Carolina\'s, cited threats to slavery and Northern hostility.',
    'Lincoln refused to recognize secession, setting up the crisis at Fort Sumter.',
    'Use as primary-source evidence that slavery was central to secession.', ['ARC', 'PCE', 'NAT'], ['election-of-1860', 'fort-sumter', 'crittenden-compromise'], [OS(15)], { y2: 1861 });
  E('crittenden-compromise', '5.7', 'law', 'Crittenden Compromise', 'December 1860', 1860,
    'Proposed constitutional amendments to extend the Missouri Compromise line to the Pacific and protect slavery south of it.',
    'Lincoln and Republicans rejected it because it allowed slavery to expand.',
    'Its failure ended the last major attempt to prevent war through compromise.',
    'Use for the limits of compromise.', ['PCE', 'ARC'], ['south-carolina-secession', 'election-of-1860'], [OS(15)]);
  E('fort-sumter', '5.7', 'war', 'Fort Sumter', 'April 1861', 1861,
    'Confederate bombardment of the federal fort in Charleston Harbor, which began the Civil War.',
    'Lincoln sent supplies, not reinforcements, and the Confederates fired first.',
    'Lincoln called for troops, leading four more Southern states to secede.',
    'Use as the start of the war.', ['WOR', 'PCE'], ['south-carolina-secession', 'border-states-civil-war'], [OS(15)]);
  E('border-states-civil-war', '5.7', 'event', 'Border states in the Civil War', '1861', 1861,
    'Slave states (Delaware, Maryland, Kentucky, Missouri) that stayed in the Union.',
    'Lincoln worked carefully to keep them loyal, including limiting early emancipation.',
    'Their loyalty gave the Union men, resources and strategic positions.',
    'Use for Lincoln\'s early cautious policy.', ['GEO', 'PCE', 'WOR'], ['fort-sumter', 'emancipation-proclamation'], [OS(15)]);
  E('union-confederate-resources', '5.8', 'war', 'Union and Confederate advantages', '1861-1865', 1861,
    'The Union had more people (about 22 million vs. 9 million, including 3.5 million enslaved), industry, railroads and a navy; the Confederacy had defensive terrain, military leadership and the cotton export economy.',
    'Confederates hoped for European recognition.',
    'Union resources and the later war of attrition decided the outcome.',
    'Use for causes of Union victory.', ['WXT', 'WOR', 'GEO'], ['anaconda-plan', 'confederate-diplomacy'], [OS(15)], { sk: ['comp', 'cause'], y2: 1865 });
  E('anaconda-plan', '5.8', 'war', 'Anaconda Plan', '1861', 1861,
    'Union strategy of blockading Southern ports, controlling the Mississippi and squeezing the Confederacy.',
    'General Winfield Scott proposed it at the start of the war.',
    'The blockade and river campaigns eventually crippled the Southern economy.',
    'Use for Union strategy.', ['WOR', 'GEO'], ['union-confederate-resources', 'gettysburg-vicksburg-1863'], [OS(15)]);
  E('antietam', '5.8', 'war', 'Battle of Antietam', 'September 17, 1862', 1862,
    'Bloodiest single day of the war, in which Union forces halted Lee\'s invasion of Maryland.',
    'It was a tactical draw but a strategic Union success.',
    'It gave Lincoln the opportunity to issue the preliminary Emancipation Proclamation and discouraged European intervention.',
    'Use as a turning point linked to emancipation.', ['WOR', 'ARC'], ['emancipation-proclamation', 'confederate-diplomacy'], [OS(15)]);
  E('gettysburg-vicksburg-1863', '5.8', 'war', 'Gettysburg and Vicksburg', 'July 1863', 1863,
    'Union victories: Gettysburg ended Lee\'s second invasion of the North, and Vicksburg gave the Union control of the Mississippi River.',
    'They happened within days of each other.',
    'They are seen as the turning point of the war and ended Confederate hopes for foreign help.',
    'Use for the military turning point.', ['WOR', 'GEO'], ['anaconda-plan', 'gettysburg-address', 'shermans-march'], [OS(15)]);
  E('shermans-march', '5.8', 'war', "Sherman's March to the Sea", 'November-December 1864', 1864,
    'Union campaign through Georgia that destroyed railroads, farms and supplies.',
    'Sherman aimed to break the Confederacy\'s ability and will to fight, a strategy called total war.',
    'It contributed to Lincoln\'s reelection and Southern defeat but left bitter memories in the South.',
    'Use for total war and its legacy.', ['WOR', 'GEO'], ['gettysburg-vicksburg-1863', 'union-confederate-resources'], [OS(15)]);
  E('usct', '5.8', 'war', 'United States Colored Troops', '1863-1865', 1863,
    'Black regiments in the Union Army; about 180,000 Black men served, including the 54th Massachusetts at Fort Wagner.',
    'After the Emancipation Proclamation, the Union recruited Black soldiers, who were paid less at first and faced discrimination.',
    'Their service strengthened claims to citizenship and helped win the war.',
    'Use for Black agency and citizenship claims.', ['SOC', 'WOR', 'NAT'], ['emancipation-proclamation', '14th-amendment'], [OS(15)]);
  E('confederate-diplomacy', '5.8', 'diplomacy', 'Confederate diplomacy and "King Cotton"', '1861-1865', 1861,
    'Confederate effort to win British and French recognition by using cotton as leverage.',
    'Britain had cotton stockpiles and other sources, and public opinion turned against the Confederacy after emancipation.',
    'No major power recognized the Confederacy.',
    'Use for the war\'s international dimension.', ['WOR', 'WXT'], ['antietam', 'union-confederate-resources'], [OS(15)]);
  E('emancipation-proclamation', '5.9', 'source', 'Emancipation Proclamation', 'January 1, 1863', 1863,
    'Lincoln\'s order declaring enslaved people in Confederate-held areas free.',
    'It was issued as a war measure under his powers as commander in chief and exempted the border states and some Union-held areas.',
    'It made the war about freedom, allowed Black enlistment and discouraged foreign intervention.',
    'Use for war aims and executive power.', ['NAT', 'WOR', 'SOC'], ['antietam', 'usct', '13th-amendment', 'border-states-civil-war'], [NARA('emancipation-proclamation', 'Emancipation Proclamation (1863)'), OS(15)], { sk: ['src', 'cause'] });
  E('gettysburg-address', '5.9', 'source', 'Gettysburg Address', 'November 19, 1863', 1863,
    'Brief speech in which Lincoln reframed the war as a test of whether a nation "conceived in Liberty" and equality could endure.',
    'He spoke at the dedication of a national cemetery.',
    'It tied the Union cause to the Declaration of Independence and a "new birth of freedom".',
    'Use as a primary source on war aims.', ['NAT', 'WOR'], ['emancipation-proclamation', 'gettysburg-vicksburg-1863'], [OS(15)], { sk: ['src', 'cc'] });
  E('habeas-corpus-civil-war', '5.9', 'event', 'Suspension of habeas corpus', '1861-1863', 1861,
    'Lincoln suspended the writ of habeas corpus to arrest suspected disloyal people without trial, first in Maryland.',
    'Chief Justice Taney held in Ex parte Merryman that only Congress could suspend it; Congress later authorized suspension in 1863.',
    'It raised questions about executive power and civil liberties in wartime.',
    'Use for security versus liberty.', ['PCE', 'NAT'], ['civil-war-conscription', 'border-states-civil-war'], [OS(15)]);
  E('civil-war-conscription', '5.9', 'law', 'Conscription and the draft riots', '1862-1865', 1863,
    'Both governments enacted drafts; the Union\'s 1863 Enrollment Act allowed the wealthy to hire substitutes or pay $300.',
    'Draft riots in New York City in July 1863 targeted Black residents and Republicans.',
    'Conscription showed the strain of war and class and racial tensions.',
    'Use for wartime home front effects.', ['PCE', 'SOC', 'WOR'], ['habeas-corpus-civil-war', 'usct'], [OS(15)]);
  E('homestead-act', '5.9', 'law', 'Homestead Act (1862)', '1862', 1862,
    'Law offering 160 acres of public land to settlers who lived on and improved it for five years.',
    'With Southern members gone, Republicans passed laws that earlier Congresses had blocked.',
    'It encouraged western settlement and fit Republican free-labor ideals, though many claims went to speculators and railroads.',
    'Use for federal support for western development.', ['GEO', 'MIG', 'WXT'], ['morrill-act', 'pacific-railway-act'], [OS(15)]);
  E('morrill-act', '5.9', 'law', 'Morrill Land-Grant Act (1862)', '1862', 1862,
    'Law giving states federal land to sell to fund colleges teaching agriculture and mechanical arts.',
    'It was part of the Republican wartime program.',
    'It expanded public higher education.',
    'Use for the wartime expansion of federal power.', ['WXT', 'PCE', 'SOC'], ['homestead-act', 'pacific-railway-act'], [OS(15)]);
  E('pacific-railway-act', '5.9', 'law', 'Pacific Railway Act (1862)', '1862', 1862,
    'Law authorizing federal loans and land grants to build a transcontinental railroad.',
    'It was passed with Southern opposition absent.',
    'It led to the 1869 completion of the railroad and began large federal subsidies to business.',
    'Use for the role of government in economic growth.', ['WXT', 'GEO', 'PCE'], ['homestead-act', 'morrill-act'], [OS(15)]);
  E('13th-amendment', '5.10', 'law', 'Thirteenth Amendment', '1865', 1865,
    'Constitutional amendment abolishing slavery and involuntary servitude except as punishment for crime.',
    'Lincoln pressed for it in early 1865 after the Emancipation Proclamation proved legally limited.',
    'It ended slavery nationwide, but the crime exception later allowed exploitative convict leasing.',
    'Use for the legal end of slavery.', ['NAT', 'PCE', 'SOC'], ['emancipation-proclamation', 'black-codes', '14th-amendment'], [NARA('13th-amendment', '13th Amendment (1865)'), OS(16)]);
  E('presidential-reconstruction', '5.10', 'reform', 'Presidential Reconstruction', '1865-1866', 1865,
    'Lincoln\'s and Andrew Johnson\'s lenient plans, offering amnesty and quick readmission to Southern states with few conditions.',
    'Johnson pardoned many former Confederates, and Southern states elected ex-Confederate leaders.',
    'Southern passage of Black Codes led Congress to reject Johnson\'s approach.',
    'Use for debates over how to reconstruct the Union.', ['PCE', 'NAT'], ['black-codes', 'radical-republicans', 'johnson-impeachment'], [OS(16)], { y2: 1866 });
  E('black-codes', '5.10', 'law', 'Black Codes', '1865-1866', 1865,
    'Southern state laws restricting freedpeople\'s rights, including labor contracts, vagrancy laws and bans on owning land or testifying against whites.',
    'They were an effort to keep Black labor under white control.',
    'They enraged Northerners and led to the Civil Rights Act of 1866 and the 14th Amendment.',
    'Use for Southern resistance to emancipation.', ['SOC', 'PCE', 'NAT'], ['presidential-reconstruction', '14th-amendment', 'sharecropping-reconstruction'], [OS(16)]);
  E('radical-republicans', '5.10', 'movement', 'Radical Republicans', '1860s', 1865,
    'Republican faction led by Thaddeus Stevens and Charles Sumner that favored protecting Black rights and punishing the Confederate elite.',
    'They gained strength after the Black Codes and Johnson\'s vetoes.',
    'They shaped Congressional Reconstruction and the 14th and 15th Amendments.',
    'Use for the political leadership of Reconstruction.', ['PCE', 'NAT'], ['reconstruction-acts-1867', '14th-amendment', 'johnson-impeachment'], [OS(16)]);
  E('freedmens-bureau', '5.10', 'institution', "Freedmen's Bureau", '1865-1872', 1865,
    'Federal agency that provided food, schools, legal aid and labor contract oversight to freedpeople.',
    'Congress created it in March 1865; Johnson vetoed its extension in 1866, and Congress overrode him.',
    'It helped found schools and colleges, but it never distributed land as promised ("forty acres and a mule" was largely reversed).',
    'Use for federal support of freedpeople and its limits.', ['SOC', 'PCE'], ['presidential-reconstruction', 'sharecropping-reconstruction'], [OS(16)], { y2: 1872 });
  E('14th-amendment', '5.10', 'law', 'Fourteenth Amendment', '1868', 1868,
    'Constitutional amendment granting citizenship to all persons born in the United States and guaranteeing equal protection and due process.',
    'It overturned Dred Scott and responded to the Black Codes; Southern states had to ratify it to rejoin the Union.',
    'It became the basis for many later civil rights and civil liberties cases.',
    'Use for changes in citizenship and rights.', ['NAT', 'PCE', 'SOC'], ['black-codes', '15th-amendment', 'slaughterhouse-cases', 'dred-scott-v-sandford'], [NARA('14th-amendment', '14th Amendment (1868)'), OS(16)]);
  E('reconstruction-acts-1867', '5.10', 'law', 'Reconstruction Acts (1867)', '1867', 1867,
    'Laws dividing the South (except Tennessee) into five military districts and requiring new state constitutions with Black male suffrage.',
    'Congress passed them over Johnson\'s veto after Southern states refused the 14th Amendment.',
    'They allowed Black men to vote and hold office and began Congressional Reconstruction.',
    'Use for Congress taking control of Reconstruction.', ['PCE', 'NAT', 'SOC'], ['radical-republicans', 'johnson-impeachment', 'black-officeholders-reconstruction'], [OS(16)]);
  E('johnson-impeachment', '5.10', 'event', 'Impeachment of Andrew Johnson', '1868', 1868,
    'House impeachment of Johnson for violating the Tenure of Office Act; the Senate acquitted him by one vote.',
    'Johnson\'s clash with Congress over Reconstruction led to the charge.',
    'The acquittal preserved presidential independence but weakened Johnson politically.',
    'Use for the conflict between President and Congress.', ['PCE'], ['radical-republicans', 'reconstruction-acts-1867', 'presidential-reconstruction'], [OS(16)]);
  E('15th-amendment', '5.10', 'law', 'Fifteenth Amendment', '1870', 1870,
    'Constitutional amendment prohibiting denial of the vote based on race, color or previous condition of servitude.',
    'It did not protect against literacy tests or poll taxes, and it did not cover women.',
    'It enfranchised Black men but later states circumvented it.',
    'Use for suffrage and its limits.', ['NAT', 'PCE', 'SOC'], ['14th-amendment', 'suffrage-split-1869', 'black-officeholders-reconstruction'], [NARA('15th-amendment', '15th Amendment (1870)'), OS(16)]);
  E('black-officeholders-reconstruction', '5.10', 'social', 'Black officeholders during Reconstruction', '1867-1877', 1868,
    'About 2,000 Black men held public office, including Hiram Revels and Blanche K. Bruce in the Senate and many in state legislatures.',
    'They served in governments that built schools, hospitals and roads and expanded civil rights.',
    'Their service showed Black political capacity, and white Southern opponents attacked them as "corrupt".',
    'Use for Reconstruction achievements.', ['PCE', 'SOC', 'NAT'], ['reconstruction-acts-1867', '15th-amendment', 'klan-reconstruction'], [OS(16)], { y2: 1877 });
  E('suffrage-split-1869', '5.10', 'movement', 'Split in the woman suffrage movement', '1869', 1869,
    'Disagreement over the 15th Amendment led to two groups: the National Woman Suffrage Association (Stanton and Anthony), which opposed it without women, and the American Woman Suffrage Association (Lucy Stone), which supported it.',
    'Many reformers had expected universal suffrage after the war.',
    'It divided the women\'s movement until 1890.',
    'Use for tensions in rights movements.', ['SOC', 'NAT', 'PCE'], ['15th-amendment'], [OS(16)]);
  E('sharecropping-reconstruction', '5.11', 'economic', 'Sharecropping in Reconstruction', '1865-1877', 1867,
    'Labor system in which landless freedpeople farmed land owned by others for a share of the crop.',
    'Without land redistribution and with little cash, freedpeople and planters settled on the system.',
    'It gave Black families more autonomy than gang labor but often led to debt and poverty.',
    'Use for the limits of economic freedom.', ['WXT', 'SOC'], ['freedmens-bureau', 'black-codes', 'panic-of-1873'], [OS(16)], { y2: 1880 });
  E('klan-reconstruction', '5.11', 'movement', 'Ku Klux Klan and Reconstruction violence', '1866-1872', 1866,
    'Secret white-supremacist terror groups that attacked Black voters, officeholders and their allies.',
    'Congress passed the Enforcement Acts (1870-1871) and the Ku Klux Klan Act to prosecute it.',
    'Federal action weakened the first Klan, but white paramilitary groups later used violence to end Republican rule.',
    'Use for resistance to Reconstruction.', ['SOC', 'PCE', 'NAT'], ['black-officeholders-reconstruction', 'slaughterhouse-cases'], [OS(16)], { y2: 1877 });
  E('panic-of-1873', '5.11', 'economic', 'Panic of 1873', '1873', 1873,
    'Financial crash and depression after railroad speculation collapsed.',
    'Northerners focused on economic problems and grew weary of Reconstruction.',
    'It contributed to Democratic gains in 1874 and the weakening of Northern commitment.',
    'Use as one cause of the end of Reconstruction.', ['WXT', 'PCE'], ['sharecropping-reconstruction', 'compromise-of-1877'], [OS(16)]);
  E('slaughterhouse-cases', '5.11', 'court', 'Slaughterhouse Cases', '1873', 1873,
    'Supreme Court decision interpreting the 14th Amendment\'s privileges or immunities clause narrowly.',
    'The case involved a Louisiana butchering monopoly, not race, but the ruling limited federal protection of civil rights.',
    'It weakened a tool for enforcing Black civil rights, and later decisions such as U.S. v. Cruikshank (1876) did the same.',
    'Use for the Court\'s role in ending Reconstruction.', ['PCE', 'NAT'], ['14th-amendment', 'klan-reconstruction'], [OS(16)]);
  E('compromise-of-1877', '5.11', 'event', 'Compromise of 1877', '1877', 1877,
    'Informal settlement of the disputed 1876 election: Rutherford Hayes became president, and federal troops left the remaining Southern states.',
    'Samuel Tilden won the popular vote but the electoral votes of three states were disputed.',
    'It ended Reconstruction, leaving Black Southerners with little federal protection.',
    'Use as the end of Reconstruction.', ['PCE', 'NAT', 'SOC'], ['panic-of-1873', 'klan-reconstruction', 'slaughterhouse-cases'], [OS(16)]);
  // Extra flashcards (comparisons and definitions), added 2026-12-08
  H.card({ id: 'ush5-c01', u: 5, t: '5.2', f: 'Manifest Destiny', b: "Belief that the United States was destined to spread across the continent (term from John O'Sullivan, 1845). Justified Texas annexation, the Oregon settlement (1846) and the Mexican-American War; often tied to ideas of racial and religious superiority." });
  H.card({ id: 'ush5-c02', u: 5, t: '5.3', f: 'Wilmot Proviso (1846) vs. Free-Soil Party (1848)', b: "Wilmot Proviso: proposed ban on slavery in land won from Mexico; passed the House, failed in the Senate, split votes by section. Free-Soil Party: built on that idea, opposed slavery's expansion to protect free white labor; ran Martin Van Buren in 1848; a forerunner of the Republican Party." });
  H.card({ id: 'ush5-c03', u: 5, t: '5.4', f: 'Compromise of 1850 vs. Kansas-Nebraska Act (1854)', b: '1850: California free, popular sovereignty in Utah and New Mexico, slave trade banned in D.C., stronger Fugitive Slave Act. 1854: popular sovereignty in Kansas and Nebraska, repealing the Missouri line; led to "Bleeding Kansas" and the Republican Party.' });
  H.card({ id: 'ush5-c04', u: 5, t: '5.5', f: 'Free labor ideology', b: "Northern belief that wage earners could rise to own farms or shops; slavery degraded labor and blocked opportunity. Central to the Republican Party's opposition to slavery's expansion. Contrast: George Fitzhugh argued Northern wage workers were worse off than the enslaved." });
  H.card({ id: 'ush5-c05', u: 5, t: '5.6', f: 'Dred Scott v. Sandford (1857)', b: 'Taney Court: Black Americans were not citizens and could not sue; Congress could not ban slavery in territories (Missouri Compromise unconstitutional). Undercut popular sovereignty and the Republican platform; deepened sectional crisis.' });
  H.card({ id: 'ush5-c06', u: 5, t: '5.6', f: 'Lincoln vs. Douglas (1858)', b: 'Lincoln: slavery is a moral wrong; stop its expansion; "a house divided against itself cannot stand." Douglas: popular sovereignty; Freeport Doctrine (territories could block slavery by not passing slave codes). Douglas won the Senate seat; Lincoln gained national stature.' });
  H.card({ id: 'ush5-c07', u: 5, t: '5.7', f: 'Union vs. Confederate advantages', b: 'Union: larger population, most factories and railroads, navy, established government. Confederacy: fighting a defensive war on home ground, experienced officers, hope for European recognition through cotton ("King Cotton"), which failed.' });
  H.card({ id: 'ush5-c08', u: 5, t: '5.8', f: 'Emancipation Proclamation (1863) vs. Thirteenth Amendment (1865)', b: 'Proclamation: war measure freeing enslaved people in areas still in rebellion; exempted border states; allowed Black enlistment. Thirteenth Amendment: abolished slavery everywhere in the United States, except as punishment for crime.' });
  H.card({ id: 'ush5-c09', u: 5, t: '5.9', f: 'Presidential vs. Congressional (Radical) Reconstruction', b: "Presidential (Lincoln's Ten Percent Plan, Johnson): quick readmission, pardons, little protection for freedpeople. Congressional: Civil Rights Act of 1866, Fourteenth and Fifteenth Amendments, Reconstruction Acts (1867) with military districts and Black male suffrage." });
  H.card({ id: 'ush5-c10', u: 5, t: '5.10', f: 'Sharecropping vs. crop-lien system', b: "Sharecropping: families farmed a landowner's land for a share of the crop. Crop lien: merchants advanced supplies on credit against the future crop, often at high interest. Together they trapped many Black and poor white farmers in debt." });
})();
