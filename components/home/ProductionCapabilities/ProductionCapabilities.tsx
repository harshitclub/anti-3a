"use client";

import Link from "next/link";
import { SERVICES_DATA, ServiceItem } from "@/data/servicesData";
import "./ProductionCapabilities.css";

// The 6 flagship core capabilities
const CAPABILITIES: ServiceItem[] = SERVICES_DATA.slice(0, 6);

// Technical SVGs tailored for each capability
const CAPABILITY_SVGS: Record<string, React.ReactNode> = {
  "custom-elearning-development": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 8H13M7 11H11M7 14H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 8L18 10L16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 21H16M12 17V21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "scorm-xapi-content-development": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <path d="M16 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V8L16 3Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15 3V8H20" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 11V9M12 19V17M7 14H9M15 14H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "lms-course-creation": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <rect x="2" y="4" width="20" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="14" width="20" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="7" r="1" fill="currentColor" />
      <circle cx="9" cy="7" r="1" fill="currentColor" />
      <circle cx="6" cy="17" r="1" fill="currentColor" />
      <circle cx="9" cy="17" r="1" fill="currentColor" />
      <path d="M15 7H18M15 17H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 10V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "video-based-learning": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <polygon points="10,8 16,12 10,16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="2" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
      <line x1="2" y1="16" x2="22" y2="16" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
    </svg>
  ),
  "microlearning-solutions": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <rect x="5" y="2" width="14" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="10" y1="19" x2="14" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8" y="6" width="8" height="4" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 13H16M8 15H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  "interactive-learning-modules": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-cap__icon">
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.8 7.8L10.5 15.5M16.2 7.8L13.5 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export default function ProductionCapabilities() {
  return (
    <section className="c-cap">
      {/* Background Architectural Grid Lines */}
      <div className="c-cap__grid-bg" aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <div className="c-cap__header">
          <div className="c-cap__eyebrow-pill">
            <span className="c-cap__eyebrow-code">[ ENGINE // 01-06 ]</span>
            <span className="c-cap__eyebrow-text">Production Capabilities</span>
          </div>

          <h2 className="c-cap__title">
            Core Digital Learning &amp; Content Solutions
          </h2>

          <p className="c-cap__subtitle">
            We design, author, and package bespoke digital learning content tailored to your organizational competencies, authoring tool specifications, and target LMS platforms.
          </p>
        </div>

        {/* 6-Card Engineered Capability Deck */}
        <div className="c-cap__grid">
          {CAPABILITIES.map((service, index) => {
            const specId = `0${service.id}`;
            const iconSvg = CAPABILITY_SVGS[service.slug] || CAPABILITY_SVGS["custom-elearning-development"];

            return (
              <div key={service.slug} className="c-cap__card">
                {/* Card Architectural Header */}
                <div className="c-cap__card-header">
                  <div className="c-cap__pill-wrap">
                    <span className={`c-cap__pillar-tag c-cap__pillar-tag--${service.pillar.toLowerCase()}`}>
                      {service.pillar}
                    </span>
                    <span className="c-cap__spec-code">MOD // {specId}</span>
                  </div>

                  <div className="c-cap__icon-box">
                    {iconSvg}
                  </div>
                </div>

                {/* Capability Title */}
                <h3 className="c-cap__card-title">
                  <Link href={`/services/${service.slug}`} className="c-cap__card-title-link">
                    {service.title}
                  </Link>
                </h3>

                {/* Subhead Narrative */}
                <p className="c-cap__card-desc">
                  {service.shortDescription}
                </p>

                {/* Technical Specification Manifest (Highlights) */}
                <div className="c-cap__specs">
                  <div className="c-cap__specs-label">Architectural Highlights</div>
                  <ul className="c-cap__specs-list">
                    {service.highlights.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="c-cap__spec-item">
                        <span className="c-cap__spec-bullet">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Empirical Benchmark Metric */}
                {service.caseMetric && (
                  <div className="c-cap__metric-box">
                    <div className="c-cap__metric-left">
                      <span className="c-cap__metric-val">{service.caseMetric.metric}</span>
                      <span className="c-cap__metric-lbl">{service.caseMetric.label}</span>
                    </div>
                    <div className="c-cap__metric-badge">Verified</div>
                  </div>
                )}

                {/* Action CTA */}
                <div className="c-cap__card-footer">
                  <Link href={`/services/${service.slug}`} className="c-cap__link">
                    <span>Explore Architecture</span>
                    <span className="c-cap__link-arrow" aria-hidden="true">→</span>
                  </Link>

                  <span className="c-cap__tool-hint">
                    {service.authoringTools[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Catalog Link Banner */}
        <div className="c-cap__catalog-cta">
          <div className="c-cap__catalog-inner">
            <div className="c-cap__catalog-text">
              <span className="c-cap__catalog-heading">Need full enterprise curriculum engineering?</span>
              <span className="c-cap__catalog-sub">Explore our comprehensive suite of 16 custom eLearning, 3D simulation, and instructional design services.</span>
            </div>

            <Link href="/services" className="c-cap__catalog-btn">
              <span>View All 16 Solutions</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

