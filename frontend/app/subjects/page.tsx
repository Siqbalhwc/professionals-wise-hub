import type { Metadata } from "next";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { SUBJECTS } from "@/lib/study";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "University Subjects We Tutor Online",
  description: "Online tutoring and assignment guidance in accounting, finance, statistics, economics, business, Excel, Power BI and SQL for university students.",
  alternates: { canonical: "/subjects" },
};

export default async function SubjectsPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[["Subjects", "/subjects"]]} />
        <h1 className="h2">Subjects we tutor</h1>
        <div className="grid-cards">
          {SUBJECTS.map((x) => (
            <a className="card service-card" href={`/subjects/${x.slug}`} key={x.slug}><h2 className="card-h">{x.name}</h2><p>{x.intro}</p><span className="more">{x.name} help</span></a>
          ))}
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
