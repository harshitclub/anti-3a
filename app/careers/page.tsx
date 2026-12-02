import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { CareersApplicationForm } from "@/components/careers";
import { CULTURE_PILLARS } from "@/data/careersData";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Careers at 3A Learning Solutions | Join Our Digital Learning Studio",
  description:
    "Explore career opportunities at 3A Learning Solutions. Join our multidisciplinary team of instructional designers, motion graphics animators, front-end developers, and enterprise trainers. 10+ years of institutional stability.",
  keywords: [
    "Instructional Designer Careers",
    "eLearning Developer Jobs",
    "Motion Graphics Animator Jobs",
    "Corporate Trainer Careers",
    "Careers at 3A Learning Solutions",
    "EdTech Careers New Delhi",
  ],
};

const DISCIPLINES = [
  "B.Tech / M.Tech / BCA / MCA Engineering & Tech Roles",
  "BBA / MBA Business Development, HR & Operations",
  "Instructional Designers & Content Architects",
  "eLearning Developers (Storyline / Rise / HTML5)",
  "2D & 3D Motion Graphics Animators",
  "Corporate Master Trainers & Faculty",
  "Graduate Engineer Trainees (GET) & Management Trainees (MT)",
  "Freshers & College Final-Year Students Welcome",
];

export default function CareersPage() {
  return (
    <>
      {/* 1. Executive Page Header */}
      <PageHeader
        eyebrow="Join Our Team"
        title="Build Your Career at 3A Learning Solutions"
        description="Join a multidisciplinary team of instructional designers, digital learning engineers, motion animators, and enterprise trainers crafting high-impact workforce learning solutions for global organizations."
        badge="Talent Intake Open"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
        primaryCta={{ label: "Apply Directly", href: "#apply-form" }}
        secondaryCta={{ label: "Why Work With Us", href: "#why-3a" }}
      />

      {/* 2. Studio Values & Why Join Us */}
      <section className="c-section c-section--light" id="why-3a">
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Studio Culture</span>
            <h2 className="c-section-title">The Principles That Guide Our Craft</h2>
            <p className="c-section-subhead">
              Since August 2014, 3A Learning Solutions has cultivated an environment where technical precision meets instructional artistry. We value deliberate craft, transparency, and sustainable excellence.
            </p>
          </div>

          <div className="c-grid-4">
            {CULTURE_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className="c-card"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "3px solid var(--color-primary)",
                  padding: "24px 20px",
                }}
              >
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>
                  {pillar.icon}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: "var(--color-primary)",
                    marginBottom: "4px",
                  }}
                >
                  {pillar.subtitle}
                </div>
                <h3
                  style={{
                    fontSize: "var(--font-size-base)",
                    color: "var(--text-headline)",
                    marginBottom: "8px",
                    fontWeight: 700,
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core Disciplines Pill Bar */}
          <div
            style={{
              marginTop: "48px",
              padding: "24px",
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--border-radius-md)",
              border: "1px solid var(--border-light)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--text-muted)",
                marginBottom: "12px",
              }}
            >
              Key Talent Disciplines We Frequently Welcome
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              {DISCIPLINES.map((d) => (
                <span
                  key={d}
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text-headline)",
                    backgroundColor: "#ffffff",
                    border: "1px solid var(--border-medium)",
                    padding: "6px 14px",
                    borderRadius: "var(--border-radius-sm)",
                  }}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Direct Candidate Application Form */}
      <section className="c-section c-section--muted">
        <div className="container">
          <CareersApplicationForm />
        </div>
      </section>

      {/* 4. Direct HR Talent Desk Banner */}
      <section className="c-section c-section--dark">
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <span className="c-badge c-badge--dark" style={{ marginBottom: "16px" }}>
            Direct Talent Desk
          </span>
          <h2 style={{ color: "#ffffff", marginBottom: "16px" }}>
            Prefer to Email Your Resume Directly?
          </h2>
          <p
            style={{
              color: "var(--text-on-dark-muted)",
              marginBottom: "32px",
              fontSize: "var(--font-size-base)",
              lineHeight: 1.65,
            }}
          >
            Send your updated CV, portfolio link, and expected compensation directly to our talent acquisition team. We respond to every relevant applicant.
          </p>

          <div className="c-flex c-flex-wrap c-flex-center c-gap-md" style={{ marginBottom: "28px" }}>
            <a
              href={`mailto:${COMPANY_INFO.email}?subject=Candidate+Application`}
              className="c-btn c-btn--primary c-btn--lg"
              style={{ borderRadius: "var(--border-radius-sm)" }}
            >
              Email Resume to {COMPANY_INFO.email} →
            </a>
          </div>

          <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-muted)" }}>
            3A Learning Solutions India Pvt. Ltd is an equal-opportunity employer. ISO 9001:2015 Certified.
          </div>
        </div>
      </section>
    </>
  );
}
