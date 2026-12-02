import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { SERVICES_DATA } from "@/data/servicesData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | 3A Learning Solutions`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* 1. Page Header */}
      <PageHeader
        eyebrow={`Solutions Pillar: ${service.pillarLabel}`}
        title={service.title}
        description={service.shortDescription}
        badge={service.pillar}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        primaryCta={{ label: "Request Scope & Pricing", href: "/contact" }}
        secondaryCta={{ label: "Schedule Scoping Call", href: `/contact?subject=${encodeURIComponent(service.title)}` }}
      />

      {/* 2. Business Challenge & Solution Methodology */}
      <section className="c-section c-section--light">
        <div className="container">
          <div className="c-grid-2" style={{ gap: "48px", alignItems: "flex-start" }}>
            {/* Left: Challenge & Methodology */}
            <div>
              <span className="c-eyebrow">Enterprise Context</span>
              <h2>The Operational Challenge</h2>
              <div style={{ padding: "18px 20px", backgroundColor: "#fffafb", borderLeft: "3px solid var(--color-danger)", marginBottom: "28px" }}>
                <p style={{ fontSize: "var(--font-size-sm)", color: "#7f1d1d", margin: 0, lineHeight: 1.7 }}>
                  {service.businessProblem}
                </p>
              </div>

              <span className="c-eyebrow">Our Methodology</span>
              <h2>Instructional Architecture &amp; Delivery</h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-body)", lineHeight: 1.7, marginBottom: "24px" }}>
                {service.methodology}
              </p>

              <h4 style={{ marginBottom: "12px", color: "var(--text-headline)" }}>Core Architectural Highlights:</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                {service.highlights.map((h, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "var(--font-size-sm)" }}>
                    <span style={{ color: "var(--color-primary)", fontWeight: 800 }}>✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h4 style={{ marginBottom: "12px", color: "var(--text-headline)" }}>Ideal Enterprise Use Cases:</h4>
              <div className="c-flex c-flex-wrap c-gap-xs">
                {service.idealUseCases.map((useCase, i) => (
                  <span key={i} className="c-badge c-badge--neutral">
                    {useCase}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Deliverables Checklist & Technical Profile */}
            <div className="c-card" style={{ padding: "32px", backgroundColor: "var(--bg-secondary)" }}>
              {/* Technical Profile Card */}
              <div style={{ padding: "20px", backgroundColor: "var(--bg-navy-dark)", color: "#ffffff", borderRadius: "var(--border-radius-sm)", marginBottom: "28px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#60a5fa", letterSpacing: "0.06em", marginBottom: "6px" }}>
                  Capability Pillar
                </div>
                <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "#ffffff", lineHeight: 1.25, marginBottom: "6px" }}>
                  {service.pillarLabel}
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)", lineHeight: 1.5 }}>
                  Packaged to international LMS &amp; accessibility standards (SCORM, xAPI, WCAG 2.1 AA).
                </div>
              </div>

              <h3 style={{ marginBottom: "14px", fontSize: "1.25rem" }}>Tangible Deliverables Handover</h3>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "20px" }}>
                Structured handover of LMS-ready packages and agreed editable source files upon final sign-off:
              </p>

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}>
                {service.deliverables.map((del, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "var(--font-size-sm)", fontWeight: 600 }}>
                    <span style={{ color: "var(--color-accent-teal)", fontWeight: 800 }}>•</span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              {/* Action Box */}
              <div style={{ padding: "20px", backgroundColor: "#ffffff", border: "1px solid var(--border-light)", borderRadius: "var(--border-radius-sm)" }}>
                <h4 style={{ fontSize: "var(--font-size-sm)", marginBottom: "6px" }}>Need this capability for your team?</h4>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "16px" }}>
                  Speak directly with an instructional architect to receive a tailored scoping estimate and seat-time projection.
                </p>
                <Link href="/contact" className="c-btn c-btn--primary c-btn--sm c-btn--full">
                  Request {service.title} Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tech Stack & LMS Conformance Matrix */}
      <section className="c-section c-section--muted" style={{ borderTop: "1px solid var(--border-light)", borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div className="c-grid-2" style={{ gap: "32px" }}>
            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-eyebrow" style={{ marginBottom: "6px" }}>Authoring Tool Suite</span>
              <h3 style={{ fontSize: "1.125rem", marginBottom: "12px" }}>Engineered With Industry Standards</h3>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "16px" }}>
                We use the right tool for your specific pedagogical and technical constraints:
              </p>
              <div className="c-flex c-flex-wrap c-gap-xs">
                {service.authoringTools.map((tool, i) => (
                  <span key={i} className="c-badge c-badge--primary">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-eyebrow" style={{ marginBottom: "6px" }}>LMS Integration</span>
              <h3 style={{ fontSize: "1.125rem", marginBottom: "12px" }}>Broad LMS Compatibility</h3>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "16px" }}>
                Tested on SCORM Cloud and structured for deployment across leading enterprise learning platforms:
              </p>
              <div className="c-flex c-flex-wrap c-gap-xs">
                {service.lmsPlatforms.map((lms, i) => (
                  <span key={i} className="c-badge c-badge--neutral">
                    {lms}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Service-Specific FAQs */}
      <section className="c-section c-section--light">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="c-section-header">
            <span className="c-eyebrow">Service Inquiries</span>
            <h2 className="c-section-title">Frequently Asked Questions</h2>
            <p className="c-section-subhead">
              Specific details regarding delivery models, timelines, and execution for {service.title}.
            </p>
          </div>

          <div className="c-accordion">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="c-card" style={{ marginBottom: "12px", padding: "20px" }}>
                <h4 style={{ fontSize: "var(--font-size-sm)", color: "var(--text-headline)", marginBottom: "8px" }}>
                  Q: {faq.question}
                </h4>
                <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-body)", lineHeight: 1.7, margin: 0 }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Production Lifecycle Stepper */}
      <section className="c-section c-section--muted" style={{ borderTop: "1px solid var(--border-light)" }}>
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Production Lifecycle</span>
            <h2 className="c-section-title">Our 5-Stage Delivery Process</h2>
            <p className="c-section-subhead">
              Combining the foundational rigor of ADDIE with the iterative agility of SAM.
            </p>
          </div>

          <div className="c-grid-4">
            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-badge c-badge--primary" style={{ alignSelf: "flex-start", marginBottom: "12px" }}>Stage 01</span>
              <h4>Discover &amp; Map</h4>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Audience persona analysis, performance gap identification, and Bloom&#39;s taxonomy mapping.
              </p>
            </div>
            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-badge c-badge--primary" style={{ alignSelf: "flex-start", marginBottom: "12px" }}>Stage 02</span>
              <h4>Storyboard</h4>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Two-column visual storyboards, adult learning scenarios, decision trees, and SME sign-off.
              </p>
            </div>
            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-badge c-badge--primary" style={{ alignSelf: "flex-start", marginBottom: "12px" }}>Stage 03</span>
              <h4>Author &amp; Build</h4>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Interactive HTML5 authoring, 2D/3D motion graphics, voiceover sync, and simulation sandbox creation.
              </p>
            </div>
            <div className="c-card" style={{ backgroundColor: "#ffffff" }}>
              <span className="c-badge c-badge--primary" style={{ alignSelf: "flex-start", marginBottom: "12px" }}>Stage 04 &amp; 05</span>
              <h4>LMS QA &amp; Launch</h4>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Rigorous SCORM Cloud verification, multi-device stress testing, and final asset handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Conversion Callout */}
      <section className="c-section c-section--dark">
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <span className="c-badge c-badge--dark" style={{ marginBottom: "16px" }}>Ready to Build</span>
          <h2 style={{ color: "#ffffff", marginBottom: "16px" }}>
            Let&#39;s Discuss Your {service.title} Requirement
          </h2>
          <p style={{ color: "var(--text-on-dark-muted)", marginBottom: "32px", fontSize: "var(--font-size-base)" }}>
            Our instructional designers will analyze your existing source content and provide a complimentary curriculum structure and seat-time estimate.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            <Link href="/contact" className="c-btn c-btn--primary c-btn--lg">
              Request Project Estimate
            </Link>
            <Link href="/services" className="c-btn c-btn--outline-white c-btn--lg">
              Explore All 16 Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
