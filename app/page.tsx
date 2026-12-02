import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import TrustSectorMarquee from "@/components/home/TrustSectorMarquee";
import ProductionCapabilities from "@/components/home/ProductionCapabilities";
import VideoProductionShowcase from "@/components/home/VideoProductionShowcase";
import ModernizationSlider from "@/components/home/ModernizationSlider";
import ProductionMethodology from "@/components/home/ProductionMethodology";
import TargetIndustriesSpotlight from "@/components/home/TargetIndustriesSpotlight";
import ImpactMetricsStrip from "@/components/home/ImpactMetricsStrip";
import FaqAccordion from "@/components/home/FaqAccordion";

export default function HomePage() {
  return (
    <>
      {/* 1. Flagship Enterprise Hero Cockpit */}
      <HeroSection />

      {/* 2. Client Trust & Regulated Sectors Matrix */}
      <TrustSectorMarquee />

      {/* 3. Production Capabilities Engine (6 Core Pillars) */}
      <ProductionCapabilities />

      {/* 4. 2D, 3D & AI Video Production Studio Showcase */}
      <VideoProductionShowcase />

      {/* 5. Before vs. After Content Modernization Slider */}
      <section
        className="c-section c-section--light"
        style={{ borderBottom: "1px solid var(--border-light)" }}
      >
        <div className="container">
          <div className="c-section-header">
            <span className="c-eyebrow">Content Modernization</span>
            <h2 className="c-section-title">Transforming Legacy Assets into Measurable Learning</h2>
            <p className="c-section-subhead">
              See the difference when static PowerPoint slides and PDF manuals are transformed into engaging, interactive HTML5/SCORM courseware.
            </p>
          </div>

          <div style={{ maxWidth: "980px", margin: "0 auto" }}>
            <ModernizationSlider />
          </div>
        </div>
      </section>

      {/* 6. The ADDIE + SAM 5-Stage Production Methodology */}
      <ProductionMethodology />

      {/* 7. Target Industries Spotlight (10 Sectors) */}
      <TargetIndustriesSpotlight />

      {/* 8. Corporate Training Heritage Bridge (Aligned with /corporate) */}
      <section
        className="c-section c-section--muted"
        style={{
          borderTop: "1px solid var(--border-light)",
          borderBottom: "1px solid var(--border-light)",
        }}
      >
        <div className="container">
          <div className="c-grid-2" style={{ alignItems: "center", gap: "48px" }}>
            <div>
              <span className="c-eyebrow">Enterprise Hybrid Advantage</span>
              <h2>Corporate Training Across the 3 P&#39;s: Product, People &amp; Process.</h2>
              <p style={{ fontSize: "var(--font-size-base)", lineHeight: 1.7, marginBottom: "16px" }}>
                Unlike pure design agencies, 3A Learning Solutions brings 10+ years of corporate training pedigree since August 2014. We deliver both custom self-paced digital courseware and instructor-led corporate training programs for enterprise workforces.
              </p>
              <div className="c-flex c-flex-wrap c-gap-xs" style={{ marginBottom: "24px" }}>
                <span className="c-badge c-badge--neutral">Product: Cloud, AI/ML &amp; Tech</span>
                <span className="c-badge c-badge--neutral">People: Leadership &amp; Behavioral</span>
                <span className="c-badge c-badge--neutral">Process: Lean Six Sigma &amp; ISO</span>
              </div>
              <Link href="/corporate" className="c-btn c-btn--primary">
                Explore Corporate Training Solutions →
              </Link>
            </div>

            <div className="c-card" style={{ padding: "32px", backgroundColor: "#ffffff" }}>
              <h3 style={{ marginBottom: "12px" }}>Enterprise Delivery Formats</h3>
              <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-muted)", marginBottom: "20px" }}>
                Flexible corporate training delivery tailored to your teams, tools, and operational schedules:
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                <li style={{ fontSize: "var(--font-size-sm)", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "var(--color-brand-green)", fontWeight: 800 }}>✓</span>
                  <span><strong>Onsite Enterprise Bootcamps (ILT)</strong> at your corporate campuses</span>
                </li>
                <li style={{ fontSize: "var(--font-size-sm)", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "var(--color-brand-green)", fontWeight: 800 }}>✓</span>
                  <span><strong>Live Virtual Classrooms (vILT)</strong> across global time zones</span>
                </li>
                <li style={{ fontSize: "var(--font-size-sm)", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "var(--color-brand-green)", fontWeight: 800 }}>✓</span>
                  <span><strong>Hands-On Cloud Sandboxes</strong> matched to your tech stack</span>
                </li>
                <li style={{ fontSize: "var(--font-size-sm)", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "var(--color-brand-green)", fontWeight: 800 }}>✓</span>
                  <span><strong>Campus-to-Corporate Academies</strong> for fresh engineering hires</span>
                </li>
              </ul>
              <Link href="/corporate" className="c-btn c-btn--outline c-btn--sm c-btn--full">
                View Corporate Training Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Verified Enterprise Scale & Track Record */}
      <ImpactMetricsStrip />

      {/* 10. Frequently Asked Questions (FaqAccordion) */}
      <section className="c-section c-section--light">
        <div className="container" style={{ maxWidth: "860px" }}>
          <div className="c-section-header">
            <span className="c-eyebrow">Enterprise Procurement FAQs</span>
            <h2 className="c-section-title">Frequently Asked Questions</h2>
            <p className="c-section-subhead">
              Key questions concerning authoring platforms, LMS conformance, source file handover, and timelines.
            </p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 11. Executive Dark Navy CTA Banner */}
      <section className="c-section c-section--dark">
        <div className="container" style={{ textAlign: "center", maxWidth: "840px" }}>
          <span className="c-badge c-badge--dark" style={{ marginBottom: "16px" }}>
            Enterprise Scoping
          </span>
          <h2 style={{ color: "#ffffff", marginBottom: "16px", fontSize: "clamp(1.875rem, 3vw, 2.5rem)" }}>
            Ready to Build Custom Digital Learning for Your Workforce?
          </h2>
          <p style={{ fontSize: "var(--font-size-lg)", color: "var(--text-on-dark-muted)", lineHeight: 1.6, marginBottom: "32px" }}>
            Share your training goals, existing slide decks or SOPs, and target LMS requirements. Our instructional architects will prepare a clear curriculum scope, seat-time estimate, and production plan.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            <Link href="/contact" className="c-btn c-btn--primary c-btn--lg">
              Request a Project Scope →
            </Link>
            <Link href="/services" className="c-btn c-btn--outline-white c-btn--lg">
              Explore All 16 Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
