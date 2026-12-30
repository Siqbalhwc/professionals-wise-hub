import type { Metadata } from "next";
import { BLOG_PAGE } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts } from "@/lib/content";
import { getSettings } from "@/lib/settings";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("blog", BLOG_PAGE);
  return { title: search.metaTitle, description: search.metaDescription, ...(search.keywords ? { keywords: search.keywords } : {}), alternates: { canonical: "/blog" } };
}

export default async function BlogPage() {
  const [settings, posts, t] = await Promise.all([getSettings(), getPosts(60), getText("blog", BLOG_PAGE)]);
  return (
    <>
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 12 }}>
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="h2">{t.heading}</h1>
            <p className="lead" style={{ maxWidth: 640 }}>
              {t.text}
            </p>
          </div>
        </section>
        <section>
          <div className="wrap section" style={{ paddingTop: 24 }}>
            {posts.length === 0 ? (
              <p className="lead">{t.empty}</p>
            ) : (
              <div className="grid-cards">
                {posts.map((p) => (
                  <a className="post-card" href={`/blog/${p.slug}`} key={p.id}>
                    {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" />}
                    <div className="post-body">
                      <span className="kind">{p.category || t.articleLabel}</span>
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
