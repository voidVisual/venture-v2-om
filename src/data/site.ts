export type ServiceKey =
  | 'audit'
  | 'ndt'
  | 'design'
  | 'architectural'
  | 'electrical'
  | 'asbuilt'
  | 'repair'
  | 'costing';

export interface ServiceItem {
  number: string;
  key: ServiceKey;
  code: string;
  title: string;
  shortTitle: string;
  shortDesc: string;
  points: string[];
  modalCode: string;
  overview: string;
  deliverables: string[];
  codes: string;
  standardTitle: string;
  standardText: string;
  featured: boolean;
}

export type ProjectCategory = 'all' | 'audit' | 'industrial' | 'design' | 'repair';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: string;
  title: string;
  location: string;
  description: string;
  meta: { label: string; value: string }[];
  highlights: string[];
  svgType: 'highrise' | 'peb' | 'jacketing' | 'itpark' | 'heritage' | 'warehouse';
  featuredOnHome?: boolean;
}

export interface StatItem {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  fallback: string;
}

export interface SectorItem {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  benefit: string;
}

export const SITE = {
  name: 'Venture Civil and Consultancy Services',
  shortName: 'Venture',
  subtitle: 'Civil & Consultancy Services',
  tagline: 'Monitoring • Upgrading • Design • Rehabilitation • Assessment',
  phonePrimaryDisplay: '+91 70387 55343',
  phonePrimaryHref: 'tel:+917038755343',
  phoneSecondaryDisplay: '+91 98346 88004',
  phoneSecondaryHref: 'tel:+919834688004',
  whatsappNumber: '919834688004',
  email: 'venturecivilservices@gmail.com',
  addressShort: 'Matoshri Complex, Sinhagad Road, Pune - 411041, Maharashtra',
  addressFull: 'Matoshri Complex, Sinhagad Road, Nanded Phata, Pune - 411041, Maharashtra',
  locationShort: 'Pune, Maharashtra',
  hours: 'Mon - Sat: 9:00 AM - 7:30 PM',
  complianceNote: 'Compliant with NBC 2016, IS 456, IS 1893, IS 13920 & IS 15988 Codes.',
  sampleReportUrl: '/samples/venture-sample-structural-audit-report.pdf',
};

