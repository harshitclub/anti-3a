import React from "react";
import "./CorporateSlaStandards.css";

interface SlaItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  guarantee: string;
  iconSvg: React.ReactNode;
}

const SLA_ITEMS: SlaItem[] = [
  {
    id: "turnkey-ops",
    tag: "SLA // PROGRAM OPS",
    title: "Zero-Overhead Turnkey Management",
    desc: "A dedicated 3A Enterprise Program Director manages scheduling, multi-timezone session moderation, automated attendance logs, LMS sync, and recording archival. Your L&D team enjoys zero operational drain.",
    guarantee: "Dedicated Single Point of Contact (SPOC)",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <polyline points="16 11 18 13 22 9"/>
      </svg>
    ),
  },
  {
    id: "enterprise-security",
    tag: "SLA // INFOSEC & NDA",
    title: "Strict IP & Enterprise NDA Compliance",
    desc: "Comprehensive non-disclosure and intellectual property protection. Dedicated sandbox environments prevent enterprise codebase exposure, with zero data persistence and immediate cryptographic teardown post-training.",
    guarantee: "Zero Codebase Retention / ISO 27001 Aligned",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    id: "rapid-deployment",
    tag: "SLA // MOBILIZATION",
    title: "7–14 Day Rapid Faculty Mobilization",
    desc: "Pre-vetted bench of 150+ accredited master practitioners and industry architects ready to mobilize for onsite bootcamps or live vILT cohorts across India, Americas, EMEA, and APAC within 7 to 14 business days.",
    guarantee: "14-Day Delivery Guarantee",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    id: "quality-csat",
    tag: "SLA // QUALITY ASSURANCE",
    title: "Guaranteed CSAT Benchmark (>95%)",
    desc: "Rigorous ISO 9001:2015 certified instructional controls. Every cohort is evaluated using standardized post-session sentiment telemetry. If CSAT drops below 95%, remedial coaching is guaranteed at zero additional cost.",
    guarantee: "ISO 9001:2015 Audited CSAT Threshold",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
  },
  {
    id: "post-training-office-hours",
    tag: "SLA // RETENTION",
    title: "30–60 Day Post-Training Office Hours",
    desc: "Learning does not end when the workshop closes. Faculty provides scheduled asynchronous office hours and weekly Q&amp;A clinics to guide engineers as they apply new architectures to live production repositories.",
    guarantee: "30–60 Days Ongoing Architectural Support",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    id: "procurement-agility",
    tag: "SLA // PROCUREMENT",
    title: "Enterprise Master Services Agreement (MSA)",
    desc: "Seamless enterprise vendor onboarding, flexible SOW milestones, volume-tiered corporate pricing, and multi-currency billing (USD, INR, EUR, GBP) compliant with global enterprise corporate procurement standards.",
    guarantee: "Flexible Corporate Master Agreements",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="12" y1="18" x2="12" y2="12"/>
        <line x1="9" y1="15" x2="15" y2="15"/>
      </svg>
    ),
  },
];

export default function CorporateSlaStandards() {
  return (
    <section className="c-corp-sla">
      <div className="c-corp-sla__container">
        {/* Section Header */}
        <div className="c-corp-sla__header">
          <span className="c-corp-sla__eyebrow">Enterprise Procurement Assurance</span>
          <h2 className="c-corp-sla__title">
            Enterprise SLAs &amp; Partnership Standards
          </h2>
          <p className="c-corp-sla__subhead">
            Why enterprise L&amp;D directors, CTOs, and global procurement heads choose 3A Learning Solutions as their strategic corporate training partner — guaranteed operational rigor, enterprise compliance, and zero administrative burden.
          </p>
        </div>

        {/* 6 SLA Cards Grid */}
        <div className="c-corp-sla__grid">
          {SLA_ITEMS.map((item) => (
            <div key={item.id} className="c-corp-sla__card">
              <div className="c-corp-sla__card-header">
                <div className="c-corp-sla__icon-box">{item.iconSvg}</div>
                <span className="c-corp-sla__sla-tag">{item.tag}</span>
              </div>

              <h3 className="c-corp-sla__card-title">{item.title}</h3>
              <p className="c-corp-sla__card-desc">{item.desc}</p>

              <div>
                <span className="c-corp-sla__bullet">
                  <span>●</span> {item.guarantee}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

