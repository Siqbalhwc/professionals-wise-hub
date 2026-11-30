import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { CLIENTS, SERVICES, SOFTWARE } from "@/lib/services";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Remote Bookkeeping, Data Entry & Accounting Setup Services | Professionals Wise Hub" },
  description:
    "Remote data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for businesses in Canada, the USA and Europe. QuickBooks Online, Xero, Odoo, Sage and Zoho Books.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 14 }}>
            <span className="eyebrow">Services</span>
            <h1 className="h2" style={{ maxWidth: 780 }}>Four ways we help with your books</h1>
            <p className="lead" style={{ maxWidth: 680 }}>
              Remote accounting support for businesses in Canada, the USA and Europe. Take one service, a few, or only the part you need.
            </p>
          </div>
        </section>
        <section>
          <div className="wrap section stack" style={{ gap: 40, paddingTop: 24 }}>
            <div className="grid-cards grid-4">
              {SERVICES.map((s) => (
                <a className="post-card" href={`/services/${s.slug}`} key={s.slug}>
                  <div className="post-body">
                    <span className="kind">Service</span>
                    <h2>{s.name}</h2>
                    <p>{s.summary}</p>
                    <span className="date">Read more</span>
                  </div>
                </a>
              ))}
            </div>
            <div className="stack" style={{ gap: 16 }}>
              <h2 className="h2">Who we help</h2>
              <div className="grid-cards grid-4">
                {CLIENTS.map((c) => (
                  <article className="card" key={c.title}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <a href={`/services/${c.service}`} style={{ fontWeight: 600 }}>See the service</a>
                  </article>
                ))}
              </div>
            </div>
            <div className="stack" style={{ gap: 10 }}>
              <span className="chip-label">Software we work in</span>
              <div className="software-list">
                {SOFTWARE.map((sw) =>
                  sw.href ? (
                    <a key={sw.name} className="sw sw-link" href={sw.href}>{sw.name}</a>
                  ) : (
                    <span key={sw.name} className="sw">{sw.name}</span>
                  ),
                )}
              </div>
            </div>
            <div className="cta-box">
              <h2>Not sure which service you need?</h2>
              <p>Describe your situation and we will tell you what fits and what it will cost.</p>
              <a className="btn btn-dark" href="/#contact">Get a quote</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
