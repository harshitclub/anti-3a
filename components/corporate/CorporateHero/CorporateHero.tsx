import React from "react";
import Link from "next/link";
import "./CorporateHero.css";

export default function CorporateHero() {
  return (
    <section className="c-corp-hero">
      <div className="c-corp-hero__container">
        <div className="c-corp-hero__grid">
          {/* Left Narrative Column */}
          <div className="c-corp-hero__content">
            <div className="c-corp-hero__eyebrow">
              <span className="c-corp-hero__eyebrow-dot" />
              Corporate Workforce Solutions
            </div>

            <h1 className="c-corp-hero__title">
              Enterprise Corporate Training &amp; Talent Enablement
            </h1>

            <p className="c-corp-hero__desc">
              We partner with enterprises, Global Capability Centers (GCCs), and high-growth organizations to deliver customized, instructor-led corporate training programs that elevate workforce capability, technical mastery, and operational leadership.
            </p>

            <div className="c-corp-hero__actions">
              <Link
                href="/contact?subject=Corporate+Training+Consultation"
                className="c-corp-hero__btn-primary"
              >
                Request Corporate Proposal
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </Link>
              <a
                href="#training-pillars"
                className="c-corp-hero__btn-secondary"
              >
                Explore Training Areas ↓
              </a>
            </div>
          </div>

          {/* Right Clean Executive Card */}
          <div className="c-corp-hero__card">
            <div className="c-corp-hero__card-header">
              <div className="c-corp-hero__card-title">Corporate Partnership Standard</div>
            </div>

            <div className="c-corp-hero__feature-list">
              <div className="c-corp-hero__feature-item">
                <div className="c-corp-hero__feature-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div>
                  <div className="c-corp-hero__feature-name">Certified Master Practitioners</div>
                  <div className="c-corp-hero__feature-desc">Industry veterans with 15+ years of live enterprise engineering and leadership experience.</div>
                </div>
              </div>

              <div className="c-corp-hero__feature-item">
                <div className="c-corp-hero__feature-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                </div>
                <div>
                  <div className="c-corp-hero__feature-name">Customized to Your Tech Stack</div>
                  <div className="c-corp-hero__feature-desc">Curriculum and hands-on exercises tailored to your team’s internal tools, workflows, and projects.</div>
                </div>
              </div>

              <div className="c-corp-hero__feature-item">
                <div className="c-corp-hero__feature-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <div>
                  <div className="c-corp-hero__feature-name">Turnkey Delivery &amp; ISO Standards</div>
                  <div className="c-corp-hero__feature-desc">Dedicated program management, cloud lab sandboxes, automated attendance, and audited CSAT.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Enterprise Metrics */}
        <div className="c-corp-hero__metrics-strip">
          <div>
            <div className="c-corp-hero__metric-num">
              100,000<span className="c-corp-hero__metric-suffix">+</span>
            </div>
            <div className="c-corp-hero__metric-label">Learners Upskilled</div>
            <div className="c-corp-hero__metric-sub">Across technical &amp; leadership cohorts</div>
          </div>

          <div>
            <div className="c-corp-hero__metric-num">
              200<span className="c-corp-hero__metric-suffix">+</span>
            </div>
            <div className="c-corp-hero__metric-label">Enterprise Clients</div>
            <div className="c-corp-hero__metric-sub">Fortune 500 multinationals &amp; GCCs</div>
          </div>

          <div>
            <div className="c-corp-hero__metric-num">
              50,000<span className="c-corp-hero__metric-suffix">+</span>
            </div>
            <div className="c-corp-hero__metric-label">Training Hours Delivered</div>
            <div className="c-corp-hero__metric-sub">Onsite, virtual &amp; blended bootcamps</div>
          </div>

          <div>
            <div className="c-corp-hero__metric-num">
              98.7<span className="c-corp-hero__metric-suffix">%</span>
            </div>
            <div className="c-corp-hero__metric-label">Enterprise CSAT Rating</div>
            <div className="c-corp-hero__metric-sub">ISO 9001:2015 quality standards</div>
          </div>
        </div>
      </div>
    </section>
  );
}
