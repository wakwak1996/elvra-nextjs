"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

const CATEGORIES = [
  "all",
  "Graphic Service",
  "Web Application",
  "Websites",
  "Mobile Applications",
] as const;

type Category = (typeof CATEGORIES)[number];

export function ProjectsFilter() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const categoryLabels: Record<Category, string> = {
    all: content.projectsPage.allFilter,
    "Graphic Service": content.services[0].shortTag,
    "Web Application": content.services[1].shortTag,
    Websites: content.services[2].shortTag,
    "Mobile Applications": content.services[3].shortTag,
  };

  const visibleProjects =
    activeFilter === "all"
      ? content.projects
      : content.projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <div className="filters" role="group" aria-label={content.projectsPage.title}>
        {CATEGORIES.map((category) => (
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
        {visibleProjects.map((project) => (
          <article key={project.title} className="card">
            <div className="media-frame">
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={800}
                height={500}
              />
            </div>
            <span className="tag">{project.categoryLabel}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-meta">{project.outcome}</div>
          </article>
        ))}
      </div>
    </>
  );
}
