import type { Metadata } from "next";
import { ResourceCard } from "@/components/ResourceCard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getResources } from "@/lib/content";
import { getSettings } from "@/lib/settings";

export const revalidate = 30;

export const metadata: Metadata = {
  title: "Free Study Notes: Accounting, Statistics and Excel",
  description:
    "Free study notes, worked examples, videos and PDFs for university students in Canada, the USA and Europe: financial accounting, managerial accounting, Excel, statistics, Power BI and SQL.",
  alternates: { canonical: "/study" },
};

export default async function StudyPage() {
  const [settings, resources] = await Promise.all([getSettings(), getResources(200)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 12 }}>
            <span className="eyebrow">Study Hub</span>
            <h1 className="h2">Study material for university students</h1>
            <p className="lead" style={{ maxWidth: 640 }}>
              Notes, worked examples, videos and PDFs for accounting, Excel, statistics, Power BI and SQL courses.
            </p>
            <div style={{ paddingTop: 8 }}>
              <a href="/#contact" className="btn btn-dark">Ask about one-to-one tutoring</a>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap section" style={{ paddingTop: 24 }}>
            {resources.length === 0 ? (
              <p className="lead">New study material is being added. Please check back soon.</p>
            ) : (
              <div className="grid-cards">
                {resources.map((r) => (
                  <ResourceCard key={r.id} r={r} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
