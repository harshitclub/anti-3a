export interface JobOpening {
  id: string;
  reqCode: string;
  title: string;
  department: string;
  location: string;
  workplaceType: "Hybrid" | "Remote" | "Onsite";
  employmentType: "Full-Time" | "Full-Time / Consultant";
  experience: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  keyTools: string[];
}

export interface CulturePillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface EmployeePerk {
  title: string;
  description: string;
  tag: string;
}

export const OPEN_POSITIONS: JobOpening[] = [
  {
    id: "id-instructional-designer",
    reqCode: "3A-REQ-101",
    title: "Senior Instructional Designer (eLearning & Branching)",
    department: "Instructional Architecture",
    location: "New Delhi / Remote",
    workplaceType: "Remote",
    employmentType: "Full-Time",
    experience: "4–7 Years",
    summary: "Lead curriculum architecture, adult learning storyboarding, and interactive branching scenario design for Fortune 500 enterprise clients.",
    responsibilities: [
      "Conduct in-depth content discovery interviews with client Subject Matter Experts (SMEs) across regulated industries (BFSI, Pharma, Energy, Tech).",
      "Author detailed storyboard scripts, audio narration prompts, and branching decision-tree scenarios based on Bloom's Taxonomy and Gagne's 9 Events.",
      "Translate dense technical documents and compliance manuals into engaging, high-retention microlearning modules.",
      "Collaborate with graphic animators and eLearning developers to review builds against instructional blueprints."
    ],
    qualifications: [
      "Master's or Bachelor's degree in Instructional Design, Educational Technology, English, or related fields.",
      "4+ years of hands-on experience authoring storyboards for Articulate Storyline 360 and Adobe Captivate.",
      "Demonstrated portfolio of corporate eLearning storyboards, scenario-based learning, and microlearning.",
      "Exceptional English written communication and client-facing stakeholder management skills."
    ],
    keyTools: ["Articulate Storyline 360", "Adobe Captivate", "Bloom's Taxonomy", "Figma", "MS Office"]
  },
  {
    id: "id-motion-animator",
    reqCode: "3A-REQ-102",
    title: "Senior 2D & 3D Motion Graphics Animator",
    department: "Creative Studio",
    location: "New Delhi / Hybrid",
    workplaceType: "Hybrid",
    employmentType: "Full-Time",
    experience: "3–6 Years",
    summary: "Create captivating 2D kinetic explainer animations, 3D machinery simulations, and character-driven scenarios for corporate eLearning courseware.",
    responsibilities: [
      "Storyboard and animate complex technical processes, medical mechanisms of action (MoA), and industrial machinery teardowns.",
      "Design original vector illustrations, character rigs, and UI assets aligned with client corporate brand books.",
      "Produce timed motion graphics synchronized with professional studio voiceover stems.",
      "Optimize video compression and lightweight SVG vector assets for web-based SCORM player integration."
    ],
    qualifications: [
      "Diploma or Degree in Animation, Graphic Design, Fine Arts, or Digital Multimedia.",
      "3+ years of professional motion graphics experience in a creative studio or eLearning agency.",
      "Mastery of Adobe After Effects, Premiere Pro, Illustrator, and Photoshop.",
      "Working knowledge of 3D modeling and rendering in Blender or Cinema 4D is a strong plus."
    ],
    keyTools: ["Adobe After Effects", "Adobe Premiere Pro", "Blender 3D", "Illustrator", "Vyond"]
  },
  {
    id: "id-frontend-elearning",
    reqCode: "3A-REQ-103",
    title: "Front-End eLearning Developer (HTML5, SCORM & xAPI)",
    department: "Learning Technology",
    location: "New Delhi / Hybrid",
    workplaceType: "Hybrid",
    employmentType: "Full-Time",
    experience: "3–5 Years",
    summary: "Develop interactive custom HTML5 course players, in-browser software simulators, and robust SCORM 1.2/2004 and xAPI statement tracking scripts.",
    responsibilities: [
      "Build custom interactive exercises, game mechanics, and software simulators using modern HTML5, CSS3, JavaScript, and TypeScript.",
      "Implement advanced JavaScript triggers and communication wrappers for SCORM 1.2, SCORM 2004 4th Edition, and xAPI statements.",
      "Debug and verify LMS interoperability across Cornerstone OnDemand, Moodle, SAP SuccessFactors, Docebo, and Canvas.",
      "Ensure all course players strictly satisfy WCAG 2.1 AA accessibility standards (keyboard navigation, high contrast, ARIA labels)."
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, Information Technology, or equivalent practical experience.",
      "3+ years of front-end development experience with a deep understanding of browser runtime mechanics and DOM manipulation.",
      "Proven track record with SCORM API wrappers (`LMSInitialize`, `LMSSetValue`, `Commit`) and Tin Can / xAPI tincan.js libraries.",
      "Experience with modern build tooling and mobile-first responsive web development."
    ],
    keyTools: ["JavaScript / TypeScript", "HTML5 & CSS3", "SCORM 1.2 / 2004", "xAPI (Tin Can)", "SCORM Cloud"]
  },
  {
    id: "id-master-trainer",
    reqCode: "3A-REQ-104",
    title: "Corporate Master Trainer (Enterprise Cloud, AI & DevOps)",
    department: "Enterprise Workforce Training",
    location: "Pan-India / Remote",
    workplaceType: "Remote",
    employmentType: "Full-Time / Consultant",
    experience: "5–10 Years",
    summary: "Deliver advanced, hands-on corporate cohort training and bootcamps across AWS, Azure, Kubernetes, and enterprise AI engineering.",
    responsibilities: [
      "Deliver engaging 2-to-5-day corporate workshops (both onsite ILT and virtual vILT) for senior engineering teams and architects.",
      "Customize workshop syllabi and hands-on cloud labs using real client enterprise architecture scenarios.",
      "Mentor enterprise fresh-hire engineering squads through intensive multi-week campus-to-corporate developer bootcamps.",
      "Maintain industry-leading corporate CSAT scores (benchmark: 4.8/5) across all training engagements."
    ],
    qualifications: [
      "Bachelor's or Master's in Computer Science, Software Engineering, or related discipline.",
      "5+ years of active technical delivery experience with valid vendor certifications (e.g., AWS Solutions Architect Pro, Azure Solutions Architect Expert, CKA).",
      "Exceptional pedagogical presence, vocal clarity, and the ability to simplify complex architectures for technical learners.",
      "Track record of having trained over 2,000 corporate professionals."
    ],
    keyTools: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform", "Python", "Generative AI / LLMs"]
  },
  {
    id: "id-project-manager",
    reqCode: "3A-REQ-105",
    title: "eLearning Project Manager & Client Success Lead",
    department: "Delivery & Operations",
    location: "New Delhi / Hybrid",
    workplaceType: "Hybrid",
    employmentType: "Full-Time",
    experience: "4–8 Years",
    summary: "Lead end-to-end custom eLearning project delivery lifecycles from scoping and kickoff through alpha/beta QA and LMS deployment.",
    responsibilities: [
      "Manage project milestones, sprint schedules, and cross-functional studio resources (IDs, visual designers, developers, QA).",
      "Act as primary point of contact for enterprise clients across North America, Europe, and Asia-Pacific.",
      "Conduct risk assessments, track milestone sign-offs, and ensure 100% on-time, within-budget courseware handover.",
      "Maintain strict adherence to 3A's ISO 9001:2015 Quality Management System standards."
    ],
    qualifications: [
      "Bachelor's or Master's degree in Management, Engineering, or Mass Communication.",
      "4+ years of project management experience in an eLearning studio, digital agency, or IT services firm.",
      "PMP, PRINCE2, or Certified Scrum Master (CSM) certification preferred.",
      "Flawless verbal and written business communication skills with executive C-suite presence."
    ],
    keyTools: ["JIRA & Confluence", "Asana / ClickUp", "MS Project", "ISO 9001:2015 QMS", "Smartsheet"]
  },
  {
    id: "id-qa-accessibility",
    reqCode: "3A-REQ-106",
    title: "Quality Assurance (QA) & Accessibility Auditor",
    department: "Quality Assurance",
    location: "New Delhi / Remote",
    workplaceType: "Remote",
    employmentType: "Full-Time",
    experience: "2–5 Years",
    summary: "Test and certify custom eLearning packages for functional integrity, LMS SCORM/xAPI conformance, and WCAG 2.1 AA accessibility standards.",
    responsibilities: [
      "Execute functional testing across all interactive branching paths, quiz scoring algorithms, and media triggers.",
      "Perform LMS conformance audits on SCORM Cloud, Moodle, and SuccessFactors, inspecting debug communication logs.",
      "Audit courses against WCAG 2.1 AA accessibility guidelines using screen readers (JAWS, NVDA), keyboard navigation, and contrast checkers.",
      "Document detailed bug tickets in JIRA with reproduction steps and collaborate with developers for rapid remediation."
    ],
    qualifications: [
      "2+ years of software testing or eLearning QA experience.",
      "Familiarity with SCORM 1.2, SCORM 2004 4th Edition, and xAPI protocols.",
      "Knowledge of Section 508 and WCAG 2.1 AA accessibility mandates.",
      "Meticulous eye for visual alignment, typographical consistency, and grammatical accuracy."
    ],
    keyTools: ["SCORM Cloud", "JIRA", "NVDA / JAWS", "Color Contrast Analyzer", "BrowserStack"]
  }
];

