import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Terms & Conditions & Master Services Governance | 3A Learning Solutions",
  description:
    "Standard commercial terms of engagement, 100% IP source file ownership covenants, 90-day LMS conformance warranty, and legal governance for 3A Learning Solutions India Pvt. Ltd.",
};

export default function TermsConditionsPage() {
  const lastUpdated = "November 2026";

  const sections = [
    { id: "acceptance", label: "1. Acceptance & Scope of Terms" },
    { id: "services-sow", label: "2. Services & SOW Execution" },
    { id: "ip-ownership", label: "3. 100% IP & Source File Ownership" },
    { id: "confidentiality", label: "4. Confidentiality & NDAs" },
    { id: "review-uat", label: "5. Review, UAT & Milestone Sign-Off" },
    { id: "warranty-lms", label: "6. 90-Day LMS Conformance Warranty" },
    { id: "commercial-terms", label: "7. Invoicing, Taxes & Payments" },
    { id: "liability", label: "8. Limitation of Liability & Indemnity" },
    { id: "governing-law", label: "9. Governing Law & Arbitration" },
    { id: "corporate-notices", label: "10. Institutional Notices & Contact" },
  ];

  return (
    <>
      {/* 1. Header with Breadcrumb */}
      <PageHeader
        eyebrow="Commercial Governance"
        title="Terms &amp; Conditions of Engagement"
        description="Standard enterprise terms governing custom digital courseware development, corporate training engagements, intellectual property ownership, and LMS warranty guarantees."
        badge="Master Services Governance"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="c-section c-section--light">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: "48px",
              alignItems: "flex-start",
            }}
          >
            {/* Left Column: Sticky Table of Contents (Desktop) */}
            <aside
              style={{
                gridColumn: "span 4",
                position: "sticky",
                top: "100px",
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border-medium)",
                borderRadius: "var(--border-radius-md)",
                padding: "24px",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "var(--color-primary)",
                  marginBottom: "8px",
                }}
              >
                Commercial Index
              </div>
              <h4 style={{ fontSize: "var(--font-size-base)", marginBottom: "16px", color: "var(--text-headline)" }}>
                Table of Contents
              </h4>
              <nav>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    fontSize: "var(--font-size-xs)",
                  }}
                >
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        style={{
                          color: "var(--text-body)",
                          textDecoration: "none",
                          fontWeight: 500,
                          display: "block",
                          padding: "4px 0",
                          transition: "color var(--transition-fast)",
                        }}
                      >
                        {sec.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div
                style={{
                  marginTop: "24px",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--border-light)",
                  fontSize: "11px",
                  color: "var(--text-muted)",
                }}
              >
                <div><strong>Effective Date:</strong> August 2014</div>
                <div><strong>Current Revision:</strong> {lastUpdated}</div>
                <div><strong>Legal Entity:</strong> {COMPANY_INFO.name}</div>
              </div>
            </aside>

            {/* Right Column: In-Depth Legal Clauses */}
            <article
              style={{
                gridColumn: "span 8",
                lineHeight: 1.8,
                fontSize: "var(--font-size-sm)",
                color: "var(--text-body)",
              }}
            >
              {/* Section 1 */}
              <div id="acceptance" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  1. Acceptance &amp; Scope of Terms
                </h3>
                <p>
                  These Terms and Conditions constitute a legally binding agreement between {COMPANY_INFO.name} (&quot;<strong>3A Learning Solutions</strong>&quot;, &quot;<strong>Company</strong>&quot;, &quot;<strong>we</strong>&quot;, &quot;<strong>us</strong>&quot;) and the enterprise client, corporate entity, or individual (&quot;<strong>Client</strong>&quot;, &quot;<strong>you</strong>&quot;) accessing our website or engaging our professional services.
                </p>
                <p>
                  By browsing <code>3alearningsolutions.com</code>, requesting project proposals, executing Statements of Work (SOWs), or booking corporate training cohorts, you acknowledge and agree to comply with these terms. Where a formal Master Services Agreement (MSA) is executed separately between the parties, the terms of that bilateral MSA shall prevail over these general terms in the event of any specific conflict.
                </p>
              </div>

              {/* Section 2 */}
              <div id="services-sow" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  2. Services &amp; SOW Execution
                </h3>
                <p>
                  3A Learning Solutions provides custom digital learning content development, SCORM/xAPI authoring, software simulation development, flash-to-HTML5 modernization, and corporate workforce enablement (the &quot;Services&quot;). Specific project scopes, deliverables, timelines, authoring suites, milestones, and commercial fees are defined in individualized <strong>Statements of Work (SOWs)</strong> or Work Orders executed prior to project kickoff.
                </p>
              </div>

              {/* Section 3 - KEY DIFFERENTIATOR */}
              <div id="ip-ownership" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  3. 100% Intellectual Property &amp; Source File Ownership
                </h3>
                <div
                  className="c-card"
                  style={{
                    backgroundColor: "var(--color-accent-teal-light)",
                    borderLeft: "4px solid var(--color-accent-teal)",
                    padding: "20px 24px",
                    marginBottom: "16px",
                  }}
                >
                  <strong style={{ color: "var(--text-headline)", display: "block", marginBottom: "6px" }}>
                    The 3A Full IP Handover Guarantee:
                  </strong>
                  <p style={{ margin: 0, fontSize: "var(--font-size-xs)", lineHeight: 1.6, color: "var(--text-body)" }}>
                    Upon final milestone payment settlement under any custom content SOW, the Client receives <strong>100% complete, unencumbered, perpetual intellectual property ownership</strong> of all custom courseware deliverables, including editable raw authoring source files (<code>.story</code>, <code>.cptx</code>), raw Figma designs, vector illustrations, and uncompressed voiceover stems. <strong>There are zero recurring vendor licensing royalties, seat renewal taxes, or proprietary runtime lock-ins.</strong>
                  </p>
                </div>
                <p>
                  3A Learning Solutions retains ownership of its pre-existing proprietary background tools, standard software wrappers, and general-purpose code libraries. We grant the Client a perpetual, royalty-free, non-exclusive license to use, execute, modify, and host such embedded utilities solely in connection with the delivered courseware.
                </p>
              </div>

              {/* Section 4 */}
              <div id="confidentiality" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  4. Client Materials &amp; Non-Disclosure Covenants
                </h3>
                <p>
                  The Client retains sole ownership of all pre-existing documentation, Standard Operating Procedures (SOPs), technical manuals, branding logos, trade secrets, and internal training decks (&quot;Client Materials&quot;) supplied to 3A Learning Solutions. We covenant to treat all Client Materials as strictly confidential under executed Non-Disclosure Agreements (NDAs), maintaining restricted-access development environments with zero third-party disclosure.
                </p>
              </div>

              {/* Section 5 */}
              <div id="review-uat" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  5. Review Cycles, UAT &amp; Milestone Sign-Off
                </h3>
                <p>
                  Our standard ADDIE and Agile development workflows incorporate formal Client review cycles at each phase:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
                  <li><strong>Storyboard / Script Sign-off:</strong> The Client reviews and approves course outlines, visual prompts, and narrative scripts prior to multimedia production.</li>
                  <li><strong>Alpha Prototype Review:</strong> Initial functional build review focusing on visual layout, interactivity, and navigation.</li>
                  <li><strong>Beta Build &amp; User Acceptance Testing (UAT):</strong> Complete course package deployed on the Client&apos;s designated LMS sandbox for functional, tracking, and scoring verification.</li>
                  <li><strong>Gold Master Handover:</strong> Final package delivery accompanied by all source files, SCORM zips, and documentation sign-off.</li>
                </ul>
              </div>

              {/* Section 6 - KEY QUALITY ASSURANCE */}
              <div id="warranty-lms" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  6. 90-Day LMS Conformance &amp; Defect Warranty
                </h3>
                <div
                  className="c-card"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderLeft: "4px solid var(--color-primary)",
                    padding: "20px 24px",
                    marginBottom: "16px",
                  }}
                >
                  <strong style={{ color: "var(--text-headline)", display: "block", marginBottom: "6px" }}>
                    Standard 90-Day Production Warranty:
                  </strong>
                  <p style={{ margin: 0, fontSize: "var(--font-size-xs)", lineHeight: 1.6, color: "var(--text-body)" }}>
                    3A Learning Solutions warrants that all delivered SCORM 1.2, SCORM 2004, and xAPI packages shall perform in substantial conformity with agreed technical specifications and load, track completion, record assessment scores, and bookmark properly on the designated LMS platform for a period of <strong>90 calendar days following final acceptance</strong>. Any reproducible technical defects reported within this warranty window will be remediated at zero additional cost.
                  </p>
                </div>
              </div>

              {/* Section 7 */}
              <div id="commercial-terms" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  7. Invoicing, Taxes &amp; Commercial Terms
                </h3>
                <p>
                  Project fees and corporate training rates are invoiced based on agreed SOW milestone schedules (e.g., Kickoff, Storyboard Approval, Beta UAT, Final Handover). Standard payment terms are Net 30 days from invoice date unless negotiated otherwise. Applicable statutory taxes (GST in India, VAT, or local withholding taxes) are invoiced in accordance with prevailing laws.
                </p>
              </div>

              {/* Section 8 */}
              <div id="liability" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  8. Limitation of Liability &amp; Indemnification
                </h3>
                <p>
                  To the maximum extent permitted by applicable law, neither party shall be liable for indirect, incidental, consequential, special, or punitive damages (including loss of profits, data, or business opportunities). The total aggregate liability of 3A Learning Solutions arising out of or related to any SOW shall be strictly capped at the total professional fees paid by the Client to 3A under that specific SOW during the preceding twelve (12) month period.
                </p>
              </div>

              {/* Section 9 */}
              <div id="governing-law" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  9. Governing Law &amp; Dispute Resolution
                </h3>
                <p>
                  These Terms and any project SOW shall be governed by and construed in accordance with the laws of <strong>India</strong>, without regard to its conflict of law principles. The competent courts located in <strong>New Delhi, India</strong> shall have exclusive jurisdiction over any disputes arising under these terms, subject to mutual agreement to resolve commercial disputes amicably through formal arbitration under the Arbitration and Conciliation Act 1996 or recognized international arbitration bodies (e.g., SIAC, ICA).
                </p>
              </div>

              {/* Section 10 */}
              <div id="corporate-notices" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  10. Institutional Notices &amp; Legal Entity
                </h3>
                <div
                  className="c-card"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-medium)",
                    padding: "20px 24px",
                    borderRadius: "var(--border-radius-sm)",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "var(--font-size-base)", color: "var(--text-headline)", marginBottom: "4px" }}>
                    Corporate Legal &amp; Contracts Desk
                  </div>
                  <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "12px" }}>
                    {COMPANY_INFO.name} · Established August 2014
                  </div>
                  <div style={{ fontSize: "var(--font-size-sm)", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div><strong>Corporate Office:</strong> New Delhi, India</div>
                    <div><strong>Quality Accreditation:</strong> ISO 9001:2015 Certified Company</div>
                    <div><strong>Government Startup Recognition:</strong> DPIIT Certificate No: DIPP131110</div>
                    <div><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></div>
                    <div><strong>India Phone:</strong> <a href={`tel:${COMPANY_INFO.phoneIndia.replace(/\s+/g, "")}`}>{COMPANY_INFO.phoneIndia}</a></div>
                    <div><strong>Global 24/7 Desk:</strong> <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}>{COMPANY_INFO.phonePrimary}</a></div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Links */}
              <div
                style={{
                  borderTop: "1px solid var(--border-light)",
                  paddingTop: "24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <Link href="/privacy-policy" className="c-btn c-btn--outline c-btn--sm">
                  Review Privacy Policy →
                </Link>
                <Link href="/contact" className="c-btn c-btn--primary c-btn--sm">
                  Inquire with Corporate Legal Desk
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
