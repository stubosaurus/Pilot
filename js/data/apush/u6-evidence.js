// AP U.S. History Unit 6: evidence (see docs/apush-plan.md). Uses window.HIST helpers from core.js.
(function () {
  const H = window.HIST;
  const OS = "https://openstax.org/books/us-history/pages/";
  const NA = "https://www.archives.gov/milestone-documents/";
  const os = (slug, title) => ({ t: "OpenStax U.S. History, " + title, url: OS + slug });
  const W1 = os("17-1-the-westward-spirit", "17.1 The Westward Spirit");
  const W2 = os("17-2-homesteading-dreams-and-realities", "17.2 Homesteading: Dreams and Realities");
  const W3 = os("17-3-making-a-living-in-gold-and-cattle", "17.3 Making a Living in Gold and Cattle");
  const W4 = os("17-4-the-loss-of-american-indian-life-and-culture", "17.4 The Loss of American Indian Life and Culture");
  const W5 = os("17-5-the-impact-of-expansion-on-chinese-immigrants-and-hispanic-citizens", "17.5 The Impact of Expansion on Chinese Immigrants and Hispanic Citizens");
  const I1 = os("18-1-inventors-of-the-age", "18.1 Inventors of the Age");
  const I2 = os("18-2-from-invention-to-industrial-growth", "18.2 From Invention to Industrial Growth");
  const I3 = os("18-3-building-industrial-america-on-the-backs-of-labor", "18.3 Building Industrial America on the Backs of Labor");
  const I4 = os("18-4-a-new-american-consumer-culture", "18.4 A New American Consumer Culture");
  const U1 = os("19-1-urbanization-and-its-challenges", "19.1 Urbanization and Its Challenges");
  const U2 = os("19-2-the-african-american-great-migration-and-new-european-immigration", "19.2 The African American Great Migration and New European Immigration");
  const U3 = os("19-3-relief-from-the-chaos-of-urban-life", "19.3 Relief from the Chaos of Urban Life");
  const U4 = os("19-4-change-reflected-in-thought-and-writing", "19.4 Change Reflected in Thought and Writing");
  const P1 = os("20-1-political-corruption-in-postbellum-america", "20.1 Political Corruption in Postbellum America");
  const P2 = os("20-2-the-key-political-issues-patronage-tariffs-and-gold", "20.2 The Key Political Issues: Patronage, Tariffs, and Gold");
  const P3 = os("20-3-farmers-revolt-in-the-populist-era", "20.3 Farmers Revolt in the Populist Era");
  const P4 = os("20-4-social-and-labor-unrest-in-the-1890s", "20.4 Social and Labor Unrest in the 1890s");
  const R4 = os("16-4-the-collapse-of-reconstruction", "16.4 The Collapse of Reconstruction");
  const V2 = os("21-2-progressivism-at-the-grassroots-level", "21.2 Progressivism at the Grassroots Level");
  const V3 = os("21-3-new-voices-for-women-and-african-americans", "21.3 New Voices for Women and African Americans");

  // 6.2 Westward expansion: economic development
  H.ev({ id: "ev-transcontinental-railroad", u: 6, t: ["6.2", "6.6"], sk: ["cause", "cc"], type: "event", name: "First transcontinental railroad", date: "Completed May 10, 1869", y: 1869,
    def: "A rail link between the Missouri valley and California, built by the Union Pacific (westward) and Central Pacific (eastward) and joined at Promontory Summit, Utah Territory.",
    ctx: "The Pacific Railway Acts of 1862 and 1864 gave the companies federal loans and huge land grants; Irish and Civil War veteran crews built the UP line and thousands of Chinese immigrants did most of the dangerous CP work in the Sierra Nevada.",
    sig: "It tied western land, mines and ranches to eastern and world markets and showed how federal subsidy, not pure free enterprise, drove western development.",
    causes: "Republican support for a free-labor West, the absence of Southern opposition in the wartime Congress, and the desire to bind California to the Union.",
    effects: "More lines followed (Northern Pacific, Santa Fe, Great Northern); settlers, cattle and wheat moved quickly, the bison and Plains nations were undermined, and railroads became the nation's first big businesses.",
    th: ["WXT", "GEO", "MIG", "PCE"], rel: ["ev-cattle-kingdom", "ev-bison-destruction", "ev-chinese-exclusion-act", "ev-grange-movement"],
    use: "Use it to show that the federal government actively promoted western economic development (land grants, loans), qualifying any claim that the Gilded Age economy was purely laissez-faire.",
    essays: ["western development", "role of government in the economy", "industrialization"],
    src: [{ t: "National Archives, Pacific Railway Act (1862)", url: NA + "pacific-railway-act" }, W3] });
  H.ev({ id: "ev-cattle-kingdom", u: 6, t: ["6.2"], sk: ["cause", "cc"], type: "economic", name: "Cattle kingdom and the long drive", date: "c. 1866–1887", y: 1866, y2: 1887,
    def: "The open-range cattle industry in which cowboys drove Texas longhorns north to railheads in Kansas (such as Abilene and Dodge City) for shipment to Chicago packinghouses.",
    ctx: "Rail lines reaching the Plains after the Civil War, cheap grazing on public land, and rising urban demand for beef made ranching profitable; many cowboys were Mexican American or African American, and ranching drew on Mexican vaquero techniques.",
    sig: "It linked the West to industrial meatpacking and refrigerated rail cars, showing how national markets reshaped the western economy.",
    causes: "Railroad expansion, eastern urban growth, the removal of bison and Plains nations, and open public grazing land.",
    effects: "Overgrazing, falling prices, the severe winter of 1886–1887, and barbed-wire fencing by homesteaders ended the open range; corporate ranches on fenced land replaced the long drive.",
    th: ["WXT", "GEO", "MIG"], rel: ["ev-transcontinental-railroad", "ev-barbed-wire", "ev-bison-destruction"],
    use: "Use it as evidence of the environmental limits of western exploitation and of the shift from small, open-range enterprise to consolidated, market-driven business.",
    essays: ["western development", "environment and economy"], src: [W3] });
  H.ev({ id: "ev-barbed-wire", u: 6, t: ["6.2"], sk: ["cause"], type: "economic", name: "Barbed wire", date: "Patented 1874 (Joseph Glidden)", y: 1874,
    def: "Cheap twisted wire with sharp barbs that let farmers and ranchers fence land on the treeless Great Plains.",
    ctx: "The Plains lacked wood and stone for fences; homesteaders needed to keep cattle out of crops, and ranchers wanted to control water and grass.",
    sig: "It ended the open range and is a clear example of technology adapting settlers to a difficult environment.",
    causes: "Scarce timber, conflict between ranchers and farmers, and growing settlement under the Homestead Act.",
    effects: "Range wars over fencing, the end of the long drive, and more intensive farming together with steel plows, windmills and dry farming.",
    th: ["WXT", "GEO"], rel: ["ev-cattle-kingdom"],
    use: "Use it in a causation argument about how technology made Plains settlement possible, alongside railroads, steel plows and windmills.",
    essays: ["western settlement", "technology"], src: [W2, W3] });
  H.ev({ id: "ev-western-mining-frontier", u: 6, t: ["6.2", "6.3"], sk: ["cc", "comp"], type: "economic", name: "Mining frontier", date: "1859–1890s", y: 1859, y2: 1896,
    def: "Waves of gold, silver and copper rushes (Comstock Lode in Nevada, Colorado, the Black Hills, Montana) that created boomtowns and then large corporate mines.",
    ctx: "After the California Gold Rush, prospectors spread across the interior West; shallow deposits ran out quickly, and deep mining required expensive machinery and capital.",
    sig: "It shows the pattern of western development: individual rushes followed by eastern and foreign investment, wage labor and corporate control.",
    causes: "Discoveries of ore, railroads, and eastern and British capital.",
    effects: "Rapid territorial organization and statehood, conflict with Native nations (Black Hills), diverse and mostly male boomtowns, environmental damage, and mining labor conflict.",
    th: ["WXT", "GEO", "MIG"], rel: ["ev-little-bighorn", "ev-free-silver-debate"],
    use: "Use it to argue that the 'individualist' frontier quickly became an extension of industrial capitalism, or to explain why western silver states backed free silver.",
    essays: ["western development", "continuity and change in the West"], src: [W3] });
  H.ev({ id: "ev-grange-movement", u: 6, t: ["6.2", "6.12"], sk: ["cause", "comp"], type: "movement", name: "The Grange (Patrons of Husbandry)", date: "Founded 1867", y: 1867,
    def: "A farmers' organization founded by Oliver Kelley that began as a social and educational society and became a vehicle for cooperatives and railroad regulation.",
    ctx: "Farmers faced falling crop prices, high railroad and grain-elevator rates, debt, and isolation as they produced for distant markets.",
    sig: "Its state 'Granger laws' in the Midwest were the first major attempts to regulate railroads and grain elevators, leading to Munn v. Illinois.",
    causes: "Deflation, dependence on railroads and middlemen, and rural isolation.",
    effects: "Granger laws, cooperative buying and selling, Munn v. Illinois (1877), and a model of organization for the later Farmers' Alliances and Populists.",
    th: ["PCE", "WXT", "SOC"], rel: ["ev-munn-v-illinois", "ev-farmers-alliances", "ev-interstate-commerce-act"],
    use: "Use it as the first step in a CCOT chain of agrarian protest (Grange, Alliances, Populists, Progressive regulation) showing farmers turning to government against corporate power.",
    essays: ["agrarian protest", "railroad regulation"], src: [P3] });
  H.ev({ id: "ev-farmers-alliances", u: 6, t: ["6.2", "6.13"], sk: ["cause", "comp"], type: "movement", name: "Farmers' Alliances and the Ocala Demands", date: "1870s–1890 (Ocala Demands, 1890)", y: 1890,
    def: "Regional farmer organizations (Southern, Northwestern, and the Colored Farmers' National Alliance) that ran cooperatives and in 1890 issued the Ocala Demands, including a federal subtreasury plan.",
    ctx: "Cooperatives often failed for lack of credit, so Alliance leaders turned to political demands: cheaper money, credit backed by stored crops, and regulation or public ownership of railroads.",
    sig: "The Alliances turned economic grievances into a political program and became the core of the People's (Populist) Party.",
    causes: "Crop-lien debt in the South, falling prices, tight money, and the limited success of the Grange.",
    effects: "Alliance-backed candidates won seats in 1890; the movement formed the People's Party in 1892. Black and white Alliances cooperated in places, but racial division limited them.",
    th: ["PCE", "WXT", "SOC"], rel: ["ev-grange-movement", "ev-omaha-platform", "ev-sharecropping-crop-lien"],
    use: "Use the subtreasury plan as evidence that farmers sought an active federal role in the economy, anticipating later New Deal farm credit programs.",
    essays: ["agrarian protest", "role of government"], src: [P3] });

  // 6.3 Westward expansion: social and cultural development
  H.ev({ id: "ev-bison-destruction", u: 6, t: ["6.3", "6.2"], sk: ["cause"], type: "event", name: "Destruction of the bison herds", date: "c. 1870–1885", y: 1870, y2: 1885,
    def: "The near-extermination of the Plains bison by commercial hide hunters, sport hunters and railroad expansion, reducing herds of many millions to a tiny remnant by the late 1880s.",
    ctx: "New tanning methods created eastern and European demand for hides; railroads carried hunters in and hides out, and some army officers welcomed the slaughter as a way to force Plains nations onto reservations.",
    sig: "Plains nations such as the Lakota, Cheyenne and Comanche lost the economic and cultural base of their way of life, making military resistance much harder.",
    causes: "Market demand for hides, railroads, repeating rifles, and federal policy aimed at confining Native peoples.",
    effects: "Starvation and dependence on reservation rations, loss of independence for Plains nations, and later concern that helped inspire the conservation movement.",
    th: ["GEO", "MIG", "WXT"], rel: ["ev-transcontinental-railroad", "ev-little-bighorn", "ev-conservation-movement"],
    use: "Use it to explain how environmental change and market forces, not only military defeat, undermined American Indian sovereignty on the Plains.",
    essays: ["American Indian policy", "environment"], src: [W4] });
  H.ev({ id: "ev-little-bighorn", u: 6, t: ["6.3"], sk: ["cause"], type: "war", name: "Battle of the Little Bighorn and the Black Hills", date: "June 25–26, 1876", y: 1876,
    def: "Lakota and Northern Cheyenne warriors led by Sitting Bull and Crazy Horse destroyed part of Lt. Col. George Custer's 7th Cavalry in Montana Territory.",
    ctx: "The Fort Laramie Treaty of 1868 guaranteed the Black Hills to the Lakota, but a gold discovery after Custer's 1874 expedition brought miners, and the government demanded the land.",
    sig: "It was the most famous Native victory of the Plains Wars, but it hardened public opinion and led to military campaigns that forced the Lakota onto reservations.",
    causes: "Treaty violations, the Black Hills gold rush, and federal orders that all Lakota report to reservations.",
    effects: "The U.S. seized the Black Hills in 1877; Sitting Bull fled to Canada; Crazy Horse surrendered and was killed in custody. (In 1980 the Supreme Court ruled the taking unlawful and awarded compensation, which the Lakota have refused.)",
    th: ["MIG", "GEO", "PCE"], rel: ["ev-western-mining-frontier", "ev-bison-destruction", "ev-wounded-knee"],
    use: "Use it to show resistance and treaty-breaking: Native nations won battles but lost to the combined pressure of settlers, miners, the army and the market.",
    essays: ["American Indian resistance", "federal Indian policy"],
    src: [{ t: "National Archives, Treaty of Fort Laramie (1868)", url: NA + "fort-laramie-treaty" }, W4] });
  H.ev({ id: "ev-century-of-dishonor", u: 6, t: ["6.3"], sk: ["src", "cause"], type: "source", name: "Helen Hunt Jackson, A Century of Dishonor", date: "1881", y: 1881,
    def: "A book by reformer Helen Hunt Jackson documenting U.S. treaty violations and mistreatment of American Indian nations.",
    ctx: "Eastern reformers, many of them Protestant humanitarians, reacted to the Plains wars and the forced removal of the Ponca and others.",
    sig: "It built support for 'reform' of Indian policy, but most reformers favored assimilation and individual land ownership rather than tribal sovereignty.",
    causes: "Publicized injustices such as the Ponca removal and broken treaties.",
    effects: "It helped create the political climate for the Dawes Act (1887) and organizations such as the Indian Rights Association.",
    th: ["NAT", "MIG", "SOC"], rel: ["ev-dawes-act", "ev-indian-boarding-schools"],
    use: "Use it for sourcing: a sympathetic white reformer whose purpose was to change policy, yet whose movement produced assimilationist laws that cost Native nations land.",
    essays: ["American Indian policy", "reform"], src: [W4] });
  H.ev({ id: "ev-dawes-act", u: 6, t: ["6.3"], sk: ["cause", "cc"], type: "law", name: "Dawes Severalty Act", date: "February 8, 1887", y: 1887,
    def: "A federal law that divided reservation land into individual allotments (160 acres for a family head, smaller shares for others), promised citizenship to allottees, and sold 'surplus' land to settlers.",
    ctx: "Reformers and policymakers believed private property and farming would 'civilize' and assimilate American Indians, while settlers and railroads wanted reservation land.",
    sig: "It shifted policy from confining tribes on reservations to destroying tribal landholding and identity; it is the central law of assimilation.",
    causes: "Assimilationist reform (A Century of Dishonor), settler demand for land, and the end of large-scale military resistance.",
    effects: "Native landholdings fell from about 138 million acres in 1887 to about 48 million by 1934; tribal governments were weakened. The Indian Reorganization Act of 1934 ended allotment.",
    th: ["MIG", "NAT", "PCE"], rel: ["ev-century-of-dishonor", "ev-indian-boarding-schools", "ev-ghost-dance"],
    use: "Use it to show change in federal Indian policy (removal, then reservations, then assimilation) and continuity in the loss of Native land.",
    essays: ["federal Indian policy", "CCOT in American Indian life"], src: [{ t: "National Archives, Dawes Act (1887)", url: NA + "dawes-act" }, W4] });
  H.ev({ id: "ev-indian-boarding-schools", u: 6, t: ["6.3"], sk: ["cc"], type: "institution", name: "Indian boarding schools (Carlisle)", date: "Carlisle founded 1879", y: 1879,
    def: "Government and church schools, led by the Carlisle Indian Industrial School in Pennsylvania, that removed Native children from their families to replace their languages, religions and customs with English and Euro-American ways.",
    ctx: "Founder Richard Henry Pratt summed up the goal in 1892 as 'Kill the Indian in him, and save the man.' Students had their hair cut, names changed, and Native languages banned.",
    sig: "The schools were a cultural side of assimilation policy, aimed at children, and caused long-lasting harm to families and languages.",
    causes: "Assimilationist reform ideas and federal control over reservation life after the Plains wars.",
    effects: "Generations of disrupted families and language loss; some graduates also used their education to defend Native rights, and pan-Indian identity grew.",
    th: ["NAT", "SOC", "ARC"], rel: ["ev-dawes-act", "ev-century-of-dishonor"],
    use: "Pair with the Dawes Act to argue that assimilation targeted both land (economics) and culture (education, religion).",
    essays: ["federal Indian policy", "American identity"], src: [W4] });
  H.ev({ id: "ev-ghost-dance", u: 6, t: ["6.3"], sk: ["cause"], type: "movement", name: "Ghost Dance movement", date: "1889–1890", y: 1889, y2: 1890,
    def: "A religious movement begun by the Paiute prophet Wovoka that promised, through ritual dance, renewal of the land, return of the bison and of the dead, and the end of white domination.",
    ctx: "It spread rapidly among reservation peoples suffering hunger, cut rations and land loss; Lakota followers added the belief that special shirts would protect them.",
    sig: "Federal agents saw it as a threat and tried to suppress it, which led directly to the killing of Sitting Bull and the Wounded Knee massacre.",
    causes: "Reservation poverty, loss of the bison, the 1889 breakup of the Great Sioux Reservation, and cultural suppression.",
    effects: "Military intervention, the death of Sitting Bull (December 1890), and Wounded Knee.",
    th: ["ARC", "MIG", "SOC"], rel: ["ev-wounded-knee", "ev-dawes-act"],
    use: "Use it as evidence of cultural and spiritual resistance to assimilation, showing that Native responses were not only military.",
    essays: ["American Indian resistance"], src: [W4] });
  H.ev({ id: "ev-wounded-knee", u: 6, t: ["6.3"], sk: ["cc"], type: "event", name: "Wounded Knee massacre", date: "December 29, 1890", y: 1890,
    def: "U.S. soldiers of the 7th Cavalry killed roughly 150 to 300 Lakota men, women and children (estimates vary) at Wounded Knee Creek, South Dakota, while disarming Big Foot's band.",
    ctx: "It followed attempts to suppress the Ghost Dance and the killing of Sitting Bull by reservation police.",
    sig: "It is usually treated as the end of large-scale armed conflict between the U.S. army and Plains nations; it came the same year the Census Bureau declared the frontier line gone.",
    causes: "Fear of the Ghost Dance, military deployment to the reservations, and a struggle during disarmament.",
    effects: "Confinement on reservations and the assimilation era continued; Wounded Knee became a lasting symbol (the American Indian Movement occupied the site in 1973).",
    th: ["MIG", "PCE"], rel: ["ev-ghost-dance", "ev-little-bighorn", "ev-turner-frontier-thesis"],
    use: "Use it as an endpoint for an essay on the Plains wars or as a link to Period 8 Native activism (the 1973 occupation).",
    essays: ["American Indian policy", "end of the frontier"], src: [W4] });
  H.ev({ id: "ev-turner-frontier-thesis", u: 6, t: ["6.3", "6.14"], sk: ["src", "cc"], type: "idea", name: "Frederick Jackson Turner's frontier thesis", date: "1893", y: 1893,
    def: "Historian Frederick Jackson Turner argued in a paper delivered at the 1893 meeting of the American Historical Association in Chicago that the frontier had shaped American democracy, individualism and national character, and that its closing marked the end of an era.",
    ctx: "The 1890 census reported that a continuous line of frontier settlement no longer existed; the address came during the Panic of 1893 and the World's Columbian Exposition.",
    sig: "It was enormously influential and fed fears that the nation needed new frontiers, which some used to argue for overseas expansion.",
    causes: "The 1890 census report and anxieties about industrialization, immigration and class conflict.",
    effects: "Shaped how Americans understood the West for decades; later historians (the 'New Western History') criticized it for ignoring Native peoples, women, Mexican Americans, and the role of government and corporations.",
    th: ["NAT", "GEO", "WOR"], rel: ["ev-wounded-knee", "ev-panic-of-1893"],
    use: "Use it as an interpretation to qualify: Turner stressed individualism, but federal land grants, railroads and the army shaped the West. It also bridges to the 1890s imperialism debate in Unit 7.",
    essays: ["American identity", "historical interpretation of the West", "imperialism"], src: [W1] });
  H.ev({ id: "ev-conservation-movement", u: 6, t: ["6.3"], sk: ["cc"], type: "movement", name: "Early conservation and preservation", date: "1872–1892", y: 1872, y2: 1892,
    def: "Efforts to protect western land: Yellowstone became the first national park (1872), the Forest Reserve Act (1891) let presidents set aside forests, and John Muir founded the Sierra Club (1892).",
    ctx: "Rapid logging, mining, overgrazing and the near-extinction of the bison made some Americans fear the loss of the nation's natural heritage.",
    sig: "It began a lasting debate between preservationists such as Muir, who wanted wilderness kept untouched, and conservationists who wanted resources managed for efficient use.",
    causes: "Visible environmental destruction, romantic views of nature, and the perceived closing of the frontier.",
    effects: "National parks and forest reserves expanded; the debate shaped Theodore Roosevelt's Progressive conservation policy in Unit 7.",
    th: ["GEO", "PCE", "ARC"], rel: ["ev-bison-destruction", "ev-turner-frontier-thesis"],
    use: "Use it as the starting point of a CCOT essay on federal environmental policy (Gilded Age parks, Progressive conservation, 1970s environmental laws).",
    essays: ["environment", "role of government"], src: [W1] });
  H.ev({ id: "ev-exodusters", u: 6, t: ["6.3", "6.4"], sk: ["cause", "comp"], type: "social", name: "Exodusters", date: "1879–1880", y: 1879,
    def: "African Americans who left the South, mainly for Kansas, after Reconstruction ended; the name referred to the biblical Exodus.",
    ctx: "Leaders such as Benjamin 'Pap' Singleton promoted migration as violence, debt peonage and the end of federal protection worsened conditions for Black Southerners.",
    sig: "It is an early example of African American migration as a response to oppression and a search for land and political freedom.",
    causes: "The end of Reconstruction (1877), white supremacist violence, sharecropping debt, and hopes for homestead land.",
    effects: "Tens of thousands reached Kansas; many faced poverty and hostility, but Black towns such as Nicodemus were founded. It foreshadowed the Great Migration.",
    th: ["MIG", "SOC", "NAT"], rel: ["ev-sharecropping-crop-lien", "ev-jim-crow-disfranchisement"],
    use: "Use it to compare African American migration in Period 6 with the Great Migration of the 20th century (similar push factors, different destinations).",
    essays: ["migration", "African American experience after Reconstruction"], src: [W1] });
  H.ev({ id: "ev-chinese-exclusion-act", u: 6, t: ["6.3", "6.9"], sk: ["cause", "cc"], type: "law", name: "Chinese Exclusion Act", date: "May 6, 1882", y: 1882,
    def: "A federal law that suspended the immigration of Chinese laborers for ten years and barred Chinese immigrants from naturalized citizenship; it was the first major U.S. law to exclude a group by nationality.",
    ctx: "Chinese workers had built railroads and worked in mines and farms in the West; during hard times white workers, led in California by Denis Kearney's Workingmen's Party, blamed them for low wages.",
    sig: "It marked a turn from open immigration to federal restriction based on race and nationality.",
    causes: "Nativism, labor competition, the depression of the 1870s, and racial ideas about Asians.",
    effects: "Renewed by the Geary Act (1892) and made permanent in 1902; repealed only in 1943. Anti-Chinese violence (such as Rock Springs, 1885) continued. It became a model for later restriction such as the 1924 quota law.",
    th: ["MIG", "NAT", "PCE"], rel: ["ev-transcontinental-railroad", "ev-nativism-gilded-age", "ev-new-immigration"],
    use: "Use it as the starting point of a CCOT essay on immigration restriction (1882 exclusion, 1924 quotas, 1965 reform).",
    essays: ["immigration policy", "nativism", "American identity"], src: [{ t: "National Archives, Chinese Exclusion Act (1882)", url: NA + "chinese-exclusion-act" }, W5] });

  // 6.4 The New South
  H.ev({ id: "ev-henry-grady-new-south", u: 6, t: ["6.4"], sk: ["comp", "src"], type: "idea", name: "Henry Grady and the New South creed", date: "1886 speech", y: 1886,
    def: "Atlanta editor Henry Grady promoted a 'New South' of factories, railroads and northern investment, notably in an 1886 speech to the New England Society of New York.",
    ctx: "Southern boosters wanted to rebuild after the war by industrializing; Birmingham steel, Piedmont textile mills, tobacco (James B. Duke) and lumber grew.",
    sig: "The New South vision partly succeeded, but the region stayed mostly agricultural and poorer than the North, with much industry owned by northern capital.",
    causes: "Defeat in the Civil War, the end of Reconstruction, and the example of northern industrialization.",
    effects: "Growth of mill towns and southern industry, low wages, child labor in mills; Grady also reassured northerners that white Southerners could handle race relations, which supported Jim Crow.",
    th: ["WXT", "ARC", "SOC"], rel: ["ev-sharecropping-crop-lien", "ev-jim-crow-disfranchisement"],
    use: "Use it for sourcing (a booster's purpose was to attract investment) and to argue continuity: despite New South rhetoric, the southern economy still depended on cotton and cheap labor.",
    essays: ["New South", "regional economies"], src: [{ t: "Henry W. Grady, 'The New South' address, December 22, 1886" }, R4] });
  H.ev({ id: "ev-sharecropping-crop-lien", u: 6, t: ["6.4"], sk: ["cc"], type: "economic", name: "Sharecropping, tenancy and the crop-lien system", date: "1870s–1890s", y: 1870, y2: 1900,
    def: "Labor and credit arrangements in which landless farmers worked land for a share of the crop or rent and borrowed supplies against a lien on their future crop.",
    ctx: "Freedpeople lacked land and capital, and planters lacked cash for wages; country merchants charged high interest and demanded cotton.",
    sig: "It trapped many Black and poor white farmers in cycles of debt and kept the South tied to cotton monoculture.",
    causes: "Failure of land redistribution during Reconstruction, scarce credit, and planter control of land.",
    effects: "Rural poverty, soil exhaustion, dependence on falling cotton prices; grievances fed the Southern Farmers' Alliance and Populism.",
    th: ["WXT", "SOC"], rel: ["ev-farmers-alliances", "ev-henry-grady-new-south", "ev-exodusters"],
    use: "Use it to argue that emancipation brought legal freedom but continued economic dependence (continuity from slavery to the New South).",
    essays: ["New South", "African American life after Reconstruction"], src: [R4] });
  H.ev({ id: "ev-civil-rights-cases-1883", u: 6, t: ["6.4", "6.12"], sk: ["cause", "cc"], type: "court", name: "Civil Rights Cases", date: "1883", y: 1883,
    def: "Supreme Court decisions that struck down the Civil Rights Act of 1875, ruling that the Fourteenth Amendment barred discrimination by states, not by private businesses or individuals.",
    ctx: "Northern commitment to Reconstruction had faded after 1877, and the Court read the Reconstruction amendments narrowly.",
    sig: "It left African Americans without federal protection against segregation in hotels, theaters and railroads and opened the way for Jim Crow.",
    causes: "The end of Reconstruction and a narrow 'state action' reading of the Fourteenth Amendment.",
    effects: "Private and then state-mandated segregation spread; Congress did not pass another major civil rights law until 1957 and 1964.",
    th: ["PCE", "SOC", "NAT"], rel: ["ev-plessy-v-ferguson", "ev-jim-crow-disfranchisement"],
    use: "Pair with Plessy to show how the Supreme Court limited the Fourteenth Amendment, and link to the Civil Rights Act of 1964, which used the commerce power to reach private businesses.",
    essays: ["civil rights", "Supreme Court", "failure of Reconstruction"], src: [{ t: "Civil Rights Cases, 109 U.S. 3 (1883)" }, V3] });
  H.ev({ id: "ev-jim-crow-disfranchisement", u: 6, t: ["6.4"], sk: ["cause", "cc"], type: "law", name: "Jim Crow segregation and disfranchisement", date: "1880s–1900s (Mississippi constitution 1890)", y: 1890,
    def: "Southern state laws requiring racial segregation, and devices that removed Black men from voting, such as poll taxes, literacy and 'understanding' tests, white primaries and grandfather clauses.",
    ctx: "Mississippi's 1890 constitution led the way and other southern states followed; the Fifteenth Amendment was evaded because the laws did not mention race directly.",
    sig: "It created a one-party 'Solid South' and a legal system of white supremacy that lasted until the civil rights movement.",
    causes: "The end of Reconstruction, white fear of biracial Populist alliances, and permissive Supreme Court rulings (Williams v. Mississippi, 1898, upheld the Mississippi plan).",
    effects: "Black voter registration collapsed; many poor white voters were also disfranchised; segregation was upheld in Plessy.",
    th: ["PCE", "SOC", "NAT"], rel: ["ev-plessy-v-ferguson", "ev-civil-rights-cases-1883", "ev-ida-b-wells", "ev-omaha-platform"],
    use: "Use it to explain why the gains of Reconstruction were reversed, and as the 'before' for the 1960s Voting Rights Act in a CCOT essay.",
    essays: ["civil rights", "voting rights", "New South"], src: [V3, R4] });
  H.ev({ id: "ev-plessy-v-ferguson", u: 6, t: ["6.4", "6.12"], sk: ["cause", "cc"], type: "court", name: "Plessy v. Ferguson", date: "1896", y: 1896,
    def: "The Supreme Court (7–1) upheld a Louisiana law requiring separate railroad cars, ruling that 'separate but equal' facilities did not violate the Fourteenth Amendment.",
    ctx: "Homer Plessy's arrest was a planned test case organized by New Orleans Creoles of color; Justice John Marshall Harlan dissented that 'Our Constitution is color-blind.'",
    sig: "It gave constitutional approval to segregation, which spread to schools, transportation and public life across the South.",
    causes: "The Court's narrow reading of the Fourteenth Amendment and the national retreat from Reconstruction.",
    effects: "Segregation stood until Brown v. Board of Education (1954) rejected 'separate but equal' in public education.",
    th: ["PCE", "SOC", "NAT"], rel: ["ev-civil-rights-cases-1883", "ev-jim-crow-disfranchisement", "ev-atlanta-compromise"],
    use: "Use it as a turning point in a CCOT essay on civil rights (Fourteenth Amendment, Plessy, Brown) or as evidence of the failure of Reconstruction.",
    essays: ["civil rights", "Supreme Court"], src: [{ t: "National Archives, Plessy v. Ferguson (1896)", url: NA + "plessy-v-ferguson" }, V3] });
  H.ev({ id: "ev-ida-b-wells", u: 6, t: ["6.4", "6.11"], sk: ["src", "comp"], type: "person", name: "Ida B. Wells and the anti-lynching campaign", date: "1892 (Southern Horrors)", y: 1892,
    def: "A Black journalist from Memphis who, after three friends were lynched in 1892, documented lynching in pamphlets such as Southern Horrors (1892) and The Red Record (1895).",
    ctx: "Lynching of African Americans peaked in the 1890s; defenders claimed it punished crimes, but Wells showed that many victims were accused of no crime or were targeted for economic success.",
    sig: "She exposed lynching as a tool of white supremacy and economic control and took the campaign to northern and British audiences.",
    causes: "Racial violence, the lynching of her friends, and her work as an editor.",
    effects: "Her press was destroyed and she was driven from Memphis; she continued activism in Chicago and helped found the NAACP (1909) and Black women's clubs.",
    th: ["SOC", "NAT", "PCE"], rel: ["ev-jim-crow-disfranchisement", "ev-atlanta-compromise"],
    use: "Use her as evidence of African American resistance through journalism, and to compare her direct challenge with Booker T. Washington's accommodation.",
    essays: ["African American activism", "civil rights"], src: [V3] });
  H.ev({ id: "ev-atlanta-compromise", u: 6, t: ["6.4"], sk: ["comp", "src"], type: "source", name: "Booker T. Washington's Atlanta Compromise speech", date: "September 18, 1895", y: 1895,
    def: "A speech at the Cotton States and International Exposition in which Washington urged Black Southerners to focus on vocational education and economic progress and to accept social segregation for the time being.",
    ctx: "Washington led the Tuskegee Institute (founded 1881) in Alabama; Jim Crow and disfranchisement were spreading and lynching was common.",
    sig: "It made Washington the most influential Black leader of the era and won white philanthropic support, but critics such as W. E. B. Du Bois later attacked it as accepting inferior status.",
    causes: "Violence and segregation that made open protest dangerous; the New South demand for labor.",
    effects: "Support for industrial education; a long debate between accommodation and protest (Du Bois's Souls of Black Folk, 1903; Niagara Movement, 1905).",
    th: ["SOC", "NAT", "WXT"], rel: ["ev-plessy-v-ferguson", "ev-ida-b-wells", "ev-henry-grady-new-south"],
    use: "Use it for sourcing (audience of white Southern business leaders) and in a comparison of African American strategies (Washington, Wells, Du Bois).",
    essays: ["African American activism", "New South"], src: [{ t: "Booker T. Washington, Atlanta Exposition Address, September 18, 1895" }, V3] });

  // 6.5 Technological innovation
  H.ev({ id: "ev-bessemer-process", u: 6, t: ["6.5", "6.6"], sk: ["cause"], type: "economic", name: "Bessemer process and the steel age", date: "1850s patent; U.S. mills 1870s", y: 1875,
    def: "A method of blowing air through molten iron to remove impurities, making strong steel cheaply and in large quantities.",
    ctx: "Andrew Carnegie's Edgar Thomson Works near Pittsburgh (1875) used it; coal, iron ore from the Great Lakes, and railroads supplied the mills.",
    sig: "Cheap steel built railroads, bridges, skyscrapers and machines, and the U.S. became the world's leading steel producer by the 1890s.",
    causes: "British and American inventors (Henry Bessemer, William Kelly), abundant resources, and railroad demand.",
    effects: "Growth of giant steel firms (Carnegie Steel, U.S. Steel in 1901), new cities (Pittsburgh, Birmingham), and harsh working conditions in mills.",
    th: ["WXT", "GEO"], rel: ["ev-andrew-carnegie", "ev-homestead-strike"],
    use: "Use it as a cause in an essay on why the U.S. industrialized so rapidly after 1865: technology plus resources plus capital.",
    essays: ["industrialization", "technology"], src: [I1, I2] });
  H.ev({ id: "ev-edison-menlo-park", u: 6, t: ["6.5"], sk: ["cause"], type: "person", name: "Thomas Edison and electrification", date: "Menlo Park lab 1876; light bulb 1879; Pearl Street 1882", y: 1879,
    def: "Inventor whose Menlo Park, New Jersey, laboratory turned invention into an organized business, producing the phonograph, a practical incandescent light bulb, and the first central power station in New York (1882).",
    ctx: "Alongside Alexander Graham Bell's telephone (1876) and George Westinghouse's alternating-current system, Edison's work created new industries and consumer products.",
    sig: "The research laboratory model and electrification transformed factories, cities and homes, though most rural homes waited until the 1930s for electricity.",
    causes: "Patent protection, investor capital (J. P. Morgan backed Edison's company), and growing urban markets.",
    effects: "Electric lighting and streetcars, longer working hours in factories, new consumer goods, and companies such as General Electric (1892).",
    th: ["WXT", "ARC"], rel: ["ev-jp-morgan", "ev-department-stores-mail-order"],
    use: "Use it as specific evidence that innovation changed daily life and work, or to show the link between invention and finance capitalism.",
    essays: ["technology", "industrialization"], src: [I1] });
  H.ev({ id: "ev-department-stores-mail-order", u: 6, t: ["6.5", "6.10"], sk: ["cc"], type: "economic", name: "Department stores, mail-order catalogs and advertising", date: "1870s–1890s", y: 1872, y2: 1896,
    def: "New ways of selling mass-produced goods: big-city department stores (Macy's, Marshall Field's), mail-order catalogs (Montgomery Ward from 1872, later Sears, Roebuck), brand names and national advertising.",
    ctx: "Railroads, the postal system, and mass production made it possible to sell standardized goods nationwide; Rural Free Delivery began in 1896.",
    sig: "They created a national consumer culture, linked rural Americans to urban goods, and opened white-collar jobs for women as clerks.",
    causes: "Mass production, railroads, urban growth and a growing middle class.",
    effects: "Rising standards of living for many, decline of some small local merchants, and the rise of advertising as a major industry.",
    th: ["WXT", "ARC", "SOC"], rel: ["ev-middle-class-growth", "ev-edison-menlo-park"],
    use: "Use it to show how the Gilded Age began the consumer culture that expanded in the 1920s and 1950s (continuity and change).",
    essays: ["consumer culture", "middle class"], src: [I4] });

  // 6.6 Industrial capitalism
  H.ev({ id: "ev-standard-oil", u: 6, t: ["6.6", "6.12"], sk: ["cause", "comp"], type: "institution", name: "John D. Rockefeller and Standard Oil", date: "Founded 1870; trust 1882", y: 1870,
    def: "Rockefeller's oil-refining company, which by about 1880 controlled roughly 90 percent of U.S. refining through horizontal integration, secret railroad rebates, and buying or ruining rivals.",
    ctx: "The petroleum industry grew after the 1859 Pennsylvania oil strike; kerosene for lamps was the main product before automobiles.",
    sig: "It is the classic example of monopoly and of new legal forms (the trust, then the holding company) used to control an industry.",
    causes: "Cutthroat competition, efficiency gains, railroad rebates, and weak regulation.",
    effects: "Lower kerosene prices but monopoly power; public anger led to the Sherman Act (1890), Ida Tarbell's muckraking (1904), and the Court-ordered breakup in 1911.",
    th: ["WXT", "PCE"], rel: ["ev-trusts-holding-companies", "ev-sherman-antitrust-act", "ev-andrew-carnegie"],
    use: "Use it to compare horizontal integration (Rockefeller) with vertical integration (Carnegie), or to explain the rise of antitrust regulation.",
    essays: ["big business", "monopoly and regulation"], src: [I2] });
  H.ev({ id: "ev-andrew-carnegie", u: 6, t: ["6.6"], sk: ["comp"], type: "person", name: "Andrew Carnegie and Carnegie Steel", date: "1870s–1901", y: 1875, y2: 1901,
    def: "A Scottish immigrant who built the largest steel company in the U.S. through vertical integration (owning iron mines, coke ovens, ships and railroads as well as mills) and cost-cutting.",
    ctx: "Carnegie used the Bessemer and open-hearth processes and kept wages low and hours long; he sold Carnegie Steel to J. P. Morgan in 1901 for about 480 million dollars.",
    sig: "He symbolized both the 'self-made man' ideal and the contradiction of a philanthropist whose company crushed the Homestead strike.",
    causes: "Railroad demand for steel, new technology, and his management of costs.",
    effects: "Creation of U.S. Steel (1901); large gifts to libraries, universities and peace causes justified in his 'Gospel of Wealth'.",
    th: ["WXT", "SOC"], rel: ["ev-bessemer-process", "ev-gospel-of-wealth", "ev-homestead-strike", "ev-jp-morgan"],
    use: "Use him to complicate the 'robber baron' versus 'captain of industry' debate: philanthropy and efficiency on one side, harsh labor policy on the other.",
    essays: ["big business", "captains of industry or robber barons"], src: [I2] });
  H.ev({ id: "ev-jp-morgan", u: 6, t: ["6.6", "6.13"], sk: ["cause"], type: "person", name: "J. P. Morgan and finance capitalism", date: "1880s–1901", y: 1885, y2: 1901,
    def: "New York banker who reorganized bankrupt railroads (a process called 'Morganization'), consolidated industries, and created U.S. Steel, the first billion-dollar corporation, in 1901.",
    ctx: "Huge industrial firms needed capital from investment banks; bankers placed partners on many corporate boards (interlocking directorates).",
    sig: "He represents the shift of power from industrialists to financiers; in 1895 his syndicate supplied gold to the U.S. Treasury during the depression, showing private bankers' power over national finance.",
    causes: "Overbuilt railroads, the Panics of 1873 and 1893, and the capital demands of large-scale industry.",
    effects: "Greater consolidation, public fears of a 'money trust', and later reforms such as the Federal Reserve Act (1913).",
    th: ["WXT", "PCE"], rel: ["ev-andrew-carnegie", "ev-panic-of-1893", "ev-trusts-holding-companies"],
    use: "Use him as evidence that private finance had more power than the federal government over the money supply in the 1890s, a key context for Populist and Progressive reforms.",
    essays: ["big business", "banking and money"], src: [I2] });
  H.ev({ id: "ev-trusts-holding-companies", u: 6, t: ["6.6"], sk: ["cause"], type: "idea", name: "Pools, trusts, holding companies and integration", date: "1870s–1890s", y: 1882,
    def: "Business methods to limit competition: pools (agreements to divide markets), trusts (stockholders give shares to trustees, as in Standard Oil, 1882), holding companies (allowed by New Jersey law in 1889), and horizontal and vertical integration.",
    ctx: "Large fixed costs and price wars in railroads and industry pushed firms to combine; state laws made new corporate forms possible.",
    sig: "Consolidation created the large corporation, a defining feature of modern American capitalism.",
    causes: "Destructive competition, economies of scale, and the search for stable profits.",
    effects: "A merger wave in the 1890s, public alarm about monopoly, and federal antitrust law (Sherman Act).",
    th: ["WXT", "PCE"], rel: ["ev-standard-oil", "ev-sherman-antitrust-act", "ev-us-v-ec-knight"],
    use: "Define these terms precisely in essays: show how business combinations led to demands for federal regulation.",
    essays: ["big business", "regulation"], src: [I2] });
  H.ev({ id: "ev-social-darwinism", u: 6, t: ["6.6", "6.12"], sk: ["comp", "src"], type: "idea", name: "Social Darwinism and laissez-faire", date: "1870s–1890s", y: 1883,
    def: "The misapplication of Darwin's ideas to society, popularized by Herbert Spencer and William Graham Sumner (What Social Classes Owe to Each Other, 1883), claiming that competition rewarded the 'fittest' and that government aid to the poor was harmful.",
    ctx: "It fit older beliefs in self-reliance and the Horatio Alger 'rags to riches' stories, and justified laissez-faire policies.",
    sig: "It gave intellectual justification for the concentration of wealth and opposed regulation, unions and welfare.",
    causes: "Darwin's theory of evolution (1859), industrial inequality, and classical economics.",
    effects: "Opposed by reformers (Henry George, Edward Bellamy, Lester Frank Ward, the Social Gospel); its racial versions also fed nativism and imperialism.",
    th: ["ARC", "SOC", "PCE"], rel: ["ev-gospel-of-wealth", "ev-george-bellamy-critics", "ev-social-gospel"],
    use: "Use it to frame the central Gilded Age debate over the role of government, contrasting it with reformers who called for public action against poverty.",
    essays: ["ideas about wealth", "role of government"], src: [U4] });
  H.ev({ id: "ev-gospel-of-wealth", u: 6, t: ["6.6", "6.10"], sk: ["src", "comp"], type: "source", name: "Andrew Carnegie, 'Wealth' (the Gospel of Wealth)", date: "1889", y: 1889,
    def: "An essay by Carnegie arguing that great inequality was the price of progress, but that the rich had a duty to use their fortunes during their lives for the public good; he wrote that 'the man who dies thus rich dies disgraced.'",
    ctx: "It was published in the North American Review as critics attacked industrial fortunes and labor conflict grew.",
    sig: "It offered a middle position: accepting capitalism and inequality while promoting philanthropy (libraries, universities) instead of government action.",
    causes: "Carnegie's own wealth, Social Darwinist ideas, and growing public criticism of the rich.",
    effects: "Encouraged large-scale philanthropy (Carnegie libraries, foundations) that shaped American education and culture.",
    th: ["SOC", "ARC", "WXT"], rel: ["ev-andrew-carnegie", "ev-social-darwinism"],
    use: "Use it for sourcing (a wealthy author defending his class) and to contrast philanthropy with regulation and labor organization as responses to inequality.",
    essays: ["ideas about wealth"], src: [I2] });

  // 6.7 Labor
  H.ev({ id: "ev-great-railroad-strike-1877", u: 6, t: ["6.7"], sk: ["cause"], type: "event", name: "Great Railroad Strike", date: "July 1877", y: 1877,
    def: "A nationwide strike that began when the Baltimore and Ohio cut wages during the depression after the Panic of 1873; it spread to many cities and was put down by state militias and federal troops.",
    ctx: "The Panic of 1873 (set off by the failure of Jay Cooke's bank) caused years of unemployment and wage cuts; railroads were the largest employers.",
    sig: "It was the first major national strike and the first use of federal troops against strikers in peacetime, ordered by President Hayes.",
    causes: "Repeated wage cuts, depression, and anger at railroad power.",
    effects: "Around 100 people were killed; employers and governments built armories and strengthened militias, while workers turned to organizations such as the Knights of Labor.",
    th: ["WXT", "PCE", "SOC"], rel: ["ev-knights-of-labor", "ev-pullman-strike"],
    use: "Use it with Homestead and Pullman to show the pattern of government siding with business in Gilded Age labor conflicts.",
    essays: ["labor", "role of government"], src: [I3] });
  H.ev({ id: "ev-knights-of-labor", u: 6, t: ["6.7"], sk: ["comp"], type: "institution", name: "Knights of Labor", date: "Founded 1869; peak 1886", y: 1869, y2: 1886,
    def: "A national labor organization that, under Terence Powderly, admitted skilled and unskilled workers, women and African Americans (but excluded Chinese workers) and sought an eight-hour day, cooperatives and an end to child labor.",
    ctx: "It grew rapidly after a successful 1885 strike against Jay Gould's railroads, reaching roughly 700,000 members in 1886.",
    sig: "It was the most inclusive labor organization of the era and aimed to change the wage system itself, not only bargain within it.",
    causes: "Industrial wage labor, depression, and the failure of earlier unions such as the National Labor Union.",
    effects: "It declined quickly after failed strikes and being unfairly linked to the Haymarket bombing; the AFL replaced it as the main labor federation.",
    th: ["WXT", "SOC"], rel: ["ev-haymarket-affair", "ev-american-federation-of-labor", "ev-great-railroad-strike-1877"],
    use: "Compare it with the AFL (inclusive and reform-minded versus craft-based and practical) to explain why one survived.",
    essays: ["labor", "comparison of unions"], src: [I3] });
  H.ev({ id: "ev-haymarket-affair", u: 6, t: ["6.7", "6.9"], sk: ["cause"], type: "event", name: "Haymarket affair", date: "May 4, 1886", y: 1886,
    def: "At a Chicago rally supporting the eight-hour day and protesting police killings of strikers at McCormick Harvester, a bomb killed police officers; police fire also killed and wounded people in the crowd.",
    ctx: "A national movement for the eight-hour day peaked on May 1, 1886; some Chicago labor leaders were anarchists, many of them German immigrants.",
    sig: "Eight anarchists were convicted without evidence tying them to the bomb (four were hanged in 1887); the event linked unions with radicalism and immigrants in the public mind.",
    causes: "The eight-hour campaign, the McCormick strike, and police violence.",
    effects: "Decline of the Knights of Labor, a wave of anti-radical and anti-immigrant feeling, and the origin of May Day as an international workers' holiday. Illinois governor John Peter Altgeld pardoned the three surviving defendants in 1893.",
    th: ["WXT", "PCE", "MIG"], rel: ["ev-knights-of-labor", "ev-nativism-gilded-age"],
    use: "Use it to explain why unions struggled for public support: fear of radicalism and immigrants was used to discredit labor.",
    essays: ["labor", "nativism"], src: [I3] });
  H.ev({ id: "ev-american-federation-of-labor", u: 6, t: ["6.7"], sk: ["comp", "cc"], type: "institution", name: "American Federation of Labor (AFL)", date: "Founded 1886", y: 1886,
    def: "A federation of skilled craft unions led by Samuel Gompers that focused on 'bread and butter' goals: higher wages, shorter hours, and better conditions through collective bargaining.",
    ctx: "It organized as the Knights of Labor collapsed and accepted capitalism, using strikes and boycotts rather than political radicalism.",
    sig: "It became the longest-lasting labor federation, but by excluding most unskilled workers, and in practice most women, immigrants and African Americans, it represented a minority of workers.",
    causes: "Failure of broad reform unions and skilled workers' bargaining power.",
    effects: "Steady growth to the early 20th century; later merged with the CIO (1955), which organized industrial workers in the 1930s.",
    th: ["WXT", "SOC"], rel: ["ev-knights-of-labor", "ev-homestead-strike"],
    use: "Use it in a comparison with the Knights of Labor or in a CCOT essay on organized labor from the Gilded Age to the New Deal.",
    essays: ["labor", "comparison of unions"], src: [I3] });
  H.ev({ id: "ev-homestead-strike", u: 6, t: ["6.7"], sk: ["cause"], type: "event", name: "Homestead strike", date: "1892", y: 1892,
    def: "A lockout and strike at Carnegie Steel's Homestead works near Pittsburgh in which manager Henry Clay Frick brought in Pinkerton guards; a battle on July 6 killed strikers and guards, and the state militia then occupied the town.",
    ctx: "The Amalgamated Association of Iron and Steel Workers, a strong skilled union, resisted wage cuts while Carnegie was in Scotland.",
    sig: "The union was broken, and steel remained largely non-union until the 1930s.",
    causes: "Wage cuts, management's aim to destroy the union, and new labor-saving technology.",
    effects: "Defeat for skilled workers; public sympathy declined after an anarchist tried to assassinate Frick.",
    th: ["WXT", "SOC", "PCE"], rel: ["ev-andrew-carnegie", "ev-american-federation-of-labor", "ev-pullman-strike"],
    use: "Use it to show the power of corporations, private security and state governments against unions in the 1890s.",
    essays: ["labor", "big business"], src: [P4] });
  H.ev({ id: "ev-pullman-strike", u: 6, t: ["6.7", "6.12"], sk: ["cause", "cc"], type: "event", name: "Pullman strike and In re Debs", date: "1894 (In re Debs, 1895)", y: 1894,
    def: "After the Pullman Palace Car Company cut wages but not rents in its company town, Eugene V. Debs's American Railway Union boycotted Pullman cars nationwide; a federal injunction and federal troops sent by President Cleveland broke the strike.",
    ctx: "It occurred during the depression after the Panic of 1893; the government justified intervention by protecting the U.S. mail and by citing the Sherman Antitrust Act. Governor Altgeld of Illinois objected to the troops.",
    sig: "In In re Debs (1895) the Supreme Court upheld the injunction, giving business a powerful legal weapon against strikes.",
    causes: "Wage cuts, high company-town rents, and the depression.",
    effects: "Debs was jailed and became a socialist; injunctions against unions spread until limited by the Norris-La Guardia Act (1932).",
    th: ["WXT", "PCE", "SOC"], rel: ["ev-great-railroad-strike-1877", "ev-homestead-strike", "ev-sherman-antitrust-act", "ev-panic-of-1893"],
    use: "Use it as the clearest example of federal power used against labor, and to show the irony that an antitrust law was turned against unions.",
    essays: ["labor", "role of government"], src: [P4] });

  // 6.8 and 6.9 Immigration and responses
  H.ev({ id: "ev-new-immigration", u: 6, t: ["6.8"], sk: ["comp", "cause"], type: "social", name: "The 'new immigration'", date: "1880s–1914", y: 1880, y2: 1914,
    def: "The large wave of immigrants from southern and eastern Europe (Italians, Poles, Jews from the Russian Empire, Greeks, Slavs and others), along with continuing arrivals from northern Europe, Canada, Mexico and Asia.",
    ctx: "Push factors included rural poverty, population growth and religious persecution (anti-Jewish pogroms after 1881); pull factors included industrial jobs, cheap steamship travel, and family networks.",
    sig: "More than 20 million immigrants arrived between 1880 and 1920; most settled in industrial cities and supplied much of the labor for factories, mines and construction.",
    causes: "Industrial labor demand, steamships, and conditions in Europe.",
    effects: "Ethnic neighborhoods, Catholic and Jewish institutions, political machines, settlement houses, and growing nativism that led to restriction laws in the 1920s.",
    th: ["MIG", "NAT", "SOC"], rel: ["ev-ellis-island", "ev-political-machines", "ev-nativism-gilded-age", "ev-hull-house"],
    use: "Use it to compare 'old' (1840s–1850s Irish and German) and 'new' immigrants: different origins and religions, similar nativist reactions.",
    essays: ["immigration", "urbanization", "American identity"], src: [U2] });
  H.ev({ id: "ev-ellis-island", u: 6, t: ["6.8", "6.9"], sk: ["cc"], type: "institution", name: "Ellis Island", date: "Opened 1892", y: 1892,
    def: "The federal immigration station in New York Harbor where most European immigrants were inspected for disease and legal admissibility.",
    ctx: "After the Immigration Act of 1882, the federal government took over immigration control from the states; most arrivals passed through in a few hours, and only a small share were rejected.",
    sig: "It symbolized both welcome (near the Statue of Liberty, dedicated 1886) and the growth of federal screening of immigrants.",
    causes: "Rising immigration and the shift to federal regulation.",
    effects: "Standardized inspection; on the West Coast, Angel Island (1910) processed Asian immigrants much more harshly under exclusion laws.",
    th: ["MIG", "NAT", "PCE"], rel: ["ev-new-immigration", "ev-chinese-exclusion-act"],
    use: "Compare Ellis Island with Chinese exclusion and Angel Island to show that federal immigration policy treated Europeans and Asians very differently.",
    essays: ["immigration policy"], src: [U2] });
  H.ev({ id: "ev-political-machines", u: 6, t: ["6.9", "6.13"], sk: ["comp", "cause"], type: "institution", name: "Urban political machines (Tammany Hall)", date: "1860s–1900s (Tweed Ring 1860s–1871)", y: 1868, y2: 1900,
    def: "Party organizations led by bosses, such as William M. Tweed of New York's Tammany Hall, that traded jobs, aid and favors for immigrant votes and profited from graft.",
    ctx: "Cities grew faster than city governments could provide services; immigrants needed jobs, housing, and help with the law and naturalization.",
    sig: "Machines were corrupt but offered a rough welfare system and political inclusion to immigrants before government social programs existed.",
    causes: "Rapid urbanization, immigrant needs, and weak city government.",
    effects: "Tweed was exposed by Thomas Nast's cartoons and the New York Times and convicted in 1873; machines persisted and became a target of Progressive reformers.",
    th: ["PCE", "MIG", "SOC"], rel: ["ev-new-immigration", "ev-hull-house", "ev-gilded-age-politics"],
    use: "Use it to argue that immigrants responded to the city by building their own institutions, and to compare machine aid with settlement-house reform.",
    essays: ["urbanization", "political corruption"], src: [U3, P1] });
  H.ev({ id: "ev-nativism-gilded-age", u: 6, t: ["6.9"], sk: ["cc"], type: "movement", name: "Gilded Age nativism and restriction", date: "1880s–1890s (APA 1887; Immigration Restriction League 1894)", y: 1887,
    def: "Hostility to immigrants expressed in groups such as the anti-Catholic American Protective Association (1887) and the Immigration Restriction League (1894), and in laws such as the 1882 Immigration Act and the 1885 ban on contract labor.",
    ctx: "Native-born Protestants feared Catholic and Jewish newcomers, labor competition, and radicalism (especially after Haymarket); pseudo-scientific racial ideas ranked Europeans by 'race'.",
    sig: "It shaped the debate over American identity and prepared the ground for literacy tests (1917) and national-origin quotas (1924).",
    causes: "Mass immigration, economic competition, religious prejudice, and fear of radicalism.",
    effects: "Exclusion of the Chinese, early federal restrictions, and pressure for Americanization programs.",
    th: ["NAT", "MIG", "PCE"], rel: ["ev-chinese-exclusion-act", "ev-haymarket-affair", "ev-new-immigration"],
    use: "Use it to show continuity in nativism (Know-Nothings in the 1850s, APA in the 1880s, 1920s quotas) while targets changed.",
    essays: ["nativism", "American identity"], src: [U2] });
  H.ev({ id: "ev-hull-house", u: 6, t: ["6.9", "6.11"], sk: ["comp"], type: "institution", name: "Hull House and the settlement house movement", date: "1889", y: 1889,
    def: "A settlement house in Chicago founded by Jane Addams and Ellen Gates Starr where educated, mostly middle-class women lived among immigrants and offered classes, childcare, health services and cultural programs.",
    ctx: "Modeled on London's Toynbee Hall, settlements spread to many cities as reformers responded to slums, poverty and immigrant needs.",
    sig: "Settlements gave college-educated women a public role and became training grounds for Progressive reform (child labor laws, public health, Florence Kelley's labor research).",
    causes: "Urban poverty, the Social Gospel, and the growth of women's higher education.",
    effects: "New professions such as social work; settlement workers pushed for state and federal laws in the Progressive Era.",
    th: ["SOC", "MIG", "PCE"], rel: ["ev-social-gospel", "ev-political-machines", "ev-how-the-other-half-lives"],
    use: "Compare settlement houses with political machines as two different responses to immigrant needs (reform and uplift versus votes for favors).",
    essays: ["urban reform", "women's roles", "responses to immigration"], src: [U1, U3] });
  H.ev({ id: "ev-how-the-other-half-lives", u: 6, t: ["6.9", "6.11"], sk: ["src"], type: "source", name: "Jacob Riis, How the Other Half Lives", date: "1890", y: 1890,
    def: "A book by Danish-born journalist Jacob Riis that used flash photography and descriptions to expose crowded, unsanitary New York tenements.",
    ctx: "New York's tenements, including 'dumbbell' buildings, housed huge immigrant populations in dark, crowded rooms.",
    sig: "It shocked middle-class readers and helped bring housing reform; it is an early example of the investigative journalism later called muckraking.",
    causes: "Urban overcrowding and new photographic technology.",
    effects: "The New York Tenement House Act of 1901 and wider reform; historians also note that Riis described some ethnic groups with stereotypes.",
    th: ["SOC", "MIG", "ARC"], rel: ["ev-hull-house", "ev-new-immigration"],
    use: "Use it for sourcing: a reformer's purpose was to move middle-class readers, which shaped both what he showed and his stereotyped language.",
    essays: ["urbanization", "reform", "sourcing"], src: [U1, U4] });

  // 6.10 Middle class
  H.ev({ id: "ev-middle-class-growth", u: 6, t: ["6.10"], sk: ["cc"], type: "social", name: "The new middle class and leisure", date: "1870s–1890s", y: 1880, y2: 1900,
    def: "A growing class of white-collar managers, clerks, salespeople and professionals who lived in streetcar suburbs, bought consumer goods, and enjoyed new leisure such as baseball, vaudeville and amusement parks.",
    ctx: "Large corporations needed layers of managers and office workers; typewriters and telephones opened clerical jobs to women; colleges and professional schools expanded (Johns Hopkins, 1876).",
    sig: "It changed the social structure, created new gender roles (the 'new woman', women's clubs), and became the main base for Progressive reform.",
    causes: "Corporate growth, urbanization, public education, and streetcar transit.",
    effects: "Suburbanization, mass-circulation newspapers and magazines, professional associations, and middle-class reform movements.",
    th: ["SOC", "ARC", "WXT"], rel: ["ev-department-stores-mail-order", "ev-hull-house", "ev-wctu"],
    use: "Use it to explain who led Gilded Age and Progressive reform and why: a middle class that had time, education and concern about both monopoly and labor unrest.",
    essays: ["social structure", "middle class", "reform"], src: [I4, U3] });

  // 6.11 Reform
  H.ev({ id: "ev-george-bellamy-critics", u: 6, t: ["6.11", "6.12"], sk: ["comp"], type: "source", name: "Henry George and Edward Bellamy", date: "1879 (Progress and Poverty); 1888 (Looking Backward)", y: 1879, y2: 1888,
    def: "Two best-selling critics of industrial inequality: Henry George proposed a single tax on land values, and Edward Bellamy's novel Looking Backward imagined a cooperative, nationalized society in the year 2000.",
    ctx: "Both wrote as depressions, strikes and the contrast between wealth and poverty grew; Bellamy's book inspired 'Nationalist' clubs.",
    sig: "They popularized the idea that poverty came from the economic system, not personal failure, challenging Social Darwinism.",
    causes: "Inequality, monopoly power, and labor conflict.",
    effects: "Influenced Populists, socialists and Progressives; George nearly won the 1886 New York mayoral race.",
    th: ["ARC", "SOC", "PCE"], rel: ["ev-social-darwinism", "ev-omaha-platform"],
    use: "Use them as evidence of intellectual opposition to laissez-faire in a debate-over-the-role-of-government essay.",
    essays: ["ideas about wealth", "reform"], src: [U4] });
  H.ev({ id: "ev-social-gospel", u: 6, t: ["6.11"], sk: ["cc"], type: "movement", name: "Social Gospel", date: "1870s–1910s", y: 1880, y2: 1910,
    def: "A Protestant reform movement, associated with ministers such as Washington Gladden and later Walter Rauschenbusch, which held that Christians must improve social conditions such as poverty, slums and unsafe work.",
    ctx: "Urban churches confronted industrial poverty; groups such as the Salvation Army (in the U.S. from 1880) and the YMCA offered aid.",
    sig: "It linked religion to social reform, as the Second Great Awakening had for earlier reform movements.",
    causes: "Urban poverty, labor conflict, and liberal Protestant theology.",
    effects: "Support for settlement houses, labor laws and Progressive reform.",
    th: ["ARC", "SOC"], rel: ["ev-hull-house", "ev-social-darwinism", "ev-wctu"],
    use: "Use it to show continuity between religious revival and reform (Second Great Awakening to Social Gospel).",
    essays: ["religion and reform"], src: [U3] });
  H.ev({ id: "ev-wctu", u: 6, t: ["6.11"], sk: ["cc"], type: "institution", name: "Woman's Christian Temperance Union", date: "Founded 1874", y: 1874,
    def: "A women's organization that campaigned against alcohol and, under Frances Willard (president from 1879), adopted a broad 'Do Everything' program including suffrage, labor and prison reform.",
    ctx: "Many women saw saloons as causes of domestic violence and poverty; temperance gave women a respectable public role.",
    sig: "It became the largest women's organization of the 19th century and drew many women into politics.",
    causes: "Alcohol-related social problems and women's exclusion from formal politics.",
    effects: "Built support for prohibition (Anti-Saloon League, 1893; Eighteenth Amendment, 1919) and for women's suffrage.",
    th: ["SOC", "PCE", "ARC"], rel: ["ev-nawsa", "ev-social-gospel"],
    use: "Use it to show how women used moral reform to expand their political influence before they could vote nationally.",
    essays: ["women's roles", "reform"], src: [V2] });
  H.ev({ id: "ev-nawsa", u: 6, t: ["6.11"], sk: ["cc"], type: "institution", name: "National American Woman Suffrage Association (NAWSA)", date: "Formed 1890", y: 1890,
    def: "A merger of the rival National and American woman suffrage associations, led at first by Elizabeth Cady Stanton and Susan B. Anthony, that worked for the vote through state campaigns and a federal amendment.",
    ctx: "Suffragists had split in 1869 over the Fifteenth Amendment; Wyoming entered the Union in 1890 with women's suffrage, followed by Colorado (1893) and Utah and Idaho (1896).",
    sig: "It unified the movement that eventually won the Nineteenth Amendment (1920); western states led in granting women the vote.",
    causes: "Exclusion of women from the Fifteenth Amendment and growing women's activism in clubs and reform.",
    effects: "State victories in the West, later federal amendment strategy; some white suffragists used racist arguments to win Southern support.",
    th: ["PCE", "SOC", "NAT"], rel: ["ev-wctu"],
    use: "Use it in a CCOT essay on women's rights from Seneca Falls (1848) to the Nineteenth Amendment (1920).",
    essays: ["women's suffrage"], src: [V3] });

  // 6.12 Role of government
  H.ev({ id: "ev-munn-v-illinois", u: 6, t: ["6.12"], sk: ["cc"], type: "court", name: "Munn v. Illinois", date: "1877", y: 1877,
    def: "The Supreme Court upheld an Illinois Granger law setting maximum rates for grain elevators, ruling that private property 'affected with a public interest' could be regulated by states.",
    ctx: "Midwestern farmers had pushed state legislatures to regulate railroads and warehouses that charged high rates.",
    sig: "It affirmed state power to regulate business, but the Wabash case (1886) soon limited states' power over interstate railroad rates.",
    causes: "The Grange movement and Granger laws.",
    effects: "After Wabash v. Illinois (1886) struck down state regulation of interstate rates, Congress passed the Interstate Commerce Act (1887).",
    th: ["PCE", "WXT"], rel: ["ev-grange-movement", "ev-interstate-commerce-act"],
    use: "Use Munn, Wabash and the ICC as a causation chain showing regulation shifting from the states to the federal government.",
    essays: ["railroad regulation", "role of government"], src: [{ t: "Munn v. Illinois, 94 U.S. 113 (1877)" }, P3] });
  H.ev({ id: "ev-interstate-commerce-act", u: 6, t: ["6.12"], sk: ["cause", "cc"], type: "law", name: "Interstate Commerce Act", date: "1887", y: 1887,
    def: "A federal law requiring railroad rates to be 'reasonable and just', banning pools, rebates and some rate discrimination, and creating the Interstate Commerce Commission, the first federal regulatory agency.",
    ctx: "The Supreme Court's Wabash decision (1886) barred states from regulating interstate rates, so farmers and shippers demanded federal action.",
    sig: "It began federal regulation of private business, although the ICC was weak at first and courts often sided with railroads.",
    causes: "Farmer and merchant protest, the Granger laws, and the Wabash decision.",
    effects: "Limited early impact; Progressive laws (Hepburn Act, 1906) strengthened the ICC.",
    th: ["PCE", "WXT"], rel: ["ev-munn-v-illinois", "ev-grange-movement", "ev-sherman-antitrust-act"],
    use: "Use it to qualify claims of pure laissez-faire: the federal government began to regulate, but enforcement was weak.",
    essays: ["railroad regulation", "role of government"], src: [{ t: "National Archives, Interstate Commerce Act (1887)", url: NA + "interstate-commerce-act" }, P2] });
  H.ev({ id: "ev-sherman-antitrust-act", u: 6, t: ["6.12"], sk: ["cause", "cc"], type: "law", name: "Sherman Antitrust Act", date: "1890", y: 1890,
    def: "A federal law that outlawed 'every contract, combination ... or conspiracy, in restraint of trade' among the states and made monopolizing trade a crime.",
    ctx: "Public anger at trusts such as Standard Oil crossed party lines; the law passed almost unanimously but used vague terms.",
    sig: "It was the first federal antitrust law, but in the 1890s courts weakened it against business (E. C. Knight) and applied it against unions (Pullman strike).",
    causes: "The trust movement, Populist and labor pressure, and public fear of monopoly.",
    effects: "Little enforcement until Theodore Roosevelt's trust-busting (Northern Securities, 1904); strengthened by the Clayton Act (1914).",
    th: ["PCE", "WXT"], rel: ["ev-us-v-ec-knight", "ev-standard-oil", "ev-pullman-strike", "ev-trusts-holding-companies"],
    use: "Use it to show the gap between reform laws and enforcement in the Gilded Age, a gap Progressives tried to close.",
    essays: ["monopoly and regulation", "role of government"], src: [{ t: "National Archives, Sherman Anti-Trust Act (1890)", url: NA + "sherman-anti-trust-act" }, P2] });
  H.ev({ id: "ev-us-v-ec-knight", u: 6, t: ["6.12"], sk: ["cause"], type: "court", name: "United States v. E. C. Knight Co.", date: "1895", y: 1895,
    def: "The Supreme Court ruled that the American Sugar Refining Company's near-total control of sugar refining was manufacturing, not interstate commerce, so the Sherman Act did not apply.",
    ctx: "It was one of several 1895 decisions (with In re Debs and Pollock v. Farmers' Loan and Trust, which struck down the income tax) favoring business.",
    sig: "It crippled antitrust enforcement for years and shows the courts as a major barrier to regulation in the Gilded Age.",
    causes: "A narrow reading of the commerce clause and judicial support for property rights.",
    effects: "Merger wave of the late 1890s; antitrust revived after Northern Securities (1904).",
    th: ["PCE", "WXT"], rel: ["ev-sherman-antitrust-act", "ev-trusts-holding-companies", "ev-pullman-strike"],
    use: "Use it to argue that the judiciary, more than Congress, protected big business in the 1890s.",
    essays: ["Supreme Court", "monopoly and regulation"], src: [{ t: "United States v. E. C. Knight Co., 156 U.S. 1 (1895)" }] });
  H.ev({ id: "ev-pendleton-act", u: 6, t: ["6.12", "6.13"], sk: ["cause"], type: "law", name: "Pendleton Civil Service Act", date: "January 1883", y: 1883,
    def: "A law that created the Civil Service Commission and required competitive exams for a portion of federal jobs, which presidents could expand, and barred forcing officeholders to make political contributions.",
    ctx: "Republicans were split between Stalwarts (pro-patronage) and Half-Breeds; President James Garfield was shot in July 1881 by Charles Guiteau, a disappointed office seeker, and died in September.",
    sig: "It began the shift from the spoils system to a merit-based federal bureaucracy.",
    causes: "Garfield's assassination, reformers (Mugwumps), and public disgust with corruption.",
    effects: "The share of classified jobs grew over time; parties turned to business contributions instead of officeholder assessments.",
    th: ["PCE"], rel: ["ev-gilded-age-politics"],
    use: "Use it to show change from Jackson's spoils system (Period 4) to merit-based civil service.",
    essays: ["political reform", "role of government"], src: [{ t: "National Archives, Pendleton Act (1883)", url: NA + "pendleton-act" }, P1] });

  // 6.13 Politics
  H.ev({ id: "ev-gilded-age-politics", u: 6, t: ["6.13"], sk: ["comp", "cc"], type: "idea", name: "Gilded Age party politics", date: "1877–1896", y: 1877, y2: 1896,
    def: "An era of closely divided national elections, very high voter turnout, strong party loyalty, frequent divided government, and scandals such as Credit Mobilier (exposed 1872) and the Whiskey Ring.",
    ctx: "Republicans 'waved the bloody shirt' and backed high tariffs and business; Democrats relied on the Solid South and urban immigrant machines. Mark Twain and Charles Dudley Warner's novel The Gilded Age (1873) named the era.",
    sig: "Parties were powerful but avoided bold action on economic problems; issues were the tariff, the currency and civil service. Two presidents (Hayes in 1876, Harrison in 1888) lost the popular vote.",
    causes: "Civil War loyalties, ethnic and religious voting, and the patronage system.",
    effects: "Frustration with both parties fed third parties (Greenbackers, Populists) and the realignment of 1896.",
    th: ["PCE", "NAT"], rel: ["ev-pendleton-act", "ev-political-machines", "ev-election-of-1896", "ev-omaha-platform"],
    use: "Use it to explain why farmers and workers formed third parties: the two major parties offered little response to industrial problems.",
    essays: ["politics", "political parties"], src: [P1, P2] });
  H.ev({ id: "ev-free-silver-debate", u: 6, t: ["6.12", "6.13"], sk: ["cause", "comp"], type: "economic", name: "The money question: greenbacks, gold and free silver", date: "1873–1900", y: 1873, y2: 1900,
    def: "The debate over the money supply: debtors and farmers wanted more money (greenbacks, then free coinage of silver at 16 to 1) to raise prices, while creditors and bankers wanted the gold standard ('sound money').",
    ctx: "The Coinage Act of 1873 dropped silver coinage (critics called it the 'Crime of '73'); compromises followed in the Bland-Allison Act (1878) and the Sherman Silver Purchase Act (1890, repealed 1893).",
    sig: "It divided the country by region and class and was the central issue of the 1896 election.",
    causes: "Deflation (falling prices) after the Civil War, farm debt, and western silver mining.",
    effects: "The Populist and Democratic free-silver campaign of 1896; McKinley's victory and the Gold Standard Act (1900).",
    th: ["PCE", "WXT"], rel: ["ev-election-of-1896", "ev-omaha-platform", "ev-western-mining-frontier", "ev-panic-of-1893"],
    use: "Explain the economics simply in essays: inflation helps debtors and hurts creditors, so farmers wanted silver and bankers wanted gold.",
    essays: ["money question", "agrarian protest"], src: [P2] });
  H.ev({ id: "ev-omaha-platform", u: 6, t: ["6.13", "6.12"], sk: ["cause", "cc"], type: "source", name: "People's (Populist) Party and the Omaha Platform", date: "July 4, 1892", y: 1892,
    def: "The founding platform of the People's Party, which demanded free silver, a graduated income tax, government ownership of railroads, telegraphs and telephones, a subtreasury plan, direct election of senators, and the secret ballot.",
    ctx: "It grew from the Farmers' Alliances and labor groups; presidential candidate James B. Weaver won over a million votes and 22 electoral votes in 1892.",
    sig: "It was the most significant third-party challenge of the era and called for a much larger federal role in the economy.",
    causes: "Agricultural distress, tight money, railroad abuses, and frustration with the two major parties.",
    effects: "Many of its demands later became law: the income tax (Sixteenth Amendment, 1913), direct election of senators (Seventeenth Amendment, 1913), and the secret ballot. Populists merged with the Democrats in 1896 and declined.",
    th: ["PCE", "WXT", "SOC"], rel: ["ev-farmers-alliances", "ev-free-silver-debate", "ev-election-of-1896", "ev-gilded-age-politics"],
    use: "Use it in a CCOT essay connecting Populism to Progressive reform, or as a document showing farmers' demand for an active federal government.",
    essays: ["agrarian protest", "third parties", "role of government"], src: [P3] });
  H.ev({ id: "ev-panic-of-1893", u: 6, t: ["6.13", "6.6"], sk: ["cause"], type: "economic", name: "Panic of 1893 and Coxey's Army", date: "1893–1897 (Coxey's march 1894)", y: 1893, y2: 1897,
    def: "A severe depression triggered by railroad overbuilding and bankruptcies (including the Philadelphia and Reading Railroad) and a run on the Treasury's gold reserve; Jacob Coxey led unemployed men to Washington in 1894 to demand federal public-works jobs.",
    ctx: "Unemployment rose sharply, thousands of businesses and banks failed, and President Cleveland insisted on the gold standard and limited government action.",
    sig: "It was the worst depression before the 1930s and intensified labor conflict (Pullman), agrarian anger, and the free-silver movement.",
    causes: "Overexpansion of railroads, farm distress, falling gold reserves, and international financial weakness.",
    effects: "Repeal of the Sherman Silver Purchase Act, the 1895 Morgan gold deal, Democratic losses in 1894, and the 1896 realignment.",
    th: ["WXT", "PCE", "SOC"], rel: ["ev-pullman-strike", "ev-jp-morgan", "ev-free-silver-debate", "ev-election-of-1896"],
    use: "Use Coxey's Army to show early demands for federal relief that were rejected in the 1890s but echoed in the New Deal.",
    essays: ["economic depressions", "role of government"], src: [P4] });
  H.ev({ id: "ev-election-of-1896", u: 6, t: ["6.13", "6.14"], sk: ["cause", "cc"], type: "event", name: "Election of 1896 and the Cross of Gold speech", date: "1896", y: 1896,
    def: "Republican William McKinley, backed by Mark Hanna's well-funded campaign and the gold standard, defeated William Jennings Bryan, the Democratic and Populist nominee, who had won the nomination with his 'Cross of Gold' speech for free silver.",
    ctx: "Bryan told the convention, 'you shall not crucify mankind upon a cross of gold'; he carried the South and much of the West, while McKinley won the industrial Northeast and Midwest, including many urban workers.",
    sig: "It is seen as a realigning election that began a long period of Republican dominance and ended the Populist Party as an independent force.",
    causes: "The Panic of 1893, the money question, and the Populist-Democratic fusion.",
    effects: "The Gold Standard Act (1900), Republican control until 1912, and the decline of Populism, whose ideas Progressives later adopted.",
    th: ["PCE", "WXT", "GEO"], rel: ["ev-free-silver-debate", "ev-omaha-platform", "ev-panic-of-1893", "ev-gilded-age-politics"],
    use: "Use it as a turning point to end a Period 6 essay: rural agrarian protest lost to an urban-industrial coalition.",
    essays: ["elections", "agrarian protest", "realignment"], src: [P4] });

  // Cards: comparisons and commonly confused pairs
  H.card({ id: "ush6-c01", u: 6, t: "6.6", f: "Horizontal vs. vertical integration", b: "Horizontal: buy out competitors at the same stage (Rockefeller's Standard Oil in refining). Vertical: control every stage from raw materials to sales (Carnegie owned iron mines, coke ovens, ships, railroads, mills)." });
  H.card({ id: "ush6-c02", u: 6, t: "6.7", f: "Knights of Labor vs. AFL", b: "Knights (1869): one big union, skilled and unskilled, women and Black workers; broad reform goals; collapsed after 1886. AFL (1886, Gompers): skilled craft unions only; wages, hours, conditions; survived." });
  H.card({ id: "ush6-c03", u: 6, t: "6.7", f: "Homestead strike vs. Pullman strike", b: "Homestead (1892): steel, Carnegie and Frick, Pinkertons and Pennsylvania militia crush a skilled union. Pullman (1894): railroads, Debs's American Railway Union, federal injunction and federal troops; upheld in In re Debs." });
  H.card({ id: "ush6-c04", u: 6, t: "6.12", f: "Munn v. Illinois vs. Wabash v. Illinois", b: "Munn (1877): states may regulate businesses 'affected with a public interest' (grain elevators). Wabash (1886): states may not regulate interstate railroad rates, which led to the Interstate Commerce Act (1887)." });
  H.card({ id: "ush6-c05", u: 6, t: "6.4", f: "Civil Rights Cases (1883) vs. Plessy v. Ferguson (1896)", b: "Civil Rights Cases: the Fourteenth Amendment does not reach private discrimination, so the Civil Rights Act of 1875 fell. Plessy: state-mandated 'separate but equal' segregation is constitutional." });
  H.card({ id: "ush6-c06", u: 6, t: "6.4", f: "Booker T. Washington vs. W. E. B. Du Bois", b: "Washington (Atlanta Compromise, 1895): vocational education, economic progress, accept segregation for now. Du Bois (Souls of Black Folk, 1903, a Unit 7 source): demand full civil and political rights and higher education for a 'talented tenth'." });
  H.card({ id: "ush6-c07", u: 6, t: "6.6", f: "Social Darwinism vs. Gospel of Wealth", b: "Social Darwinism (Spencer, Sumner): competition rewards the fit; the rich owe the poor nothing. Gospel of Wealth (Carnegie): inequality is natural, but the rich must give their fortunes away for public good." });
  H.card({ id: "ush6-c08", u: 6, t: "6.8", f: "'Old' vs. 'new' immigrants", b: "Old (to the 1880s): mainly northern and western Europe (Irish, German, British, Scandinavian), many Protestant. New (1880s–1914): southern and eastern Europe (Italians, Poles, Jews, Greeks, Slavs), mostly Catholic, Orthodox or Jewish, settling in industrial cities." });
  H.card({ id: "ush6-c09", u: 6, t: "6.9", f: "Political machines vs. settlement houses", b: "Both helped immigrants. Machines (Tammany Hall) gave jobs and aid in exchange for votes and profited from graft. Settlement houses (Hull House) offered education and services and pushed for reform laws." });
  H.card({ id: "ush6-c10", u: 6, t: "6.2", f: "Grange vs. Farmers' Alliances vs. Populists", b: "Grange (1867): social and cooperative, state Granger laws on railroads. Alliances (1880s): larger cooperatives, Ocala Demands (1890), subtreasury. Populists (1892): a national party with the Omaha Platform." });
  H.card({ id: "ush6-c11", u: 6, t: "6.3", f: "Conservation vs. preservation", b: "Conservation: manage natural resources for wise, efficient use (later Gifford Pinchot). Preservation: protect wilderness untouched for its own sake (John Muir, Sierra Club, 1892)." });
  H.card({ id: "ush6-c12", u: 6, t: "6.3", f: "Reservation policy vs. assimilation policy", b: "Reservations (1860s–1880s): confine nations to set lands under treaties, often broken. Assimilation (Dawes Act 1887, boarding schools): break up tribal land and culture to make Native people individual farmers and citizens." });
  H.card({ id: "ush6-c13", u: 6, t: "6.13", f: "Hard money vs. soft money", b: "Hard (sound) money: gold standard, stable prices; favored by creditors, bankers, Northeast. Soft money: greenbacks or free silver to inflate prices; favored by debtor farmers, the South and West, silver miners." });
  H.card({ id: "ush6-c14", u: 6, t: "6.12", f: "Interstate Commerce Act (1887) vs. Sherman Antitrust Act (1890)", b: "ICA: regulates railroad rates, creates the ICC (first federal regulatory agency). Sherman: outlaws combinations in restraint of trade (monopolies). Both were weakly enforced in the 1890s." });
})();
