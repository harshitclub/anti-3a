"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { INDUSTRIES_DATA, IndustryItem } from "@/data/industriesData";
import "./IndustriesFilterableGrid.css";

type IndustryCategory =
  | "All"
  | "Financial & Corporate"
  | "Life Sciences & Healthcare"
  | "Industrial & Technical"
  | "Public & Strategic";

const CATEGORIES: { label: string; value: IndustryCategory }[] = [
  { label: "All Verticals", value: "All" },
  { label: "Financial & Corporate", value: "Financial & Corporate" },
  { label: "Life Sciences & Healthcare", value: "Life Sciences & Healthcare" },
  { label: "Industrial & Technical", value: "Industrial & Technical" },
  { label: "Public & Strategic", value: "Public & Strategic" },
];

export default function IndustriesFilterableGrid() {
  const [selectedCategory, setSelectedCategory] = useState<IndustryCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIndustries = useMemo(() => {
    return INDUSTRIES_DATA.filter((ind: IndustryItem) => {
      // Category filter
      const matchesCategory =
        selectedCategory === "All" || ind.category === selectedCategory;

      // Search query filter
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch =
        ind.title.toLowerCase().includes(q) ||
        ind.shortTitle.toLowerCase().includes(q) ||
        ind.tagline.toLowerCase().includes(q) ||
        ind.shortDescription.toLowerCase().includes(q) ||
        ind.complianceStandards.some((std) => std.toLowerCase().includes(q)) ||
        ind.sampleModules.some((m) => m.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search and Category Filter Toolbar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "36px",
        }}
      >
        {/* Search input */}
        <div style={{ position: "relative", maxWidth: "600px", width: "100%" }}>
          <input
            type="text"
            className="c-input"
            placeholder="Search by sector, compliance mandate (e.g., AML, OSHA, FDA, DGCA), or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: "42px" }}
            aria-label="Search industry verticals"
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

        {/* Category Pills / Filter Buttons */}
        <div className="c-flex c-flex-wrap c-gap-xs" role="tablist">
          {CATEGORIES.map((cat) => {
            const count =
              cat.value === "All"
                ? INDUSTRIES_DATA.length
                : INDUSTRIES_DATA.filter((ind) => ind.category === cat.value).length;
            const isActive = selectedCategory === cat.value;

            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.value)}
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
                <span>{cat.label}</span>
                <span
                  style={{
                    backgroundColor: isActive ? "rgba(255, 255, 255, 0.25)" : "var(--bg-tertiary)",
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

      {/* Results Count & Clear Filter Bar */}
      {(selectedCategory !== "All" || searchQuery) && (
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
            Showing <strong>{filteredIndustries.length}</strong> of{" "}
            <strong>{INDUSTRIES_DATA.length}</strong> industry verticals
            {searchQuery && (
              <>
                {" "}
                matching &quot;<strong>{searchQuery}</strong>&quot;
              </>
            )}
            {selectedCategory !== "All" && (
              <>
                {" "}
                in <em>{selectedCategory}</em>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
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

      {/* Grid of Industry Cards */}
      {filteredIndustries.length === 0 ? (
        <div
          className="c-card"
          style={{
            textAlign: "center",
            padding: "48px 24px",
            backgroundColor: "var(--bg-secondary)",
          }}
        >
          <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔍</div>
          <h3>No Industry Verticals Match Your Criteria</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
            We engineer custom digital learning solutions for virtually any regulated operational sector. Contact our enterprise team for bespoke requirements.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="c-btn c-btn--outline c-btn--sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="c-grid-2">
          {filteredIndustries.map((ind: IndustryItem) => (
            <div
              key={ind.slug}
              id={ind.slug}
              className="c-card c-card--hover"
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "3px solid var(--color-primary)",
                scrollMarginTop: "100px",
              }}
            >
              {/* Header: Badge & Category */}
              <div
                className="c-flex c-flex-between"
                style={{ marginBottom: "12px", alignItems: "center" }}
              >
                <span className="c-badge c-badge--primary">{ind.shortTitle}</span>
                <span
                  style={{
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-muted)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Sector {String(ind.id).padStart(2, "0")}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 style={{ fontSize: "var(--font-size-xl)", marginBottom: "6px", color: "var(--text-headline)" }}>
                {ind.title}
              </h3>
              <p
                style={{
                  fontSize: "var(--font-size-xs)",
                  color: "var(--color-primary)",
                  fontWeight: 600,
                  marginBottom: "12px",
                }}
              >
                {ind.tagline}
              </p>
              <p
                style={{
                  fontSize: "var(--font-size-sm)",
                  color: "var(--text-body)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                  flexGrow: 1,
                }}
              >
                {ind.shortDescription}
              </p>

              {/* Compliance Badges */}
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--text-headline)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: "8px",
                  }}
                >
                  Key Regulatory &amp; Industry Standards:
                </div>
                <div className="c-flex c-flex-wrap c-gap-xs">
                  {ind.complianceStandards.slice(0, 4).map((std, i) => (
                    <span
                      key={i}
                      className="c-badge c-badge--neutral"
                      style={{ fontSize: "11px", padding: "2px 8px" }}
                    >
                      {std}
                    </span>
                  ))}
                  {ind.complianceStandards.length > 4 && (
                    <span
                      className="c-badge c-badge--neutral"
                      style={{ fontSize: "11px", padding: "2px 8px" }}
                    >
                      +{ind.complianceStandards.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Training Focus Areas */}
              <div style={{ marginBottom: "20px" }}>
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
                  Training &amp; Enablement Focus:
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-body)",
                  }}
                >
                  {ind.tailoredSolutions.slice(0, 3).map((sol, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                      <span style={{ color: "var(--color-brand-green)", fontWeight: 700 }}>✓</span>
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer: Action Button */}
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
                  href={`/contact?subject=${encodeURIComponent(ind.shortTitle + " Industry Training")}`}
                  className="c-btn c-btn--primary c-btn--sm"
                  style={{ borderRadius: "var(--border-radius-sm)" }}
                >
                  Discuss {ind.shortTitle} Solutions →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

