"use client";

import Link from "next/link";
import "./ProductionMethodology.css";

interface StageItem {
  number: string;
  code: string;
  title: string;
  phase: string;
  description: string;
  deliverable: string;
  schematicSvg: React.ReactNode;
}

const PRODUCTION_STAGES: StageItem[] = [
  {
    number: "01",
    code: "DISCOVER",
    title: "Discovery & Cognitive Mapping",
    phase: "Analysis & Scoping",
    description: "Audience persona profiling, performance gap diagnosis, Bloom's Taxonomy cognitive mapping, and target LMS infrastructure review.",
    deliverable: "Instructional Blueprint & Scope Matrix",
    schematicSvg: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-proc__schematic">
        {/* Radar crosshairs & diagnostic grid */}
        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.4" opacity="0.8" />
        <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1.6" />
        <line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
        <line x1="4" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
        {/* Diagnostic nodes */}
        <circle cx="33" cy="15" r="2" fill="currentColor" />
        <circle cx="15" cy="33" r="2" fill="currentColor" />
        <circle cx="24" cy="24" r="2" fill="#38bdf8" />
      </svg>
    ),
  },
  {
    number: "02",
    code: "STORYBOARD",
    title: "Instructional Storyboarding",
    phase: "Architectural Scripting",
    description: "Two-column visual scripts, adult-learning scenario branching, decision tree logic, formative knowledge checks, and client SME alignment.",
    deliverable: "SME-Approved Two-Column Script (.docx)",
    schematicSvg: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-proc__schematic">
        {/* Storyboard script wireframe drawing */}
        <rect x="6" y="8" width="36" height="32" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <line x1="6" y1="16" x2="42" y2="16" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        <line x1="22" y1="16" x2="22" y2="40" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        {/* Visual column mock */}
        <rect x="10" y="20" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        <line x1="10" y1="30" x2="18" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <line x1="10" y1="34" x2="16" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        {/* Text column mock */}
        <line x1="26" y1="22" x2="38" y2="22" stroke="currentColor" strokeWidth="1.2" />
        <line x1="26" y1="26" x2="36" y2="26" stroke="currentColor" strokeWidth="1.2" />
        <line x1="26" y1="30" x2="34" y2="30" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="36" cy="34" r="2" fill="#38bdf8" />
      </svg>
    ),
  },
  {
    number: "03",
    code: "AUTHOR",
    title: "Interactive Authoring & Media",
    phase: "Production & Build",
    description: "Articulate Storyline 360 / HTML5 development, 2D/3D motion graphics, native studio voiceovers, and high-fidelity simulation builds.",
    deliverable: "Functional Alpha SCORM Build & Review",
    schematicSvg: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-proc__schematic">
        {/* Authoring timeline & canvas drawing */}
        <rect x="6" y="8" width="36" height="20" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <polygon points="21,14 29,18 21,22" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Timeline tracks below */}
        <line x1="6" y1="33" x2="42" y2="33" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        <line x1="6" y1="38" x2="42" y2="38" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        {/* Track keyframes */}
        <rect x="12" y="31.5" width="10" height="3" rx="1" fill="#38bdf8" />
        <rect x="26" y="36.5" width="12" height="3" rx="1" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    number: "04",
    code: "VALIDATE",
    title: "Rigorous SCORM & LMS QA",
    phase: "Quality Verification",
    description: "Automated SCORM Cloud diagnostics, multi-device stress testing, bookmarking precision verification, and cross-browser LMS compatibility audits.",
    deliverable: "SCORM Cloud Diagnostic Audit Report",
    schematicSvg: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-proc__schematic">
        {/* QA Diagnostic oscilloscope shield */}
        <path d="M24 6L8 12V22C8 32.5 14.8 40.5 24 43C33.2 40.5 40 32.5 40 22V12L24 6Z" stroke="currentColor" strokeWidth="1.4" />
        {/* Oscilloscope signal pulse */}
        <path d="M14 24H18L21 17L25 31L28 22L30 24H34" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "05",
    code: "DEPLOY",
    title: "Deployment & 100% Handover",
    phase: "Release & Governance",
    description: "Turnkey enterprise LMS package ingestion, xAPI statement stream validation, and unreserved handover of editable source (.story/.cptx) files.",
    deliverable: "Production LMS ZIP + Source Archives",
    schematicSvg: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="c-proc__schematic">
        {/* Cloud database & source handover drawing */}
        <path d="M38 28C40.2 28 42 26.2 42 24C42 22 40.5 20.3 38.5 20.1C38 15.5 34 12 29 12C26.5 12 24.3 13 22.7 14.5C21.5 13.6 20 13 18.5 13C15 13 12 16 12 19.5C12 20.1 12.1 20.7 12.3 21.2C9.8 22 8 24.3 8 27C8 30.3 10.7 33 14 33H38" stroke="currentColor" strokeWidth="1.4" />
        {/* Downlink arrow / handover node */}
        <line x1="24" y1="26" x2="24" y2="40" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
        <polyline points="19,35 24,40 29,35" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ProductionMethodology() {
  return (
    <section className="c-proc">
      {/* Background Architectural Blueprint Grid Overlay */}
      <div className="c-proc__grid-bg" aria-hidden="true" />
      {/* Atmospheric Ambient Radial Lighting */}
      <div className="c-proc__glow c-proc__glow--top" aria-hidden="true" />
      <div className="c-proc__glow c-proc__glow--bottom" aria-hidden="true" />

      <div className="container" style={{ position: "relative", zIndex: 3 }}>
        {/* Section Header */}
        <div className="c-proc__header">
          <div className="c-proc__eyebrow-pill">
            <span className="c-proc__eyebrow-pulse" />
            <span className="c-proc__eyebrow-code">ADDIE + SAM HYBRID ENGINE</span>
            <span className="c-proc__eyebrow-sep">|</span>
            <span className="c-proc__eyebrow-text">Instructional Design Rigor</span>
          </div>

          <h2 className="c-proc__title">
            Our 5-Stage Production Methodology
          </h2>

          <p className="c-proc__subtitle">
            We fuse the structured pedagogical rigor of ADDIE with the agile, iterative prototyping velocity of SAM (Successive Approximation Model)—ensuring predictable milestone delivery and zero rework.
          </p>
        </div>

        {/* Interconnected 5-Stage Architectural Pipeline */}
        <div className="c-proc__pipeline">
          {/* Continuous Architectural Pipeline Bus Line */}
          <div className="c-proc__bus-line" aria-hidden="true" />

          <div className="c-proc__stages-grid">
            {PRODUCTION_STAGES.map((stage) => (
              <div key={stage.number} className="c-proc__stage-card">
                {/* Milestone Node on the Pipeline Bus */}
                <div className="c-proc__milestone-node" aria-hidden="true">
                  <span className="c-proc__node-core" />
                  <span className="c-proc__node-ring" />
                </div>

                {/* Stage Header */}
                <div className="c-proc__stage-header">
                  <div className="c-proc__stage-badge">
                    <span className="c-proc__stage-num">STAGE {stage.number}</span>
                    <span className="c-proc__stage-code">// {stage.code}</span>
                  </div>

                  {/* Technical Drawing Vector Schematic */}
                  <div className="c-proc__schematic-box">
                    {stage.schematicSvg}
                  </div>
                </div>

                {/* Title & Phase */}
                <span className="c-proc__stage-phase">{stage.phase}</span>
                <h3 className="c-proc__stage-title">{stage.title}</h3>

                {/* Narrative Description */}
                <p className="c-proc__stage-desc">{stage.description}</p>

                {/* Tangible Milestone Deliverable */}
                <div className="c-proc__deliverable-box">
                  <span className="c-proc__deliv-label">Phase Deliverable:</span>
                  <span className="c-proc__deliv-value">{stage.deliverable}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Iterative Governance & SLA Ribbon */}
        <div className="c-proc__ribbon">
          <div className="c-proc__ribbon-left">
            <span className="c-proc__ribbon-badge">ENGINEERING SLA</span>
            <span className="c-proc__ribbon-text">
              Standard 3-to-4 week turnaround per 30-minute custom interactive module with guaranteed SME milestone approvals.
            </span>
          </div>

          <Link href="/about" className="c-proc__ribbon-link">
            <span>Explore Full Quality Framework</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

