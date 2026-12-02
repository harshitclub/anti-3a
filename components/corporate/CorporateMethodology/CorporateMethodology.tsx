import React from "react";
import "./CorporateMethodology.css";

interface StepItem {
  num: string;
  title: string;
  desc: string;
}

const STEPS: StepItem[] = [
  {
    num: "01",
    title: "Needs Analysis & Skill Audit",
    desc: "We analyze your team’s existing skill matrix, identify competency gaps, and align the learning outcomes with your strategic deliverables.",
  },
  {
    num: "02",
    title: "Custom Curriculum Design",
    desc: "We tailor the course content, code repositories, and practical lab exercises to match your organization’s actual technical and business environment.",
  },
  {
    num: "03",
    title: "Master Faculty Delivery",
    desc: "Certified industry practitioners lead intensive, interactive training sessions—either onsite at your premises or via synchronous virtual cohorts.",
  },
  {
    num: "04",
    title: "Assessment & ROI Reporting",
    desc: "We evaluate learner proficiency through hands-on capstone projects and provide talent leaders with detailed post-training competency reporting.",
  },
];

export default function CorporateMethodology() {
  return (
    <section className="c-corp-methodology">
      <div className="c-corp-methodology__container">
        {/* Section Header */}
        <div className="c-corp-methodology__header">
          <span className="c-corp-methodology__eyebrow">Proven Methodology</span>
          <h2 className="c-corp-methodology__title">
            Our Corporate Engagement Process
          </h2>
          <p className="c-corp-methodology__subhead">
            Every enterprise training engagement follows a structured 4-step framework designed to deliver measurable workforce impact with zero operational overhead.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="c-corp-methodology__grid">
          {STEPS.map((s) => (
            <div key={s.num} className="c-corp-methodology__step-card">
              <div className="c-corp-methodology__step-num">{s.num}</div>
              <h3 className="c-corp-methodology__step-title">{s.title}</h3>
              <p className="c-corp-methodology__step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
