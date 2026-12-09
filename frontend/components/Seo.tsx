import { SITE_URL } from "@/lib/site";
import type { Faq } from "@/lib/study";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })) }} />
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map(([name, path], i) => (
          <span key={path}>{i > 0 && " / "}<a href={path}>{name}</a></span>
        ))}
      </nav>
    </>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </>
  );
}

export function QuoteBox({ title = "Get a free quote", text = "Send your course code, task and deadline. We reply with how we can help and the price." }: { title?: string; text?: string }) {
  return (
    <div className="cta-box">
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="btn btn-dark" href="/#contact">Get a free quote</a>
    </div>
  );
}
