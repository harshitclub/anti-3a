export interface IndustryChallenge {
  title: string;
  description: string;
}

export interface IndustrySolution {
  title: string;
  description: string;
}

export interface SampleModule {
  code: string;
  title: string;
  seatTime: string;
  format: string;
  description: string;
}

export interface CaseSnapshot {
  metric: string;
  metricLabel: string;
  clientProfile: string;
  outcome: string;
}

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface RecommendedService {
  title: string;
  slug: string;
}

export interface IndustryItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: "Financial & Corporate" | "Life Sciences & Healthcare" | "Industrial & Technical" | "Public & Strategic";
  tagline: string;
  shortDescription: string;
  heroSubtitle: string;
  keyChallenges: string[];
  detailedChallenges: IndustryChallenge[];
  tailoredSolutions: string[];
  detailedSolutions: IndustrySolution[];
  complianceStandards: string[];
  sampleModules: string[];
  detailedModules: SampleModule[];
  caseSnapshot: CaseSnapshot;
  recommendedServices: RecommendedService[];
  faqs: IndustryFaq[];
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 1,
    slug: "bfsi",
    title: "Banking, Financial Services & Insurance (BFSI)",
    shortTitle: "BFSI",
    category: "Financial & Corporate",
    tagline: "High-security digital learning for complex financial ecosystems.",
    shortDescription: "Empowering banks, fintechs, and insurance firms with audit-ready regulatory compliance, core banking software simulations, and customer service excellence.",
    heroSubtitle: "Transforming regulatory compliance, branch teller systems training, and risk mitigation across retail banking, capital markets, and insurance providers.",
    keyChallenges: [
      "Rapidly changing compliance mandates (AML, KYC, data privacy)",
      "Core banking and teller software migration hurdles",
      "High fraud and cybersecurity vulnerability risks",
      "Dispersed branch network training logistics"
    ],
    detailedChallenges: [
      {
        title: "Dynamic Regulatory Exposure & Multi-Jurisdictional Audits",
        description: "Financial institutions face continuous revisions in Anti-Money Laundering (AML), Combating Financing of Terrorism (CFT), and RBI/SEBI/FINRA mandates. Outdated annual slide-decks result in poor audit defensibility and non-compliance penalties."
      },
      {
        title: "Core Banking System (CBS) Migration Friction",
        description: "Deploying enterprise software like Finacle, Temenos, or Flexcube across thousands of branch tellers causes transaction delays, input errors, and customer friction without risk-free sandboxed practice."
      },
      {
        title: "Dispersed Branch Network Knowledge Discrepancies",
        description: "Scaling standardized retail asset, liability, and wealth management product training across 3,000+ geographically dispersed branches leads to inconsistent customer advice and slow time-to-market."
      },
      {
        title: "Sophisticated Social Engineering & Financial Cybercrime",
        description: "Financial frontline workers are prime targets for phishing, business email compromise, and credential harvesting that bypass traditional technical firewalls."
      }
    ],
    tailoredSolutions: [
      "Branch banking teller software sandbox simulations",
      "Gamified AML / Anti-Fraud detection scenarios",
      "Microlearning on wealth products and insurance underwriting",
      "Audit-ready LMS tracking with verifiable digital certification"
    ],
    detailedSolutions: [
      {
        title: "High-Fidelity Core Banking Software Simulators",
        description: "Interactive 'Show-Me, Try-Me, Test-Me' software sandboxes simulating CBS transaction processing, teller cash management, and KYC verification without risking production databases."
      },
      {
        title: "Branching Scenario-Based AML & Fraud Detection",
        description: "Case-based branching micro-modules challenging tellers and relationship managers to flag suspicious transaction patterns, shell company disclosures, and Politically Exposed Persons (PEPs)."
      },
      {
        title: "Mobile Microlearning for Distributed Sales Forces",
        description: "3-minute mobile-optimized product modules providing instant updates on interest rates, term insurance riders, and loan origination guidelines with offline sync."
      },
      {
        title: "Audit-Grade SCORM 2004 Tracking & Verifiable Credentials",
        description: "Granular SCORM 2004 4th Edition and xAPI instrumentation reporting question-level interaction latency, timestamps, and cryptographically verifiable digital certificates for regulatory inspections."
      }
    ],
    complianceStandards: ["PMLA / AML & CFT", "RBI Master Directions (KYC)", "SEBI PIT & Investor Norms", "DPDP Act, 2023 & GDPR", "PCI-DSS Level 1"],
    sampleModules: [
      "Anti-Money Laundering (AML) & Suspicious Activity Detection",
      "Core Banking Platform Navigation & Transaction Entry",
      "Cybersecurity Awareness for Financial Institutions",
      "Customer Due Diligence & Digital KYC Onboarding"
    ],
    detailedModules: [
      {
        code: "BFSI-101",
        title: "Anti-Money Laundering (AML) & Trade-Based Money Laundering",
        seatTime: "25 Mins",
        format: "Interactive Scenario + xAPI",
        description: "Immersive investigation simulation where learners identify illicit money flows, structuring patterns, and report SARs according to current regulatory standards."
      },
      {
        code: "BFSI-102",
        title: "Core Banking Teller & Cash Operations Sandbox",
        seatTime: "40 Mins",
        format: "Software Simulation (3-Mode)",
        description: "Guided and unguided practice covering cash deposits, cheque clearings, demand drafts, and RTGS/NEFT transaction entries with immediate error diagnostics."
      },
      {
        code: "BFSI-103",
        title: "Digital Data Protection & Customer PII Safeguards",
        seatTime: "15 Mins",
        format: "Mobile Microlearning",
        description: "Compliance micro-module covering handling customer financial records, preventing shoulder surfing, and adhering to the Digital Personal Data Protection (DPDP) Act."
      },
      {
        code: "BFSI-104",
        title: "Insurance Underwriting Protocols & Claims De-escalation",
        seatTime: "30 Mins",
        format: "Branching Audio-Visual Case",
        description: "Realistic customer dispute scenarios enabling claims assessors to balance strict fraud verification with empathetic policyholder communication."
      }
    ],
    caseSnapshot: {
      metric: "99.2%",
      metricLabel: "Audit Compliance Attained",
      clientProfile: "Tier-1 Private Commercial Bank (14,000+ Branch Personnel)",
      outcome: "Eliminated CBS transaction errors by 64% during a nationwide core banking migration, cutting branch onboarding time from 18 days to 5 days."
    },
    recommendedServices: [
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "SCORM & xAPI Content Development", slug: "scorm-xapi-content-development" },
      { title: "Scenario-Based Learning", slug: "scenario-based-learning" },
      { title: "Microlearning Solutions", slug: "microlearning-solutions" }
    ],
    faqs: [
      {
        question: "Can your banking simulations run entirely within our secure on-premise LMS without internet access?",
        answer: "Yes. All our financial courseware packages are self-contained SCORM 1.2 or SCORM 2004 4th Edition zip packages that run securely within your internal intranet or air-gapped LMS environment without external cloud dependencies."
      },
      {
        question: "How do you handle confidential banking screenshots or proprietary teller workflows?",
        answer: "We sign bilateral NDAs before scoping. Our instructional designers either work in air-gapped sandboxes with dummy client data or use vector-based synthetic UI recreations that mirror your proprietary software workflows 1:1."
      },
      {
        question: "How do you ensure audit readiness for regulatory inspections like RBI or FINRA?",
        answer: "Every module includes mandatory assessment gates, randomized question banks, strict non-skippable audio/animation controls, and question-level response telemetry exported directly to your LMS compliance records."
      }
    ]
  },
  {
    id: 2,
    slug: "pharma-healthcare",
    title: "Pharma & Healthcare",
    shortTitle: "Pharma & Healthcare",
    category: "Life Sciences & Healthcare",
    tagline: "GxP-compliant digital training for life sciences and clinical operations.",
    shortDescription: "Delivering strictly validated digital learning modules for pharmaceuticals, biotechnology, medical devices, and hospital healthcare networks.",
    heroSubtitle: "Empowering pharmaceutical manufacturers, biotechs, clinical research organizations, and hospital networks with FDA 21 CFR Part 11 and cGMP-validated learning systems.",
    keyChallenges: [
      "Stringent GxP / GMP manufacturing compliance requirements",
      "Rapid product portfolio updates for medical representatives (MRs)",
      "Strict clinical protocols and patient safety standards",
      "Rigorous regulatory inspection audits"
    ],
    detailedChallenges: [
      {
        title: "Cleanroom Human Error & Sterile Contamination Risks",
        description: "Contamination in Grade A/B cleanrooms represents multi-million-dollar batch losses. Theoretical SOP reading fails to instill rigorous aseptic behavior or correct gowning technique."
      },
      {
        title: "FDA 21 CFR Part 11 Electronic Validation Standards",
        description: "Life sciences training records are subject to strict electronic signature, audit trail, and computerized system validation (CSV) scrutiny during FDA and EU GMP audits."
      },
      {
        title: "Medical Science Communication & Product Launch Speed",
        description: "Medical representatives (MRs) must master complex pharmacological mechanisms of action (MoA), clinical trials data, and adverse event reporting under aggressive launch deadlines."
      },
      {
        title: "Hospital Clinical Staff Burnout & High Turnover",
        description: "Nurses and clinical caregivers cannot leave patient floors for multi-hour lectures; they need bite-sized, just-in-time clinical protocol reminders."
      }
    ],
    tailoredSolutions: [
      "Interactive cleanroom SOP walkthroughs with validation checks",
      "Medical product mechanism-of-action (MoA) 3D animations",
      "Medical rep mobile learning with interactive doctor conversation branching",
      "Hospital patient de-escalation and safety interactive modules"
    ],
    detailedSolutions: [
      {
        title: "3D Cleanroom SOP & Virtual Gowning Simulators",
        description: "Step-by-step virtual walkthroughs simulating Grade A/B/C cleanroom entry, airlock transition, particulate control, and aseptic laminar air flow workstation protocols."
      },
      {
        title: "21 CFR Part 11 Audit-Ready LMS Packages",
        description: "Courseware engineered with immutable completion logic, user identity verification prompts, strict question timers, and timestamped audit logs."
      },
      {
        title: "Interactive MoA Animations & Doctor Detailing Practice",
        description: "High-resolution 3D anatomical animations showing cellular mechanisms of action, paired with branching doctor conversation simulations for sales reps."
      },
      {
        title: "Clinical Protocol Microlearning & Emergency Checklists",
        description: "Mobile-first bedside microlearning covering medication administration rights, needle-stick prevention, and crash cart verification."
      }
    ],
    complianceStandards: ["cGMP / EU GMP Annex 1", "US FDA 21 CFR Part 11", "ALCOA+ Data Integrity", "HIPAA Patient Privacy", "ISO 13485 (Medical Devices)"],
    sampleModules: [
      "Good Manufacturing Practices (GMP) in Cleanroom Operations",
      "Medical Device Quality Management & Sterilization SOPs",
      "Pharmacovigilance & Adverse Event Reporting",
      "Healthcare Workplace Safety & Infection Control Protocols"
    ],
    detailedModules: [
      {
        code: "PHARM-201",
        title: "Aseptic Technique & Cleanroom Gowning Procedure",
        seatTime: "30 Mins",
        format: "3D Visual Simulation",
        description: "Virtual step-by-step gowning and gloving sequence where errors immediately trigger bio-burden contamination feedback and corrective remediations."
      },
      {
        code: "PHARM-202",
        title: "Data Integrity & Good Documentation Practices (GDP)",
        seatTime: "20 Mins",
        format: "Interactive Case Study",
        description: "Hands-on analysis of batch manufacturing records (BMRs), electronic lab notebooks (ELNs), and ALCOA+ principles to prevent regulatory audit 483 citations."
      },
      {
        code: "PHARM-203",
        title: "Pharmacovigilance (PV) & Spontaneous Adverse Event Intake",
        seatTime: "25 Mins",
        format: "Branching Decision Tree",
        description: "Simulation for field medical teams and call centers to classify, document, and report drug safety incidents within mandatory 24-hour statutory windows."
      },
      {
        code: "PHARM-204",
        title: "Hospital Infection Prevention & Sharps Disposal Protocols",
        seatTime: "15 Mins",
        format: "Mobile Microlearning",
        description: "Rapid clinical guidance covering hand hygiene benchmarks, isolation precautions, and hazardous biological waste segregation."
      }
    ],
    caseSnapshot: {
      metric: "62%",
      metricLabel: "Fewer SOP Deviations in Cleanrooms",
      clientProfile: "Global Sterile Injectables Manufacturer (6 Production Facilities)",
      outcome: "Standardized GMP training for 3,800 cleanroom technicians, achieving 100% first-pass FDA and WHO pre-qualification inspection readiness."
    },
    recommendedServices: [
      { title: "Custom eLearning Development", slug: "custom-elearning-development" },
      { title: "Interactive Video & 2D/3D Animation", slug: "interactive-video-animation" },
      { title: "Mobile Learning (mLearning)", slug: "mobile-learning-solutions" },
      { title: "SCORM & xAPI Content Development", slug: "scorm-xapi-content-development" }
    ],
    faqs: [
      {
        question: "Do your life sciences modules comply with FDA 21 CFR Part 11 requirements?",
        answer: "Yes. Our instructional developers construct learning modules that interface seamlessly with validated 21 CFR Part 11 compliant LMS environments, supporting electronic signatures, re-authentication challenges, and immutable record retention."
      },
      {
        question: "Can you convert our existing paper SOPs and PDFs into interactive GxP modules?",
        answer: "Absolutely. We specialize in transforming dry 40-page standard operating procedure documents into visual, interactive SOP walkthroughs featuring knowledge checkpoints, visual diagrams, and scenario evaluations."
      },
      {
        question: "Do you have medical writers on staff for complex oncology or immunology topics?",
        answer: "Yes. Our team includes specialized life-science instructional designers and medical copy editors who interface directly with your Subject Matter Experts (SMEs) to translate clinical data into high-engagement digital modules."
      }
    ]
  },
  {
    id: 3,
    slug: "manufacturing-logistics",
    title: "Manufacturing & Logistics",
    shortTitle: "Manufacturing & Logistics",
    category: "Industrial & Technical",
    tagline: "Operational safety and supply chain excellence for frontline teams.",
    shortDescription: "Transforming factory floor training, equipment operations, and warehouse logistics through visual SOPs and 3D machinery simulations.",
    heroSubtitle: "Empowering discrete and process manufacturers, automotive plants, and logistics giants with high-impact frontline safety, machinery SOPs, and Lean Six Sigma enablement.",
    keyChallenges: [
      "High workplace safety risks on assembly and processing lines",
      "Frontline operator high turnover and language barriers",
      "Complex machinery operation and maintenance errors",
      "Supply chain and warehouse inventory throughput bottlenecks"
    ],
    detailedChallenges: [
      {
        title: "Lost-Time Injuries & Machine Guarding Incidents",
        description: "Heavy machinery, automated robotic arms, and high-voltage panels carry life-threatening operational hazards when operators bypass Lockout/Tagout (LOTO) protocols."
      },
      {
        title: "Frontline Turnover & Multilingual Regional Workforce",
        description: "Plant operators and warehouse pickers speak diverse regional languages with varying literacy levels, rendering text-dense manuals completely ineffective."
      },
      {
        title: "Costly Equipment Downtime & Preventive Maintenance Lapses",
        description: "Errors in CNC setup, hydraulic calibration, or conveyor lubrication cause catastrophic production halts and scrap rate spikes."
      },
      {
        title: "Warehouse Picking Errors & WMS Adoption Resistance",
        description: "Logistics fulfillment centers experience high shipment error rates when associates struggle with handheld RFID scanners and Warehouse Management Systems."
      }
    ],
    tailoredSolutions: [
      "3D machinery interactive safety simulations (Lockout/Tagout)",
      "Multilingual mobile microlearning with visual step-by-step guides",
      "Warehouse Management System (WMS) software simulations",
      "Lean Six Sigma process optimization digital modules"
    ],
    detailedSolutions: [
      {
        title: "Interactive 3D Machinery & LOTO Simulation Sandboxes",
        description: "Safe digital simulations where operators must physically locate energy isolation points, apply hasps and padlocks, and bleed residual pressure before maintenance."
      },
      {
        title: "Audio-Driven Multilingual Mobile Micro-Modules",
        description: "Visual, icon-driven 3-minute modules localized into regional languages (Hindi, Tamil, Marathi, Telugu, Spanish, Polish) with natural voiceover."
      },
      {
        title: "WMS & Handheld Scanner Software Emulators",
        description: "In-browser simulation of Zebra/Honeywell barcode scanners and SAP/Manhattan WMS interfaces to train warehouse pickers without tying up floor equipment."
      },
      {
        title: "5S & Kaizen Visual Inspection Walkthroughs",
        description: "Interactive 'Spot-the-Hazard' and 5S workplace audit exercises that build a relentless culture of shop floor continuous improvement."
      }
    ],
    complianceStandards: ["OSHA 29 CFR 1910.147 (LOTO)", "ISO 45001 (OH&S)", "IATF 16949 (Automotive QMS)", "ISO 9001:2015 QMS", "HAZMAT & FMEA Safety"],
    sampleModules: [
      "Lockout / Tagout (LOTO) & Machine Guarding Safety",
      "Warehouse Forklift Safety & Inventory Handling Protocols",
      "5S Methodology & Lean Shop Floor Best Practices",
      "Standard Operating Procedures for Automated Assembly Lines"
    ],
    detailedModules: [
      {
        code: "MFG-301",
        title: "Lockout / Tagout (LOTO) Zero-Energy State Verification",
        seatTime: "25 Mins",
        format: "3D Interactive Simulation",
        description: "Learners systematically isolate electrical, pneumatic, and hydraulic energy sources on industrial machinery with mandatory safety checks."
      },
      {
        code: "MFG-302",
        title: "Forklift Safety, Pedestrian Crossings & Load Balancing",
        seatTime: "20 Mins",
        format: "Interactive 2D Video + Hazard Hunt",
        description: "Frontline warehouse safety module highlighting blind spots, rack clearances, speed limits, and stable pallet stacking techniques."
      },
      {
        code: "MFG-303",
        title: "IATF 16949 Automotive Quality Inspection Protocols",
        seatTime: "30 Mins",
        format: "Interactive Visual SOP",
        description: "Guide to zero-defect assembly line verification, statistical process control (SPC) charts, and non-conforming part quarantine."
      },
      {
        code: "MFG-304",
        title: "Hazardous Chemical Handling & SDS Decryption",
        seatTime: "15 Mins",
        format: "Mobile Microlearning",
        description: "Fast-paced training on GHS pictograms, PPE selection, chemical spill containment, and emergency eye-wash station operation."
      }
    ],
    caseSnapshot: {
      metric: "41%",
      metricLabel: "Reduction in Plant Safety Incidents",
      clientProfile: "Tier-1 Automotive Component Manufacturer (8 Plant Locations)",
      outcome: "Trained 6,200 frontline operators in 5 languages using 3D LOTO simulations, achieving 3.2 million safe production hours with zero lost-time injuries."
    },
    recommendedServices: [
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "Interactive Video & 2D/3D Animation", slug: "interactive-video-animation" },
      { title: "Microlearning Solutions", slug: "microlearning-solutions" },
      { title: "Translation & Localization Services", slug: "translation-localization-services" }
    ],
    faqs: [
      {
        question: "Can factory workers access these courses on kiosks or shared tablets on the shop floor?",
        answer: "Yes. Our courses are fully responsive, touch-friendly, and optimized for rugged plant tablets, kiosks, and low-bandwidth shared workstations with individual operator login tracking."
      },
      {
        question: "How do you handle localization for regional factory workforces?",
        answer: "We support end-to-end localization into 40+ international and regional languages, including native dialect voiceovers, localized on-screen text, and culturally tailored iconography."
      },
      {
        question: "Can we track practical on-the-job training (OJT) checklists alongside digital modules?",
        answer: "Yes. Using xAPI (Experience API), plant supervisors can complete digital observation checklists on their smartphones that sync directly into the operator's central training record."
      }
    ]
  },
  {
    id: 4,
    slug: "retail-consumer-goods",
    title: "Retail & Consumer Goods",
    shortTitle: "Retail & FMCG",
    category: "Financial & Corporate",
    tagline: "Rapid frontline onboarding and store operations enablement.",
    shortDescription: "Equipping store associates, cashiers, and distribution teams with point-of-sale software simulations, customer experience scenarios, and visual merchandising guides.",
    heroSubtitle: "Powering hypermarket chains, specialty retail, QSR franchises, and FMCG brands with rapid store associate onboarding, POS mastery, and customer service brilliance.",
    keyChallenges: [
      "High seasonal frontline staff turnover and rapid hiring spikes",
      "POS terminal checkout mistakes and inventory shrinkage",
      "Inconsistent customer service and upselling skills",
      "Fast product catalog turnover in FMCG brands"
    ],
    detailedChallenges: [
      {
        title: "Festive Hiring Surges & 70%+ Annual Staff Turnover",
        description: "Retail brands hire thousands of temp staff before festive sales seasons. Traditional week-long classroom orientations are economically unviable and leave sales floors understaffed."
      },
      {
        title: "Cashier Ring Errors & Slow Checkout Bottlenecks",
        description: "Inexperienced cashiers cause long billing queues, barcode scanning mistakes, coupon redemption errors, and register reconciliation discrepancies."
      },
      {
        title: "Store Inventory Shrinkage & Loss Prevention",
        description: "Shoplifting, receiving dock theft, and improper damaged goods disposal lead to millions in annual inventory write-offs."
      },
      {
        title: "Planogram Non-Compliance & Visual Merchandising Drift",
        description: "FMCG promotional displays and store planograms fail to deliver ROI when store associates misplace hero SKU placements."
      }
    ],
    tailoredSolutions: [
      "Interactive Point-of-Sale (POS) terminal software simulators",
      "Bite-sized mobile product knowledge flashcards",
      "Branching retail customer service and conflict resolution scenarios",
      "Visual store merchandising and loss prevention guides"
    ],
    detailedSolutions: [
      {
        title: "Interactive POS Cashier Sandbox Simulators",
        description: "Complete virtual cash register simulators replicating barcode scans, discounts, split payments, loyalty redemptions, and returns without holding up real customers."
      },
      {
        title: "Mobile Microlearning & Gamified Product Flashcards",
        description: "Daily 2-minute product feature cards, selling point quizzes, and cross-selling battlecards delivered right to associates' smartphones."
      },
      {
        title: "Branching Customer Delight & De-escalation Scenarios",
        description: "Real-world customer interaction simulations helping associates practice handling irate shoppers, return disputes, and proactive customer assistance."
      },
      {
        title: "Visual Planogram & Merchandising Walkthroughs",
        description: "Interactive visual guides showing exact end-cap layouts, shelf stacking rules, promotional signage placement, and stock rotation."
      }
    ],
    complianceStandards: ["FSSAI FoSTaC Guidelines", "POSH Act, 2013", "PCI-DSS Terminal Security", "Consumer Protection Act", "Inventory & Loss Prevention"],
    sampleModules: [
      "POS Cashier Checkout & Billing Simulation",
      "Customer De-escalation & Difficult Situation Handling",
      "Visual Merchandising & Shelf Planogram Execution",
      "Store Inventory Management & Shrinkage Prevention"
    ],
    detailedModules: [
      {
        code: "RET-401",
        title: "POS Terminal Mastery: Billing, Returns & Exchange Scenarios",
        seatTime: "25 Mins",
        format: "Software Simulator Sandbox",
        description: "Step-by-step cashier training covering high-speed scanning, voiding items, gift card issuance, and end-of-shift cash drawer balancing."
      },
      {
        code: "RET-402",
        title: "Customer Engagement & Proactive Cross-Selling Techniques",
        seatTime: "15 Mins",
        format: "Branching Conversation Simulation",
        description: "Interactive customer scenarios that train associates to read buyer body language, recommend complementary items, and build customer loyalty."
      },
      {
        code: "RET-403",
        title: "Loss Prevention & Shoplifting Deterrence on the Sales Floor",
        seatTime: "15 Mins",
        format: "Interactive 2D Video",
        description: "Practical guide to identifying suspicious shopper behavior, managing fitting room tags, and executing customer-service based theft deterrence."
      },
      {
        code: "RET-404",
        title: "Food Safety, Cold Chain & Expiry Management for Grocery Retail",
        seatTime: "20 Mins",
        format: "Interactive Visual SOP",
        description: "Compliance module covering FIFO/FEFO stock rotation, temperature logging for refrigerated dairy/meat cases, and spoiled product disposal."
      }
    ],
    caseSnapshot: {
      metric: "4.5 Days",
      metricLabel: "Time-to-Floor Readiness (Down from 14 Days)",
      clientProfile: "National Retail Department Store Chain (120+ Outlets)",
      outcome: "Onboarded 2,400 seasonal store associates during Diwali festive rush, boosting cashier checkout speed by 28% and reducing billing errors by 52%."
    },
    recommendedServices: [
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "Mobile Learning (mLearning)", slug: "mobile-learning-solutions" },
      { title: "Gamified Learning & Serious Games", slug: "gamified-learning-serious-games" },
      { title: "Microlearning Solutions", slug: "microlearning-solutions" }
    ],
    faqs: [
      {
        question: "Can retail associates access courses on their personal smartphones without downloading large apps?",
        answer: "Yes. All our microlearning modules are lightweight, progressive web-friendly HTML5 packages that launch instantly in mobile browsers without requiring heavy third-party app downloads."
      },
      {
        question: "How quickly can you update product training modules when new merchandise launches?",
        answer: "Because we use modular authoring architectures, our rapid authoring team can update product specs, pricing, and visual assets within 48 to 72 hours across your entire store network."
      },
      {
        question: "Can we track completion metrics for franchise-owned stores?",
        answer: "Yes. Our multi-tenant LMS setups and xAPI LRS architectures allow central corporate L&D teams to track real-time completion rates per regional cluster, city, or individual franchise store."
      }
    ]
  },
  {
    id: 5,
    slug: "energy-utilities",
    title: "Energy & Utilities",
    shortTitle: "Energy & Utilities",
    category: "Industrial & Technical",
    tagline: "Mission-critical safety and operational training for high-risk assets.",
    shortDescription: "Delivering high-fidelity technical training, grid protocol walkthroughs, and safety compliance modules for power, oil & gas, renewables, and utility grids.",
    heroSubtitle: "Protecting frontline technicians and mission-critical infrastructure across power generation, transmission grids, renewable solar/wind assets, and oil & gas operations.",
    keyChallenges: [
      "High-risk operational environments with zero tolerance for error",
      "Remote field engineers working in off-grid or hazardous locations",
      "Transition toward renewable energy infrastructure and smart grids",
      "Strict environmental regulatory compliance and emergency protocols"
    ],
    detailedChallenges: [
      {
        title: "Arc Flash & High-Voltage Electrocution Catastrophes",
        description: "Substation switching errors and transformer maintenance mistakes carry lethal arc-flash and electrocution hazards that require flawless procedural adherence."
      },
      {
        title: "Off-Grid Field Technicians in Remote Geography",
        description: "Technicians maintaining transmission towers, wind turbines, and remote pipelines often operate without 4G/5G mobile signals or desktop workstations."
      },
      {
        title: "Smart Grid Digitalization & SCADA System Evolution",
        description: "Traditional field engineers must rapidly upskill on digital automated substations, IEC 61850 communication protocols, and SCADA cybersecurity."
      },
      {
        title: "Hazardous Chemical Spills & Environmental Penalties",
        description: "Transformer oil leaks, gas pipeline ruptures, and hazardous emissions trigger severe environmental fines and public safety shutdowns."
      }
    ],
    tailoredSolutions: [
      "Interactive high-voltage substation switching simulations",
      "Off-grid mobile learning accessible without internet connectivity",
      "Incident response and disaster mitigation scenario engines",
      "Renewable asset (solar/wind) maintenance digital guides"
    ],
    detailedSolutions: [
      {
        title: "Interactive High-Voltage Substation Switching Simulators",
        description: "Virtual single-line diagram and circuit breaker simulators where technicians execute step-by-step busbar transfer protocols before touching real hardware."
      },
      {
        title: "Offline-First Mobile PWA Training for Field Crews",
        description: "Self-contained interactive modules that download once, run completely offline in the field, and automatically sync completion data when network connectivity resumes."
      },
      {
        title: "Emergency Response & Hazmat Containment Drills",
        description: "Timed interactive crisis scenarios challenging control room operators to isolate pipeline valves, initiate emergency alarms, and direct evacuation routes."
      },
      {
        title: "Wind Turbine & Solar PV Maintenance 3D Guides",
        description: "Visual component teardowns and troubleshooting flowcharts covering inverter fault diagnosis, blade inspection, and pitch motor maintenance."
      }
    ],
    complianceStandards: ["CEA Safety & Cyber Regulations", "OSHA 29 CFR 1910.269", "NFPA 70E Arc Flash", "NERC CIP Standards", "ISO 14001 (Environmental)"],
    sampleModules: [
      "High-Voltage Substation Safety & Isolation Switching",
      "Emergency Evacuation & Hazardous Spill Containment",
      "Smart Grid Distribution & Supervisory Control (SCADA) Basics",
      "Wind Turbine & Solar Farm Preventive Maintenance SOPs"
    ],
    detailedModules: [
      {
        code: "ENG-501",
        title: "Substation Switching & NFPA 70E Arc Flash Protection",
        seatTime: "30 Mins",
        format: "Interactive 3D Simulation",
        description: "Virtual walk-through of 33kV/132kV substation switching sequences, PPE boundary calculations, and grounding rod placement."
      },
      {
        code: "ENG-502",
        title: "Pipeline Rupture & Hydrocarbon Gas Leak Emergency Protocol",
        seatTime: "25 Mins",
        format: "Timed Crisis Scenario",
        description: "Decision-making drill for control room operators to identify pressure drops, isolate automated block valves, and mobilize field responders."
      },
      {
        code: "ENG-503",
        title: "Solar Photovoltaic (PV) Inverter Troubleshooting & Commissioning",
        seatTime: "20 Mins",
        format: "Visual Interactive SOP",
        description: "Technical guide to string inverter diagnostic error codes, DC/AC disconnect procedures, and thermographic hotspot analysis."
      },
      {
        code: "ENG-504",
        title: "Working at Heights & Fall Arrest Systems for Wind Turbines",
        seatTime: "15 Mins",
        format: "Mobile Microlearning",
        description: "Essential safety module covering full-body harness inspection, vertical ladder lifeline attachment, and emergency descent equipment."
      }
    ],
    caseSnapshot: {
      metric: "100%",
      metricLabel: "Off-Grid Field Technician Compliance",
      clientProfile: "Major Regional Power Transmission Utility (2,400+ Field Engineers)",
      outcome: "Deployed offline SCORM modules across remote substation crews, achieving zero electrical safety accidents over a 24-month monitoring cycle."
    },
    recommendedServices: [
      { title: "Custom eLearning Development", slug: "custom-elearning-development" },
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "Interactive Video & 2D/3D Animation", slug: "interactive-video-animation" },
      { title: "SCORM & xAPI Content Development", slug: "scorm-xapi-content-development" }
    ],
    faqs: [
      {
        question: "Can field crews complete training in remote desert, offshore, or mountainous regions without internet?",
        answer: "Yes. Our courses feature offline caching through progressive web technologies and offline SCORM players that store quiz results locally and sync automatically when the technician reconnects."
      },
      {
        question: "How do you simulate complex single-line electrical schematics?",
        answer: "We engineer interactive vector-based electrical schematics where learners toggle circuit breakers and isolators in real time, with visual feedback illustrating current flow and energization status."
      },
      {
        question: "Can these courses be integrated into our company-wide safety permit-to-work system?",
        answer: "Yes. Through xAPI statements, module completion can trigger automated authorization flags in your Enterprise Asset Management (EAM) or Permit-to-Work (PTW) software."
      }
    ]
  },
  {
    id: 6,
    slug: "technology-services",
    title: "Technology & Services",
    shortTitle: "Tech & Services",
    category: "Financial & Corporate",
    tagline: "Accelerating developer capability and campus-to-corporate transitions.",
    shortDescription: "Upskilling software engineers, cloud architects, and IT consultants through hands-on technical simulations, DevOps journeys, and client-facing communication tracks.",
    heroSubtitle: "Empowering global IT service providers, enterprise software companies, and system integrators with rapid campus onboarding, full-stack upskilling, and consulting excellence.",
    keyChallenges: [
      "Rapid obsolescence of tech stacks and software engineering tools",
      "Lengthy campus-to-corporate onboarding for engineering graduates",
      "Bridging technical competence with client consulting soft skills",
      "Global distributed engineering team alignment"
    ],
    detailedChallenges: [
      {
        title: "Extended 3-Month Campus-to-Corporate Onboarding Lag",
        description: "Hiring thousands of fresh university engineers ties up senior developers as instructors, delaying engineer billability and draining project delivery budgets."
      },
      {
        title: "Rapid Cloud Native & Generative AI Tech Obsolescence",
        description: "Frameworks, cloud architectures (AWS, Azure, GCP), and AI tooling evolve faster than corporate L&D teams can write static curriculum."
      },
      {
        title: "The 'Brilliant Coder, Poor Consultant' Communication Gap",
        description: "Engineers struggle in client-facing Agile ceremonies, requirements gathering, stakeholder expectation management, and executive status reporting."
      },
      {
        title: "Strict Cybersecurity, Code Review & SOC 2 Mandates",
        description: "Developers committing secrets to public repos, introducing OWASP vulnerabilities, or ignoring container scanning lead to catastrophic enterprise data breaches."
      }
    ],
    tailoredSolutions: [
      "Cloud architecture and DevOps CI/CD pipeline simulation modules",
      "Interactive code review and software design pattern walkthroughs",
      "Client communication and Agile scrum masterclass courseware",
      "Self-paced technical certification pathways"
    ],
    detailedSolutions: [
      {
        title: "Simulated Cloud & DevOps Sandboxes",
        description: "In-browser simulated IDE and terminal environments where developers write code, troubleshoot failing CI/CD pipelines, and deploy Docker/Kubernetes configurations safely."
      },
      {
        title: "Accelerated Campus-to-Corporate Digital Bootcamps",
        description: "Modular blended learning tracks combining self-paced SCORM modules with virtual instructor-led deep-dives to slash campus onboarding from 12 weeks to 4 weeks."
      },
      {
        title: "Client-Facing Consulting & Agile Scenarios",
        description: "Branching audio-visual scenarios helping developers master sprint planning, difficult stakeholder negotiations, change request framing, and business email writing."
      },
      {
        title: "Secure Coding & DevSecOps Interactive Training",
        description: "Hands-on OWASP Top 10 code remediation exercises teaching developers to detect and patch SQL injection, XSS, and broken access controls."
      }
    ],
    complianceStandards: ["ISO/IEC 27001:2022 (ISMS)", "SOC 2 Trust Services Criteria", "GDPR & DPDP Act, 2023", "OWASP Top 10 Security", "Agile & ITIL 4"],
    sampleModules: [
      "Enterprise Cloud Security & Zero-Trust Architecture",
      "DevOps CI/CD Automation & Containerization Best Practices",
      "Client Engagement & Technical Consulting Communication",
      "Full Stack Microservices Architecture & API Design"
    ],
    detailedModules: [
      {
        code: "TECH-601",
        title: "OWASP Top 10 Secure Coding & Vulnerability Remediation",
        seatTime: "35 Mins",
        format: "Interactive Code Sandbox",
        description: "Hands-on developer module identifying and remediating SQL injection, SSRF, and cross-site scripting vulnerabilities in real code snippets."
      },
      {
        code: "TECH-602",
        title: "Agile Scrum Masterclass & Client Sprint Ceremonies",
        seatTime: "25 Mins",
        format: "Branching Decision Simulator",
        description: "Immersive scenario guiding engineers through sprint backlog estimation, daily stand-up blockers, and handling scope creep from enterprise clients."
      },
      {
        code: "TECH-603",
        title: "Cloud Infrastructure Architecture on AWS & Azure",
        seatTime: "30 Mins",
        format: "Visual Systems Architecture",
        description: "Interactive architecture mapping covering multi-region high availability, microservices decoupling, serverless computing, and VPC peering."
      },
      {
        code: "TECH-604",
        title: "Executive Business Communication for Tech Consultants",
        seatTime: "20 Mins",
        format: "Interactive Audio Scenario",
        description: "Teaches technical leads how to translate technical debt and architectural choices into business value for C-suite executive buyers."
      }
    ],
    caseSnapshot: {
      metric: "58%",
      metricLabel: "Faster Billable Project Deployment",
      clientProfile: "Top-Tier IT Consulting Multination (35,000+ Engineers)",
      outcome: "Converted traditional 12-week graduate onboarding into a 4-week blended digital learning program, slashing instructor costs by $1.8M annually."
    },
    recommendedServices: [
      { title: "Blended Learning Solutions", slug: "blended-learning-solutions" },
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "Microlearning Solutions", slug: "microlearning-solutions" },
      { title: "Instructional Design & Curriculum Consulting", slug: "instructional-design-consulting" }
    ],
    faqs: [
      {
        question: "Can your modules embed interactive code editors like VS Code or terminal shells?",
        answer: "Yes. We create lightweight HTML5 sandboxes that replicate terminal prompts, IDE syntax highlighting, and unit test execution without requiring high-cost cloud infrastructure."
      },
      {
        question: "Do you supply live instructors for corporate training alongside digital modules?",
        answer: "Yes. 3A Learning Solutions has an elite roster of 500+ corporate master trainers delivering live ILT and vILT bootcamps across Cloud, AI/ML, DevOps, and Full-Stack disciplines."
      },
      {
        question: "How do you keep tech curriculum current with annual cloud vendor updates?",
        answer: "We structure our technical curriculum into modular micro-units, allowing our instructional architects to refresh specific cloud tool modules within days of major vendor releases."
      }
    ]
  },
  {
    id: 7,
    slug: "government-public-sectors",
    title: "Government & Public Sectors",
    shortTitle: "Public Sector",
    category: "Public & Strategic",
    tagline: "Large-scale e-Governance and civil servant digital capability.",
    shortDescription: "Empowering government departments, public sector undertakings (PSUs), and municipal agencies with multilingual digital learning and public administration governance modules.",
    heroSubtitle: "Empowering central ministries, state secretariats, public sector undertakings (PSUs), and municipal authorities with scalable digital learning and administrative governance.",
    keyChallenges: [
      "Massive workforce scale spanning regional dialects and offices",
      "Transition from legacy paper workflows to e-Governance portals",
      "Strict public procurement, vigilance, and administrative transparency laws",
      "Varying digital literacy levels among civil staff"
    ],
    detailedChallenges: [
      {
        title: "Massive Workforce Scale Across Geographies and Dialects",
        description: "Public sector entities employ hundreds of thousands of staff across district, taluka, and rural offices, where English-only content creates massive comprehension gaps."
      },
      {
        title: "Legacy Mindset & Resistance to e-Governance Portals",
        description: "Transitioning civil staff from physical paper files to digital platforms like e-Office, SPARROW, or treasury portals encounters steep resistance and input mistakes."
      },
      {
        title: "Rigorous Public Procurement (GeM) & Vigilance Rules",
        description: "Administrative officers must navigate strict Government e-Marketplace (GeM) bidding rules, Central Vigilance Commission (CVC) guidelines, and General Financial Rules (GFR)."
      },
      {
        title: "Right to Information (RTI) & Public Grievance Compliance",
        description: "Failure to process citizen RTI requests or public grievance redressals within statutory timeframes leads to legal accountability and public trust erosion."
      }
    ],
    tailoredSolutions: [
      "Step-by-step e-Governance portal software walkthroughs",
      "Multilingual training in regional languages with clear voiceovers",
      "Public procurement (GeM) and administrative ethics interactive courses",
      "Standardized civil service compliance certification programs"
    ],
    detailedSolutions: [
      {
        title: "Interactive e-Governance Software Walkthroughs",
        description: "Guided, sandbox-style simulations of digital office file movements, digital signature affixing (DSC), note-sheet creation, and electronic approvals."
      },
      {
        title: "Vernacular Multilingual Voiceover Learning Modules",
        description: "Complete courseware localization into 12+ official regional languages with clear spoken narration and intuitive, high-legibility iconography."
      },
      {
        title: "GeM Procurement & GFR Compliance Scenarios",
        description: "Realistic scenario-based decision trees covering reverse auctions, single-bidder handling, vendor evaluation committees, and vigilance guidelines."
      },
      {
        title: "Citizen Service Delivery & Public Ethics Programs",
        description: "Values-based interactive learning reinforcing integrity, anti-corruption safeguards, citizen empathy, and timely public grievance resolution."
      }
    ],
    complianceStandards: ["GIGW 3.0 & WCAG 2.1 AA", "RPWD Act, 2016", "Mission Karmayogi / iGOT", "GFR 2017 & GeM Rules", "RTI Act & CVC Guidelines"],
    sampleModules: [
      "e-Governance Digital Office & Workflow System Navigation",
      "Public Procurement Guidelines & Vendor Evaluation Ethics",
      "Cyber Hygiene & Information Security for Government Staff",
      "Citizen Service Delivery & Grievance Redressal SOPs"
    ],
    detailedModules: [
      {
        code: "GOV-701",
        title: "e-Office File Creation, Noting & Digital Signature (DSC) Mastery",
        seatTime: "30 Mins",
        format: "Guided Software Simulator",
        description: "Step-by-step simulation teaching officers to initiate electronic files, draft note-sheets, attach enclosures, and sign via cryptographic dongles."
      },
      {
        code: "GOV-702",
        title: "Public Procurement on GeM: Bidding, Evaluation & Contract Award",
        seatTime: "35 Mins",
        format: "Interactive Case Simulation",
        description: "Practical guide to creating bid documents, evaluating proprietary items, running reverse auctions, and generating CRAC completion reports."
      },
      {
        code: "GOV-703",
        title: "Cyber Hygiene & Official Data Safeguards for Civil Servants",
        seatTime: "20 Mins",
        format: "Interactive 2D Video",
        description: "Critical security guidelines on identifying phishing emails, safe USB usage, safeguarding classified documents, and password hygiene."
      },
      {
        code: "GOV-704",
        title: "Right to Information (RTI) Processing & Statutory Exemptions",
        seatTime: "25 Mins",
        format: "Interactive Scenario Case",
        description: "Guides Public Information Officers (PIOs) through Section 8 exemptions, third-party disclosures, and timeline adherence."
      }
    ],
    caseSnapshot: {
      metric: "42,000+",
      metricLabel: "Civil Servants Certified Digitally",
      clientProfile: "State Department of Administrative Reforms & Public Grievances",
      outcome: "Transitioned 18 government departments to 100% paperless e-Office workflows within 90 days, eliminating physical file transit delays."
    },
    recommendedServices: [
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "Translation & Localization Services", slug: "translation-localization-services" },
      { title: "Custom eLearning Development", slug: "custom-elearning-development" },
      { title: "LMS Course Creation & Administration", slug: "lms-course-creation" }
    ],
    faqs: [
      {
        question: "Can your solutions deploy on government data center clouds like NIC, MeghRaj, or on-premise servers?",
        answer: "Yes. All courseware packages, SCORM bundles, and LMS architectures meet CERT-In security standards and run smoothly within National Informatics Centre (NIC) and MeghRaj cloud ecosystems."
      },
      {
        question: "How do you handle localization for regional state government departments?",
        answer: "We have dedicated vernacular localization desks providing studio-recorded voiceover and culturally accurate translation across Hindi, Tamil, Telugu, Kannada, Bengali, Marathi, Gujarati, and other official languages."
      },
      {
        question: "Is 3A Learning Solutions registered for public procurement on GeM?",
        answer: "Yes. As a DPIIT-recognized enterprise (Certificate: DIPP131110) with ISO 9001:2015 certification, 3A Learning Solutions participates in official government and PSU tenders."
      }
    ]
  },
  {
    id: 8,
    slug: "defence",
    title: "Defence & Strategic Sectors",
    shortTitle: "Defence",
    category: "Public & Strategic",
    tagline: "Secure, air-gapped mission-critical training systems.",
    shortDescription: "Providing high-security, offline SCORM courseware and equipment maintenance simulations for defense organizations, aerospace contractors, and strategic units.",
    heroSubtitle: "Engineering high-security, air-gapped SCORM courseware and 3D equipment maintenance simulators for armed forces, defence PSUs, and strategic research establishments.",
    keyChallenges: [
      "Strict security requirements preventing external internet connectivity",
      "Complex tactical machinery, optics, and radar systems operation",
      "Rigorous maintenance protocols with zero margin for mechanical error",
      "Standardized military protocol dissemination"
    ],
    detailedChallenges: [
      {
        title: "Air-Gapped Intranet Environments with Zero External Connectivity",
        description: "Defense facilities operate on strictly isolated networks. Cloud-hosted LMS platforms or internet-dependent video assets are strictly prohibited by military security protocols."
      },
      {
        title: "High-Value Hardware Wear-and-Tear in Live Training",
        description: "Training personnel directly on live radar consoles, naval propulsion systems, or avionics introduces severe wear, tear, and astronomical operational costs."
      },
      {
        title: "Zero Tolerance for Procedural or Maintenance Error",
        description: "In mission-critical defense operations, a skipped checklist step during weapon system deployment or vehicle maintenance has catastrophic strategic consequences."
      },
      {
        title: "Classified Information Safeguards & Vendor Vetting",
        description: "Course developers must adhere to strict security clearances, data handling protocols, and secure facility development requirements."
      }
    ],
    tailoredSolutions: [
      "Air-gapped, offline SCORM packages operable on secure intranets",
      "3D equipment maintenance and diagnostic disassembly simulations",
      "Standardized tactical protocol interactive guides",
      "Rigid security compliance with encrypted media assets"
    ],
    detailedSolutions: [
      {
        title: "100% Air-Gapped, Self-Contained SCORM Course Packages",
        description: "Engineered with zero external CDN dependencies, embedded SVG vector icons, local audio/video codecs, and verified on offline LMS installations."
      },
      {
        title: "High-Fidelity 3D Machinery Teardown & Maintenance Simulators",
        description: "Interactive 3D component exploded views allowing technicians to inspect, disassemble, replace, and torque mechanical and electronic subsystems virtually."
      },
      {
        title: "Interactive Checklist & Tactical SOP Decision Engines",
        description: "Pre-flight, pre-patrol, and radar calibration simulation engines that instill procedural discipline and immediate failure feedback."
      },
      {
        title: "Strict Security Architecture & Encrypted Asset Pipelines",
        description: "Development conducted within secure, air-gapped development machines with strict NDA enforcement and zero data egress."
      }
    ],
    complianceStandards: ["Military Security Specifications", "Air-Gapped Intranet Protocols", "Defence Procurement Quality Assurance (DGQA)", "ISO 27001 (InfoSec)", "MIL-STD Technical Manuals"],
    sampleModules: [
      "Secure Communications Equipment Operation & Troubleshooting",
      "Tactical Vehicle & Optical System Pre-Deployment Checklist",
      "Information Security & Classified Document Handling Protocols",
      "Preventive Maintenance Protocols for Strategic Defense Hardware"
    ],
    detailedModules: [
      {
        code: "DEF-801",
        title: "Tactical SDR Radio System Configuration & Frequency Hopping",
        seatTime: "30 Mins",
        format: "Interactive 3D Hardware Simulation",
        description: "Virtual hardware front-panel simulator teaching secure frequency programming, crypto-key loading, and tactical antenna alignment."
      },
      {
        code: "DEF-802",
        title: "Armored Vehicle Powerpack Inspection & Preventive Maintenance",
        seatTime: "40 Mins",
        format: "3D Exploded View Simulation",
        description: "Step-by-step diagnostic disassembly of turbocharger linkages, fluid levels, hydraulic tensioners, and electrical harness continuity."
      },
      {
        code: "DEF-803",
        title: "Handling Classified Material, OpSec & Social Engineering Defense",
        seatTime: "20 Mins",
        format: "Scenario-Based Decision Tree",
        description: "Vital security awareness on operational security (OpSec), physical courier guidelines, classified USB handling, and honey-trap identification."
      },
      {
        code: "DEF-804",
        title: "Naval Damage Control & Compartmental Fire Suppression Protocols",
        seatTime: "25 Mins",
        format: "Timed Emergency Drill",
        description: "Simulated shipboard flood and fire containment sequence testing rapid bulkhead sealing, shoring techniques, and foam fire-suppression."
      }
    ],
    caseSnapshot: {
      metric: "Zero",
      metricLabel: "External Cloud Dependencies",
      clientProfile: "Defence Public Sector Undertaking & Military Academy",
      outcome: "Designed and deployed 24 air-gapped 3D equipment maintenance modules on secure tactical base intranets, reducing live-hardware training hours by 45%."
    },
    recommendedServices: [
      { title: "Software Simulation & IT Systems Training", slug: "software-simulation-training" },
      { title: "SCORM & xAPI Content Development", slug: "scorm-xapi-content-development" },
      { title: "Interactive Video & 2D/3D Animation", slug: "interactive-video-animation" },
      { title: "Custom eLearning Development", slug: "custom-elearning-development" }
    ],
    faqs: [
      {
        question: "Can your modules run on completely isolated networks with no outside internet connection?",
        answer: "Yes. Every asset (fonts, JS frameworks, video, audio, styling) is bundled locally within the course zip package. There are absolutely zero calls to external CDNs, fonts, or tracking servers."
      },
      {
        question: "Do you develop courses on-site within restricted defense facilities if needed?",
        answer: "Yes. For classified defense projects requiring cleared personnel or on-premise development, our instructional design teams deploy to client-approved secure workstations."
      },
      {
        question: "Can you convert legacy paper IETM (Interactive Electronic Technical Manuals) into SCORM?",
        answer: "Yes. We have specialized workflows for converting static Class I-IV military technical manuals into interactive Class IV/V web-based training modules with 3D parts inspection."
      }
    ]
  },
  {
    id: 9,
    slug: "aviation",
    title: "Aviation & Aerospace",
    shortTitle: "Aviation",
    category: "Industrial & Technical",
    tagline: "Precision compliance and flight operations safety courseware.",
    shortDescription: "Designing regulatory training for commercial airlines, ground handling crews, airport operators, and aviation maintenance organizations.",
    heroSubtitle: "Delivering DGCA, ICAO, and FAA-compliant digital training for commercial airlines, airport ramp ground crews, cabin crews, and maintenance repair overhaul (MRO) facilities.",
    keyChallenges: [
      "Strict international and domestic regulatory oversight (DGCA, ICAO, FAA)",
      "High-pressure airport apron ground handling safety environments",
      "Cabin crew emergency response readiness and recurrent training",
      "Aviation security (AVSEC) protocol compliance"
    ],
    detailedChallenges: [
      {
        title: "Strict Mandates for Recurrent Crew & Staff Certification",
        description: "Aviation personnel must renew DGCA/ICAO safety, dangerous goods, and security certifications on strict recurring schedules. Lapsed certifications ground aircraft and cancel flights."
      },
      {
        title: "Airport Ramp Safety & Aircraft Turn-Around Pressures",
        description: "The airport apron is a hazardous environment with jet blast, high-speed baggage tugs, pushback tractors, and fuel trucks operating under severe turn-around time pressure."
      },
      {
        title: "Cabin Crew Emergency De-escalation & In-Flight Readiness",
        description: "Flight attendants face unpredictable medical emergencies, disruptive passengers, turbulence events, and rapid decompression scenarios requiring split-second muscle memory."
      },
      {
        title: "Dangerous Goods Regulations (DGR) Cargo Screening",
        description: "Undeclared lithium batteries, flammable liquids, and aerosol shipments in belly cargo represent severe in-flight fire hazards."
      }
    ],
    tailoredSolutions: [
      "Airport apron ground operations and baggage handling safety simulations",
      "Cabin crew emergency scenario interactive decision trees",
      "Aviation Security (AVSEC) awareness interactive modules",
      "Aircraft turn-around SOP visual checklists"
    ],
    detailedSolutions: [
      {
        title: "Interactive Ramp Operations & Marshalling Simulators",
        description: "Visual 3D simulations of aircraft marshaling hand signals, pushback communications, GPU hookup, and FOD (Foreign Object Debris) prevention walks."
      },
      {
        title: "In-Flight Crisis & Cabin Crew Branching Scenarios",
        description: "Immersive branching modules covering medical emergencies (defibrillator use, CPR), fire in the galley/lavatory, and disruptive passenger de-escalation."
      },
      {
        title: "DGR Cargo Classification & Acceptance Simulations",
        description: "Interactive package inspection exercises training cargo and check-in agents to detect hazardous materials and verify UN specification packaging."
      },
      {
        title: "Automated Regulatory Recurrent Compliance Tracking",
        description: "Automated LMS alerting, randomized DGCA question banks, and timestamped digital records ensuring zero crew regulatory license expiries."
      }
    ],
    complianceStandards: ["DGCA CAR & Aircraft Rules", "ICAO Annex 18", "IATA DGR (24-Month Recurrent)", "IATA IOSA Safety", "AVSEC Ground Security"],
    sampleModules: [
      "Airport Ramp Safety & Aircraft Marshalling Protocols",
      "Aviation Security (AVSEC) Awareness for Ground Staff",
      "In-Flight Emergency Response & Cabin De-escalation Scenarios",
      "Dangerous Goods Regulations (DGR) Category Training"
    ],
    detailedModules: [
      {
        code: "AV-901",
        title: "Airport Ramp Safety, Foreign Object Debris (FOD) & Marshalling",
        seatTime: "30 Mins",
        format: "Interactive 3D Simulation",
        description: "Interactive ramp environment covering jet blast danger zones, safe vehicle driving limits, marshalling wands, and pre-departure walk-arounds."
      },
      {
        code: "AV-902",
        title: "Dangerous Goods Regulations (DGR) Category 10 & 12 Awareness",
        seatTime: "35 Mins",
        format: "Interactive Cargo Check",
        description: "Training check-in and ramp personnel to identify hidden hazardous cargo, lithium battery restrictions, and package labeling rules."
      },
      {
        code: "AV-903",
        title: "Cabin Crew Recurrent Safety: Fire Fighting & Smoke Evacuation",
        seatTime: "25 Mins",
        format: "Branching Emergency Scenario",
        description: "Simulated lithium-ion device thermal runway in overhead bins, PBE (Protective Breathing Equipment) donning, and passenger evacuation commands."
      },
      {
        code: "AV-904",
        title: "Aviation Security (AVSEC) & Anti-Sabotage Ground Awareness",
        seatTime: "20 Mins",
        format: "Visual Scenario Module",
        description: "Mandatory security module covering airside access control, baggage reconciliation, secondary surveillance checks, and suspicious behavior detection."
      }
    ],
    caseSnapshot: {
      metric: "99.4%",
      metricLabel: "First-Pass DGCA Exam Success Rate",
      clientProfile: "Leading Domestic Scheduled Commercial Airline (1,800+ Flight & Ground Crew)",
      outcome: "Converted recurrent ground classroom sessions into modular mobile-friendly SCORM courses, saving 12,000 crew-hours and cutting travel per-diems by 70%."
    },
    recommendedServices: [
      { title: "Custom eLearning Development", slug: "custom-elearning-development" },
      { title: "Interactive Video & 2D/3D Animation", slug: "interactive-video-animation" },
      { title: "Mobile Learning (mLearning)", slug: "mobile-learning-solutions" },
      { title: "Scenario-Based Learning", slug: "scenario-based-learning" }
    ],
    faqs: [
      {
        question: "Are your aviation courses accepted for DGCA or ICAO recurrent regulatory credit?",
        answer: "Yes. Our courses are structured to satisfy DGCA CAR (Civil Aviation Requirements) Section 7 and IATA standards, complete with non-skippable progression, randomized question pools, and audit logs."
      },
      {
        question: "Can flight attendants complete recurrent modules on company-issued iPads or tablets?",
        answer: "Yes. All aviation modules are touch-optimized for iOS (iPads) and Android tablets, supporting portrait and landscape orientations with offline caching capability."
      },
      {
        question: "How do you simulate ramp pushback communications and marshalling signals?",
        answer: "We use high-fidelity 2D/3D animated avatars and first-person perspective simulations where learners use on-screen directional controls to guide an aircraft safely to the gate."
      }
    ]
  },
  {
    id: 10,
    slug: "education",
    title: "Education & EdTech",
    shortTitle: "Education",
    category: "Public & Strategic",
    tagline: "Interactive curriculum packaging and faculty digital enablement.",
    shortDescription: "Partnering with universities, educational institutions, and EdTech platforms to create interactive digital courseware, faculty pedagogy training, and institutional LMS architectures.",
    heroSubtitle: "Empowering premier universities, higher education institutions, K-12 networks, and EdTech ventures with high-engagement digital curriculum, faculty pedagogy, and modern LMS ecosystems.",
    keyChallenges: [
      "Faculty resistance or low adoption of digital teaching tools",
      "Low student engagement in traditional lecture recordings",
      "Institutional LMS integration (Moodle, Canvas, Blackboard)",
      "National Education Policy (NEP) outcome-based curriculum mapping"
    ],
    detailedChallenges: [
      {
        title: "Passive Video Lectures & Student Attention Disengagement",
        description: "Standard 60-minute recorded video lectures suffer from severe drop-off rates and passive consumption, resulting in poor learning retention and lower exam outcomes."
      },
      {
        title: "Faculty Apprehension & Blended Learning Hesitancy",
        description: "Experienced professors and educators often lack instructional design training to transform traditional classroom syllabi into dynamic, blended digital formats."
      },
      {
        title: "Complex Institutional LMS Interoperability (Canvas, Moodle, Blackboard)",
        description: "Universities operate sprawling learning management platforms that require seamless LTI (Learning Tools Interoperability), SCORM, and gradebook synchronization."
      },
      {
        title: "Outcome-Based Education (OBE) & NEP 2020 Accreditation Demands",
        description: "Accreditation bodies (NAAC, NBA, ABET) demand demonstrable mapping of course content and assessments directly to Course Outcomes (COs) and Program Outcomes (POs)."
      }
    ],
    tailoredSolutions: [
      "Interactive modular course authoring for higher education",
      "Faculty digital pedagogy and blended learning enablement",
      "Gamified student assessments and diagnostic quiz banks",
      "SCORM-compliant digital textbooks and interactive study modules"
    ],
    detailedSolutions: [
      {
        title: "Interactive Modular STEM & Humanities Courseware",
        description: "Transforming textbook chapters into rich, interactive HTML5 modules with knowledge checks, 3D molecular/engineering models, and interactive timelines."
      },
      {
        title: "Faculty Digital Pedagogy & Masterclass Programs",
        description: "Comprehensive workshops for professors covering active learning design, flipped classroom management, and effective formative assessment construction."
      },
      {
        title: "Outcome-Based Assessment Engine & Rubrics",
        description: "Authoring Bloom's Taxonomy-aligned diagnostic quizzes, scenario challenges, and automated peer-review rubrics mapped to NAAC/ABET criteria."
      },
      {
        title: "Universal LMS Interoperability & Gradebook Integration",
        description: "Turnkey packaging for Canvas, Moodle, Blackboard, and D2L Brightspace, supporting LTI 1.3 and SCORM 1.2/2004 for instant gradebook synchronization."
      }
    ],
    complianceStandards: ["NEP 2020 & ABC Framework", "Outcome-Based Education (OBE)", "NAAC & NBA Accreditation", "WCAG 2.1 AA Accessibility", "IMS Global LTI 1.3 & SCORM"],
    sampleModules: [
      "Modern Digital Pedagogy & Active Classroom Engagement",
      "Designing Outcome-Based Assessments on LMS Platforms",
      "Interactive STEM Curriculum Module Development",
      "Student Wellbeing, Digital Ethics & Academic Integrity"
    ],
    detailedModules: [
      {
        code: "EDU-1001",
        title: "Outcome-Based Education: Mapping COs and POs for Accreditation",
        seatTime: "30 Mins",
        format: "Interactive Faculty Workshop Module",
        description: "Step-by-step guidance for professors to define measurable Course Outcomes, design assessment weightings, and compute attainment metrics."
      },
      {
        code: "EDU-1002",
        title: "Active Learning & Flipped Classroom Pedagogical Strategies",
        seatTime: "25 Mins",
        format: "Interactive Video Case",
        description: "Demonstrates proven techniques to convert passive lecture periods into problem-solving clinics, peer instruction debates, and group simulations."
      },
      {
        code: "EDU-1003",
        title: "Interactive STEM Laboratory: Virtual Acid-Base Titration",
        seatTime: "35 Mins",
        format: "Virtual Science Lab Simulation",
        description: "In-browser chemistry simulator where students calibrate burettes, select indicators, record pH curves, and observe titration endpoints safely."
      },
      {
        code: "EDU-1004",
        title: "Academic Integrity, Generative AI Guidelines & Ethical Research",
        seatTime: "20 Mins",
        format: "Branching Ethics Scenario",
        description: "Guides undergraduate and postgraduate students through ethical AI usage, avoiding plagiarism, proper citation norms, and intellectual honesty."
      }
    ],
    caseSnapshot: {
      metric: "250+",
      metricLabel: "Faculty Members Certified in Digital Pedagogy",
      clientProfile: "Leading Multi-Campus State University (45,000+ Students)",
      outcome: "Converted 48 core undergraduate semester courses into interactive digital SCORM modules, elevating student semester pass percentages by 19%."
    },
    recommendedServices: [
      { title: "Custom eLearning Development", slug: "custom-elearning-development" },
      { title: "Blended Learning Solutions", slug: "blended-learning-solutions" },
      { title: "LMS Course Creation & Administration", slug: "lms-course-creation" },
      { title: "Instructional Design & Curriculum Consulting", slug: "instructional-design-consulting" }
    ],
    faqs: [
      {
        question: "Can your educational modules connect directly to university LMS gradebooks like Moodle or Canvas?",
        answer: "Yes. We package courses using SCORM 1.2, SCORM 2004, or LTI 1.3, allowing student quiz scores, time spent, and completion status to post directly into the instructor's LMS gradebook."
      },
      {
        question: "Do your higher education course modules comply with WCAG 2.1 AA accessibility for students with disabilities?",
        answer: "Yes. All our academic modules include full keyboard navigability, high contrast text ratios (4.5:1 minimum), closed captioning, transcripts for all audio/video, and screen-reader accessible alt tags."
      },
      {
        question: "Can you help transform an entire academic department's curriculum into digital eLearning format?",
        answer: "Yes. Our instructional design team conducts syllabus audits, works with your designated subject professors, and handles the entire storyboard-to-SCORM production pipeline at institutional scale."
      }
    ]
  }
];

