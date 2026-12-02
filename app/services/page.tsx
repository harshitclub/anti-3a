import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { SERVICES_DATA } from "@/data/servicesData";
import ServicesFilterableGrid from "@/components/services/ServicesFilterableGrid";

export const metadata: Metadata = {
  title: "Digital Learning & eLearning Services Catalog | 16 Capabilities",
  description:
    "Explore 3A Learning Solutions' comprehensive portfolio of 16 enterprise digital learning services: Custom eLearning, SCORM/xAPI, LMS Course Creation, Software Simulations, Video Learning, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions Catalog"
        title="Enterprise Digital Learning &amp; Custom Content Solutions"
        description="A modern portfolio of 16 digital learning capabilities engineered to empower global workforces, eliminate compliance bottlenecks, and integrate seamlessly with enterprise LMS platforms."
        badge="16 Core Capabilities"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        primaryCta={{ label: "Request a Custom Scope", href: "/contact" }}
        secondaryCta={{ label: "Corporate Training", href: "/corporate" }}
      />

      {/* Interactive Catalog Section */}
      <section className="c-section c-section--light">
        <div className="container">
          <ServicesFilterableGrid services={SERVICES_DATA} />
        </div>
      </section>

      {/* Enterprise LMS Compatibility Strip */}
      <section className="c-section c-section--muted" style={{ borderTop: "1px solid var(--border-light)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <span className="c-eyebrow">Enterprise LMS Conformance</span>
          <h2 style={{ fontSize: "1.75rem", marginBottom: "16px" }}>Standards-Compliant Across Major LMS Platforms</h2>
          <p className="c-section-subhead" style={{ maxWidth: "700px", margin: "0 auto 32px" }}>
            Our packages are engineered and tested for SCORM 1.2, SCORM 2004, xAPI (Tin Can), and cmi5 interoperability across leading enterprise learning platforms.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            {["Moodle Core & Workplace", "Cornerstone OnDemand", "SAP SuccessFactors", "Docebo", "Canvas LMS", "Blackboard", "TalentLMS", "Workday Learning"].map((lms) => (
              <span key={lms} className="c-card" style={{ padding: "12px 20px", fontWeight: 700, fontSize: "var(--font-size-sm)", backgroundColor: "#ffffff" }}>
                {lms}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="c-section c-section--dark">
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <span className="c-badge c-badge--dark" style={{ marginBottom: "16px" }}>
            Curriculum Planning
          </span>
          <h2 style={{ color: "#ffffff", marginBottom: "16px" }}>
            Need Help Scoping Your Organization&#39;s Digital Curriculum?
          </h2>
          <p style={{ color: "var(--text-on-dark-muted)", marginBottom: "32px", fontSize: "var(--font-size-base)" }}>
            Our senior instructional design architects will review your training syllabus, target LMS constraints, and audience profile to provide a detailed technical blueprint.
          </p>
          <div className="c-flex c-flex-wrap c-flex-center c-gap-md">
            <Link href="/contact" className="c-btn c-btn--primary c-btn--lg">
              Schedule an Architecture Session
            </Link>
            <Link href="/corporate" className="c-btn c-btn--outline-white c-btn--lg">
              Explore Corporate Training
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
