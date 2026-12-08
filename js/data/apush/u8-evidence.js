// AP U.S. History Unit 8: evidence (see docs/apush-plan.md). Compact helper E; schema as H.ev.
(function () {
  const H = window.HIST;
  const OS = ch => ({ t: 'OpenStax, U.S. History (' + ch + ' chapter)', url: 'https://openstax.org/details/books/us-history' });
  const NARA = (slug, t) => ({ t: 'National Archives, Milestone Documents: ' + t, url: 'https://www.archives.gov/milestone-documents/' + slug });
  const E = (id, t, type, name, date, y, def, ctx, sig, use, th, rel, src, o) => H.ev(Object.assign({ id: 'ev-' + id, u: 8, t: [t], sk: ['cause', 'cc'], type, name, date, y, def, ctx, sig, th, rel: rel.map(r => 'ev-' + r), use, src }, o));
  const CW = OS('Cold War'), PW = OS('postwar America'), CR = OS('civil rights'), V = OS('Vietnam era'), SX = OS('1960s and 1970s');

  // Postwar economy and society
  E('gi-bill', '8.4', 'law', 'GI Bill (Servicemen\'s Readjustment Act)', '1944', 1944,
    'Law providing veterans with education benefits, low-interest home and business loans and unemployment pay.',
    'Congress wanted to ease veterans\' return to civilian life and avoid postwar depression.',
    'It expanded college enrollment and homeownership, but discrimination limited its benefits for many Black veterans.',
    'Use for the postwar middle class and its limits.', ['WXT', 'SOC', 'PCE'], ['levittown', 'baby-boom', 'sun-belt'], [PW]);
  E('levittown', '8.4', 'social', 'Levittown and suburbanization', '1947-1960s', 1947,
    'Mass-produced suburban housing built by William Levitt, with low prices and federally backed mortgages; Levitt restricted sales to whites.',
    'FHA and VA loans, cars and highways encouraged suburban growth.',
    'Suburbs reshaped American life, deepened residential segregation and drained cities.',
    'Use for suburbanization and race.', ['SOC', 'GEO', 'WXT'], ['gi-bill', 'federal-highway-act-1956', 'baby-boom'], [PW], { y2: 1960 });
  E('federal-highway-act-1956', '8.4', 'law', 'Federal-Aid Highway Act of 1956', '1956', 1956,
    'Law authorizing about 41,000 miles of interstate highways, justified partly for national defense.',
    'Eisenhower supported it, and the federal government paid most of the cost.',
    'It boosted trucking and suburbs, and highways often cut through urban Black neighborhoods.',
    'Use for the federal role in postwar growth.', ['GEO', 'WXT', 'SOC'], ['levittown', 'sun-belt', 'baby-boom'], [PW]);
  E('sun-belt', '8.4', 'social', 'Rise of the Sun Belt', '1945-1980', 1950,
    'Population and economic growth in the South and West, driven by defense spending, air conditioning, agriculture, aerospace and retirement migration.',
    'Federal military and research contracts poured into states such as California, Texas and Florida.',
    'It shifted political power southward and westward and led to the conservative resurgence.',
    'Use for migration and political realignment.', ['GEO', 'MIG', 'WXT', 'PCE'], ['gi-bill', 'federal-highway-act-1956', 'levittown'], [PW], { y2: 1980 });
  E('baby-boom', '8.4', 'social', 'Baby boom', '1946-1964', 1946,
    'Surge in births, with about 76 million babies, after World War II.',
    'Prosperity, marriage at young ages and optimism about the future drove it.',
    'It created demand for schools, housing and consumer goods, and later shaped the youth culture of the 1960s.',
    'Use for demographic change.', ['SOC', 'WXT'], ['levittown', 'postwar-consumer-culture', 'counterculture'], [PW], { y2: 1964 });
  E('postwar-consumer-culture', '8.5', 'social', 'Postwar consumer culture and television', '1950s', 1955,
    'Mass consumption of cars, appliances and television, with the share of homes with TVs rising from under 10 percent in 1950 to about 90 percent in 1960.',
    'Credit, advertising and the nuclear family ideal shaped middle-class life.',
    'It promoted conformity and shared national culture while critics saw materialism.',
    'Use for cultural change and consumption.', ['SOC', 'WXT', 'NAT'], ['baby-boom', 'beat-generation', 'levittown'], [PW], { y2: 1960 });
  E('beat-generation', '8.5', 'movement', 'Beat Generation', '1950s', 1955,
    'Writers such as Allen Ginsberg and Jack Kerouac who rejected conformity and materialism.',
    'They criticized the conformist culture of the 1950s.',
    'They influenced the counterculture of the 1960s.',
    'Use for dissent in the 1950s.', ['SOC', 'NAT'], ['postwar-consumer-culture', 'counterculture'], [PW]);

  // Cold War
  E('truman-doctrine', '8.1', 'diplomacy', 'Truman Doctrine', 'March 1947', 1947,
    'Policy committing the United States to support free peoples resisting communism, starting with $400 million for Greece and Turkey.',
    'Britain could no longer support Greece, and Truman framed the conflict as between ways of life.',
    'It set the pattern of containment and U.S. global commitments.',
    'Use for the origins of containment.', ['WOR', 'PCE'], ['marshall-plan', 'kennan-long-telegram', 'nato'], [CW]);
  E('marshall-plan', '8.1', 'economic', 'Marshall Plan', '1948-1952', 1948,
    'U.S. program of about $13 billion in aid to rebuild Western Europe.',
    'U.S. officials believed poverty would encourage communism; the Soviets rejected participation.',
    'It revived Europe, created trade partners and strengthened the Western bloc.',
    'Use for economic tools of containment.', ['WOR', 'WXT'], ['truman-doctrine', 'berlin-airlift', 'nato'], [CW], { y2: 1952 });
  E('kennan-long-telegram', '8.2', 'source', "George Kennan's Long Telegram", 'February 1946', 1946,
    'Diplomat George Kennan\'s analysis of Soviet behavior as expansionist and calling for firm "containment".',
    'It was published as the "X" article in 1947.',
    'It shaped U.S. Cold War strategy.',
    'Use as a primary source on containment.', ['WOR', 'NAT'], ['truman-doctrine', 'nsc-68'], [CW], { sk: ['src', 'cause'] });
  E('berlin-airlift', '8.2', 'event', 'Berlin Blockade and Airlift', '1948-1949', 1948,
    'Soviet blockade of West Berlin, answered by a U.S. and British airlift of supplies for almost a year.',
    'Disputes over the future of Germany led to the blockade.',
    'It strengthened Western unity and led to the creation of West Germany and NATO.',
    'Use for early Cold War crises.', ['WOR'], ['marshall-plan', 'nato'], [CW], { y2: 1949 });
  E('nato', '8.2', 'institution', 'NATO', '1949', 1949,
    'North Atlantic Treaty Organization, a military alliance of the United States, Canada and Western European nations in which an attack on one is an attack on all.',
    'It was the first U.S. peacetime alliance and was answered by the Warsaw Pact (1955).',
    'It institutionalized U.S. commitment to Europe\'s defense.',
    'Use for collective security.', ['WOR', 'PCE'], ['berlin-airlift', 'truman-doctrine', 'nsc-68'], [CW]);
  E('nsc-68', '8.2', 'source', 'NSC-68', '1950', 1950,
    'Top-secret report urging a major military buildup to contain the Soviet Union.',
    'It came after the Soviet atomic test (1949) and the Communist victory in China.',
    'It led to a large increase in defense spending after the Korean War began.',
    'Use for the militarization of containment.', ['WOR', 'WXT', 'PCE'], ['korean-war', 'kennan-long-telegram'], [CW], { sk: ['src', 'cause'] });
  E('korean-war', '8.2', 'war', 'Korean War', '1950-1953', 1950,
    'War after North Korea invaded South Korea, with U.S.-led UN forces and later Chinese intervention, ending in an armistice near the 38th parallel.',
    'Truman sent troops without a congressional declaration and fired General MacArthur for challenging him.',
    'It produced a limited war with no clear victory, militarized containment and tied the United States to Asia.',
    'Use for limited war and containment.', ['WOR', 'PCE'], ['nsc-68', 'massive-retaliation'], [CW], { y2: 1953 });
  E('massive-retaliation', '8.2', 'idea', 'Massive retaliation and brinkmanship', '1950s', 1954,
    'Eisenhower and Dulles\'s policy of threatening nuclear response to aggression.',
    'It was cheaper than large conventional armies.',
    'It spurred an arms race.',
    'Use for Eisenhower-era Cold War strategy.', ['WOR', 'WXT'], ['korean-war', 'sputnik', 'cia-covert-operations'], [CW]);
  E('sputnik', '8.2', 'event', 'Sputnik', 'October 1957', 1957,
    'Soviet launch of the first artificial satellite.',
    'It raised fears of Soviet technological superiority.',
    'It led to the National Defense Education Act (1958) and the creation of NASA.',
    'Use for science, education and the space race.', ['WOR', 'WXT', 'SOC'], ['massive-retaliation', 'eisenhower-farewell-address'], [CW]);
  E('eisenhower-farewell-address', '8.2', 'source', "Eisenhower's farewell address", 'January 1961', 1961,
    'Speech warning of the "military-industrial complex" and its influence.',
    'Defense spending had grown greatly during the Cold War.',
    'It is a key primary source on concerns about militarization.',
    'Use for debate over defense spending.', ['WOR', 'PCE', 'WXT'], ['sputnik', 'nsc-68'], [CW], { sk: ['src', 'cc'] });
  E('cuban-missile-crisis', '8.2', 'event', 'Cuban Missile Crisis', 'October 1962', 1962,
    'Thirteen-day confrontation after the United States discovered Soviet missiles in Cuba, ending when Khrushchev removed them in return for a U.S. pledge not to invade and removal of missiles from Turkey.',
    'It followed the failed Bay of Pigs invasion of 1961.',
    'It brought the world closest to nuclear war and led to a hotline and the Test Ban Treaty (1963).',
    'Use for the peak of Cold War tension.', ['WOR'], ['detente', 'massive-retaliation'], [CW]);
  E('detente', '8.2', 'diplomacy', 'Détente', '1969-1979', 1972,
    'Easing of Cold War tension under Nixon and Kissinger, including the opening to China (1972), SALT I and the ABM Treaty.',
    'The war in Vietnam and a changing balance of power led to the new approach.',
    'It reduced direct confrontation but declined after the Soviet invasion of Afghanistan (1979).',
    'Use for change in Cold War strategy.', ['WOR'], ['cuban-missile-crisis', 'vietnamization'], [CW], { y2: 1979 });

  // Red Scare
  E('loyalty-review-program', '8.3', 'law', 'Federal loyalty program', '1947', 1947,
    'Truman\'s executive order requiring loyalty reviews for federal employees.',
    'Fear of Soviet espionage followed the Hiss and Rosenberg cases.',
    'It led to investigations and dismissals, and helped create the climate of the Red Scare.',
    'Use for security versus civil liberties.', ['PCE', 'NAT'], ['huac-hollywood-ten', 'mccarthyism'], [CW]);
  E('huac-hollywood-ten', '8.3', 'event', 'HUAC and the Hollywood Ten', '1947', 1947,
    'House Un-American Activities Committee hearings that questioned the entertainment industry; ten screenwriters and directors who refused to answer were jailed and blacklisted.',
    'Anticommunism grew after the war.',
    'Blacklists ended careers.',
    'Use for the Red Scare and civil liberties.', ['PCE', 'NAT', 'SOC'], ['mccarthyism', 'loyalty-review-program'], [CW]);
  E('mccarthyism', '8.3', 'movement', 'McCarthyism', '1950-1954', 1950,
    'Senator Joseph McCarthy\'s unproven accusations of communist infiltration, which led to blacklists and fear until his censure in 1954.',
    'The Soviet atomic bomb, China\'s fall and the Korean War heightened anxiety.',
    'It damaged reputations and chilled dissent, and became a symbol of political paranoia.',
    'Use for Cold War domestic politics.', ['PCE', 'NAT', 'SOC'], ['huac-hollywood-ten', 'loyalty-review-program'], [CW], { y2: 1954 });
  E('taft-hartley-act', '8.3', 'law', 'Taft-Hartley Act', '1947', 1947,
    'Law restricting union powers, including banning the closed shop and requiring union leaders to swear they were not communists.',
    'Republicans in Congress passed it over Truman\'s veto after strikes in 1946.',
    'It weakened labor\'s postwar influence.',
    'Use for labor and anticommunism.', ['WXT', 'PCE', 'SOC'], ['mccarthyism', 'loyalty-review-program'], [PW]);

  // Civil rights
  E('executive-order-9981', '8.6', 'law', 'Executive Order 9981', 'July 1948', 1948,
    'Truman\'s order ending segregation in the armed forces.',
    'A. Philip Randolph threatened protests, and Cold War competition made racism a liability.',
    'It started integration of the military, which proceeded slowly until the Korean War.',
    'Use for early federal action on civil rights.', ['PCE', 'SOC', 'WOR'], ['mendez-v-westminster', 'brown-v-board'], [CR]);
  E('mendez-v-westminster', '8.6', 'court', 'Mendez v. Westminster', '1947', 1947,
    'Federal case in California ruling that segregating Mexican American children was unconstitutional.',
    'It was brought by Mexican American families led by Sylvia Mendez\'s parents.',
    'It helped lead California to end school segregation and influenced Brown v. Board.',
    'Use for Latino civil rights.', ['SOC', 'PCE', 'NAT'], ['brown-v-board'], [CR]);
  E('brown-v-board', '8.6', 'court', 'Brown v. Board of Education', '1954', 1954,
    'Unanimous Supreme Court decision ruling that segregated public schools are inherently unequal, overturning Plessy for education.',
    'The NAACP Legal Defense Fund, led by Thurgood Marshall, argued the case using social science evidence.',
    'It energized the civil rights movement and triggered "massive resistance" in the South.',
    'Use for the legal strategy and effects of civil rights.', ['PCE', 'SOC', 'NAT'], ['little-rock-nine', 'montgomery-bus-boycott', 'civil-rights-act-1964'], [NARA('brown-v-board-of-education', 'Brown v. Board of Education (1954)'), CR]);
  E('montgomery-bus-boycott', '8.6', 'event', 'Montgomery Bus Boycott', '1955-1956', 1955,
    'Year-long Black boycott of Montgomery\'s buses after Rosa Parks was arrested, led by the Montgomery Improvement Association and Martin Luther King Jr.',
    'The Women\'s Political Council and local activists organized it.',
    'The Supreme Court ended bus segregation and King became a national leader.',
    'Use for nonviolent mass action.', ['SOC', 'PCE'], ['brown-v-board', 'greensboro-sit-ins'], [CR], { y2: 1956 });
  E('little-rock-nine', '8.6', 'event', 'Little Rock Nine', '1957', 1957,
    'Nine Black students integrating Central High School in Little Rock, Arkansas, where Eisenhower sent federal troops after Governor Faubus defied a court order.',
    'Southern officials resisted Brown.',
    'It showed federal enforcement of desegregation.',
    'Use for resistance to Brown and federal power.', ['PCE', 'SOC'], ['brown-v-board'], [CR]);
  E('greensboro-sit-ins', '8.10', 'event', 'Greensboro sit-ins and SNCC', '1960', 1960,
    'Black college students sat at a whites-only lunch counter in Greensboro, North Carolina, sparking sit-ins across the South and the founding of the Student Nonviolent Coordinating Committee (SNCC).',
    'Young activists brought energy and new tactics.',
    'They desegregated many facilities and expanded the movement.',
    'Use for youth activism.', ['SOC', 'PCE'], ['freedom-rides', 'montgomery-bus-boycott'], [CR]);
  E('freedom-rides', '8.10', 'event', 'Freedom Rides', '1961', 1961,
    'Integrated groups traveling by bus through the South to test desegregation of interstate travel; they faced violence.',
    'CORE organized them after the Supreme Court banned segregation in interstate travel.',
    'Federal protection and ICC rulings followed.',
    'Use for direct action and federal response.', ['SOC', 'PCE'], ['greensboro-sit-ins', 'letter-birmingham-jail'], [CR]);
  E('letter-birmingham-jail', '8.10', 'source', "Letter from Birmingham Jail", 'April 1963', 1963,
    'Martin Luther King Jr.\'s letter defending nonviolent direct action and explaining why Black Americans could not "wait".',
    'King was jailed during Birmingham protests, where police used dogs and fire hoses on children.',
    'It is a key text on nonviolence and the moral argument for civil rights.',
    'Use as a primary source.', ['SOC', 'PCE', 'NAT'], ['march-on-washington', 'civil-rights-act-1964'], [CR], { sk: ['src', 'arg'] });
  E('march-on-washington', '8.10', 'event', 'March on Washington', 'August 28, 1963', 1963,
    'Demonstration of about 250,000 people for "jobs and freedom", where King gave the "I Have a Dream" speech.',
    'It was organized by A. Philip Randolph, Bayard Rustin and a coalition of groups.',
    'It increased support for the civil rights bill.',
    'Use for the peak of the nonviolent movement.', ['SOC', 'PCE'], ['letter-birmingham-jail', 'civil-rights-act-1964'], [CR]);
  E('civil-rights-act-1964', '8.10', 'law', 'Civil Rights Act of 1964', '1964', 1964,
    'Law banning discrimination in public accommodations, employment (Title VII) and federally funded programs, and creating the EEOC.',
    'Kennedy proposed it; Lyndon Johnson pushed it through after Kennedy\'s assassination, overcoming a Senate filibuster.',
    'It ended legal segregation and also covered sex discrimination, supporting the women\'s movement.',
    'Use for federal civil rights action.', ['PCE', 'SOC', 'NAT'], ['march-on-washington', 'voting-rights-act-1965', 'great-society'], [NARA('civil-rights-act', 'Civil Rights Act (1964)'), CR]);
  E('voting-rights-act-1965', '8.10', 'law', 'Voting Rights Act of 1965', '1965', 1965,
    'Law banning literacy tests and authorizing federal examiners and oversight of areas with discrimination.',
    'The Selma marches and "Bloody Sunday" (March 1965) pressured Congress.',
    'Black voter registration in the South rose sharply.',
    'Use for the culmination of the civil rights era.', ['PCE', 'SOC', 'NAT'], ['civil-rights-act-1964', 'great-society', 'black-power'], [NARA('voting-rights-act', 'Voting Rights Act (1965)'), CR]);
  E('urban-uprisings-kerner', '8.10', 'event', 'Urban uprisings and the Kerner Commission', '1965-1968', 1967,
    'Riots in Watts (1965), Newark and Detroit (1967) and others, investigated by the Kerner Commission, which warned that the nation was "moving toward two societies, one black, one white".',
    'Segregation, unemployment and police conduct in Northern and Western cities caused anger.',
    'They shifted attention to economic inequality and fueled a white backlash.',
    'Use for limits of civil rights legislation.', ['SOC', 'PCE', 'GEO'], ['black-power', 'silent-majority-southern-strategy'], [CR], { y2: 1968 });
  E('black-power', '8.10', 'movement', 'Black Power', '1966-1970s', 1966,
    'Movement stressing racial pride, self-determination and community control, associated with Stokely Carmichael, Malcolm X and the Black Panther Party.',
    'Frustration over slow progress and urban poverty led some to reject strict nonviolence.',
    'It encouraged Black studies, cultural pride and political organization.',
    'Use for changing goals within the civil rights movement.', ['SOC', 'NAT', 'PCE'], ['urban-uprisings-kerner', 'voting-rights-act-1965'], [CR], { y2: 1975 });

  // Vietnam and foreign policy
  E('cia-covert-operations', '8.7', 'event', 'CIA covert operations', '1953-1961', 1953,
    'U.S. intelligence operations to overthrow governments in Iran (1953) and Guatemala (1954) and the failed Bay of Pigs invasion (1961).',
    'Eisenhower sought low-cost ways to fight communism.',
    'They produced lasting resentment toward the United States in some regions.',
    'Use for Cold War interventions in the Third World.', ['WOR', 'PCE'], ['massive-retaliation', 'cuban-missile-crisis'], [CW], { y2: 1961 });
  E('domino-theory', '8.8', 'idea', 'Domino theory', '1950s-1960s', 1954,
    'Belief that if one Southeast Asian nation fell to communism, others would follow.',
    'Eisenhower described it in 1954, and it was used to justify U.S. involvement in Vietnam.',
    'It led to growing commitment to South Vietnam.',
    'Use for the rationale of the Vietnam War.', ['WOR'], ['gulf-of-tonkin-resolution', 'korean-war'], [V], { y2: 1975 });
  E('gulf-of-tonkin-resolution', '8.8', 'law', 'Gulf of Tonkin Resolution', 'August 1964', 1964,
    'Congressional resolution giving Johnson authority to use force in Vietnam after reported attacks on U.S. ships.',
    'It passed almost unanimously and was used as a substitute for a declaration of war.',
    'Later doubts about the incidents contributed to the War Powers Resolution.',
    'Use for executive power in war.', ['WOR', 'PCE'], ['domino-theory', 'war-powers-resolution', 'tet-offensive'], [V]);
  E('tet-offensive', '8.8', 'war', 'Tet Offensive', 'January 1968', 1968,
    'Massive North Vietnamese and Viet Cong attacks across South Vietnam; a military defeat for them but a political blow to U.S. confidence.',
    'It contradicted official claims that the war was being won.',
    'It led to Johnson\'s decision not to run again and increased antiwar sentiment.',
    'Use as a turning point in public opinion.', ['WOR', 'PCE'], ['gulf-of-tonkin-resolution', 'antiwar-movement', 'vietnamization'], [V]);
  E('vietnamization', '8.8', 'event', 'Vietnamization', '1969-1973', 1969,
    'Nixon\'s policy of withdrawing U.S. troops while building up South Vietnamese forces, combined with bombing and the invasion of Cambodia (1970).',
    'Nixon sought "peace with honor".',
    'The Paris Peace Accords (1973) ended U.S. involvement and South Vietnam fell in 1975.',
    'Use for the end of the war.', ['WOR', 'PCE'], ['tet-offensive', 'antiwar-movement', 'detente'], [V], { y2: 1973 });
  E('antiwar-movement', '8.8', 'movement', 'Antiwar movement', '1965-1973', 1967,
    'Protests against the Vietnam War by students, clergy, veterans and others, including the Kent State shootings (May 1970).',
    'The draft, casualties and televised images fueled opposition.',
    'It divided Americans and influenced policy and politics.',
    'Use for dissent and generational conflict.', ['SOC', 'PCE', 'WOR'], ['counterculture', 'tet-offensive', 'silent-majority-southern-strategy'], [V], { y2: 1973 });
  E('war-powers-resolution', '8.8', 'law', 'War Powers Resolution', '1973', 1973,
    'Law, passed over Nixon\'s veto, requiring presidents to notify Congress within 48 hours of sending troops into hostilities and limiting deployments to 60 days without approval.',
    'It reflected frustration with the undeclared war in Vietnam.',
    'It illustrates the effort to limit executive power, though presidents have often bypassed it.',
    'Use for the balance of war powers.', ['PCE', 'WOR'], ['gulf-of-tonkin-resolution', 'watergate'], [V]);

  // Great Society and rights movements
  E('great-society', '8.9', 'reform', 'Great Society', '1964-1968', 1964,
    'Lyndon Johnson\'s domestic program, including the War on Poverty, Medicare and Medicaid, aid to education, the Voting Rights Act and Immigration Act of 1965.',
    'Johnson used his 1964 landslide and Democratic majorities.',
    'It expanded the federal role in health, education and anti-poverty efforts and lowered poverty rates, but critics argued about cost and effectiveness.',
    'Use for liberalism at its peak.', ['PCE', 'SOC', 'WXT'], ['medicare-medicaid', 'immigration-act-1965', 'voting-rights-act-1965'], [SX], { y2: 1968 });
  E('medicare-medicaid', '8.9', 'law', 'Medicare and Medicaid', '1965', 1965,
    'Programs providing health insurance for older Americans (Medicare) and low-income people (Medicaid).',
    'They were passed as part of the Great Society.',
    'They greatly reduced poverty among seniors and expanded federal responsibility for health care.',
    'Use for the expansion of the welfare state.', ['PCE', 'SOC'], ['great-society'], [SX]);
  E('immigration-act-1965', '8.9', 'law', 'Immigration and Nationality Act of 1965', '1965', 1965,
    'Law ending the national-origins quota system and favoring family reunification and skilled workers.',
    'The civil rights era made discrimination in immigration policy seem unjust.',
    'It led to growth in immigration from Asia and Latin America and changed the nation\'s demography.',
    'Use for immigration policy change.', ['MIG', 'PCE', 'SOC'], ['great-society', 'civil-rights-act-1964'], [SX]);
  E('warren-court', '8.9', 'court', 'Warren Court', '1953-1969', 1960,
    'Supreme Court led by Earl Warren that expanded civil rights and liberties, with decisions such as Brown, Mapp v. Ohio, Gideon v. Wainwright, Miranda v. Arizona and Engel v. Vitale.',
    'The Court used the 14th Amendment to apply protections to the states.',
    'It also provoked criticism from conservatives, such as calls to "impeach Earl Warren".',
    'Use for the role of the judiciary.', ['PCE', 'NAT', 'SOC'], ['brown-v-board', 'great-society'], [SX], { y2: 1969 });
  E('feminine-mystique', '8.11', 'source', 'The Feminine Mystique', '1963', 1963,
    'Betty Friedan\'s book arguing that the ideal of suburban housewife left many women unfulfilled.',
    'It reached educated, middle-class women.',
    'It helped launch the modern women\'s movement.',
    'Use for second-wave feminism.', ['SOC', 'NAT'], ['now', 'roe-v-wade'], [SX], { sk: ['src', 'cause'] });
  E('now', '8.11', 'institution', 'National Organization for Women', '1966', 1966,
    'Women\'s rights organization founded by Betty Friedan and others to press for equality in employment, education and law.',
    'It formed after the EEOC failed to enforce the ban on sex discrimination.',
    'It lobbied for the Equal Rights Amendment and legal change.',
    'Use for organizing the women\'s movement.', ['SOC', 'PCE'], ['feminine-mystique', 'equal-rights-amendment'], [SX]);
  E('roe-v-wade', '8.11', 'court', 'Roe v. Wade', '1973', 1973,
    'Supreme Court decision recognizing a constitutional right to abortion under the right to privacy (later overturned in Dobbs, 2022).',
    'It followed Griswold v. Connecticut (1965), which protected contraception use.',
    'It energized both feminists and the religious right.',
    'Use for the culture wars.', ['SOC', 'PCE', 'NAT'], ['feminine-mystique', 'equal-rights-amendment'], [SX]);
  E('equal-rights-amendment', '8.11', 'law', 'Equal Rights Amendment', '1972-1982', 1972,
    'Proposed constitutional amendment banning discrimination based on sex; Congress sent it to the states in 1972, but it fell short of ratification.',
    'Phyllis Schlafly led a campaign against it, arguing it would harm traditional roles.',
    'Its defeat showed the strength of the conservative backlash.',
    'Use for limits and opposition to the women\'s movement.', ['SOC', 'PCE'], ['now', 'roe-v-wade', 'silent-majority-southern-strategy'], [SX], { y2: 1982 });
  E('united-farm-workers', '8.11', 'movement', 'United Farm Workers', '1962-1970', 1965,
    'Union of farmworkers led by Cesar Chavez and Dolores Huerta that used strikes, the grape boycott and nonviolence.',
    'Many farmworkers were Mexican American and Filipino and had been excluded from the Wagner Act.',
    'It won contracts and became a symbol of the Chicano movement.',
    'Use for Latino activism and labor.', ['SOC', 'WXT', 'PCE'], ['black-power', 'american-indian-movement'], [SX], { y2: 1970 });
  E('american-indian-movement', '8.11', 'movement', 'American Indian Movement', '1968-1970s', 1968,
    'Native activist group that protested treaty violations and poverty, including the occupations of Alcatraz (1969), the BIA headquarters (1972) and Wounded Knee (1973).',
    'Urban Native Americans and "Red Power" activists drew attention to sovereignty.',
    'It led to the Indian Self-Determination Act (1975) and greater tribal control.',
    'Use for Native activism.', ['SOC', 'PCE', 'NAT'], ['black-power', 'united-farm-workers'], [SX], { y2: 1975 });
  E('stonewall', '8.11', 'event', 'Stonewall uprising', 'June 1969', 1969,
    'Patrons of the Stonewall Inn in New York resisted a police raid, an event that helped launch the modern gay liberation movement.',
    'Police harassment of gay bars was routine.',
    'It spurred new activist groups and annual pride marches.',
    'Use for LGBTQ rights.', ['SOC', 'NAT', 'PCE'], ['american-indian-movement', 'counterculture'], [SX]);
  E('port-huron-statement', '8.12', 'source', 'Port Huron Statement', '1962', 1962,
    'Manifesto of Students for a Democratic Society calling for participatory democracy and criticizing apathy, racism and the Cold War.',
    'It marked the rise of the New Left.',
    'It shaped student activism.',
    'Use as a primary source for the New Left.', ['SOC', 'PCE', 'NAT'], ['counterculture', 'antiwar-movement'], [SX], { sk: ['src', 'cause'] });
  E('counterculture', '8.12', 'movement', 'Counterculture', '1960s', 1967,
    'Youth culture that rejected mainstream values through music, drugs, communal living, sexual freedom and the "Summer of Love" (1967) and Woodstock (1969).',
    'Baby boomers, the war and prosperity fostered it.',
    'It influenced culture and provoked conservative backlash.',
    'Use for youth rebellion and cultural change.', ['SOC', 'NAT'], ['port-huron-statement', 'antiwar-movement', 'baby-boom'], [SX], { y2: 1970 });
  E('silent-majority-southern-strategy', '8.12', 'idea', 'Silent majority and Southern strategy', '1968-1972', 1969,
    'Nixon\'s appeals to Americans who disliked protest and rapid change, and Republican efforts to attract white Southern voters.',
    'George Wallace and urban unrest showed backlash.',
    'It reshaped party coalitions and began the Republican shift in the South.',
    'Use for conservative backlash and political realignment.', ['PCE', 'SOC'], ['urban-uprisings-kerner', 'antiwar-movement', 'equal-rights-amendment', 'sun-belt'], [SX], { y2: 1972 });
  E('watergate', '8.14', 'event', 'Watergate', '1972-1974', 1972,
    'Scandal that began with a break-in at Democratic headquarters and led to Nixon\'s resignation in August 1974 after the Supreme Court ordered release of the tapes.',
    'Nixon\'s aides covered up the crime.',
    'It reduced trust in government and led to reforms.',
    'Use for the limits of presidential power and public distrust.', ['PCE', 'NAT'], ['war-powers-resolution', 'carter-crisis-of-confidence'], [SX], { y2: 1974 });
  E('stagflation', '8.14', 'economic', 'Stagflation', '1970s', 1974,
    'Combination of high inflation, slow growth and high unemployment in the 1970s.',
    'The Vietnam War spending, the end of the Bretton Woods system and oil shocks contributed.',
    'It undermined confidence in Keynesian policies and helped conservatives.',
    'Use for economic change and political realignment.', ['WXT', 'PCE'], ['oil-embargo-1973', 'carter-crisis-of-confidence'], [SX], { y2: 1980 });

  // Environment and Carter
  E('silent-spring', '8.13', 'source', 'Silent Spring', '1962', 1962,
    'Rachel Carson\'s book warning of harm from pesticides such as DDT.',
    'It drew attention to chemicals in the food chain.',
    'It helped start the modern environmental movement.',
    'Use for environmental awareness.', ['GEO', 'SOC', 'WXT'], ['earth-day-epa', 'environmental-laws-1970s'], [SX], { sk: ['src', 'cause'] });
  E('earth-day-epa', '8.13', 'event', 'Earth Day and the EPA', '1970', 1970,
    'First Earth Day (April 1970) drew millions; Nixon created the Environmental Protection Agency later that year.',
    'Environmental disasters such as the Cuyahoga River fire and Santa Barbara oil spill fueled concern.',
    'It led to a wave of environmental laws.',
    'Use for the environmental movement.', ['GEO', 'PCE', 'SOC'], ['silent-spring', 'environmental-laws-1970s'], [SX]);
  E('environmental-laws-1970s', '8.13', 'law', 'Environmental laws of the 1970s', '1970-1980', 1972,
    'Laws including the Clean Air Act (1970), Clean Water Act (1972) and Endangered Species Act (1973).',
    'Bipartisan majorities supported them.',
    'They expanded federal regulation, which businesses and later conservatives criticized.',
    'Use for the growth of regulation.', ['GEO', 'PCE', 'WXT'], ['earth-day-epa', 'oil-embargo-1973'], [SX], { y2: 1980 });
  E('oil-embargo-1973', '8.13', 'event', '1973 oil embargo', '1973-1974', 1973,
    'OPEC embargo on oil exports to the United States after the Yom Kippur War, causing shortages and higher prices.',
    'The United States depended on imported oil.',
    'It triggered energy conservation measures and economic distress.',
    'Use for the limits of U.S. power and the 1970s economy.', ['WXT', 'WOR', 'GEO'], ['stagflation', 'environmental-laws-1970s', 'carter-crisis-of-confidence'], [SX], { y2: 1974 });
  E('carter-crisis-of-confidence', '8.14', 'source', "Carter's 'crisis of confidence' speech", 'July 1979', 1979,
    'Jimmy Carter\'s televised address describing a national "crisis of confidence" amid energy shortages and inflation.',
    'It followed the Iran hostage crisis and the Iranian Revolution.',
    'It is often seen as a symbol of 1970s malaise that Reagan\'s optimism answered in 1980.',
    'Use as a primary source for the late 1970s.', ['PCE', 'NAT', 'WXT'], ['stagflation', 'watergate', 'oil-embargo-1973'], [SX], { sk: ['src', 'cc'] });
  E('bakke', '8.14', 'court', 'Regents of the University of California v. Bakke', '1978', 1978,
    'Supreme Court ruling that struck down racial quotas in admissions but allowed race as one factor.',
    'Allan Bakke sued over rejection from a medical school that reserved seats for minority students.',
    'It set the terms of the affirmative-action debate for decades.',
    'Use for debates over affirmative action.', ['PCE', 'SOC', 'NAT'], ['civil-rights-act-1964', 'silent-majority-southern-strategy'], [SX]);
  // Extra flashcards (comparisons and definitions), added 2026-12-08
  H.card({ id: 'ush8-c01', u: 8, t: '8.2', f: 'Truman Doctrine vs. Marshall Plan', b: "Truman Doctrine (1947): aid to Greece and Turkey; policy to support free peoples resisting subjugation (containment). Marshall Plan (1948): about $13 billion to rebuild Western Europe's economies; Soviet bloc refused it." });
  H.card({ id: 'ush8-c02', u: 8, t: '8.2', f: 'NATO (1949) vs. Warsaw Pact (1955)', b: 'NATO: Western military alliance, an attack on one is an attack on all; first U.S. peacetime alliance. Warsaw Pact: Soviet-led alliance of Eastern European states, formed after West Germany joined NATO.' });
  H.card({ id: 'ush8-c03', u: 8, t: '8.3', f: 'HUAC vs. McCarthyism', b: "HUAC: House committee investigating alleged communists, including Hollywood (Hollywood Ten, 1947). McCarthyism: Senator Joseph McCarthy's unsupported accusations (from 1950) of communists in government; censured by the Senate in 1954." });
  H.card({ id: 'ush8-c04', u: 8, t: '8.4', f: 'Massive retaliation vs. flexible response', b: 'Massive retaliation (Eisenhower, Dulles): rely on nuclear weapons to deter Soviet aggression, cheaper than large armies. Flexible response (Kennedy): a range of options, including conventional and counterinsurgency forces.' });
  H.card({ id: 'ush8-c05', u: 8, t: '8.6', f: 'Brown v. Board (1954) vs. Plessy v. Ferguson (1896)', b: 'Plessy upheld "separate but equal." Brown (Warren Court, unanimous) ruled segregated public schools "inherently unequal," overturning Plessy in education. Brown II (1955) ordered desegregation "with all deliberate speed," which allowed delay.' });
  H.card({ id: 'ush8-c06', u: 8, t: '8.8', f: 'Gulf of Tonkin Resolution (1964) vs. War Powers Resolution (1973)', b: "Tonkin: Congress authorized the president to use force in Southeast Asia without a declaration of war. War Powers: passed over Nixon's veto; the president must notify Congress within 48 hours and withdraw forces within 60-90 days without authorization." });
  H.card({ id: 'ush8-c07', u: 8, t: '8.9', f: 'Civil Rights Act (1964) vs. Voting Rights Act (1965)', b: '1964: banned discrimination in public accommodations and employment; created the EEOC. 1965: suspended literacy tests and sent federal examiners to register voters; followed Selma; sharply raised Black voter registration in the South.' });
  H.card({ id: 'ush8-c08', u: 8, t: '8.10', f: 'SNCC (1960) vs. Black Power', b: 'SNCC: student nonviolent group (sit-ins, Freedom Rides, Freedom Summer). By 1966, under Stokely Carmichael, SNCC embraced Black Power: self-reliance, pride and community control, and less emphasis on integration and nonviolence.' });
  H.card({ id: 'ush8-c09', u: 8, t: '8.11', f: 'Great Society programs', b: "Johnson's domestic agenda: Economic Opportunity Act (War on Poverty, Head Start, Job Corps), Medicare and Medicaid (1965), Elementary and Secondary Education Act, Immigration and Nationality Act (1965), civil rights laws." });
  H.card({ id: 'ush8-c10', u: 8, t: '8.13', f: 'Silent majority and the Southern strategy', b: "Nixon's appeal to Americans who did not protest and valued order. The Southern strategy sought white Southern voters disaffected by civil rights and Democratic liberalism, part of a long realignment of the South toward Republicans." });
})();
