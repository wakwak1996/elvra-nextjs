"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function PackagesView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.packagesPage.eyebrow}</span>
          <h1>{content.packagesPage.title}</h1>
          <p className="lead">{content.packagesPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {content.packages.map((pkg, index) => (
            <Reveal key={pkg.id} delayMs={index * 90}>
              <div className={`card ${pkg.featured ? "card-featured" : ""}`}>
                <span className={`tag ${pkg.featured ? "tag-featured" : ""}`}>{pkg.tag}</span>
                <h3>{pkg.title}</h3>
                <p>{pkg.description}</p>
                <ul className="feature-list">
                  {pkg.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?package=${encodeURIComponent(pkg.id)}`}
                  className={`btn ${pkg.featured ? "btn-primary" : "btn-secondary"} btn-full`}
                >
                  {pkg.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
