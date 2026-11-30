import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPost } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { wordCount } from "@/lib/seo";

export const revalidate = 30;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const title = post.seo_title || post.title;
  const description = post.meta_description || post.excerpt || undefined;
  return {
    title: { absolute: title },
    description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.published_at || undefined,
      images: post.cover_url ? [post.cover_url] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [settings, post] = await Promise.all([getSettings(), getPost(slug)]);
  if (!post) notFound();

  const minutes = Math.max(1, Math.round(wordCount(post.body) / 200));
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seo_title || post.title,
    description: post.meta_description || post.excerpt || undefined,
    image: post.cover_url || undefined,
    datePublished: post.published_at || undefined,
    dateModified: post.updated_at,
    keywords: post.keywords.join(", "),
    mainEntityOfPage: `${site}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Professionals Wise Hub" },
    publisher: { "@type": "Organization", name: "Professionals Wise Hub" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader settings={settings} />
      <main>
        <article className="wrap article">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/blog">Blog</a>
          </nav>
          <header className="stack" style={{ gap: 14 }}>
            {post.category && <span className="eyebrow">{post.category}</span>}
            <h1 className="article-title">{post.title}</h1>
            <p className="hint">
              {formatDate(post.published_at)} · {minutes} min read
            </p>
          </header>
          {post.cover_url && <img className="cover" src={post.cover_url} alt="" />}
          <Markdown source={post.body} />
          {post.keywords.length > 0 && (
            <div className="tags-light" aria-label="Topics">
              {post.keywords.map((k) => (
                <span key={k}>{k}</span>
              ))}
            </div>
          )}
          <aside className="cta-box">
            <h2>Need help with this?</h2>
            <p>Tell us what you are working on and we will reply with the next step.</p>
            <a className="btn btn-dark" href="/#contact">Book a consultation</a>
          </aside>
        </article>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
