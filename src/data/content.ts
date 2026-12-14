export type ServiceCategoryId =
  | 'hardware'
  | 'infrastructure'
  | 'software'
  | 'support';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: ServiceCategoryId;
  details: string;
  deliverables: string[];
  sla: string;
  idealFor: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  accent: 'cyan' | 'purple';
}

export interface AmcPlan {
  id: 'comprehensive' | 'non-comprehensive';
  name: string;
  tagline: string;
  slaResponse: string;
  bestFor: string;
  accent: 'cyan' | 'purple';
  features: {
    label: string;
    included: boolean;
  }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  metric: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
}

export interface CaseStudyItem {
  id: string;
  metric: string;
  title: string;
  client: string;
  summary: string;
}

export interface EngineerProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  experience: string;
  initials: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  detail: string;
}

export const CLIENT_LOGOS: string[] = [
  'Apex Polyfilms',
  'Kaveri Precision',
  'Daman & Silvassa Engg.',
  'Vapi-Silvassa Logistics',
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    metric: '64 Cameras • 48 Hours',
    title: 'Weekend CCTV & Fiber Grid Overhaul with Zero Production Pause',
    client: 'Daman & Silvassa Engineering, Dadra',
    summary:
      'Replaced legacy coax feeds with 64 IP weatherproof cameras, dual NVR redundancy, and fiber backbone over a single weekend.',
  },
  {
    id: 'cs-2',
    metric: '99.6% Uptime • 2-Hr SLA',
    title: 'Comprehensive AMC for 45+ Shop-Floor & Dispatch Terminals',
    client: 'Apex Polyfilms Pvt. Ltd., Masat',
    summary:
      'Standardized workstation imaging, automated Tally/ERP backups, and deployed standby loaner units to eliminate shift delays.',
  },
  {
    id: 'cs-3',
    metric: '100% Wi-Fi Coverage',
    title: 'Dead-Zone-Free Warehouse Wi-Fi & Live TV KPI Dashboards',
    client: 'Kaveri Precision Components, Amli',
    summary:
      'Engineered high-density industrial access points across 3 bays and built custom shop-floor TV production trackers.',
  },
];

export const TEAM_ENGINEERS: EngineerProfile[] = [
  {
    id: 'eng-1',
    name: 'Rohan Desai',
    role: 'Lead Network & Infrastructure Architect',
    credentials: 'CCNA, MikroTik MTCNA, Fiber & VLAN Specialist',
    experience: '11 Years Experience',
    initials: 'RD',
  },
  {
    id: 'eng-2',
    name: 'Amit Chauhan',
    role: 'Senior Hardware & AMC Operations Lead',
    credentials: 'CompTIA A+, Dell & HP Certified Technician',
    experience: '9 Years Experience',
    initials: 'AC',
  },
  {
    id: 'eng-3',
    name: 'Priya Nair',
    role: 'Industrial Software & ERP Systems Lead',
    credentials: 'Full-Stack & Tally/SQL Integration Specialist',
    experience: '8 Years Experience',
    initials: 'PN',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'iso', name: 'ISO/IEC 27001 Aligned', detail: 'Information Security & Backup Standards' },
  { id: 'dell', name: 'Dell & HP Partner', detail: 'Authorized Enterprise Hardware & Spares' },
  { id: 'hikvision', name: 'Hikvision Certified', detail: 'Industrial IP Surveillance & NVR' },
  { id: 'mikrotik', name: 'Cisco & MikroTik', detail: 'Core Switching, VLAN & Firewall' },
];

export const TRUST_BADGES: string[] = [
  'DNH Industrial Belt Specialist',
  '2-Hour On-Site SLA',
  '12+ Years in Silvassa & Vapi',
  'Zero-Downtime Plant IT',
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'hardware', label: 'Hardware & Devices', accent: 'cyan' },
  { id: 'infrastructure', label: 'Infrastructure & Security', accent: 'purple' },
  { id: 'software', label: 'Software & Development', accent: 'cyan' },
  { id: 'support', label: 'Support & Contracts', accent: 'purple' },
];

