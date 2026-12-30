import { SITE_URL } from "@/lib/site";
import type { Faq } from "@/lib/study";
import { GLOBAL } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export async function Crumbs({ items }: { items: [string, string][] }) {
  const t = await getText("global", GLOBAL);
  const all: [string, string][] = [[t.breadcrumbHome, "/"], ...items];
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
          <details key={f.q + f.a}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </>
  );
}

/** FAQ shown as two columns of accent cards. Same search-engine data as FaqList, so Google still reads every question. */
export function FaqGrid({ faqs }: { faqs: Faq[] }) {
  const cols: Faq[][] = [[], []];
  faqs.forEach((f, i) => cols[i % 2].push(f));
  const accents = ["teal", "gold", "blue", "coral", "violet"];
  let n = 0;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="faq-grid">
        {cols.map((col, ci) => (
          <div className="faq-col" key={ci}>
            {col.map((f) => {
              const ac = accents[n % accents.length];
              n += 1;
              return (
                <details className={`faq-card ac-${ac}`} key={f.q}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

export async function QuoteBox({ title, text }: { title?: string; text?: string }) {
  const t = (await getText("global", GLOBAL)).quoteBox;
  return (
    <div className="cta-box">
      <h2>{title ?? t.title}</h2>
      <p>{text ?? t.text}</p>
      <a className="btn btn-dark" href="/#contact">{t.button}</a>
    </div>
  );
}
