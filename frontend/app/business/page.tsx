import type { Metadata } from "next";
import { fill } from "@/lib/text/merge";
import { BUSINESS, SERVICE_LABELS } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PARTNER } from "@/lib/partner";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("business", BUSINESS);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/business" } };
}

export default async function BusinessPage() {
  const [settings, t, c, labels] = await Promise.all([getSettings(), getText("business", BUSINESS), getCatalog(), getText("service-labels", SERVICE_LABELS)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[[t.breadcrumb, "/business"]]} />
        <h1 className="h2">{t.heading}</h1>
        <div className="grid-cards grid-4">
          {c.businessServices.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h2 className="card-h">{s.name}</h2><p>{s.summary}</p><span className="more">{t.cardLink}</span></a>)}
        </div>
        <h2 className="h2">{t.clientsHeading}</h2>
        <div className="grid-cards grid-4">
          {t.clients.map((x, i) => <article className="card" key={i}><h3>{x.title}</h3><p>{x.text}</p></article>)}
        </div>
        <div className="software-list">{labels.software.map((sw, i) => <span className="sw" key={i}>{sw.name}</span>)}</div>
        <div className="cta-box">
          <h2>{fill(t.partnerHeading, { name: PARTNER.name })}</h2>
          <p>{t.partnerText}</p>
          <a className="btn btn-line" href={PARTNER.pagePath}>{t.partnerButton}</a>
        </div>
        <div><a className="btn btn-dark" href="/#contact">{t.quoteButton}</a></div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
