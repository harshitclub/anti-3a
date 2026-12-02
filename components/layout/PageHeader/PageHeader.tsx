import Link from "next/link";
import "./PageHeader.css";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export default function PageHeader({
  title,
  eyebrow,
  description,
  breadcrumbs = [{ label: "Home", href: "/" }],
  badge,
  primaryCta,
  secondaryCta,
}: PageHeaderProps) {
  return (
    <section className="c-page-header">
      <div className="container">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="c-breadcrumb" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={idx} className="c-flex" style={{ alignItems: "center", gap: "8px" }}>
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span className="c-breadcrumb__current">{crumb.label}</span>
                  )}
                  {!isLast && <span className="c-breadcrumb__sep">/</span>}
                </span>
              );
            })}
          </nav>
        )}

        {/* Eyebrow & Badges */}
        <div className="c-flex c-flex-wrap" style={{ alignItems: "center", gap: "10px", marginBottom: "8px" }}>
          {eyebrow && <span className="c-eyebrow" style={{ marginBottom: 0 }}>{eyebrow}</span>}
          {badge && <span className="c-badge c-badge--primary">{badge}</span>}
        </div>

        {/* Title */}
        <h1 style={{ marginBottom: description ? "16px" : "0", maxWidth: "900px" }}>
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p
            className="c-section-subhead"
            style={{ maxWidth: "800px", marginBottom: primaryCta ? "24px" : "0" }}
          >
            {description}
          </p>
        )}

        {/* Action CTAs */}
        {(primaryCta || secondaryCta) && (
          <div className="c-flex c-flex-wrap c-gap-md" style={{ marginTop: "24px" }}>
            {primaryCta && (
              <Link href={primaryCta.href} className="c-btn c-btn--primary">
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href} className="c-btn c-btn--secondary">
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

