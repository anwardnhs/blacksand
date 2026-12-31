import original from './original-content.json';

export const company = { name: 'Blacksand Plc', founded: '1952', headquarters: 'Abuja, Nigeria', email: 'info@blacksand.com', phone: '+234 9 461 5000' };
export const navigation = [
  { label: 'Company', path: '/company', description: 'Our story, leadership, governance and locations.', children: [ ['Overview', '/company'], ['Leadership', '/company/leadership'], ['Governance', '/company/governance'], ['Our history', '/company/history'], ['Global presence', '/company/global-presence'] ] },
  { label: 'Businesses', path: '/businesses', description: 'The businesses that produce, process, supply and trade energy.', children: [ ['Our businesses', '/businesses'], ['Upstream', '/businesses/upstream'], ['Downstream & refining', '/businesses/downstream'], ['Gas & power', '/businesses/gas-power'], ['Trading & supply', '/businesses/trading'] ] },
  { label: 'Sustainability', path: '/sustainability', description: 'How we look after people, the environment and our host communities.', children: [ ['Our approach', '/sustainability'], ['Climate & environment', '/sustainability/climate'], ['People & communities', '/sustainability/communities'], ['Safety & wellbeing', '/sustainability/safety'] ] },
  { label: 'Investors', path: '/investors', description: 'Company results, reports and information for shareholders.', children: [ ['Investor overview', '/investors'], ['Financial performance', '/investors/financials'], ['Reports & resources', '/investors/reports'], ['Investor enquiries', '/contact?topic=investors'] ] },
  { label: 'Perspectives', path: '/perspectives', description: 'Stories about energy, our work and the company’s history.', children: [ ['All perspectives', '/perspectives'], ['Energy & infrastructure', '/perspectives?category=Energy'], ['Responsibility', '/perspectives?category=Responsibility'], ['Our story', '/perspectives?category=Company'] ] },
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
  { value: '4', label: 'Operating businesses' },
  { value: '15', label: 'Countries with operations' },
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
export const shareholders = [
  { name: 'Danhassan & Co.', holding: 16.5 },
  { name: 'Ruwais Energy Investments', holding: 12.4 },
  { name: 'Umar family holdings', holding: 9.8 },
  { name: 'Nigerian institutional investors', holding: 21.3 },
  { name: 'International institutional investors', holding: 24.6 },
  { name: 'Retail and other shareholders', holding: 15.4 },
];

export const businesses: { slug: string; number: string; name: string; short: string; description: string; photo: PhotoKey; metric: string; metricLabel: string; assets: {name: string; location: string; detail: string}[]; paragraphs: string[] }[] = [
  {
    slug: 'upstream',
    number: '01',
    name: 'Blacksand Exploration and Production Company Ltd (BEPCO)',
    short: 'Oil & gas production',
    description: 'Oil and gas production from onshore and offshore fields in Nigeria, Angola, Egypt, Oman and Ghana.',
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
      'BEPCO produces oil and gas from fields in five countries. The portfolio includes established onshore fields, deepwater projects and a gas-condensate venture. Teams work to keep production steady and extend the life of each field.',
      'Teams in Lagos, Port Harcourt, Luanda and Cairo work with specialists in Houston to plan wells, maintain pressure and check equipment. Safety and the long-term health of each field guide development decisions.',
    ],
  },
  {
    slug: 'downstream',
    number: '02',
    name: 'Blacksand Refining & Petrochemicals',
    short: 'Refining & fuel supply',
    description: 'Refineries and petrochemical plants in Nigeria, the UAE and Morocco, with products supplied to businesses and service stations through Blacksand Flow Limited.',
    photo: 'refinery',
    metric: '655,000',
    metricLabel: 'barrels per day refining capacity',
    assets: [
      { name: 'Blacksand Petrochemical Complex', location: 'Port Harcourt, Nigeria', detail: '350,000 bpd · Refining & petrochemicals' },
      { name: 'Blacksand Fujairah Refining', location: 'Fujairah, UAE', detail: '200,000 bpd · Export-oriented complex' },
      { name: 'Maghreb Petro-Refining', location: 'Morocco', detail: '105,000 bpd · Regional fuel supply' },
      { name: 'Blacksand Flow Limited', location: 'Nigeria & regional markets', detail: 'Retail stations, commercial fuels & lubricants' },
    ],
    paragraphs: [
      'Our refineries turn crude oil and condensates into fuels for road transport, aviation and shipping, as well as materials used by manufacturers. Plants in Nigeria, the UAE and Morocco supply customers across Africa and the Middle East.',
      'Teams maintain the plants, plan major maintenance and check that products meet required standards. Blacksand Flow then supplies fuels and lubricants to service stations, fleet operators and industrial customers.',
    ],
  },
  {
    slug: 'gas-power',
    number: '03',
    name: 'Blacksand LNG Ltd.',
    short: 'Gas, LNG & power',
    description: 'Liquefied natural gas exports from Nigeria and gas networks serving customers in West Africa.',
    photo: 'lng',
    metric: '6.4',
    metricLabel: 'million tonnes annual LNG capacity',
    assets: [
      { name: 'Okoloba LNG export terminal', location: 'Nigeria', detail: '6.4 MTPA · LNG processing capacity' },
      { name: 'WestGas infrastructure network', location: 'Ghana', detail: 'Regional transmission & distribution' },
    ],
    paragraphs: [
      'Our gas business supplies Nigerian LNG to export markets and connects gas to customers in Ghana through WestGas. Gas can provide steady fuel for power stations and industry, alongside other energy sources.',
      'Teams inspect pipelines and equipment, look for leaks and work to reduce routine flaring. We plan supply with utilities, manufacturers and other customers who depend on reliable gas.',
    ],
  },
  {
    slug: 'trading',
    number: '04',
    name: 'Blacksand Global Trading FZE',
    short: 'Trading & shipping',
    description: 'Trading and shipping crude oil, fuels and LNG between producing countries and customers around the world.',
    photo: 'shipping',
    metric: '18',
    metricLabel: 'vessels in the fleet',
    assets: [
      { name: 'Blacksand Global Trading FZE', location: 'Dubai, UAE', detail: 'Global crude, products & LNG desk' },
      { name: 'Finance & commercial office', location: 'London, UK', detail: 'Capital markets & risk management' },
      { name: 'Marine logistics & chartering network', location: 'International', detail: '18-vessel portfolio & sea-lane delivery' },
    ],
    paragraphs: [
      'Blacksand Global Trading arranges the sale and delivery of crude oil, fuels, petrochemicals and LNG. From Dubai, with colleagues in London and Singapore, the team connects production with refineries, utilities and other customers.',
      'An 18-vessel fleet and a partnership with RIMCO Limited help move cargoes and plan deliveries. The trading team works closely with production and refining colleagues as shipping and market conditions change.',
    ],
  },
];

