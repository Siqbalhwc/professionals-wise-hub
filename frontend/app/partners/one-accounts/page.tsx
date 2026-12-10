import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { JsonLd } from "@/components/Seo";
import { PARTNER, PARTNER_AUDIENCE, PARTNER_CORE, PARTNER_FACTS, PARTNER_MODULES, PARTNER_NOTE, PARTNER_PLANS } from "@/lib/partner";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "OneAccounts by Siqbal: Cloud Accounting Software Partner",
  description:
    "OneAccounts by Siqbal is cloud accounting software for NGOs, property managers and trading companies in Pakistan, and a partner of Professionals Wise Hub. See its core features and modules.",
  alternates: { canonical: PARTNER.pagePath },
};

export default async function PartnerPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: PARTNER.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: PARTNER.site, description: "Cloud accounting software for NGOs, property managers, trading and construction companies in Pakistan.", offers: PARTNER_PLANS.map((x) => ({ "@type": "Offer", name: x.name, price: x.price, priceCurrency: "PKR" })) }} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 14 }}>
            <span className="eyebrow">Our partner</span>
            <h1 className="h2">{PARTNER.name}</h1>
            <p className="lead" style={{ maxWidth: 680 }}>
              Cloud accounting software for NGOs, property managers, trading companies and other businesses in Pakistan.
              OneAccounts by Siqbal is a partner of Professionals Wise Hub.
            </p>
            <p className="hint" style={{ fontStyle: "italic" }}>{PARTNER.tagline}</p>
            <div className="actions">
              <a className="btn btn-dark" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">Start a free trial</a>
              <a className="btn btn-line" href={PARTNER.site} target="_blank" rel="noopener noreferrer">Visit oneaccountsbysiqbal.com</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 32, paddingTop: 24 }}>
            <h2 className="h2">Core features</h2>
            <div className="row">
              {PARTNER_CORE.map((f) => (
                <article className="card" key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <h2 className="h2">Choose the module that fits</h2>
              <p className="lead">Each module is built around how that kind of organisation really works.</p>
            </div>
            <div className="row">
              {PARTNER_MODULES.map((m) => (
                <article className="card" key={m.title}>
                  <h3>{m.title}</h3>
                  <ul className="check-list">
                    {m.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="plans">
          <div className="wrap section stack" style={{ gap: 28 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <h2 className="h2">Plans and prices</h2>
              <p className="lead">Prices are in Pakistani rupees per month, as listed on the OneAccounts website. Check there for the current price.</p>
            </div>
            <div className="row">
              {PARTNER_PLANS.map((x) => (
                <article className="card" key={x.name}>
                  <h3>{x.name}</h3>
                  <p><b style={{ fontSize: 28 }}>Rs {x.price.toLocaleString("en-US")}</b><br />{x.unit}</p>
                  <ul className="check-list">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>
            <ul className="check-list">{PARTNER_FACTS.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="hint">{PARTNER_NOTE}</p>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 28 }}>
            <h2 className="h2">Who it is for</h2>
            <div className="tags-light">
              {PARTNER_AUDIENCE.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
            <div className="cta-box">
              <h2>See plans, demos or talk to the OneAccounts team</h2>
              <p>
                Plans, prices and the free trial are on the OneAccounts website, so you always see the current details.
              </p>
              <div className="actions">
                <a className="btn btn-dark" href={PARTNER.pricing} target="_blank" rel="noopener noreferrer">See pricing</a>
                <a className="btn btn-line" href={PARTNER.videos} target="_blank" rel="noopener noreferrer">Watch demo videos</a>
                <a className="btn btn-line" href={PARTNER.contact} target="_blank" rel="noopener noreferrer">Contact OneAccounts</a>
              </div>
            </div>
            <p className="hint">
              Features are summarised from the OneAccounts website. Please check there for the latest details.
              Questions about our own bookkeeping, spreadsheet and data services? <a href="/#contact">Contact Wise Hub</a>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
