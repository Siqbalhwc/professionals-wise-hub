import { resourcePath, type Resource } from "@/lib/content";
import { youtubeId, youtubeThumb } from "@/lib/video";

const KIND_LABEL: Record<Resource["kind"], string> = {
  pdf: "PDF notes",
  video: "Video",
  image: "Image",
  text: "Notes",
  link: "Link",
};

export function kindLabel(kind: Resource["kind"]): string {
  return KIND_LABEL[kind];
}

/** Returns the YouTube video code when this resource is a YouTube video. */
export function resourceYoutubeId(r: Resource): string | null {
  return r.kind === "video" && r.external_url ? youtubeId(r.external_url) : null;
}

type CardLabels = { openPdf: string; openLink: string; watchVideo: string; watchHere: string; readNotes: string };

export function ResourceCard({ r, labels }: { r: Resource; labels: CardLabels }) {
  const yt = resourceYoutubeId(r);
  const href = r.file_url || r.external_url;
  const page = resourcePath(r);

  return (
    <article className="res-card">
      <div className="res-meta">
        <span className="kind">{KIND_LABEL[r.kind]}</span>
        {r.subject && <span className="subject">{r.subject}</span>}
      </div>
      <h3><a href={page} className="res-title-link">{r.title}</a></h3>
      {r.description && <p>{r.description}</p>}

      {/* YouTube videos play on our own page, so visitors stay on this site. */}
      {yt && (
        <a className="video-thumb" href={page} aria-label={`Watch: ${r.title}`}>
          <img src={youtubeThumb(yt)} alt="" loading="lazy" />
          <span className="play" aria-hidden="true">▶</span>
        </a>
      )}
      {r.kind === "video" && !yt && r.file_url && (
        <video controls preload="metadata" className="media" src={r.file_url} />
      )}
      {r.kind === "image" && r.file_url && <img className="media" src={r.file_url} alt={r.title} loading="lazy" />}

      {yt && <a className="btn btn-dark btn-sm" href={page}>{labels.watchHere}</a>}
      {r.kind === "text" && r.body && <a className="btn btn-dark btn-sm" href={page}>{labels.readNotes}</a>}
      {r.kind === "pdf" && href && (
        <a className="btn btn-dark btn-sm" href={href} target="_blank" rel="noopener noreferrer">
          {labels.openPdf}
        </a>
      )}
      {r.kind === "link" && href && (
        <a className="btn btn-dark btn-sm" href={href} target="_blank" rel="noopener noreferrer">
          {labels.openLink}
        </a>
      )}
      {r.kind === "video" && !yt && r.external_url && !r.file_url && (
        <a className="btn btn-dark btn-sm" href={r.external_url} target="_blank" rel="noopener noreferrer">
          {labels.watchVideo}
        </a>
      )}
    </article>
  );
}
