import original from './original-content.json';

export const company = { name: 'Blacksand Plc', founded: '1952', headquarters: 'Abuja, Nigeria', email: 'info@blacksand.com', phone: '+234 9 461 5000' };
export const navigation = [
  { label: 'Company', path: '/company', description: 'Our heritage, governance, leadership, and global operating footprint.', children: [ ['Overview', '/company'], ['Leadership', '/company/leadership'], ['Governance', '/company/governance'], ['Our history', '/company/history'], ['Global presence', '/company/global-presence'] ] },
  { label: 'Businesses', path: '/businesses', description: 'An integrated value chain across upstream, refining, LNG, and global trading.', children: [ ['Our businesses', '/businesses'], ['Upstream', '/businesses/upstream'], ['Downstream & refining', '/businesses/downstream'], ['Gas & power', '/businesses/gas-power'], ['Trading & supply', '/businesses/trading'] ] },
  { label: 'Sustainability', path: '/sustainability', description: 'Process safety, emissions discipline, environmental stewardship, and host communities.', children: [ ['Our approach', '/sustainability'], ['Climate & environment', '/sustainability/climate'], ['People & communities', '/sustainability/communities'], ['Safety & wellbeing', '/sustainability/safety'] ] },
  { label: 'Investors', path: '/investors', description: 'Financial results, capital discipline, regulatory disclosures, and governance.', children: [ ['Investor overview', '/investors'], ['Financial performance', '/investors/financials'], ['Reports & resources', '/investors/reports'], ['Investor enquiries', '/contact?topic=investors'] ] },
  { label: 'Perspectives', path: '/perspectives', description: 'Briefings on energy security, integrated operations, responsibility, and heritage.', children: [ ['All perspectives', '/perspectives'], ['Energy & infrastructure', '/perspectives?category=Energy'], ['Responsibility', '/perspectives?category=Responsibility'], ['Our story', '/perspectives?category=Company'] ] },
] as const;

export const photos = {
  lng: { local: 'lng', id: '', alt: 'Industrial energy facility with wind turbines beneath a cloudy sky', credit: 'Supplied project photograph', source: 'https://unsplash.com/photos/g8FpKb4J38E' },
  refinery: { local: 'refinery', id: '', alt: 'Refinery towers and storage tanks in warm evening light', credit: 'Red Shuheart', source: 'https://unsplash.com/photos/Wb4vcBqyGT8' },
  offshore: { local: 'offshore', id: '', alt: 'An offshore production platform surrounded by open water', credit: 'Zach Theo', source: 'https://unsplash.com/photos/guADzpF9pDI' },
  wind: { local: 'wind', id: '', alt: 'Wind power and solar panels beside an industrial energy facility', credit: 'Arno Senoner', source: 'https://unsplash.com/photos/SVO98wCEAME' },
  shipping: { local: 'shipping', id: '', alt: 'An offshore construction vessel viewed from above', credit: 'J. F. Manzanero', source: 'https://unsplash.com/photos/0eqs4wjebyc' },
  forest: { local: 'forest', id: 'photo-1525177356521-6056d3866e61', alt: 'Dense green forest canopy seen from above', credit: 'CHUTTERSNAP', source: 'https://unsplash.com/photos/90fArTCswjQ' },
  port: { local: 'port', id: '', alt: 'Offshore drilling infrastructure and port cranes at dusk', credit: 'Maria Lupan', source: 'https://unsplash.com/photos/hy97yy3e03A' },
  workers: { local:'workers', id:'', alt:'Two industrial workers wearing hard hats and protective workwear', credit:'Aldward Castillo', source:'https://unsplash.com/photos/wbRVsqNtDpk' },
  power: { local:'power', id:'', alt:'Power plant infrastructure against a pale blue sky', credit:'Scott Webb', source:'https://unsplash.com/photos/RQJpfyUyZ-o' },
  retail: { local:'retail', id:'', alt:'Fuel nozzles at a retail filling station', credit:'Engin Akyurt', source:'https://unsplash.com/photos/nipgFe8mWB8' },
  history: { local:'history', id:'', alt:'Black and white industrial photograph of two workers in hard hats', credit:'Semen Zhuravlev', source:'https://unsplash.com/photos/gtZ7xkuF1RE' },
  fieldwork: { local:'fieldwork', id:'', alt:'Industrial worker walking through a processing facility', credit:'Abdolhassan Fazeli', source:'https://unsplash.com/photos/T4OhUmACbfo' },
  onshore: { local:'onshore', id:'', alt:'Onshore drilling installation in an arid landscape', credit:'Yuan Chen', source:'https://unsplash.com/photos/wFJCdcjXrxU' },
  marine: { local:'marine', id:'', alt:'Deck piping and an industrial worker aboard a marine vessel', credit:'Kajetan Sumila', source:'https://unsplash.com/photos/ng3lS6LtQNk' },
};
export type PhotoKey = keyof typeof photos;
export const imageUrl = (key: PhotoKey, width = 1920) => photos[key].local ? `/media/${photos[key].local}-${width<=640?640:width<=1200?1200:1920}.jpg` : `https://images.unsplash.com/${photos[key].id}?auto=format&fit=crop&w=${width}&q=85`;

