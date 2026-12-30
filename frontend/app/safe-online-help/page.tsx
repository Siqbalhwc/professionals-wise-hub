import type { Metadata } from "next";
import { SAFE_HELP, SHARED } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("safe-help", SAFE_HELP);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/safe-online-help" } };
}

export default async function SafeHelpPage() {
  const [settings, t, shared, c] = await Promise.all([getSettings(), getText("safe-help", SAFE_HELP), getText("shared", SHARED), getCatalog()]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 32 }}>
        <Crumbs items={[[t.breadcrumb, "/safe-online-help"]]} />
        <h1 className="h2">{t.heading}</h1>
        <div className="stack" style={{ gap: 12, maxWidth: 820 }}>
          <h2 className="card-h">{t.questionHeading}</h2>
          <p className="lead">{t.answer} <a href="/academic-integrity">{t.policyLink}</a></p>
        </div>
        <div className="grid-cards">
          <article className="card"><h3>{shared.weDoHeading}</h3><ul className="check-list">{shared.weDo.map((x, i) => <li key={i}>{x}</li>)}</ul></article>
          <article className="card"><h3>{shared.weDoNotHeading}</h3><ul className="check-list">{shared.weDoNot.map((x, i) => <li key={i}>{x}</li>)}</ul></article>
        </div>
        <h2 className="card-h">{t.toolsHeading}</h2>
        <div className="table-wrap"><table><thead><tr><th>{t.toolColumn}</th><th>{t.helpColumn}</th></tr></thead><tbody>{t.tools.map((x, i) => <tr key={i}><td><b>{x.tool}</b></td><td>{x.help}</td></tr>)}</tbody></table></div>
        <h2 className="card-h">{t.chooseHeading}</h2>
        <ol className="numbered">{t.choose.map((x, i) => <li key={i}>{x}</li>)}</ol>
        <h2 className="card-h">{t.catchUpHeading}</h2>
        <div className="grid-cards grid-4">{t.catchUp.map((x, i) => <div className="step" key={i}><b>{x.when.toUpperCase()}</b><p>{x.what}</p></div>)}</div>
        <h2 className="card-h">{t.universitiesHeading}</h2>
        <p className="lead">{t.universitiesNote}</p>
        <div className="tags-light">{c.universities.map((u) => <a className="tag-link" key={u.slug} href={`/universities/${u.slug}`}>{u.name}</a>)}</div>
        <p className="last-reviewed">{t.reviewed}</p>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