export const SERVICES: ServiceItem[] = [
  // 1. Hardware & Devices
  {
    id: 'computer-sales-service',
    title: 'Computer Sales & Service',
    description: 'Enterprise-grade workstations, servers, and rapid component-level diagnostics.',
    iconName: 'Monitor',
    category: 'hardware',
    details: 'Authorized procurement, custom industrial builds, and warranty-backed repairs for plant floors and offices.',
    deliverables: [
      'Authorized Dell, HP, Lenovo & custom workstation procurement',
      'Component-level motherboard, SMPS & storage diagnostics',
      'Pre-configured OS imaging & domain/workgroup setup',
      'On-site warranty coordination & standby unit support',
    ],
    sla: 'Same-Day Diagnostics / 24-Hr Replacement',
    idealFor: 'Manufacturing offices, QA labs, and plant control desks.',
  },
  {
    id: 'desktop-laptop',
    title: 'Desktop & Laptop',
    description: 'Fleet deployment, SSD/RAM upgrades, and ruggedized shop-floor terminals.',
    iconName: 'Laptop',
    category: 'hardware',
    details: 'Standardized imaging, asset tagging, and fast turnaround servicing for Dell, HP, Lenovo, and custom rigs.',
    deliverables: [
      'NVMe SSD & RAM performance upgrades',
      'Thermal paste, fan & hinge/keyboard replacements',
      'Ruggedized shop-floor terminal deployment',
      'Asset tagging & lifecycle health reporting',
    ],
    sla: '4-Hour Pickup & 24-Hr Turnaround',
    idealFor: 'Plant engineers, dispatch teams, and corporate staff.',
  },
  {
    id: 'peripherals-accessories',
    title: 'Peripherals & Accessories',
    description: 'Barcode scanners, thermal printers, UPS units, and industrial input gear.',
    iconName: 'Keyboard',
    category: 'hardware',
    details: 'Reliable sourcing and replacement of production-line peripherals, KVMs, docks, and surge protection.',
    deliverables: [
      'Industrial barcode scanners & thermal label printers',
      'Online/Line-interactive UPS & surge protection',
      'KVM switches, USB-C docks & dual-monitor mounts',
      'Bulk spares stocking for zero-wait swaps',
    ],
    sla: 'Same-Day Stock Dispatch Across DNH',
    idealFor: 'Packaging lines, warehouse gates, and billing counters.',
  },
  {
    id: 'printer-toner-support',
    title: 'Printer Toner Support',
    description: 'Managed print fleets, OEM/compatible toners, and preventive drum servicing.',
    iconName: 'Printer',
    category: 'hardware',
    details: 'Scheduled toner replenishment and on-site fuser/roller maintenance for high-volume dispatch desks.',
    deliverables: [
      'OEM & high-yield compatible toner cartridges',
      'Fuser assembly, pickup roller & drum servicing',
      'Network/shared printer queue troubleshooting',
      'Monthly page-volume & consumable tracking',
    ],
    sla: '2-Hour On-Site Printer Support',
    idealFor: 'Dispatch, accounts, and excise/GST documentation desks.',
  },

  // 2. Infrastructure & Security
  {
    id: 'networking-wifi-setup',
    title: 'Networking & WiFi Setup',
    description: 'Structured Cat6/fiber cabling, VLANs, and seamless multi-bay industrial WiFi.',
    iconName: 'Network',
    category: 'infrastructure',
    details: 'Redundant core switching, firewall hardening, and dead-zone-free coverage across warehouses and plants.',
    deliverables: [
      'Structured Cat6/Cat6A & fiber optic backbone cabling',
      'VLAN segmentation for OT, CCTV, and office WiFi',
      'Enterprise firewall, VPN & dual-WAN failover setup',
      'Heatmap-verified industrial WiFi access points',
    ],
    sla: '2-Hour Critical Network Recovery',
    idealFor: 'Multi-shed plants, warehouses, and admin blocks.',
  },
  {
    id: 'cctv-installation-maintenance',
    title: 'CCTV Installation & Maintenance',
    description: 'HD/IP perimeter surveillance, NVR health checks, and remote mobile viewing.',
    iconName: 'Camera',
    category: 'infrastructure',
    details: '24/7 shop-floor and gate monitoring with weatherproof cameras, night vision, and 90-day retention.',
    deliverables: [
      'IP/HD weatherproof bullet & dome camera installation',
      'NVR/DVR configuration with 30–90 day retention',
      'Mobile & central control-room live viewing',
      'Quarterly lens cleaning & HDD health audits',
    ],
    sla: '4-Hour Camera/NVR Fault Resolution',
    idealFor: 'Plant perimeters, loading bays, and production floors.',
  },
  {
    id: 'data-backup-recovery',
    title: 'Data Backup & Recovery',
    description: 'Automated 3-2-1 backups, NAS replication, and ransomware recovery drills.',
    iconName: 'DatabaseBackup',
    category: 'infrastructure',
    details: 'Protect Tally, ERP, and CAD/CAM files with encrypted local NAS + off-site cloud snapshots.',
    deliverables: [
      'Automated 3-2-1 backup architecture (NAS + Cloud)',
      'Tally Prime, ERP & SQL database scheduled snapshots',
      'Ransomware-immutable backup vaults',
      'Quarterly restore-drill verification',
    ],
    sla: '1-Hour Priority Data Recovery',
    idealFor: 'Finance, ERP servers, and R&D/CAD departments.',
  },

  // 3. Software & Development
  {
    id: 'software-installation',
    title: 'Software Installation',
    description: 'OS licensing, ERP/Tally rollouts, antivirus, and compliance patching.',
    iconName: 'PackageCheck',
    category: 'software',
    details: 'Clean, licensed deployments of Windows, Office 365, endpoint security, and industrial utility suites.',
    deliverables: [
      'Genuine Windows, Microsoft 365 & Antivirus licensing',
      'Tally, ERP client & SCADA utility rollouts',
      'Automated OS & security patch management',
      'License compliance & renewal tracking',
    ],
    sla: '15-Min Remote Deployment Support',
    idealFor: 'New plant setups and audit-ready IT teams.',
  },
  {
    id: 'software-development',
    title: 'Software Development',
    description: 'Custom Desktop, Mobile, Website, and Industrial TV dashboard applications.',
    iconName: 'Code2',
    category: 'software',
    details: 'Tailored production trackers, visitor/gate-pass apps, corporate portals, and live shop-floor TV KPIs.',
    deliverables: [
      'Desktop & web applications (React, .NET, Node)',
      'Android/iOS mobile apps for field & gate operations',
      'Corporate websites & vendor portals',
      'Industrial Smart TV live production & KPI dashboards',
    ],
    sla: 'Dedicated Sprint & Post-Launch AMC',
    idealFor: 'Plants digitizing gate-pass, QC, or shop-floor KPIs.',
  },

  // 4. Support & Contracts
  {
    id: 'it-support',
    title: 'IT Support (On-site / Remote)',
    description: 'Dual-mode helpdesk resolving L1–L3 tickets before production slows down.',
    iconName: 'Headset',
    category: 'support',
    details: 'Instant remote screen triage paired with dedicated field engineers across Silvassa, Dadra, and Khanvel.',
    deliverables: [
      '15-minute remote L1/L2 ticket resolution',
      '2-hour on-site engineer dispatch in DNH',
      'OS, email, printer & network troubleshooting',
      'Monthly ticket & uptime summary reports',
    ],
    sla: '15-Min Remote / 2-Hr On-Site',
    idealFor: 'Plants needing fast, reliable daily IT helpdesk.',
  },
  {
    id: 'amc',
    title: 'Annual Maintenance Contract (AMC)',
    description: 'Predictable IT budgeting with scheduled preventive audits and priority SLAs.',
    iconName: 'ShieldCheck',
    category: 'support',
    details: 'Comprehensive and Non-Comprehensive plans engineered for 24x7 manufacturing environments.',
    deliverables: [
      'Comprehensive (parts + labor) or Non-Comprehensive plans',
      'Quarterly preventive maintenance & internal dusting',
      'Standby loaner hardware during repairs',
      'Fixed annual budgeting with priority SLA',
    ],
    sla: '2-Hr Comprehensive / 4-Hr Non-Comp',
    idealFor: '24/7 manufacturing units & multi-shift plants.',
  },
  {
    id: 'doorstep-service',
    title: 'Doorstep Service',
    description: 'Same-day pickup, on-desk repair, and loaner hardware for zero workflow pause.',
    iconName: 'Truck',
    category: 'support',
    details: 'Rapid dispatch across DNH industrial estates so your team never wastes hours hauling hardware.',
    deliverables: [
      'Same-day engineer visit at your factory or office',
      'On-desk diagnostics & minor component swaps',
      'Secure pickup & drop for workshop-level repairs',
      'Loaner unit provided for critical desks',
    ],
    sla: 'Same-Day Doorstep Visit in DNH',
    idealFor: 'Busy plant managers & remote industrial estates.',
  },
  {
    id: 'institutional-office-it',
    title: 'Institutional & Office IT Support',
    description: 'Turnkey IT management for corporate offices, labs, schools, and admin blocks.',
    iconName: 'Building2',
    category: 'support',
    details: 'End-to-end management of conference AV, biometric attendance, shared printers, and Wi-Fi.',
    deliverables: [
      'Biometric attendance & access control integration',
      'Conference room AV, projectors & video conferencing',
      'Campus-wide Wi-Fi & shared print management',
      'Dedicated scheduled on-site IT coordinator',
    ],
    sla: '2-Hr On-Site Institutional SLA',
    idealFor: 'Corporate offices, labs, schools, and admin blocks.',
  },
];

