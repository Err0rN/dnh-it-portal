export interface DetailedService {
  slug: string;
  path: string;
  eyebrow: string;
  name: string;
  h1: string;
  ctaText: string;
  ctaBandHeadline: string;
  shortBenefit: string;
  heroValueProp: string;
  whoItsFor: string;
  included: string[];
  excluded: string[];
  process: { step: string; title: string; desc: string; timeline: string }[];
  brands: string[];
  pricing: string;
  caseStudySlug: string;
  caseStudyTeaser: string;
  faqs: { q: string; a: string }[];
}

export interface DetailedCaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  plantSize: string;
  metric: string;
  summary: string;
  challenge: string[];
  solution: string[];
  results: string[];
  quote: { text: string; author: string; role: string };
  techStack: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  credentials: string;
  bio: string;
  initials: string;
}

export const DETAILED_SERVICES: DetailedService[] = [
  {
    slug: 'it-infrastructure',
    path: '/services/it-infrastructure',
    eyebrow: 'SERVICE 01 / IT INFRASTRUCTURE',
    name: 'IT Infrastructure & Hardware',
    h1: 'PLANT-GRADE IT — FROM SERVER ROOM TO SHOP FLOOR',
    ctaText: 'BOOK A FREE PLANT AUDIT',
    ctaBandHeadline: 'READY TO HARDEN YOUR PLANT IT?',
    shortBenefit:
      'Servers, workstations, UPS systems, and structured cabling designed for industrial plants — backed by a 2-hour on-site response.',
    heroValueProp:
      'Servers, workstations, UPS systems, and structured cabling designed for the dust, heat, and power instability of an industrial plant — backed by a 2-hour on-site response.',
    whoItsFor:
      'This service is built for plant heads, IT managers, and operations leads running manufacturing units in Silvassa, Dadra, Masat, and Khanvel — where standard office IT breaks down under industrial conditions. If your plant has experienced server failures during power surges, workstations failing in dust-heavy areas, or network downtime during production shifts, this is the service for you.',
    included: [
      'Server room design and build — rack layout, cooling, power distribution, and cable management',
      'Server procurement and configuration — file servers, application servers, and backup servers',
      'Workstation deployment — shop-floor hardened PCs, industrial PCs, and operator terminals',
      'UPS and power backup — sizing, installation, and battery maintenance for critical loads',
      'Structured cabling — CAT6A / fibre runs, patch panels, and labeling to TIA-568 standards',
      'Network racks and enclosures — IP-rated enclosures for dusty and humid zones',
      'Preventive maintenance — quarterly inspection of servers, UPS, and cabling',
      'Asset documentation — every device tagged, mapped, and recorded in a central register',
      'Spare parts management — critical spares held on-site for faster MTTR',
      'Vendor coordination — OEM warranty claims managed end-to-end',
    ],
    excluded: [
      'Civil work (server room construction, false flooring, and HVAC installation) — coordinated with your contractors',
      'Software licensing (Microsoft, SAP, etc.) — procured separately or through our software team',
      'Internet leased-line provisioning — coordinated with your ISP',
      'Electrical wiring upstream of the UPS input',
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Site survey, device inventory, power quality check', timeline: 'Week 1' },
      { step: '02', title: 'Proposal', desc: 'Scope, BOM, SLA, and pricing', timeline: 'Week 2' },
      { step: '03', title: 'Deployment', desc: 'Phased rollout with zero production downtime', timeline: 'Week 3–6' },
      { step: '04', title: 'Support', desc: 'Preventive maintenance + 2-hour breakdown response', timeline: 'Ongoing' },
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'APC', 'Eaton', 'Schneider Electric', 'D-Link', 'TP-Link', 'Netgear'],
    pricing: 'IT infrastructure projects start from ₹1,50,000 for a single-server deployment, scaling with plant size and device count. Annual maintenance contracts start from ₹2,400 per device per year. Exact pricing shared after the free audit.',
    caseStudySlug: 'apex-polyfilms-amc-rollout',
    caseStudyTeaser: 'How Apex Polyfilms cut server downtime by 94% →',
    faqs: [
      { q: 'Do you work with existing hardware or only new procurement?', a: 'Both. We audit your current hardware first and only recommend replacement where failure risk is high.' },
      { q: 'What is your response time for breakdowns?', a: '2 hours on-site for AMC clients within Silvassa and Dadra; 4 hours for Masat and Khanvel.' },
      { q: 'Can you deploy without stopping production?', a: 'Yes. All deployments are phased and scheduled around your shift timings.' },
      { q: 'Do you provide spare parts?', a: 'For AMC clients, critical spares are held on-site or at our Silvassa office for same-day replacement.' },
      { q: 'How do you handle power instability?', a: 'Every deployment includes UPS sizing based on your actual load profile, not just nameplate ratings.' },
      { q: 'Do you provide documentation?', a: 'Yes — asset register, network diagrams, and cable schedules are handed over at project close.' },
    ],
  },
  {
    slug: 'networking',
    path: '/services/networking',
    eyebrow: 'SERVICE 02 / NETWORKING',
    name: 'Networking & Structured Cabling',
    h1: 'A NETWORK THAT SURVIVES THE PLANT FLOOR',
    ctaText: 'BOOK A FREE NETWORK AUDIT',
    ctaBandHeadline: 'IS YOUR NETWORK A SINGLE POINT OF FAILURE?',
    shortBenefit:
      'Fibre backbones, redundant switches, and structured cabling built to keep production running through dust, vibration, and power spikes.',
    heroValueProp:
      'Fibre backbones, redundant switches, and structured cabling built to keep production running through dust, vibration, and power spikes.',
    whoItsFor:
      'For plants where network downtime stops production — where a failed switch means a stopped line, and where Wi-Fi dead zones mean manual data entry and lost traceability. If your plant has grown organically and the network has grown with it (switch daisy-chains, unlabeled cables, no redundancy), this service rebuilds it from the ground up.',
    included: [
      'Network audit — topology mapping, cable testing, and bottleneck identification',
      'Fibre backbone design — single-mode and multi-mode runs between buildings and floors',
      'Redundant core switching — dual-core architecture with automatic failover',
      'Structured cabling — CAT6A copper runs, patch panels, and TIA-568 compliant labeling',
      'Industrial Wi-Fi — IP-rated access points for shop floors, warehouses, and yards',
      'VLAN segmentation — separate VLANs for production, CCTV, office, and guest traffic',
      'Network security — firewall configuration, port security, and access control',
      'Rack and cable management — organized racks with documented cable schedules',
      'Network monitoring — uptime monitoring with alerting to your IT team',
      'Documentation — full network diagram, IP register, and cable schedule',
    ],
    excluded: [
      'Internet leased-line provisioning (coordinated with your ISP)',
      'Civil work for cable trays and conduit runs (coordinated with your contractors)',
      'Endpoint device configuration (covered under IT Infrastructure service)',
      'Licensed software for network management (quoted separately)',
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Topology mapping, cable testing, requirement gathering', timeline: 'Week 1' },
      { step: '02', title: 'Design', desc: 'Network architecture, BOM, and migration plan', timeline: 'Week 2' },
      { step: '03', title: 'Deployment', desc: 'Phased rollout with rollback plan at every stage', timeline: 'Week 3–5' },
      { step: '04', title: 'Handover', desc: 'Documentation, monitoring setup, team training', timeline: 'Week 6' },
    ],
    brands: ['Cisco', 'Ubiquiti', 'D-Link', 'TP-Link', 'Netgear', 'CommScope', 'Panduit', 'Finolex'],
    pricing: 'Network projects start from ₹2,00,000 for a single-building deployment. Structured cabling is priced per point (starting ₹1,800 per point). Exact pricing after the free audit.',
    caseStudySlug: 'kaveri-precision-wifi-kpi',
    caseStudyTeaser: 'How Kaveri Precision deployed a redundant network across 3 buildings →',
    faqs: [
      { q: 'Can you work with our existing cabling?', a: 'Yes, after testing. We only recommend replacement where cable fails certification.' },
      { q: 'Do you provide industrial Wi-Fi?', a: 'Yes — IP-rated access points for dusty, humid, and high-vibration zones.' },
      { q: 'What redundancy do you recommend?', a: 'Dual-core switches with automatic failover for any plant where network downtime stops production.' },
      { q: 'How long does a full network rebuild take?', a: 'Typically 4–6 weeks for a mid-size plant, phased to avoid production disruption.' },
      { q: 'Do you monitor the network after deployment?', a: 'Yes, under AMC. Monitoring with alerting is included.' },
      { q: 'Do you provide cable certification reports?', a: 'Yes — every cable is tested and certified, with reports handed over at project close.' },
    ],
  },
  {
    slug: 'cctv-surveillance',
    path: '/services/cctv-surveillance',
    eyebrow: 'SERVICE 03 / CCTV & SURVEILLANCE',
    name: 'CCTV & Surveillance',
    h1: 'EVERY CORNER COVERED — NO BLIND SPOTS',
    ctaText: 'BOOK A FREE CCTV AUDIT',
    ctaBandHeadline: 'CAN YOU PROVE WHAT HAPPENED ON YOUR PLANT FLOOR LAST MONTH?',
    shortBenefit:
      'IP-based CCTV systems designed for industrial plants — gate to dispatch, perimeter to production floor — with remote monitoring and analytics.',
    heroValueProp:
      'IP-based CCTV systems designed for industrial plants — gate to dispatch, perimeter to production floor — with remote monitoring and analytics.',
    whoItsFor:
      'For plants that need verifiable visual records — for security, for dispute resolution, for safety compliance, and for process audits. If your current CCTV system has blind spots, poor night vision, or footage that’s unusable when you actually need it, this service replaces it with a system designed around your plant layout.',
    included: [
      'Site survey — coverage map with blind-spot identification',
      'IP camera deployment — dome, bullet, and PTZ cameras suited to each zone',
      'NVR and storage — sized for your retention requirement (typically 30–90 days)',
      'Night vision and low-light — IR and colour night-vision cameras for perimeter',
      'Analytics — motion detection, intrusion alerts, and people/vehicle counting',
      'Remote monitoring — secure mobile and desktop access',
      'Cable and power — PoE cabling, UPS backup for NVR and cameras',
      'Integration — optional integration with access control and fire alarm systems',
      'Documentation — camera map, IP register, and NVR configuration',
      'Training — operator training on playback, export, and incident retrieval',
    ],
    excluded: [
      'Civil work (pole installation, trenching for cables) — coordinated with your contractors',
      'Local police / legal compliance filings',
      'Internet bandwidth upgrades (coordinated with your ISP)',
    ],
    process: [
      { step: '01', title: 'Survey', desc: 'Coverage map, blind-spot identification, camera count', timeline: 'Week 1' },
      { step: '02', title: 'Proposal', desc: 'Camera types, NVR sizing, retention plan, pricing', timeline: 'Week 2' },
      { step: '03', title: 'Deployment', desc: 'Installation with zero production disruption', timeline: 'Week 3–4' },
      { step: '04', title: 'Handover', desc: 'Configuration, training, documentation', timeline: 'Week 5' },
    ],
    brands: ['Hikvision', 'Dahua', 'CP Plus', 'Axis', 'Bosch', 'Seagate'],
    pricing: 'CCTV projects start from ₹1,20,000 for a 16-camera deployment with NVR and 30-day retention. Exact pricing after the free audit.',
    caseStudySlug: 'daman-silvassa-cctv-weekend',
    caseStudyTeaser: 'How a 64-camera CCTV grid was deployed over one weekend →',
    faqs: [
      { q: 'How many cameras does my plant need?', a: 'Depends on layout. A typical mid-size plant needs 24–64 cameras for full coverage.' },
      { q: 'How long is footage retained?', a: 'Typically 30–90 days, based on your compliance requirement and NVR storage.' },
      { q: 'Can I view cameras remotely?', a: 'Yes — secure mobile and desktop access is standard.' },
      { q: 'Do cameras work at night?', a: 'Yes — IR and colour night-vision cameras are deployed based on zone requirements.' },
      { q: 'What happens during a power cut?', a: 'NVR and cameras are on UPS backup for continued recording.' },
      { q: 'Can you integrate with existing access control?', a: 'Yes, integration is available as an add-on.' },
    ],
  },
  {
    slug: 'software-development',
    path: '/services/software-development',
    eyebrow: 'SERVICE 04 / SOFTWARE DEVELOPMENT',
    name: 'Custom Software Development',
    h1: 'SOFTWARE THAT SPEAKS PLANT FLOOR',
    ctaText: 'BOOK A FREE DISCOVERY CALL',
    ctaBandHeadline: 'STILL RUNNING PRODUCTION ON PAPER AND EXCEL?',
    shortBenefit:
      'Custom dashboards, ERP integrations, and production software built to connect your shop floor to your boardroom.',
    heroValueProp:
      'Custom dashboards, ERP integrations, and production software built to connect your shop floor to your boardroom — not the other way around.',
    whoItsFor:
      'For plants where data lives in silos — where production data is on paper, dispatch is in Excel, and ERP is updated manually at end of shift. If you’ve bought off-the-shelf software that doesn’t fit your process, or if your SAP/ERP implementation stalled because the shop floor wasn’t connected, this service builds the missing layer.',
    included: [
      'Discovery and process mapping — understand your actual plant workflow before writing code',
      'Custom dashboards — production, OEE, dispatch, and quality dashboards',
      'ERP integration — SAP, Tally, and custom ERP integration via API',
      'SCADA / PLC integration — real-time machine data pulled into dashboards',
      'Weighbridge integration — automated dispatch and invoicing',
      'Mobile apps — supervisor apps for production entry and approvals',
      'Workflow automation — approval flows, alerts, and escalations',
      'Reporting — automated reports delivered by email or WhatsApp',
      'Hosting and deployment — on-premise or cloud, based on your IT policy',
      'Training and documentation — user manuals and hands-on training',
    ],
    excluded: [
      'Hardware procurement (covered under IT Infrastructure service)',
      'Third-party software licensing (SAP, Tally, etc.)',
      'Ongoing feature development after go-live (covered under a separate support contract)',
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Process mapping, requirement workshops', timeline: 'Week 1–2' },
      { step: '02', title: 'Design', desc: 'Wireframes, data model, integration plan', timeline: 'Week 3' },
      { step: '03', title: 'Build', desc: 'Phased development with weekly demos', timeline: 'Week 4–10' },
      { step: '04', title: 'Deploy', desc: 'UAT, training, go-live, and hypercare', timeline: 'Week 11–12' },
    ],
    brands: ['SAP', 'Tally', 'Siemens', 'Rockwell', 'Schneider', 'Microsoft'],
    pricing: 'Custom software projects start from ₹3,50,000 for a single-module deployment. Exact pricing after discovery.',
    caseStudySlug: 'kaveri-precision-wifi-kpi',
    caseStudyTeaser: 'How a weighbridge integration eliminated 6 hours of manual entry per day →',
    faqs: [
      { q: 'Do you build on top of our existing ERP?', a: 'Yes — we integrate with SAP, Tally, and custom ERPs via API.' },
      { q: 'Can you connect to our SCADA system?', a: 'Yes, SCADA/PLC integration is a core capability.' },
      { q: 'How long does a project take?', a: 'Typically 10–14 weeks for a focused deployment.' },
      { q: 'Do you provide support after go-live?', a: 'Yes, under a separate support contract.' },
      { q: 'Will the software work offline?', a: 'Yes, where required, with local sync when connectivity returns.' },
      { q: 'Who owns the code?', a: 'You do. Full source code and IP transfer at project close.' },
    ],
  },
  {
    slug: 'amc',
    path: '/services/amc',
    eyebrow: 'SERVICE 05 / AMC',
    name: 'Annual Maintenance Contracts (AMC)',
    h1: '2-HOUR ON-SITE. EVERY BREAKDOWN. EVERY TIME.',
    ctaText: 'GET AMC QUOTE',
    ctaBandHeadline: 'STOP PAYING FOR BREAKDOWNS. START PREVENTING THEM.',
    shortBenefit:
      'Annual Maintenance Contracts built for plants where IT downtime stops production — with documented SLA, held spare parts, and quarterly preventive maintenance.',
    heroValueProp:
      'Annual Maintenance Contracts built for plants where IT downtime stops production — with documented SLA, held spare parts, and quarterly preventive maintenance.',
    whoItsFor:
      'For plants that cannot afford unplanned IT downtime — where a failed server or switch means a stopped line, missed dispatch, or lost production data. If your current support is “call the vendor and wait,” or if you have no documented SLA, this service replaces that with a contract that specifies exactly what happens and when.',
    included: [
      'Unlimited breakdown calls with 2-hour on-site response (Silvassa / Dadra)',
      '4-hour response for Masat and Khanvel',
      'All spare parts included — no separate billing for replacements (Comprehensive)',
      'Quarterly preventive maintenance — servers, UPS, switches, and cabling',
      'Battery replacement for UPS (as per manufacturer cycle)',
      'On-site spare inventory — critical spares held at your plant or our office',
      'Remote monitoring — uptime alerts to our NOC',
      'Monthly health reports — documented for compliance',
      'Priority escalation — direct line to senior engineer',
      'Quarterly review meeting — with plant head and IT lead',
    ],
    excluded: [
      'Consumables (toner, paper) unless specified',
      'Software licensing renewals',
      'Hardware upgrades (quoted separately)',
      'Damage from fire, flood, or electrical surge beyond UPS protection',
      'Devices not listed in the asset register at contract signing',
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Device inventory, health check, risk assessment', timeline: 'Week 1' },
      { step: '02', title: 'Proposal', desc: 'Scope, SLA, spare list, and pricing', timeline: 'Week 2' },
      { step: '03', title: 'Onboarding', desc: 'Asset tagging, monitoring setup, documentation', timeline: 'Week 3–4' },
      { step: '04', title: 'Support', desc: 'Preventive maintenance + 2-hour breakdown response', timeline: 'Ongoing' },
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'APC', 'Eaton', 'Schneider', 'Cisco', 'D-Link', 'Hikvision', 'CP Plus'],
    pricing: 'Non-Comprehensive AMC: from ₹2,400 per device per year. Comprehensive AMC: from ₹4,800 per device per year. Site-wide contracts (50+ devices) quoted individually after audit.',
    caseStudySlug: 'apex-polyfilms-amc-rollout',
    caseStudyTeaser: 'How Apex Polyfilms cut IT breakdowns by 94% under Comprehensive AMC →',
    faqs: [
      { q: 'What is the difference between Comprehensive and Non-Comprehensive AMC?', a: 'Comprehensive includes spare parts and quarterly maintenance; Non-Comprehensive covers labour and response, with spares billed separately.' },
      { q: 'What is your actual response time?', a: '2 hours on-site for Silvassa and Dadra; 4 hours for Masat and Khanvel.' },
      { q: 'What happens if the engineer can’t fix it on-site?', a: 'We escalate to OEM support and provide a temporary workaround within the same SLA window.' },
      { q: 'Are spare parts really included in Comprehensive AMC?', a: 'Yes — standard spares are included. Specialized or high-value spares are listed in the contract.' },
      { q: 'How do you handle devices not in the asset register?', a: 'Devices added after contract signing are added via a contract amendment.' },
      { q: 'Do you provide reports for compliance?', a: 'Yes — monthly health reports and quarterly review minutes are documented.' },
      { q: 'Can we customize the SLA?', a: 'Yes — SLA tiers are negotiable based on plant location and criticality.' },
      { q: 'What if we have multiple plants?', a: 'Multi-site contracts are available with consolidated billing and a single point of contact.' },
      { q: 'Is remote monitoring included?', a: 'Yes, in both tiers.' },
      { q: 'How is pricing calculated?', a: 'Based on device count, device type, and coverage tier. Exact pricing after the free audit.' },
    ],
  },
];

