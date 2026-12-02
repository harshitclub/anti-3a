# 3A Learning Solutions — Enterprise Digital Learning & Content Studio
## Master Website Redesign & Digital Identity Transformation Plan (v7.0 — Definitive Blueprint)

---

## 1. Strategic Identity Pivot & Competitive Benchmarking

### 1.1 The Strategic Pivot
Since August 2014, **3A Learning Solutions India Pvt. Ltd** has operated as an ISO 9001:2015 certified corporate training provider specializing in the 3 P's: **Product, People, and Process**. 

To meet the demands of global enterprise procurement, the new website executes a strategic identity pivot: transforming 3A Learning Solutions into an **Enterprise Digital Learning & Custom eLearning Content Development Partner**, while retaining its established corporate training pedigree.

```
                              THE STRATEGIC POSITIONING MATRIX
┌──────────────────────────────────────┬─────────────────────────────────────────────────────────┐
│ BENCHMARK INSPIRATION                │ 3A LEARNING SOLUTIONS STRATEGIC ADAPTATION              │
├──────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ Liberate Global (liberateglobal.com) │ • Enterprise focus on 10 regulated industry sectors     │
│ "The Enterprise Authority"           │ • Framing learning as a business enabler                │
│                                      │ • Rigorous compliance (SCORM, xAPI, LMS integration)    │
├──────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ SweetRush (sweetrush.com)            │ • Human-centered instructional design & high engagement │
│ "The Creative Content Studio"        │ • Metric-driven case studies (measurable business ROI)  │
│                                      │ • In-browser interactive preview sandbox                │
├──────────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ 3A Learning Solutions (Our Core)     │ • 10-Year Enterprise Heritage (Founded August 2014)     │
│ "The Hybrid Partner"                 │ • ISO 9001:2015 Certified & DPIIT Recognized Startup    │
│                                      │ • Proven 3 P's Framework (Product, People, Process)     │
│                                      │ • Combined Strength: Custom eLearning + Corporate ILT   │
└──────────────────────────────────────┴─────────────────────────────────────────────────────────┘
```

### 1.2 Core Brand Positioning Statement
> **"3A Learning Solutions — Enterprise Digital Learning, Custom eLearning Content Development, SCORM/xAPI Architecture, and Workforce Learning Solutions."**

---

## 2. Visual Identity & Corporate Design Standard

### 2.1 Design Philosophy: Clean Enterprise Consulting Aesthetic
- **Minimal, Sharp Architectural Borders:** **Strictly minimal border-radius (`border-radius: 2px` to `4px` maximum / `rounded-sm`)**. No bubbly pills, playful curves, or large soft cards. All containers, buttons, inputs, and modals feature crisp, authoritative geometric edges.
- **Pure Vanilla CSS Architecture:** **No Tailwind CSS or third-party CSS utility frameworks.** All styling is engineered with native **Vanilla CSS**, leveraging CSS custom properties (`:root` variables), semantic class naming, and standard mobile-first `@media` queries.
- **Light-Mode Dominant with Executive Navy Contrast:** Clean white (`#FFFFFF`) and slate neutral (`#F8FAFC`) surfaces dominate the visual canvas, ensuring high legibility and transparency. Deep executive navy (`#0A1128`) is reserved for high-impact contrast sections (global footer, key metric strips, executive CTA banners).
- **Local Data Architecture (No External CMS):** All structured content (16 services, 10 industries, case studies, corporate training catalog) is stored in type-safe local TypeScript data stores (`data/*.ts`), ensuring instant Static Site Generation (SSG), sub-second page loads, zero third-party API dependencies, and 100% SEO indexability.

---

## 3. Vanilla CSS Design Tokens & Variable Architecture

All styling across the application will be governed by standardized CSS custom properties defined in `globals.css`:

```css
/* ==========================================================================
   3A Learning Solutions — Vanilla CSS Root Design Tokens
   ========================================================================== */

:root {
  /* Surface & Canvas Colors (Light Mode Default) */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  
  /* Executive Contrast Dark Canvas (Purposeful Accents) */
  --bg-navy-dark: #0a1128;
  --bg-navy-card: #111a36;

  /* Typography Colors */
  --text-headline: #0f172a;     /* Deep Corporate Charcoal */
  --text-body: #334155;         /* Highly Legible Slate Gray */
  --text-muted: #64748b;        /* Subtle Captions & Subheads */
  --text-on-dark: #f8fafc;      /* Pure / Off-white for Dark Sections */

  /* Primary Brand Accents */
  --color-primary: #1d4ed8;       /* Executive Royal Blue */
  --color-primary-hover: #1e40af; /* Deep Royal Hover */
  --color-primary-light: #eff6ff; /* Subtle Blue Tint for Active States */

  /* Status & Accreditation Accents */
  --color-accent-teal: #0d9488;  /* SCORM & ISO Certification Green */
  --color-accent-amber: #d97706; /* Priority Notices & Star Accents */

  /* Structural Borders & Geometry (Sharp Corporate Standard) */
  --border-light: #e2e8f0;       /* 1px Card & Section Border */
  --border-medium: #cbd5e1;      /* Interactive Border & Form Inputs */
  --border-radius-sm: 2px;       /* STRICT: Maximum 2px to 4px corner radius */
  --border-radius-md: 4px;       /* Absolute maximum for containers */

  /* Typography Scale */
  --font-family-base: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-size-xs: 0.75rem;       /* 12px */
  --font-size-sm: 0.875rem;      /* 14px */
  --font-size-base: 1rem;        /* 16px */
  --font-size-lg: 1.125rem;      /* 18px */
  --font-size-xl: 1.25rem;       /* 20px */
  --font-size-2xl: 1.5rem;       /* 24px */
  --font-size-3xl: 1.875rem;     /* 30px */
  --font-size-4xl: 2.25rem;      /* 36px */
  --font-size-5xl: 3rem;         /* 48px */

  /* Layout Containers */
  --container-max-width: 1240px;
  --section-padding-y: 80px;
  --section-padding-y-mobile: 48px;
}
```

---

## 4. Complete Sitemap & Route Inventory