export const AMC_PLANS: Record<'comprehensive' | 'non-comprehensive', AmcPlan> = {
  comprehensive: {
    id: 'comprehensive',
    name: 'Comprehensive AMC',
    tagline: 'All-inclusive hardware, parts, and priority engineering under one fixed annual fee.',
    slaResponse: '2 Hours On-Site / 15 Mins Remote',
    bestFor: '24/7 manufacturing plants & multi-shift operations that cannot afford surprise capex or downtime.',
    accent: 'cyan',
    features: [
      { label: 'Unlimited On-Site & Remote Support Visits', included: true },
      { label: 'Spare Parts & Component Replacement Included', included: true },
      { label: 'Quarterly Preventive Maintenance & Dusting', included: true },
      { label: 'Standby Loaner Hardware During Repairs', included: true },
      { label: 'Priority 2-Hour SLA Across DNH Estates', included: true },
      { label: 'Consumables (Toners / External Batteries)', included: false },
    ],
  },
  'non-comprehensive': {
    id: 'non-comprehensive',
    name: 'Non-Comprehensive AMC',
    tagline: 'Dedicated preventive maintenance and expert labor, with parts billed transparently as needed.',
    slaResponse: '4 Hours On-Site / 30 Mins Remote',
    bestFor: 'Growing offices, warehouses, and plants with newer in-warranty hardware fleets.',
    accent: 'purple',
    features: [
      { label: 'Unlimited On-Site & Remote Support Visits', included: true },
      { label: 'Spare Parts & Component Replacement Included', included: false },
      { label: 'Quarterly Preventive Maintenance & Dusting', included: true },
      { label: 'Standby Loaner Hardware During Repairs', included: true },
      { label: 'Standard 4-Hour SLA Across DNH Estates', included: true },
      { label: 'Consumables (Toners / External Batteries)', included: false },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description: 'On-site audit of your plant network, endpoints, CCTV, and single points of failure.',
    metric: '24–48 Hr Audit',
  },
  {
    step: '02',
    title: 'Proposal',
    description: 'Transparent BOM, SLA matrix, and Comprehensive vs Non-Comprehensive AMC options.',
    metric: 'Fixed-Cost Clarity',
  },
  {
    step: '03',
    title: 'Onboarding',
    description: 'Asset tagging, backup hardening, network labeling, and helpdesk activation.',
    metric: 'Zero Disruption',
  },
  {
    step: '04',
    title: 'Ongoing Support',
    description: 'Proactive monitoring, quarterly preventive visits, and 2-hour on-site dispatch.',
    metric: '99.4% Uptime',
  },
];

export const STATS: StatItem[] = [
  {
    id: 'devices',
    label: 'Devices Managed',
    value: 3400,
    suffix: '+',
    detail: 'Workstations, servers, and shop-floor terminals across DNH',
  },
  {
    id: 'experience',
    label: 'Years of Experience',
    value: 12,
    suffix: '+',
    detail: 'Serving Silvassa, Dadra, Masat, and Khanvel industrial belts',
  },
  {
    id: 'retention',
    label: 'Client Retention',
    value: 97,
    suffix: '%',
    detail: 'Long-term AMC partnerships with leading manufacturing units',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our packaging line servers and 45+ office terminals run without hiccups. Their 2-hour on-site SLA in Silvassa has saved us multiple shifts.',
    author: 'Rajesh Patel',
    role: 'Plant Head',
    company: 'Apex Polyfilms Pvt. Ltd.',
    location: 'Masat Industrial Estate, DNH',
  },
  {
    id: 't2',
    quote:
      'They overhauled our entire warehouse WiFi and 64-camera CCTV grid over a single weekend with zero production downtime.',
    author: 'Neha Deshmukh',
    role: 'IT & Operations Manager',
    company: 'Daman & Silvassa Engineering',
    location: 'Dadra, DNH',
  },
  {
    id: 't3',
    quote:
      'From Tally backup automation to custom TV production dashboards, having one reliable partner for hardware and software is a game changer.',
    author: 'Vikram Mehta',
    role: 'Director',
    company: 'Kaveri Precision Components',
    location: 'Amli, Silvassa',
  },
  {
    id: 't4',
    quote:
      'Comprehensive AMC took away all our unpredictable repair bills. Their doorstep loaner policy keeps our dispatch team moving.',
    author: 'Sandeep Kulkarni',
    role: 'Admin Lead',
    company: 'Vapi-Silvassa Logistics Hub',
    location: 'Khanvel Road, DNH',
  },
];
