export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  pillar: "Content" | "Technology" | "Media" | "Strategy";
  pillarLabel: string;
  businessProblem: string;
  methodology: string;
  highlights: string[];
  deliverables: string[];
  idealUseCases: string[];
  authoringTools: string[];
  lmsPlatforms: string[];
  caseMetric: {
    metric: string;
    label: string;
    context: string;
  };
  faqs: ServiceFaq[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    slug: "custom-elearning-development",
    title: "Custom eLearning Development",
    shortDescription: "Interactive, learner-centric digital courses designed specifically for organizational learning objectives and workforce capability.",
    pillar: "Content",
    pillarLabel: "Custom Content Development",
    businessProblem: "Generic, off-the-shelf course catalogs fail to reflect internal processes, company culture, and proprietary systems—leading to low completion rates and zero measurable behavioral change.",
    methodology: "We collaborate with your Subject Matter Experts (SMEs) to translate complex corporate knowledge into engaging, scenario-driven digital courseware using Bloom's Taxonomy cognitive mapping and adult learning science.",
    highlights: ["Competency-aligned custom courseware", "Scenario-based branching decisions", "Mobile-responsive HTML5 architecture", "Measurable learning outcomes & quizzes"],
    deliverables: ["SCORM 1.2 & 2004 4th Edition packages", "Full handover of editable source (.story/.cptx) files", "Instructional design storyboard documents", "Assessment question banks & scoring rubrics"],
    idealUseCases: ["Employee onboarding programs", "Leadership & management transitions", "Proprietary product feature mastery", "Enterprise operational procedure rollouts"],
    authoringTools: ["Articulate Storyline 360", "Articulate Rise", "Adobe Captivate", "HTML5/CSS3/TypeScript"],
    lmsPlatforms: ["Cornerstone OnDemand", "SAP SuccessFactors", "Docebo", "Moodle", "Canvas LMS", "Workday Learning"],
    caseMetric: {
      metric: "94.8%",
      label: "Learner Completion Rate",
      context: "Achieved across 12,000 global corporate employees on first rollout."
    },
    faqs: [
      {
        question: "How involved do our internal Subject Matter Experts (SMEs) need to be?",
        answer: "We minimize SME fatigue through structured 45-minute discovery sessions. Our instructional designers extract source material, draft two-column storyboards, and only require your SMEs for milestone accuracy reviews."
      },
      {
        question: "Can custom courses be modified by our internal team later?",
        answer: "Yes, 100%. Upon final acceptance, we deliver all raw, uncompiled authoring files (.story, .cptx, layered PSD/AI graphics, audio tracks) so your internal team retains full autonomy."
      },
      {
        question: "What is the typical turnaround timeline for a 30-minute custom course?",
        answer: "A standard 20-to-30 minute custom module is delivered in 3 to 4 weeks across our discovery, storyboarding, authoring, and LMS testing cycles."
      }
    ]
  },
  {
    id: 2,
    slug: "scorm-xapi-content-development",
    title: "SCORM & xAPI Content Development",
    shortDescription: "Standards-compliant learning content that integrates seamlessly with major enterprise LMS platforms with precision tracking.",
    pillar: "Technology",
    pillarLabel: "Technology & LMS Architecture",
    businessProblem: "Faulty SCORM packaging causes tracking discrepancies, lost quiz scores, incorrect completion statuses, and frustrating learner drop-offs across enterprise LMS environments.",
    methodology: "We architect standards-conforming manifest files, JavaScript communication bridges, and xAPI statement emitters that ensure every bookmark, score, attempt, and time metric is recorded flawlessly.",
    highlights: ["SCORM 1.2 & SCORM 2004 4th Edition", "xAPI (Tin Can) custom statement emitters", "cmi5 modern standard conformance", "Zero tracking errors & bookmarking accuracy"],
    deliverables: ["LMS-tested .zip packages", "xAPI endpoint integration guides", "SCORM Cloud verification logs", "API communication schemas"],
    idealUseCases: ["High-stakes compliance audits", "Detailed behavioral telemetry collection", "Multi-LMS enterprise deployments", "External extended enterprise training"],
    authoringTools: ["Articulate Storyline 360", "Rustici SCORM Driver", "Custom JS / xAPI & cmi5 Wrappers", "SCORM Cloud Diagnostics"],
    lmsPlatforms: ["Cornerstone", "Docebo", "SAP SuccessFactors", "Moodle", "TalentLMS", "Blackboard"],
    caseMetric: {
      metric: "100%",
      label: "Tracking Accuracy",
      context: "Zero data discrepancies across 500,000+ LMS launch events verified."
    },
    faqs: [
      {
        question: "What is the difference between SCORM 1.2, SCORM 2004, xAPI, and cmi5?",
        answer: "SCORM 1.2 tracks completion, pass/fail status, score, and time with broad LMS support. SCORM 2004 adds sequencing rules and separated completion/success statuses. xAPI (Tin Can) captures granular learning statements in a Learning Record Store (LRS) across web, mobile, and simulations, while cmi5 serves as the modern xAPI profile for LMS-launched packages."
      },
      {
        question: "Do you test course packages on SCORM Cloud prior to delivery?",
        answer: "Yes. Every single SCORM and xAPI package undergoes automated and manual diagnostic testing on SCORM Cloud across desktop, tablet, and mobile browsers before delivery."
      }
    ]
  },
  {
    id: 3,
    slug: "lms-course-creation",
    title: "LMS Course Creation",
    shortDescription: "Complete learning modules developed and optimized for Moodle, SAP SuccessFactors, Docebo, Cornerstone, and Canvas.",
    pillar: "Technology",
    pillarLabel: "Technology & LMS Architecture",
    businessProblem: "Companies struggle with tedious LMS course building, incorrect gradebook configurations, missing completion prerequisites, and unoptimized course navigation.",
    methodology: "We handle the entire end-to-end LMS course architecture: building structured modules, uploading SCORM packages, configuring question banks, setting completion criteria, and styling branded certificates.",
    highlights: ["Turnkey LMS course structuring", "Automated certificate & badge triggers", "Gradebook & passing score configuration", "Multi-tenant catalog optimizations"],
    deliverables: ["Moodle course backups (.mbz) or SCORM/xAPI packages", "Activity configuration spreadsheets", "Digital certificate templates", "LMS administrator runbooks"],
    idealUseCases: ["Annual mandatory compliance portals", "New LMS platform migrations", "Partner & dealer certification programs", "Global corporate university rollouts"],
    authoringTools: ["Moodle Core / Workplace", "Docebo Course Builder", "SuccessFactors LMS Studio", "Cornerstone Builder"],
    lmsPlatforms: ["Moodle", "Docebo", "SAP SuccessFactors", "Cornerstone OnDemand", "Canvas LMS"],
    caseMetric: {
      metric: "60%",
      label: "Time Saved on LMS Setup",
      context: "Turnkey delivery directly into client LMS staging environments."
    },
    faqs: [
      {
        question: "Can your team build courses directly inside our LMS staging environment?",
        answer: "Yes. Our LMS engineers can work securely inside your staging instance via temporary guest admin access or provide turnkey course backup packages."
      },
      {
        question: "Do you support automated custom digital certificates upon course completion?",
        answer: "Yes, we design branded, print-ready PDF certificate templates with dynamic student name, completion date, and verification QR code triggers."
      }
    ]
  },
  {
    id: 4,
    slug: "video-based-learning",
    title: "Video-Based Learning",
    shortDescription: "Professional learning videos, 2D/3D animated explainers, instructor-led recordings, and software walkthrough media.",
    pillar: "Media",
    pillarLabel: "Media & Simulation Formats",
    businessProblem: "Dense technical manuals and dry text slide decks cause cognitive overload, resulting in disengaged employees who fail to retain critical concepts.",
    methodology: "We blend visual storytelling, professional studio voiceovers, and motion graphics to explain abstract systems, procedural steps, and executive messages in dynamic, bite-sized video formats.",
    highlights: ["2D & 3D motion graphics explainers", "Studio instructor & executive recordings", "Interactive video chapters & quiz overlays", "Full HD / 4K multi-platform outputs"],
    deliverables: ["High-bitrate MP4 video files", "Burned-in & SRT closed caption files", "Uncompressed studio audio WAV masters", "Interactive video SCORM wrappers"],
    idealUseCases: ["Executive leadership addresses", "Complex machinery safety procedures", "Product mechanism-of-action (MoA) visualizers", "Customer service culture overhauls"],
    authoringTools: ["Adobe After Effects", "Adobe Premiere Pro", "Vyond Animation Suite", "Cinema 4D / Blender"],
    lmsPlatforms: ["All LMS platforms supporting MP4, Vimeo OTT, or SCORM embedded video"],
    caseMetric: {
      metric: "3.2x",
      label: "Higher Knowledge Retention",
      context: "Compared to static text and slide deck reading formats."
    },
    faqs: [
      {
        question: "Can you add interactive quiz questions directly inside the video?",
        answer: "Yes. Using interactive video wrappers, we can pause the video at specific timestamps, present knowledge checks, and branch the video based on the learner's response."
      },
      {
        question: "Do you provide voiceovers in multiple languages and accents?",
        answer: "Yes, we partner with professional native voice actors across North American, British, Neutral Global, Indian, European, and Asian accents."
      }
    ]
  },
  {
    id: 5,
    slug: "microlearning-solutions",
    title: "Microlearning Solutions",
    shortDescription: "Short, focused 3-to-5 minute learning nuggets designed for mobile-first consumption and just-in-time reference.",
    pillar: "Content",
    pillarLabel: "Custom Content Development",
    businessProblem: "Busy corporate professionals and deskless frontline staff lack the time to sit through 60-minute training modules during active work hours.",
    methodology: "We deconstruct long-form training into single-concept, 3-to-5 minute digital modules optimized for mobile devices, enabling learners to absorb and immediately apply knowledge on the job.",
    highlights: ["Single-concept mastery design", "Mobile-first responsive cards", "Spaced repetition & quick quizzes", "High completion & low drop-off rates"],
    deliverables: ["Mobile-optimized HTML5 packages", "Infographic job-aid cheat sheets", "Push-notification micro-quizlets", "LMS micro-credential tracks"],
    idealUseCases: ["Retail store associate daily updates", "Sales enablement on new product features", "Safety reminders for plant workers", "Daily cyber hygiene tips for remote staff"],
    authoringTools: ["Articulate Rise 360", "Custom Mobile HTML5", "7taps Microlearning", "Canva Enterprise"],
    lmsPlatforms: ["Cornerstone", "Docebo", "TalentLMS", "SAP SuccessFactors", "Mobile LMS Apps"],
    caseMetric: {
      metric: "91.4%",
      label: "Mobile Completion Rate",
      context: "Average completion achieved by frontline deskless workforces."
    },
    faqs: [
      {
        question: "How long should an effective microlearning module be?",
        answer: "The optimal seat time is between 3 and 5 minutes, focusing on one single actionable learning objective with an instant 2-question knowledge check."
      },
      {
        question: "Can microlearning modules be bundled into an enterprise LMS curriculum?",
        answer: "Yes. They can be packaged as standalone SCORM modules or organized into progressive learning pathways within your LMS."
      }
    ]
  },
  {
    id: 6,
    slug: "interactive-learning-modules",
    title: "Interactive Learning Modules",
    shortDescription: "Scenario-based learning, click-through decision trees, simulations, and interactive challenge assessments.",
    pillar: "Content",
    pillarLabel: "Custom Content Development",
    businessProblem: "Passive reading modules fail to cultivate critical thinking, resulting in employees who can pass multiple-choice tests but stumble in real-world workplace situations.",
    methodology: "We place learners in authentic workplace scenarios where every decision has immediate realistic consequences, fostering situational judgment, risk assessment, and behavioral change.",
    highlights: ["Branching conversational trees", "Realistic consequence modeling", "Interactive drag-and-drop mechanics", "Active discovery UI & sandbox exploration"],
    deliverables: ["Interactive SCORM course archives", "Logic branching decision flowcharts", "Comprehensive learner feedback rubrics", "State-preserving bookmarking logic"],
    idealUseCases: ["Managerial conflict de-escalation", "Difficult customer service conversations", "High-stakes ethical decision making", "Medical diagnostic scenarios"],
    authoringTools: ["Articulate Storyline 360", "Adobe Captivate", "Twine Decision Mapping", "HTML5 Canvas"],
    lmsPlatforms: ["Cornerstone", "SAP SuccessFactors", "Moodle", "Docebo", "Workday"],
    caseMetric: {
      metric: "4.5 / 5",
      label: "Learner Engagement Score",
      context: "Reported in post-training evaluations across 20,000+ corporate learners."
    },
    faqs: [
      {
        question: "How complex can the branching scenarios be?",
        answer: "From simple 2-path decision trees to multi-layered simulations with 10+ diverging outcomes based on cumulative learner choices."
      },
      {
        question: "Can learners retry scenarios to explore different outcomes?",
        answer: "Yes, we include sandbox replay options allowing learners to explore alternate decision paths and understand why certain choices are superior."
      }
    ]
  },
  {
    id: 7,
    slug: "compliance-training-content",
    title: "Compliance Training Content",
    shortDescription: "Digital learning programs for POSH, cybersecurity, workplace ethics, data privacy, and global regulatory mandates.",
    pillar: "Content",
    pillarLabel: "Custom Content Development",
    businessProblem: "Mandatory compliance training is often dreadfully boring, treated as a chore, and leads to mindless clicking rather than genuine risk prevention.",
    methodology: "We reinvent compliance training using relatable human drama, legally vetted real-world case scenarios, and interactive decision points that make legal standards understandable and memorable.",
    highlights: ["POSH & Anti-Harassment compliance", "Data privacy (GDPR / DPDP Act / HIPAA)", "Cybersecurity & anti-phishing hygiene", "Audit-proof completion tracking"],
    deliverables: ["Annual compliance SCORM packages", "Pre-test diagnostic assessment banks", "Audit-ready reporting dashboards", "Customized corporate policy sign-off screens"],
    idealUseCases: ["Annual mandatory company-wide refreshers", "New hire compliance onboarding", "Anti-Bribery and FCPA training", "Workplace Diversity, Equity & Inclusion (DEI)"],
    authoringTools: ["Articulate Storyline 360", "Vyond Animation", "Adobe Captivate"],
    lmsPlatforms: ["All enterprise SCORM & xAPI compliant LMS platforms"],
    caseMetric: {
      metric: "99.1%",
      label: "Audit Pass Rate",
      context: "Achieved across enterprise clients during statutory compliance reviews."
    },
    faqs: [
      {
        question: "Are your compliance courses aligned with current legal regulations?",
        answer: "Yes, our course blueprints are structured in accordance with statutory requirements (e.g. POSH Act 2013, GDPR, DPDP Act 2023, OSHA) and can incorporate your specific internal company policies."
      },
      {
        question: "Can learners test-out of compliance modules if they already know the material?",
        answer: "Yes, we can build diagnostic pre-tests that allow seasoned employees to test-out of sections they master, saving thousands of corporate work hours."
      }
    ]
  },
  {
    id: 8,
    slug: "software-simulations",
    title: "Software Simulations",
    shortDescription: "Step-by-step interactive software training simulations for enterprise ERPs, CRMs, and internal proprietary platforms.",
    pillar: "Media",
    pillarLabel: "Media & Simulation Formats",
    businessProblem: "Training employees on live production software causes data corruption risks, system slowdowns, and high error rates during new software rollouts.",
    methodology: "We build high-fidelity interactive sandbox simulations of your enterprise tools using the 'Show-Me, Try-Me, Test-Me' framework, allowing risk-free practice in a 100% replica environment.",
    highlights: ["Show-Me (Guided visual walkthrough)", "Try-Me (Assisted interactive practice)", "Test-Me (Graded unassisted evaluation)", "Exact replica of enterprise software UIs"],
    deliverables: ["Interactive HTML5 simulation modules", "Step-by-step digital SOP job aids", "Detailed key-press & click error logs", "SCORM packages for LMS tracking"],
    idealUseCases: ["SAP, Oracle & Microsoft Dynamics ERP rollouts", "Salesforce & HubSpot CRM adoption", "Core banking & branch teller software", "Custom internal proprietary web apps"],
    authoringTools: ["Articulate Storyline 360", "Adobe Captivate", "ScreenFlow / Camtasia", "Custom Web Sandboxes"],
    lmsPlatforms: ["SuccessFactors", "Cornerstone", "Docebo", "Moodle", "Canvas"],
    caseMetric: {
      metric: "85%",
      label: "Reduction in Helpdesk Tickets",
      context: "Following major enterprise ERP rollouts with software simulations."
    },
    faqs: [
      {
        question: "What is the 'Show-Me, Try-Me, Test-Me' methodology?",
        answer: "'Show-Me' demonstrates the workflow with voiceover; 'Try-Me' guides the learner with visual hints; 'Test-Me' evaluates unassisted performance and grades errors."
      },
      {
        question: "Can simulations accommodate confidential or proprietary client data?",
        answer: "Yes. All software simulations are constructed using anonymized dummy data that mirrors real enterprise workflows without exposing confidential records."
      }
    ]
  },
  {
    id: 9,
    slug: "instructional-design-services",
    title: "Instructional Design Services",
    shortDescription: "Learning strategy, curriculum design, storyboarding, assessment design, and learner journey mapping.",
    pillar: "Strategy",
    pillarLabel: "Strategic L&D Advisory",
    businessProblem: "Organizations often possess abundant raw documentation and SME knowledge but lack the pedagogical expertise to structure it into effective learning journeys.",
    methodology: "Our senior instructional designers apply adult learning theories (Andragogy, Gagne's Nine Events, Bloom's Taxonomy) to architect engaging curricula, clear learning objectives, and rigorous storyboards.",
    highlights: ["Curriculum architecture & gap analysis", "Cognitive load optimization", "Two-column design storyboards", "Competency & skill matrix mapping"],
    deliverables: ["Comprehensive instructional design blueprints", "Two-column review storyboards", "Assessment rubrics & test strategy docs", "Learner persona journey maps"],
    idealUseCases: ["Designing new corporate academies", "Restructuring technical training curricula", "Upskilling internal L&D teams", "Transforming classroom binder content"],
    authoringTools: ["Miro / Figma", "Two-Column Storyboard Frameworks", "Bloom's Taxonomy Taxonomies"],
    lmsPlatforms: ["Universal applicability across all delivery models (ILT, vILT, eLearning)"],
    caseMetric: {
      metric: "50%",
      label: "Faster Development Velocity",
      context: "Through structured instructional storyboards before authoring begins."
    },
    faqs: [
      {
        question: "What does an instructional design storyboard look like?",
        answer: "Our storyboards feature a clear two-column layout: the left column specifies visual layouts, animations, and interactive rules; the right column contains spoken audio narration and on-screen text."
      },
      {
        question: "Can we hire your instructional designers for standalone consulting?",
        answer: "Yes, we provide standalone instructional strategy, curriculum mapping, and storyboarding services for internal corporate design teams."
      }
    ]
  },
  {
    id: 10,
    slug: "gamified-learning",
    title: "Gamified Learning",
    shortDescription: "Game mechanics, badges, challenges, quest pathways, and reward structures to boost learner engagement.",
    pillar: "Media",
    pillarLabel: "Media & Simulation Formats",
    businessProblem: "Traditional training often feels like an obligatory checklist with zero excitement, leading to low completion velocity and poor knowledge retention.",
    methodology: "We integrate game mechanics—such as experience points (XP), branching storyline quests, unlockable badges, and competitive leaderboards—to ignite intrinsic motivation and healthy peer competition.",
    highlights: ["Progression bars & XP leveling", "Storyline quest missions & puzzles", "Digital badge achievement unlocks", "Collaborative team challenge mechanics"],
    deliverables: ["Gamified SCORM course packages", "Custom digital badge vector icon suites", "Game rulebook & scoring documentation", "LMS leaderboard integration scripts"],
    idealUseCases: ["Sales team product knowledge competitions", "New hire onboarding quest journeys", "Information security awareness challenges", "Leadership simulation games"],
    authoringTools: ["Articulate Storyline 360", "HTML5 Canvas / WebGL", "Phaser.js Game Engine"],
    lmsPlatforms: ["Docebo", "Cornerstone", "Moodle Workplace", "Canvas"],
    caseMetric: {
      metric: "4x",
      label: "Increase in Daily Logins",
      context: "When corporate training programs incorporate game mechanics and quests."
    },
    faqs: [
      {
        question: "Is gamified learning suitable for serious corporate topics?",
        answer: "Absolutely. Gamification in corporate training does not mean frivolous games; it means using game psychology—clear goals, instant feedback, and progression—to master complex skills."
      },
      {
        question: "Can gamification awards integrate with our internal recognition platforms?",
        answer: "Yes, we can emit xAPI statements that trigger external rewards, Slack/Teams notifications, or digital badge updates on Credly/Badgr."
      }
    ]
  },
  {
    id: 11,
    slug: "assessment-certification",
    title: "Assessment & Certification Programs",
    shortDescription: "Rigorous diagnostic knowledge checks, adaptive question banks, and verifiable enterprise certification pathways.",
    pillar: "Media",
    pillarLabel: "Media & Simulation Formats",
    businessProblem: "Shallow, predictable multiple-choice tests allow employees to guess answers without genuinely understanding the subject matter, invalidating certification integrity.",
    methodology: "We design robust, randomized question banks spanning diverse evaluation formats—scenario-based questions, matching matrices, hot-spot identification, and multi-factor decisions—with automated verifiable digital certificates.",
    highlights: ["Randomized question pooling", "Bloom's leveled difficulty scoring", "Automated digital certificate generation", "Detailed psychometric question analysis"],
    deliverables: ["LMS-ready QTI / GIFT question archives", "Detailed assessment rubrics & answer keys", "Custom branded PDF certificate templates", "Pre & post training delta reports"],
    idealUseCases: ["Regulatory compliance licensing", "Partner & distributor technical certifications", "New hire role qualification gates", "Promotional competency assessments"],
    authoringTools: ["IMS QTI 2.1 / GIFT", "Articulate Storyline 360", "LMS Native Assessment Engines"],
    lmsPlatforms: ["Cornerstone", "Moodle", "SuccessFactors", "Docebo", "Canvas"],
    caseMetric: {
      metric: "98.2%",
      label: "Certification Integrity",
      context: "Achieved via randomized question pools and scenario evaluations."
    },
    faqs: [
      {
        question: "Can questions and answer choices be randomized for each learner?",
        answer: "Yes. Our assessment banks draw random subsets from categorized pools, ensuring that no two learners receive the exact same sequence of questions."
      },
      {
        question: "Do you support automated digital certificate issuance?",
        answer: "Yes, passing the assessment automatically triggers a branded certificate stamped with the learner's name, completion date, and score."
      }
    ]
  },
  {
    id: 12,
    slug: "content-modernization",
    title: "Learning Content Modernization",
    shortDescription: "Rapid conversion of legacy PPTs, PDFs, classroom binders, and ILT materials into modern, responsive digital assets.",
    pillar: "Strategy",
    pillarLabel: "Strategic L&D Advisory",
    businessProblem: "Enterprises possess massive archives of legacy PowerPoint slides and PDF manuals that are obsolete, unengaging, inaccessible on mobile devices, and untracked by the LMS.",
    methodology: "We audit, restructure, and convert your legacy training archives into modern, interactive HTML5/SCORM courseware, preserving technical fidelity while injecting fresh visual design, audio narration, and interactive checks.",
    highlights: ["PowerPoint to SCORM conversion", "PDF SOP manual digitization", "Brand guideline aesthetic refresh", "Zero loss of technical accuracy"],
    deliverables: ["Modern HTML5/SCORM packages", "Refreshed graphic asset libraries", "Converted digital job-aid cards", "Source-to-digital audit mapping"],
    idealUseCases: ["Migrating classroom training to online LMS", "Rebranding after corporate mergers/acquisitions", "Retiring outdated Flash courseware", "Mobilizing deskless workforce documentation"],
    authoringTools: ["Articulate Rise 360", "Articulate Storyline 360", "Adobe Illustrator", "HTML5/CSS3"],
    lmsPlatforms: ["All enterprise LMS platforms"],
    caseMetric: {
      metric: "65%",
      label: "Cost Savings vs Ground-Up Authoring",
      context: "By systematically modernizing existing enterprise training assets."
    },
    faqs: [
      {
        question: "Do we have to rewrite our content from scratch?",
        answer: "No. Our instructional team extracts your existing slides and manuals, removes redundant text, and transforms bullet points into visual interactions."
      },
      {
        question: "How fast can you convert a 100-slide PowerPoint deck?",
        answer: "Depending on interactivity level, a 100-slide deck can be modernized into 3 bite-sized SCORM micro-courses in 10 to 14 business days."
      }
    ]
  },
  {
    id: 13,
    slug: "vilt-support",
    title: "Virtual Instructor-Led Training Support",
    shortDescription: "Digital assets, interactive workbooks, breakout room activities, and companion journeys supporting virtual classroom delivery.",
    pillar: "Strategy",
    pillarLabel: "Strategic L&D Advisory",
    businessProblem: "Virtual classroom training (Zoom/Teams/Webex) often suffers from 'talking-head' fatigue, disengaged attendees, and zero structured post-session application.",
    methodology: "We design comprehensive vILT companion ecosystems: interactive fillable participant workbooks, dynamic facilitator decks with speaker notes, breakout room activities, and digital job aids that drive high virtual engagement.",
    highlights: ["Fillable digital participant workbooks", "Facilitator companion slide decks", "Breakout room collaboration prompts", "Pre-session and post-session microlearning"],
    deliverables: ["Interactive PDF participant guides", "Polished PPTX instructor decks with notes", "Virtual whiteboard templates (Miro/Mural)", "Post-session reinforcement cards"],
    idealUseCases: ["Global leadership virtual academies", "Executive masterclasses & webinars", "Virtual sales kickoff workshops", "Cross-border managerial training cohorts"],
    authoringTools: ["Adobe InDesign", "PowerPoint Master Templates", "Miro / Mural", "Zoom / Teams Apps"],
    lmsPlatforms: ["LMS virtual classroom integrations (Zoom, Microsoft Teams, Webex)"],
    caseMetric: {
      metric: "88%",
      label: "Virtual Classroom Engagement",
      context: "Active participant workbook completion measured during live cohorts."
    },
    faqs: [
      {
        question: "Can participant workbooks be completed directly on laptops or tablets?",
        answer: "Yes, our digital workbooks are interactive fillable PDFs that save responses locally without requiring specialized software."
      },
      {
        question: "Do you provide trainer facilitation notes?",
        answer: "Yes, every instructor slide includes detailed speaker notes, timing guidelines, questioning prompts, and breakout activity instructions."
      }
    ]
  },
  {
    id: 14,
    slug: "product-process-training",
    title: "Product & Process Training Content",
    shortDescription: "Learning solutions focused on rapid new hire onboarding, product adoption, standard operating procedures, and operational excellence.",
    pillar: "Content",
    pillarLabel: "Custom Content Development",
    businessProblem: "Slow employee ramp-up times and inconsistent adherence to operational SOPs lead to costly mistakes, lost sales, and customer churn.",
    methodology: "We map product feature architectures, sales playbooks, and operational SOPs into structured digital learning pathways that turn complex workflows into intuitive, step-by-step masteries.",
    highlights: ["Interactive SOP walkthroughs", "New hire 30-60-90 day digital roadmaps", "Product feature value playbooks", "Operational error reduction checklists"],
    deliverables: ["Product mastery SCORM modules", "Interactive digital SOP job aids", "Step-by-step workflow animations", "Product knowledge certification checks"],
    idealUseCases: ["New product global commercial launches", "New hire operational onboarding", "Franchise & distributor standard operating adherence", "Customer success team enablement"],
    authoringTools: ["Articulate Storyline 360", "Vyond Animation", "Adobe Illustrator"],
    lmsPlatforms: ["SuccessFactors", "Cornerstone", "Docebo", "Moodle", "Workday"],
    caseMetric: {
      metric: "45%",
      label: "Faster Time-to-Productivity",
      context: "For newly onboarded sales and operational personnel."
    },
    faqs: [
      {
        question: "Can product training be updated when new features are released?",
        answer: "Yes, we build modular architectures so single product feature updates can be swapped in without rebuilding the entire course."
      },
      {
        question: "Can these courses be accessed on mobile by field representatives?",
        answer: "Yes, all modules are responsive HTML5 and run smoothly on smartphones and tablets."
      }
    ]
  },
  {
    id: 15,
    slug: "learning-analytics-reporting",
    title: "Learning Analytics & Reporting",
    shortDescription: "Architectures for tracking learner engagement, completion rates, assessment performance, and Kirkpatrick model effectiveness.",
    pillar: "Technology",
    pillarLabel: "Technology & LMS Architecture",
    businessProblem: "Corporate L&D leaders struggle to prove business training ROI to executive leadership beyond superficial 'attendance' or 'completion' numbers.",
    methodology: "We architect xAPI (Tin Can) statements, Learning Record Store (LRS) pipelines, and customized reporting dashboards that track granular learner behavior, time-on-task, question difficulty, and business performance metrics.",
    highlights: ["xAPI statement architecture", "Kirkpatrick Levels 1 to 4 measurement", "Question discrimination & difficulty indexing", "Custom executive reporting dashboards"],
    deliverables: ["Learning analytics architectural schema", "LRS integration configuration guides", "Custom Power BI / Tableau reporting templates", "Executive L&D ROI summary decks"],
    idealUseCases: ["Demonstrating training business ROI to CFOs", "Identifying confusing test questions", "Auditing regulatory compliance completion logs", "Correlating training with sales performance"],
    authoringTools: ["xAPI (Tin Can)", "Veracity LRS / Yet Analytics", "Power BI", "Tableau"],
    lmsPlatforms: ["Cornerstone", "Docebo", "Moodle Workplace", "Watershed / Veracity LRS"],
    caseMetric: {
      metric: "100%",
      label: "Audit Traceability",
      context: "Full xAPI telemetry linking training completion to job performance metrics."
    },
    faqs: [
      {
        question: "What is an LRS (Learning Record Store)?",
        answer: "An LRS is a centralized data repository that receives, stores, and reports xAPI statements about learning experiences happening inside or outside an LMS."
      },
      {
        question: "Can we track learning data in our existing business intelligence tool like Power BI?",
        answer: "Yes, we can feed structured learning telemetry directly into Power BI or Tableau to correlate training completion with business metrics."
      }
    ]
  },
  {
    id: 16,
    slug: "multilingual-elearning",
    title: "Multilingual eLearning Development",
    shortDescription: "Localization, voiceover dubbing, and cultural translation of digital learning content across 20+ global languages.",
    pillar: "Technology",
    pillarLabel: "Technology & LMS Architecture",
    businessProblem: "Global workforces struggle with English-only training, leading to misinterpretation of compliance rules, safety hazards, and alienation of international employees.",
    methodology: "We provide end-to-end localization: translating and culturally adapting instructional copy, recording native human voiceovers, synchronizing closed captions, and handling right-to-left (RTL) typography (e.g. Arabic).",
    highlights: ["20+ global languages supported", "Native professional human voiceovers", "Right-to-Left (RTL) script architecture", "Synchronized multilingual SCORM builds"],
    deliverables: ["Localized SCORM/xAPI packages", "Multi-language audio track master WAVs", "Translated SRT caption files", "Localized graphics and glossary sheets"],
    idealUseCases: ["Global multinational compliance rollouts", "Shop-floor safety training across regional languages", "International distributor enablement", "Cross-border customer service standards"],
    authoringTools: ["Articulate Storyline 360", "Trados Localization Suite", "Adobe Audition"],
    lmsPlatforms: ["All enterprise LMS platforms supporting multi-language course packages"],
    caseMetric: {
      metric: "20+",
      label: "Global Languages Delivered",
      context: "Including European, Middle Eastern, Asian, and regional Indian languages."
    },
    faqs: [
      {
        question: "Which languages does 3A Learning Solutions support?",
        answer: "We support over 20 languages including Spanish, French, German, Arabic, Japanese, Mandarin, Portuguese, Hindi, Tamil, Telugu, Marathi, and Bengali."
      },
      {
        question: "Do you use AI or human voiceovers?",
        answer: "We provide both: professional native human studio voiceovers for executive and high-stakes courses, and advanced neural AI voices for rapid, budget-friendly updates."
      }
    ]
  }
];
