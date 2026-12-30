import type { Metadata } from "next";
import { GLOBAL, UNIVERSITIES_INDEX } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("universities-index", UNIVERSITIES_INDEX);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/universities" } };
}

export default async function UniversitiesPage() {
  const [settings, t, c, g] = await Promise.all([getSettings(), getText("universities-index", UNIVERSITIES_INDEX), getCatalog(), getText("global", GLOBAL)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[g.menu.universities, "/universities"]]} />
        <h1 className="h2">{t.heading}</h1>
        <p className="lead">{t.text}</p>
        {(["Canada", "United States"] as const).map((country) => (
          <section className="stack" style={{ gap: 16 }} key={country}>
            <h2 className="card-h">{country === "Canada" ? t.canada : t.usa}</h2>
            <div className="grid-cards">
              {c.universities.filter((u) => u.country === country).map((u) => (
                <a className="card service-card" href={`/universities/${u.slug}`} key={u.slug}><h3>{u.name}</h3><p>{u.city}</p><p>{u.courses.map((k) => k.code).join(" · ")}</p><span className="more">{t.cardLink}</span></a>
              ))}
            </div>
          </section>
        ))}
        <QuoteBox title={t.missingHeading} text={t.missingText} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
