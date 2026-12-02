"use client";

import { useState } from "react";
import Link from "next/link";
import {
  EXECUTIVE_MASTERCLASSES,
  MasterclassDetail,
} from "@/data/corporateTrainingData";
import "./ExecutiveMasterclassesTabs.css";

export default function ExecutiveMasterclassesTabs() {
  const [activeId, setActiveId] = useState<string>(
    EXECUTIVE_MASTERCLASSES[0].id
  );

  const activeMasterclass =
    EXECUTIVE_MASTERCLASSES.find((m) => m.id === activeId) ||
    EXECUTIVE_MASTERCLASSES[0];

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid var(--border-medium)",
        borderRadius: "var(--border-radius-md)",
        overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Top Tab Bar: Scrollable list of 6 Masterclasses */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          backgroundColor: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border-light)",
          padding: "4px 8px 0 8px",
          gap: "4px",
        }}
        role="tablist"
      >
        {EXECUTIVE_MASTERCLASSES.map((mc: MasterclassDetail) => {
          const isActive = mc.id === activeId;
          return (
            <button
              key={mc.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(mc.id)}
              style={{
                padding: "12px 18px",
                border: "none",
                background: isActive ? "#ffffff" : "transparent",
                color: isActive ? "var(--color-primary)" : "var(--text-muted)",
                fontWeight: isActive ? 700 : 500,
                fontSize: "var(--font-size-xs)",
                cursor: "pointer",
                whiteSpace: "nowrap",
                borderTop: isActive
                  ? "3px solid var(--color-primary)"
                  : "3px solid transparent",
                borderLeft: isActive
                  ? "1px solid var(--border-light)"
                  : "1px solid transparent",
                borderRight: isActive
                  ? "1px solid var(--border-light)"
                  : "1px solid transparent",
                borderRadius: "var(--border-radius-sm) var(--border-radius-sm) 0 0",
                transition: "all var(--transition-fast)",
              }}
            >
              {mc.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Main Tab Content Pane */}
      <div style={{ padding: "32px" }}>
        {/* Header Block: Title, Badges & Cohort Booking */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "20px",
            marginBottom: "24px",
            paddingBottom: "20px",
            borderBottom: "1px solid var(--border-light)",
          }}
        >
          <div>
            <div className="c-flex c-gap-xs" style={{ marginBottom: "10px" }}>
              <span className="c-badge c-badge--primary">{activeMasterclass.category}</span>
              <span className="c-badge c-badge--neutral">Level: {activeMasterclass.level}</span>
              <span className="c-badge c-badge--teal">
                ⏱ {activeMasterclass.duration} ({activeMasterclass.hours})
              </span>
            </div>
            <h3
              style={{
                fontSize: "var(--font-size-2xl)",
                color: "var(--text-headline)",
                marginBottom: "8px",
              }}
            >
              {activeMasterclass.title}
            </h3>
            <p
              style={{
                fontSize: "var(--font-size-base)",
                color: "var(--text-body)",
                maxWidth: "760px",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {activeMasterclass.overview}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              minWidth: "220px",
            }}
          >
            <Link
              href={`/contact?subject=Masterclass+Booking&masterclass=${encodeURIComponent(
                activeMasterclass.title
              )}`}
              className="c-btn c-btn--primary"
              style={{ textAlign: "center", borderRadius: "var(--border-radius-sm)" }}
            >
              Book Corporate Cohort →
            </Link>
            <Link
              href="/contact"
              className="c-btn c-btn--outline c-btn--sm"
              style={{ textAlign: "center", borderRadius: "var(--border-radius-sm)" }}
            >
              Request Custom Syllabus
            </Link>
          </div>
        </div>

        {/* 2-Column Info: Audience & Capstone */}
        <div
          className="c-grid-2"
          style={{
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          {/* Target Audience & Prerequisites */}
          <div
            style={{
              padding: "20px",
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "var(--border-radius-sm)",
              border: "1px solid var(--border-light)",
            }}
          >
            <h4
              style={{
                fontSize: "var(--font-size-sm)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "var(--text-headline)",
                marginBottom: "12px",
              }}
            >
              Target Audience
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "var(--font-size-xs)",
                color: "var(--text-body)",
                marginBottom: "16px",
              }}
            >
              {activeMasterclass.targetAudience.map((aud, i) => (
                <li key={i} style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                  <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>•</span>
                  <span>{aud}</span>
                </li>
              ))}
            </ul>
            <div
              style={{
                fontSize: "var(--font-size-xs)",
                color: "var(--text-muted)",
                borderTop: "1px solid var(--border-light)",
                paddingTop: "10px",
              }}
            >
              <strong style={{ color: "var(--text-headline)" }}>Prerequisites: </strong>
              {activeMasterclass.prerequisites}
            </div>
          </div>

          {/* Capstone Project Showcase */}
          <div
            style={{
              padding: "20px",
              backgroundColor: "var(--color-primary-light)",
              borderRadius: "var(--border-radius-sm)",
              border: "1px solid var(--color-primary-subtle)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "var(--color-primary)",
                marginBottom: "6px",
              }}
            >
              Hands-On Capstone Project
            </div>
            <h4
              style={{
                fontSize: "var(--font-size-base)",
                color: "var(--color-primary-dark)",
                marginBottom: "8px",
              }}
            >
              Practical Enterprise Application
            </h4>
            <p
              style={{
                fontSize: "var(--font-size-xs)",
                color: "var(--text-body)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {activeMasterclass.capstoneProject}
            </p>
          </div>
        </div>

        {/* Day-by-Day Detailed Curriculum */}
        <div>
          <h4
            style={{
              fontSize: "var(--font-size-lg)",
              color: "var(--text-headline)",
              marginBottom: "16px",
            }}
          >
            Detailed Day-by-Day Syllabus
          </h4>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(auto-fit, minmax(280px, 1fr))`,
              gap: "20px",
            }}
          >
            {activeMasterclass.dayByDayCurriculum.map((dayItem, idx) => (
              <div
                key={idx}
                style={{
                  padding: "20px",
                  backgroundColor: "#ffffff",
                  border: "1px solid var(--border-medium)",
                  borderRadius: "var(--border-radius-sm)",
                }}
              >
                <div
                  className="c-flex c-flex-between"
                  style={{ marginBottom: "8px", alignItems: "baseline" }}
                >
                  <span
                    className="c-badge c-badge--primary"
                    style={{ fontSize: "11px", fontWeight: 700 }}
                  >
                    {dayItem.day}
                  </span>
                </div>
                <h5
                  style={{
                    fontSize: "var(--font-size-sm)",
                    color: "var(--text-headline)",
                    marginBottom: "12px",
                  }}
                >
                  {dayItem.focus}
                </h5>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontSize: "var(--font-size-xs)",
                    color: "var(--text-body)",
                  }}
                >
                  {dayItem.topics.map((top, tIdx) => (
                    <li
                      key={tIdx}
                      style={{ display: "flex", alignItems: "baseline", gap: "6px" }}
                    >
                      <span
                        style={{
                          color: "var(--color-primary)",
                          fontWeight: 700,
                          fontSize: "13px",
                        }}
                      >
                        ✓
                      </span>
                      <span>{top}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

