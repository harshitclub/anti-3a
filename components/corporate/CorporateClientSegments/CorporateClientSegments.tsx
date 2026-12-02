import React from "react";
import "./CorporateClientSegments.css";

interface ClientSegment {
  id: string;
  badge: string;
  title: string;
  description: string;
  challenge: string;
  intervention: string;
  iconSvg: React.ReactNode;
}

const SEGMENTS: ClientSegment[] = [
  {
    id: "gccs",
    badge: "GLOBAL HUBS",
    title: "Global Capability Centers (GCCs)",
    description:
      "Enabling India and APAC-based GCCs to achieve architectural autonomy and technical parity with global enterprise headquarters across Cloud, Data, and AI platforms.",
    challenge: "Bridging the gap between operational execution and strategic architecture ownership.",
    intervention: "Custom deep-dive bootcamps on cloud-native systems, SRE, and distributed systems led by global practitioners.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    id: "it-services",
    badge: "SCALE & VELOCITY",
    title: "Tier-1 IT & Technology Services",
    description:
      "Empowering global systems integrators and IT consulting firms to accelerate billable resource deployment and rapidly reskill legacy developers into modern full-stack and cloud disciplines.",
    challenge: "Long bench gestation periods and slow customer onboarding ramp times.",
    intervention: "Full-time campus-to-corporate academies and lateral reskilling cohorts with client-stack capstone sign-offs.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    id: "bfsi",
    badge: "HIGH-CONSEQUENCE",
    title: "BFSI & Fintech Conglomerates",
    description:
      "Delivering high-consequence corporate training across secure software engineering (OWASP), real-time risk analytics, payment rails, and regulatory compliance.",
    challenge: "Zero tolerance for security vulnerabilities, audit non-compliance, or transactional downtime.",
    intervention: "Sandboxed defensive coding drills, automated financial data pipeline workshops, and executive risk governance.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    id: "manufacturing",
    badge: "OPERATIONAL QUALITY",
    title: "Automotive & Manufacturing Giants",
    description:
      "Transforming shop-floor operations, production engineering, and supply-chain logistics through Lean Six Sigma, Kaizen sprints, and smart IoT enablement.",
    challenge: "Production line bottlenecks, scrap rates, and supervisory communication divides.",
    intervention: "Hands-on Lean Six Sigma Green/Black Belt cohorts combined with live sponsored defect-elimination projects.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M2 20h20M5 20V8l7-5 7 5v12"/>
        <path d="M9 12h6M9 16h6"/>
      </svg>
    ),
  },
  {
    id: "healthcare",
    badge: "REGULATED EXCELLENCE",
    title: "Pharma & Life Sciences",
    description:
      "Enabling research scientists, clinical trial data engineers, and plant managers to adhere to strict GxP, HIPAA, and FDA validation protocols.",
    challenge: "Navigating complex global regulatory audits while accelerating digital analytics adoption.",
    intervention: "Tailored validation data analytics, electronic batch record workflows, and operational quality compliance cohorts.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="m19 14 1.5-1.5a2.12 2.12 0 0 0 0-3l-7-7a2.12 2.12 0 0 0-3 0L9 4"/>
        <path d="m5 10-1.5 1.5a2.12 2.12 0 0 0 0 3l7 7a2.12 2.12 0 0 0 3 0L15 20"/>
        <line x1="10" y1="14" x2="14" y2="10"/>
      </svg>
    ),
  },
  {
    id: "telecom-energy",
    badge: "INFRASTRUCTURE",
    title: "Telecom & Critical Infrastructure",
    description:
      "Upskilling network engineers, cloud architects, and field supervisors managing 5G rollout architectures, edge computing nodes, and power telemetry.",
    challenge: "Rapid transition from legacy hardware telecom stacks to virtualized network functions (VNF/CNF).",
    intervention: "Targeted Kubernetes at the edge, distributed network telemetry, and automated incident management academies.",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
];

export default function CorporateClientSegments() {
  return (
    <section className="c-corp-segments">
      <div className="c-corp-segments__container">
        {/* Section Header */}
        <div className="c-corp-segments__header">
          <span className="c-corp-segments__eyebrow">Enterprise Client Verticals</span>
          <h2 className="c-corp-segments__title">
            Who We Deliver Corporate Training For
          </h2>
          <p className="c-corp-segments__subhead">
            We partner across enterprise organizations with specialized operating conditions — tailoring technical curricula, regulatory compliance requirements, and business case scenarios to each vertical’s unique challenges.
          </p>
        </div>

        {/* 6 Segments Grid */}
        <div className="c-corp-segments__grid">
          {SEGMENTS.map((seg) => (
            <div key={seg.id} className="c-corp-segments__card">
              <div className="c-corp-segments__card-header">
                <span className="c-corp-segments__segment-badge">{seg.badge}</span>
                <span className="c-corp-segments__icon">{seg.iconSvg}</span>
              </div>

              <h3 className="c-corp-segments__card-title">{seg.title}</h3>
              <p className="c-corp-segments__card-desc">{seg.description}</p>

              <div className="c-corp-segments__block">
                <div className="c-corp-segments__block-label">Enterprise Challenge:</div>
                <div className="c-corp-segments__block-val">{seg.challenge}</div>
              </div>

              <div className="c-corp-segments__block c-corp-segments__block--intervention">
                <div className="c-corp-segments__block-label">3A Corporate Training Intervention:</div>
                <div className="c-corp-segments__block-val">{seg.intervention}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

