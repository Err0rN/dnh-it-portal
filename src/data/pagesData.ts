export interface DetailedService {
  slug: string;
  path: string;
  name: string;
  shortBenefit: string;
  heroValueProp: string;
  whoItsFor: string;
  included: string[];
  excluded: string[];
  process: { step: string; title: string; desc: string }[];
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
    name: 'IT Infrastructure & Hardware',
    shortBenefit:
      'Enterprise workstations, servers, shop-floor terminals, peripherals, and printer fleet support.',
    heroValueProp:
      'Standardized, industrial-grade computing hardware procured, deployed, and maintained for zero-downtime plant operations.',
    whoItsFor:
      'Manufacturing plants (20–500+ endpoints), QA laboratories, dispatch desks, and corporate admin blocks in Dadra & Nagar Haveli.',
    included: [
      'Authorized Dell, HP & Lenovo desktop, laptop, and tower/rack server procurement',
      'Custom-configured shop-floor terminals & dust-resistant enclosures',
      'NVMe SSD, ECC RAM, and power supply upgrades for legacy systems',
      'Standardized Windows/Linux OS imaging & domain/workgroup joining',
      'Barcode scanners, thermal label printers & industrial UPS deployment',
      'OEM & compatible printer toner replenishment + fuser/roller servicing',
      'Asset tagging, serial inventory tracking & warranty coordination',
      'Standby loaner hardware during workshop-level repairs',
    ],
    excluded: [
      'Physical civil/electrical earthing & main LT/HT panel wiring',
      'Third-party ERP software license fees (quoted separately)',
      'Out-of-scope physical liquid or fire damage unless covered under accidental rider',
    ],
    process: [
      { step: '01', title: 'Endpoint Audit', desc: 'Inventory existing PCs, servers, printers, and bottlenecks.' },
      { step: '02', title: 'BOM & Standardization', desc: 'Recommend uniform hardware specs to simplify spares.' },
      { step: '03', title: 'Staged Rollout', desc: 'Image and deploy units shift-by-shift with zero data loss.' },
      { step: '04', title: 'Lifecycle Support', desc: 'Preventive cleaning, warranty claims, and 2-hr SLA swaps.' },
    ],
    brands: ['Dell Technologies', 'HP Enterprise', 'Lenovo', 'APC by Schneider', 'Epson', 'Zebra'],
    pricing: 'Workstation deployments start from ₹38,500/unit; per-incident doorstep diagnostics from ₹850.',
    caseStudySlug: 'apex-polyfilms-amc-rollout',
    caseStudyTeaser:
      'Standardized 45+ shop-floor & dispatch terminals with standby loaners, achieving 99.6% uptime.',
    faqs: [
      {
        q: 'Do you supply genuine OEM-warrantied Dell and HP systems?',
        a: 'Yes. Every workstation and server is procured through authorized distribution with verifiable OEM serial warranty.',
      },
      {
        q: 'Can you upgrade our existing slow PCs instead of replacing them?',
        a: 'Yes, we routinely upgrade 4–6 year old plants PCs with NVMe SSDs and RAM, extending useful life by 3+ years.',
      },
      {
        q: 'How fast can you replace a failed dispatch printer or barcode scanner?',
        a: 'We stock common thermal printers and scanners in Silvassa for same-day swap across DNH estates.',
      },
      {
        q: 'Do you provide standby units during repairs?',
        a: 'Yes, AMC and priority clients receive a pre-imaged standby unit so dispatch or accounts never stop.',
      },
      {
        q: 'Do you handle Tally & ERP server hardware sizing?',
        a: 'Yes, we size and deploy RAID-protected servers specifically for Tally Prime, SAP B1, and local SQL workloads.',
      },
    ],
  },
  {
    slug: 'networking',
    path: '/services/networking',
    name: 'Networking & Structured Cabling',
    shortBenefit:
      'Cat6/fiber backbone cabling, VLAN segmentation, enterprise firewalls, and dead-zone-free warehouse Wi-Fi.',
    heroValueProp:
      'Resilient industrial networks engineered to connect multi-shed plants, warehouses, and admin blocks without packet drops.',
    whoItsFor:
      'Multi-shed factories, high-bay warehouses, and plants experiencing Wi-Fi dead zones, frequent disconnects, or unsegmented flat networks.',
    included: [
      'Structured Cat6 / Cat6A & armored single/multi-mode fiber optic cabling',
      'Splicing, OTDR/Fluke-style continuity testing & rack dressing',
      'Managed L2/L3 core switching with VLANs for OT, CCTV, and Office',
      'Enterprise firewall setup, dual-WAN failover & site-to-site VPN',
      'High-density industrial Wi-Fi access points for warehouses & loading bays',
      'Automated 3-2-1 NAS + cloud backup architecture for Tally & ERP',
      'Network topology documentation & port-by-port labeling',
      '2-hour critical network recovery SLA',
    ],
    excluded: [
      'Underground trenching or municipal road-cutting permissions',
      'ISP leased-line monthly bandwidth charges',
      'PLC/SCADA proprietary industrial protocol programming',
    ],
    process: [
      { step: '01', title: 'RF & Cable Survey', desc: 'Map shed distances, interference sources, and rack locations.' },
      { step: '02', title: 'Topology Design', desc: 'Design VLANs, fiber uplinks, and dual-WAN failover.' },
      { step: '03', title: 'Weekend Cutover', desc: 'Pull cabling and swap core switches during planned shutdowns.' },
      { step: '04', title: 'Monitoring & Docs', desc: 'Deliver labeled patch panels and proactive link alerts.' },
    ],
    brands: ['Cisco', 'MikroTik', 'Ubiquiti UniFi', 'D-Link', 'CommScope', 'Synology'],
    pricing: 'Structured cabling from ₹18/ft (labor + Cat6); managed firewall & Wi-Fi projects from ₹45,000.',
    caseStudySlug: 'kaveri-precision-wifi-kpi',
    caseStudyTeaser:
      'Eliminated warehouse Wi-Fi dead zones across 3 production bays and integrated live TV KPI dashboards.',
    faqs: [
      {
        q: 'Can you run fiber between two separate sheds 300m apart?',
        a: 'Yes, we deploy armored outdoor fiber with weatherproof splice enclosures and SFP+ uplinks.',
      },
      {
        q: 'Will our production stop during network rewiring?',
        a: 'No. We schedule core switch cutovers on Sundays or shift changeovers.',
      },
      {
        q: 'Why do we need VLANs for CCTV and Office Wi-Fi?',
        a: 'VLANs isolate camera traffic and guest phones from your Tally/ERP servers, improving both speed and security.',
      },
      {
        q: 'Do you set up automated dual-ISP failover?',
        a: 'Yes, if your primary fiber ISP drops, our firewall automatically fails over to your secondary line in seconds.',
      },
      {
        q: 'Do you also configure NAS backups on the network?',
        a: 'Yes, we pair Synology/QNAP NAS units with immutable snapshots to protect against ransomware.',
      },
    ],
  },
  {
    slug: 'cctv-surveillance',
    path: '/services/cctv-surveillance',
    name: 'CCTV & Surveillance',
    shortBenefit:
      'IP/HD perimeter & shop-floor cameras, NVR redundancy, 90-day retention, and mobile viewing.',
    heroValueProp:
      '24/7 high-definition plant surveillance with zero blind spots, reliable NVR storage, and instant remote access for management.',
    whoItsFor:
      'Industrial plants, bonded warehouses, loading bays, and corporate campuses requiring compliance-grade video retention.',
    included: [
      '2MP / 4MP / 8MP IP weatherproof bullet, dome & PTZ camera installation',
      'ANPR / gate-entry cameras for vehicle & material movement tracking',
      'NVR/DVR sizing with surveillance-grade HDDs (30–90 day retention)',
      'PoE switch & dedicated fiber/Cat6 cabling for camera backbones',
      'Central security control-room multi-screen setup',
      'Encrypted mobile & desktop remote viewing for plant heads',
      'Quarterly lens cleaning, angle verification & HDD health audits',
      '4-hour camera/NVR fault resolution SLA',
    ],
    excluded: [
      '24/7 manned security guard monitoring services',
      'Structural steel pole fabrication above 15 feet (coordinated with plant civil team)',
    ],
    process: [
      { step: '01', title: 'Blind-Spot Audit', desc: 'Walk perimeter, gates, and shop floors to map camera angles.' },
      { step: '02', title: 'Storage Sizing', desc: 'Calculate exact bitrate & TB required for 30–90 day retention.' },
      { step: '03', title: 'Clean Installation', desc: 'Conduit-protected cabling, PoE switches, and NVR setup.' },
      { step: '04', title: 'Quarterly Health Check', desc: 'Verify recording status, HDD SMART health, and clean lenses.' },
    ],
    brands: ['Hikvision', 'CP Plus', 'Dahua', 'Seagate SkyHawk', 'WD Purple'],
    pricing: '8-camera IP industrial kits starting from ₹48,000; 32–64 camera plant grids quoted per site survey.',
    caseStudySlug: 'daman-silvassa-cctv-weekend',
    caseStudyTeaser:
      'Deployed a 64-camera IP CCTV grid with dual NVRs over a single weekend with zero production downtime.',
    faqs: [
      {
        q: 'How many days of recording can we store?',
        a: 'We size NVR storage for 30, 60, or 90 days based on your audit and compliance requirements.',
      },
      {
        q: 'Can the plant head view cameras from their phone?',
        a: 'Yes, we configure secure, password-protected mobile and desktop viewing.',
      },
      {
        q: 'What happens if a hard drive fails inside the NVR?',
        a: 'We use surveillance-grade drives (SkyHawk/Purple) and RAID/dual-NVR options, plus quarterly health checks.',
      },
      {
        q: 'Can you upgrade our old analog/coax cameras to IP?',
        a: 'Yes, we can phase out coax for PoE IP cameras over a weekend without disrupting shifts.',
      },
      {
        q: 'Do you cover CCTV under AMC?',
        a: 'Yes, CCTV maintenance—including quarterly lens cleaning and NVR audits—can be bundled into your AMC.',
      },
    ],
  },
  {
    slug: 'software-development',
    path: '/services/software-development',
    name: 'Custom Software Development',
    shortBenefit:
      'Tailored Desktop, Mobile, Web portals, and Industrial Smart TV KPI dashboards.',
    heroValueProp:
      'Purpose-built software that digitizes gate-pass workflows, QC logs, and shop-floor KPIs—without bloated enterprise licensing.',
    whoItsFor:
      'Plants replacing paper registers or Excel sheets with reliable internal web apps, mobile apps, and live production TV dashboards.',
    included: [
      'Custom web applications & internal plant portals (React, TypeScript, Node)',
      'Android/iOS mobile apps for field engineers, dispatch & gate security',
      'Desktop utilities & Tally/SQL data sync connectors',
      'Industrial Smart TV live production, OEE & shift KPI dashboards',
      'Visitor management & material gate-pass systems',
      'Corporate B2B websites & vendor/dealer portals',
      'UI/UX design, role-based access control & audit logs',
      'Post-launch maintenance, backups & feature SLA',
    ],
    excluded: [
      'Third-party cloud hosting fees (AWS/Render/VPS billed at actuals)',
      'Core SAP/Oracle ERP source-code modifications',
    ],
    process: [
      { step: '01', title: 'Workflow Discovery', desc: 'Shadow your floor/office team to map exact inputs and reports.' },
      { step: '02', title: 'Prototype & Scope', desc: 'Deliver clickable UI mockups and fixed-milestone timeline.' },
      { step: '03', title: 'Agile Build & UAT', desc: 'Weekly demos and user acceptance testing with your plant team.' },
      { step: '04', title: 'Deploy & Support', desc: 'On-prem or cloud deployment with training and ongoing AMC.' },
    ],
    brands: ['React & TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Android / Flutter'],
    pricing: 'Corporate B2B websites from ₹35,000; custom plant portals & TV KPI dashboards from ₹75,000.',
    caseStudySlug: 'kaveri-precision-wifi-kpi',
    caseStudyTeaser:
      'Built live shop-floor Smart TV KPI dashboards integrated with warehouse Wi-Fi for real-time shift visibility.',
    faqs: [
      {
        q: 'Can you integrate with our existing Tally or SQL database?',
        a: 'Yes, we build read/sync connectors so your dashboards pull live dispatch and inventory numbers.',
      },
      {
        q: 'Can the software run on our local plant server without internet?',
        a: 'Yes, we can deploy web and TV dashboard apps entirely on your local LAN/intranet server.',
      },
      {
        q: 'Do we own the source code?',
        a: 'Yes, upon final milestone completion, full source code and documentation are handed over to you.',
      },
      {
        q: 'How long does a typical gate-pass or KPI dashboard take?',
        a: 'Most focused plant applications go live in 3 to 6 weeks.',
      },
      {
        q: 'Do you provide ongoing support after launch?',
        a: 'Yes, we offer annual software maintenance for updates, backups, and new report requests.',
      },
    ],
  },
  {
    slug: 'amc',
    path: '/services/amc',
    name: 'Annual Maintenance Contracts (AMC)',
    shortBenefit:
      'Predictable annual IT budgeting with 2-hour on-site SLA, preventive audits, and standby hardware.',
    heroValueProp:
      'Comprehensive and Non-Comprehensive AMC plans engineered for 24/7 manufacturing plants in Dadra & Nagar Haveli.',
    whoItsFor:
      'Manufacturing units, warehouses, and corporate offices with 15 to 500+ IT assets seeking guaranteed uptime and fixed annual costs.',
    included: [
      'Unlimited on-site & remote support visits across DNH estates',
      'Guaranteed 2-hour on-site SLA (Comprehensive) / 4-hour (Non-Comprehensive)',
      '15-minute remote screen triage for urgent shift issues',
      'Quarterly preventive maintenance, internal dusting & thermal checks',
      'Standby loaner PCs/printers during workshop repairs',
      'OS patching, antivirus health checks & Tally backup verification',
      'Spare parts & component replacement (Comprehensive plan)',
      'Dedicated account engineer & monthly ticket/uptime report',
    ],
    excluded: [
      'Consumables such as printer toners, ribbons, and external UPS batteries',
      'Physical breakage, liquid spill, or electrical surge without UPS',
      'New major infrastructure cabling projects (quoted separately at AMC partner rates)',
    ],
    process: [
      { step: '01', title: 'Free Plant Audit', desc: 'Tag every PC, server, switch, and printer on site.' },
      { step: '02', title: 'Plan Selection', desc: 'Choose Comprehensive (parts included) or Non-Comprehensive.' },
      { step: '03', title: 'Baseline Hardening', desc: 'Clean systems, verify backups, and activate helpdesk.' },
      { step: '04', title: '2-Hr SLA Support', desc: 'Proactive quarterly visits + rapid breakdown dispatch.' },
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'Cisco', 'MikroTik', 'Hikvision'],
    pricing: 'Non-Comprehensive AMC starts from ₹2,400/device/year; Comprehensive AMC starts from ₹4,200/device/year.',
    caseStudySlug: 'apex-polyfilms-amc-rollout',
    caseStudyTeaser:
      'Eliminated shift delays across 45+ endpoints with Comprehensive AMC and 2-hour on-site SLA.',
    faqs: [
      {
        q: 'What is the difference between Comprehensive and Non-Comprehensive AMC?',
        a: 'Comprehensive includes all spare parts (RAM, SSD, SMPS, motherboard) and labor under one fixed fee. Non-Comprehensive covers unlimited labor and preventive visits, with parts billed at actuals.',
      },
      {
        q: 'What happens if you miss the 2-hour on-site SLA?',
        a: 'Under our SLA Guarantee, any missed 2-hour critical response results in a service credit on your next billing cycle.',
      },
      {
        q: 'Do you cover mixed hardware brands (Dell, HP, assembled PCs)?',
        a: 'Yes, we audit and cover mixed fleets under a single unified contract.',
      },
      {
        q: 'Are servers, switches, and CCTV NVRs included?',
        a: 'Yes, we include workstations, servers, managed switches, firewalls, and NVR/CCTV systems in the asset schedule.',
      },
      {
        q: 'How do we raise a support ticket?',
        a: 'Via our dedicated WhatsApp/phone SLA desk or email—triaged within 15 minutes.',
      },
      {
        q: 'Can we start with a 3-month pilot before signing an annual contract?',
        a: 'Yes, we offer a 90-day onboarding pilot for plants with 25+ devices.',
      },
      {
        q: 'Do you provide standby hardware if a PC needs workshop repair?',
        a: 'Yes, we bring a pre-configured loaner unit so your operator can keep working.',
      },
      {
        q: 'Which industrial areas do you cover?',
        a: 'Silvassa, Amli, Masat, Dadra, Khanvel, Rakholi, and Vapi GIDC.',
      },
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
