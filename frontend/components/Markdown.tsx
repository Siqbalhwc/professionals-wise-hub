import type { ReactNode } from "react";
import { youtubeEmbedSrc, youtubeId } from "@/lib/video";

/**
 * Small, safe Markdown renderer for articles. It never injects raw HTML.
 * Supports: # ## ### headings, - and 1. lists, > quotes, ---, **bold**, *italic*,
 * `code`, [links](https://...) and ![images](https://...).
 */

function safeUrl(url: string): string | null {
  if (/^https?:\/\//i.test(url) || /^mailto:/i.test(url)) return url;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  return null;
}

function inline(text: string, base: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((p, i) => {
    const key = `${base}-${i}`;
    if (!p) return null;
    if (i % 2 === 0) return p;
    if (p.startsWith("**")) return <strong key={key}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`")) return <code key={key}>{p.slice(1, -1)}</code>;
    if (p.startsWith("*")) return <em key={key}>{p.slice(1, -1)}</em>;
    const m = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) {
      const href = safeUrl(m[2]);
      if (!href) return m[1];
      const external = /^https?:/i.test(href);
      return (
        <a key={key} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[1]}
        </a>
      );
    }
    return p;
  });
}

export function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let n = 0;

  const flushPara = () => {
    if (para.length) {
      const k = `p${n++}`;
      out.push(<p key={k}>{inline(para.join(" "), k)}</p>);
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      const k = `l${n++}`;
      const items = list.items.map((it, i) => <li key={i}>{inline(it, `${k}-${i}`)}</li>);
      out.push(list.ordered ? <ol key={k}>{items}</ol> : <ul key={k}>{items}</ul>);
      list = null;
    }
  };

  for (const raw of lines) {
    const t = raw.trim();
    if (!t) {
      flushPara();
      flushList();
      continue;
    }
    const heading = t.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flushPara();
      flushList();
      const k = `h${n++}`;
      const level = heading[1].length;
      const content = inline(heading[2], k);
      out.push(level === 1 ? <h2 key={k}>{content}</h2> : level === 2 ? <h3 key={k}>{content}</h3> : <h4 key={k}>{content}</h4>);
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(t)) {
      flushPara();
      flushList();
      out.push(<hr key={`r${n++}`} />);
      continue;
    }
    // A YouTube link on its own line plays inside the article, so readers stay on our site.
    const yt = /^https:\/\/\S+$/i.test(t) ? youtubeId(t) : null;
    if (yt) {
      flushPara();
      flushList();
      out.push(
        <div className="video-box" key={`v${n++}`}>
          <iframe
            src={youtubeEmbedSrc(yt)}
            title="Video"
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>,
      );
      continue;
    }
    const img = t.match(/^!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)$/);
    if (img) {
      flushPara();
      flushList();
      out.push(
        <figure key={`f${n++}`}>
          <img src={img[2]} alt={img[1]} loading="lazy" />
          {img[1] && <figcaption>{img[1]}</figcaption>}
        </figure>,
      );
      continue;
    }
    const quote = t.match(/^>\s?(.*)$/);
    if (quote) {
      flushPara();
      flushList();
      const k = `q${n++}`;
      out.push(<blockquote key={k}>{inline(quote[1], k)}</blockquote>);
      continue;
    }
    const ul = t.match(/^[-*]\s+(.*)$/);
    const ol = t.match(/^\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      flushPara();
      const ordered = !!ol;
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, items: [] };
      list.items.push((ul || ol)![1]);
      continue;
    }
    flushList();
    para.push(t);
  }
  flushPara();
  flushList();
  return <div className="prose">{out}</div>;
}