export const ACCREDITATIONS = [
  'GOVERNMENT APPROVED STRUCTURAL AUDITOR',
  'CHARTERED ENGINEER (MEMBER OF IEI)',
  'LICENSED STRUCTURAL ENGINEER (PMC & PCMC REGISTERED)',
  'NDT CONCRETE TESTING AS PER IS 516 & IS 13311',
  'STABILITY CERTIFICATE ISSUANCE (FORM B)',
  'SEISMIC RETROFITTING SPECIALISTS (IS 15988:2013)',
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export const STATS: StatItem[] = [
  { value: 250, suffix: '+', label: 'Structures Audited & Designed', fallback: '250+' },
  { value: 14, suffix: '+', label: 'Years Technical Practice', fallback: '14+' },
  { value: 1.8, decimals: 1, suffix: 'M+', label: 'Sq. Ft. Inspected & Certified', fallback: '1.8M+' },
  { value: 99.4, decimals: 1, suffix: '%', label: 'On-Time Structural Stability Reports', fallback: '99.4%' },
];

export const AUTHORITIES = [
  { code: 'IEI', name: 'Chartered Engineer (IEI)', role: 'The Institution of Engineers (India) Member' },
  { code: 'PMC', name: 'Pune Municipal Corporation', role: 'Registered Structural Engineer' },
  { code: 'PCMC', name: 'Pimpri Chinchwad Municipal Corp.', role: 'Registered & Empaneled Engineer' },
  { code: 'PWD', name: 'Public Works Department', role: 'Maharashtra Govt. Approved' },
  { code: 'ISSE', name: 'Indian Society of Structural Engineers', role: 'Registered Professional' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: 'SERVICE 01',
    key: 'audit',
    code: 'MUNICIPAL FORM B',
    title: 'Structural Audit & Stability Certificate',
    shortTitle: 'Structural Audit & Form B',
    shortDesc:
      'We inspect the building, test it, and tell the owner how safe it is and what repair is needed.',
    points: [
      'Visual inspection and crack / damage mapping',
      'Preliminary, detailed and special audits',
      'Stability certificate (Form B) for PMC / PCMC',
      'Audit for redevelopment, extra floors, change of use and bank / loan work',
      'Repair report with priority list and BOQ (cost list)',
    ],
    modalCode: 'Mandatory as per PMC / PCMC / BMC By-Laws',
    overview:
      'We carry out a thorough health check of your building, test key structural elements, explain the exact condition in simple terms, and issue statutory Form B Stability Certificates along with a prioritized repair plan and BOQ.',
    deliverables: [
      'Complete visual inspection and crack / distress mapping',
      'Preliminary, detailed, or special audit report based on building condition',
      'Official Stability Certificate (Form B) for PMC / PCMC submission',
      'Assessment for redevelopment, extra floors, change of use, or bank / loan work',
      'Prioritized repair report with item-wise BOQ (cost list)',
    ],
    codes: 'IS 456:2000, IS 13311, NBC 2016, PMC / PCMC Building Bye-Laws',
    standardTitle: 'Relevant standards',
    standardText: 'IS 456, IS 13311, NBC 2016, PMC / PCMC municipal requirements',
    featured: true,
  },
  {
    number: 'SERVICE 02',
    key: 'ndt',
    code: 'IS 516 / IS 13311',
    title: 'Non-Destructive Testing (NDT)',
    shortTitle: 'Non-Destructive Testing (NDT)',
    shortDesc: 'On-site testing to assess material quality, strength, and signs of deterioration.',
    points: [
      'RCC: Rebound Hammer & Ultrasonic Pulse Velocity (UPV) testing',
      'RCC: Core cutting strength test, carbonation depth & half-cell potential (rebar corrosion)',
      'RCC: Rebar scanning / cover meter and load test (slab, beam, balcony)',
      'Steel structures: Steel member & weld checking, thickness and surface-crack tests',
    ],
    modalCode: 'IS 516 & IS 13311 Compliant On-Site Testing',
    overview:
      'We assess concrete quality, internal voids, steel cover, corrosion risk, and structural steel integrity using non-destructive methods. Where core sampling is required, we agree the locations and local repairs with you before testing.',
    deliverables: [
      'RCC: Rebound Hammer & Ultrasonic Pulse Velocity (UPV) testing across columns, beams & slabs',
      'RCC: Core cutting and laboratory crushing strength test (where required)',
      'RCC: Carbonation depth & half-cell potential testing for rebar corrosion',
      'RCC: Rebar scanning / cover meter and load testing for slab, beam & balcony',
      'Steel: Member & weld checking, ultrasonic thickness & surface-crack tests',
    ],
    codes: 'IS 13311 (Part 1 & 2), IS 516, ACI 228.1R',
    standardTitle: 'Relevant standards',
    standardText: 'IS 13311 Parts 1 and 2, IS 516',
    featured: true,
  },
  {
    number: 'SERVICE 03',
    key: 'design',
    code: 'RCC & PEB DRAWINGS',
    title: 'Structural Design & Detailing',
    shortTitle: 'Structural Design & Detailing',
    shortDesc: 'Good for construction drawings, structural stability, and smooth site work.',
    points: [
      'RCC buildings (residential, commercial, institutional & mixed-use)',
      'Pre Engineered Buildings (PEB) and industrial steel sheds',
      'Foundation design & IS 1893 seismic framing calculations',
      'Clear working drawings & Bar Bending Schedules (BBS) for site teams',
    ],
    modalCode: 'IS 456, IS 800, IS 1893 & IS 13920',
    overview:
      'Complete structural engineering and easy-to-read construction drawings for RCC buildings and Pre Engineered Buildings (PEB), helping contractors build accurately with zero confusion on site.',
    deliverables: [
      '3D structural modeling and seismic analysis for RCC & steel structures',
      'Foundation, column, beam, and slab designs based on soil reports',
      'Pre Engineered Building (PEB) & industrial shed framing drawings',
      'Ductile reinforcement detailing and Bar Bending Schedules (BBS)',
      'Periodic site reinforcement checks before slab/column casting',
    ],
    codes: 'IS 456, IS 800, IS 1893, IS 13920, SP 34',
    standardTitle: 'Relevant standards',
    standardText: 'IS 456, IS 1893, IS 800, IS 13920',
    featured: true,
  },
  {
    number: 'SERVICE 04',
    key: 'repair',
    code: 'IS 15988:2013',
    title: 'Repair & Strengthening Consultancy',
    shortTitle: 'Repair & Strengthening',
    shortDesc: 'We decide the best repair and guide the work until it is done properly.',
    points: [
      'Retrofitting drawing',
      'Repair methodology (step-by-step repair method)',
      'Strengthening design and drawings',
      'Rehabilitation planning',
    ],
    modalCode: 'IS 15988:2013 Rehabilitation & Retrofitting',
    overview:
      'When a building shows cracks, spalling, corrosion, or needs higher load capacity, we identify the root cause, prepare step-by-step repair methods and strengthening drawings, and guide execution on site.',
    deliverables: [
      'Detailed retrofitting and RC/steel jacketing drawings',
      'Step-by-step repair methodology for contractors to follow',
      'Strengthening design for columns, beams, slabs, and foundations',
      'Phased rehabilitation planning to keep occupied buildings safe',
    ],
    codes: 'IS 15988:2013, ACI 440.2R',
    standardTitle: 'Relevant standards',
    standardText: 'IS 15988:2013 and standard repair guidance',
    featured: true,
  },
  {
    number: 'SERVICE 05',
    key: 'architectural',
    code: 'PMC / PCMC / PMRDA',
    title: 'Architectural Design',
    shortTitle: 'Architectural Design',
    shortDesc:
      'Complete architectural planning, approval drawings, and 3D visualization from concept to sanction.',
    points: [
      'Concept design and space planning',
      'Working drawings for construction',
      'Interior design & landscape design',
      'Industrial facility design',
      'Statutory approval drawings & liasioning – PMC, PCMC, PMRDA, Town Planning',
      '3D Visualization and elevation views',
    ],
    modalCode: 'Concept, Sanction & Working Drawings',
    overview:
      'End-to-end architectural design coordinated closely with our structural team—covering concept layouts, interior and industrial design, 3D visuals, and statutory approvals with PMC, PCMC, PMRDA, and Town Planning.',
    deliverables: [
      'Concept floor plans and functional space optimization',
      'Detailed architectural working drawings for site execution',
      'Interior, industrial, and landscape design packages',
      'Sanction & statutory approval drawings with PMC / PCMC / PMRDA liasioning',
      '3D exterior & interior visualization renders',
    ],
    codes: 'UDCPR Maharashtra, NBC 2016, PMC / PCMC / PMRDA Norms',
    standardTitle: 'Approvals & Codes',
    standardText: 'PMC, PCMC, PMRDA, Town Planning & UDCPR norms',
    featured: false,
  },
  {
    number: 'SERVICE 06',
    key: 'electrical',
    code: 'LOAD & SAFETY LAYOUT',
    title: 'Electrical Design',
    shortTitle: 'Electrical Design',
    shortDesc: 'Electrical layout so wiring and loads are planned properly before work starts.',
    points: [
      'Electrical layout plan (lights, fans, sockets, panels)',
      'Load schedule and single-line diagram',
      'Earthing and lightning protection layout',
    ],
    modalCode: 'Safe & Coordinated Electrical Planning',
    overview:
      'Clear electrical engineering drawings prepared before site work begins so wiring routes, distribution panels, power loads, earthing, and lightning protection are safe and coordinated with structural elements.',
    deliverables: [
      'Complete electrical layout plans (lighting, fans, power sockets, DB & main panels)',
      'Connected load schedule and Single-Line Diagram (SLD)',
      'Earthing pit and lightning protection layout',
      'Coordination with architectural and structural drawings',
    ],
    codes: 'IS 732, IS / IEC 62305, NBC Part 8',
    standardTitle: 'Relevant standards',
    standardText: 'IS 732, NBC Electrical Guidelines, IS/IEC 62305',
    featured: false,
  },
  {
    number: 'SERVICE 07',
    key: 'asbuilt',
    code: 'SITE SURVEY + CAD',
    title: 'As-Built Drawings',
    shortTitle: 'As-Built Drawings',
    shortDesc: 'For old buildings with no drawings, or where work on site differs from the plan.',
    points: [
      'Site measurement and survey',
      'Architectural, structural and electrical as-built drawings',
      'Delivered in CAD and PDF',
    ],
    modalCode: 'Measured As-Built Documentation',
    overview:
      'For older properties without original plans—or sites where construction changed during execution—we measure the actual building on site and deliver clean architectural, structural, and electrical as-built drawings.',
    deliverables: [
      'Accurate on-site physical measurement and laser / total station survey',
      'Architectural floor plans, column grids, and structural framing layouts',
      'Electrical layout as-built documentation',
      'Clean AutoCAD (.DWG) and printable PDF drawing sets',
    ],
    codes: 'NBC 2016 Documentation Guidelines',
    standardTitle: 'Deliverables',
    standardText: 'Measured CAD (.DWG) and PDF drawing packages',
    featured: false,
  },
  {
    number: 'SERVICE 08',
    key: 'costing',
    code: 'BOQ & TENDER SUPPORT',
    title: 'Estimation & Costing',
    shortTitle: 'Estimation & Costing',
    shortDesc: 'Know the cost before starting.',
    points: [
      'Quantity take-off and BOQ',
      'Rate analysis and cost estimate',
      'Tender and work-order support',
    ],
    modalCode: 'Transparent Cost Planning & BOQ',
    overview:
      'We prepare item-wise Bills of Quantities (BOQ), realistic rate analyses, and tender documents so owners and housing societies know the expected cost before hiring a contractor.',
    deliverables: [
      'Item-wise quantity take-off and Bill of Quantities (BOQ)',
      'Rate analysis and realistic repair or construction cost estimates',
      'Tender documentation and fair contractor bid comparison',
      'Work-order and stage-wise bill checking support',
    ],
    codes: 'PWD / CPWD DSR & Current Market Rates',
    standardTitle: 'Basis',
    standardText: 'Applicable PWD / CPWD schedules and market rates',
    featured: false,
  },
];

export const SECTORS: SectorItem[] = [
  {
    key: 'residential',
    title: 'Residential',
    subtitle: 'Apartments, societies and bungalows.',
    description:
      "Your home is your biggest investment. We check the safety of your building and tell you clearly what needs attention and what doesn't.",
    points: [
      'Structural audit and stability certificate for old buildings and societies',
      'Checking cracks, leakage, rusted steel and weak concrete',
      'Repair and strengthening guidance',
      'Support for redevelopment, extensions and additional floors',
    ],
    benefit: 'Safe homes, fewer repair surprises, and the documents your society needs.',
  },
  {
    key: 'commercial',
    title: 'Commercial',
    subtitle: 'Offices, shops, malls and showrooms.',
    description:
      "Businesses can't afford downtime or safety risks. We help keep commercial buildings safe while they continue to operate.",
    points: [
      'Structural safety checks for occupied buildings',
      'Assessment before changes, interior fit-outs or added load',
      'Design and detailing for new commercial buildings',
      'Estimation and costing for budget planning',
    ],
    benefit: 'Safe premises for staff and customers, and a lower risk of costly failures.',
  },
  {
    key: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Hospitals, clinics and nursing homes.',
    description:
      'Healthcare buildings must stay safe and in use at all times. We plan our work carefully to keep disruption low.',
    points: [
      'Structural audit and strength checks for hospital buildings',
      'Assessment for heavy equipment such as X-ray, MRI and generators',
      'Non-destructive testing (NDT) with minimal disturbance',
      'Repair planning that works around patient areas',
    ],
    benefit: 'A safe environment for patients and staff, with minimal disruption.',
  },
  {
    key: 'institutional',
    title: 'Institutional',
    subtitle: 'Schools, colleges, hostels and government buildings.',
    description:
      'Many people gather in these buildings every day, so their safety matters most. We help institutions meet safety requirements and plan maintenance.',
    points: [
      'Stability certificates and periodic structural audits',
      'Checking older campuses and heritage-style buildings',
      'Strengthening and rehabilitation planning',
      'Drawings and estimates for new blocks or extensions',
    ],
    benefit: 'Safe campuses and buildings, with documents ready for authorities.',
  },
  {
    key: 'industrial',
    title: 'Industrial',
    subtitle: 'Factories, warehouses, workshops and sheds.',
    description:
      'Industrial buildings carry heavy machines, loads and vibration. We check that the structure can handle them safely.',
    points: [
      'Audit of RCC and steel structures',
      'Assessment for new machinery or extra load',
      'Checking steel sheds, columns, beams and foundations',
      'NDT, repair and strengthening of damaged elements',
    ],
    benefit: 'Safe operations, longer building life, and fewer shutdowns.',
  },
  {
    key: 'hospitality',
    title: 'Hospitality',
    subtitle: 'Hotels, resorts, restaurants and banquet halls.',
    description:
      'Guest safety and comfort come first. We help hospitality owners keep their buildings safe and ready for guests.',
    points: [
      'Structural audit of hotels and resorts',
      'Assessment for renovation, added floors or new halls',
      'Repair of leakage, cracks and weather damage',
      'Design and drawings for new or expanded projects',
    ],
    benefit: 'Safe stays for guests, and a protected business reputation.',
  },
  {
    key: 'mixed-use',
    title: 'Mixed Use Buildings',
    subtitle: 'Homes and shops under one roof.',
    description:
      'These buildings serve many users with different needs. We look at the whole structure so every part works safely together.',
    points: [
      'Complete structural audit of the entire building',
      'Checking varied loads from shops, offices and homes',
      'Planning repairs without disturbing occupants',
      'Design, drawings and costing for new mixed-use projects',
    ],
    benefit: 'One clear assessment for the whole building, and a coordinated repair plan.',
  },
];

export const AUDIT_AGE_TABLE = [
  {
    age: '15 to 30 Years',
    frequency: 'Once every 5 years',
    notes: 'Mandatory periodic audit under Maharashtra municipal norms (PMC / PCMC / BMC).',
  },
  {
    age: 'More than 30 Years',
    frequency: 'Once every 3 years',
    notes: 'Mandatory detailed structural audit & Form B stability certificate renewal.',
  },
  {
    age: 'Any Age (Special Cases)',
    frequency: 'Before work or on notice',
    notes: 'Required for extra floors, change of use, redevelopment, bank loans, or visible distress.',
  },
];

export const WARNING_SIGNS = [
  {
    title: 'Wide Cracks',
    detail: 'Diagonal, vertical, or widening cracks in columns, beams, or load-bearing walls.',
  },
  {
    title: 'Rusting Rebar',
    detail: 'Exposed, corroded, or flaking steel bars inside columns, slabs, or balconies.',
  },
  {
    title: 'Dampness & Leakage',
    detail: 'Persistent water seepage from terraces, toilets, or overhead tanks weakening concrete.',
  },
  {
    title: 'Falling Concrete',
    detail: 'Spalling or flaking concrete chunks and hollow plaster near ceilings or beams.',
  },
  {
    title: 'Sagging Slab',
    detail: 'Visible downward bending in slabs, chajjas, balconies, or heavy-load spans.',
  },
  {
    title: 'Tilting or Settlement',
    detail: 'Uneven floors, jammed doors/windows, or noticeable leaning of columns or walls.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Enquiry',
    detail: 'Share your building age, location, and concern by phone, WhatsApp, or form.',
  },
  {
    step: '02',
    title: 'Site Visit',
    detail: 'Our engineers inspect the building and mark visible cracks, dampness, or distress.',
  },
  {
    step: '03',
    title: 'Testing',
    detail: 'Non-destructive NDT tests are carried out on site (typically 1 to 2 days).',
  },
  {
    step: '04',
    title: 'Report',
    detail: 'Detailed audit findings, test results, photos, and repair BOQ prepared in 5–7 working days.',
  },
  {
    step: '05',
    title: 'Certificate & Repair Guidance',
    detail: 'Form B Stability Certificate issued along with step-by-step repair supervision.',
  },
];

export const CLIENT_DELIVERABLES = [
  'Stability Certificate (Form B)',
  'NDT Concrete & Steel Test Results',
  'Annotated Site Distress Photos',
  'Structural / Repair Drawings',
  'Prioritized Repair BOQ (Cost List)',
];

export const CLIENT_DOCUMENTS_READY = [
  'Approved Building Plans (if available)',
  'Occupancy Certificate (OC)',
  'Old Structural Audit Reports',
  'Past Repair / Waterproofing History',
  'Society Authorization Letter (for CHS)',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'highrise-audit',
    category: 'audit',
    badge: 'Residential Audit',
    title: 'G+12 Residential High-Rise Audit',
    location: 'Pune, Maharashtra',
    description:
      '32-year-old co-operative housing society in Pune. Full UPV & Rebound testing across 140 columns, carbonation depth evaluation, and municipal stability certification.',
    meta: [
      { label: 'Area', value: '125,000 sq ft' },
      { label: 'Scope', value: 'Audit + Form B' },
    ],
    highlights: [
      'UPV & Rebound Hammer grid testing across 140 structural columns',
      'Carbonation & half-cell potential corrosion screening',
      'Prioritized repair BOQ and statutory PMC Form B certification',
    ],
    svgType: 'highrise',
    featuredOnHome: true,
  },
  {
    id: 'chakan-peb-retrofit',
    category: 'industrial',
    badge: 'Industrial PEB',
    title: 'Heavy Manufacturing Shed Retrofit',
    location: 'MIDC Chakan, Pune',
    description:
      'MIDC Chakan automotive manufacturing facility. Crane girder vibration fatigue assessment and structural column strengthening to support increased 20-ton crane capacity.',
    meta: [
      { label: 'Capacity', value: '20T Crane' },
      { label: 'Scope', value: 'Steel Strengthening' },
    ],
    highlights: [
      'Dynamic crane girder fatigue & deflection verification',
      'Built-up steel column bracket & base-plate strengthening',
      'Executed during scheduled plant maintenance windows',
    ],
    svgType: 'peb',
    featuredOnHome: true,
  },
  {
    id: 'commercial-jacketing',
    category: 'repair',
    badge: 'Retrofit & Jacketing',
    title: 'Seismic Column Jacketing & Repair',
    location: 'Pune Commercial Corridor',
    description:
      'Commercial complex with severe concrete spalling and reinforcement corrosion. Micro-concreting RC jacketing design and crack injection grouting executed without business downtime.',
    meta: [
      { label: 'Type', value: 'Commercial' },
      { label: 'Scope', value: 'RC Jacketing' },
    ],
    highlights: [
      'Micro-concrete RC column jacketing with shear key bonding',
      'Low-viscosity epoxy crack injection & anti-corrosion coating',
      'Phased execution keeping commercial floors operational',
    ],
    svgType: 'jacketing',
  },
  {
    id: 'it-park-design',
    category: 'design',
    badge: 'RCC Design',
    title: 'Commercial IT Park Framing (G+9)',
    location: 'Pune Metropolitan Region',
    description:
      'Complete structural design from foundation to terrace slab adhering to IS 1893 Zone III seismic parameters with optimized post-tensioned beam layout reducing steel tonnage.',
    meta: [
      { label: 'Zone', value: 'Seismic III' },
      { label: 'Scope', value: 'Complete RCC Design' },
    ],
    highlights: [
      '3D ETABS seismic & wind lateral-load modeling (IS 1893)',
      'IS 13920 ductile detailing & optimized BBS deliverables',
      'Post-tensioned wide-bay slab framing reducing dead load',
    ],
    svgType: 'itpark',
  },
  {
    id: 'heritage-audit',
    category: 'audit',
    badge: 'Municipal Notice Audit',
    title: 'Heritage Municipal Audit & NDT',
    location: 'Pune City',
    description:
      'Evaluation of 48-year-old institutional structure following municipal compliance notice. Non-invasive ultrasonic inspection and phased stabilization guidelines.',
    meta: [
      { label: 'Age', value: '48 Years' },
      { label: 'Scope', value: 'NDT + Compliance' },
    ],
    highlights: [
      'Load-bearing masonry & RCC lintel distress mapping',
      'Non-invasive ultrasonic & cover meter evaluation',
      'Phased stabilization dossier for municipal compliance',
    ],
    svgType: 'heritage',
  },
  {
    id: 'logistics-warehouse',
    category: 'industrial',
    badge: 'Warehouse Logistics',
    title: 'Precast Logistics Warehouse (95,000 sq ft)',
    location: 'Talegaon / Chakan Belt',
    description:
      'Industrial flooring design with heavy axle load distribution analysis, joint detailing, and laser-guided leveling stability verification.',
    meta: [
      { label: 'Area', value: '95,000 sq ft' },
      { label: 'Scope', value: 'Flooring & Foundation' },
    ],
    highlights: [
      'Heavy-rack & forklift axle load slab-on-grade analysis',
      'Construction & isolation joint detailing for crack control',
      'Foundation & pedestal verification for portal steel frames',
    ],
    svgType: 'warehouse',
  },
];