export const CROSS_INDUSTRY_COMPLIANCE = [
  {
    name: "POSH Act, 2013",
    scope: "Prevention of Sexual Harassment at Workplace (India)",
    description: "Statutory annual compliance training covering workplace conduct, Internal Committee (IC) complaint procedures, confidentiality, and verifiable completion records for all organizations with 10+ employees."
  },
  {
    name: "DPDP Act, 2023 & GDPR",
    scope: "Digital Personal Data Protection Act (India) & EU GDPR",
    description: "Role-based training on notice and consent management, Data Principal rights, PII safeguards, and mandatory breach escalation protocols (including GDPR's 72-hour notification window)."
  },
  {
    name: "ISO 9001:2015 QMS",
    scope: "Quality Management Systems Across All Sectors",
    description: "Standardized quality policy dissemination, internal auditor training, corrective and preventive action (CAPA) tracking, and management review protocols."
  },
  {
    name: "cGMP / FDA 21 CFR Part 11",
    scope: "Life Sciences, Bio-Pharma & Medical Devices",
    description: "Good Manufacturing Practices, EU GMP Annex 1 contamination control, ALCOA+ data integrity, electronic signature accountability, and audit trail compliance."
  },
  {
    name: "OSHA & ISO 45001",
    scope: "Occupational Safety & Health Across Manufacturing & Energy",
    description: "Hazardous energy isolation (Lockout/Tagout - 29 CFR 1910.147), arc-flash & high-voltage safety (NFPA 70E / CEA), working at heights, and hazard communication."
  },
  {
    name: "DGCA, ICAO & IATA DGR",
    scope: "Civil Aviation & Airport Operations",
    description: "24-month recurrent Dangerous Goods Regulations (DGR) training under ICAO Annex 18, ramp safety, FOD prevention, cabin safety, and AVSEC ground awareness."
  },
  {
    name: "PMLA, AML & KYC",
    scope: "Banking, NBFCs, Securities & Fintech",
    description: "RBI Master Directions on KYC, Prevention of Money Laundering Act (PMLA) obligations, Customer Due Diligence (CDD), FIU-IND suspicious reporting, and SEBI insider trading norms."
  },
  {
    name: "GIGW 3.0 & WCAG 2.1 AA",
    scope: "Public Sector, Government & Inclusive Digital Learning",
    description: "Compliance with India's RPWD Act 2016 and MeitY/NIC GIGW 3.0 guidelines—ensuring keyboard navigation, screen-reader compatibility, captions, and multilingual accessibility."
  }
];
