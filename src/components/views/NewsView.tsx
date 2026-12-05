"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent, type NewsItem } from "@/data/translations";

const NEWS_CATEGORIES = ["all", "Product Launch", "Engineering", "Design"] as const;
type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export function NewsView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);
  const [activeFilter, setActiveFilter] = useState<NewsCategory>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categoryLabels: Record<NewsCategory, string> = {
    all: content.newsPage.allFilter,
    "Product Launch": lang === "ar" ? "إطلاق منتج" : "Product Launch",
    Engineering: lang === "ar" ? "الهندسة" : "Engineering",
    Design: lang === "ar" ? "التصميم" : "Design",
  };

  const visibleNews =
    activeFilter === "all"
      ? content.news
      : content.news.filter((item: NewsItem) => item.category === activeFilter);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.newsPage.eyebrow}</span>
          <h1>{content.newsPage.title}</h1>
          <p className="lead">{content.newsPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label={content.newsPage.title}>
            {NEWS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeFilter === category ? "active" : ""}`}
                onClick={() => setActiveFilter(category)}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visibleNews.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <article key={item.id} className="card">
                  <div className="media-frame">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={800}
                      height={500}
                    />
                  </div>
                  <div className="news-meta-row">
                    <span className="tag">{item.categoryLabel}</span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {isExpanded && <p className="news-details">{item.details}</p>}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  >
                    {isExpanded ? content.newsPage.readLess : content.newsPage.readMore}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