export const PROJECT_FILTERS: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'audit', label: 'Structural Audit' },
  { key: 'industrial', label: 'Industrial Sheds' },
  { key: 'design', label: 'RCC Design' },
  { key: 'repair', label: 'Strengthening & Retrofit' },
];

export const TESTIMONIALS = [
  {
    initials: 'RS',
    name: 'Rajesh Sharma',
    role: 'Chairman, Silver Oak Heights CHS (Pune)',
    quote:
      'Venture provided an exceptional structural audit for our 30-year-old society. Their engineers explained the NDT results clearly without fear-mongering, and the PMC accepted their Stability Certificate immediately.',
  },
  {
    initials: 'VJ',
    name: 'Vikram Joshi',
    role: 'VP - Infrastructure, Joshi Auto Components',
    quote:
      'Their crane girder vibration analysis and PEB strengthening drawings at our Chakan manufacturing plant saved us lakhs compared to replacement quotes. Very scientific and data-driven team.',
  },
  {
    initials: 'SP',
    name: 'Sunita Patil',
    role: 'Principal Engineer, Patil Construction Co.',
    quote:
      'The CAD detailing and bar bending schedules prepared by Venture for our commercial tower project were flawless. Zero contractor confusion on site and on-time IS code ductile verification.',
  },
];

