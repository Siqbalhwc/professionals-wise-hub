import type { Metadata } from "next";
import { Crumbs } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PARTNER } from "@/lib/partner";
import { CLIENTS, SERVICES, SOFTWARE } from "@/lib/services";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Remote Bookkeeping and Data Entry for Business",
  description: "Remote data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for businesses in Canada, the USA and Europe.",
  alternates: { canonical: "/business" },
};

export default async function BusinessPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[["For business", "/business"]]} />
        <h1 className="h2">Remote bookkeeping and data support for businesses</h1>
        <div className="grid-cards grid-4">
          {SERVICES.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h2 className="card-h">{s.name}</h2><p>{s.summary}</p><span className="more">Learn more</span></a>)}
        </div>
        <h2 className="h2">Who we help</h2>
        <div className="grid-cards grid-4">
          {CLIENTS.map((c) => <article className="card" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></article>)}
        </div>
        <div className="software-list">{SOFTWARE.map((sw) => <span className="sw" key={sw.name}>{sw.name}</span>)}</div>
        <div className="cta-box">
          <h2>Our partner: {PARTNER.name}</h2>
          <p>Cloud accounting software for NGOs, property managers and trading companies.</p>
          <a className="btn btn-line" href={PARTNER.pagePath}>See core features</a>
        </div>
        <div><a className="btn btn-dark" href="/#contact">Get a quote</a></div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
