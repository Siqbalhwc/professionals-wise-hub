import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { REGIONS } from "@/lib/study";
import { fill, splitList } from "@/lib/text/merge";
import { GLOBAL, REGION_LABELS } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ region: string }> };
export const generateStaticParams = () => REGIONS.map((r) => ({ region: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const r = (await getCatalog()).regions.find((x) => x.slug === region);
  if (!r) return {};
  return { title: { absolute: r.metaTitle }, description: r.metaDescription, ...(r.keywords ? { keywords: splitList(r.keywords) } : {}), alternates: { canonical: `/study-help/${r.slug}` } };
}

export default async function RegionPage({ params }: Props) {
  const { region } = await params;
  const { regions, universities, studentServices, subjects } = await getCatalog();
  const [t, g] = await Promise.all([getText("region-labels", REGION_LABELS), getText("global", GLOBAL)]);
  const r = regions.find((x) => x.slug === region);
  if (!r) notFound();
  const settings = await getSettings();
  const unis = universities.filter((u) => u.country === r.country);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[r.name, `/study-help/${r.slug}`]]} />
        <h1 className="h2">{r.heading}</h1>
        <p className="lead" style={{ maxWidth: 720 }}>{r.intro}</p>
        <ul className="check-list">{r.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <p>{fill(t.joinText, { places: r.places.join(", ") })}</p>
        <div className="grid-cards">
          {studentServices.map((x) => <a className="card service-card" href={`/services/${x.slug}`} key={x.slug}><h2 className="card-h">{x.name}</h2><p>{x.summary}</p></a>)}
        </div>
        <div className="tags-light">{subjects.map((x) => <a className="tag-link" key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}</div>
        {unis.length > 0 && <div className="tags-light">{unis.map((u) => <a className="tag-link" key={u.slug} href={`/universities/${u.slug}`}>{u.name}</a>)}</div>}
        <FaqList faqs={[g.integrityQuestion]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
