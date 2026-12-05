"use client";

import Link from "next/link";
import { SocialLinks } from "@/components/SocialLinks";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function SiteFooter() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  const footerLinks = [
    { href: "/", label: content.nav.home },
    { href: "/services", label: content.nav.services },
    { href: "/packages", label: content.nav.packages },
    { href: "/projects", label: content.nav.projects },
    { href: "/news", label: content.nav.news },
    { href: "/about", label: content.nav.about },
    { href: "/contact", label: content.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link href="/" className="brand footer-brand">
              <svg
                width="48"
                height="48"
                viewBox="0 0 256 256"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="elvraFooterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#4F46E5" />
                  </linearGradient>
                </defs>
                <polygon
                  points="128,24 218,76 218,180 128,232 38,180 38,76"
                  stroke="url(#elvraFooterGrad)"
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
                  stroke="url(#elvraFooterGrad)"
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
            <p className="footer-desc">{content.footer.tagline}</p>
            <SocialLinks label={content.footer.socialLabel} />
          </div>

          <div>
            <h3 className="footer-col-title">{content.footer.linksTitle}</h3>
            <ul className="footer-nav-list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">{content.footer.contactTitle}</h3>
            <ul className="footer-contact-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href={`mailto:${content.footer.email}`}>{content.footer.email}</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href={`tel:${content.footer.phone.replace(/\s+/g, "")}`} dir="ltr">
                  {content.footer.phone}
                </a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{content.footer.address}</span>
              </li>
            </ul>
            <div className="footer-map">
              <iframe
                title={content.footer.address}
                src="https://www.openstreetmap.org/export/embed.html?bbox=31.005%2C30.062%2C31.032%2C30.082&layer=mapnik&marker=30.0721%2C31.0188"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{content.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
