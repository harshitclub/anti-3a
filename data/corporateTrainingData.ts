export interface TrainingTrack {
  id: string;
  pillar: "Product" | "People" | "Process";
  pillarLabel: string;
  title: string;
  shortDesc: string;
  targetAudience: string;
  duration: string;
  keyTopics: string[];
  businessValue: string;
}

export interface MasterclassDetail {
  id: string;
  title: string;
  shortTitle: string;
  category: "Data & Analytics" | "Automation & Productivity" | "Leadership & Communication";
  duration: string;
  hours: string;
  level: "Intermediate" | "Advanced" | "Executive";
  overview: string;
  targetAudience: string[];
  prerequisites: string;
  capstoneProject: string;
  dayByDayCurriculum: {
    day: string;
    focus: string;
    topics: string[];
  }[];
}

export interface DeliveryModel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string;
  features: string[];
}

export const THREE_PS_CATALOG: TrainingTrack[] = [
  // PRODUCT PILLAR (Technology & Systems)
  {
    id: "prod-cloud",
    pillar: "Product",
    pillarLabel: "Product (Technology)",
    title: "Enterprise Cloud Computing (AWS, Azure & GCP)",
    shortDesc: "Comprehensive hands-on training for cloud architects, sysadmins, and developers migrating and managing enterprise infrastructure.",
    targetAudience: "Solutions Architects, DevOps Engineers, Cloud Administrators, Systems Integrators",
    duration: "3–5 Days (or 8-Week Cohort)",
    keyTopics: [
      "Multi-cloud architectures, VPC peering & secure networking",
      "Serverless computing (AWS Lambda, Azure Functions, Cloud Run)",
      "High availability, automated failover & disaster recovery",
      "Cost governance, FinOps practices & security baselines"
    ],
    businessValue: "Reduces cloud provisioning errors by 65% and ensures FinOps cost discipline across multi-account environments."
  },
  {
    id: "prod-ai-ml",
    pillar: "Product",
    pillarLabel: "Product (Technology)",
    title: "Applied AI, Machine Learning & Enterprise GenAI",
    shortDesc: "Equipping engineering teams to operationalize Generative AI, LLMs, and predictive models into enterprise software workflows.",
    targetAudience: "Software Developers, Data Scientists, Product Managers, Technical Leads",
    duration: "3–4 Days (24–32 Hours)",
    keyTopics: [
      "Foundational LLM concepts, RAG architectures & vector databases",
      "Prompt engineering, context window optimization & guarding",
      "Fine-tuning techniques, LoRA, and open-source models (Llama, Mistral)",
      "Enterprise security, hallucination reduction & responsible AI"
    ],
    businessValue: "Accelerates time-to-market for AI-powered enterprise applications while establishing strict governance safeguards."
  },
  {
    id: "prod-bigdata",
    pillar: "Product",
    pillarLabel: "Product (Technology)",
    title: "Big Data Engineering (Spark, Databricks & Snowflake)",
    shortDesc: "High-throughput data engineering covering modern lakehouse architectures, ETL orchestration, and distributed query optimization.",
    targetAudience: "Data Engineers, BI Developers, ETL Specialists, Database Administrators",
    duration: "4–5 Days (32–40 Hours)",
    keyTopics: [
      "PySpark distributed processing & performance tuning",
      "Databricks Lakehouse architecture & Delta Lake operations",
      "Snowflake data warehousing, Snowpark & zero-copy cloning",
      "Real-time event streaming with Apache Kafka & Spark Streaming"
    ],
    businessValue: "Eliminates pipeline latency and cuts data warehouse compute costs through query and partition optimization."
  },
  {
    id: "prod-devops",
    pillar: "Product",
    pillarLabel: "Product (Technology)",
    title: "DevOps, CI/CD, Kubernetes & Infrastructure as Code",
    shortDesc: "Automating software delivery lifecycles through modern container orchestration, GitOps workflows, and automated pipeline security.",
    targetAudience: "DevOps Engineers, Site Reliability Engineers (SREs), Build Engineers",
    duration: "3–5 Days (24–40 Hours)",
    keyTopics: [
      "Docker containerization best practices & multi-stage builds",
      "Kubernetes cluster administration, Helm charts & Ingress",
      "Terraform / OpenTofu Infrastructure as Code (IaC)",
      "GitOps with ArgoCD & automated DevSecOps vulnerability scanning"
    ],
    businessValue: "Compresses release cycles from weeks to hours and minimizes production rollback rates."
  },
  {
    id: "prod-fullstack",
    pillar: "Product",
    pillarLabel: "Product (Technology)",
    title: "Enterprise Full Stack Software Engineering",
    shortDesc: "Modern web architecture bootcamps covering Java/Spring Boot, Node.js, TypeScript, React, and scalable microservices patterns.",
    targetAudience: "Software Engineers, Full Stack Developers, Campus Recruits",
    duration: "4–8 Weeks (Intensive Bootcamp)",
    keyTopics: [
      "Clean architecture, SOLID principles & domain-driven design",
      "RESTful API design, GraphQL & microservices choreography",
      "State management, reactive design & performance optimization",
      "Automated unit, integration, and end-to-end testing (Jest, Playwright)"
    ],
    businessValue: "Bridges the gap between academic programming and production enterprise codebase contribution."
  },

  // PEOPLE PILLAR (Behavioral & Leadership)
  {
    id: "peop-exec-comm",
    pillar: "People",
    pillarLabel: "People (Behavioral)",
    title: "Executive Business Communication & Storytelling",
    shortDesc: "Transforming technical experts and mid-level managers into persuasive communicators who command executive authority.",
    targetAudience: "Senior Managers, Technical Leads, Project Managers, Client-Facing Executives",
    duration: "2 Days (16 Hours)",
    keyTopics: [
      "The Pyramid Principle: Structuring top-down executive arguments",
      "Translating complex technical data into commercial business value",
      "Body language, vocal modulation & executive presence in meetings",
      "Handling adversarial questions and defensive stakeholder behavior"
    ],
    businessValue: "Elevates proposal win rates and streamlines leadership alignment during high-stakes presentations."
  },
  {
    id: "peop-eq-lead",
    pillar: "People",
    pillarLabel: "People (Behavioral)",
    title: "Emotional Intelligence (EQ) & High-Impact Leadership",
    shortDesc: "Developing self-awareness, empathy, and emotional resilience to lead high-velocity distributed teams with psychological safety.",
    targetAudience: "Team Leaders, Engineering Managers, Department Heads, High-Potential Talent",
    duration: "2 Days (16 Hours)",
    keyTopics: [
      "Goleman's 4-Quadrant Emotional Intelligence framework",
      "Navigating workplace burnout, emotional triggers & stress response",
      "Empathetic listening and constructive feedback models (SBI Model)",
      "Building psychological safety in hybrid and distributed teams"
    ],
    businessValue: "Reduces team attrition by up to 30% and elevates cross-functional collaboration and discretionary effort."
  },
  {
    id: "peop-interpersonal",
    pillar: "People",
    pillarLabel: "People (Behavioral)",
    title: "Interpersonal Skills & Conflict De-escalation",
    shortDesc: "Mastering assertive dialogue, negotiation, and cross-generational workplace dynamics to resolve frictions proactively.",
    targetAudience: "Cross-Functional Teams, Individual Contributors, Customer Support Leads",
    duration: "2 Days (16 Hours)",
    keyTopics: [
      "The Thomas-Kilmann Conflict Mode Instrument (TKI)",
      "Assertive vs. aggressive vs. passive communication patterns",
      "Negotiation tactics: Moving from positions to underlying interests",
      "Managing difficult personalities and high-stakes conversations"
    ],
    businessValue: "Resolves project deadlock faster and creates a high-trust, friction-free internal operating environment."
  },
  {
    id: "peop-campus-corp",
    pillar: "People",
    pillarLabel: "People (Behavioral)",
    title: "Campus-to-Corporate Transition & Professional Etiquette",
    shortDesc: "Accelerating fresh university graduates into culturally aligned, accountable, and polished corporate professionals.",
    targetAudience: "Fresh Campus Hires, Graduate Trainees, Entry-Level Associates",
    duration: "3–5 Days (24–40 Hours)",
    keyTopics: [
      "Corporate accountability, ownership & workplace ethics",
      "Professional email etiquette, Slack/Teams norms & calendar discipline",
      "Time management, task prioritization & managing up",
      "Dress codes, meeting etiquette & confidential IP safeguards"
    ],
    businessValue: "Reduces first-year fresh hire attrition and accelerates time-to-billability by 60%."
  },

  // PROCESS PILLAR (Quality & Operational Excellence)
  {
    id: "proc-sixsigma",
    pillar: "Process",
    pillarLabel: "Process (Optimization)",
    title: "Lean Six Sigma Certification (Green & Black Belt)",
    shortDesc: "Rigorous DMAIC methodology training empowering champions to eliminate operational defects and execute high-ROI improvement projects.",
    targetAudience: "Quality Managers, Operations Directors, Continuous Improvement Leads, Engineers",
    duration: "4–6 Days (32–48 Hours) + Project Mentorship",
    keyTopics: [
      "DMAIC (Define, Measure, Analyze, Improve, Control) project roadmap",
      "Statistical process control (SPC), Minitab analysis & hypothesis testing",
      "Root Cause Analysis: Fishbone, 5-Whys & Failure Mode Effects Analysis (FMEA)",
      "Design for Six Sigma (DFSS) and control plan governance"
    ],
    businessValue: "Delivers an average of 4x to 8x ROI per certified Green/Black Belt candidate through operational cost savings."
  },
  {
    id: "proc-iso9001",
    pillar: "Process",
    pillarLabel: "Process (Optimization)",
    title: "ISO 9001:2015 QMS Awareness & Lead Internal Auditor",
    shortDesc: "Standardizing quality management processes, audit checklists, and risk-based thinking for international certification readiness.",
    targetAudience: "Quality Assurance Teams, Compliance Officers, Departmental Process Owners",
    duration: "2–3 Days (16–24 Hours)",
    keyTopics: [
      "High-Level Structure (Annex SL) & 7 Quality Management Principles",
      "Risk-based thinking, opportunity assessment & context of the organization",
      "Internal audit planning, interviewing techniques & evidence collection",
      "Non-conformance reporting, root cause analysis & CAPA tracking"
    ],
    businessValue: "Ensures 100% first-attempt external audit success and maintains statutory quality accreditation."
  },
  {
    id: "proc-agile",
    pillar: "Process",
    pillarLabel: "Process (Optimization)",
    title: "Enterprise Agile, Scrum Master & Kanban Frameworks",
    shortDesc: "Moving organizations from rigid waterfall execution to iterative, high-velocity Agile delivery cultures.",
    targetAudience: "Scrum Masters, Product Owners, Project Managers, Delivery Leads",
    duration: "2–3 Days (16–24 Hours)",
    keyTopics: [
      "The Scrum framework: Roles, artifacts, ceremonies & sprint mechanics",
      "User story writing, INVEST criteria & relative sizing poker",
      "Kanban WIP limits, cumulative flow diagrams & bottleneck detection",
      "Scaling Agile across multi-team programs (SAFe / LeSS overview)"
    ],
    businessValue: "Boosts team sprint velocity by 40% and drastically improves predictability of feature releases."
  },
  {
    id: "proc-finance",
    pillar: "Process",
    pillarLabel: "Process (Optimization)",
    title: "Finance for Non-Finance Managers",
    shortDesc: "Demystifying financial statements, unit economics, budgeting, and capital allocation for operational leaders.",
    targetAudience: "Operational Managers, Technical Directors, HR Heads, Sales Leads",
    duration: "2 Days (16 Hours)",
    keyTopics: [
      "Deciphering Balance Sheets, P&L Statements & Cash Flow Statements",
      "Working capital management, operating leverage & gross margins",
      "Capital budgeting: NPV, IRR, Payback Period & CAPEX vs. OPEX",
      "Departmental budget forecasting, variance analysis & cost controls"
    ],
    businessValue: "Transforms operational managers into commercially astute leaders who make data-driven financial decisions."
  }
];

