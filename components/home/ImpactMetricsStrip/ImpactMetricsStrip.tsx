"use client";

import Link from "next/link";
import { COMPANY_INFO } from "@/data/companyData";
import "./ImpactMetricsStrip.css";

interface MetricStat {
  id: string;
  value: string;
  suffix: string;
  label: string;
  description: string;
}

const STATS: MetricStat[] = [
  {
    id: "learners",
    value: "100,000",
    suffix: "+",
    label: "Professionals Trained",
    description: "Enterprise learners across global corporate rollouts in 40+ countries.",
  },
  {
    id: "hours",
    value: "50,000",
    suffix: "+",
    label: "Learning Hours Delivered",
    description: "SCORM-compliant interactive courseware, 3D simulations & microlearning.",
  },
  {
    id: "clients",
    value: "200",
    suffix: "+",
    label: "Enterprise Clients",
    description: "Trusted by Fortune 500 multinationals and regulated industry leaders.",
  },
  {
    id: "quality",
    value: "100",
    suffix: "%",
    label: "Audit Quality Commitment",
    description: "ISO 9001:2015 certified studio standard ensuring zero LMS conformance defects.",
  },
];

export default function ImpactMetricsStrip() {
  return (
    <section className="c-metrics">
      <div className="container">
        {/* Refined Section Header */}
        <div className="c-metrics__header">
          <span className="c-metrics__eyebrow">
            Empirical Workforce Impact
          </span>
          <h2 className="c-metrics__title">
            Measurable Scale &amp; Quality Across Global Deployments
          </h2>
        </div>

        {/* 4-Column Clean Metric Grid */}
        <div className="c-metrics__grid">
          {STATS.map((stat) => (
            <div key={stat.id} className="c-metrics__item">
              <div className="c-metrics__number-wrap">
                <span className="c-metrics__number">{stat.value}</span>
                <span className="c-metrics__suffix">{stat.suffix}</span>
              </div>

              <h3 className="c-metrics__label">{stat.label}</h3>

              <p className="c-metrics__desc">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Quiet, Professional Compliance Bar */}
        <div className="c-metrics__footer">
          <span className="c-metrics__footer-note">
            Universal Conformance: SCORM 1.2 / 2004 · xAPI / Tin Can · cmi5 · Section 508 &amp; WCAG 2.1 AA
          </span>
          <Link href="/about" className="c-metrics__footer-link">
            <span>Quality Assurance Framework</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
