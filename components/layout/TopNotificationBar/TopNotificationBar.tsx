import Link from "next/link";
import { COMPANY_INFO } from "@/data/companyData";
import "./TopNotificationBar.css";

export default function TopNotificationBar() {
  return (
    <div className="c-topbar">
      <div className="container">
        <div className="c-topbar__inner">
          <div className="c-topbar__item">
            <span className="c-topbar__badge">ISO 9001:2015</span>
            <span className="c-topbar__item--desktop-only">
              Certified Quality Management &amp; DPIIT Recognized
            </span>
          </div>

          <div className="c-flex c-gap-lg">
            <div className="c-topbar__item c-topbar__item--desktop-only">
              <span>Global 24/7:</span>
              <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`}>
                {COMPANY_INFO.phonePrimary}
              </a>
            </div>

            <div className="c-topbar__item">
              <span>India Corporate:</span>
              <a href={`tel:${COMPANY_INFO.phoneIndia.replace(/\s+/g, "")}`}>
                {COMPANY_INFO.phoneIndia}
              </a>
            </div>

            <div className="c-topbar__item c-topbar__item--desktop-only">
              <a href={`mailto:${COMPANY_INFO.email}`}>
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

