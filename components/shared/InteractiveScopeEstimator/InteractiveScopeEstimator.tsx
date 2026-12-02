"use client";

import { useState } from "react";
import "./InteractiveScopeEstimator.css";

interface ScopeOptions {
  serviceType: string;
  moduleScale: string;
  interactivityLevel: string;
  lmsTarget: string;
}

interface InteractiveScopeEstimatorProps {
  onScopeSelected?: (scopeSummary: string) => void;
}

export default function InteractiveScopeEstimator({
  onScopeSelected,
}: InteractiveScopeEstimatorProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [scope, setScope] = useState<ScopeOptions>({
    serviceType: "Custom eLearning Development",
    moduleScale: "4–8 Standard Modules (20–45 mins each)",
    interactivityLevel: "Level 3: Branching Scenarios & Decision Trees",
    lmsTarget: "SCORM 2004 4th Edition (Cornerstone / SuccessFactors)",
  });
  const [applied, setApplied] = useState(false);

  // Compute estimated timeline
  const getEstimatedTimeline = () => {
    if (scope.serviceType.includes("Corporate Training")) {
      return "1 to 2 Weeks (Cohort Scheduling & Lab Setup)";
    }
    if (scope.moduleScale.includes("1–3")) {
      if (scope.interactivityLevel.includes("Level 4")) return "3 to 5 Weeks";
      return "2 to 3 Weeks";
    }
    if (scope.moduleScale.includes("4–8")) {
      if (scope.interactivityLevel.includes("Level 4")) return "6 to 8 Weeks";
      return "4 to 6 Weeks";
    }
    return "8 to 12 Weeks (Phased Delivery)";
  };

  // Compute recommended tooling
  const getRecommendedTooling = () => {
    if (scope.serviceType.includes("Corporate Training")) {
      return "Dedicated Master Trainer + Hands-on Cloud Sandbox Labs";
    }
    if (scope.interactivityLevel.includes("Level 4")) {
      return "Articulate Storyline 360 + Blender 3D + Custom JS";
    }
    if (scope.serviceType.includes("Microlearning")) {
      return "Articulate Rise 360 / Storyline 360 + Vyond 2D Animation";
    }
    return "Articulate Storyline 360 + Adobe Creative Cloud Suite";
  };

  const handleApplyScope = () => {
    const summary = `Selected Scope: [${scope.serviceType}] | Scale: [${scope.moduleScale}] | Interactivity: [${scope.interactivityLevel}] | Target LMS: [${scope.lmsTarget}] | Est. Timeline: [${getEstimatedTimeline()}]`;
    if (onScopeSelected) {
      onScopeSelected(summary);
    }
    setApplied(true);
    const formElement = document.getElementById("inquiry-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="c-card"
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid var(--border-medium)",
        borderRadius: "var(--border-radius-md)",
        padding: "32px",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <div className="c-flex c-flex-between" style={{ alignItems: "center", marginBottom: "8px" }}>
          <span className="c-badge c-badge--teal">Instant Scoping Tool</span>
          <span style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", fontWeight: 600 }}>
            Step 0{currentStep} of 04
          </span>
        </div>
        <h3 style={{ fontSize: "var(--font-size-xl)", color: "var(--text-headline)", margin: 0 }}>
          Interactive Project Scope &amp; Timeline Estimator
        </h3>
        <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-muted)", marginTop: "6px" }}>
          Select your requirements below to instantly model projected delivery timelines, authoring suites, and deliverables.
        </p>
      </div>

      {/* Step Indicators */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
          marginBottom: "28px",
        }}
      >
        {[
          { step: 1, label: "1. Service Type" },
          { step: 2, label: "2. Scale / Seat Time" },
          { step: 3, label: "3. Interactivity" },
          { step: 4, label: "4. Target LMS" },
        ].map((item) => (
          <button
            key={item.step}
            type="button"
            onClick={() => setCurrentStep(item.step)}
            style={{
              padding: "8px 10px",
              backgroundColor:
                currentStep === item.step
                  ? "var(--color-primary)"
                  : currentStep > item.step
                  ? "var(--color-primary-light)"
                  : "var(--bg-secondary)",
              color:
                currentStep === item.step
                  ? "#ffffff"
                  : currentStep > item.step
                  ? "var(--color-primary)"
                  : "var(--text-muted)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--border-radius-sm)",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
              textAlign: "center",
              transition: "all var(--transition-fast)",
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Step 1: Service Type */}
      {currentStep === 1 && (
        <div>
          <h4 style={{ fontSize: "var(--font-size-base)", marginBottom: "16px" }}>
            Select Your Primary Solution Need:
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              "Custom eLearning Development",
              "SCORM & xAPI Content Development",
              "Software Simulation & Sandbox",
              "Flash / Legacy to HTML5 Conversion",
              "Mobile Microlearning Solutions",
              "Corporate Workforce Training (3 P's)",
            ].map((type) => {
              const isSelected = scope.serviceType === type;
              return (
                <div
                  key={type}
                  onClick={() => setScope({ ...scope, serviceType: type })}
                  style={{
                    padding: "14px 16px",
                    backgroundColor: isSelected ? "var(--color-primary-light)" : "var(--bg-secondary)",
                    border: isSelected ? "2px solid var(--color-primary)" : "1px solid var(--border-light)",
                    borderRadius: "var(--border-radius-sm)",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="radio"
                      name="serviceType"
                      checked={isSelected}
                      onChange={() => setScope({ ...scope, serviceType: type })}
                      style={{ cursor: "pointer" }}
                    />
                    <span style={{ fontSize: "var(--font-size-sm)", fontWeight: isSelected ? 700 : 500, color: "var(--text-headline)" }}>
                      {type}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Scale & Seat Time */}
      {currentStep === 2 && (
        <div>
          <h4 style={{ fontSize: "var(--font-size-base)", marginBottom: "16px" }}>
            Select Volume &amp; Target Seat Time:
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              "1–3 Micro-Modules (<15 mins each)",
              "4–8 Standard Modules (20–45 mins each)",
              "Comprehensive Academy / Curriculum (10+ Modules)",
              "Corporate Masterclass Workshop (2–3 Days Cohort)",
            ].map((scale) => {
              const isSelected = scope.moduleScale === scale;
              return (
                <div
                  key={scale}
                  onClick={() => setScope({ ...scope, moduleScale: scale })}
                  style={{
                    padding: "14px 16px",
                    backgroundColor: isSelected ? "var(--color-primary-light)" : "var(--bg-secondary)",
                    border: isSelected ? "2px solid var(--color-primary)" : "1px solid var(--border-light)",
                    borderRadius: "var(--border-radius-sm)",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="radio"
                      name="moduleScale"
                      checked={isSelected}
                      onChange={() => setScope({ ...scope, moduleScale: scale })}
                      style={{ cursor: "pointer" }}
                    />
                    <span style={{ fontSize: "var(--font-size-sm)", fontWeight: isSelected ? 700 : 500, color: "var(--text-headline)" }}>
                      {scale}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Interactivity Level */}
      {currentStep === 3 && (
        <div>
          <h4 style={{ fontSize: "var(--font-size-base)", marginBottom: "16px" }}>
            Select Interactivity Level (Bloom&apos;s Depth):
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              {
                title: "Level 1: Passive & Explanatory",
                desc: "Linear navigation, voiceover audio, graphic illustrations, end-of-module assessment quiz.",
              },
              {
                title: "Level 2: Limited Interactivity",
                desc: "Click-to-reveal layouts, interactive tabs, hotspots, drag-and-drop matching exercises.",
              },
              {
                title: "Level 3: Branching Scenarios & Decision Trees",
                desc: "Real-world conversational decision trees, consequence paths, and role-based situation challenges.",
              },
              {
                title: "Level 4: High-Fidelity Simulation & 3D",
                desc: "Interactive software sandboxes ('Show-Me/Try-Me'), 3D machinery teardowns, or gamified quests.",
              },
            ].map((lvl) => {
              const isSelected = scope.interactivityLevel.includes(lvl.title.split(":")[0]);
              return (
                <div
                  key={lvl.title}
                  onClick={() => setScope({ ...scope, interactivityLevel: lvl.title })}
                  style={{
                    padding: "16px",
                    backgroundColor: isSelected ? "var(--color-primary-light)" : "var(--bg-secondary)",
                    border: isSelected ? "2px solid var(--color-primary)" : "1px solid var(--border-light)",
                    borderRadius: "var(--border-radius-sm)",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <input
                      type="radio"
                      name="interactivityLevel"
                      checked={isSelected}
                      onChange={() => setScope({ ...scope, interactivityLevel: lvl.title })}
                      style={{ cursor: "pointer" }}
                    />
                    <strong style={{ fontSize: "var(--font-size-sm)", color: "var(--text-headline)" }}>
                      {lvl.title}
                    </strong>
                  </div>
                  <p style={{ fontSize: "var(--font-size-xs)", color: "var(--text-body)", margin: 0, paddingLeft: "24px", lineHeight: 1.5 }}>
                    {lvl.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Target LMS */}
      {currentStep === 4 && (
        <div>
          <h4 style={{ fontSize: "var(--font-size-base)", marginBottom: "16px" }}>
            Select Target LMS &amp; Compliance Packaging:
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {[
              "SCORM 1.2 (Universal / Legacy LMS)",
              "SCORM 2004 4th Edition (Cornerstone / SuccessFactors)",
              "xAPI / Tin Can (Granular Learning Record Store)",
              "LTI 1.3 / Canvas / Moodle Higher Ed Architecture",
              "Standalone Web / Mobile Offline PWA Package",
            ].map((lms) => {
              const isSelected = scope.lmsTarget === lms;
              return (
                <div
                  key={lms}
                  onClick={() => setScope({ ...scope, lmsTarget: lms })}
                  style={{
                    padding: "14px 16px",
                    backgroundColor: isSelected ? "var(--color-primary-light)" : "var(--bg-secondary)",
                    border: isSelected ? "2px solid var(--color-primary)" : "1px solid var(--border-light)",
                    borderRadius: "var(--border-radius-sm)",
                    cursor: "pointer",
                    transition: "all var(--transition-fast)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="radio"
                      name="lmsTarget"
                      checked={isSelected}
                      onChange={() => setScope({ ...scope, lmsTarget: lms })}
                      style={{ cursor: "pointer" }}
                    />
                    <span style={{ fontSize: "var(--font-size-sm)", fontWeight: isSelected ? 700 : 500, color: "var(--text-headline)" }}>
                      {lms}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div
        className="c-flex c-flex-between"
        style={{
          borderTop: "1px solid var(--border-light)",
          paddingTop: "16px",
          marginBottom: "28px",
          alignItems: "center",
        }}
      >
        <button
          type="button"
          disabled={currentStep === 1}
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          className="c-btn c-btn--outline c-btn--sm"
          style={{
            visibility: currentStep === 1 ? "hidden" : "visible",
            borderRadius: "var(--border-radius-sm)",
          }}
        >
          ← Previous Step
        </button>

        <span style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
          Step {currentStep} of 4
        </span>

        {currentStep < 4 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1))}
            className="c-btn c-btn--primary c-btn--sm"
            style={{ borderRadius: "var(--border-radius-sm)" }}
          >
            Next Step →
          </button>
        ) : (
          <span className="c-badge c-badge--teal">Scope Complete</span>
        )}
      </div>

      {/* Computed Scope Summary & Action Box */}
      <div
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-medium)",
          borderRadius: "var(--border-radius-sm)",
          padding: "24px",
        }}
      >
        <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-primary)", marginBottom: "8px" }}>
          Project Scope Synthesis &amp; Projections:
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "20px",
          }}
        >
          <div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>Estimated Timeline</div>
            <div style={{ fontSize: "var(--font-size-base)", fontWeight: 800, color: "var(--text-headline)" }}>
              ⏱ {getEstimatedTimeline()}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>Recommended Tech Stack</div>
            <div style={{ fontSize: "var(--font-size-sm)", fontWeight: 700, color: "var(--text-headline)" }}>
              🛠 {getRecommendedTooling()}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>IP Ownership Handover</div>
            <div style={{ fontSize: "var(--font-size-sm)", fontWeight: 700, color: "var(--color-accent-teal)" }}>
              📦 100% Raw Source Files (.story / .cptx)
            </div>
          </div>
        </div>

        <div
          className="c-flex c-flex-between"
          style={{
            borderTop: "1px solid var(--border-light)",
            paddingTop: "16px",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
            {applied ? (
              <span style={{ color: "var(--color-accent-teal)", fontWeight: 700 }}>
                ✓ This scope has been applied to the inquiry form below!
              </span>
            ) : (
              "Click below to automatically transfer this scope into your enterprise inquiry."
            )}
          </div>

          <button
            type="button"
            onClick={handleApplyScope}
            className="c-btn c-btn--primary c-btn--sm"
            style={{ borderRadius: "var(--border-radius-sm)" }}
          >
            Apply Scope to Inquiry Form &amp; Request Proposal ↓
          </button>
        </div>
      </div>
    </div>
  );
}

