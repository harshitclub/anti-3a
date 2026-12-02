import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "About Us | Enterprise Learning Pedigree Since 2014",
  description:
    "Established in August 2014, 3A Learning Solutions India Pvt. Ltd is an ISO 9001:2015 certified company and DPIIT recognized partner specializing in custom eLearning development, workforce training, and the 3 P's: Product, People, and Process.",
};

export default function AboutPage() {
  const qualityPillars = [
    {
      title: "Bloom's Taxonomy Cognitive Mapping",
      subtitle: "Pedagogical Depth",
      description:
        "Every module is mapped to measurable cognitive levels—from foundational recall and comprehension to complex scenario analysis and decision evaluation.",
      badge: "Instructional Science",
    },
    {
      title: "WCAG 2.1 AA Accessibility",
      subtitle: "Inclusive Design",
      description:
        "Our digital courseware adheres to international web accessibility standards, ensuring high color contrast ratios, closed captions, and keyboard-only navigation.",
      badge: "Universal Access",
    },
    {
      title: "SCORM Cloud Pre-Flight Auditing",
      subtitle: "Technical Conformance",
      description:
        "Before client delivery, all course archives are audited on SCORM Cloud across SCORM 1.2, 2004 4th Edition, and xAPI protocols to eliminate LMS tracking glitches.",
      badge: "LMS Certified",
    },
    {
      title: "ISO 9001:2015 Quality Management",
      subtitle: "Certified Consistency",
      description:
        "Standardized instructional storyboards, structured client review cycles, and documented revision checkpoints guarantee on-time delivery with zero scope drift.",
      badge: "Audited Standard",
    },
  ];

  const threePsDetails = [
    {
      pillar: "Product (Technology)",
      tag: "Technical Excellence",
      badgeColor: "c-badge--primary",
      headline: "Deep Competency Across Modern Enterprise Tech Stacks",
      description:
        "We equip technical workforces and engineers with real-world competence across Cloud Computing (AWS, Azure, GCP), Artificial Intelligence, Machine Learning, Big Data Analytics, Full Stack Engineering, DevOps, and Enterprise Software Simulations.",
      capabilities: [
        "Hands-on Cloud & Containerization Sandboxes",
        "Interactive Software Simulations (ERP, CRM, Core Banking)",
        "DevOps, CI/CD & Automated Testing Pipelines",
        "Legacy Tech Modernization (AS400, Mainframe to Cloud)",
      ],
    },
    {
      pillar: "People (Behavioral)",
      tag: "Human Leadership",
      badgeColor: "c-badge--success",
      headline: "Interpersonal & Executive Communication Mastery",
      description:
        "Technical skills produce results only when coupled with human excellence. Our behavioral digital modules and workshops cultivate emotional intelligence, active listening, executive presentation, conflict resolution, and cross-cultural collaboration.",
      capabilities: [
        "Executive Business Storytelling & Presentation Skills",
        "Emotional Intelligence (EQ) & Stress Management",
        "Cross-Cultural Global Team Collaboration",
        "Campus-to-Corporate Transition & Professional Etiquette",
      ],
    },
    {
      pillar: "Process (Optimization)",
      tag: "Operational Rigor",
      badgeColor: "c-badge--warning",
      headline: "Operational Efficiency & Standardized Quality",
      description:
        "Streamlining enterprise workflows, eliminating wasteful bottlenecks, and embedding strict quality management through Lean Six Sigma, ISO QMS, ITIL frameworks, Agile project management, and digitized Standard Operating Procedures (SOPs).",
      capabilities: [
        "Lean Six Sigma Yellow, Green & Black Belt Courseware",
        "ISO 9001:2015 QMS Awareness & Internal Auditor Preparation",
        "Value Stream Mapping (VSM) & Waste Reduction SOPs",
        "ITIL V3/V4 IT Service Management & Agile/Scrum Frameworks",
      ],
    },
  ];

  return (
    <>
      {/* 1. Page Header */}
      <PageHeader
        eyebrow="Our Story &amp; Heritage"
        title="Pioneering Corporate &amp; Digital Learning Excellence Since 2014"
        description="Established in August 2014, 3A Learning Solutions India Pvt. Ltd is an ISO 9001:2015 certified company and DPIIT recognized startup delivering custom digital courseware and workforce training across 15+ global enterprise sectors."
        badge="ISO 9001:2015 Certified"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        primaryCta={{ label: "Explore Our Solutions", href: "/services" }}
        secondaryCta={{ label: "Contact Our Architects", href: "/contact" }}
      />

      {/* 2. Company Background & Strategic Evolution */}
      <section className="c-section c-section--light">
        <div className="container">
          <div className="c-grid-2" style={{ alignItems: "center", gap: "48px" }}>
            <div>
              <span className="c-eyebrow">Enterprise Pedigree</span>
              <h2>Over a Decade of Continuous Learning Innovation</h2>
              <p style={{ fontSize: "var(--font-size-base)", lineHeight: 1.7, marginBottom: "16px" }}>
                Founded in August 2014 in New Delhi, India, <strong>3A Learning Solutions India Pvt. Ltd</strong> was established with a singular objective: to provide corporations with customized, high-retention training solutions that directly align with evolving industry demands.
              </p>
              <p style={{ fontSize: "var(--font-size-base)", lineHeight: 1.7, marginBottom: "24px" }}>
                As workforce training transitioned from traditional classroom lectures into digital, on-demand, and mobile environments, 3A expanded into a full-service <strong>Enterprise Digital Learning &amp; Custom eLearning Content Development Partner</strong>. Today, we architect standards-compliant SCORM/xAPI courseware, interactive software simulations, and high-impact video learning for multinational organizations worldwide.
              </p>

              <div className="c-flex c-flex-wrap c-gap-sm">
                <span className="c-badge c-badge--success">ISO 9001:2015 Certified</span>
                <span className="c-badge c-badge--primary">DPIIT Recognized Startup (Govt. of India)</span>
                <span className="c-badge c-badge--neutral">10+ Years of Operations</span>
                <span className="c-badge c-badge--neutral">100,000+ Learners Trained</span>
              </div>
            </div>

            <div className="c-card" style={{ padding: "36px", backgroundColor: "var(--bg-secondary)" }}>
              <span className="c-eyebrow" style={{ marginBottom: "6px" }}>Core Mission</span>
              <h3 style={{ marginBottom: "16px", fontSize: "1.35rem" }}>
                Empowering Workforces Through Instructional Rigor &amp; Technical Precision
              </h3>
              <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-body)", lineHeight: 1.7, marginBottom: "20px" }}>
                We believe corporate learning should never be a passive compliance checkbox. Our mission is to transform complex technical, behavioral, and operational knowledge into engaging, measurable digital experiences that improve employee productivity and deliver verifiable business ROI.
              </p>
              <div style={{ padding: "16px", backgroundColor: "#ffffff", border: "1px solid var(--border-light)", borderRadius: "var(--border-radius-sm)" }}>
                <div style={{ fontSize: "var(--font-size-xs)", fontWeight: 700, color: "var(--color-primary)", textTransform: "uppercase", marginBottom: "4px" }}>
                  The 3A Operating Philosophy:
                </div>
                <div style={{ fontSize: "var(--font-size-sm)", fontWeight: 700, color: "var(--text-headline)" }}>
                  Product Competency + People Leadership + Process Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 3 P's Framework in Depth */}
      <section className="c-section c-section--muted" style={{ borderTop: "1px solid var(--border-light)", borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">The Architectural Foundation</span>
            <h2 className="c-section-title">Specialization Across the 3 P&#39;s</h2>
            <p className="c-section-subhead">
              Our 3 P&#39;s framework governs our custom digital courseware design as well as our corporate cohort training programs.
            </p>
          </div>

          <div className="c-grid-3">
            {threePsDetails.map((item, idx) => (
              <div key={idx} className="c-card" style={{ backgroundColor: "#ffffff", padding: "32px" }}>
                <div className="c-flex c-flex-between" style={{ marginBottom: "14px", alignItems: "center" }}>
                  <span className={`c-badge ${item.badgeColor}`}>{item.tag}</span>
                  <span style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", fontWeight: 700 }}>
                    0{idx + 1}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>{item.pillar}</h3>
                <h4 style={{ fontSize: "var(--font-size-sm)", color: "var(--color-primary)", fontWeight: 600, marginBottom: "14px" }}>
                  {item.headline}
                </h4>
                <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-body)", lineHeight: 1.6, marginBottom: "20px" }}>
                  {item.description}
                </p>

                <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "16px", marginTop: "auto" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-headline)", marginBottom: "8px" }}>
                    Core Disciplines:
                  </div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                    {item.capabilities.map((cap, i) => (
                      <li key={i} style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", display: "flex", alignItems: "flex-start", gap: "8px" }}>
                        <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>•</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quality Assurance & Instructional Rigor */}
      <section className="c-section c-section--light">
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Enterprise Quality Standards</span>
            <h2 className="c-section-title">The 3A Quality Assurance Blueprint</h2>
            <p className="c-section-subhead">
              We uphold rigorous quality and accessibility standards to ensure every course package functions flawlessly across all platforms.
            </p>
          </div>

          <div className="c-grid-4">
            {qualityPillars.map((pillar, idx) => (
              <div key={idx} className="c-card c-card--hover">
                <span className="c-badge c-badge--primary" style={{ alignSelf: "flex-start", marginBottom: "12px" }}>
                  {pillar.badge}
                </span>
                <h4 style={{ fontSize: "1.125rem", marginBottom: "4px" }}>{pillar.title}</h4>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-primary)", fontWeight: 600, marginBottom: "10px" }}>
                  {pillar.subtitle}
                </div>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global Delivery Network (7 Country Desks) */}
      <section className="c-section c-section--muted" style={{ borderTop: "1px solid var(--border-light)", borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Worldwide Delivery Desks</span>
            <h2 className="c-section-title">Serving Enterprises Across 7 Global Coordinates</h2>
            <p className="c-section-subhead">
              Headquartered in New Delhi, India with active client coordination desks supporting corporate training across North America, Europe, Africa, and the Middle East.
            </p>
          </div>

          <div className="c-grid-3">
            {COMPANY_INFO.globalDesks.map((desk) => (
              <div key={desk.country} className="c-card" style={{ backgroundColor: "#ffffff", padding: "24px" }}>
                <div className="c-flex c-flex-between" style={{ marginBottom: "10px" }}>
                  <span className="c-badge c-badge--primary">{desk.country}</span>
                  <span style={{ fontSize: "11px", color: "var(--color-accent-teal)", fontWeight: 700 }}>Active Desk</span>
                </div>
                <h4 style={{ fontSize: "1.125rem", marginBottom: "6px" }}>{desk.label}</h4>
                <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-headline)", fontWeight: 600, marginBottom: "4px" }}>
                  <a href={`tel:${desk.phone.replace(/\s+/g, "")}`}>{desk.phone}</a>
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
                  Direct client relationship &amp; deployment coordination
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Milestone Metrics Strip */}
      <section className="c-section c-section--dark">
        <div className="container">
          <div className="c-grid-4" style={{ textAlign: "center" }}>
            <div>
              <div style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "#60a5fa" }}>
                {COMPANY_INFO.metrics.professionalsTrained}
              </div>
              <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-on-dark)", fontWeight: 700, marginTop: "6px" }}>
                Learners Impacted
              </div>
              <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)" }}>
                Classroom, virtual &amp; digital self-paced
              </div>
            </div>

            <div>
              <div style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "#60a5fa" }}>
                {COMPANY_INFO.metrics.trainingHours}
              </div>
              <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-on-dark)", fontWeight: 700, marginTop: "6px" }}>
                Learning Hours Delivered
              </div>
              <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)" }}>
                Interactive courseware &amp; instructor-led
              </div>
            </div>

            <div>
              <div style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "#60a5fa" }}>
                {COMPANY_INFO.metrics.corporateClients}
              </div>
              <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-on-dark)", fontWeight: 700, marginTop: "6px" }}>
                Corporate Organizations
              </div>
              <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)" }}>
                From enterprise enterprises to high-growth firms
              </div>
            </div>

            <div>
              <div style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "#60a5fa" }}>
                {COMPANY_INFO.metrics.clientSatisfaction}
              </div>
              <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-on-dark)", fontWeight: 700, marginTop: "6px" }}>
                Quality Track Record
              </div>
              <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)" }}>
                ISO 9001:2015 certified adherence
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Callout Consultation Banner */}
      <section className="c-section c-section--light" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <span className="c-eyebrow">Collaborate With Us</span>
          <h2 style={{ marginBottom: "16px" }}>Partner with an ISO 9001:2015 Certified Learning Architecture Team</h2>
          <p className="c-section-subhead" style={{ marginBottom: "32px" }}>
            Let us evaluate your existing training assets and design an enterprise digital learning roadmap that meets your compliance mandates and elevates your workforce capability.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            <Link href="/contact" className="c-btn c-btn--primary c-btn--lg">
              Schedule an Architecture Consultation
            </Link>
            <Link href="/services" className="c-btn c-btn--outline c-btn--lg">
              Explore Our 16 Service Lines
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
