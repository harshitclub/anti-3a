import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import IndustriesFilterableGrid from "@/components/industries/IndustriesFilterableGrid";
import { CROSS_INDUSTRY_COMPLIANCE } from "@/data/industriesData";

export const metadata: Metadata = {
  title: "Industry Digital Learning Solutions | 10 Regulated Enterprise Sectors",
  description:
    "Audit-ready custom eLearning, software simulations, and frontline compliance training tailored for BFSI, Pharma, Manufacturing, Energy, Government, Defence, Aviation, Retail, Tech, and Education.",
};

export default function IndustriesHubPage() {
  return (
    <>
      <PageHeader
        eyebrow="Regulated Sector Capabilities"
        title="Industry-Specific Digital Learning &amp; Compliance Solutions"
        description="Enterprise-grade training architectures tailored to the exact regulatory mandates, operational bottlenecks, and workforce dynamics of 10 mission-critical enterprise verticals."
        badge="10 Regulated Verticals"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
        primaryCta={{ label: "Request Industry Consultation", href: "/contact" }}
        secondaryCta={{ label: "Explore Corporate Training", href: "/corporate" }}
      />

      {/* Main Interactive Sector Explorer */}
      <section className="c-section c-section--light">
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Enterprise Verticals</span>
            <h2 className="c-section-title">Designed for Your Operational Reality</h2>
            <p className="c-section-subhead">
              From air-gapped military intranets and FDA-validated aseptic cleanrooms to branch banking teller sandboxes and high-voltage transmission safety—select your sector below to explore tailored learning architectures.
            </p>
          </div>

          <IndustriesFilterableGrid />
        </div>
      </section>

      {/* Cross-Industry Regulatory & Audit Assurance Matrix */}
      <section className="c-section c-section--muted">
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Audit Readiness</span>
            <h2 className="c-section-title">Cross-Industry Compliance &amp; Governance Matrix</h2>
            <p className="c-section-subhead">
              We design every compliance and regulatory learning package with strict adherence to national, international, and sector-specific statutory frameworks.
            </p>
          </div>

          <div className="c-grid-2" style={{ gap: "24px", marginBottom: "48px" }}>
            {CROSS_INDUSTRY_COMPLIANCE.map((item, idx) => (
              <div
                key={idx}
                className="c-card"
                style={{
                  backgroundColor: "#ffffff",
                  borderLeft: "4px solid var(--color-primary)",
                }}
              >
                <div className="c-flex c-flex-between" style={{ marginBottom: "8px", alignItems: "baseline" }}>
                  <h4 style={{ margin: 0, color: "var(--text-headline)" }}>{item.name}</h4>
                  <span
                    className="c-badge c-badge--teal"
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    Statutory Compliant
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "var(--font-size-xs)",
                    color: "var(--color-primary)",
                    fontWeight: 600,
                    marginBottom: "8px",
                  }}
                >
                  {item.scope}
                </div>
                <p
                  style={{
                    fontSize: "var(--font-size-sm)",
                    color: "var(--text-body)",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* 4-Pillar Audit Assurance Framework */}
          <div
            className="c-card"
            style={{
              padding: "32px",
              backgroundColor: "#ffffff",
              border: "1px solid var(--border-medium)",
            }}
          >
            <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 32px" }}>
              <span className="c-badge c-badge--primary" style={{ marginBottom: "12px" }}>
                Defense-in-Depth Verification
              </span>
              <h3 style={{ fontSize: "var(--font-size-2xl)", marginBottom: "8px" }}>
                How 3A Guarantees Audit-Ready Compliance Records
              </h3>
              <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-muted)" }}>
                Regulatory audits demand undeniable proof of competency, not just checkbox completion. Every 3A compliance module incorporates four structural defense layers:
              </p>
            </div>

            <div className="c-grid-4">
              <div style={{ padding: "16px", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--border-radius-sm)" }}>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "8px" }}>01</div>
                <h5 style={{ marginBottom: "6px" }}>Non-Skippable Gates</h5>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                  Enforced media completion, locked scrub-bars, and mandatory interaction steps prevent clicking through without review.
                </p>
              </div>

              <div style={{ padding: "16px", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--border-radius-sm)" }}>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "8px" }}>02</div>
                <h5 style={{ marginBottom: "6px" }}>Randomized Question Pools</h5>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                  High-security question pools with randomized stems and distractors prevent answer sharing among cohort peers.
                </p>
              </div>

              <div style={{ padding: "16px", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--border-radius-sm)" }}>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "8px" }}>03</div>
                <h5 style={{ marginBottom: "6px" }}>xAPI Granular Telemetry</h5>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                  Interaction-level timestamping, attempt latency, and decision paths logged directly into your central LMS / LRS.
                </p>
              </div>

              <div style={{ padding: "16px", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--border-radius-sm)" }}>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "8px" }}>04</div>
                <h5 style={{ marginBottom: "6px" }}>Verifiable Credentials</h5>
                <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                  Dynamic certificate generation with unique QR verification codes for immediate validation by external compliance inspectors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Executive CTA Banner */}
      <section className="c-section c-section--dark">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="c-badge c-badge--dark" style={{ marginBottom: "16px" }}>
            15+ Industries Served Globally
          </span>
          <h2 style={{ color: "#ffffff", marginBottom: "16px" }}>
            Don&#39;t See Your Industry Listed Above?
          </h2>
          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto 32px",
              color: "var(--text-on-dark-muted)",
              fontSize: "var(--font-size-base)",
              lineHeight: 1.7,
            }}
          >
            We serve many more industries beyond the sectors showcased here—including Real Estate, Telecom, Hospitality, and specialized B2B enterprises. If you don&#39;t find your specific industry listed, simply contact us directly and our learning architects will tailor a solution for your domain.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            <Link
              href="/contact?subject=Custom+Industry+Inquiry"
              className="c-btn c-btn--primary c-btn--lg"
              style={{ borderRadius: "var(--border-radius-sm)" }}
            >
              Contact Us Directly →
            </Link>
            <Link
              href="/corporate"
              className="c-btn c-btn--outline-light c-btn--lg"
              style={{ borderRadius: "var(--border-radius-sm)" }}
            >
              Explore Corporate Training
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
