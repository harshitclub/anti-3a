import Link from "next/link";
import { SERVICES_DATA } from "@/data/servicesData";
import { INDUSTRIES_DATA } from "@/data/industriesData";
import { COMPANY_INFO } from "@/data/companyData";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="c-footer">
      <div className="container">
        <div className="c-footer__top">
          {/* Column 1: Company Profile & Accreditations */}
          <div>
            <Link href="/" className="c-footer__logo-wrap">
              <img
                src="/logo.png"
                alt="3A Learning Solutions"
                className="c-footer__logo"
              />
            </Link>

            <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-on-dark-muted)", lineHeight: 1.6, marginBottom: "20px" }}>
              Established in August 2014, 3A Learning Solutions India Pvt. Ltd is an ISO 9001:2015 certified company and DPIIT recognized partner delivering custom eLearning, SCORM/xAPI content development, and workforce training across 15+ global sectors.
            </p>

            <div className="c-flex c-flex-wrap c-gap-xs" style={{ marginBottom: "24px" }}>
              <span className="c-badge c-badge--dark">ISO 9001:2015</span>
              <span className="c-badge c-badge--dark">DPIIT Recognized</span>
              <span className="c-badge c-badge--dark">SCORM &amp; xAPI</span>
            </div>

            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-on-dark-subtle)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div>
                <strong>Global 24/7 Desk:</strong>{" "}
                <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`} className="c-footer__link">
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>
              <div>
                <strong>India Desk:</strong>{" "}
                <a href={`tel:${COMPANY_INFO.phoneIndia.replace(/\s+/g, "")}`} className="c-footer__link">
                  {COMPANY_INFO.phoneIndia}
                </a>
              </div>
              <div>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${COMPANY_INFO.email}`} className="c-footer__link">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "6px" }}>
                <a
                  href={COMPANY_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-footer__link"
                  style={{ color: "#60a5fa", fontWeight: 600 }}
                >
                  LinkedIn ↗
                </a>
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-footer__link"
                  style={{ color: "#60a5fa", fontWeight: 600 }}
                >
                  Facebook ↗
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Digital Learning Services */}
          <div>
            <h4 className="c-footer__col-title">Digital Learning</h4>
            <ul className="c-footer__links">
              {SERVICES_DATA.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="c-footer__link">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="c-footer__link"
                  style={{ color: "#60a5fa", fontWeight: 700 }}
                >
                  → View All 16 Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div>
            <h4 className="c-footer__col-title">Industries</h4>
            <ul className="c-footer__links">
              {INDUSTRIES_DATA.slice(0, 8).map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries#${ind.slug}`} className="c-footer__link">
                    {ind.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="c-footer__link"
                  style={{ color: "#60a5fa", fontWeight: 700 }}
                >
                  → View All 10 Industries
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links & Global Desks */}
          <div>
            <h4 className="c-footer__col-title">Company &amp; Desks</h4>
            <ul className="c-footer__links" style={{ marginBottom: "24px" }}>
              <li>
                <Link href="/about" className="c-footer__link">
                  About Us (3 P&#39;s Framework)
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="c-footer__link">
                  Corporate Training Solutions
                </Link>
              </li>
              <li>
                <Link href="/careers" className="c-footer__link">
                  Careers &amp; Opportunities
                </Link>
              </li>
              <li>
                <Link href="/contact" className="c-footer__link">
                  Contact &amp; Scope Estimator
                </Link>
              </li>
            </ul>

            <h5 style={{ fontSize: "var(--font-size-xs)", fontWeight: 700, color: "var(--text-on-dark)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
              Global Desks Served
            </h5>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {COMPANY_INFO.globalDesks.map((d) => (
                <span
                  key={d.country}
                  style={{
                    fontSize: "11px",
                    color: "var(--text-on-dark-muted)",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    padding: "2px 8px",
                    borderRadius: "2px"
                  }}
                >
                  {d.country}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="c-footer__bottom">
          <div>
            &copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved. ISO 9001:2015 Certified.
          </div>
          <ul className="c-footer__legal-links">
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-conditions">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link href="/contact">Support</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

