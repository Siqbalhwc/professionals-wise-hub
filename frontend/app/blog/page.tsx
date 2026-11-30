import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts } from "@/lib/content";
import { getSettings } from "@/lib/settings";

export const revalidate = 30;

export const metadata: Metadata = {
  title: "Blog: Bookkeeping, Excel, Power BI and Study Guides",
  description:
    "Practical articles on bookkeeping, Excel formulas, Power BI, databases and accounting study help for businesses and university students.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const [settings, posts] = await Promise.all([getSettings(), getPosts(60)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 12 }}>
            <span className="eyebrow">Blog</span>
            <h1 className="h2">Guides for clean books and clear data</h1>
            <p className="lead" style={{ maxWidth: 640 }}>
              Bookkeeping, Excel, Power BI, databases and accounting study help, written for business owners and students.
            </p>
          </div>
        </section>
        <section>
          <div className="wrap section" style={{ paddingTop: 24 }}>
            {posts.length === 0 ? (
              <p className="lead">The first articles are on their way. Please check back soon.</p>
            ) : (
              <div className="grid-cards">
                {posts.map((p) => (
                  <a className="post-card" href={`/blog/${p.slug}`} key={p.id}>
                    {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" />}
                    <div className="post-body">
                      <span className="kind">{p.category || "Article"}</span>
                      <h2>{p.title}</h2>
                      {p.excerpt && <p>{p.excerpt}</p>}
                      <span className="date">{formatDate(p.published_at)}</span>
                    </div>
                  </a>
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
