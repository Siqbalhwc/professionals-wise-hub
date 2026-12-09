import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { INTEGRITY_FAQ, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => SUBJECTS.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SUBJECTS.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: { absolute: s.metaTitle }, description: s.metaDescription, keywords: s.keywords, alternates: { canonical: `/subjects/${s.slug}` } };
}

export default async function SubjectPage({ params }: Props) {
  const { slug } = await params;
  const s = SUBJECTS.find((x) => x.slug === slug);
  if (!s) notFound();
  const settings = await getSettings();
  const courses = UNIVERSITIES.flatMap((u) => u.courses.filter((k) => k.subject === s.slug).map((k) => ({ ...k, u })));
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[["Subjects", "/subjects"], [s.name, `/subjects/${s.slug}`]]} />
        <h1 className="h2">{s.name} assignment help and tutoring</h1>
        <p className="lead" style={{ maxWidth: 700 }}>{s.intro} Online guidance for university students in Canada, the USA and Europe.</p>
        <article className="card" style={{ flex: "none" }}>
          <h2 className="card-h">Topics we cover</h2>
          <ul className="check-list">{s.topics.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
        {courses.length > 0 && (
          <div className="stack">
            <h2 className="card-h">{s.name} courses students ask about</h2>
            <ul className="check-list">{courses.map((k) => <li key={k.u.slug + k.code}><a href={`/universities/${k.u.slug}`}>{k.u.short} {k.code}</a>: {k.title}</li>)}</ul>
          </div>
        )}
        <div className="tags-light">{STUDENT_SERVICES.map((x) => <a className="tag-link" key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</div>
        <FaqList faqs={[INTEGRITY_FAQ]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
