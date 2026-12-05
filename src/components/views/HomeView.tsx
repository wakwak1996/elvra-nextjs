"use client";

import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSlider } from "@/components/HeroSlider";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function HomeView() {
  const { lang, isRtl } = useLanguage();
  const content = getSiteContent(lang);
  const arrow = isRtl ? "←" : "→";
  const selectedWork = [content.projects[0], content.projects[1], content.projects[3]];
  const latestNews = content.news.slice(0, 3);

  return (
    <>
      <HeroSlider />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.servicesEyebrow}</span>
                <h2 className="section-title">{content.home.servicesTitle}</h2>
              </div>
              <Link href="/services" className="btn btn-secondary">
                {content.home.servicesAllCta} {arrow}
              </Link>
            </div>
          </Reveal>
          <div className="grid-4">
            {content.services.map((service, index) => (
              <Reveal key={service.id} delayMs={index * 75}>
                <div className="card">
                  <div className="media-frame">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      width={640}
                      height={400}
                    />
                  </div>
                  <span className="tag">{service.shortTag}</span>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.shortDescription}</p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.id)}`}
                    className="card-link"
                  >
                    {content.home.requestService} {arrow}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.projectsEyebrow}</span>
                <h2 className="section-title">{content.home.projectsTitle}</h2>
              </div>
              <Link href="/projects" className="btn btn-secondary">
                {content.home.projectsAllCta} {arrow}
              </Link>
            </div>
          </Reveal>
          <div className="grid-3">
            {selectedWork.map((work, index) => (
              <Reveal key={work.title} delayMs={index * 85}>
                <div className="card">
                  <div className="media-frame">
                    <Image
                      src={work.image}
                      alt={work.imageAlt}
                      width={640}
                      height={400}
                    />
                  </div>
                  <span className="tag">{work.categoryLabel}</span>
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                  <Link href="/projects" className="card-link">
                    {content.home.viewCaseStudies} {arrow}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.newsEyebrow}</span>
                <h2 className="section-title">{content.home.newsTitle}</h2>
              </div>
              <Link href="/news" className="btn btn-secondary">
                {content.home.newsAllCta} {arrow}
              </Link>
            </div>
          </Reveal>
          <div className="grid-3">
            {latestNews.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 85}>
                <article className="card">
                  <div className="media-frame">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={640}
                      height={400}
                    />
                  </div>
                  <div className="news-meta-row">
                    <span className="tag">{item.categoryLabel}</span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <Link href="/news" className="card-link">
                    {content.home.readMore} {arrow}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.aboutEyebrow}</span>
                <h2 className="section-title">{content.home.aboutTitle}</h2>
              </div>
              <Link href="/about" className="btn btn-secondary">
                {content.home.aboutAllCta} {arrow}
              </Link>
            </div>
          </Reveal>
          <div className="grid-3">
            {content.principles.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 85}>
                <div className="card">
                  <span className="tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.packagesEyebrow}</span>
                <h2 className="section-title">{content.home.packagesTitle}</h2>
              </div>
              <Link href="/packages" className="btn btn-secondary">
                {content.home.packagesAllCta} {arrow}
              </Link>
            </div>
          </Reveal>
          <div className="grid-3">
            {content.packages.map((pkg, index) => (
              <Reveal key={pkg.id} delayMs={index * 85}>
                <div className={`card ${pkg.featured ? "card-featured" : ""}`}>
                  <span className={`tag ${pkg.featured ? "tag-featured" : ""}`}>{pkg.tag}</span>
                  <h3>{pkg.title}</h3>
                  <p>{pkg.description}</p>
                  <ul className="feature-list">
                    {pkg.features.slice(0, 3).map((feature) => (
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
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <span className="eyebrow">{content.home.ctaEyebrow}</span>
                <h2>{content.home.ctaTitle}</h2>
                <p>{content.home.ctaDescription}</p>
              </div>
              <div className="cta-actions">
                <Link href="/contact" className="btn btn-primary">
                  {content.home.ctaPrimary} {arrow}
                </Link>
                <Link href="/packages" className="btn btn-secondary">
                  {content.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div>
                <span className="eyebrow">{content.home.faqEyebrow}</span>
                <h2 className="section-title">{content.home.faqTitle}</h2>
                <p className="lead" style={{ marginTop: "8px" }}>
                  {content.home.faqSubtitle}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <FaqAccordion items={content.faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
