"use client";

import { ProjectsFilter } from "@/components/ProjectsFilter";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function ProjectsView() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);

  return (
    <>
      <section className="page-hero">
        <div className="hero-orb hero-orb-indigo" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <span className="eyebrow">{content.projectsPage.eyebrow}</span>
          <h1>{content.projectsPage.title}</h1>
          <p className="lead">{content.projectsPage.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ProjectsFilter />
        </div>
      </section>
    </>
  );
}
