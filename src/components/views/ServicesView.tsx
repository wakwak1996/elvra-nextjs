"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function ServicesView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.servicesPage.eyebrow}</span>
          <h1>{content.servicesPage.title}</h1>
          <p className="lead">{content.servicesPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          {content.services.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 80}>
              <div className="card">
                <div className="media-frame">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={800}
                    height={500}
                  />
                </div>
                <span className="tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="feature-list">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.id)}`}
                  className="btn btn-secondary"
                >
                  {service.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
