"use client";

import { useState } from "react";
import "./FaqAccordion.css";

interface FaqItem {
  question: string;
  answer: string;
}

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Which authoring tools and platforms does 3A Learning Solutions utilize?",
    answer:
      "We develop custom courseware using industry-standard enterprise authoring suites including Articulate Storyline 360, Articulate Rise, Adobe Captivate, and Vyond, alongside custom web technologies (HTML5, Vanilla CSS, React, TypeScript, and Three.js/WebGL for high-fidelity 3D software simulations).",
  },
  {
    question: "How do you ensure compatibility with our specific corporate LMS?",
    answer:
      "Every module is packaged and validated strictly against SCORM 1.2, SCORM 2004 (2nd, 3rd, and 4th Editions), xAPI (Tin Can API), and cmi5 standards. Before final delivery, all course packages are stress-tested on SCORM Cloud and verified across target enterprise platforms including Moodle, Cornerstone OnDemand, SAP SuccessFactors, Docebo, Canvas, and Blackboard.",
  },
  {
    question: "Does our organization receive full ownership of the editable source files?",
    answer:
      "Yes, 100%. Upon project completion and milestone acceptance, we provide full handover of all raw source assets—including Articulate Storyline (.story) files, Adobe Captivate (.cptx) files, high-resolution graphic source vectors, audio tracks, and instructional storyboards. You have complete autonomy to modify or re-publish in the future.",
  },
  {
    question: "What is your typical project timeline from kickoff to final LMS delivery?",
    answer:
      "A typical 20-to-30 minute custom interactive eLearning module requires approximately 3 to 4 weeks across our 5-stage ADDIE/SAM workflow: Discovery & Storyboarding (Week 1–2), Creative Authoring & Audio Sync (Week 2–3), and Alpha/Beta LMS Review & Final Packaging (Week 3–4). Accelerated turnarounds are available for time-sensitive compliance mandates.",
  },
  {
    question: "Can 3A Learning Solutions convert our existing PowerPoint decks and PDFs into digital courses?",
    answer:
      "Yes. Our Learning Content Modernization service specifically audits and converts legacy PPT slide decks, static PDF standard operating procedures (SOPs), and facilitator manuals into engaging, mobile-responsive HTML5/SCORM modules with interactive decision checks, animated diagrams, and professional voiceover.",
  },
  {
    question: "Do you support multilingual translation and localized voiceovers for global workforces?",
    answer:
      "Yes. We support end-to-end localization across 20+ global languages—including French, Spanish, German, Arabic, Japanese, Mandarin, and regional Indian languages. Our services cover localized human native voiceover recording, closed-caption synchronization, and culturally adapted visual assets.",
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleIdx = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="c-accordion">
      {HOMEPAGE_FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="c-card"
            style={{
              marginBottom: "12px",
              padding: "0",
              border: `1px solid ${isOpen ? "var(--color-primary)" : "var(--border-light)"}`,
              transition: "border-color 0.2s ease",
            }}
          >
            <button
              onClick={() => toggleIdx(idx)}
              style={{
                width: "100%",
                padding: "18px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: isOpen ? "var(--bg-secondary)" : "#ffffff",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontWeight: 700,
                fontSize: "var(--font-size-sm)",
                color: isOpen ? "var(--color-primary)" : "var(--text-headline)",
              }}
              aria-expanded={isOpen}
            >
              <span style={{ paddingRight: "16px" }}>{faq.question}</span>
              <span style={{ fontSize: "1.25rem", color: "var(--color-primary)", minWidth: "16px", textAlign: "right" }}>
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div style={{ padding: "0 24px 20px 24px", backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--border-light)" }}>
                <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-body)", lineHeight: 1.7, margin: 0, paddingTop: "14px" }}>
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