export const CULTURE_PILLARS: CulturePillar[] = [
  {
    title: "Craftsmanship Over Volume",
    subtitle: "Built with Pride",
    description: "We refuse assembly-line mediocrity. Every interactive course, software simulation, and training curriculum is treated as an architectural artifact engineered with care.",
    icon: "💎"
  },
  {
    title: "Global Enterprise Exposure",
    subtitle: "Impact at Scale",
    description: "Work directly on high-stakes learning architectures for Fortune 500 banks, biopharma leaders, automotive plants, and defense institutions across 7 global regions.",
    icon: "🌐"
  },
  {
    title: "Continuous Learning & Upskilling",
    subtitle: "We Invest in You",
    description: "Company-sponsored certifications across instructional design, cloud technologies (AWS, Azure), project management, and creative software suites.",
    icon: "🚀"
  },
  {
    title: "Respect for Focus & Balance",
    subtitle: "Sustainable Excellence",
    description: "We value clear milestones, deep-work focus time, and healthy work-life integration. Hybrid and remote flexibility are built into our operational DNA.",
    icon: "⚖️"
  }
];

export const PERKS_BENEFITS: EmployeePerk[] = [
  {
    title: "Competitive Compensation & Bi-Annual Bonuses",
    description: "Industry-leading base compensation paired with bi-annual performance bonuses tied to project excellence and client satisfaction.",
    tag: "Financial"
  },
  {
    title: "Comprehensive Health & Medical Coverage",
    description: "Group medical health insurance covering you and your immediate family, including cashless hospital network coverage.",
    tag: "Wellness"
  },
  {
    title: "Annual Professional Certification Allowance",
    description: "Dedicated annual budget for industry certifications, online courses, and attending major learning tech conferences.",
    tag: "Growth"
  },
  {
    title: "High-Spec Workstations & Home Office Kit",
    description: "Top-tier computing hardware (high-spec MacBook Pro or multi-monitor Windows workstation) plus home office setup allowance.",
    tag: "Equipment"
  },
  {
    title: "Hybrid & Remote Work Autonomy",
    description: "Flexible working hours and hybrid/remote options designed around outputs, creativity, and trust rather than punch-in clocks.",
    tag: "Flexibility"
  },
  {
    title: "Institutional Stability & Proven Pedigree",
    description: "Over 10 years of consistent growth since August 2014, ISO 9001:2015 certified, and DPIIT-recognized by the Government of India.",
    tag: "Stability"
  }
];

