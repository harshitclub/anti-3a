import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/companyData";
import "./CorporateCta.css";

export default function CorporateCta() {
  return (
    <section className="c-corp-cta">
      <div className="c-corp-cta__container">
        <span className="c-corp-cta__eyebrow">Enterprise Consultation</span>

        <h2 className="c-corp-cta__title">
          Ready to Upskill Your Enterprise Workforce?
        </h2>

        <p className="c-corp-cta__subhead">
          Connect directly with our corporate training directors to discuss your organization’s requirements, schedule a training needs analysis, or request a tailored cohort proposal.
        </p>

        <div className="c-corp-cta__actions">
          <Link
            href="/contact?subject=Corporate+Training+Consultation"
            className="c-corp-cta__btn-primary"
          >
            Request Corporate Proposal
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4"/>
            </svg>
          </Link>
          <Link
            href="/contact?subject=Corporate+Desk+Inquiry"
            className="c-corp-cta__btn-secondary"
          >
            Contact Corporate Desk
          </Link>
        </div>

        {/* Clean Contact Details */}
        <div className="c-corp-cta__contact">
          <div className="c-corp-cta__contact-item">
            <span className="c-corp-cta__contact-label">Desk:</span>
            <a
              href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}
              className="c-corp-cta__contact-link"
            >
              {COMPANY_INFO.phonePrimary}
            </a>
          </div>

          <div className="c-corp-cta__contact-item">
            <span className="c-corp-cta__contact-label">Corporate Email:</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="c-corp-cta__contact-link"
            >
              {COMPANY_INFO.email}
            </a>
          </div>

          <div className="c-corp-cta__contact-item">
            <span className="c-corp-cta__contact-label">Standards:</span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