export const DETAILED_CASE_STUDIES: DetailedCaseStudy[] = [
  {
    slug: 'daman-silvassa-cctv-weekend',
    title: '64-Camera IP CCTV & Fiber Grid Deployed Over One Weekend',
    client: 'Daman & Silvassa Engineering',
    industry: 'Precision Engineering & Fabrication',
    plantSize: '3 Production Sheds • 180+ Staff',
    metric: '64 Cameras • 48 Hours • Zero Downtime',
    summary:
      'Replaced legacy analog cameras with a 64-camera IP surveillance grid and fiber backbone over a single weekend.',
    challenge: [
      'The plant relied on aging coaxial analog cameras with frequent signal loss, blurry night footage, and only 7 days of DVR retention.',
      'Management needed complete visibility across loading bays, CNC lines, and perimeter gates without halting Monday morning production.',
    ],
    solution: [
      'Conducted a Friday blind-spot audit and pre-staged all 64 Hikvision IP cameras, PoE switches, and dual NVRs.',
      'Executed armored fiber pulling and camera mounting across Saturday and Sunday with a 6-engineer crew.',
      'Configured 60-day surveillance storage, central control-room TVs, and encrypted mobile viewing for the Plant Head.',
    ],
    results: [
      '64 IP cameras commissioned in 48 hours with zero production downtime',
      '60-day continuous HD retention across all 3 sheds and gates',
      '100% elimination of loading-bay blind spots',
    ],
    quote: {
      text: 'They overhauled our entire warehouse WiFi and 64-camera CCTV grid over a single weekend with zero production downtime.',
      author: 'Neha Deshmukh',
      role: 'IT & Operations Manager, Daman & Silvassa Engineering',
    },
    techStack: ['Hikvision 4MP IP Cameras', 'PoE+ Managed Switches', 'Armored Fiber', 'Dual NVR 60-Day RAID'],
  },
  {
    slug: 'apex-polyfilms-amc-rollout',
    title: 'Comprehensive AMC & 2-Hour SLA for 45+ Plant & Dispatch Terminals',
    client: 'Apex Polyfilms Pvt. Ltd.',
    industry: 'Flexible Packaging & Polymers',
    plantSize: '24/7 Multi-Shift Plant • Masat Industrial Estate',
    metric: '99.6% Uptime • 2-Hr On-Site SLA',
    summary:
      'Eliminated unpredictable repair bills and shift-stopping IT delays across 45+ workstations and dispatch desks.',
    challenge: [
      'Frequent workstation and thermal printer failures during night and morning dispatch shifts were delaying truck turnarounds.',
      'Previous ad-hoc vendors took 1–2 days to arrive and billed unpredictable spare-part markups.',
    ],
    solution: [
      'Onboarded all 45+ PCs, Tally servers, and dispatch printers onto our Comprehensive AMC.',
      'Standardized OS images, deployed automated daily Tally backups to a local NAS, and staged standby loaner units.',
      'Activated our 2-hour on-site SLA and quarterly preventive dusting/thermal maintenance.',
    ],
    results: [
      '99.6% endpoint uptime sustained over 18+ months',
      'Average on-site response time under 75 minutes in Masat',
      'Zero surprise hardware repair capex',
    ],
    quote: {
      text: 'Our packaging line servers and 45+ office terminals run without hiccups. Their 2-hour on-site SLA in Silvassa has saved us multiple shifts.',
      author: 'Rajesh Patel',
      role: 'Plant Head, Apex Polyfilms Pvt. Ltd.',
    },
    techStack: ['Dell OptiPlex', 'Synology NAS 3-2-1 Backup', 'Zebra Thermal Printers', 'Comprehensive AMC'],
  },
  {
    slug: 'kaveri-precision-wifi-kpi',
    title: 'Dead-Zone-Free Warehouse Wi-Fi & Live Shop-Floor TV KPI Dashboards',
    client: 'Kaveri Precision Components',
    industry: 'Automotive & Precision Components',
    plantSize: '2 Warehouses + Admin Block • Amli, Silvassa',
    metric: '100% Wi-Fi Coverage • Real-Time TV KPIs',
    summary:
      'Engineered industrial Wi-Fi across 3 bays and built custom Smart TV production dashboards.',
    challenge: [
      'Metal racking and heavy machinery caused severe Wi-Fi dead zones, breaking handheld barcode scanning in the warehouse.',
      'Shift supervisors had to manually compile Excel production sheets at the end of every shift.',
    ],
    solution: [
      'Deployed high-density enterprise access points with dedicated VLANs for handheld scanners and office laptops.',
      'Built a custom React + Node.js KPI dashboard displayed on 55-inch shop-floor Smart TVs pulling live target vs. actual counts.',
    ],
    results: [
      '100% Wi-Fi coverage across all 3 warehouse bays',
      'Real-time shift visibility on 4 shop-floor TVs',
      '40 minutes saved per shift on manual reporting',
    ],
    quote: {
      text: 'From Tally backup automation to custom TV production dashboards, having one reliable partner for hardware and software is a game changer.',
      author: 'Vikram Mehta',
      role: 'Director, Kaveri Precision Components',
    },
    techStack: ['UniFi Industrial APs', 'VLAN Switching', 'React + Node.js', 'Smart TV KPI Displays'],
  },
];

