"use client";

import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

function ContactFormFallback() {
  return (
    <div className="card">
      <h3 style={{ marginBottom: "16px" }}>...</h3>
    </div>
  );
}

export function ContactView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.contactPage.eyebrow}</span>
          <h1>{content.contactPage.title}</h1>
          <p className="lead">{content.contactPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <Suspense fallback={<ContactFormFallback />}>
            <ContactForm />
          </Suspense>

          <div className="card">
            <span className="tag">{content.contactPage.channelsTag}</span>
            <h3>{content.contactPage.channelsTitle}</h3>
            <p style={{ marginBottom: "18px" }}>{content.contactPage.channelsDescription}</p>
            <ul className="feature-list">
              {content.contactPage.channelsList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ marginTop: "20px", paddingTop: "18px", borderTop: "1px solid var(--border)" }}>
              <p style={{ marginBottom: "12px", fontWeight: 600, color: "var(--text)" }}>
                {content.contactPage.followUs}
              </p>
              <SocialLinks label={content.footer.socialLabel} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
