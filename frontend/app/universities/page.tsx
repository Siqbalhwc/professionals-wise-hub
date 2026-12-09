import type { Metadata } from "next";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { UNIVERSITIES } from "@/lib/study";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Course Help for Canadian and US Universities",
  description: "Independent tutoring and assignment guidance for courses at U of T, McGill, Waterloo, York, UBC Okanagan, NYU, UC Berkeley, UT Austin and MIT.",
  alternates: { canonical: "/universities" },
};

export default async function UniversitiesPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[["Universities", "/universities"]]} />
        <h1 className="h2">Course help by university</h1>
        <p className="lead">Independent support. Not affiliated with or endorsed by any university.</p>
        {(["Canada", "United States"] as const).map((country) => (
          <section className="stack" style={{ gap: 16 }} key={country}>
            <h2 className="card-h">{country}</h2>
            <div className="grid-cards">
              {UNIVERSITIES.filter((u) => u.country === country).map((u) => (
                <a className="card service-card" href={`/universities/${u.slug}`} key={u.slug}><h3>{u.name}</h3><p>{u.city}</p><p>{u.courses.map((k) => k.code).join(" · ")}</p><span className="more">See courses</span></a>
              ))}
            </div>
          </section>
        ))}
        <QuoteBox title="Do not see your university or course?" text="Send us the course code and outline. We will tell you honestly whether we can help." />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