export const facts = [
  { value: '1952', label: 'Year established in Kano' },
  { value: '4', label: 'Integrated operating companies' },
  { value: '15+', label: 'Countries across our portfolio' },
  { value: '685k', label: 'boe/d upstream production capacity' },
];
// Illustrative figures for the fictional FY2026 reporting period.
export const financialYear = 2026;
export const nairaPerUsd = 1500;
const nairaFormat = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 2 });
const dollarFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
export const financials = [
  { label: 'Revenue', usdBillions: 58.4 },
  { label: 'EBITDA', usdBillions: 14.5 },
  { label: 'Net income', usdBillions: 6.5 },
  { label: 'Total assets', usdBillions: 128.7 },
].map(item => {
  const nairaTrillions = item.usdBillions * nairaPerUsd / 1000;
  return {
    ...item,
    nairaTrillions,
    nairaValue: '₦' + nairaFormat.format(nairaTrillions) + 'tn',
    usdValue: 'US$' + dollarFormat.format(item.usdBillions) + 'bn',
  };
});
export const businesses: { slug: string; number: string; name: string; short: string; description: string; photo: PhotoKey; metric: string; metricLabel: string; assets: {name: string; location: string; detail: string}[]; paragraphs: string[] }[] = [
  {
    slug: 'upstream',
    number: '01',
    name: 'Blacksand Exploration and Production Company Ltd (BEPCO)',
    short: 'Exploration, development & production',
    description: 'High-value onshore and deepwater hydrocarbon production anchored in Nigeria, Angola, Egypt, Oman, and Ghana.',
    photo: 'offshore',
    metric: '685,000',
    metricLabel: 'boe/d portfolio production capacity',
    assets: [
      { name: 'Niger Delta onshore & swamp fields', location: 'Nigeria', detail: '195,000 boe/d · Core operating hub' },
      { name: 'Angola deepwater offshore blocks', location: 'Angola', detail: '210,000 boe/d · Deepwater growth' },
      { name: 'Western Desert producing concessions', location: 'Egypt', detail: '155,000 boe/d · Onshore oil & gas' },
      { name: 'Gas condensate joint venture', location: 'Oman', detail: '80,000 boe/d · Strategic JV' },
      { name: 'Jubilee field participating interest', location: 'Ghana', detail: '45,000 boe/d · Offshore producing asset' },
    ],
    paragraphs: [
      'BEPCO underpins the group’s upstream foundation, balancing mature, low-cost onshore production with deepwater offshore developments and gas-weighted joint ventures. Across five producing countries, our focus is disciplined reservoir stewardship, high facility uptime, and capital-efficient barrel replacement.',
      'Technical teams in Lagos, Port Harcourt, Luanda, and Cairo work alongside our Houston technology centre to apply subsurface imaging, pressure maintenance, and rigorous well-integrity standards. Every development decision is benchmarked against safety performance, full-cycle resilience, and long-term resource recovery.',
    ],
  },
  {
    slug: 'downstream',
    number: '02',
    name: 'Blacksand Refining & Petrochemicals',
    short: 'Refining, petrochemicals & retail mobility',
    description: 'Integrated refining and petrochemical complexes in Nigeria, the UAE, and Morocco, connected to retail forecourts and commercial supply through Blacksand Flow Limited.',
    photo: 'refinery',
    metric: '655,000',
    metricLabel: 'barrels per day refining capacity',
    assets: [
      { name: 'Blacksand Petrochemical Complex', location: 'Port Harcourt, Nigeria', detail: '350,000 bpd · Flagship integrated hub' },
      { name: 'Blacksand Fujairah Refining', location: 'Fujairah, UAE', detail: '200,000 bpd · Export-oriented complex' },
      { name: 'Maghreb Petro-Refining', location: 'Morocco', detail: '105,000 bpd · Regional fuel supply' },
      { name: 'Blacksand Flow Limited', location: 'Nigeria & regional markets', detail: 'Retail stations, commercial fuels & lubricants' },
    ],
    paragraphs: [
      'Our downstream business transforms crude oil and condensates into cleaner transport fuels, aviation grades, marine bunkers, and petrochemical feedstocks that sustain industrial growth across Africa and the Middle East. By integrating refining directly with our upstream output, Blacksand strengthens energy security while capturing value across the full barrel.',
      'Operational discipline centres on high plant availability, turnaround excellence, energy-efficiency improvements, and strict product-quality compliance. Through our retail and mobility subsidiary, Blacksand Flow Limited, refined products extend directly to service stations, commercial fleets, and industrial customers—completing the value chain from reservoir to forecourt.',
    ],
  },
  {
    slug: 'gas-power',
    number: '03',
    name: 'Blacksand LNG Ltd.',
    short: 'Natural gas, LNG & regional power infrastructure',
    description: 'Export-scale LNG liquefaction and regional gas distribution connecting West African energy resources with global and domestic power markets.',
    photo: 'lng',
    metric: '6.4',
    metricLabel: 'million tonnes annual LNG capacity',
    assets: [
      { name: 'Okoloba LNG export terminal', location: 'Nigeria', detail: '6.4 MTPA · Baseload liquefaction' },
      { name: 'WestGas infrastructure network', location: 'Ghana', detail: 'Regional transmission & distribution' },
    ],
    paragraphs: [
      'Natural gas sits at the centre of Blacksand’s lower-carbon growth strategy, providing reliable, dispatchable energy for industrialisation and power generation while helping displace higher-emission fuels. Through Okoloba LNG and our controlling stake in WestGas Infrastructure Ghana, we connect upstream gas supply with both contracted export cargoes and regional industrial consumers.',
      'Operating priorities are anchored in continuous methane detection and abatement, routine-flaring elimination, pipeline integrity, and long-term commercial reliability. We work closely with utilities, industrial manufacturers, and sovereign counterparties to unlock dependable gas-to-power value chains.',
    ],
  },
  {
    slug: 'trading',
    number: '04',
    name: 'Blacksand Global Trading FZE',
    short: 'Global trading, commercialisation & marine logistics',
    description: 'Integrated crude, refined products, and LNG trading supported by a dedicated maritime fleet connecting producing basins to global demand centres.',
    photo: 'shipping',
    metric: '18',
    metricLabel: 'vessels in the integrated fleet portfolio',
    assets: [
      { name: 'Blacksand Global Trading FZE', location: 'Dubai, UAE', detail: 'Global crude, products & LNG desk' },
      { name: 'Finance & commercial office', location: 'London, UK', detail: 'Capital markets & risk management' },
      { name: 'Marine logistics & chartering network', location: 'International', detail: '18-vessel portfolio & sea-lane delivery' },
    ],
    paragraphs: [
      'Blacksand Global Trading serves as the commercial nerve centre of the group, optimising physical flows across crude oil, refined fuels, petrochemicals, and liquefied natural gas. Operating from Dubai with commercial, treasury, and compliance teams in London and Singapore, the desk matches equity production with global refinery and utility demand.',
      'Our 18-vessel maritime portfolio—strengthened by our strategic alliance with Helios Marine Logistics B.V.—provides scheduling flexibility, cargo reliability, and disciplined counterparty risk management. Tight coordination with upstream and refining operations protects margins through changing freight and commodity cycles.',
    ],
  },
];

