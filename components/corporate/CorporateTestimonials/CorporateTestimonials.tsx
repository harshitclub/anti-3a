import React from "react";
import "./CorporateTestimonials.css";

interface Testimonial {
  id: string;
  quote: string;
  outcome: string;
  author: string;
  role: string;
  company: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "it-bootcamp",
    quote:
      "3A architected and delivered an intensive 6-week campus-to-corporate bootcamp for 350 fresh engineering recruits. 92% of inductees achieved immediate, day-one billability upon deployment to active client projects.",
    outcome: "Ramp time compressed by 65% with zero senior engineer fatigue",
    author: "Rajesh S.",
    role: "Senior VP & Head of Global Talent Enablement",
    company: "Tier-1 Global IT Consulting Firm",
  },
  {
    id: "fintech-gcc",
    quote:
      "The custom cloud, SRE, and microservices curriculum designed by 3A matched our proprietary stack down to our internal CI/CD pipelines. Our developers spent zero time on irrelevant theory and immediately resolved architectural bottlenecks.",
    outcome: "Cut cloud provisioning misconfigurations by 58%",
    author: "Ananya M.",
    role: "Director of Software Engineering",
    company: "Multinational Banking & Fintech GCC",
  },
  {
    id: "manufacturing-lss",
    quote:
      "3A’s Lean Six Sigma Black Belt cohorts are unlike academic lectures. The master practitioner coached our plant supervisors on live scrap and cycle-time issues, resulting in directly audited cost savings within two quarters.",
    outcome: "$240,000 in verified annual defect reduction",
    author: "Vikram P.",
    role: "VP of Manufacturing Operations & Quality",
    company: "Automotive Precision Components Group",
  },
];

export default function CorporateTestimonials() {
  return (
    <section className="c-corp-testimonials">
      <div className="c-corp-testimonials__container">
        {/* Section Header */}
        <div className="c-corp-testimonials__header">
          <span className="c-corp-testimonials__eyebrow">Enterprise Validation</span>
          <h2 className="c-corp-testimonials__title">
            Trusted by Enterprise Talent Leaders
          </h2>
          <p className="c-corp-testimonials__subhead">
            Hear directly from engineering vice presidents, talent development directors, and operational heads who rely on 3A Learning Solutions for high-consequence corporate training.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="c-corp-testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="c-corp-testimonials__card">
              <div>
                <div className="c-corp-testimonials__quote-icon" aria-hidden="true">&ldquo;</div>
                <p className="c-corp-testimonials__quote-text">{t.quote}</p>
              </div>

              <div>
                <div className="c-corp-testimonials__outcome-box">
                  <div className="c-corp-testimonials__outcome-label">Verified Enterprise Outcome:</div>
                  <div className="c-corp-testimonials__outcome-value">{t.outcome}</div>
                </div>

                <div className="c-corp-testimonials__author-box">
                  <div className="c-corp-testimonials__author-name">{t.author}</div>
                  <div className="c-corp-testimonials__author-role">{t.role}</div>
                  <div className="c-corp-testimonials__author-company">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