export const FAQS = [
  {
    question: 'When is a Structural Audit mandatory by law?',
    answer:
      'Audit requirements depend on the local authority, building age, use, condition, and any notices issued. Share your property details and municipal notices with our team so we can review the applicable requirements and inspection scope.',
  },
  {
    question: 'Does Non-Destructive Testing (NDT) damage our building?',
    answer:
      'Rebound hammer and ultrasonic pulse velocity tests assess material properties without removing structural samples, although local surface preparation may be needed. Core sampling is a separate, locally intrusive test; any sampling and repairs are agreed with you in advance.',
  },
  {
    question: 'What is included in a Structural Stability Certificate?',
    answer:
      'The dossier includes the statutory Form B signed by our PMC / PCMC registered structural engineer, complete NDT test results, distress mapping photos, structural drawings, and a prioritized repair plan with a cost list (BOQ).',
  },
  {
    question: 'How long does a typical structural audit and report take?',
    answer:
      'Site inspection and on-site NDT testing take about 1 to 2 days depending on building size. The complete report, repair BOQ, and Stability Certificate are delivered in about 5 to 7 working days.',
  },
];

export const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Start with evidence',
    description:
      'We combine visual inspection, measurements, testing, and analysis to understand a structure before recommending next steps.',
  },
  {
    num: '02',
    title: 'Explain the findings',
    description:
      'Reports and recommendations are prepared in clear, simple language so owners and societies understand what needs repair and what does not.',
  },
  {
    num: '03',
    title: 'Plan for execution',
    description:
      'Designs, drawings, repair scopes, and BOQ cost documentation are organized to support practical coordination on site.',
  },
];

export const ENGINEER_PROFILE = {
  title: 'Principal Structural Engineer & Practice Credentials',
  subtitle: 'Empaneled engineering leadership committed to clear, honest building data.',
  summary:
    'Every audit, NDT assessment, design drawing, and stability certificate is reviewed and signed by a qualified structural engineer registered with municipal authorities.',
  credentials: [
    'Chartered Engineer (Member of IEI)',
    'PMC & PCMC Registered Structural Engineer',
    'Maharashtra PWD Govt. Approved',
    'ISSE Registered Professional',
    '14+ Years Field & Design Practice',
  ],
};