export const board = original.board;
export const executives = original.executives;
const milestoneDetails: Record<string, typeof original.milestones> = {
  '1952': [
    { year: '1952', title: 'Founded in Kano', description: 'Alhaji Ibrahim Alhassan CFR established Blacksand Oil Company Limited in Kano, building a regional petroleum distribution and transport network.' },
  ],
  '1991': [
    { year: '1991', title: 'Leadership under Abdallah Alhassan', description: 'Abdallah Alhassan was appointed Group Chief Executive Officer, steering the company’s modernisation and entry into capital markets.' },
    { year: '1991', title: 'Nigerian Stock Exchange listing', description: 'Blacksand Oil Company Plc completed its inaugural listing on the Nigerian Stock Exchange, institutionalising public ownership and governance.' },
  ],
  '2004': [
    { year: '2004', title: 'Trading hub established in Dubai', description: 'Blacksand established Blacksand Global Trading FZE in Dubai, creating a dedicated platform for international crude and product commercialisation.' },
    { year: '2004', title: 'Blacksand LNG incorporated', description: 'The group incorporated Blacksand LNG Ltd., positioning natural gas and liquefaction as core pillars of long-term energy growth.' },
  ],
  '2020': [
    { year: '2020', title: 'Anwar Alhassan appointed Chairman', description: 'Anwar Alhassan assumed the chairmanship during unprecedented global disruption, preserving safe operations and balance-sheet resilience.' },
  ],
  '2023': [
    { year: '2023', title: 'London secondary listing', description: 'Achieved a landmark secondary listing on the London Stock Exchange (LSE: BLSD), broadening institutional investor access and disclosure rigour.' },
    { year: '2023', title: 'West African gas infrastructure expansion', description: 'Acquired a 60% controlling interest in WestGas Infrastructure Ghana Ltd., extending cross-border gas transmission into regional power markets.' },
  ],
};
export const milestones = original.milestones
  .flatMap(item => milestoneDetails[item.year] ?? [item])
  .sort((a, b) => Number(a.year) - Number(b.year));
