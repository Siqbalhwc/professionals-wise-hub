import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { INTEGRITY_FAQ, REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ region: string }> };
export const generateStaticParams = () => REGIONS.map((r) => ({ region: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const r = REGIONS.find((x) => x.slug === region);
  if (!r) return {};
  return { title: { absolute: r.metaTitle }, description: r.metaDescription, alternates: { canonical: `/study-help/${r.slug}` } };
}

export default async function RegionPage({ params }: Props) {
  const { region } = await params;
  const r = REGIONS.find((x) => x.slug === region);
  if (!r) notFound();
  const settings = await getSettings();
  const unis = UNIVERSITIES.filter((u) => u.country === r.name);
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[r.name, `/study-help/${r.slug}`]]} />
        <h1 className="h2">{r.h1}</h1>
        <p className="lead" style={{ maxWidth: 720 }}>{r.intro}</p>
        <ul className="check-list">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p>Students join online from {r.places.join(", ")} and elsewhere.</p>
        <div className="grid-cards">
          {STUDENT_SERVICES.map((x) => <a className="card service-card" href={`/services/${x.slug}`} key={x.slug}><h2 className="card-h">{x.name}</h2><p>{x.summary}</p></a>)}
        </div>
        <div className="tags-light">{SUBJECTS.map((x) => <a className="tag-link" key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}</div>
        {unis.length > 0 && <div className="tags-light">{unis.map((u) => <a className="tag-link" key={u.slug} href={`/universities/${u.slug}`}>{u.name}</a>)}</div>}
        <FaqList faqs={[INTEGRITY_FAQ]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