export const board = original.board;
export const executives = original.executives;
const milestoneDetails: Record<string, typeof original.milestones> = {
  '1952': [
    { year: '1952', title: 'Founded in Kano', description: 'Fadil Umar established Blacksand Oil Company Limited in Kano, building a regional petroleum distribution and transport network.' },
  ],
  '1991': [
    { year: '1991', title: 'Leadership under Bashir Danladi', description: 'Bashir Danladi was appointed Chief Executive Officer, steering the company’s modernisation and entry into capital markets.' },
    { year: '1991', title: 'Nigerian Stock Exchange listing', description: 'Blacksand Oil Company Plc completed its inaugural listing on the Nigerian Stock Exchange, institutionalising public ownership and governance.' },
  ],
  '2004': [
    { year: '2004', title: 'Trading hub established in Dubai', description: 'Blacksand established Blacksand Global Trading FZE in Dubai, opening a route into international oil and fuel markets.' },
    { year: '2004', title: 'Blacksand LNG incorporated', description: 'The group incorporated Blacksand LNG Ltd., positioning natural gas and liquefaction as core pillars of long-term energy growth.' },
  ],
  '2020': [
    { year: '2020', title: 'Dr. Zainab Audu-Nunghe appointed Chairman', description: 'Dr. Zainab Audu-Nunghe, previously Lead Independent Director, succeeded Bashir Danladi as Chairman during unprecedented global disruption, keeping operations safe and the company financially steady.' },
    { year: '2020', title: 'Shareholder representation on the Board', description: 'Femi Ayodeji joined the Board as a Non-Executive Director representing Danhassan & Co., a shareholder in the company.' },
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
  { name:'Asia-Pacific', headline:'LNG sales & customer relationships', offices:[['Singapore','LNG sales & commercial hub']], text:'Working with LNG buyers and industrial customers across Asian markets.', countries:'Singapore' },
];

export const priorities: {slug:string; number:string; title:string; description:string; photo:PhotoKey; items:{title:string;body:string}[]}[] = [
  {
    slug:'climate',
    number:'01',
    title:'Climate & environment',
    description:'Reducing emissions, using energy and water carefully, and protecting the places around our sites.',
    photo:'forest',
    items:[
      {title:'Emissions & energy efficiency',body:'We embed operational energy efficiency, leak detection and repair (LDAR), methane-abatement engineering, and flaring reduction into asset planning and turnaround execution across upstream, refining, and LNG facilities.'},
      {title:'Water use',body:'We treat and reuse water where possible, and monitor local water sources to understand how our operations affect nearby communities and ecosystems.'},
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
      {title:'Local content & enterprise',body:'We prioritise indigenous engineering capability, competitive local supplier development, and technical apprenticeships, strengthening domestic industrial ecosystems wherever we operate.'},
      {title:'Education, health & infrastructure',body:'Community investment programmes are co-designed with local institutions and traditional leaders, focusing on durable access to primary healthcare, STEM education, clean water, and reliable community infrastructure.'},
      {title:'Grievance & accountability',body:'Structured consultation forums and accessible, non-retaliatory grievance mechanisms ensure communities can raise concerns throughout project lifecycles with documented follow-through and transparent resolution.'},
    ],
  },
  {
    slug:'safety',
    number:'03',
    title:'Safety & wellbeing',
    description:'Protecting workers and neighbours through reliable equipment, clear procedures and the authority to stop unsafe work.',
    photo:'refinery',
    items:[
      {title:'Process safety & asset integrity',body:'Major-accident hazard prevention rests on layered engineering barriers, preventive maintenance, rigorous management-of-change protocols, and transparent learning from every near-miss and operating incident.'},
      {title:'Stop-work authority',body:'Every employee and contractor, regardless of role or seniority, holds both the right and the duty to pause work immediately whenever conditions appear unsafe, without fear of reprisal.'},
      {title:'Emergency readiness',body:'Dedicated response teams conduct regular full-scale drills, marine-containment exercises, and multi-agency coordination simulations to maintain constant readiness across offshore, refining, and transport corridors.'},
    ],
  },
];

export const articles: {slug:string;category:string;title:string;summary:string;photo:PhotoKey;readTime:string;date:string;sections:{heading:string;text:string}[]}[] = [
  {
    slug:'a-connected-energy-business',
    category:'Energy',
    title:'How our energy businesses work together',
    summary:'Follow a barrel from the fields and plants where it is produced to the customers and markets it reaches.',
    photo:'refinery',
    readTime:'5 min read',
    date:'12 November 2026',
    sections:[
      {heading:'From subsurface to forecourt',text:'A change in one part of the energy market can affect production, fuel prices and shipping. Blacksand’s businesses work across those stages: oil from fields in Nigeria and Angola can supply refineries in Nigeria, the UAE and Morocco, while Blacksand Flow delivers fuel and lubricants to stations, fleets and businesses. Together, the refineries have capacity of 655,000 barrels a day.'},
      {heading:'Natural gas as a catalyst for growth',text:'At Okoloba in Nigeria, the LNG terminal can process 6.4 million tonnes of gas a year for export. In Ghana, WestGas moves gas through regional pipelines. Teams focus on safe, reliable supply and on finding and fixing leaks.'},
      {heading:'Moving energy to customers',text:'Blacksand Global Trading arranges cargoes of crude oil, refined products and LNG for customers around the world. Its teams work from Dubai, London and Singapore, with an 18-vessel fleet supporting deliveries.'},
    ],
  },
  {
    slug:'responsibility-in-every-decision',
    category:'Responsibility',
    title:'The work behind a safe site',
    summary:'What we do to protect workers, reduce our impact and work well with nearby communities.',
    photo:'forest',
    readTime:'5 min read',
    date:'28 October 2026',
    sections:[
      {heading:'Safety as an operational licence',text:'A safe site starts with well-maintained equipment, clear procedures and people who can stop work when something is wrong. Employees and contractors are expected to raise concerns, and safety performance is reviewed by company leaders and the Board.'},
      {heading:'Emissions, water, and local ecosystems',text:'At each site, teams look for practical ways to use less energy and water, detect and repair gas leaks, and reduce routine flaring. Environmental reviews help identify local risks before projects move ahead.'},
      {heading:'Partnership built on listening',text:'Our community teams meet with local leaders, schools and businesses to understand what is needed. That feedback helps shape local hiring, training and community programmes, with a clear way for people to raise concerns.'},
    ],
  },
  {
    slug:'from-nigerian-roots',
    category:'Company',
    title:'From Kano to global markets',
    summary:'From a fuel business founded in Kano to a company serving markets around the world.',
    photo:'shipping',
    readTime:'6 min read',
    date:'9 September 2026',
    sections:[
      {heading:'The early years in Kano',text:'Fadil Umar founded Blacksand Oil Company Limited in Kano in 1952 to move fuel reliably across northern Nigeria. The company later opened a storage terminal in Kaduna in 1982 and entered oil exploration in the Niger Delta in 1978.'},
      {heading:'New fields and a public listing',text:'Blacksand listed on the Nigerian Stock Exchange in 1991, during Bashir Danladi’s leadership. Four years later, it made the Okiri Deep discovery. In 2004, it opened a trading office in Dubai and established Blacksand LNG. The first phase of the Port Harcourt Petrochemical Complex followed in 2005.'},
      {heading:'Blacksand expands beyond Nigeria',text:'Under CEO Samuel Esenbhalu, with Bashir Danladi as Chairman, Blacksand expanded into Angola in 2012 and completed its Fujairah refining complex in 2017. Dr. Zainab Audu-Nunghe became Chairman in 2020, and in 2023 the company acquired a controlling interest in WestGas Infrastructure Ghana. That year, the company also listed on the London Stock Exchange (LSE: BLSD), adding to its Nigerian listing.'},
    ],
  },
];

export const searchPages = [
  {title:'Home',path:'/',description:'Energy from Nigeria. Connected to the world.'},
  ...navigation.flatMap(group=>group.children.map(([title,path])=>({title,path,description:group.description}))),
  ...businesses.map(b=>({title:b.name,path:`/businesses/${b.slug}`,description:b.description})),
  ...articles.map(a=>({title:a.title,path:`/perspectives/${a.slug}`,description:a.summary})),
  {title:'Careers',path:'/careers',description:'Engineering, operations, commercial, and corporate careers'},
  {title:'Contact',path:'/contact',description:'Corporate, commercial, investor, media, and community enquiries'},
  {title:'Privacy',path:'/privacy',description:'Data handling and privacy notice for this website'},
  {title:'Accessibility',path:'/accessibility',description:'Digital accessibility commitments and feedback'},
].filter((page,index,array)=>array.findIndex(p=>p.path===page.path)===index);
