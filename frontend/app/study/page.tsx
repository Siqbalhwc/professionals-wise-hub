import type { Metadata } from "next";
import { STUDY_PAGE } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";
import { ResourceCard } from "@/components/ResourceCard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getResources } from "@/lib/content";
import { getSettings } from "@/lib/settings";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("study", STUDY_PAGE);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/study" } };
}

export default async function StudyPage() {
  const [settings, resources, t] = await Promise.all([getSettings(), getResources(200), getText("study", STUDY_PAGE)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 12 }}>
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="h2">{t.heading}</h1>
            <p className="lead" style={{ maxWidth: 640 }}>
              {t.text}
            </p>
            <div style={{ paddingTop: 8 }}>
              <a href="/#contact" className="btn btn-dark">{t.button}</a>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap section" style={{ paddingTop: 24 }}>
            {resources.length === 0 ? (
              <p className="lead">{t.empty}</p>
            ) : (
              <div className="grid-cards">
                {resources.map((r) => (
                  <ResourceCard key={r.id} r={r} labels={t} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