export const EXECUTIVE_MASTERCLASSES: MasterclassDetail[] = [
  {
    id: "power-bi",
    title: "Microsoft Power BI Enterprise Masterclass",
    shortTitle: "Power BI Masterclass",
    category: "Data & Analytics",
    duration: "2–3 Days",
    hours: "16–24 Hours",
    level: "Intermediate",
    overview: "A comprehensive hands-on workshop transforming business analysts and managers into power users capable of engineering enterprise data models, complex DAX measures, and executive dashboards.",
    targetAudience: [
      "Business Analysts & MIS Executives",
      "Finance & FP&A Professionals",
      "Operations & Supply Chain Managers",
      "Data & Reporting Leads"
    ],
    prerequisites: "Working knowledge of Microsoft Excel and basic tabular data structures.",
    capstoneProject: "Building a multi-page C-suite Executive Commercial & Financial Dashboard with dynamic KPI cards, row-level security, and automated drill-downs.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "Data Ingestion, Cleansing & Power Query Transformation",
        topics: [
          "Power BI Desktop architecture & connection modes (Import, DirectQuery)",
          "Connecting to disparate sources: SQL Server, Excel, SharePoint, Web APIs",
          "Power Query M-code transformations, unpivoting, merging & fuzzy matching",
          "Establishing dimensional Star Schema models (Fact vs. Dimension tables)"
        ]
      },
      {
        day: "Day 2",
        focus: "Mastering DAX (Data Analysis Expressions) & Calculations",
        topics: [
          "Row Context vs. Filter Context fundamentals",
          "Essential aggregation & logical measures (CALCULATE, FILTER, ALL)",
          "Time Intelligence functions: YTD, QTD, MoM Growth, Moving Averages",
          "Handling disconnected slicers and dynamic parameter tables"
        ]
      },
      {
        day: "Day 3 (Optional)",
        focus: "Executive Visual Design, Power BI Service & Governance",
        topics: [
          "Information design principles, color theory & mobile layout optimization",
          "Tooltips, bookmarks, drill-through pages & selection panes",
          "Power BI Service deployment: Workspaces, gateways, scheduled refresh",
          "Row-Level Security (RLS) setup, App publishing & tenant governance"
        ]
      }
    ]
  },
  {
    id: "advanced-excel",
    title: "Microsoft Advanced Excel & Power Query Masterclass",
    shortTitle: "Advanced Excel Masterclass",
    category: "Automation & Productivity",
    duration: "2 Days",
    hours: "16 Hours",
    level: "Intermediate",
    overview: "Elevate your enterprise team from basic spreadsheet users to advanced data manipulators. Covers modern dynamic array formulas, Power Query automation, financial functions, and interactive dashboard engineering.",
    targetAudience: [
      "Finance, Accounting & Audit Teams",
      "HR Analysts & Operations Coordinators",
      "Sales Operations & Commercial Planners",
      "Executive Assistants & Administrators"
    ],
    prerequisites: "Basic familiarity with Excel formulas (SUM, AVERAGE, IF).",
    capstoneProject: "Constructing an automated Month-End Financial & Inventory Reconciliation Workbook with zero manual copy-paste steps.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "Modern Formula Architecture & Data Manipulation",
        topics: [
          "Modern lookup revolution: XLOOKUP, INDEX/MATCH vs. legacy VLOOKUP",
          "Dynamic Array Formulas: FILTER, UNIQUE, SORT, XMATCH, CHOOSECOLS",
          "Advanced logical nesting: IFS, SWITCH, LET, and LAMBDA custom functions",
          "Data validation rules, custom alerts & dynamic dropdown lists"
        ]
      },
      {
        day: "Day 2",
        focus: "Power Query ETL Automation & Executive Dashboards",
        topics: [
          "Power Query fundamentals: Automating repetitive monthly data cleanups",
          "Combining 50+ monthly workbooks from a folder with a single click",
          "Advanced PivotTables, PivotCharts, Slicers & Timelines",
          "Building executive KPI summary dashboards with automated formatting"
        ]
      }
    ]
  },
  {
    id: "tableau",
    title: "Tableau Visual Analytics & Storytelling Masterclass",
    shortTitle: "Tableau Masterclass",
    category: "Data & Analytics",
    duration: "2 Days",
    hours: "16 Hours",
    level: "Intermediate",
    overview: "Harness the power of visual analytics with Tableau Desktop. Learn to structure disparate databases, craft Level of Detail (LOD) calculations, and design narrative-driven visual stories.",
    targetAudience: [
      "Data Analysts & BI Consultants",
      "Marketing & Revenue Operations Leads",
      "Corporate Strategists & Consultants"
    ],
    prerequisites: "Basic understanding of data schemas and charting fundamentals.",
    capstoneProject: "Creating an interactive Customer Lifetime Value & Churn Prediction Storyboard with parameter-driven what-if scenarios.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "Connecting, Visualizing & Calculating in Tableau",
        topics: [
          "Tableau architecture, live connections vs. extracts, hyper files",
          "Dimensions vs. Measures, Discrete vs. Continuous data pills",
          "Dual-axis charts, bullet graphs, heat maps & spatial geospatial maps",
          "Basic calculated fields, table calculations & quick table calculations"
        ]
      },
      {
        day: "Day 2",
        focus: "Level of Detail (LOD) & Interactive Storytelling",
        topics: [
          "Mastering LOD Expressions: FIXED, INCLUDE, EXCLUDE calculations",
          "Dynamic parameters, set actions, and parameter actions",
          "Dashboard layout containers (Tiled vs. Floating), visual hierarchy",
          "Publishing to Tableau Server / Cloud, user permissions & alerts"
        ]
      }
    ]
  },
  {
    id: "power-platform",
    title: "Microsoft Power Platform & Copilot Automation Masterclass",
    shortTitle: "Power Platform Masterclass",
    category: "Automation & Productivity",
    duration: "3 Days",
    hours: "24 Hours",
    level: "Advanced",
    overview: "Empower business teams to build custom low-code apps, automate manual administrative workflows, and deploy AI-driven conversational bots using Power Apps, Power Automate, and Microsoft Copilot Studio.",
    targetAudience: [
      "Process Excellence Leads & Business Analysts",
      "Citizen Developers & Operations Managers",
      "IT Project Managers & Systems Analysts"
    ],
    prerequisites: "Intermediate spreadsheet and logical workflow understanding.",
    capstoneProject: "End-to-End Enterprise Purchase Order Approval Suite: Canvas app for submission, multi-tier Power Automate approval flow, and Teams bot notifications.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "Low-Code Business Applications with Power Apps",
        topics: [
          "Power Platform ecosystem, Dataverse tables, security roles",
          "Designing responsive Canvas Apps for mobile and desktop",
          "Form controls, galleries, collections, and Power Fx formulas",
          "Connecting to SharePoint, SQL, and enterprise databases"
        ]
      },
      {
        day: "Day 2",
        focus: "Robotic Process Automation (RPA) with Power Automate",
        topics: [
          "Cloud flows: Automated, instant, and scheduled triggers",
          "Multi-stage approval flows with conditional routing in Outlook & Teams",
          "Power Automate Desktop: Automating legacy desktop apps with RPA",
          "Error handling, run-after conditions, and admin center monitoring"
        ]
      },
      {
        day: "Day 3",
        focus: "Microsoft Copilot Studio & Enterprise Chatbots",
        topics: [
          "Building intelligent conversational bots with generative answers",
          "Connecting bots to company SharePoint knowledge bases and intranet docs",
          "Triggering Power Automate flows directly from bot conversations",
          "Deploying bots to Microsoft Teams, websites, and mobile channels"
        ]
      }
    ]
  },
  {
    id: "exec-comm",
    title: "Executive Business Communication & High-Impact Pitching",
    shortTitle: "Executive Communication",
    category: "Leadership & Communication",
    duration: "2 Days",
    hours: "16 Hours",
    level: "Executive",
    overview: "A transformative leadership communication program built on the principles of Barbara Minto's Pyramid Principle. Teaches leaders to communicate with crystal clarity, brevity, and decisive impact.",
    targetAudience: [
      "Mid-to-Senior Level Corporate Managers",
      "Technical Directors Communicating with C-Suite",
      "Sales Leads & Engagement Managers"
    ],
    prerequisites: "Open to all corporate professionals.",
    capstoneProject: "Delivering a 7-minute executive pitch proposing a multi-million-dollar internal transformation initiative to a panel of mock board directors.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "The Architecture of Executive Clarity",
        topics: [
          "The Pyramid Principle: Starting with the conclusion (BLUF: Bottom Line Up Front)",
          "Structuring business arguments with MECE (Mutually Exclusive, Collectively Exhaustive)",
          "Storytelling frameworks: Situation, Complication, Question, Answer (SCQA)",
          "Condensing 50-slide decks into 3-slide executive briefing papers"
        ]
      },
      {
        day: "Day 2",
        focus: "Executive Presence, Delivery & Defensive Q&A",
        topics: [
          "Vocal gravity, tone modulation & pacing under pressure",
          "Body language, eye contact, and commanding the room (physical & virtual)",
          "Managing hostile interruptions and off-topic questions gracefully",
          "Live recorded pitch presentations with individual instructor video feedback"
        ]
      }
    ]
  },
  {
    id: "interpersonal-eq",
    title: "Interpersonal Skills & High-Performance Teamwork",
    shortTitle: "Interpersonal Skills",
    category: "Leadership & Communication",
    duration: "2 Days",
    hours: "16 Hours",
    level: "Intermediate",
    overview: "A psychology-backed workshop designed to dismantle interpersonal friction, build emotional intelligence, and foster high-trust collaboration across cross-functional enterprise teams.",
    targetAudience: [
      "Team Leaders, Scrum Masters & Project Managers",
      "High-Potential Individual Contributors",
      "Cross-Functional Departmental Teams"
    ],
    prerequisites: "Open to all corporate professionals.",
    capstoneProject: "Live fishbowl simulation resolving a multi-stakeholder project deadline crisis involving conflicting departmental priorities.",
    dayByDayCurriculum: [
      {
        day: "Day 1",
        focus: "Emotional Intelligence & Self-Awareness",
        topics: [
          "Understanding personal behavioral styles (DISC / Social Styles assessment)",
          "Identifying unconscious bias and communication blind spots",
          "Active empathetic listening: Listening to understand vs. listening to reply",
          "Giving and receiving difficult feedback without triggering defensiveness"
        ]
      },
      {
        day: "Day 2",
        focus: "Conflict Resolution & Collaborative Synergy",
        topics: [
          "The 5 Conflict Handling Modes (Thomas-Kilmann model)",
          "De-escalating emotionally charged workplace situations",
          "Building psychological safety and trust in hybrid teams",
          "Action planning for sustained interpersonal effectiveness"
        ]
      }
    ]
  }
];

