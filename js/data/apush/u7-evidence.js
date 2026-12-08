// AP U.S. History Unit 7: evidence (see docs/apush-plan.md). Compact helper E; schema as H.ev.
(function () {
  const H = window.HIST;
  const OS = ch => ({ t: 'OpenStax, U.S. History (' + ch + ' chapter)', url: 'https://openstax.org/details/books/us-history' });
  const NARA = (slug, t) => ({ t: 'National Archives, Milestone Documents: ' + t, url: 'https://www.archives.gov/milestone-documents/' + slug });
  const E = (id, t, type, name, date, y, def, ctx, sig, use, th, rel, src, o) => H.ev(Object.assign({ id: 'ev-' + id, u: 7, t: [t], sk: ['cause', 'cc'], type, name, date, y, def, ctx, sig, th, rel: rel.map(r => 'ev-' + r), use, src }, o));
  const P = OS('Progressive Era'), W = OS('World War I'), T = OS('1920s'), D = OS('Great Depression'), N = OS('New Deal'), S = OS('World War II'), I = OS('American imperialism');

  // 7.2-7.3 Imperialism
  E('mahan-sea-power', '7.2', 'idea', 'Alfred Thayer Mahan, The Influence of Sea Power upon History', '1890', 1890,
    'Naval officer\'s argument that national greatness depended on a strong navy, overseas bases and foreign markets.',
    'The 1890 Census declared the frontier closed, and businesses sought new markets during depressions.',
    'It shaped navy expansion and support for overseas bases such as Hawaii and Cuba.',
    'Use for the strategic and economic motives of imperialism.', ['WOR', 'WXT'], ['hawaii-annexation', 'spanish-american-war', 'panama-canal'], [I], { sk: ['src', 'cause'] });
  E('anti-imperialist-league', '7.2', 'movement', 'Anti-Imperialist League', '1898-1900', 1898,
    'Organization of Americans, including Mark Twain, Andrew Carnegie and Jane Addams, who opposed annexing the Philippines.',
    'Critics argued imperialism violated self-government, risked costly wars and brought in non-white peoples.',
    'The Senate approved the Treaty of Paris by a narrow margin, but the league failed to stop annexation.',
    'Use for the debate over imperialism.', ['WOR', 'NAT', 'PCE'], ['treaty-of-paris-1898', 'philippine-american-war'], [I], { y2: 1900 });
  E('hawaii-annexation', '7.2', 'event', 'Annexation of Hawaii', '1893-1898', 1893,
    'American sugar planters overthrew Queen Liliuokalani in 1893; Congress annexed Hawaii in 1898.',
    'The Navy wanted Pearl Harbor and planters wanted to avoid tariffs.',
    'It showed economic interests driving expansion and cost Native Hawaiians sovereignty.',
    'Use for economic motives and effects on indigenous peoples.', ['WOR', 'WXT', 'GEO'], ['mahan-sea-power', 'spanish-american-war'], [I], { y2: 1898 });
  E('spanish-american-war', '7.3', 'war', 'Spanish–American War', '1898', 1898,
    'Brief war with Spain over Cuba that made the United States a colonial power in the Pacific and Caribbean.',
    'Cuban rebellion against Spain, sympathy from Americans and the sinking of the USS Maine led Congress to declare war; the Teller Amendment disclaimed annexing Cuba.',
    'The United States gained Puerto Rico, Guam and the Philippines and emerged as a world power.',
    'Use for causes and effects of overseas expansion.', ['WOR', 'GEO', 'NAT'], ['yellow-journalism-maine', 'treaty-of-paris-1898', 'platt-amendment', 'philippine-american-war'], [I], { sk: ['cause', 'cc'] });
  E('yellow-journalism-maine', '7.3', 'event', 'Yellow journalism and the USS Maine', '1895-1898', 1898,
    'Sensational newspapers of William Randolph Hearst and Joseph Pulitzer stirred support for intervention in Cuba, especially after the Maine exploded in Havana harbor in February 1898.',
    'The cause of the explosion was unclear; later investigations suggested an internal accident.',
    'It illustrates the role of the press and public opinion in leading to war.',
    'Use for causes of the Spanish–American War.', ['WOR', 'SOC', 'PCE'], ['spanish-american-war'], [I]);
  E('treaty-of-paris-1898', '7.3', 'diplomacy', 'Treaty of Paris (1898)', 'December 1898', 1898,
    'Treaty ending the Spanish–American War: Spain gave up Cuba and ceded Puerto Rico, Guam and the Philippines (for $20 million).',
    'The Senate debate over annexing the Philippines divided Americans.',
    'It made the United States an overseas empire.',
    'Use for the result of the war and the anti-imperialist debate.', ['WOR', 'GEO'], ['spanish-american-war', 'anti-imperialist-league', 'philippine-american-war'], [I]);
  E('philippine-american-war', '7.3', 'war', 'Philippine–American War', '1899-1902', 1899,
    'War in which Filipino nationalists led by Emilio Aguinaldo resisted U.S. control.',
    'Filipinos had expected independence after Spain\'s defeat.',
    'Hundreds of thousands of Filipinos died, and the war showed the cost of colonial rule.',
    'Use for the human cost of imperialism.', ['WOR', 'NAT'], ['treaty-of-paris-1898', 'anti-imperialist-league'], [I], { y2: 1902 });
  E('platt-amendment', '7.3', 'law', 'Platt Amendment', '1901-1902', 1901,
    'Provisions written into Cuba\'s constitution limiting its independence and allowing U.S. intervention and a naval base at Guantanamo Bay.',
    'The United States withdrew troops in 1902 only after Cuba accepted it.',
    'Cuba became a U.S. protectorate in practice.',
    'Use for informal empire.', ['WOR', 'GEO'], ['spanish-american-war', 'roosevelt-corollary'], [I]);
  E('open-door-notes', '7.3', 'diplomacy', 'Open Door Notes', '1899-1900', 1899,
    'Secretary of State John Hay\'s notes asking powers with spheres of influence in China to keep trade open to all nations.',
    'The United States feared exclusion from China\'s markets and had no sphere of its own.',
    'It declared U.S. interest in Asia and an economic approach to foreign policy.',
    'Use for economic motives in Asia.', ['WOR', 'WXT'], ['mahan-sea-power', 'spanish-american-war'], [I]);
  E('panama-canal', '7.3', 'event', 'Panama Canal', '1903-1914', 1903,
    'Canal across Panama built by the United States after helping Panama break from Colombia in 1903.',
    'Theodore Roosevelt wanted a faster route for the navy and trade.',
    'It shows "big stick" diplomacy and brought Latin American resentment.',
    'Use for U.S. intervention and ambitions.', ['WOR', 'GEO', 'WXT'], ['roosevelt-corollary', 'mahan-sea-power'], [I], { y2: 1914 });
  E('roosevelt-corollary', '7.3', 'diplomacy', 'Roosevelt Corollary', '1904', 1904,
    'Theodore Roosevelt\'s declaration that the United States could act as an "international police power" in Latin America to prevent European intervention.',
    'European creditors threatened to intervene in the Dominican Republic over debts.',
    'It extended the Monroe Doctrine and led to repeated U.S. interventions in the Caribbean.',
    'Use for the expanding Monroe Doctrine.', ['WOR', 'GEO'], ['panama-canal', 'platt-amendment'], [I]);

  // 7.4 Progressives
  E('muckrakers', '7.4', 'movement', 'Muckrakers', '1900s-1910s', 1904,
    'Investigative journalists such as Upton Sinclair (The Jungle), Ida Tarbell (Standard Oil) and Lincoln Steffens who exposed corruption and unsafe conditions.',
    'Mass-circulation magazines gave them wide audiences.',
    'Their work led to the Meat Inspection Act and Pure Food and Drug Act (1906) and other reforms.',
    'Use for how reformers built public support.', ['SOC', 'PCE', 'WXT'], ['progressive-political-reforms', 'square-deal'], [P], { y2: 1912 });
  E('progressive-political-reforms', '7.4', 'reform', 'Progressive political reforms', '1900-1920', 1905,
    'State and local changes such as the initiative, referendum, recall, direct primaries and the direct election of senators (17th Amendment, 1913).',
    'Reformers sought to reduce the power of party bosses and corporate interests.',
    'They expanded citizen participation but also increased the role of experts, and Southern Progressives often accommodated disfranchisement.',
    'Use for democratic reform and its limits.', ['PCE', 'NAT'], ['muckrakers', 'nineteenth-amendment', 'sixteenth-amendment'], [P], { y2: 1920 });
  E('square-deal', '7.4', 'reform', "Theodore Roosevelt's Square Deal", '1901-1909', 1902,
    'Roosevelt\'s program of trust-busting, railroad regulation, consumer protection and conservation.',
    'His mediation of the 1902 coal strike and use of the Sherman Act against Northern Securities showed a willingness to use federal power.',
    'It established the president as an active reformer.',
    'Use for the expansion of federal power in the Progressive Era.', ['PCE', 'WXT'], ['muckrakers', 'conservation-movement', 'election-of-1912'], [P], { y2: 1909 });
  E('muller-v-oregon', '7.4', 'court', 'Muller v. Oregon', '1908', 1908,
    'Supreme Court decision upholding limits on women\'s working hours, based on the idea that women needed special protection.',
    'Louis Brandeis\'s brief used social science evidence.',
    'It advanced labor protections but reinforced gender stereotypes.',
    'Use for the tension between protection and equality.', ['SOC', 'PCE', 'WXT'], ['progressive-political-reforms'], [P]);
  E('prohibition', '7.4', 'reform', 'Prohibition (18th Amendment)', '1919-1933', 1919,
    'Constitutional ban on manufacturing and selling alcohol, enforced by the Volstead Act.',
    'The temperance movement, wartime anti-German feeling and Progressive reformers supported it.',
    'It reduced drinking but fueled organized crime and ended with the 21st Amendment.',
    'Use for the limits of social reform.', ['SOC', 'PCE'], ['nineteenth-amendment', 'second-klan'], [T], { y2: 1933 });
  E('election-of-1912', '7.4', 'event', 'Election of 1912', '1912', 1912,
    'Four-way race won by Democrat Woodrow Wilson over Theodore Roosevelt (Progressive "Bull Moose"), William Taft and Eugene Debs.',
    'Roosevelt\'s "New Nationalism" favored strong federal regulation; Wilson\'s "New Freedom" stressed breaking up monopolies.',
    'Both candidates showed the strength of Progressive ideas.',
    'Use for competing Progressive visions.', ['PCE', 'WXT'], ['square-deal', 'clayton-act-ftc', 'federal-reserve-act'], [P]);
  E('sixteenth-amendment', '7.4', 'law', 'Sixteenth Amendment', '1913', 1913,
    'Constitutional amendment allowing a federal income tax.',
    'Progressives and Populists had long supported a graduated income tax.',
    'It gave the federal government a major revenue source and funded later expansion.',
    'Use for the growth of federal power.', ['PCE', 'WXT'], ['federal-reserve-act', 'progressive-political-reforms'], [P]);
  E('federal-reserve-act', '7.4', 'law', 'Federal Reserve Act', '1913', 1913,
    'Law creating the Federal Reserve System to regulate banking and the money supply.',
    'Panics, especially in 1907, led to calls for a central banking authority.',
    'It gave the government a way to manage credit but failed to prevent the Great Depression\'s bank collapse.',
    'Use for Progressive economic regulation.', ['WXT', 'PCE'], ['clayton-act-ftc', 'sixteenth-amendment', 'stock-market-crash-1929'], [P]);
  E('clayton-act-ftc', '7.4', 'law', 'Clayton Antitrust Act and FTC', '1914', 1914,
    'Laws strengthening antitrust enforcement, exempting unions from antitrust suits and creating the Federal Trade Commission.',
    'Wilson sought to regulate business competition.',
    'They are seen as part of the Progressive regulatory state.',
    'Use for the expansion of government regulation.', ['WXT', 'PCE'], ['election-of-1912', 'federal-reserve-act'], [P]);
  E('nineteenth-amendment', '7.4', 'law', 'Nineteenth Amendment', '1920', 1920,
    'Constitutional amendment granting women the right to vote.',
    'Suffragists used state campaigns, parades, picketing (Alice Paul) and wartime arguments to win it.',
    'It expanded the electorate but many Black women in the South were still barred from voting.',
    'Use for women\'s rights and political participation.', ['PCE', 'SOC', 'NAT'], ['progressive-political-reforms', 'wwi-mobilization'], [P]);
  E('naacp', '7.4', 'institution', 'NAACP', '1909', 1909,
    'National Association for the Advancement of Colored People, formed by W. E. B. Du Bois and white and Black reformers to fight lynching and segregation through law and publicity.',
    'Du Bois and others rejected Booker T. Washington\'s accommodation and issued the Niagara Movement call.',
    'It used litigation that culminated in Brown v. Board of Education (1954).',
    'Use for Black civil rights strategies before World War II.', ['SOC', 'PCE', 'NAT'], ['great-migration-1910s', 'harlem-renaissance'], [P]);

  // 7.5 WWI
  E('lusitania-submarine-warfare', '7.5', 'event', 'Lusitania and unrestricted submarine warfare', '1915-1917', 1915,
    'German submarines sank the British liner Lusitania in May 1915, killing 128 Americans; Germany resumed unrestricted submarine warfare in 1917.',
    'Wilson had declared neutrality in 1914 but protested attacks on neutral shipping.',
    'It turned opinion against Germany and was a major cause of U.S. entry into the war.',
    'Use for causes of U.S. entry into World War I.', ['WOR', 'PCE'], ['zimmermann-telegram', 'wwi-mobilization'], [W], { y2: 1917 });
  E('zimmermann-telegram', '7.5', 'event', 'Zimmermann Telegram', 'January 1917', 1917,
    'Secret German message proposing an alliance with Mexico against the United States, intercepted by British intelligence.',
    'It was released in March 1917, just after Germany resumed submarine attacks.',
    'It helped sway opinion toward war, which Congress declared in April 1917.',
    'Use for causes of U.S. entry.', ['WOR'], ['lusitania-submarine-warfare', 'wwi-mobilization'], [W]);
  E('fourteen-points', '7.5', 'source', "Wilson's Fourteen Points", 'January 1918', 1918,
    'Wilson\'s plan for peace including open diplomacy, freedom of the seas, self-determination, arms reduction and a League of Nations.',
    'Wilson wanted a peace without vengeance to prevent future wars.',
    'The Treaty of Versailles fell short, and the Senate rejected U.S. membership in the League.',
    'Use for idealism in foreign policy and its limits.', ['WOR', 'NAT'], ['versailles-senate-rejection', 'wwi-mobilization'], [W], { sk: ['src', 'cause'] });
  E('versailles-senate-rejection', '7.5', 'event', 'Senate rejection of the Treaty of Versailles', '1919-1920', 1919,
    'The Senate refused to ratify the treaty and League membership, led by Henry Cabot Lodge and "reservationists" and "irreconcilables".',
    'Critics objected to Article 10\'s collective security commitment, and Wilson would not compromise.',
    'The United States stayed out of the League and returned to a more isolationist stance.',
    'Use for the debate over internationalism.', ['WOR', 'PCE'], ['fourteen-points', 'washington-naval-conference'], [W], { y2: 1920 });

  // 7.6 Home front
  E('wwi-mobilization', '7.6', 'event', 'Mobilization for World War I', '1917-1918', 1917,
    'Government control of the economy through agencies such as the War Industries Board, the Selective Service Act (draft) and war bonds.',
    'The war expanded federal power over industry, food and transportation.',
    'It increased government authority temporarily and brought women and African Americans into new jobs.',
    'Use for the growth of federal power in wartime.', ['PCE', 'WXT', 'SOC'], ['committee-on-public-information', 'great-migration-1910s', 'espionage-sedition-acts'], [W], { y2: 1918 });
  E('committee-on-public-information', '7.6', 'institution', 'Committee on Public Information', '1917-1919', 1917,
    'Government propaganda agency led by George Creel that promoted the war with posters, films and speakers.',
    'It also encouraged suspicion of German Americans.',
    'It shows wartime mobilization of public opinion and its link to intolerance.',
    'Use for propaganda and civil liberties.', ['PCE', 'NAT', 'SOC'], ['espionage-sedition-acts', 'wwi-mobilization'], [W], { y2: 1919 });
  E('espionage-sedition-acts', '7.6', 'law', 'Espionage and Sedition Acts', '1917-1918', 1917,
    'Laws punishing interference with the draft or "disloyal" speech; Eugene Debs was imprisoned, and Schenck v. United States (1919) introduced the "clear and present danger" test.',
    'Opposition to the war from socialists and pacifists alarmed officials.',
    'They are major examples of wartime limits on civil liberties.',
    'Use for security versus liberty.', ['PCE', 'NAT'], ['committee-on-public-information', 'red-scare-1919'], [W], { y2: 1918 });
  E('great-migration-1910s', '7.6', 'social', 'Great Migration', '1910-1970', 1916,
    'Movement of millions of African Americans from the rural South to Northern and Western cities, starting in World War I.',
    'Wartime labor shortages, boll weevil damage and Jim Crow drove the move.',
    'It created new Black urban communities, increased political power and led to racial violence, such as the 1919 riots.',
    'Use for migration and its effects.', ['MIG', 'SOC', 'GEO'], ['harlem-renaissance', 'naacp', 'red-scare-1919'], [W], { y2: 1970 });
  E('red-scare-1919', '7.6', 'event', 'First Red Scare', '1919-1920', 1919,
    'Fear of radicals after the Russian Revolution, strikes and bombings, leading to the Palmer Raids and deportations.',
    'The 1919 strikes and race riots raised alarm.',
    'It showed the tension between security and liberty and fed nativism.',
    'Use for nativism and anti-radicalism.', ['PCE', 'NAT', 'MIG'], ['espionage-sedition-acts', 'immigration-act-1924', 'second-klan'], [W], { y2: 1920 });

  // 7.7-7.8 1920s
  E('model-t-assembly-line', '7.7', 'economic', 'Model T and the assembly line', '1908-1927', 1913,
    'Henry Ford\'s moving assembly line lowered the price of the Model T so ordinary workers could buy cars.',
    'Ford also paid $5 a day in 1914 to reduce turnover.',
    'The automobile changed cities, created suburbs, and boosted oil, steel and rubber.',
    'Use for the consumer economy of the 1920s.', ['WXT', 'SOC', 'GEO'], ['radio-mass-culture', 'new-woman-1920s'], [T], { y2: 1927 });
  E('radio-mass-culture', '7.7', 'social', 'Radio, movies and mass culture', '1920s', 1925,
    'New media such as radio (KDKA in 1920), silent and then sound films and national magazines created shared popular culture.',
    'Advertising and installment buying spread the consumer economy.',
    'Mass culture promoted national trends but also stirred conflicts between traditional and modern values.',
    'Use for cultural change in the 1920s.', ['SOC', 'WXT', 'NAT'], ['model-t-assembly-line', 'scopes-trial'], [T]);
  E('new-woman-1920s', '7.7', 'social', 'The "New Woman" of the 1920s', '1920s', 1925,
    'Young women known as flappers challenged older norms about dress, behavior and work.',
    'More women worked in offices and retail, and suffrage was newly won.',
    'Cultural change was real but many gender barriers remained in jobs and law.',
    'Use for continuity and change in gender roles.', ['SOC', 'NAT'], ['nineteenth-amendment', 'radio-mass-culture'], [T]);
  E('republican-ascendancy', '7.7', 'event', 'Republican ascendancy in the 1920s', '1921-1933', 1921,
    'Presidents Harding, Coolidge and Hoover followed pro-business policies of low taxes, high tariffs and limited regulation.',
    'Andrew Mellon\'s tax cuts and Coolidge\'s declaration that "the business of America is business" typified the approach.',
    'Prosperity was uneven, and weak oversight contributed to the 1929 crash.',
    'Use for the role of government in the economy in the 1920s.', ['PCE', 'WXT'], ['stock-market-crash-1929', 'washington-naval-conference'], [T], { y2: 1933 });
  E('scopes-trial', '7.8', 'court', 'Scopes Trial', '1925', 1925,
    'Tennessee trial of teacher John Scopes for teaching evolution, with Clarence Darrow defending and William Jennings Bryan prosecuting.',
    'Fundamentalists opposed teaching evolution in public schools.',
    'It became a symbol of the clash between modernism and traditional religion.',
    'Use for cultural conflict in the 1920s.', ['SOC', 'NAT', 'PCE'], ['second-klan', 'radio-mass-culture'], [T]);
  E('immigration-act-1924', '7.8', 'law', 'Immigration Act of 1924 (Johnson-Reed)', '1924', 1924,
    'Law setting national-origins quotas that favored northern and western Europe, nearly ended Asian immigration and left Western Hemisphere immigration unrestricted.',
    'Nativism, the Red Scare and eugenics theories drove support.',
    'It sharply reduced immigration from southern and eastern Europe until 1965.',
    'Use for nativism and immigration policy.', ['MIG', 'NAT', 'PCE'], ['red-scare-1919', 'second-klan'], [T]);
  E('second-klan', '7.8', 'movement', 'Second Ku Klux Klan', '1915-1920s', 1922,
    'Revived Klan that opposed Black Americans, Catholics, Jews and immigrants, with millions of members at its peak in the 1920s.',
    'It spread in the North and Midwest as well as the South.',
    'It declined after scandals but showed the strength of nativism.',
    'Use for intolerance in the 1920s.', ['SOC', 'NAT', 'PCE'], ['immigration-act-1924', 'scopes-trial'], [T], { y2: 1929 });
  E('harlem-renaissance', '7.8', 'movement', 'Harlem Renaissance', '1920s', 1925,
    'Flowering of Black literature, art and music in Harlem, with writers such as Langston Hughes and Zora Neale Hurston and the jazz of Duke Ellington and Louis Armstrong.',
    'Migrants from the South created a vibrant community.',
    'It expressed Black pride and shaped American culture.',
    'Use for cultural change and Black identity.', ['SOC', 'NAT', 'MIG'], ['great-migration-1910s', 'garvey-unia'], [T], { y2: 1930 });
  E('garvey-unia', '7.8', 'movement', 'Marcus Garvey and the UNIA', '1916-1927', 1920,
    'Black nationalist leader whose Universal Negro Improvement Association promoted racial pride and economic independence and a return to Africa.',
    'It drew mass support in Northern cities.',
    'It contrasted with the NAACP\'s integrationism and influenced later Black nationalism.',
    'Use for varied Black responses to discrimination.', ['SOC', 'NAT'], ['harlem-renaissance', 'naacp', 'great-migration-1910s'], [T], { y2: 1927 });

  // 7.9-7.10 Depression and New Deal
  E('stock-market-crash-1929', '7.9', 'event', 'Stock market crash of 1929', 'October 1929', 1929,
    'Collapse of stock prices in October 1929, starting the Great Depression.',
    'Speculation, buying on margin, uneven wealth distribution, overproduction and weak banks made the economy fragile.',
    'Bank failures, unemployment (about 25 percent by 1933) and falling production followed.',
    'Use for causes of the Great Depression.', ['WXT', 'PCE'], ['dust-bowl', 'hoover-response', 'federal-reserve-act'], [D], { sk: ['cause', 'cc'] });
  E('dust-bowl', '7.9', 'event', 'Dust Bowl', '1930s', 1934,
    'Severe drought and wind erosion on the southern Plains that destroyed farms and forced many "Okies" to migrate to California.',
    'Overplowing and drought combined with low crop prices.',
    'It led to soil conservation programs and showed how environment and economy interacted.',
    'Use for the Depression\'s effects on farmers and migration.', ['GEO', 'MIG', 'WXT'], ['stock-market-crash-1929', 'hundred-days'], [D], { y2: 1939 });
  E('hoover-response', '7.9', 'event', "Hoover's response to the Depression", '1929-1933', 1931,
    'Hoover urged voluntary cooperation, then created the Reconstruction Finance Corporation (1932) and public works; he opposed direct relief.',
    'The Smoot-Hawley Tariff (1930) worsened global trade, and the Bonus Army was driven out of Washington in 1932.',
    'Many saw the response as inadequate, and Franklin Roosevelt won in 1932.',
    'Use for limited-government responses.', ['PCE', 'WXT'], ['stock-market-crash-1929', 'hundred-days'], [D], { y2: 1933 });
  E('hundred-days', '7.10', 'law', "Roosevelt's First Hundred Days and the New Deal", '1933', 1933,
    'Burst of legislation including the Emergency Banking Act, FDIC, AAA, NIRA, TVA, CCC and relief programs.',
    'Roosevelt promised "relief, recovery and reform" and used radio "fireside chats" to restore confidence.',
    'It expanded federal responsibility for the economy and the welfare of citizens.',
    'Use for the New Deal\'s approach and impact.', ['PCE', 'WXT', 'SOC'], ['wagner-act', 'social-security-act', 'new-deal-critics'], [N]);
  E('social-security-act', '7.10', 'law', 'Social Security Act', '1935', 1935,
    'Law creating old-age pensions and unemployment insurance and aid to dependent children.',
    'It was part of the "Second New Deal" and responded to pressure from movements such as the Townsend Plan.',
    'It created a permanent safety net, though agricultural and domestic workers (many of them Black) were excluded initially.',
    'Use for the lasting effects of the New Deal.', ['PCE', 'SOC', 'WXT'], ['hundred-days', 'wagner-act', 'new-deal-critics'], [N]);
  E('wagner-act', '7.10', 'law', 'Wagner Act (National Labor Relations Act)', '1935', 1935,
    'Law protecting workers\' right to organize and bargain collectively and creating the National Labor Relations Board.',
    'Labor unrest and the fall of the NIRA led to this stronger protection.',
    'Union membership grew sharply, and the CIO organized industrial workers.',
    'Use for labor and government.', ['WXT', 'PCE', 'SOC'], ['hundred-days', 'social-security-act'], [N]);
  E('new-deal-critics', '7.10', 'movement', 'Critics of the New Deal', '1934-1938', 1935,
    'Opponents from the right (the American Liberty League) who feared government power and from the left (Huey Long\'s "Share Our Wealth", Father Coughlin) who thought it did too little.',
    'The Supreme Court also struck down parts of the program, such as the NIRA (1935).',
    'It shows the range of debate over the role of government.',
    'Use for opposition and limits of the New Deal.', ['PCE', 'WXT'], ['court-packing', 'hundred-days'], [N]);
  E('court-packing', '7.10', 'event', 'Court-packing plan', '1937', 1937,
    'Roosevelt\'s proposal to add justices to the Supreme Court after it struck down New Deal laws.',
    'Congress rejected it, though the Court soon began upholding New Deal measures.',
    'It hurt Roosevelt politically and showed limits on presidential power.',
    'Use for checks and balances.', ['PCE'], ['new-deal-critics', 'wagner-act'], [N]);
  E('indian-reorganization-act', '7.10', 'law', 'Indian Reorganization Act', '1934', 1934,
    'Law ending allotment and encouraging tribal self-government and land retention, promoted by John Collier.',
    'It reversed the Dawes Act\'s approach.',
    'It strengthened tribal governments though in a form many tribes had not designed.',
    'Use for change in federal Indian policy.', ['PCE', 'SOC', 'GEO'], ['hundred-days', 'dawes-act'], [N]);

  // 7.11-7.14 WWII
  E('washington-naval-conference', '7.11', 'diplomacy', 'Washington Naval Conference', '1921-1922', 1921,
    'International agreement limiting battleship tonnage among major powers and affirming the Open Door in China.',
    'The United States sought peace through arms limits.',
    'It showed interwar efforts to prevent war without military commitments, such as the Kellogg-Briand Pact (1928).',
    'Use for interwar diplomacy.', ['WOR'], ['versailles-senate-rejection', 'neutrality-acts'], [T]);
  E('good-neighbor-policy', '7.11', 'diplomacy', 'Good Neighbor Policy', '1933', 1933,
    'Franklin Roosevelt\'s approach of ending military intervention in Latin America and respecting sovereignty.',
    'The United States withdrew marines from Haiti and ended the Platt Amendment (1934).',
    'It improved relations and built hemispheric support before World War II.',
    'Use for change in foreign policy toward Latin America.', ['WOR', 'GEO'], ['roosevelt-corollary', 'platt-amendment'], [T]);
  E('neutrality-acts', '7.11', 'law', 'Neutrality Acts', '1935-1939', 1935,
    'Laws banning arms sales and loans to belligerents, passed to avoid repeating World War I.',
    'The Nye Committee blamed bankers and arms makers for war, and isolationism was strong.',
    'Roosevelt gradually moved toward aid for Britain, with "cash and carry" in 1939 and Lend-Lease in 1941.',
    'Use for isolationism before World War II.', ['WOR', 'PCE'], ['lend-lease', 'washington-naval-conference'], [S], { y2: 1939 });
  E('lend-lease', '7.11', 'law', 'Lend-Lease Act', 'March 1941', 1941,
    'Law letting the president lend or lease war material to nations whose defense was vital to the United States, mainly Britain and later the Soviet Union.',
    'Roosevelt called the United States the "arsenal of democracy".',
    'It ended formal neutrality and moved the nation closer to war.',
    'Use for the shift from isolationism.', ['WOR', 'PCE', 'WXT'], ['neutrality-acts', 'pearl-harbor'], [S]);
  E('pearl-harbor', '7.11', 'war', 'Attack on Pearl Harbor', 'December 7, 1941', 1941,
    'Surprise Japanese air attack on the U.S. naval base in Hawaii.',
    'Tensions rose over Japan\'s conquests in China and Southeast Asia and U.S. oil and trade embargoes.',
    'The United States declared war on Japan and then Germany entered, uniting the country.',
    'Use for U.S. entry into World War II.', ['WOR'], ['lend-lease', 'wwii-mobilization', 'japanese-american-incarceration'], [S]);
  E('wwii-mobilization', '7.12', 'event', 'World War II mobilization', '1941-1945', 1942,
    'Conversion of industry to war production, with agencies such as the War Production Board, rationing, war bonds and millions drafted.',
    'The economy ended the Depression\'s unemployment and the federal government grew.',
    'Women entered factories ("Rosie the Riveter"), and the war created new migration and economic opportunities.',
    'Use for the home front.', ['WXT', 'SOC', 'PCE'], ['executive-order-8802', 'bracero-program-1942', 'japanese-american-incarceration'], [S], { y2: 1945 });
  E('executive-order-8802', '7.12', 'law', 'Executive Order 8802', 'June 1941', 1941,
    'Roosevelt\'s ban on racial discrimination in defense industries, issued after A. Philip Randolph threatened a March on Washington.',
    'Black leaders adopted a "Double V" campaign: victory abroad and at home.',
    'It created the Fair Employment Practices Committee and anticipated the postwar civil rights movement.',
    'Use for civil rights during the war.', ['SOC', 'PCE', 'NAT'], ['wwii-mobilization', 'great-migration-1910s'], [S]);
  E('bracero-program-1942', '7.12', 'law', 'Bracero Program', '1942-1964', 1942,
    'Agreement bringing Mexican workers to U.S. farms and railroads on temporary contracts.',
    'Wartime labor shortages led to the program.',
    'It expanded Mexican labor migration but often meant low pay and poor conditions.',
    'Use for migration and labor.', ['MIG', 'WXT', 'SOC'], ['wwii-mobilization'], [S], { y2: 1964 });
  E('japanese-american-incarceration', '7.12', 'event', 'Japanese American incarceration', '1942-1945', 1942,
    'Executive Order 9066 sent about 120,000 people of Japanese descent, most of them citizens, to camps; Korematsu v. United States (1944) upheld the order.',
    'Fear and racial prejudice after Pearl Harbor drove the policy.',
    'Congress apologized and paid reparations in 1988.',
    'Use for civil liberties and prejudice in wartime.', ['NAT', 'PCE', 'MIG'], ['pearl-harbor', 'wwii-mobilization'], [S]);
  E('d-day', '7.13', 'war', 'D-Day (Normandy invasion)', 'June 6, 1944', 1944,
    'Allied landing in Normandy, France, which opened the Western Front against Germany.',
    'It involved the largest amphibious assault in history, led by Eisenhower.',
    'It led to the liberation of France and Germany\'s defeat in 1945.',
    'Use for the European war.', ['WOR'], ['pacific-war', 'atomic-bomb'], [S]);
  E('pacific-war', '7.13', 'war', 'War in the Pacific', '1942-1945', 1942,
    'Campaign including the victory at Midway (June 1942) and "island hopping" through Iwo Jima and Okinawa.',
    'The United States took the offensive after Midway.',
    'The island campaigns led toward Japan and the decision to use the atomic bomb.',
    'Use for the Pacific theater.', ['WOR', 'GEO'], ['d-day', 'atomic-bomb', 'pearl-harbor'], [S], { y2: 1945 });
  E('atomic-bomb', '7.13', 'event', 'Atomic bombs on Hiroshima and Nagasaki', 'August 1945', 1945,
    'U.S. atomic bombs dropped on Hiroshima (August 6) and Nagasaki (August 9), followed by Japan\'s surrender.',
    'The Manhattan Project developed the weapon, and Truman decided to use it to end the war.',
    'It began the nuclear age; historians still debate whether it was necessary.',
    'Use for the end of the war and the start of the Cold War arms race.', ['WOR', 'PCE'], ['pacific-war', 'bretton-woods'], [S]);
  E('bretton-woods', '7.14', 'institution', 'Bretton Woods system', '1944', 1944,
    'Agreement creating the International Monetary Fund and World Bank and tying currencies to the dollar.',
    'The United States sought to avoid the economic chaos of the 1930s.',
    'It built a postwar economic order centered on U.S. leadership.',
    'Use for postwar international order.', ['WXT', 'WOR'], ['united-nations-1945', 'yalta-conference'], [S]);
  E('yalta-conference', '7.14', 'diplomacy', 'Yalta Conference', 'February 1945', 1945,
    'Meeting of Roosevelt, Churchill and Stalin on the postwar order, including Soviet entry against Japan and elections in Eastern Europe.',
    'Soviet forces already occupied much of Eastern Europe.',
    'Disagreements over Poland and Eastern Europe led to the Cold War.',
    'Use for origins of the Cold War.', ['WOR'], ['bretton-woods', 'united-nations-1945'], [S]);
  E('united-nations-1945', '7.14', 'institution', 'United Nations', '1945', 1945,
    'International organization founded in San Francisco in 1945 to maintain peace through a General Assembly and a Security Council.',
    'Unlike the League of Nations, it had U.S. membership and support.',
    'It marked U.S. commitment to internationalism after World War II.',
    'Use for the shift from isolationism.', ['WOR', 'PCE'], ['bretton-woods', 'yalta-conference', 'versailles-senate-rejection'], [S]);
  // Extra flashcards (comparisons and definitions), added 2026-12-08
  H.card({ id: 'ush7-c01', u: 7, t: '7.2', f: 'Imperialists vs. Anti-Imperialists (1898-1900)', b: 'Imperialists (Mahan, Theodore Roosevelt, Lodge): navy, bases, markets, "civilizing" mission. Anti-Imperialists (Twain, Carnegie, Addams, Bryan): empire violates consent and self-government; some also feared racial mixing and foreign labor competition.' });
  H.card({ id: 'ush7-c02', u: 7, t: '7.2', f: 'Open Door Notes vs. Roosevelt Corollary', b: 'Open Door (Hay, 1899-1900): equal trading access in China and preservation of its territory. Roosevelt Corollary (1904): the United States would act as "international police" in Latin America to prevent European intervention, justifying intervention in nations such as the Dominican Republic.' });
  H.card({ id: 'ush7-c03', u: 7, t: '7.3', f: 'Muckrakers', b: 'Investigative journalists who exposed abuses: Upton Sinclair (The Jungle, meatpacking), Ida Tarbell (Standard Oil), Lincoln Steffens (city corruption), Jacob Riis (tenements, photographs). Built public support for Progressive reforms such as the Meat Inspection and Pure Food and Drug Acts (1906).' });
  H.card({ id: 'ush7-c04', u: 7, t: '7.3', f: 'New Nationalism vs. New Freedom (1912)', b: "Roosevelt's New Nationalism: accept big business but regulate it with a strong federal government. Wilson's New Freedom: break up trusts and restore competition. In office Wilson used both: Clayton Act, FTC, Federal Reserve." });
  H.card({ id: 'ush7-c05', u: 7, t: '7.4', f: 'Sixteenth to Nineteenth Amendments', b: "16th (1913): federal income tax. 17th (1913): direct election of senators. 18th (1919): Prohibition (repealed by the 21st, 1933). 19th (1920): women's suffrage." });
  H.card({ id: 'ush7-c06', u: 7, t: '7.6', f: 'Espionage Act (1917) and Schenck v. United States (1919)', b: 'The Espionage Act punished interfering with the draft or war effort; the Sedition Act (1918) punished disloyal speech. Schenck upheld limits on speech posing a "clear and present danger" in wartime. Eugene Debs was imprisoned for an antiwar speech.' });
  H.card({ id: 'ush7-c07', u: 7, t: '7.7', f: 'First Red Scare (1919-1920)', b: 'Fear of radicals after the Russian Revolution, strikes and bombings. Palmer Raids arrested thousands, many immigrants, and deported hundreds. Related: the Sacco and Vanzetti case; contributed to immigration restriction (1921, 1924).' });
  H.card({ id: 'ush7-c08', u: 7, t: '7.9', f: 'Hoover vs. Franklin Roosevelt on the Depression', b: 'Hoover: voluntarism, limited direct relief, Reconstruction Finance Corporation loans to banks and businesses. Roosevelt: direct federal relief, recovery and reform (FDIC, SEC, WPA, Social Security, Wagner Act).' });
  H.card({ id: 'ush7-c09', u: 7, t: '7.10', f: 'Critics of the New Deal', b: 'From the left: Huey Long (Share Our Wealth), Father Coughlin, Francis Townsend (pensions) said it did too little. From the right: the American Liberty League and business leaders said it was too much government. Supreme Court struck down the NIRA (Schechter, 1935) and AAA (1936).' });
  H.card({ id: 'ush7-c10', u: 7, t: '7.12', f: 'Executive Order 8802 vs. Korematsu v. United States (1944)', b: 'EO 8802 (1941): banned racial discrimination in defense industries, after A. Philip Randolph threatened a march. Korematsu: Supreme Court upheld the forced removal of Japanese Americans as a military necessity; Congress apologized and paid redress in 1988.' });
})();
