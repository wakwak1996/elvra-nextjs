"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSiteContent } from "@/data/translations";

export function ContactForm() {
  const { lang } = useLanguage();
  const content = getSiteContent(lang);
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service");
  const initialPackage = searchParams.get("package");

  const validServiceIds = content.services.map((s) => s.id);
  const validPackageIds = content.packages.map((p) => p.id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(
    initialService && validServiceIds.includes(initialService as (typeof validServiceIds)[number])
      ? initialService
      : validServiceIds[0]
  );
  const [selectedPackage, setSelectedPackage] = useState<string>(
    initialPackage && validPackageIds.includes(initialPackage as (typeof validPackageIds)[number])
      ? initialPackage
      : ""
  );
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="card">
      <h3 style={{ marginBottom: "16px" }}>{content.contactPage.formTitle}</h3>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">{content.contactPage.nameLabel}</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={content.contactPage.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">{content.contactPage.emailLabel}</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={content.contactPage.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="service">{content.contactPage.serviceLabel}</label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {content.services.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="package">{content.contactPage.packageLabel}</label>
          <select
            id="package"
            name="package"
            value={selectedPackage}
            onChange={(e) => setSelectedPackage(e.target.value)}
          >
            <option value="">{content.contactPage.packagePlaceholder}</option>
            {content.packages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group full">
          <label htmlFor="details">{content.contactPage.detailsLabel}</label>
          <textarea
            id="details"
            name="details"
            rows={4}
            placeholder={content.contactPage.detailsPlaceholder}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            required
          />
        </div>
        <div className="form-group full">
          <button type="submit" className="btn btn-primary">
            {content.contactPage.submitBtn}
          </button>
        </div>
      </form>
      {submitted && <p className="form-status">{content.contactPage.submittedStatus}</p>}
    </div>
  );
}
