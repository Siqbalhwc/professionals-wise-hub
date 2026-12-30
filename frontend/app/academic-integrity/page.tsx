import type { Metadata } from "next";
import { INTEGRITY } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;
export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("integrity", INTEGRITY);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/academic-integrity" } };
}

export default async function IntegrityPage() {
  const [settings, t] = await Promise.all([getSettings(), getText("integrity", INTEGRITY)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap article">
        <Crumbs items={[[t.breadcrumb, "/academic-integrity"]]} />
        <h1 className="article-title">{t.heading}</h1>
        <div className="prose">
          <p>{t.intro}</p>
          <h2>{t.doHeading}</h2>
          <ul>{t.doList.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <h2>{t.refuseHeading}</h2>
          <ul>{t.refuseList.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <h2>{t.responsibilityHeading}</h2>
          <p>{t.responsibility}</p>
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
