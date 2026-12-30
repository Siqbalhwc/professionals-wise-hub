import type { Metadata } from "next";
import { PARTNER_PAGE } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { JsonLd } from "@/components/Seo";
import { PARTNER } from "@/lib/partner";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("partner", PARTNER_PAGE);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: PARTNER.pagePath } };
}

export default async function PartnerPage() {
  const [settings, t] = await Promise.all([getSettings(), getText("partner", PARTNER_PAGE)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: PARTNER.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: PARTNER.site, description: "Cloud accounting software for NGOs, property managers, trading and construction companies in Pakistan.", offers: t.plans.map((x) => ({ "@type": "Offer", name: x.name, price: x.price, priceCurrency: "PKR" })) }} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 14 }}>
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="h2">{t.heading}</h1>
            <p className="lead" style={{ maxWidth: 680 }}>
              {t.text}
            </p>
            <p className="hint" style={{ fontStyle: "italic" }}>{t.tagline}</p>
            <div className="actions">
              <a className="btn btn-dark" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">{t.trialButton}</a>
              <a className="btn btn-line" href={PARTNER.site} target="_blank" rel="noopener noreferrer">{t.visitButton}</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 32, paddingTop: 24 }}>
            <h2 className="h2">{t.coreHeading}</h2>
            <div className="row">
              {t.core.map((f, i) => (
                <article className="card" key={i}>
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
              <h2 className="h2">{t.modulesHeading}</h2>
              <p className="lead">{t.modulesText}</p>
            </div>
            <div className="row">
              {t.modules.map((m, i) => (
                <article className="card" key={i}>
                  <h3>{m.title}</h3>
                  <ul className="check-list">
                    {m.points.map((p, n) => (
                      <li key={n}>{p}</li>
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
              <h2 className="h2">{t.plansHeading}</h2>
              <p className="lead">{t.plansText}</p>
            </div>
            <div className="row">
              {t.plans.map((x, i) => (
                <article className="card" key={i}>
                  <h3>{x.name}</h3>
                  <p><b style={{ fontSize: 28 }}>{t.currency} {x.price.toLocaleString("en-US")}</b><br />{x.unit}</p>
                  <ul className="check-list">{x.points.map((p, n) => <li key={n}>{p}</li>)}</ul>
                </article>
              ))}
            </div>
            <ul className="check-list">{t.facts.map((x, i) => <li key={i}>{x}</li>)}</ul>
            <p className="hint">{t.note}</p>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 28 }}>
            <h2 className="h2">{t.audienceHeading}</h2>
            <div className="tags-light">
              {t.audience.map((a, i) => (
                <span key={i}>{a}</span>
              ))}
            </div>
            <div className="cta-box">
              <h2>{t.ctaHeading}</h2>
              <p>
                {t.ctaText}
              </p>
              <div className="actions">
                <a className="btn btn-dark" href={PARTNER.pricing} target="_blank" rel="noopener noreferrer">{t.pricingButton}</a>
                <a className="btn btn-line" href={PARTNER.videos} target="_blank" rel="noopener noreferrer">{t.videosButton}</a>
                <a className="btn btn-line" href={PARTNER.contact} target="_blank" rel="noopener noreferrer">{t.contactButton}</a>
              </div>
            </div>
            <p className="hint">
              {t.disclaimer} <a href="/#contact">{t.contactLink}</a>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