export const DELIVERY_MODELS: DeliveryModel[] = [
  {
    id: "ilt",
    title: "Onsite Instructor-Led Training (ILT)",
    subtitle: "High-Touch In-Person Immersion",
    description: "Our certified master instructors deploy directly to your corporate headquarters, regional offices, or conference centers globally. Ideal for intensive team building, leadership workshops, and high-impact hands-on labs.",
    idealFor: "Executive workshops, leadership retreats, complex machinery simulations, and hands-on team building.",
    features: [
      "Dedicated certified master trainer on premise",
      "Full hardware/lab setup support and custom workshop materials",
      "Physical group exercises, roleplays, and whiteboard sessions",
      "Immediate real-time feedback and direct mentor interaction"
    ]
  },
  {
    id: "vilt",
    title: "Virtual Instructor-Led Training (vILT)",
    subtitle: "Live, Distributed Interactive Learning",
    description: "Real-time, interactive virtual classrooms connecting geographically dispersed teams worldwide. Powered by Zoom, Microsoft Teams, or Webex, featuring cloud-hosted coding labs, breakout discussions, and live polls.",
    idealFor: "Distributed global workforces, multi-city tech teams, and busy schedules requiring modular 2-4 hour daily sessions.",
    features: [
      "Live interactive audio, video & screen-share delivery",
      "Cloud-hosted sandbox labs accessible directly from web browsers",
      "Breakout room team challenges and peer problem-solving",
      "Session video recordings and digital resource repository"
    ]
  },
  {
    id: "blended",
    title: "Blended Digital Learning",
    subtitle: "The Ultimate Synergy of Pace & Depth",
    description: "Combining self-paced interactive SCORM/xAPI micro-modules with live expert masterclasses. Learners build core foundational knowledge independently, reserving live instructor time for high-value problem solving.",
    idealFor: "Large-scale organizational upskilling where minimizing lost billable hours is a paramount objective.",
    features: [
      "Self-paced interactive microlearning on your corporate LMS",
      "Live weekly cohort clinics for advanced Q&A and code reviews",
      "Continuous peer discussion boards and mentor check-ins",
      "Up to 40% reduction in overall corporate training seat time"
    ]
  },
  {
    id: "bootcamps",
    title: "Custom Enterprise Bootcamps",
    subtitle: "Accelerated Capability Transformation",
    description: "Intensive 2-to-12-week immersive academy programs tailored for fresh university campus cohorts, lateral developer onboarding, or corporate technology stack migrations.",
    idealFor: "Annual graduate engineering intakes, IT consulting firms, and enterprise digital transformation rollouts.",
    features: [
      "End-to-end curriculum design mapped to your company's tech stack",
      "Weekly milestone evaluations and capstone project defenses",
      "Dedicated teaching assistants and coding lab proctors",
      "Turnkey candidate readiness certification and grading reports"
    ]
  }
];

