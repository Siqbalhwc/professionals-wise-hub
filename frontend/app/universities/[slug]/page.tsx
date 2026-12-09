import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs, FaqList, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { INTEGRITY_FAQ, SUBJECTS, UNIVERSITIES } from "@/lib/study";

export const revalidate = 60;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => UNIVERSITIES.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const u = UNIVERSITIES.find((x) => x.slug === slug);
  if (!u) return {};
  const codes = u.courses.map((k) => k.code);
  return {
    title: { absolute: `${u.short} Tutor: ${codes[0]} Help | Wise Hub` },
    description: `Independent tutoring and assignment guidance for ${u.short} students: ${codes.slice(0, 3).join(", ")}. Online, one-to-one. Free quote.`,
    keywords: [`${u.short} tutor`, ...u.courses.flatMap((k) => [`${k.code} help`, `${u.short} ${k.code}`])],
    alternates: { canonical: `/universities/${u.slug}` },
  };
}

export default async function UniversityPage({ params }: Props) {
  const { slug } = await params;
  const u = UNIVERSITIES.find((x) => x.slug === slug);
  if (!u) notFound();
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[["Universities", "/universities"], [u.short, `/universities/${u.slug}`]]} />
        <h1 className="h2">Tutoring and assignment guidance for {u.short} students</h1>
        <p className="lead" style={{ maxWidth: 720 }}>One-to-one online help with courses at {u.name} ({u.city}). We follow your course outline and you do your own graded work.</p>
        <div className="grid-cards">
          {u.courses.map((k) => {
            const s = SUBJECTS.find((x) => x.slug === k.subject)!;
            return (
              <article className="card" key={k.code}>
                <span className="kind">{k.code}</span>
                <h2 className="card-h">{k.title}</h2>
                <p>Help with topics such as {s.topics.slice(0, 3).join(", ").toLowerCase()}. Your own course outline decides what we cover.</p>
                <a href={`/subjects/${s.slug}`} style={{ fontWeight: 600 }}>{s.name} help</a>
              </article>
            );
          })}
        </div>
        <p className="hint">
          Professionals Wise Hub is independent and is not affiliated with or endorsed by {u.name}. Course codes and titles can change; check the <a href={u.source} target="_blank" rel="noopener noreferrer">university's course page</a>.
        </p>
        <FaqList faqs={[INTEGRITY_FAQ, { q: `Is my course not listed for ${u.short}?`, a: "Send the course code and outline and we will tell you whether we can help." }]} />
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
