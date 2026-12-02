"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/data/servicesData";
import { COMPANY_INFO } from "@/data/companyData";
import "./Navbar.css";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="c-header">
      <div className="container">
        <div className="c-header__inner">
          {/* Brand Logo */}
          <Link href="/" className="c-brand" onClick={closeMobileMenu}>
            <img
              src="/logo.png"
              alt="3A Learning Solutions"
              className="c-brand__logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="c-nav" aria-label="Main Navigation">
            {/* Services with Mega Menu */}
            <div className="c-nav__item">
              <Link href="/services" className="c-nav__link">
                <span>Solutions</span>
                <svg
                  className="c-nav__caret"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </Link>
              <div className="c-mega-menu c-mega-menu--services">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="c-mega-link"
                  >
                    <div className="c-mega-link__title">
                      <span>{service.title}</span>
                      <span className="c-badge c-badge--primary" style={{ fontSize: "10px", padding: "2px 6px" }}>
                        {service.pillar}
                      </span>
                    </div>
                    <span className="c-mega-link__desc">
                      {service.shortDescription}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Industries */}
            <div className="c-nav__item">
              <Link href="/industries" className="c-nav__link">
                Industries
              </Link>
            </div>

            {/* Corporate Training */}
            <div className="c-nav__item">
              <Link href="/corporate" className="c-nav__link">
                Corporate Training
              </Link>
            </div>

            {/* About */}
            <div className="c-nav__item">
              <Link href="/about" className="c-nav__link">
                About Us
              </Link>
            </div>

            {/* Careers */}
            <div className="c-nav__item">
              <Link href="/careers" className="c-nav__link">
                Careers
              </Link>
            </div>
          </nav>

          {/* Action CTA & Mobile Trigger */}
          <div className="c-flex c-gap-md" style={{ alignItems: "center" }}>
            <div className="c-header__action">
              <Link href="/contact" className="c-btn c-btn--primary">
                Get a Quote
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              className="c-mobile-toggle"
              aria-label="Toggle Navigation Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`c-mobile-drawer ${mobileMenuOpen ? "c-mobile-drawer--open" : ""}`}
        onClick={closeMobileMenu}
      >
        <div
          className="c-mobile-drawer__panel"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="c-mobile-drawer__header">
            <Link href="/" className="c-brand" onClick={closeMobileMenu}>
              <img
                src="/logo.png"
                alt="3A Learning Solutions"
                className="c-brand__logo"
              />
            </Link>
            <button
              onClick={closeMobileMenu}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "6px",
                color: "var(--text-headline)",
              }}
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className="c-mobile-drawer__body">
            {/* Services Accordion */}
            <div>
              <div
                className="c-mobile-drawer__link"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                style={{ cursor: "pointer" }}
              >
                <span>Solutions (16 Services)</span>
                <span>{mobileServicesOpen ? "−" : "+"}</span>
              </div>
              {mobileServicesOpen && (
                <div className="c-mobile-drawer__sublist">
                  <Link
                    href="/services"
                    className="c-mobile-drawer__sublink"
                    style={{ fontWeight: 700, color: "var(--color-primary)" }}
                    onClick={closeMobileMenu}
                  >
                    → View All Services Overview
                  </Link>
                  {SERVICES_DATA.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="c-mobile-drawer__sublink"
                      onClick={closeMobileMenu}
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Links */}
            <Link href="/industries" className="c-mobile-drawer__link" onClick={closeMobileMenu}>
              Industries
            </Link>
            <Link href="/corporate" className="c-mobile-drawer__link" onClick={closeMobileMenu}>
              Corporate Training
            </Link>
            <Link href="/about" className="c-mobile-drawer__link" onClick={closeMobileMenu}>
              About Us
            </Link>
            <Link href="/careers" className="c-mobile-drawer__link" onClick={closeMobileMenu}>
              Careers
            </Link>
            <Link href="/contact" className="c-mobile-drawer__link" onClick={closeMobileMenu}>
              Contact Us
            </Link>
          </div>

          <div className="c-mobile-drawer__footer">
            <Link
              href="/contact"
              className="c-btn c-btn--primary c-btn--full"
              onClick={closeMobileMenu}
            >
              Request a Project Scope
            </Link>
            <div style={{ marginTop: "16px", textAlign: "center", fontSize: "var(--font-size-xs)", color: "var(--text-muted)" }}>
              <span>Global Support: </span>
              <a href={`tel:${COMPANY_INFO.phonePrimary.replace(/\s+/g, "")}`} style={{ fontWeight: 600 }}>
                {COMPANY_INFO.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

