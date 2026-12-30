import type { Metadata } from "next";
import { PRICING, SHARED } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("pricing", PRICING);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/pricing" } };
}

export default async function PricingPage() {
  const [settings, t, shared] = await Promise.all([getSettings(), getText("pricing", PRICING), getText("shared", SHARED)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[[t.breadcrumb, "/pricing"]]} />
        <div className="stack" style={{ maxWidth: 820 }}>
          <h1 className="h2">{t.heading}</h1>
          <p className="lead">{t.text}</p>
        </div>
        <h2 className="card-h">{t.tableHeading}</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>{t.columns.level}</th><th>{t.columns.example}</th><th>{t.columns.help}</th><th>{t.columns.basis}</th><th>{t.columns.quote}</th></tr></thead>
            <tbody>
              {t.rows.map((r, i) => (
                <tr key={i}><td><b>{r.level}</b></td><td>{r.example}</td><td>{r.help}</td><td>{r.basis}</td><td><a href="/#contact" style={{ fontWeight: 600 }}>{t.quoteLink}</a></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="card-h">{t.plansHeading}</h2>
        <div className="grid-cards">
          {t.plans.map((x, i) => <article className="card" key={i}><h3>{x.title}</h3><p>{x.text}</p></article>)}
        </div>
        <h2 className="card-h">{t.paymentHeading}</h2>
        <div className="grid-cards grid-4">
          {shared.paymentSteps.map((x, i) => <article className="step" key={i}><b>{shared.stepWord.toUpperCase()} {i + 1}</b><h3>{x.title}</h3><p>{x.text}</p></article>)}
        </div>
        <h2 className="card-h">{t.faqHeading}</h2>
        <FaqList faqs={t.questions} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