export const regions = [
  { name:'Africa', headline:'Foundational production, refining & gas', offices:[['Abuja, Nigeria','Corporate headquarters'],['Lagos, Nigeria','Operations headquarters'],['Port Harcourt, Nigeria','Refining & petrochemicals'],['Johannesburg, South Africa','Regional commercial office']], text:'Our continental backbone spans onshore and deepwater production, flagship refining complexes, LNG liquefaction, and regional gas infrastructure serving rapidly growing economies.', countries:'Nigeria · Angola · Egypt · Ghana · Morocco · South Africa' },
  { name:'Middle East', headline:'Strategic refining & global trading corridor', offices:[['Dubai, UAE','Global trading & investments'],['Fujairah, UAE','Export refining complex'],['Oman','Gas condensate joint venture']], text:'Located at the crossroads of global energy flows, our Gulf assets integrate export-scale refining, gas condensate production, and physical commodity trading.', countries:'United Arab Emirates · Oman' },
  { name:'Europe', headline:'Capital markets, finance & compliance', offices:[['London, UK','Finance, treasury & compliance']], text:'Our London office anchors international capital-market engagement, dual-listing compliance, structured trade finance, and risk governance.', countries:'United Kingdom' },
  { name:'Americas', headline:'Subsurface engineering & applied technology', offices:[['Houston, USA','Global technology centre']], text:'Connecting our assets with leading reservoir engineering, digital subsurface modelling, and deepwater project-delivery expertise.', countries:'United States' },
  { name:'Asia-Pacific', headline:'LNG commercialisation & demand-centre access', offices:[['Singapore','LNG sales & commercial hub']], text:'Supporting long-term LNG offtake partnerships, spot cargo optimisation, and industrial fuel supply across high-growth Asian markets.', countries:'Singapore' },
];

