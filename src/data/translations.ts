import type { Language } from "@/context/LanguageContext";
import arContent from "@/locales/ar.json";
import enContent from "@/locales/en.json";

export interface ServiceItem {
  id: "Graphic Service" | "Web Application" | "Websites" | "Mobile Applications";
  tag: string;
  shortTag: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  features: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface PackageItem {
  id: "Brand & Web Presence" | "Web App & UI System" | "Full Product Suite";
  tag: string;
  title: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
}

export interface ProjectItem {
  category: "Graphic Service" | "Web Application" | "Websites" | "Mobile Applications";
  categoryLabel: string;
  title: string;
  description: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface HeroSlide {
  pill: string;
  title: string;
  lead: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
}

export interface NewsItem {
  id: string;
  category: "Design" | "Product Launch" | "Engineering";
  categoryLabel: string;
  date: string;
  title: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
}

export interface PrincipleItem {
  tag: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContent {
  nav: {
    home: string;
    services: string;
    packages: string;
    projects: string;
    news: string;
    about: string;
    contact: string;
    startProject: string;
    toggleMenu: string;
    brandSub: string;
  };
  home: {
    statusPill: string;
    heroTitle: string;
    heroLead: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesAllCta: string;
    requestService: string;
    packagesEyebrow: string;
    packagesTitle: string;
    packagesAllCta: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsAllCta: string;
    viewCaseStudies: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutAllCta: string;
    newsEyebrow: string;
    newsTitle: string;
    newsAllCta: string;
    readMore: string;
    prevSlide: string;
    nextSlide: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimary: string;
    ctaSecondary: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  packagesPage: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    lead: string;
    allFilter: string;
  };
  newsPage: {
    eyebrow: string;
    title: string;
    lead: string;
    allFilter: string;
    readMore: string;
    readLess: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    packageLabel: string;
    packagePlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    submittedStatus: string;
    channelsTag: string;
    channelsTitle: string;
    channelsDescription: string;
    channelsList: string[];
    followUs: string;
  };
  footer: {
    tagline: string;
    socialLabel: string;
    linksTitle: string;
    contactTitle: string;
    email: string;
    phone: string;
    address: string;
    copyright: string;
  };
  heroSlides: HeroSlide[];
  services: ServiceItem[];
  packages: PackageItem[];
  projects: ProjectItem[];
  news: NewsItem[];
  principles: PrincipleItem[];
  faqs: FaqItem[];
}

const LOCALES: Record<Language, SiteContent> = {
  en: enContent as SiteContent,
  ar: arContent as SiteContent,
};

export function getSiteContent(lang: Language): SiteContent {
  return LOCALES[lang];
}