Below is the exhaustive list of all routes that will be built on the website:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   COMPLETE ROUTE INVENTORY                                      │
├────┬───────────────────────────────────────┬────────────────────────────────────────────────────┤
│ #  │ Route URL                             │ Page Name & Core Purpose                           │
├────┼───────────────────────────────────────┼────────────────────────────────────────────────────┤
│ 1  │ /                                     │ Homepage (Enterprise Digital Learning Flagship)    │
│ 2  │ /about                                │ About Us (10-Yr Heritage, ISO 9001, 3 P's, Global) │
│ 3  │ /services                             │ Services Master Directory (16 Core Offerings)      │
│ 4  │ /services/[slug] (16 pages)           │ Dedicated Service Landing Pages                    │
│ 5  │ /industries                           │ Industries Master Hub (10 Sector Solutions)        │
│ 6  │ /industries/[slug] (10 pages)         │ 10 Dedicated Industry Vertical Pages               │
│ 7  │ /corporate                            │ Corporate Training & Workforce Enablement          │
│ 8  │ /portfolio                            │ Portfolio Showcase & Interactive Demo Sandbox      │
│ 9  │ /portfolio/[slug]                     │ Detailed Enterprise Case Study Deep-Dives          │
│ 10 │ /careers                              │ Careers Portal & Candidate Application Form        │
│ 11 │ /contact                              │ Contact Coordinates & Interactive Scope Estimator  │
│ 12 │ /privacy-policy                       │ Privacy Policy & Data Governance                   │
│ 13 │ /terms-conditions                     │ Terms & Conditions of Service                      │
└────┴───────────────────────────────────────┴────────────────────────────────────────────────────┘
```

---

## 5. The 16 Core Digital Learning Services & 10 Target Industries

### 5.1 The 16 Core Services (Grouped by Capability Pillar)
Derived directly from `info.txt`:

1. **Custom Content Development:**
   - 1. *Custom eLearning Development* (`/services/custom-elearning-development`)
   - 2. *Microlearning Solutions* (`/services/microlearning-solutions`)
   - 3. *Interactive Learning Modules* (`/services/interactive-learning-modules`)
   - 4. *Compliance Training Content* (`/services/compliance-training-content`)
   - 5. *Product & Process Training Content* (`/services/product-process-training`)
2. **Technology & LMS Integration:**
   - 6. *SCORM & xAPI Content Development* (`/services/scorm-xapi-content-development`)
   - 7. *LMS Course Creation* (`/services/lms-course-creation`)
   - 8. *Learning Analytics & Reporting* (`/services/learning-analytics-reporting`)
   - 9. *Multilingual eLearning Development* (`/services/multilingual-elearning`)
3. **Media, Simulation & Immersive Formats:**
   - 10. *Video-Based Learning* (`/services/video-based-learning`)
   - 11. *Software Simulations* (`/services/software-simulations`)
   - 12. *Gamified Learning* (`/services/gamified-learning`)
   - 13. *Assessment & Certification Programs* (`/services/assessment-certification`)
4. **Strategic L&D Services & Modernization:**
   - 14. *Instructional Design Services* (`/services/instructional-design-services`)
   - 15. *Learning Content Modernization (PPT to HTML5)* (`/services/content-modernization`)
   - 16. *Virtual Instructor-Led Training (vILT) Support* (`/services/vilt-support`)

### 5.2 The 10 Target Industries (Liberate Global Standard)
1. **BFSI (`/industries/bfsi`):** AML/KYC, fraud detection, core banking platform simulations, risk & wealth management microlearning.
2. **Pharma & Healthcare (`/industries/pharma-healthcare`):** GxP/GMP compliance, clinical protocol modules, medical representative product training, HIPAA/patient privacy.
3. **Manufacturing & Logistics (`/industries/manufacturing-logistics`):** Plant safety (OSHA/HSE), equipment handling 3D walkthroughs, warehouse SOPs, Lean Six Sigma digital badges.
4. **Retail & Consumer Goods (`/industries/retail-consumer-goods`):** Frontline store onboarding, POS software simulations, customer service scenario branching, inventory SOPs.
5. **Energy & Utilities (`/industries/energy-utilities`):** High-voltage safety, grid management simulations, renewable energy protocol training, environmental compliance.
6. **Technology & Services (`/industries/technology-services`):** Software engineer campus-to-corporate bootcamps, DevOps/Cloud microlearning, cybersecurity (ISO 27001), Agile/Scrum.
7. **Government & Public Sectors (`/industries/government-public-sectors`):** Public governance ethics, civil servant compliance training, e-Governance portal software walkthroughs, public procurement.
8. **Defence (`/industries/defence`):** High-security offline SCORM courseware, mission-critical operational SOPs, defense equipment maintenance simulations.
9. **Aviation (`/industries/aviation`):** DGCA/FAA/ICAO compliance, ground handling simulation engines, cabin crew emergency scenario modules, airport security SOPs.
10. **Education (`/industries/education`):** Institutional LMS course authoring, faculty digital pedagogy training, K-12 and higher-ed interactive digital curriculum packages.

---

## 6. The 12-Phase Step-by-Step Implementation Roadmap

The execution is organized into **12 distinct, page-by-page phases**:

```mermaid
flowchart TD
    P1["Phase 1: Global CSS & Typography Engine Setup"] --> P2["Phase 2: Master Layout & Whole Site Structure Setup"]
    P2 --> P3["Phase 3: Flagship Homepage (/)"]
    P3 --> P4["Phase 4: About Us Page (/about)"]
    P4 --> P5["Phase 5: Services Directory & 16 Detail Pages (/services/*)"]
    P5 --> P6["Phase 6: Industries Hub & 10 Dedicated Pages (/industries/*)"]
    P6 --> P7["Phase 7: Corporate Training Hub (/corporate)"]
    P7 --> P8["Phase 8: Portfolio Hub & Interactive Demo Sandbox (/portfolio)"]
    P8 --> P9["Phase 9: Careers Portal (/careers)"]
    P9 --> P10["Phase 10: Contact Us & Scope Estimator (/contact)"]
    P10 --> P11["Phase 11: Legal & Governance Pages (/privacy-policy & /terms)"]
    P11 --> P12["Phase 12: Mobile Optimization, WCAG Audit, SEO & Launch"]
```

---

### PHASE 1: Global CSS & Typography Engine Setup (`app/globals.css`)
*Objective:* Establish the foundational styling system using pure Vanilla CSS. **No React component or page code will be written in this phase—strictly preparing the complete CSS engine and font family.**

- **Key Deliverables in Phase 1:**
  1. **Font Family Setup:** Integrate clean corporate typography (`Inter` / system font stack) with defined weights (400, 500, 600, 700).
  2. **Complete CSS Custom Properties (`:root` tokens):**
     - Surfaces: `--bg-primary` (`#FFFFFF`), `--bg-secondary` (`#F8FAFC`), `--bg-tertiary` (`#F1F5F9`).
     - Dark Contrast: `--bg-navy-dark` (`#0A1128`), `--bg-navy-card` (`#111A36`).
     - Text: `--text-headline` (`#0F172A`), `--text-body` (`#334155`), `--text-muted` (`#64748B`), `--text-on-dark` (`#F8FAFC`).
     - Brand Accents: `--color-primary` (`#1D4ED8` Royal Blue), `--color-primary-hover` (`#1E40AF`), `--color-primary-light` (`#EFF6FF`).
     - Status Accents: `--color-accent-teal` (`#0D9488` for SCORM/ISO), `--color-accent-amber` (`#D97706`).
     - Geometry: `--border-radius-sm: 2px` (STRICT: max 2px–4px for sharp corporate corners).
     - Structural Borders: `--border-light: #E2E8F0`, `--border-medium: #CBD5E1`.
  3. **Universal CSS Reset & Base Rules:** Box-sizing, margin/padding resets, base font settings, fluid typography scale (`--font-size-xs` through `--font-size-5xl`).
  4. **Mobile-First Responsive Container & Grid System:**
     - Base container (`.container`) with fluid padding (16px on mobile, 24px on tablet, 32px on desktop, max-width 1240px).
     - Responsive grid utility classes (`.c-grid-1`, `.c-grid-2`, `.c-grid-3`, `.c-grid-4`).
  5. **Core Reusable UI Component Styles:**
     - Buttons: `.c-btn`, `.c-btn--primary`, `.c-btn--secondary`, `.c-btn--outline` (sharp corners, corporate padding).
     - Cards: `.c-card`, `.c-card--bordered`, `.c-card--flat` with 1px border and sharp edges.
     - Badges: `.c-badge`, `.c-badge--primary`, `.c-badge--success` (crisp rectangular tags).
     - Form Controls: `.c-input`, `.c-select`, `.c-textarea` with sharp borders and blue focus rings.

---

### PHASE 2: Master Website Layout & Whole Site Structure Setup
*Objective:* Setup the master layout structure of the entire website and establish placeholder page structures for every route, making the entire website structure immediately navigable.

- **Key Deliverables in Phase 2:**
  1. **Global Site Shell (`app/layout.tsx`):** Root HTML/body wrapper with metadata, font configuration, and global CSS import.
  2. **Top Notification Bar Component (`TopNotificationBar`):** Global top bar with 24/7 global desk (`+1 724 648 0542`), India desk (`+91 7505394360`), and ISO 9001:2015 banner.
  3. **Corporate Navigation Header (`Navbar`):**
     - Desktop view: Logo, Services dropdown (16 services), Industries dropdown (10 industries), Corporate Training link, Portfolio link, Careers link, and "Get a Quote" CTA button.
     - Mobile view: Hamburger toggle triggering a full-screen slideout menu (`MobileDrawer`) with collapsible sub-sections.
  4. **Executive Dark Navy Footer (`Footer`):** Multi-column footer with corporate profile, links to all 16 services, links to all 10 industries, office coordinates, social handles, copyright, and legal links.
  5. **Routing Skeleton for All Pages:** Create the physical folder structure and initial page layout skeletons for:
     - `app/page.tsx`
     - `app/about/page.tsx`
     - `app/services/page.tsx` & `app/services/[slug]/page.tsx` (16 service slugs)
     - `app/industries/page.tsx` & `app/industries/[slug]/page.tsx` (10 industry slugs)
     - `app/corporate/page.tsx`
     - `app/portfolio/page.tsx` & `app/portfolio/[slug]/page.tsx`
     - `app/careers/page.tsx`
     - `app/contact/page.tsx`
     - `app/privacy-policy/page.tsx` & `app/terms-conditions/page.tsx`
  6. **Shared Sub-Page Hero Banner (`PageHeader`):** Standardized hero banner for sub-pages displaying title, eyebrow tag, breadcrumbs, and call to action.

---

### PHASE 3: Flagship Homepage (`/`)
*Objective:* Build the flagship homepage that immediately establishes 3A Learning Solutions as an elite Digital Learning Studio.

- **Sections Built in Phase 3:**
  1. `HomeHero`: High-impact corporate headline, dual action buttons (`Explore Interactive Demos` & `Request a Free Pilot Module`), and embedded `CoursePlayerDemo` interactive preview.
  2. `ClientLogoStrip`: Monochrome marquee of enterprise clients across ITES, BFSI, Manufacturing, Healthcare.
  3. `StatsGrid`: 100,000+ Learners Impacted | 50,000+ Training Hours | 200+ Enterprise Clients | 15+ Global Sectors.
  4. `ServiceCardGrid`: Showcases the 6 primary digital content pillars (Custom eLearning, SCORM/xAPI, Software Sims, Microlearning, Video Learning, Content Modernization) with sharp cards and custom SVG icons.
  5. `ModernizationSlider`: Interactive split slider showing Before (dry 60-slide PPT) vs. After (dynamic SCORM micro-course).
  6. `IndustrySpotlightSection`: Sector-tailored digital learning cards linking to BFSI, Pharma, Manufacturing, Defence, Aviation, etc.
  7. `ProcessStepper`: Visual 5-stage ADDIE + Agile SAM production pipeline (Discover -> Storyboard -> Develop -> LMS QA -> Launch).
  8. `CorporateTrainingBridge`: Clean transition banner explaining 3A’s combined strength: Custom Digital Content + Instructor-Led Corporate Workshops across the 3 P's.
  9. `TestimonialSection`: Executive quotes from CLOs, HRDs, and Training Directors.
  10. `CtaBanner`: *"Claim Your Free 3-Minute Pilot Module Built for Your LMS"*.
  11. `FaqSection`: Accordion addressing enterprise development timelines, authoring tools, and LMS integration.

---

### PHASE 4: About Us Page (`/about`)
*Objective:* Build the authoritative company profile showcasing 3A’s 10-year track record since 2014, ISO 9001:2015 certification, and DPIIT recognition *(Without any personal TeamStructureSection)*.

- **Sections Built in Phase 4:**
  1. `PageHeader`: *"Pioneering Corporate & Digital Learning Excellence Since 2014"*.
  2. `FeatureSplit`: Founding journey in August 2014, ISO 9001:2015 quality commitment, and DPIIT recognition.
  3. `ThreePsGrid`: The 3 P's Framework applied to modern enterprise learning:
     - **Product (Technology):** Software simulations, cloud architecture, emerging tech.
     - **People (Behavioral):** Leadership, executive communication, workplace culture.
     - **Process (Quality):** Lean Six Sigma, ISO QMS, ITIL, Agile, process standardization.
  4. `GlobalFootprintGrid`: Direct delivery desks in India, US, UK, Canada, UAE, Nigeria, and Rwanda.
  5. `MilestoneStatsGrid`: Verified milestone metrics strip.
  6. `CtaBanner`: Connect with our enterprise learning architects.

---

### PHASE 5: Services Directory & The 16 Detail Pages (`/services` & `/services/[slug]`)
*Objective:* Build the complete digital learning services ecosystem covering all 16 offerings from `info.txt`.

- **Deliverables Built in Phase 5:**
  1. **Services Data Architecture (`data/servicesData.ts`):** Structured repository holding metadata, deliverables, authoring tools, and FAQs for all 16 services.
  2. **Services Master Directory Page (`app/services/page.tsx`):**
     - Category filter tabs (*All*, *Custom Content*, *LMS & Technology*, *Media & Simulations*, *Strategic L&D*).
     - 16-card responsive grid with sharp borders, capability lists, and "Explore Service" links.
     - Enterprise LMS compatibility strip (Moodle, Cornerstone, SuccessFactors, Docebo, Canvas).
  3. **Dynamic Service Landing Page Template (`app/services/[slug]/page.tsx`):**
     - `PageHeader` with service title, target KPIs, and `Get Scope & Pricing` CTA.
     - `FeatureSplit`: The enterprise business challenge solved.
     - `DeliverablesGrid`: What the client receives (SCORM package, source files, question banks, test reports).
     - `ProcessStepper`: Step-by-step production flow for this service.
     - `LmsBadgeList`: Verified LMS platforms supported.
     - `CaseStudySnapshot`: Real-world enterprise outcome.
     - `FaqSection`: Service-specific questions (timelines, revision cycles, formats).
     - `CtaBanner`: Direct inquiry with pre-filled service name.

---

### PHASE 6: Industries Hub & The 10 Dedicated Pages (`/industries` & `/industries/[slug]`)
*Objective:* Build the comprehensive sector solutions ecosystem for the 10 target industries.

- **Deliverables Built in Phase 6:**
  1. **Industries Data Architecture (`data/industriesData.ts`):** Complete data store for all 10 industries:
     - 1. BFSI (`/industries/bfsi`)
     - 2. Pharma & Healthcare (`/industries/pharma-healthcare`)
     - 3. Manufacturing & Logistics (`/industries/manufacturing-logistics`)
     - 4. Retail & Consumer Goods (`/industries/retail-consumer-goods`)
     - 5. Energy & Utilities (`/industries/energy-utilities`)
     - 6. Technology & Services (`/industries/technology-services`)
     - 7. Government & Public Sectors (`/industries/government-public-sectors`)
     - 8. Defence (`/industries/defence`)
     - 9. Aviation (`/industries/aviation`)
     - 10. Education (`/industries/education`)
  2. **Industries Master Directory Page (`app/industries/page.tsx`):**
     - High-impact header: *"Industry-Specific Digital Learning & Compliance Solutions"*.
     - 10 sector-focused corporate cards with key industry challenges, tailored solutions, and badges.
     - Cross-industry compliance strip (supporting POSH, GDPR, ISO 9001, GxP/GMP, IATF 16949, HIPAA, OSHA, DGCA).
  3. **Dedicated Industry Landing Page Template (`app/industries/[slug]/page.tsx`):**
     - `PageHeader`: Sector headline, regulatory context, and `Request Sector Consultation` CTA.
     - `IndustryChallengesGrid`: 3–4 sector-specific pain points.
     - `TailoredSolutionsSplit`: How 3A’s Custom Content, Simulations, and vILT solve these hurdles.
     - `SampleCurriculumAccordion`: Key module topics typically deployed for this industry.
     - `RegulatoryBadges`: Relevant industry standards addressed.
     - `IndustryCaseSnapshot`: Verifiable business result.
     - `IndustryFaqSection`: Sector procurement and integration FAQs.
     - `CtaBanner`: Direct sector inquiry.

---

### PHASE 7: Corporate Training Hub (`/corporate`)
*Objective:* Build a unified, high-impact corporate training page demonstrating 3A's established classroom, virtual, and cohort training capabilities across the 3 P's.

- **Sections Built in Phase 7:**
  1. `PageHeader`: *"Enterprise Corporate Training & Workforce Enablement"*.
  2. `StatsGrid`: 100,000+ Professionals Trained | 200+ Clients | 15+ Industries | 100% Satisfaction.
  3. `ThreePsTrainingCatalog` (Interactive Tabbed Directory):
     - **Product (Technology):** Cloud Computing, AI & Machine Learning, Big Data & Analytics, Full Stack Software Engineering, DevOps & CI/CD, Enterprise Networking, CAD & Systems Architecture.
     - **People (Behavioral & Leadership):** Executive Communication, Interpersonal Skills, Emotional Intelligence, Managerial Effectiveness, Cross-Cultural Collaboration, Conflict Resolution.
     - **Process (Quality & Operational Excellence):** Lean Six Sigma (Yellow/Green/Black Belt), ISO 9001:2015 QMS, ITIL, Agile & Scrum, PMP, Value Stream Mapping, Warehouse & Supply Chain Systems, Finance for Non-Finance Managers.
  4. `ExecutiveMasterclassSpotlight`: Highlighting 3A's flagship workshops (Power BI, Advanced Excel, Tableau, Power Platform, Communication Skills) with syllabus highlights and corporate cohort booking options.
  5. `DeliveryFormatsGrid`: 4 flexible enterprise delivery models:
     - *Onsite Instructor-Led (ILT)*
     - *Virtual Instructor-Led (vILT)*
     - *Blended Digital Learning (vILT + SCORM Modules)*
     - *Custom Corporate Cohorts & Bootcamps*
  6. `ClientLogoStrip`: Corporate training clients.
  7. `CtaBanner`: *"Schedule a Corporate Training Consultation for Your Team"*.

---

### PHASE 8: Portfolio Hub & Interactive Demo Sandbox (`/portfolio` & `/portfolio/[slug]`)
*Objective:* Build the credibility engine with in-browser playable modules and deep-dive enterprise case studies (SweetRush Standard).

- **Sections Built in Phase 8:**
  1. **Portfolio Showcase Page (`app/portfolio/page.tsx`):**
     - Filterable tabs (*All*, *Interactive eLearning*, *Simulations*, *Microlearning*, *Compliance*).
     - Sharp portfolio cards with high-res thumbnails, technical tags, and `Launch Interactive Preview` buttons.
     - `Modal` with `CoursePlayerDemo`: Embedded lightboxed player allowing prospective enterprise buyers to test-drive branching scenarios directly on the site.
  2. **Case Study Detail Page Template (`app/portfolio/[slug]/page.tsx`):**
     - Case title, Client Industry, Project Timeline, and Deliverables.
     - `MetricsBar`: 3 key data points (e.g. 98% pass rate, 42% time saved).
     - Structured narrative: *The Business Challenge -> The Instructional Strategy -> The Technical Solution*.
     - High-resolution courseware interface screenshots.
     - Stakeholder testimonial quote.
     - CTA: *"Face a similar training challenge? Talk to our architects."*

---

### PHASE 9: Careers Portal (`/careers`)
*Objective:* Attract top instructional designers, motion graphics animators, front-end developers, and corporate trainers.

- **Sections Built in Phase 9:**
  1. `PageHeader`: *"Build the Future of Enterprise Learning"*.
  2. `CultureSplit`: Why build your career at 3A Learning Solutions.
  3. `OpenPositionsGrid`: Sharp cards for active openings (Instructional Designer, Front-End Developer, Motion Graphic Designer, HR Specialist).
  4. `ApplicationForm`: Candidate intake form (Full Name, Email, Phone, Role Applied For, Resume Upload, Portfolio URL, Message).

---

### PHASE 10: Contact Us & Interactive Scope Estimator (`/contact`)
*Objective:* High-intent lead generation combining direct contact coordinates, an enterprise inquiry form, and a multi-step project scope builder.

- **Sections Built in Phase 10:**
  1. `PageHeader`: *"Connect with Our Learning Architects"*.
  2. `ContactCardsGrid`:
     - Global 24/7 Desk: `+1 724 648 0542`
     - India Corporate Desk: `+91 7505394360`
     - Email: `info@3alearningsolutions.com`
     - Regional Desk Coverage: India, US, UK, Canada, UAE, Nigeria, Rwanda.
  3. `InteractiveScopeEstimator`: 4-step project scoping tool (Service Type -> Seat Time / Module Count -> Interactivity Level -> Target LMS -> Instant Quote Request).
  4. `StandardInquiryForm`: Direct inquiry form with subject dropdown (Custom Content, Corporate Training, Consulting, Partnerships).

---

### PHASE 11: Legal & Governance Pages (`/privacy-policy` & `/terms-conditions`)
*Objective:* Full enterprise procurement and legal compliance.

- **Sections Built in Phase 11:**
  1. **Privacy Policy Page (`app/privacy-policy/page.tsx`):** GDPR and Indian IT Act aligned data collection practices, cookie disclosures, user rights, and contact details.
  2. **Terms & Conditions Page (`app/terms-conditions/page.tsx`):** Engagement terms, IP rights over courseware, delivery milestones, payment terms, and limitation of liability.

---

### PHASE 12: Mobile Optimization, WCAG Accessibility, SEO & Launch
*Objective:* Final audit, performance tuning, and launch verification.

- **Tasks Executed in Phase 12:**
  1. **Mobile-First Responsive Verification:** Complete testing across 320px, 375px, 768px, 1024px, and 1440px viewports.
  2. **WCAG 2.1 AA Accessibility Audit:** Verification of 4.5:1 color contrast, focus rings, keyboard navigability, and ARIA labels.
  3. **SEO & Structured Data:** OpenGraph meta tags, canonical links, and Schema.org JSON-LD structured data (`Organization`, `Service`, `FAQPage`).
  4. **Performance Optimization:** Asset verification, zero layout shift (CLS: 0), fast Largest Contentful Paint (LCP < 1.2s), clean production build (`npm run build`).

---

## 7. Immediate Next Step: Phase 1 Execution

When you approve this plan:
- **We will begin Phase 1:** We will create and finalize `app/globals.css` with the complete Vanilla CSS token architecture, typography hierarchy, sharp-border button/card classes, layout containers, and mobile-first media queries.
- **No React components or page code will be written in Phase 1**—strictly ensuring the CSS foundation and font family are complete, elegant, and ready.
- Once Phase 1 is reviewed and approved, we will proceed to **Phase 2: Master Website Layout & Whole Site Structure Setup**.
