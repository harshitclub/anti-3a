"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { THREE_PS_CATALOG, TrainingTrack } from "@/data/corporateTrainingData";
import "./CorporateCatalogExplorer.css";

type PillarFilter = "All" | "Product" | "People" | "Process";

const PILLARS: { label: string; value: PillarFilter }[] = [
  { label: "All 3 P's Tracks", value: "All" },
  { label: "Product (Technology & Systems)", value: "Product" },
  { label: "People (Behavioral & Leadership)", value: "People" },
  { label: "Process (Quality & Operational Excellence)", value: "Process" },
];

export default function CorporateCatalogExplorer() {
  const [selectedPillar, setSelectedPillar] = useState<PillarFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(null);

  const filteredTracks = useMemo(() => {
    return THREE_PS_CATALOG.filter((track: TrainingTrack) => {
      const matchesPillar =
        selectedPillar === "All" || track.pillar === selectedPillar;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesPillar;

      const matchesSearch =
        track.title.toLowerCase().includes(q) ||
        track.shortDesc.toLowerCase().includes(q) ||
        track.targetAudience.toLowerCase().includes(q) ||
        track.keyTopics.some((topic) => topic.toLowerCase().includes(q)) ||
        track.businessValue.toLowerCase().includes(q);

      return matchesPillar && matchesSearch;
    });
  }, [selectedPillar, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedTrackId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Search & Filter Toolbar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        {/* Search input */}
        <div style={{ position: "relative", maxWidth: "600px", width: "100%" }}>
          <input
            type="text"
            className="c-input"
            placeholder="Search training tracks by technology, role, or skill (e.g. Cloud, Six Sigma, Communication, Power BI)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: "42px" }}
            aria-label="Search corporate training tracks"
          />
          <span
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
              fontSize: "16px",
            }}
          >
            🔍
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 700,
              }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* 3 P's Category Filter Buttons */}
        <div className="c-flex c-flex-wrap c-gap-xs" role="tablist">
          {PILLARS.map((p) => {
            const count =
              p.value === "All"
                ? THREE_PS_CATALOG.length
                : THREE_PS_CATALOG.filter((t) => t.pillar === p.value).length;
            const isActive = selectedPillar === p.value;

            return (
              <button
                key={p.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedPillar(p.value)}
                className={`c-btn c-btn--sm ${isActive ? "c-btn--primary" : "c-btn--outline"}`}
                style={{
                  borderRadius: "var(--border-radius-sm)",
                  padding: "8px 14px",
                  fontSize: "var(--font-size-xs)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>{p.label}</span>
                <span
                  style={{
                    backgroundColor: isActive
                      ? "rgba(255, 255, 255, 0.25)"
                      : "var(--bg-tertiary)",
                    color: isActive ? "#ffffff" : "var(--text-muted)",
                    padding: "2px 6px",
                    borderRadius: "2px",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count Bar */}
      {(selectedPillar !== "All" || searchQuery) && (
        <div
          className="c-flex c-flex-between"
          style={{
            marginBottom: "24px",
            padding: "10px 14px",
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--border-radius-sm)",
            fontSize: "var(--font-size-xs)",
          }}
        >
          <span>
            Showing <strong>{filteredTracks.length}</strong> of{" "}
            <strong>{THREE_PS_CATALOG.length}</strong> training tracks
            {searchQuery && (
              <>
                {" "}
                matching &quot;<strong>{searchQuery}</strong>&quot;
              </>
            )}
            {selectedPillar !== "All" && (
              <>
                {" "}
                in <em>{selectedPillar}</em>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedPillar("All");
              setSearchQuery("");
            }}
            style={{
              background: "none",
              border: "none",
              color: "var(--color-primary)",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "var(--font-size-xs)",
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Grid of Training Tracks */}
      {filteredTracks.length === 0 ? (
        <div
          className="c-card"
          style={{
            textAlign: "center",
            padding: "48px 24px",
            backgroundColor: "var(--bg-secondary)",
          }}
        >
          <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔍</div>
          <h3>No Training Tracks Match Your Query</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
            We customize syllabi across any specialized technology, leadership framework, or operational standard. Contact our corporate training advisory desk.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedPillar("All");
              setSearchQuery("");
            }}
            className="c-btn c-btn--outline c-btn--sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="c-grid-2" style={{ gap: "24px" }}>
          {filteredTracks.map((track: TrainingTrack) => {
            const isExpanded = expandedTrackId === track.id;

            return (
              <div
                key={track.id}
                className="c-card c-card--hover"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#ffffff",
                  borderTop:
                    track.pillar === "Product"
                      ? "3px solid var(--color-primary)"
                      : track.pillar === "People"
                      ? "3px solid var(--color-accent-teal)"
                      : "3px solid var(--color-accent-amber)",
                }}
              >
                {/* Header: Badge & Duration */}
                <div
                  className="c-flex c-flex-between"
                  style={{ marginBottom: "10px", alignItems: "center" }}
                >
                  <span
                    className={`c-badge ${
                      track.pillar === "Product"
                        ? "c-badge--primary"
                        : track.pillar === "People"
                        ? "c-badge--teal"
                        : "c-badge--neutral"
                    }`}
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    {track.pillarLabel}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      backgroundColor: "var(--bg-tertiary)",
                      padding: "2px 8px",
                      borderRadius: "var(--border-radius-sm)",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                    }}
                  >
                    ⏱ {track.duration}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "var(--font-size-lg)",
                    marginBottom: "8px",
                    color: "var(--text-headline)",
                  }}
                >
                  {track.title}
                </h3>

                {/* Short Description */}
                <p
                  style={{
                    fontSize: "var(--font-size-sm)",
                    color: "var(--text-body)",
                    lineHeight: 1.6,
                    marginBottom: "14px",
                  }}
                >
                  {track.shortDesc}
                </p>

                {/* Target Audience Pill */}
                <div
                  style={{
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-muted)",
                    marginBottom: "14px",
                    padding: "8px 10px",
                    backgroundColor: "var(--bg-secondary)",
                    borderRadius: "var(--border-radius-sm)",
                  }}
                >
                  <strong style={{ color: "var(--text-headline)" }}>Target Audience: </strong>
                  {track.targetAudience}
                </div>

                {/* Key Syllabus Topics (Collapsible / Preview) */}
                <div style={{ marginBottom: "16px", flexGrow: 1 }}>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "var(--text-headline)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      marginBottom: "6px",
                    }}
                  >
                    Core Curriculum Topics:
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      fontSize: "var(--font-size-xs)",
                    }}
                  >
                    {(isExpanded ? track.keyTopics : track.keyTopics.slice(0, 2)).map(
                      (topic, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            gap: "6px",
                            color: "var(--text-body)",
                          }}
                        >
                          <span
                            style={{
                              color: "var(--color-primary)",
                              fontWeight: 700,
                              fontSize: "13px",
                            }}
                          >
                            •
                          </span>
                          <span>{topic}</span>
                        </li>
                      )
                    )}
                  </ul>
                  {track.keyTopics.length > 2 && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(track.id)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        cursor: "pointer",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "4px 0",
                        marginTop: "4px",
                      }}
                    >
                      {isExpanded
                        ? "▲ Show Fewer Topics"
                        : `▼ View Full Syllabus (+${track.keyTopics.length - 2} more topics)`}
                    </button>
                  )}
                </div>

                {/* Business Value Footnote */}
                <div
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderLeft: "3px solid var(--color-primary)",
                    padding: "8px 12px",
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-muted)",
                    marginBottom: "16px",
                    borderRadius: "0 var(--border-radius-sm) var(--border-radius-sm) 0",
                  }}
                >
                  <strong style={{ color: "var(--text-headline)" }}>Business Impact: </strong>
                  {track.businessValue}
                </div>

                {/* Card Footer: Action Buttons */}
                <div
                  className="c-flex c-flex-between"
                  style={{
                    marginTop: "auto",
                    paddingTop: "14px",
                    borderTop: "1px solid var(--border-light)",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href={`/contact?subject=Corporate+Training&track=${encodeURIComponent(
                      track.title
                    )}`}
                    className="c-btn c-btn--primary c-btn--sm"
                    style={{ borderRadius: "var(--border-radius-sm)" }}
                  >
                    Request Cohort Proposal →
                  </Link>
                  <Link
                    href="/contact"
                    style={{
                      fontSize: "var(--font-size-xs)",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      textDecoration: "none",
                    }}
                  >
                    Customize Syllabus
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

