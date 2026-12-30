import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { UNIVERSITIES } from "@/lib/study";
import { fill, splitList } from "@/lib/text/merge";
import { GLOBAL, UNIVERSITIES_INDEX } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => UNIVERSITIES.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = (await getCatalog()).universities.find((x) => x.slug === slug);
  if (!u) return {};
  return { title: { absolute: u.metaTitle }, description: u.metaDescription, keywords: splitList(u.keywords), alternates: { canonical: `/universities/${u.slug}` } };
}

export default async function UniversityPage({ params }: Props) {
  const { slug } = await params;
  const { universities, subjects } = await getCatalog();
  const [t, g] = await Promise.all([getText("universities-index", UNIVERSITIES_INDEX), getText("global", GLOBAL)]);
  const u = universities.find((x) => x.slug === slug);
  if (!u) notFound();
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[g.menu.universities, "/universities"], [u.short, `/universities/${u.slug}`]]} />
        <h1 className="h2">{u.heading}</h1>
        <p className="lead" style={{ maxWidth: 720 }}>{u.intro}</p>
        <div className="grid-cards">
          {u.courses.map((k, i) => {
            const s = subjects.find((x) => x.slug === k.subject)!;
            return (
              <article className="card" key={i}>
                <span className="kind">{k.code}</span>
                <h2 className="card-h">{k.title}</h2>
                <p>{fill(t.courseCardText, { topics: s.topics.slice(0, 3).join(", ").toLowerCase() })}</p>
                <a href={`/subjects/${s.slug}`} style={{ fontWeight: 600 }}>{fill(t.subjectLink, { name: s.name })}</a>
              </article>
            );
          })}
        </div>
        <p className="hint">
          {fill(t.independence, { university: u.name })} <a href={u.source} target="_blank" rel="noopener noreferrer">{t.sourceLink}</a>.
        </p>
        <FaqList faqs={[g.integrityQuestion, { q: fill(t.notListedQuestion, { university: u.short }), a: t.notListedAnswer }]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
