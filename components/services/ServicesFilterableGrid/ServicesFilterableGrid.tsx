"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceItem } from "@/data/servicesData";
import "./ServicesFilterableGrid.css";

interface Props {
  services: ServiceItem[];
}

export default function ServicesFilterableGrid({ services }: Props) {
  const [selectedPillar, setSelectedPillar] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const pillars = [
    { key: "All", label: "All Solutions (16)" },
    { key: "Content", label: "Custom Content (5)" },
    { key: "Technology", label: "Technology & LMS (4)" },
    { key: "Media", label: "Media & Simulations (4)" },
    { key: "Strategy", label: "Strategic L&D (3)" },
  ];

  const filtered = services.filter((service) => {
    const matchesPillar = selectedPillar === "All" || service.pillar === selectedPillar;
    const matchesSearch =
      searchQuery.trim() === "" ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesPillar && matchesSearch;
  });

  return (
    <div>
      {/* Controls Bar: Filters & Search */}
      <div
        className="c-flex c-flex-between"
        style={{
          alignItems: "center",
          marginBottom: "32px",
          flexWrap: "wrap",
          gap: "16px",
          paddingBottom: "20px",
          borderBottom: "1px solid var(--border-light)",
        }}
      >
        {/* Pillar Filter Tabs */}
        <div className="c-flex c-flex-wrap" style={{ gap: "8px" }}>
          {pillars.map((p) => {
            const isActive = selectedPillar === p.key;
            return (
              <button
                key={p.key}
                onClick={() => setSelectedPillar(p.key)}
                className={`c-btn c-btn--sm ${isActive ? "c-btn--primary" : "c-btn--secondary"}`}
                style={{
                  borderRadius: "var(--border-radius-sm)",
                  fontSize: "12px",
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Keyword Search Input */}
        <div style={{ minWidth: "260px", maxWidth: "340px", width: "100%" }}>
          <input
            type="text"
            className="c-input"
            placeholder="Search by keyword (e.g. SCORM, Sim)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: "8px 12px", fontSize: "13px" }}
          />
        </div>
      </div>

      {/* Results Count Notification */}
      <div style={{ marginBottom: "20px", fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
        Showing <strong>{filtered.length}</strong> of {services.length} enterprise learning capabilities
      </div>

      {/* Services Grid */}
      {filtered.length > 0 ? (
        <div className="c-grid-2">
          {filtered.map((service) => (
            <div key={service.slug} className="c-card c-card--hover">
              <div className="c-flex c-flex-between" style={{ marginBottom: "12px", alignItems: "center" }}>
                <span className="c-badge c-badge--primary">{service.pillarLabel}</span>
                <span style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", fontWeight: 700 }}>
                  {String(service.id).padStart(2, "0")}
                </span>
              </div>

              <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>{service.title}</h3>
              <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-body)", marginBottom: "16px", lineHeight: 1.6 }}>
                {service.shortDescription}
              </p>

              {/* Business Problem Solved Callout */}
              <div style={{ padding: "10px 14px", backgroundColor: "var(--bg-secondary)", borderLeft: "3px solid var(--color-primary)", marginBottom: "16px" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", color: "var(--color-primary)", marginBottom: "2px" }}>
                  Operational Problem Solved:
                </div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-headline)", lineHeight: 1.5 }}>
                  {service.businessProblem}
                </div>
              </div>

              {/* Highlights List */}
              <div style={{ marginBottom: "20px" }}>
                <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                  {service.highlights.map((h, i) => (
                    <li key={i} style={{ fontSize: "var(--font-size-xs)", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ color: "var(--color-accent-teal)", fontWeight: 700 }}>✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="c-flex c-flex-between" style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid var(--border-light)", alignItems: "center" }}>
                <Link href={`/services/${service.slug}`} className="c-btn c-btn--outline c-btn--sm">
                  Explore Architecture →
                </Link>
                <Link href="/contact" style={{ fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-primary)" }}>
                  Request Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="c-card" style={{ textAlign: "center", padding: "48px 24px", backgroundColor: "var(--bg-secondary)" }}>
          <h4 style={{ marginBottom: "8px" }}>No Capabilities Match Your Search</h4>
          <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-muted)", marginBottom: "16px" }}>
            Try clearing your search query or selecting &quot;All Solutions&quot;.
          </p>
          <button
            onClick={() => {
              setSelectedPillar("All");
              setSearchQuery("");
            }}
            className="c-btn c-btn--secondary c-btn--sm"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

