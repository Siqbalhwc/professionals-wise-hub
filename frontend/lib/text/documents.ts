/** The list of everything the admin can edit. One "document" is one page, or one group of shared words. */
import { SERVICES, type Service } from "@/lib/services";
import { REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";
import * as P from "./pages";

export const serviceText = (s: Service) => ({
  metaTitle: s.metaTitle, metaDescription: s.metaDescription, keywords: s.keywords.join(", "),
  name: s.name, summary: s.summary, heading: s.h1, intro: s.intro,
  includes: s.includes, forWho: s.forWho, receive: s.receive, steps: s.steps, faqs: s.faqs,
});

export const subjectText = (s: (typeof SUBJECTS)[number]) => ({
  metaTitle: s.metaTitle, metaDescription: s.metaDescription, keywords: s.keywords.join(", "),
  name: s.name, heading: `${s.name} assignment help and tutoring`, intro: s.intro,
  introExtra: "Online guidance for university students in Canada, the USA and Europe.", topics: s.topics,
});

export const universityText = (u: (typeof UNIVERSITIES)[number]) => {
  const codes = u.courses.map((k) => k.code);
  return {
    metaTitle: `${u.short} Tutor: ${codes[0]} Help | Wise Hub`,
    metaDescription: `Independent tutoring and assignment guidance for ${u.short} students: ${codes.slice(0, 3).join(", ")}. Online, one-to-one. Free quote.`,
    keywords: [`${u.short} tutor`, ...u.courses.flatMap((k) => [`${k.code} help`, `${u.short} ${k.code}`])].join(", "),
    name: u.name, short: u.short, city: u.city,
    heading: `Tutoring and assignment guidance for ${u.short} students`,
    intro: `One-to-one online help with courses at ${u.name} (${u.city}). We follow your course outline and you do your own graded work.`,
    source: u.source, courses: u.courses,
  };
};

export const regionText = (r: (typeof REGIONS)[number]) => ({
  metaTitle: r.metaTitle, metaDescription: r.metaDescription, keywords: "",
  name: r.name, heading: r.h1, intro: r.intro, points: r.points, places: r.places,
});

export type Doc = { id: string; group: string; label: string; path: string; fields: object };

const doc = (id: string, group: string, label: string, path: string, fields: object): Doc => ({ id, group, label, path, fields });

export const DOCUMENTS: Doc[] = [
  doc("home", "Main pages", "Home page", "/", P.HOME),
  doc("services-index", "Main pages", "Services list", "/services", P.SERVICES_INDEX),
  doc("subjects-index", "Main pages", "Subjects list and headings", "/subjects", P.SUBJECTS_INDEX),
  doc("universities-index", "Main pages", "Universities list and headings", "/universities", P.UNIVERSITIES_INDEX),
  doc("pricing", "Main pages", "Pricing", "/pricing", P.PRICING),
  doc("safe-help", "Main pages", "Safe online help", "/safe-online-help", P.SAFE_HELP),
  doc("integrity", "Main pages", "Academic integrity", "/academic-integrity", P.INTEGRITY),
  doc("business", "Main pages", "For business", "/business", P.BUSINESS),
  doc("partner", "Main pages", "OneAccounts partner", "/partners/one-accounts", P.PARTNER_PAGE),
  doc("study", "Main pages", "Study Hub headings", "/study", P.STUDY_PAGE),
  doc("blog", "Main pages", "Blog headings", "/blog", P.BLOG_PAGE),
  doc("global", "Used on many pages", "Menu, top bar and footer", "/", P.GLOBAL),
  doc("contact-form", "Used on many pages", "Free quote form", "/#contact", P.CONTACT_FORM),
  doc("shared", "Used on many pages", "Payment steps, what we do and do not do", "/pricing", P.SHARED),
  doc("service-labels", "Used on many pages", "Headings on every service page", "/services/assignment-help", P.SERVICE_LABELS),
  doc("region-labels", "Used on many pages", "Words on every country page", "/study-help/canada", P.REGION_LABELS),
  ...STUDENT_SERVICES.map((s) => doc(`service:${s.slug}`, "Student service pages", s.name, `/services/${s.slug}`, serviceText(s))),
  ...SERVICES.map((s) => doc(`service:${s.slug}`, "Business service pages", s.name, `/services/${s.slug}`, serviceText(s))),
  ...SUBJECTS.map((s) => doc(`subject:${s.slug}`, "Subject pages", s.name, `/subjects/${s.slug}`, subjectText(s))),
  ...UNIVERSITIES.map((u) => doc(`university:${u.slug}`, "University pages", u.name, `/universities/${u.slug}`, universityText(u))),
  ...REGIONS.map((r) => doc(`region:${r.slug}`, "Country pages", r.name, `/study-help/${r.slug}`, regionText(r))),
];
