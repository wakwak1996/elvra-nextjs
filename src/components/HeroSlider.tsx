"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function HeroSlider() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);
  const slides = content.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = activeIndex % slides.length;
  const slide = slides[safeIndex];

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      className="page-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={content.home.statusPill}
    >
      <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
      <div className="hero-orb hero-orb-cyan" aria-hidden="true" />

      <div className="container">
        <div key={safeIndex} className="hero-grid hero-slide-enter">
          <div>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {slide.pill}
            </div>
            <h1>{slide.title}</h1>
            <p className="lead">{slide.lead}</p>
            <div className="hero-actions">
              <Link href={slide.primaryHref} className="btn btn-primary">
                {slide.primaryCta}
              </Link>
              <Link href={slide.secondaryHref} className="btn btn-secondary">
                {slide.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              width={960}
              height={640}
              priority
            />
          </div>
        </div>

        <div className="slider-controls">
          <div className="slider-dots" role="tablist" aria-label="Hero slides">
            {slides.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`${idx + 1} / ${slides.length}`}
                className={`slider-dot ${idx === safeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
