"use client";

import Link from "next/link";
import HeroIllustration from "./HeroIllustration";
import { COMPANY_INFO } from "@/data/companyData";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="c-hero">
      {/* Architectural Blueprint Background Grid Overlay */}
      <div className="c-hero__bg-grid" aria-hidden="true" />

      <div className="container">
        {/* =========================================================
            TWO EQUAL-WIDTH COLUMNS (50% Left / 50% Right)
            Left: Corporate Authority & High-Impact Pitch
            Right: Custom Digital Learning Architecture SVG Illustration
            ========================================================= */}
        <div className="c-hero__grid-split">
          {/* LEFT COLUMN: 50% Equal Width */}
          <div className="c-hero__col c-hero__col--text">
            {/* Live Studio Status Pill */}
            <div className="c-hero__status-pill">
              <span className="c-hero__pulse-dot" />
              <span className="c-hero__status-text">Live Studio Active</span>
              <span className="c-hero__status-sep">|</span>
              <span className="c-hero__status-highlight">ISO 9001:2015</span>
              <span className="c-hero__status-sep">|</span>
              <span className="c-hero__status-subtle">DPIIT Recognized</span>
            </div>

            {/* Grand Corporate Headline */}
            <h1 className="c-hero__title">
              Transform Workforce Capability with{" "}
              <span className="c-hero__title-gradient">
                High-Impact Custom eLearning
              </span>
              .
            </h1>

            {/* Subhead Narrative */}
            <p className="c-hero__desc">
              From SCORM/xAPI-compliant interactive courseware and 3D software simulations to mobile microlearning—we engineer digital training solutions optimized for global enterprise LMS platforms. <strong>100% source file handover with zero recurring licensing royalties.</strong>
            </p>

            {/* 3 Corporate Feature Badges with Custom SVGs */}
            <div className="c-hero__features-strip">
              {/* Feature 1: Source Files */}
              <div className="c-hero__feature-chip">
                <svg
                  className="c-hero__feature-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 7L3 10L6 13M14 7L17 10L14 13M11 6L9 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>100% Source File Handover (.story / .cptx)</span>
              </div>

              {/* Feature 2: Universal SCORM */}
              <div className="c-hero__feature-chip">
                <svg
                  className="c-hero__feature-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 6V10L13 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M16 4L18 2M2 18L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>Universal SCORM 1.2 / 2004 &amp; xAPI</span>
              </div>

              {/* Feature 3: Branching Decision Trees */}
              <div className="c-hero__feature-chip">
                <svg
                  className="c-hero__feature-icon"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="15" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="5" cy="15" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M7.5 5H10C11.5 5 12.5 7.5 12.5 10M7.5 15H10C11.5 15 12.5 12.5 12.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>Bloom&apos;s Level 3 Branching Scenarios</span>
              </div>
            </div>

            {/* High-Intent Action CTAs */}
            <div className="c-hero__cta-group">
              <Link
                href="/contact?subject=Request+Free+Pilot+Module"
                className="c-btn c-btn--primary c-btn--lg"
              >
                <span>Request Free Pilot Module</span>
                <span style={{ fontSize: "16px" }}>→</span>
              </Link>
              <Link
                href="/services"
                className="c-btn c-btn--outline c-btn--lg"
              >
                Explore Services &amp; Capabilities
              </Link>
            </div>

            {/* Verified Enterprise Social Proof Strip */}
            <div className="c-hero__social-proof">
              <div className="c-hero__proof-stat">
                <div className="c-hero__proof-num c-hero__proof-num--primary">
                  {COMPANY_INFO.metrics.professionalsTrained}
                </div>
                <div className="c-hero__proof-label">Professionals Trained</div>
              </div>

              <div className="c-hero__proof-divider" />

              <div className="c-hero__proof-stat">
                <div className="c-hero__proof-num">{COMPANY_INFO.metrics.corporateClients}</div>
                <div className="c-hero__proof-label">Enterprise Clients</div>
              </div>

              <div className="c-hero__proof-divider" />

              <div className="c-hero__proof-stat">
                <div className="c-hero__proof-num c-hero__proof-num--teal">
                  {COMPANY_INFO.metrics.clientSatisfaction}
                </div>
                <div className="c-hero__proof-label">Satisfaction Score</div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 50% Equal Width with Corporate Studio Graphic */}
          <div className="c-hero__col c-hero__col--graphic">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