export const TNA_FRAMEWORK = [
  {
    step: "01",
    title: "Training Needs Analysis (TNA)",
    desc: "We assess baseline skill proficiencies, consult with department heads, and define quantifiable competency targets aligned with business KPIs."
  },
  {
    step: "02",
    title: "Curriculum Customization",
    desc: "We infuse real, sanitised client data sets, proprietary workflows, and enterprise case studies into the curriculum so exercises feel immediately relevant."
  },
  {
    step: "03",
    title: "70/30 Practical Delivery",
    desc: "Our master trainers enforce a strict 70% hands-on application / 30% theory balance, ensuring concepts convert directly into muscle memory."
  },
  {
    step: "04",
    title: "Kirkpatrick Impact Evaluation",
    desc: "We measure Level 1 learner reaction, Level 2 knowledge gains, and Level 3 on-the-job behavioral application, delivering a formal executive ROI summary."
  }
];

export const CORPORATE_TESTIMONIALS = [
  {
    quote: "3A Learning Solutions delivered a 3-week Power BI and Advanced Analytics boot camp for over 180 of our financial analysts. The curriculum customization with our actual transactional data made an immediate difference—our monthly reporting cycle dropped from 8 days to 2 days.",
    author: "Senior Vice President – Finance & Analytics",
    company: "Multinational BFSI Corporation"
  },
  {
    quote: "Their master trainers possess that rare combination of deep technical mastery and exceptional pedagogical delivery. The campus-to-corporate developer training they ran for 250 of our fresh engineering recruits compressed our time-to-billability by nearly 45 days.",
    author: "Head of Talent Development & Engineering Excellence",
    company: "Tier-1 Global IT Services Firm"
  },
  {
    quote: "The Lean Six Sigma Green Belt workshop delivered by 3A Learning Solutions was one of the highest-rated executive programs in our company's history. The 12 improvement projects mentored during the program have already generated over $850,000 in annualized cost savings.",
    author: "Global Director of Operational Excellence",
    company: "Automotive & Industrial Manufacturing Leader"
  }
];

