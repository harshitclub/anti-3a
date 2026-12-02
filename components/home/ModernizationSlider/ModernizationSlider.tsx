"use client";

import { useState } from "react";
import Link from "next/link";
import "./ModernizationSlider.css";

interface ScenarioData {
  id: string;
  category: string;
  title: string;
  legacyTitle: string;
  legacyFormat: string;
  legacyCompletion: string;
  legacySeatTime: string;
  legacyBullets: string[];
  legacyPainPoint: string;
  modernTitle: string;
  modernFormat: string;
  modernCompletion: string;
  modernSeatTime: string;
  modernDescription: string;
  modernInteractions: string[];
  modernTelemetry: string;
  comparisonMetrics: {
    completion: { before: string; after: string };
    seatTime: { before: string; after: string };
    retention: { before: string; after: string };
    tracking: { before: string; after: string };
  };
}

const SCENARIOS: ScenarioData[] = [
  {
    id: "safety",
    category: "Safety & Compliance",
    title: "Fire Safety & Evacuation Simulation",
    legacyTitle: "Fire_Safety_Protocols_v3_FINAL.pptx",
    legacyFormat: "75-Slide Static PowerPoint Deck",
    legacyCompletion: "18% Avg Completion",
    legacySeatTime: "55 Mins",
    legacyBullets: [
      "Slide 42 of 75: All employees must observe building egress paths in accordance with OSHA standards.",
      "Extinguisher classifications: Class A for combustibles, Class B for flammable liquids, Class C for electrical.",
      "In the event of an alarm, proceed downstairs immediately and assemble at designated Zone C.",
      "Supervisors must manually verify team attendance on clipboard roster sheets.",
    ],
    legacyPainPoint: "Passive reading triggers tab-switching; zero LMS verification of actual extinguisher proficiency.",
    modernTitle: "Interactive 3D Hazard & PASS Evacuation Simulator",
    modernFormat: "SCORM 2004 4th Edition / Mobile HTML5",
    modernCompletion: "94.2% Verified Completion",
    modernSeatTime: "6.5 Mins",
    modernDescription:
      "Learner navigates a digital floorplan, identifies 3 active smoke/electrical hazards, chooses the correct extinguisher type under timed pressure, and executes the PASS protocol virtually.",
    modernInteractions: [
      "Branching 3D Decision Tree",
      "Interactive Drag-and-Drop Extinguisher Match",
      "Scenario-Based Timed Evacuation Route",
      "Automated Certificate Generation",
    ],
    modernTelemetry: 'cmi.interactions.0.result="correct" · score.raw=95 · success_status="passed"',
    comparisonMetrics: {
      completion: { before: "18%", after: "94.2%" },
      seatTime: { before: "55 mins", after: "6.5 mins" },
      retention: { before: "Low (Skimmed)", after: "3.2x Higher" },
      tracking: { before: "None (Opened/Closed)", after: "Full xAPI Statements" },
    },
  },
  {
    id: "kyc",
    category: "BFSI & Banking",
    title: "Anti-Money Laundering (AML) & KYC Onboarding",
    legacyTitle: "AML_Compliance_Manual_2022_v4.pdf",
    legacyFormat: "110-Page Static PDF Document",
    legacyCompletion: "22% Avg Completion",
    legacySeatTime: "75 Mins",
    legacyBullets: [
      "Chapter 4: Customer Due Diligence (CDD) guidelines and Politically Exposed Persons (PEPs) identification.",
      "Section 4.3: Suspicious Transaction Reporting (STR) criteria under Financial Action Task Force (FATF) mandate.",
      "Employees must complete mandatory reading before end of Q3 audit cycle.",
      "Appendix: 15-question end-of-year multiple choice test with unlimited retries.",
    ],
    legacyPainPoint: "Employees memorize answers for the test without understanding actual red-flag transaction patterns.",
    modernTitle: "Branching Suspicious Transaction Decision Cockpit",
    modernFormat: "Universal SCORM 1.2 / xAPI & cmi5",
    modernCompletion: "96.5% Verified Completion",
    modernSeatTime: "8 Mins",
    modernDescription:
      "Trainee acts as a compliance officer reviewing synthetic customer profiles. They interrogate suspicious fund transfers, request supporting KYC documentation, and file instant mock STR reports.",
    modernInteractions: [
      "Realistic Core Banking UI Simulation",
      "Branching High-Risk Decision Trees",
      "Remediation Feedback on Incorrect Flags",
      "Auditable Compliance Scoring Log",
    ],
    modernTelemetry: 'xapi.statement: [actor="teller_402", verb="flagged", object="suspicious_structuring"]',
    comparisonMetrics: {
      completion: { before: "22%", after: "96.5%" },
      seatTime: { before: "75 mins", after: "8 mins" },
      retention: { before: "Fail in Audits", after: "99% Audit Pass" },
      tracking: { before: "Binary Pass/Fail", after: "Sub-Question Scoring" },
    },
  },
  {
    id: "loto",
    category: "Industrial & Technical",
    title: "Machinery Lockout / Tagout (LOTO) Procedures",
    legacyTitle: "Machine_Safety_Binder_Plant_4.pdf",
    legacyFormat: "Laminated Binder & Classroom Lecture",
    legacyCompletion: "14% Retention Rate",
    legacySeatTime: "90 Mins",
    legacyBullets: [
      "Standard Operating Procedure SOP-MECH-09: Isolating pneumatic and 480V three-phase electrical circuits.",
      "Steps: Notify affected employees, shut down equipment, isolate energy sources, apply padlock & red warning tag.",
      "Zero-energy state must be verified using multimeter prior to entering machine cage.",
    ],
    legacyPainPoint: "Dangerous operational mistakes happen on physical lines due to lack of hands-on procedural practice.",
    modernTitle: "Interactive Zero-Risk Virtual LOTO Simulator",
    modernFormat: "3D WebGL / HTML5 Interactive Simulator",
    modernCompletion: "91.8% Procedural Mastery",
    modernSeatTime: "7 Mins",
    modernDescription:
      "Operators practice the exact 6-step LOTO sequence inside a safe virtual machine environment. Zero physical hazard: failure states provide immediate explanatory feedback and corrective guidance.",
    modernInteractions: [
      "Virtual Multi-point Isolation Sequence",
      "Zero-Energy Multimeter Checkpoint",
      "Digital Padlock Key Management Logic",
      "Mobile-Friendly Frontline Tablet UI",
    ],
    modernTelemetry: 'cmi.objectives.0.id="loto_sequence" · cmi.objectives.0.status="completed"',
    comparisonMetrics: {
      completion: { before: "14% Recall", after: "91.8% Mastery" },
      seatTime: { before: "90 mins", after: "7 mins" },
      retention: { before: "Incident Prone", after: "Zero Safety Defects" },
      tracking: { before: "Manual Paper Log", after: "Cloud LMS Verification" },
    },
  },
];