export const priorities: {slug:string; number:string; title:string; description:string; photo:PhotoKey; items:{title:string;body:string}[]}[] = [
  {
    slug:'climate',
    number:'01',
    title:'Climate & environment',
    description:'Advancing lower-carbon operations through energy efficiency, methane abatement, water stewardship, and disciplined biodiversity management.',
    photo:'forest',
    items:[
      {title:'Emissions & energy efficiency',body:'We embed operational energy efficiency, leak detection and repair (LDAR), methane-abatement engineering, and flaring reduction into asset planning and turnaround execution across upstream, refining, and LNG facilities.'},
      {title:'Water stewardship',body:'Industrial water consumption is managed through closed-loop treatment, process reuse, and watershed monitoring—balancing operational reliability with the long-term resilience of surrounding communities and ecosystems.'},
      {title:'Biodiversity & circularity',body:'Environmental and social impact assessments (ESIAs) precede major capital developments, integrating habitat protection, responsible waste management, and progressive land-remediation standards across the asset lifecycle.'},
    ],
  },
  {
    slug:'communities',
    number:'02',
    title:'People & communities',
    description:'Creating enduring shared value through local content development, skilled employment, education, and transparent host-community engagement.',
    photo:'wind',
    items:[
      {title:'Local content & enterprise',body:'We prioritise indigenous engineering capability, competitive local supplier development, and technical apprenticeships—strengthening domestic industrial ecosystems wherever we operate.'},
      {title:'Education, health & infrastructure',body:'Community investment programmes are co-designed with local institutions and traditional leaders, focusing on durable access to primary healthcare, STEM education, clean water, and reliable community infrastructure.'},
      {title:'Grievance & accountability',body:'Structured consultation forums and accessible, non-retaliatory grievance mechanisms ensure communities can raise concerns throughout project lifecycles with documented follow-through and transparent resolution.'},
    ],
  },
  {
    slug:'safety',
    number:'03',
    title:'Safety & wellbeing',
    description:'Operating high-consequence assets with uncompromising process-safety discipline, personal accountability, and universal stop-work authority.',
    photo:'refinery',
    items:[
      {title:'Process safety & asset integrity',body:'Major-accident hazard prevention rests on layered engineering barriers, preventive maintenance, rigorous management-of-change protocols, and transparent learning from every near-miss and operating incident.'},
      {title:'Stop-work authority',body:'Every employee and contractor—regardless of role or seniority—holds both the right and the duty to pause work immediately whenever conditions appear unsafe, without fear of reprisal.'},
      {title:'Emergency readiness',body:'Dedicated response teams conduct regular full-scale drills, marine-containment exercises, and multi-agency coordination simulations to maintain constant readiness across offshore, refining, and transport corridors.'},
    ],
  },
];

