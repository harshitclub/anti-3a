"use client";

import Link from "next/link";
import "./TrustSectorMarquee.css";

interface SectorItem {
  id: string;
  slug: string;
  title: string;
  standard: string;
  icon: React.ReactNode;
}

const REGULATED_SECTORS: SectorItem[] = [
  {
    id: "bfsi",
    slug: "bfsi",
    title: "BFSI & Fintech",
    standard: "AML / Basel III / SOX",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <path d="M12 2L3 6V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V6L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 7V17M9 10.5C9 9.67 9.8 9 11 9H13C14.1 9 15 9.67 15 10.5C15 12 9 12 9 13.5C9 14.33 9.9 15 11 15H13C14.2 15 15 14.33 15 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "pharma",
    slug: "pharma-healthcare",
    title: "Pharma & Life Sciences",
    standard: "FDA 21 CFR Part 11 / cGMP",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <path d="M19 14C20.66 14 22 12.66 22 11C22 9.34 20.66 8 19 8H18.5C18.19 5.76 16.3 4 14 4C12.35 4 10.9 4.92 10.16 6.27C9.5 6.1 8.81 6 8.1 6C4.73 6 2 8.73 2 12.1C2 15.47 4.73 18.2 8.1 18.2H19C20.66 18.2 22 16.86 22 15.2C22 14.53 21.78 13.92 21.41 13.43" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 9V15M9 12H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "manufacturing",
    slug: "manufacturing-logistics",
    title: "Manufacturing & Industrial",
    standard: "OSHA / ISO 45001 / IATF",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19.4 15A1.65 1.65 0 0 0 19.73 16.82L20.27 17.76A2 2 0 0 1 17.76 20.27L16.82 19.73A1.65 1.65 0 0 0 15 19.4A1.65 1.65 0 0 0 13.8 20.85L13.56 21.93A2 2 0 0 1 9.64 21.93L9.4 20.85A1.65 1.65 0 0 0 8.2 19.4A1.65 1.65 0 0 0 6.38 19.73L5.44 20.27A2 2 0 0 1 2.93 17.76L3.47 16.82A1.65 1.65 0 0 0 3.14 15A1.65 1.65 0 0 0 1.69 13.8L0.61 13.56A2 2 0 0 1 0.61 9.64L1.69 9.4A1.65 1.65 0 0 0 3.14 8.2A1.65 1.65 0 0 0 2.81 6.38L2.27 5.44A2 2 0 0 1 4.78 2.93L5.72 3.47A1.65 1.65 0 0 0 7.54 3.14A1.65 1.65 0 0 0 8.74 1.69L8.98 0.61A2 2 0 0 1 12.9 0.61L13.14 1.69A1.65 1.65 0 0 0 14.34 3.14A1.65 1.65 0 0 0 16.16 2.81L17.1 2.27A2 2 0 0 1 19.61 4.78L19.07 5.72A1.65 1.65 0 0 0 19.4 7.54A1.65 1.65 0 0 0 20.85 8.74L21.93 8.98A2 2 0 0 1 21.93 12.9L20.85 13.14A1.65 1.65 0 0 0 19.4 14.34Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "tech",
    slug: "technology-services",
    title: "IT, SaaS & Cloud",
    standard: "SOC-2 Type II / ISO 27001",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <rect x="2" y="3" width="20" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="14" width="20" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="9" y1="6.5" x2="9.01" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="9" y1="17.5" x2="9.01" y2="17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 6.5H19M16 17.5H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "energy",
    slug: "energy-utilities",
    title: "Energy & Utilities",
    standard: "NERC CIP / Grid Safety",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "retail",
    slug: "retail-consumer-goods",
    title: "Retail & FMCG",
    standard: "Supply Chain & POS Systems",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <path d="M6 2L3 6V20C3 20.53 3.21 21.04 3.58 21.41C3.96 21.79 4.47 22 5 22H19C19.53 22 20.04 21.79 20.41 21.41C20.79 21.04 21 20.53 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 6H21M16 10C16 11.06 15.58 12.08 14.83 12.83C14.08 13.58 13.06 14 12 14C10.94 14 9.92 13.58 9.17 12.83C8.42 12.08 8 11.06 8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "aviation",
    slug: "aviation",
    title: "Aviation & Aerospace",
    standard: "FAA / EASA / AS9100D",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "defence",
    slug: "defence",
    title: "Defence & Strategic",
    standard: "ITAR & CMMC Compliant",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-trust__icon">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3V7M12 17V21M3 12H7M17 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function TrustSectorMarquee() {
  return (
    <section className="c-trust">
      <div className="container">
        {/* Subtle, Dignified Header */}
        <div className="c-trust__header">
          <span className="c-trust__eyebrow">
            Trusted Across Regulated Sectors
          </span>
          <h2 className="c-trust__title">
            Enterprise Training Engineered for High-Consequence Environments
          </h2>
        </div>

        {/* Cohesive, Unified Sector Matrix */}
        <div className="c-trust__grid">
          {REGULATED_SECTORS.map((sector) => (
            <Link
              key={sector.id}
              href={`/industries#${sector.slug}`}
              className="c-trust__card"
              title={`View ${sector.title} Training Solutions`}
            >
              <div className="c-trust__card-icon-wrap">
                {sector.icon}
              </div>

              <div className="c-trust__card-content">
                <span className="c-trust__card-title">{sector.title}</span>
                <span className="c-trust__card-standard">{sector.standard}</span>
              </div>

              <span className="c-trust__card-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>

        {/* Minimal Understated Verification Line */}
        <div className="c-trust__footer">
          <div className="c-trust__footer-list">
            <span className="c-trust__footer-item">
              <span className="c-trust__footer-bullet" />
              ISO 9001:2015 Audited Studio
            </span>
            <span className="c-trust__footer-item">
              <span className="c-trust__footer-bullet" />
              Universal SCORM 1.2 / 2004 &amp; xAPI
            </span>
            <span className="c-trust__footer-item">
              <span className="c-trust__footer-bullet" />
              Section 508 &amp; WCAG 2.1 AA Compliant
            </span>
            <span className="c-trust__footer-item">
              <span className="c-trust__footer-bullet" />
              100% IP &amp; Source File Handover
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
