import React from "react";
import Link from "next/link";
import "./CorporateTrainingPillars.css";

interface PillarItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  focusPoints: string[];
  iconSvg: React.ReactNode;
}

const PILLARS: PillarItem[] = [
  {
    id: "tech-architecture",
    badge: "Product & Technology",
    title: "Technical & Cloud Architecture",
    description:
      "Comprehensive technical reskilling for software engineering teams, cloud architects, and data practitioners, tailored to your internal production stack.",
    focusPoints: [
      "Enterprise Cloud Migration & Architecture (AWS, Azure, GCP)",
      "DevOps Automation, CI/CD & Kubernetes Orchestration",
      "Big Data Engineering, Snowflake & Modern Lakehouses",
      "Applied Enterprise Generative AI & Machine Learning Workflows"
    ],
    iconSvg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
      </svg>
    ),
  },
  {
    id: "leadership-development",
    badge: "People & Leadership",
    title: "Leadership & Management Development",
    description:
      "Transforming high-performing individual contributors into effective engineering managers, technical leads, and cross-functional enterprise directors.",
    focusPoints: [
      "First-Time Engineering Manager Transition & Team Governance",
      "Cross-Cultural & Executive Stakeholder Communication",
      "High-Stakes Decision-Making & Conflict Resolution",
      "Strategic Alignment & Leading Distributed Hybrid Teams"
    ],
    iconSvg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: "operational-quality",
    badge: "Process & Quality",
    title: "Process & Operational Excellence",
    description:
      "Embedding quality discipline, operational agility, and waste elimination through industry-standard methodologies applied to live business problems.",
    focusPoints: [
      "Lean Six Sigma Green Belt & Black Belt Certification",
      "Agile & Scrum Frameworks for Scaled Engineering (SAFe)",
      "ITIL 4 Service Management & Operations Governance",
      "Value Stream Mapping & Cycle-Time Reduction Projects"
    ],
    iconSvg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    id: "campus-bootcamps",
    badge: "Talent Pipeline",
    title: "Campus-to-Corporate Bootcamps",
    description:
      "Turnkey 4-to-12 week full-time immersive bootcamps converting fresh university recruits into productive, project-ready software and systems engineers.",
    focusPoints: [
      "Alignment with Your Enterprise Coding Standards & Architecture",
      "Test-Driven Development & Daily Code Review Practices",
      "Agile Sprint Simulations with Real Production Toolchains",
      "Corporate Professionalism, Security Hygiene & Communication"
    ],
    iconSvg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
];

export default function CorporateTrainingPillars() {
  return (
    <section id="training-pillars" className="c-corp-pillars">
      <div className="c-corp-pillars__container">
        {/* Section Header */}
        <div className="c-corp-pillars__header">
          <span className="c-corp-pillars__eyebrow">Enterprise Enablement</span>
          <h2 className="c-corp-pillars__title">
            Core Corporate Training Solutions
          </h2>
          <p className="c-corp-pillars__subhead">
            We deliver tailored, instructor-led training across four strategic workforce domains — aligning technology stacks, people leadership, and operational rigour with your business objectives.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="c-corp-pillars__grid">
          {PILLARS.map((p) => (
            <div key={p.id} className="c-corp-pillars__card">
              <div className="c-corp-pillars__card-header">
                <div className="c-corp-pillars__icon-wrap">{p.iconSvg}</div>
                <span className="c-corp-pillars__badge">{p.badge}</span>
              </div>

              <h3 className="c-corp-pillars__card-title">{p.title}</h3>
              <p className="c-corp-pillars__card-desc">{p.description}</p>

              <div className="c-corp-pillars__focus-title">Key Coverage Areas:</div>
              <ul className="c-corp-pillars__focus-list">
                {p.focusPoints.map((point, idx) => (
                  <li key={idx} className="c-corp-pillars__focus-item">
                    <span className="c-corp-pillars__check">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="c-corp-pillars__card-action">
                <Link
                  href={`/contact?subject=Corporate+Training+Scope&area=${encodeURIComponent(p.title)}`}
                  className="c-corp-pillars__action-link"
                >
                  Discuss {p.title} Scope →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
