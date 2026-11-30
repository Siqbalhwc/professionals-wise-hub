import type { Resource } from "@/lib/content";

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

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function ResourceCard({ r }: { r: Resource }) {
  const yt = r.kind === "video" && r.external_url ? youtubeId(r.external_url) : null;
  const href = r.file_url || r.external_url;

  return (
    <article className="res-card">
      <div className="res-meta">
        <span className="kind">{KIND_LABEL[r.kind]}</span>
        {r.subject && <span className="subject">{r.subject}</span>}
      </div>
      <h3>{r.title}</h3>
      {r.description && <p>{r.description}</p>}

      {r.kind === "video" && yt && (
        <div className="video-box">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${yt}`}
            title={r.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      {r.kind === "video" && !yt && r.file_url && (
        <video controls preload="metadata" className="media" src={r.file_url} />
      )}
      {r.kind === "image" && r.file_url && <img className="media" src={r.file_url} alt={r.title} loading="lazy" />}
      {r.kind === "text" && r.body && (
        <details>
          <summary>Read the notes</summary>
          <div className="text-body">{r.body}</div>
        </details>
      )}

      {r.kind === "pdf" && href && (
        <a className="btn btn-dark btn-sm" href={href} target="_blank" rel="noopener noreferrer">
          Open the PDF
        </a>
      )}
      {r.kind === "link" && href && (
        <a className="btn btn-dark btn-sm" href={href} target="_blank" rel="noopener noreferrer">
          Open the link
        </a>
      )}
      {r.kind === "video" && !yt && r.external_url && !r.file_url && (
        <a className="btn btn-dark btn-sm" href={r.external_url} target="_blank" rel="noopener noreferrer">
          Watch the video
        </a>
      )}
    </article>
  );
}
