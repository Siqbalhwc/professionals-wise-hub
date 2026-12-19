import type { MetadataRoute } from "next";
import { getPosts, getResources, resourcePath } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";
  const [posts, resources] = await Promise.all([getPosts(500), getResources(500)]);
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...[
      "/subjects", "/universities", "/business", "/academic-integrity", "/pricing", "/safe-online-help",
      ...STUDENT_SERVICES.map((s) => `/services/${s.slug}`),
      ...SUBJECTS.map((s) => `/subjects/${s.slug}`),
      ...UNIVERSITIES.map((u) => `/universities/${u.slug}`),
      ...REGIONS.map((r) => `/study-help/${r.slug}`),
    ].map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...SERVICES.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${base}/study`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/partners/one-accounts`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    ...resources
      .filter((r) => r.kind === "video" || r.kind === "text")
      .map((r) => ({
        url: `${base}${resourcePath(r)}`,
        lastModified: new Date(r.created_at),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at || p.published_at || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
