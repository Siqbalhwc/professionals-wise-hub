import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, Crumbs, QuoteBox } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { kindLabel, resourceYoutubeId } from "@/components/ResourceCard";
import { formatDate, getResource, getResources, resourceIdFromSlug, resourcePath } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { SITE_URL } from "@/lib/site";
import { STUDY_PAGE } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";
import { youtubeEmbedSrc, youtubeThumb } from "@/lib/video";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const id = resourceIdFromSlug(slug);
  return id ? getResource(id) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = await load(slug);
  if (!r) return {};
  const path = resourcePath(r);
  return {
    title: `${r.title} | Study Hub`,
    description: r.description || `${kindLabel(r.kind)} for university students: ${r.title}.`,
    alternates: { canonical: path },
  };
}

export default async function StudyItemPage({ params }: Props) {
  const { slug } = await params;
  const r = await load(slug);
  if (!r) notFound();

  const [settings, others, t] = await Promise.all([getSettings(), getResources(8), getText("study", STUDY_PAGE)]);
  const more = others.filter((x) => x.id !== r.id).slice(0, 6);
  const yt = resourceYoutubeId(r);
  const path = resourcePath(r);
  const fileHref = r.file_url || r.external_url;

  return (
    <>
      {yt && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: r.title,
            description: r.description || r.title,
            thumbnailUrl: youtubeThumb(yt),
            uploadDate: r.created_at,
            embedUrl: youtubeEmbedSrc(yt),
            url: `${SITE_URL}${path}`,
          }}
        />
      )}
      <SiteHeader settings={settings} />
      <main className="wrap section stack" style={{ gap: 24, maxWidth: 900 }}>
        <Crumbs items={[[t.eyebrow, "/study"], [r.title, path]]} />
        <div className="res-meta">
          <span className="kind">{kindLabel(r.kind)}</span>
          {r.subject && <span className="subject">{r.subject}</span>}
          <span className="date">{formatDate(r.created_at)}</span>
        </div>
        <h1 className="h2">{r.title}</h1>
        {r.description && <p className="lead">{r.description}</p>}

        {yt && (
          <div className="video-box">
            <iframe
              src={youtubeEmbedSrc(yt)}
              title={r.title}
              allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
        {r.kind === "video" && !yt && r.file_url && <video controls preload="metadata" className="media" src={r.file_url} />}
        {r.kind === "image" && r.file_url && <img className="media" src={r.file_url} alt={r.title} />}
        {r.kind === "text" && r.body && <div className="text-body prose">{r.body}</div>}
        {(r.kind === "pdf" || r.kind === "link") && fileHref && (
          <a className="btn btn-dark" href={fileHref} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
            {r.kind === "pdf" ? t.openPdf : t.openLink}
          </a>
        )}
        {r.kind === "video" && !yt && r.external_url && !r.file_url && (
          <a className="btn btn-dark" href={r.external_url} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
            {t.watchVideo}
          </a>
        )}

        <QuoteBox
          title={t.ctaHeading}
          text={t.ctaText}
        />

        {more.length > 0 && (
          <div className="stack" style={{ gap: 14 }}>
            <h2 className="card-h">{t.moreHeading}</h2>
            <div className="tags-light">
              {more.map((m) => (
                <a className="tag-link" key={m.id} href={resourcePath(m)}>{m.title}</a>
              ))}
            </div>
            <a href="/study" className="btn btn-line" style={{ alignSelf: "flex-start" }}>{t.backButton}</a>
          </div>
        )}
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