export default function ModernizationSlider() {
  const [selectedScenario, setSelectedScenario] = useState<string>("safety");
  const [viewMode, setViewMode] = useState<"split" | "before" | "after">("split");

  const current = SCENARIOS.find((s) => s.id === selectedScenario) || SCENARIOS[0];

  return (
    <div className="c-mod">
      {/* Transformation Engine Navigation & Controls */}
      <div className="c-mod__controls">
        {/* Scenario Selector Pills */}
        <div className="c-mod__scenarios">
          {SCENARIOS.map((s, index) => (
            <button
              key={s.id}
              onClick={() => setSelectedScenario(s.id)}
              className={`c-mod__scenario-tab ${selectedScenario === s.id ? "c-mod__scenario-tab--active" : ""}`}
            >
              <span className="c-mod__scenario-index">0{index + 1}</span>
              <span className="c-mod__scenario-name">{s.category}</span>
            </button>
          ))}
        </div>

        {/* View Mode Switcher (Split vs Single) */}
        <div className="c-mod__view-switch">
          <button
            onClick={() => setViewMode("split")}
            className={`c-mod__view-btn ${viewMode === "split" ? "c-mod__view-btn--active" : ""}`}
            title="Side-by-side comparison"
          >
            Side-by-Side View
          </button>
          <button
            onClick={() => setViewMode("before")}
            className={`c-mod__view-btn ${viewMode === "before" ? "c-mod__view-btn--active" : ""}`}
            title="View legacy training asset"
          >
            Legacy Asset (Before)
          </button>
          <button
            onClick={() => setViewMode("after")}
            className={`c-mod__view-btn ${viewMode === "after" ? "c-mod__view-btn--active" : ""}`}
            title="View modernized 3A courseware"
          >
            3A Courseware (After)
          </button>
        </div>
      </div>

      {/* Main Interactive Comparison Display */}
      <div className={`c-mod__display c-mod__display--${viewMode}`}>
        {/* =========================================================
            LEFT COLUMN: BEFORE (Legacy Deck / Outdated Manual)
            ========================================================= */}
        {(viewMode === "split" || viewMode === "before") && (
          <div className="c-mod__card c-mod__card--before">
            {/* Window Header Mockup */}
            <div className="c-mod__window-header c-mod__window-header--legacy">
              <div className="c-mod__window-dots">
                <span className="c-mod__dot c-mod__dot--dim" />
                <span className="c-mod__dot c-mod__dot--dim" />
                <span className="c-mod__dot c-mod__dot--dim" />
              </div>
              <span className="c-mod__window-filename">{current.legacyTitle}</span>
              <span className="c-mod__tag c-mod__tag--danger">BEFORE</span>
            </div>

            {/* Legacy Meta Bar */}
            <div className="c-mod__meta-bar c-mod__meta-bar--legacy">
              <span className="c-mod__format-label">{current.legacyFormat}</span>
              <span className="c-mod__metric-highlight c-mod__metric-highlight--danger">
                {current.legacyCompletion}
              </span>
            </div>

            {/* Slide Mockup Content Canvas */}
            <div className="c-mod__canvas c-mod__canvas--legacy">
              <div className="c-mod__slide-banner">
                <span className="c-mod__slide-counter">Slide View</span>
                <span className="c-mod__slide-notice">Unoptimized Static Media</span>
              </div>

              <div className="c-mod__slide-body">
                <div className="c-mod__slide-bullets">
                  {current.legacyBullets.map((bullet, i) => (
                    <div key={i} className="c-mod__legacy-bullet">
                      <span className="c-mod__legacy-bullet-dot">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="c-mod__slide-placeholder">
                  <svg className="c-mod__placeholder-icon" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                    <polyline points="21 15 16 10 5 21" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>[ Static Clip Art Diagram — No Learner Interaction ]</span>
                </div>
              </div>
            </div>

            {/* Critical Pain Point */}
            <div className="c-mod__callout c-mod__callout--legacy">
              <span className="c-mod__callout-title">Operational Deficiency:</span>
              <p className="c-mod__callout-text">{current.legacyPainPoint}</p>
            </div>
          </div>
        )}

        {/* Central Transformation Bridge (Only in Split View) */}
        {viewMode === "split" && (
          <div className="c-mod__bridge" aria-hidden="true">
            <div className="c-mod__bridge-line" />
            <div className="c-mod__bridge-pill">
              <span className="c-mod__bridge-arrow">→</span>
              <span className="c-mod__bridge-label">3A Instructional Transformation</span>
            </div>
            <div className="c-mod__bridge-line" />
          </div>
        )}

        {/* =========================================================
            RIGHT COLUMN: AFTER (3A Modernized Interactive Courseware)
            ========================================================= */}
        {(viewMode === "split" || viewMode === "after") && (
          <div className="c-mod__card c-mod__card--after">
            {/* Window Header Mockup */}
            <div className="c-mod__window-header c-mod__window-header--modern">
              <div className="c-mod__window-dots">
                <span className="c-mod__dot c-mod__dot--blue" />
                <span className="c-mod__dot c-mod__dot--blue" />
                <span className="c-mod__dot c-mod__dot--blue" />
              </div>
              <span className="c-mod__window-url">https://lms.enterprise.internal/scorm/active-session</span>
              <span className="c-mod__tag c-mod__tag--success">AFTER</span>
            </div>

            {/* Modernized Meta Bar */}
            <div className="c-mod__meta-bar c-mod__meta-bar--modern">
              <span className="c-mod__format-label">{current.modernFormat}</span>
              <span className="c-mod__metric-highlight c-mod__metric-highlight--success">
                {current.modernCompletion}
              </span>
            </div>

            {/* Interactive Module Canvas */}
            <div className="c-mod__canvas c-mod__canvas--modern">
              <div className="c-mod__cockpit-banner">
                <div className="c-mod__status-indicator">
                  <span className="c-mod__live-pulse" />
                  <span className="c-mod__status-label">Active Scenario Cockpit</span>
                </div>
                <span className="c-mod__seat-time">Seat Time: {current.modernSeatTime}</span>
              </div>

              <div className="c-mod__cockpit-content">
                <h4 className="c-mod__cockpit-title">{current.modernTitle}</h4>
                <p className="c-mod__cockpit-desc">{current.modernDescription}</p>

                {/* Interactive Capability Chips */}
                <div className="c-mod__chips-grid">
                  {current.modernInteractions.map((item, idx) => (
                    <div key={idx} className="c-mod__chip">
                      <span className="c-mod__chip-icon">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Telemetry Log Stream */}
                <div className="c-mod__telemetry-box">
                  <span className="c-mod__telemetry-lbl">LMS Stream:</span>
                  <code className="c-mod__telemetry-code">{current.modernTelemetry}</code>
                </div>
              </div>
            </div>

            {/* Business Impact ROI */}
            <div className="c-mod__callout c-mod__callout--modern">
              <span className="c-mod__callout-title">Enterprise Outcome:</span>
              <p className="c-mod__callout-text">
                85% reduction in training hours, audited completion tracking, and measurable knowledge retention.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================
          ENGINEERING METRICS BENCHMARK STRIP
          Side-by-Side Quantitative Verification
          ========================================================= */}
      <div className="c-mod__benchmarks">
        <div className="c-mod__benchmark-col">
          <span className="c-mod__bench-label">Completion Rate</span>
          <div className="c-mod__bench-values">
            <span className="c-mod__bench-before">{current.comparisonMetrics.completion.before}</span>
            <span className="c-mod__bench-arrow">→</span>
            <span className="c-mod__bench-after">{current.comparisonMetrics.completion.after}</span>
          </div>
          <span className="c-mod__bench-caption">Audited Enterprise Metric</span>
        </div>

        <div className="c-mod__benchmark-col">
          <span className="c-mod__bench-label">Seat Time Efficiency</span>
          <div className="c-mod__bench-values">
            <span className="c-mod__bench-before">{current.comparisonMetrics.seatTime.before}</span>
            <span className="c-mod__bench-arrow">→</span>
            <span className="c-mod__bench-after">{current.comparisonMetrics.seatTime.after}</span>
          </div>
          <span className="c-mod__bench-caption">Targeted Microlearning</span>
        </div>

        <div className="c-mod__benchmark-col">
          <span className="c-mod__bench-label">Knowledge Retention</span>
          <div className="c-mod__bench-values">
            <span className="c-mod__bench-before">{current.comparisonMetrics.retention.before}</span>
            <span className="c-mod__bench-arrow">→</span>
            <span className="c-mod__bench-after">{current.comparisonMetrics.retention.after}</span>
          </div>
          <span className="c-mod__bench-caption">Bloom&apos;s Level 3 Branching</span>
        </div>

        <div className="c-mod__benchmark-col">
          <span className="c-mod__bench-label">LMS Tracking Precision</span>
          <div className="c-mod__bench-values">
            <span className="c-mod__bench-before">{current.comparisonMetrics.tracking.before}</span>
            <span className="c-mod__bench-arrow">→</span>
            <span className="c-mod__bench-after">{current.comparisonMetrics.tracking.after}</span>
          </div>
          <span className="c-mod__bench-caption">xAPI &amp; SCORM Telemetry</span>
        </div>
      </div>

      {/* Bottom Conversion Action */}
      <div className="c-mod__cta-bar">
        <div className="c-mod__cta-info">
          <span className="c-mod__cta-title">Have legacy PowerPoint decks or manual PDF binders?</span>
          <span className="c-mod__cta-sub">
            Request a complimentary modernization assessment and pilot sample from our instructional design studio.
          </span>
        </div>

        <Link
          href="/contact?subject=Content+Modernization+Assessment"
          className="c-btn c-btn--primary c-btn--md"
        >
          <span>Request Modernization Audit</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
