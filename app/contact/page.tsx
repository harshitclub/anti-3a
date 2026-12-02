"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import InteractiveScopeEstimator from "@/components/shared/InteractiveScopeEstimator";
import { COMPANY_INFO } from "@/data/companyData";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("Custom Content Development");
  const [timeline, setTimeline] = useState("Immediate / Next 30 Days");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryRef, setInquiryRef] = useState<string | null>(null);

  const handleScopeApplied = (scopeSummary: string) => {
    setMessage((prev) =>
      prev ? `${scopeSummary}\n\nAdditional Details:\n${prev}` : scopeSummary
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedRef = `3A-INQ-${Math.floor(10000 + Math.random() * 90000)}`;
      setInquiryRef(generatedRef);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <>
      {/* 1. Executive Page Header */}
      <PageHeader
        eyebrow="Connect With Our Architects"
        title="Let's Architect Your Next Enterprise Learning Solution"
        description="Whether you need custom interactive eLearning, SCORM/xAPI packages, a software simulation sandbox, or cohort corporate training, our team is ready to assist."
        badge="24/7 Global Desk"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* 2. Direct Corporate Desks Grid */}
      <section className="c-section c-section--light" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Direct Contact Coordinates</span>
            <h2 className="c-section-title">Dedicated Corporate Desks</h2>
            <p className="c-section-subhead">
              Connect directly with our client engagement leads across designated regional desks. We guarantee a 4-business-hour response on all enterprise RFPs.
            </p>
          </div>

          <div className="c-grid-3">
            {/* Global Desk Card */}
            <div
              className="c-card c-card--hover"
              style={{
                backgroundColor: "#ffffff",
                borderTop: "4px solid var(--color-primary)",
              }}
            >
              <div className="c-flex c-flex-between" style={{ marginBottom: "12px" }}>
                <span className="c-badge c-badge--primary">24/7 Desk</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-primary)" }}>
                  Global Access
                </span>
              </div>
              <h3 style={{ fontSize: "var(--font-size-lg)", marginBottom: "4px" }}>
                {COMPANY_INFO.phonePrimaryLabel}
              </h3>
              <div
                style={{
                  fontSize: "var(--font-size-xl)",
                  fontWeight: 800,
                  marginBottom: "8px",
                  fontFamily: "var(--font-family-headline)",
                }}
              >
                <a
                  href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
                  style={{ color: "var(--color-primary)", textDecoration: "none" }}
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                Dedicated support for North America, UK, Europe &amp; international client accounts.
              </p>
            </div>

            {/* India Corporate Desk */}
            <div
              className="c-card c-card--hover"
              style={{
                backgroundColor: "#ffffff",
                borderTop: "4px solid var(--color-accent-teal)",
              }}
            >
              <div className="c-flex c-flex-between" style={{ marginBottom: "12px" }}>
                <span className="c-badge c-badge--teal">HQ Operations</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-accent-teal)" }}>
                  India Desk
                </span>
              </div>
              <h3 style={{ fontSize: "var(--font-size-lg)", marginBottom: "4px" }}>
                {COMPANY_INFO.phoneIndiaLabel}
              </h3>
              <div
                style={{
                  fontSize: "var(--font-size-xl)",
                  fontWeight: 800,
                  marginBottom: "8px",
                  fontFamily: "var(--font-family-headline)",
                }}
              >
                <a
                  href={`tel:${COMPANY_INFO.phoneIndia.replace(/\s+/g, "")}`}
                  style={{ color: "var(--color-accent-teal)", textDecoration: "none" }}
                >
                  {COMPANY_INFO.phoneIndia}
                </a>
              </div>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                HQ: New Delhi, India · Operating Hours: Mon–Sat 9:00 AM – 7:00 PM IST.
              </p>
            </div>

            {/* Email Communications */}
            <div
              className="c-card c-card--hover"
              style={{
                backgroundColor: "#ffffff",
                borderTop: "4px solid var(--text-headline)",
              }}
            >
              <div className="c-flex c-flex-between" style={{ marginBottom: "12px" }}>
                <span className="c-badge c-badge--neutral">Written RFPs</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-headline)" }}>
                  Official Email
                </span>
              </div>
              <h3 style={{ fontSize: "var(--font-size-lg)", marginBottom: "4px" }}>
                Inquiries &amp; Proposals
              </h3>
              <div
                style={{
                  fontSize: "var(--font-size-base)",
                  fontWeight: 800,
                  marginBottom: "8px",
                  fontFamily: "var(--font-family-headline)",
                }}
              >
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  style={{ color: "var(--text-headline)", textDecoration: "none" }}
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", margin: 0 }}>
                Formal RFPs, syllabus customization briefs &amp; vendor empanelment requests.
              </p>
            </div>
          </div>

          {/* 7 Regional Desks Strip */}
          <div
            style={{
              marginTop: "32px",
              padding: "16px 20px",
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--border-radius-sm)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ fontSize: "var(--font-size-xs)", fontWeight: 700, color: "var(--text-headline)", textTransform: "uppercase" }}>
              Active Client Delivery Desks:
            </div>
            <div className="c-flex c-flex-wrap c-gap-xs">
              {COMPANY_INFO.globalDesks.map((d) => (
                <span key={d.country} className="c-badge c-badge--neutral" style={{ fontSize: "11px" }}>
                  📍 {d.country} ({d.label})
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Project Scope & Timeline Estimator */}
      <section className="c-section c-section--light">
        <div className="container">
          <InteractiveScopeEstimator onScopeSelected={handleScopeApplied} />
        </div>
      </section>

      {/* 4. Enterprise Proposal Intake Form */}
      <section className="c-section c-section--muted" id="inquiry-form">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="c-section-header">
            <span className="c-eyebrow">Enterprise Intake</span>
            <h2 className="c-section-title">Submit Your Project Brief or RFP</h2>
            <p className="c-section-subhead">
              Provide project details below. Our instructional design directors will review your requirements and provide an architectural proposal with milestone timelines.
            </p>
          </div>

          <div
            className="c-card"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid var(--border-medium)",
              padding: "36px",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            {inquiryRef ? (
              <div
                style={{
                  padding: "40px 24px",
                  textAlign: "center",
                  backgroundColor: "var(--color-accent-teal-light)",
                  border: "1px solid var(--color-accent-teal-border)",
                  borderRadius: "var(--border-radius-sm)",
                }}
              >
                <div style={{ fontSize: "44px", color: "var(--color-accent-teal)", marginBottom: "12px" }}>
                  ✓
                </div>
                <h3 style={{ fontSize: "var(--font-size-2xl)", color: "var(--text-headline)", marginBottom: "8px" }}>
                  Inquiry Dispatched Successfully!
                </h3>
                <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-body)", maxWidth: "580px", margin: "0 auto 16px" }}>
                  Thank you, <strong>{fullName}</strong>. An instructional architect has been assigned to your brief. We will review your scope and respond within 4 business hours.
                </p>
                <div
                  style={{
                    display: "inline-block",
                    padding: "8px 16px",
                    backgroundColor: "#ffffff",
                    border: "1px solid var(--color-accent-teal-border)",
                    borderRadius: "var(--border-radius-sm)",
                    fontSize: "var(--font-size-xs)",
                    fontWeight: 700,
                    marginBottom: "24px",
                  }}
                >
                  Reference Tracking Code: <span style={{ color: "var(--color-primary)" }}>{inquiryRef}</span>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setInquiryRef(null);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setCompany("");
                      setMessage("");
                    }}
                    className="c-btn c-btn--outline c-btn--sm"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px",
                    marginBottom: "20px",
                  }}
                >
                  {/* Full Name */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="c-input"
                      placeholder="e.g. David Richardson"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      className="c-input"
                      placeholder="e.g. d.richardson@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      className="c-input"
                      placeholder="e.g. +1 (555) 019-2834"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Organization / Company Name *
                    </label>
                    <input
                      type="text"
                      className="c-input"
                      placeholder="e.g. Enterprise Global Systems Ltd"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </div>

                  {/* Primary Service Interest */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Primary Service Interest *
                    </label>
                    <select
                      className="c-input"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    >
                      <option value="Custom Content Development">Custom eLearning Content Development</option>
                      <option value="SCORM & xAPI Packages">SCORM &amp; xAPI Package Authoring</option>
                      <option value="Software Simulations">Software Simulation &amp; Sandbox</option>
                      <option value="Flash to HTML5 Modernization">Flash / Legacy PPT to HTML5 Conversion</option>
                      <option value="Corporate Training Cohort">Corporate Training (Product, People, Process)</option>
                      <option value="Executive Masterclass">Executive Masterclass (Power BI, Excel, etc.)</option>
                      <option value="Instructional Design Consulting">Instructional Design Consulting &amp; TNA</option>
                      <option value="General Enterprise Inquiry">General Enterprise Inquiry / Partnership</option>
                    </select>
                  </div>

                  {/* Target Implementation Timeline */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Target Timeline *
                    </label>
                    <select
                      className="c-input"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      required
                    >
                      <option value="Immediate / Next 30 Days">Immediate / Next 30 Days</option>
                      <option value="1–3 Months (Current Quarter)">1–3 Months (Current Quarter)</option>
                      <option value="3–6 Months (Next Fiscal Planning)">3–6 Months (Next Fiscal Planning)</option>
                      <option value="Exploratory / Budget Estimation">Exploratory / Budget Estimation</option>
                    </select>
                  </div>

                  {/* Project Details */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        marginBottom: "6px",
                        color: "var(--text-headline)",
                      }}
                    >
                      Project Brief, Scope &amp; Target LMS *
                    </label>
                    <textarea
                      className="c-input"
                      rows={5}
                      placeholder="Describe your audience, target LMS platform, module seat time, and current pain points (or apply from the Scope Estimator above)..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      style={{ resize: "vertical" }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                    borderTop: "1px solid var(--border-light)",
                    paddingTop: "20px",
                  }}
                >
                  <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
                    🔒 Strictly confidential. Non-Disclosure Agreements (NDAs) signed prior to project review.
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="c-btn c-btn--primary c-btn--lg"
                    style={{ borderRadius: "var(--border-radius-sm)" }}
                  >
                    {isSubmitting ? "Dispatching Brief..." : "Request Architectural Proposal →"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. Corporate Credentials & Legal Assurance */}
      <section className="c-section c-section--light">
        <div className="container">
          <div
            className="c-card"
            style={{
              padding: "32px",
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border-medium)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "24px",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>
                  Corporate Entity
                </div>
                <div style={{ fontSize: "var(--font-size-base)", fontWeight: 700, color: "var(--text-headline)" }}>
                  {COMPANY_INFO.name}
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginTop: "2px" }}>
                  Established August 2014 · 10+ Years of Operational Excellence
                </div>
              </div>

              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>
                  Quality Accreditation
                </div>
                <div style={{ fontSize: "var(--font-size-base)", fontWeight: 700, color: "var(--color-primary)" }}>
                  {COMPANY_INFO.certification}
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginTop: "2px" }}>
                  Rigorous Quality Management Systems across all deliverables
                </div>
              </div>

              <div>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>
                  Government Recognition
                </div>
                <div style={{ fontSize: "var(--font-size-base)", fontWeight: 700, color: "var(--color-accent-teal)" }}>
                  {COMPANY_INFO.dpiitStatus}
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", marginTop: "2px" }}>
                  DPIIT Certificate No: DIPP131110
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