export const articles: {slug:string;category:string;title:string;summary:string;photo:PhotoKey;readTime:string;sections:{heading:string;text:string}[]}[] = [
  {
    slug:'a-connected-energy-business',
    category:'Energy',
    title:'How integration turns volatility into resilience',
    summary:'Inside Blacksand’s connected value chain across upstream production, refining, LNG infrastructure, and global maritime trading.',
    photo:'refinery',
    readTime:'5 min read',
    sections:[
      {heading:'From subsurface to forecourt',text:'Energy markets rarely move in straight lines. By linking upstream production directly to wholly owned and joint-venture refining complexes, Blacksand cushions earnings across commodity cycles while ensuring reliable feedstock supply. Crude oil produced in the Niger Delta and offshore Angola feeds a downstream portfolio spanning 655,000 barrels per day of refining capacity across Nigeria, the UAE, and Morocco—with Blacksand Flow Limited carrying quality-assured fuels and lubricants directly to retail stations and commercial fleets.'},
      {heading:'Natural gas as a catalyst for growth',text:'Our gas and power company operates at the intersection of energy security and lower-carbon transition. Through the 6.4 MTPA Okoloba LNG export terminal and regional pipeline assets in Ghana, natural gas provides dispatchable baseload power for domestic industry while strengthening Nigeria’s position in seaborne global LNG markets. Operational focus centres on pipeline integrity, commercial uptime, and systematic methane abatement.'},
      {heading:'Global commercialisation and maritime reach',text:'Blacksand Global Trading FZE connects equity barrels and refined products directly with international demand centres. Backed by an 18-vessel maritime portfolio and commercial desks across Dubai, London, and Singapore, trading and chartering teams optimise cargo placement, freight economics, and counterparty risk—capturing margin from the wellhead to the customer terminal.'},
    ],
  },
  {
    slug:'responsibility-in-every-decision',
    category:'Responsibility',
    title:'Operating with discipline in high-consequence environments',
    summary:'Why process safety, emissions management, and structured community accountability are inseparable from long-term asset value.',
    photo:'forest',
    readTime:'5 min read',
    sections:[
      {heading:'Safety as an operational licence',text:'In energy infrastructure, operational excellence begins and ends with keeping people safe and hydrocarbons contained. Our safety framework rests on rigorous barrier management, preventive maintenance, and a culture where every employee and contractor exercises unambiguous stop-work authority. Process safety indicators are reviewed alongside production and financial metrics at the highest levels of the Board.'},
      {heading:'Emissions, water, and local ecosystems',text:'Lowering operational emissions requires practical engineering delivered asset by asset. Across our complexes, teams target routine-flaring reduction, methane leak detection and repair, heat-recovery efficiency, and closed-loop water treatment. Environmental impact assessments shape site design long before ground is broken, embedding watershed protection and waste reduction into capital approvals.'},
      {heading:'Partnership built on listening',text:'Enduring energy operations depend on the trust of host communities. Rather than imposing top-down programmes, our community teams engage directly with local representatives, educators, and business owners to align spending on local procurement, technical skills training, healthcare, and reliable infrastructure—supported by transparent grievance channels that track issues through to resolution.'},
    ],
  },
  {
    slug:'from-nigerian-roots',
    category:'Company',
    title:'Seven decades from Kano to global energy corridors',
    summary:'Tracing Blacksand’s institutional journey from a regional fuel distributor in 1952 to a dual-listed integrated energy company.',
    photo:'shipping',
    readTime:'6 min read',
    sections:[
      {heading:'An entrepreneurial foundation in northern Nigeria',text:'When Alhaji Ibrahim Alhassan CFR founded Blacksand Oil Company Limited in Kano in 1952, his focus was straightforward: move essential fuels reliably across an expanding national economy. That commitment to supply reliability laid the groundwork for decades of disciplined reinvestment—first into an inaugural Niger Delta exploration licence in 1978, and soon after into a strategic national storage terminal in Kaduna in 1982.'},
      {heading:'Deepwater ambition and public-market rigour',text:'The 1991 listing on the Nigerian Stock Exchange ushered in a new era of institutional governance under Abdallah Alhassan. Within four years, Blacksand entered deepwater exploration with the Okiri Deep discovery. In 2004, the group launched both its Dubai trading desk and Blacksand LNG Ltd., followed in 2005 by Phase I of the Port Harcourt Petrochemical Complex—assembling the architecture of a modern integrated major.'},
      {heading:'Continental scale and dual-listing stature',text:'Over the past fifteen years, under Group CEO Samuel Esenbhalu and Chairman Anwar Alhassan, Blacksand broadened its geographic reach through landmark investments in Angola (2012), the US$6.0 billion greenfield Fujairah refining complex (2017), and WestGas Infrastructure Ghana (2023). The 2023 secondary listing on the London Stock Exchange (LSE: BLSD) reflects more than seven decades of continuous execution—rooted in Nigeria, benchmarked against the world.'},
    ],
  },
];

export const searchPages = [
  {title:'Home',path:'/',description:'Integrated Energy. Global Stewardship.'},
  ...navigation.flatMap(group=>group.children.map(([title,path])=>({title,path,description:group.description}))),
  ...businesses.map(b=>({title:b.name,path:`/businesses/${b.slug}`,description:b.description})),
  ...articles.map(a=>({title:a.title,path:`/perspectives/${a.slug}`,description:a.summary})),
  {title:'Careers',path:'/careers',description:'Engineering, operations, commercial, and corporate careers'},
  {title:'Contact',path:'/contact',description:'Corporate, commercial, investor, media, and community enquiries'},
  {title:'Privacy',path:'/privacy',description:'Data handling and privacy notice for this website'},
  {title:'Accessibility',path:'/accessibility',description:'Digital accessibility commitments and feedback'},
].filter((page,index,array)=>array.findIndex(p=>p.path===page.path)===index);
