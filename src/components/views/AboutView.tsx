"use client";

import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function AboutView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.aboutPage.eyebrow}</span>
          <h1>{content.aboutPage.title}</h1>
          <p className="lead">{content.aboutPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {content.principles.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 90}>
              <div className="card">
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
