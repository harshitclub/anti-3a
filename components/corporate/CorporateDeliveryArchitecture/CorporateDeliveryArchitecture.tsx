import React from "react";
import "./CorporateDeliveryArchitecture.css";

interface DeliveryItem {
  id: string;
  title: string;
  description: string;
  bestFor: string;
  iconSvg: React.ReactNode;
}

const DELIVERIES: DeliveryItem[] = [
  {
    id: "onsite",
    title: "Onsite Enterprise Bootcamps",
    description:
      "Master practitioners deliver intensive face-to-face instruction directly at your corporate headquarters, regional offices, or offshore development centers.",
    bestFor: "Best For: Strategic kickoffs, team alignment & high-stakes migrations",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15"/>
      </svg>
    ),
  },
  {
    id: "virtual",
    title: "Live Virtual Classrooms (vILT)",
    description:
      "Interactive, instructor-led online sessions tailored to distributed engineering and management teams across US, EMEA, and APAC time zones.",
    bestFor: "Best For: Multi-location teams & distributed corporate cohorts",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    id: "sandboxes",
    title: "Hands-On Cloud Sandboxes",
    description:
      "Turnkey, isolated cloud environments pre-configured with your required tools and datasets. Zero friction with internal IT tickets or firewall approvals.",
    bestFor: "Best For: DevOps, Cloud architecture & secure technical labs",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
      </svg>
    ),
  },
  {
    id: "blended",
    title: "Blended Learning Journeys",
    description:
      "A balanced combination of live instructor-led workshops, self-paced interactive modules, milestone assignments, and scheduled faculty office hours.",
    bestFor: "Best For: Multi-week leadership programs & ongoing capability building",
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
  },
];

export default function CorporateDeliveryArchitecture() {
  return (
    <section className="c-corp-delivery">
      <div className="c-corp-delivery__container">
        {/* Section Header */}
        <div className="c-corp-delivery__header">
          <span className="c-corp-delivery__eyebrow">Execution Flexibility</span>
          <h2 className="c-corp-delivery__title">
            Flexible Enterprise Delivery Formats
          </h2>
          <p className="c-corp-delivery__subhead">
            Whether training co-located teams at your corporate headquarters or distributed engineering groups across global time zones, our delivery models flex to your operational needs.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="c-corp-delivery__grid">
          {DELIVERIES.map((d) => (
            <div key={d.id} className="c-corp-delivery__card">
              <div className="c-corp-delivery__icon-wrap">{d.iconSvg}</div>
              <h3 className="c-corp-delivery__card-title">{d.title}</h3>
              <p className="c-corp-delivery__card-desc">{d.description}</p>
              <div className="c-corp-delivery__tag">{d.bestFor}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
