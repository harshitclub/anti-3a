"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { INDUSTRIES_DATA, IndustryItem } from "@/data/industriesData";
import "./TargetIndustriesSpotlight.css";

// Technical SVGs tailored for each industry vertical
const INDUSTRY_SVGS: Record<string, React.ReactNode> = {
  bfsi: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <path d="M12 2L3 6V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V6L12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 7V17M9 10.5C9 9.67 9.8 9 11 9H13C14.1 9 15 9.67 15 10.5C15 12 9 12 9 13.5C9 14.33 9.9 15 11 15H13C14.2 15 15 14.33 15 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "pharma-healthcare": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <path d="M19 14C20.66 14 22 12.66 22 11C22 9.34 20.66 8 19 8H18.5C18.19 5.76 16.3 4 14 4C12.35 4 10.9 4.92 10.16 6.27C9.5 6.1 8.81 6 8.1 6C4.73 6 2 8.73 2 12.1C2 15.47 4.73 18.2 8.1 18.2H19C20.66 18.2 22 16.86 22 15.2C22 14.53 21.78 13.92 21.41 13.43" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9V15M9 12H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "manufacturing-logistics": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M19.4 15A1.65 1.65 0 0 0 19.73 16.82L20.27 17.76A2 2 0 0 1 17.76 20.27L16.82 19.73A1.65 1.65 0 0 0 15 19.4A1.65 1.65 0 0 0 13.8 20.85L13.56 21.93A2 2 0 0 1 9.64 21.93L9.4 20.85A1.65 1.65 0 0 0 8.2 19.4A1.65 1.65 0 0 0 6.38 19.73L5.44 20.27A2 2 0 0 1 2.93 17.76L3.47 16.82A1.65 1.65 0 0 0 3.14 15A1.65 1.65 0 0 0 1.69 13.8L0.61 13.56A2 2 0 0 1 0.61 9.64L1.69 9.4A1.65 1.65 0 0 0 3.14 8.2A1.65 1.65 0 0 0 2.81 6.38L2.27 5.44A2 2 0 0 1 4.78 2.93L5.72 3.47A1.65 1.65 0 0 0 7.54 3.14A1.65 1.65 0 0 0 8.74 1.69L8.98 0.61A2 2 0 0 1 12.9 0.61L13.14 1.69A1.65 1.65 0 0 0 14.34 3.14A1.65 1.65 0 0 0 16.16 2.81L17.1 2.27A2 2 0 0 1 19.61 4.78L19.07 5.72A1.65 1.65 0 0 0 19.4 7.54A1.65 1.65 0 0 0 20.85 8.74L21.93 8.98A2 2 0 0 1 21.93 12.9L20.85 13.14A1.65 1.65 0 0 0 19.4 14.34Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "retail-consumer-goods": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <path d="M6 2L3 6V20C3 20.53 3.21 21.04 3.58 21.41C3.96 21.79 4.47 22 5 22H19C19.53 22 20.04 21.79 20.41 21.41C20.79 21.04 21 20.53 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6H21M16 10C16 11.06 15.58 12.08 14.83 12.83C14.08 13.58 13.06 14 12 14C10.94 14 9.92 13.58 9.17 12.83C8.42 12.08 8 11.06 8 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "energy-utilities": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "technology-services": (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-ind__icon">
      <rect x="2" y="3" width="20" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="14" width="20" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <line x1="6" y1="6.5" x2="6.01" y2="6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="6" y1="17.5" x2="6.01" y2="17.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="9" y1="6.5" x2="9.01" y2="6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="9" y1="17.5" x2="9.01" y2="17.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 6.5H19M16 17.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const CATEGORY_TABS = [
  { id: "all", label: "Featured Verticals" },
  { id: "Financial & Corporate", label: "Financial & Corporate" },
  { id: "Life Sciences & Healthcare", label: "Life Sciences" },
  { id: "Industrial & Technical", label: "Industrial & Technical" },
];

export default function TargetIndustriesSpotlight() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const displayedIndustries = useMemo(() => {
    const featured = INDUSTRIES_DATA.slice(0, 6);
    if (selectedCategory === "all") return featured;
    return featured.filter((ind) => ind.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="c-ind">
      {/* Background Blueprint Grid Watermark */}
      <div className="c-ind__grid-bg" aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <div className="c-ind__header">
          <div className="c-ind__eyebrow-pill">
            <span className="c-ind__eyebrow-code">[ SECTORS // 10 SPECIALIZED VERTICALS ]</span>
            <span className="c-ind__eyebrow-text">Industry Architectures</span>
          </div>

          <h2 className="c-ind__title">
            Industry-Specific Learning Architectures
          </h2>

          <p className="c-ind__subtitle">
            Every regulated domain operates under specific audit mandates, compliance frameworks, and operational consequences. We engineer bespoke courseware built strictly for your operational reality.
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="c-ind__filters">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`c-ind__filter-btn ${selectedCategory === tab.id ? "c-ind__filter-btn--active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6-Card High-Rigor Industry Grid */}
        <div className="c-ind__grid">
          {displayedIndustries.map((ind) => {
            const iconSvg = INDUSTRY_SVGS[ind.slug] || INDUSTRY_SVGS["technology-services"];

            return (
              <div key={ind.slug} className="c-ind__card">
                {/* Card Top: Category Badge + Icon */}
                <div className="c-ind__card-top">
                  <span className="c-ind__category-badge">{ind.category}</span>
                  <div className="c-ind__icon-box">{iconSvg}</div>
                </div>

                {/* Industry Title */}
                <h3 className="c-ind__card-title">
                  <Link href={`/industries#${ind.slug}`} className="c-ind__card-title-link">
                    {ind.title}
                  </Link>
                </h3>

                {/* Subhead Narrative */}
                <p className="c-ind__card-desc">
                  {ind.shortDescription}
                </p>

                {/* Audited Compliance Standards Manifest */}
                <div className="c-ind__standards-box">
                  <span className="c-ind__standards-label">Regulatory Mandates &amp; Audits</span>
                  <div className="c-ind__standards-tags">
                    {ind.complianceStandards.slice(0, 3).map((std, i) => (
                      <span key={i} className="c-ind__std-tag">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="c-ind__card-footer">
                  <Link href={`/industries#${ind.slug}`} className="c-ind__action-link">
                    <span>Explore Sector Overview</span>
                    <span className="c-ind__action-arrow" aria-hidden="true">→</span>
                  </Link>
                  <span className="c-ind__code-badge">SECTOR // {ind.shortTitle}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* All Verticals Directory Banner */}
        <div className="c-ind__directory-banner">
          <div className="c-ind__directory-text">
            <span className="c-ind__directory-heading">Need specialized courseware for Defence, Aerospace, or Public Sector?</span>
            <span className="c-ind__directory-sub">
              Our studio authors compliance-certified digital learning across 10 distinct high-consequence enterprise verticals.
            </span>
          </div>

          <Link href="/industries" className="c-ind__directory-btn">
            <span>View All 10 Industry Verticals</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

