import type { Metadata } from "next";
import { fill } from "@/lib/text/merge";
import { GLOBAL, SUBJECTS_INDEX } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("subjects-index", SUBJECTS_INDEX);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/subjects" } };
}

export default async function SubjectsPage() {
  const [settings, t, c, g] = await Promise.all([getSettings(), getText("subjects-index", SUBJECTS_INDEX), getCatalog(), getText("global", GLOBAL)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[g.menu.subjects, "/subjects"]]} />
        <h1 className="h2">{t.heading}</h1>
        <div className="grid-cards">
          {c.subjects.map((x) => (
            <a className="card service-card" href={`/subjects/${x.slug}`} key={x.slug}><h2 className="card-h">{x.name}</h2><p>{x.intro}</p><span className="more">{fill(t.cardLink, { name: x.name })}</span></a>
          ))}
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
