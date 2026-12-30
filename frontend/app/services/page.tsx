import type { Metadata } from "next";
import { SERVICES_INDEX, SERVICE_LABELS } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("services-index", SERVICES_INDEX);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/services" } };
}

export default async function ServicesPage() {
  const [settings, t, c] = await Promise.all([getSettings(), getText("services-index", SERVICES_INDEX), getCatalog()]);
  const labels = await getText("service-labels", SERVICE_LABELS);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[labels.breadcrumb, "/services"]]} />
        <h1 className="h2">{t.heading}</h1>
        <div className="grid-cards">
          {c.studentServices.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h2 className="card-h">{s.name}</h2><p>{s.summary}</p><span className="more">{t.cardLink}</span></a>)}
        </div>
        <h2 className="h2">{t.businessHeading}</h2>
        <div className="grid-cards grid-4">
          {c.businessServices.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h3>{s.name}</h3><p>{s.summary}</p><span className="more">{t.cardLink}</span></a>)}
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