export const FULL_TEAM: TeamMember[] = [
  {
    id: 't-1',
    name: 'Siddharth Joshi',
    role: 'Founder & Managing Director',
    experience: '14 Years Experience',
    credentials: 'B.E. Computer Engineering • ITIL v4',
    bio: 'Leads industrial IT strategy and 24/7 plant SLA operations across Dadra & Nagar Haveli.',
    initials: 'SJ',
  },
  {
    id: 't-2',
    name: 'Rohan Desai',
    role: 'Lead Network & Infrastructure Architect',
    experience: '11 Years Experience',
    credentials: 'CCNA • MikroTik MTCNA • Fiber Specialist',
    bio: 'Designs multi-shed fiber backbones, VLANs, and dual-WAN firewalls for manufacturing plants.',
    initials: 'RD',
  },
  {
    id: 't-3',
    name: 'Amit Chauhan',
    role: 'Senior Hardware & AMC Operations Lead',
    experience: '9 Years Experience',
    credentials: 'CompTIA A+ • Dell & HP Certified',
    bio: 'Manages field dispatch, quarterly preventive audits, and standby hardware fleets.',
    initials: 'AC',
  },
  {
    id: 't-4',
    name: 'Priya Nair',
    role: 'Industrial Software & ERP Systems Lead',
    experience: '8 Years Experience',
    credentials: 'Full-Stack TypeScript • Tally/SQL Integration',
    bio: 'Architects custom gate-pass portals, mobile apps, and live shop-floor TV KPI dashboards.',
    initials: 'PN',
  },
  {
    id: 't-5',
    name: 'Karan Solanki',
    role: 'CCTV & Physical Security Specialist',
    experience: '7 Years Experience',
    credentials: 'Hikvision Certified • NVR & ANPR',
    bio: 'Specializes in zero-downtime weekend IP camera and perimeter surveillance deployments.',
    initials: 'KS',
  },
  {
    id: 't-6',
    name: 'Meera Kulkarni',
    role: 'Client Success & SLA Coordinator',
    experience: '6 Years Experience',
    credentials: 'Helpdesk Operations • ISO 27001 Audits',
    bio: 'Tracks 15-minute remote triage and 2-hour on-site SLA compliance for all AMC clients.',
    initials: 'MK',
  },
];
