"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { getSiteContent } from "@/data/translations";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const content = getSiteContent(lang);

  const themeLabel =
    theme === "dark"
      ? lang === "ar"
        ? "التبديل إلى الوضع الفاتح"
        : "Switch to light mode"
      : lang === "ar"
        ? "التبديل إلى الوضع الداكن"
        : "Switch to dark mode";

  const navItems = [
    { href: "/", label: content.nav.home },
    { href: "/services", label: content.nav.services },
    { href: "/packages", label: content.nav.packages },
    { href: "/projects", label: content.nav.projects },
    { href: "/news", label: content.nav.news },
    { href: "/about", label: content.nav.about },
    { href: "/contact", label: content.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link href="/" className="brand" onClick={() => setMobileOpen(false)}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 256 256"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="elvraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
            <polygon
              points="128,24 218,76 218,180 128,232 38,180 38,76"
              stroke="url(#elvraGrad)"
              strokeWidth="14"
              strokeLinejoin="round"
            />
            <polygon
              points="128,54 188,88 128,122 68,88"
              stroke="#06B6D4"
              strokeWidth="11"
              strokeLinejoin="round"
            />
            <polyline
              points="84,128 128,153 172,128"
              stroke="url(#elvraGrad)"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="68,88 68,166 128,200 188,166"
              stroke="#4F46E5"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="128" cy="153" r="7" fill="#06B6D4" />
          </svg>
          <span>
            ELVRA<small>{content.nav.brandSub}</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === "dark" ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="lang-btn"
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch language to Arabic" : "Switch language to English"}
            title={lang === "en" ? "العربية" : "English"}
          >
            {lang === "en" ? (
              <svg width="22" height="16" viewBox="0 0 24 18" fill="none" aria-hidden="true" className="flag-icon">
                <rect width="24" height="6" y="0" fill="#CE1126" />
                <rect width="24" height="6" y="6" fill="#FFFFFF" />
                <rect width="24" height="6" y="12" fill="#000000" />
                <circle cx="12" cy="9" r="1.6" fill="#C09300" />
              </svg>
            ) : (
              <svg width="22" height="16" viewBox="0 0 24 18" fill="none" aria-hidden="true" className="flag-icon">
                <rect width="24" height="18" fill="#012169" />
                <path d="M0 0L24 18M24 0L0 18" stroke="#FFFFFF" strokeWidth="3.2" />
                <path d="M0 0L24 18M24 0L0 18" stroke="#C8102E" strokeWidth="1.6" />
                <path d="M12 0V18M0 9H24" stroke="#FFFFFF" strokeWidth="5" />
                <path d="M12 0V18M0 9H24" stroke="#C8102E" strokeWidth="3" />
              </svg>
            )}
          </button>
          <Link href="/contact" className="btn btn-primary nav-cta">
            {content.nav.startProject}
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={content.nav.toggleMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "active" : ""}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="btn btn-primary btn-full mobile-nav-cta"
          onClick={() => setMobileOpen(false)}
        >
          {content.nav.startProject}
        </Link>
      </nav>
    </header>
  );
}
