import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { SUBJECTS } from "@/lib/study";
import { fill, splitList } from "@/lib/text/merge";
import { GLOBAL, SUBJECTS_INDEX } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => SUBJECTS.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getCatalog()).subjects.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: { absolute: s.metaTitle }, description: s.metaDescription, keywords: splitList(s.keywords), alternates: { canonical: `/subjects/${s.slug}` } };
}

export default async function SubjectPage({ params }: Props) {
  const { slug } = await params;
  const { subjects, universities: UNIVERSITIES, studentServices } = await getCatalog();
  const [t, g] = await Promise.all([getText("subjects-index", SUBJECTS_INDEX), getText("global", GLOBAL)]);
  const s = subjects.find((x) => x.slug === slug);
  if (!s) notFound();
  const settings = await getSettings();
  const courses = UNIVERSITIES.flatMap((u) => u.courses.filter((k) => k.subject === s.slug).map((k) => ({ ...k, u })));
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[[g.menu.subjects, "/subjects"], [s.name, `/subjects/${s.slug}`]]} />
        <h1 className="h2">{s.heading}</h1>
        <p className="lead" style={{ maxWidth: 700 }}>{s.intro} {s.introExtra}</p>
        <article className="card" style={{ flex: "none" }}>
          <h2 className="card-h">{t.topicsHeading}</h2>
          <ul className="check-list">{s.topics.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </article>
        {courses.length > 0 && (
          <div className="stack">
            <h2 className="card-h">{fill(t.coursesHeading, { name: s.name })}</h2>
            <ul className="check-list">{courses.map((k) => <li key={k.u.slug + k.code}><a href={`/universities/${k.u.slug}`}>{k.u.short} {k.code}</a>: {k.title}</li>)}</ul>
          </div>
        )}
        <div className="tags-light">{studentServices.map((x) => <a className="tag-link" key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</div>
        <FaqList faqs={[g.integrityQuestion]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
