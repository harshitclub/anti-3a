import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection Governance | 3A Learning Solutions",
  description:
    "Enterprise data protection policies, GDPR alignment, DPDP Act compliance, client confidentiality standards, and cookie disclosures for 3A Learning Solutions India Pvt. Ltd.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "November 2026";

  const sections = [
    { id: "overview", label: "1. Overview & Corporate Scope" },
    { id: "information-collected", label: "2. Information We Collect" },
    { id: "legal-basis", label: "3. Legal Basis for Processing" },
    { id: "client-materials", label: "4. Client Confidentiality & NDAs" },
    { id: "cookies", label: "5. Cookies & Tracking Technologies" },
    { id: "security-retention", label: "6. Security & Data Retention" },
    { id: "international-transfers", label: "7. Cross-Border Data Transfers" },
    { id: "user-rights", label: "8. Data Subject Rights" },
    { id: "grievance-officer", label: "9. Grievance Officer & Contact" },
  ];

  return (
    <>
      {/* 1. Header with Breadcrumb */}
      <PageHeader
        eyebrow="Data Protection Governance"
        title="Privacy Policy &amp; Data Safeguards"
        description="Comprehensive data protection governance outlining our commitment to privacy, global regulatory compliance (GDPR, DPDP Act), and client intellectual asset security."
        badge="GDPR &amp; DPDP Compliant"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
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
                Governance Index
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
                <div><strong>Last Revised:</strong> {lastUpdated}</div>
                <div><strong>Accreditation:</strong> ISO 9001:2015 QMS</div>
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
              <div id="overview" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  1. Overview &amp; Corporate Scope
                </h3>
                <p>
                  {COMPANY_INFO.name} (&quot;<strong>3A Learning Solutions</strong>&quot;, &quot;<strong>we</strong>&quot;, &quot;<strong>us</strong>&quot;, or &quot;<strong>our</strong>&quot;) operates as a premier Global Digital Learning &amp; Custom Content Development Partner and enterprise workforce training provider. Headquartered in New Delhi, India, with active delivery desks across North America, Europe, Africa, and the Middle East, we are committed to safeguarding personal information and organizational proprietary assets entrusted to us.
                </p>
                <p>
                  This Privacy Policy governs our data handling practices across our web portal (<code>3alearningsolutions.com</code>), client scoping calculators, candidate application systems, and professional services engagements. We design all our digital workflows to comply with the European Union General Data Protection Regulation (EU GDPR), United Kingdom Data Protection Act, and India&apos;s Digital Personal Data Protection Act 2023 (DPDP Act).
                </p>
              </div>

              {/* Section 2 */}
              <div id="information-collected" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  2. Information We Collect
                </h3>
                <p>
                  We collect information strictly necessary to provide customized digital learning solutions, evaluate professional candidates, and fulfill contractual corporate training mandates:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
                  <li>
                    <strong>Business Contact &amp; Scoping Data:</strong> Name, corporate email address, contact telephone number, organization name, job title, and project scoping parameters submitted via our inquiry forms or interactive project estimators.
                  </li>
                  <li>
                    <strong>Candidate Application Data:</strong> Resumes, employment histories, educational credentials, work portfolios, LinkedIn profiles, and contact details submitted through our Careers portal.
                  </li>
                  <li>
                    <strong>Technical &amp; Telemetry Data:</strong> Anonymized Internet Protocol (IP) addresses, browser variants, operating systems, and session interaction metrics collected through server logs to guarantee site security and prevent distributed denial-of-service (DDoS) attempts.
                  </li>
                  <li>
                    <strong>Enterprise Training Telemetry (Client LMS/LRS):</strong> When clients deploy our SCORM 1.2, SCORM 2004, or xAPI packages on their proprietary LMS environments, course completion timestamps, score percentages, and question attempt latencies are stored within the client&apos;s owned database or LRS, with zero telemetry captured by 3A unless explicitly commissioned for LearnOps analytics.
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div id="legal-basis" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  3. Legal Basis for Processing
                </h3>
                <p>
                  Under global data protection statutes, we process personal information under the following recognized legal bases:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
                  <li><strong>Contractual Necessity:</strong> To draft project proposals, execute Statements of Work (SOWs), and deliver custom courseware and corporate training.</li>
                  <li><strong>Legitimate Interests:</strong> To maintain secure digital infrastructure, verify candidate credentials, prevent cyber fraud, and respond to legitimate enterprise inquiries.</li>
                  <li><strong>Consent:</strong> Where explicitly provided by users for subscription communications or direct discovery calls.</li>
                  <li><strong>Statutory Compliance:</strong> To satisfy corporate governance, tax reporting, and employment verification mandates under Indian and international commercial law.</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div id="client-materials" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  4. Client Confidentiality &amp; Mutual NDAs
                </h3>
                <div
                  className="c-card"
                  style={{
                    backgroundColor: "var(--color-primary-light)",
                    borderLeft: "4px solid var(--color-primary)",
                    padding: "16px 20px",
                    marginBottom: "16px",
                  }}
                >
                  <strong style={{ color: "var(--color-primary-dark)" }}>Enterprise Confidentiality Guarantee: </strong>
                  We execute bilateral Non-Disclosure Agreements (NDAs) prior to receiving proprietary source documents, Standard Operating Procedures (SOPs), technical schematics, or banking workflows.
                </div>
                <p>
                  All client training materials, software screenshots, and proprietary datasets shared with 3A Learning Solutions for courseware authoring are treated as strictly confidential. Client assets are stored in isolated, access-restricted development repositories with role-based access control (RBAC). We never sell, monetize, disclose, or repurpose client intellectual assets for any third-party entity.
                </p>
              </div>

              {/* Section 5 */}
              <div id="cookies" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  5. Cookies &amp; Tracking Technologies
                </h3>
                <p>
                  Our website uses strictly essential and functional cookies to ensure smooth navigation, remember scoping calculator choices, and maintain CSRF security. We do not deploy invasive third-party ad-tracking cookies or data broker behavioral profiling scripts. You can configure your browser to reject cookies, though certain interactive features (such as the Course Player Demo) may have reduced functionality.
                </p>
              </div>

              {/* Section 6 */}
              <div id="security-retention" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  6. Security Safeguards &amp; Data Retention
                </h3>
                <p>
                  As an <strong>ISO 9001:2015 certified organization</strong>, we enforce stringent quality and security controls across our infrastructure:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
                  <li>All web transmissions are encrypted via Transport Layer Security (TLS 1.3 / HTTPS).</li>
                  <li>Development workstations operate with disk encryption, endpoint protection, and multi-factor authentication (MFA).</li>
                  <li>Candidate application records are retained for a maximum of 12 months for active talent matching, after which files are securely erased unless consent is renewed.</li>
                  <li>Client RFP inquiries and project correspondence are archived in accordance with statutory commercial tax and audit guidelines.</li>
                </ul>
              </div>

              {/* Section 7 */}
              <div id="international-transfers" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  7. Cross-Border Data Transfers
                </h3>
                <p>
                  When client project data or candidate files are processed across our designated global desks (India, US, UK, Canada, UAE, Nigeria, Rwanda), we ensure adequate data protection safeguards through Standard Contractual Clauses (SCCs), bilateral data processing addenda (DPAs), and strict internal data handling covenants satisfying EU and UK GDPR standards.
                </p>
              </div>

              {/* Section 8 */}
              <div id="user-rights" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  8. Data Subject Rights
                </h3>
                <p>
                  Depending on your jurisdiction (including the EU, UK, and India), you hold enforceable statutory rights regarding your personal information:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
                  <li><strong>Right to Access:</strong> Request confirmation and copies of your personal data held in our systems.</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate, incomplete, or outdated information.</li>
                  <li><strong>Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> Request deletion of your personal data where statutory retention obligations do not apply.</li>
                  <li><strong>Right to Restrict or Object to Processing:</strong> Request suspension of data processing under specific conditions.</li>
                  <li><strong>Right to Data Portability:</strong> Request transmission of your data in a structured, machine-readable format.</li>
                </ul>
              </div>

              {/* Section 9 */}
              <div id="grievance-officer" style={{ marginBottom: "40px" }}>
                <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", marginBottom: "12px" }}>
                  9. Grievance Redressal &amp; Data Protection Officer
                </h3>
                <p>
                  In accordance with the Information Technology Act 2000, the Digital Personal Data Protection Act 2023, and global privacy standards, the designated Data Governance and Grievance Officer for 3A Learning Solutions can be contacted at:
                </p>
                <div
                  className="c-card"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--border-medium)",
                    padding: "20px 24px",
                    borderRadius: "var(--border-radius-sm)",
                    marginTop: "16px",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "var(--font-size-base)", color: "var(--text-headline)", marginBottom: "4px" }}>
                    Data Governance &amp; Grievance Redressal Desk
                  </div>
                  <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginBottom: "12px" }}>
                    {COMPANY_INFO.name} · ISO 9001:2015 Certified
                  </div>
                  <div style={{ fontSize: "var(--font-size-sm)", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></div>
                    <div><strong>Corporate Telephone:</strong> <a href={`tel:${COMPANY_INFO.phoneIndia.replace(/\s+/g, "")}`}>{COMPANY_INFO.phoneIndia}</a></div>
                    <div><strong>Global Helpline:</strong> <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}>{COMPANY_INFO.phonePrimary}</a></div>
                    <div><strong>Headquarters:</strong> New Delhi, India</div>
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
                <Link href="/terms-conditions" className="c-btn c-btn--outline c-btn--sm">
                  Review Terms &amp; Conditions →
                </Link>
                <Link href="/contact" className="c-btn c-btn--primary c-btn--sm">
                  Contact Legal &amp; Governance Desk
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
