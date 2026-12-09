import type { Metadata } from "next";
import { Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SERVICES } from "@/lib/services";
import { getSettings } from "@/lib/settings";
import { STUDENT_SERVICES } from "@/lib/study";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Assignment Help, Paper Guidance and Tutoring Services",
  description: "Assignment guidance, research paper coaching, one-to-one tutoring, exam preparation and academic consultation for students. Business services too.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 28 }}>
        <Crumbs items={[["Services", "/services"]]} />
        <h1 className="h2">Student guidance and consultation services</h1>
        <div className="grid-cards">
          {STUDENT_SERVICES.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h2 className="card-h">{s.name}</h2><p>{s.summary}</p><span className="more">Learn more</span></a>)}
        </div>
        <h2 className="h2">For businesses</h2>
        <div className="grid-cards grid-4">
          {SERVICES.map((s) => <a className="card service-card" href={`/services/${s.slug}`} key={s.slug}><h3>{s.name}</h3><p>{s.summary}</p><span className="more">Learn more</span></a>)}
        </div>
        <QuoteBox />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
