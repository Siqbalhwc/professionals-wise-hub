import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { SERVICES, SOFTWARE } from "@/lib/services";
import { STUDENT_SERVICES } from "@/lib/study";

const ALL = [...STUDENT_SERVICES, ...SERVICES];
const getService = (slug: string) => ALL.find((s) => s.slug === slug);
const isStudent = (slug: string) => STUDENT_SERVICES.some((s) => s.slug === slug);

export const revalidate = 60;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALL.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { type: "website", title: s.metaTitle, description: s.metaDescription },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const settings = await getSettings();
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      description: s.metaDescription,
      url: `${site}/services/${s.slug}`,
      provider: { "@type": "ProfessionalService", name: "Professionals Wise Hub", url: site },
      areaServed: ["Canada", "United States", "Europe"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  const student = isStudent(s.slug);
  const others = (student ? STUDENT_SERVICES : SERVICES).filter((x) => x.slug !== s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 14 }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a> / <a href="/services">Services</a>
            </nav>
            <span className="eyebrow">{s.name}</span>
            <h1 className="h2" style={{ maxWidth: 820 }}>{s.h1}</h1>
            <p className="lead" style={{ maxWidth: 700 }}>{s.intro}</p>
            <div className="actions">
              <a className="btn btn-dark" href="/#contact">{student ? "Get a free quote" : "Get a quote"}</a>
              <a className="btn btn-line" href="/services">All services</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 40, paddingTop: 24 }}>
            <div className="row" style={{ gap: 24 }}>
              <article className="card">
                <h2 className="card-h">What is included</h2>
                <ul className="check-list">
                  {s.includes.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
              <article className="card">
                <h2 className="card-h">Who it is for</h2>
                <ul className="check-list">
                  {s.forWho.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <h2 className="card-h" style={{ marginTop: 12 }}>What you receive</h2>
                <ul className="check-list">
                  {s.receive.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
            </div>

            <div className="stack" style={{ gap: 24 }}>
              <h2 className="h2">How it works</h2>
              <div className="row" style={{ gap: 24 }}>
                {s.steps.map((st, i) => (
                  <div className="step" key={st.title}>
                    <b>STEP {i + 1}</b>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {!student && <section className="software">
          <div className="wrap software-inner">
            <span className="chip-label">Software we work in</span>
            <div className="software-list">
              {SOFTWARE.map((sw) =>
                sw.href ? (
                  <a key={sw.name} className="sw sw-link" href={sw.href}>{sw.name}</a>
                ) : (
                  <span key={sw.name} className="sw">{sw.name}</span>
                ),
              )}
            </div>
          </div>
        </section>}

        <section>
          <div className="wrap section stack" style={{ gap: 28, maxWidth: 860 }}>
            <h2 className="h2">Questions people ask</h2>
            <div className="faq">
              {s.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="cta-box">
              <h2>Tell us what you need</h2>
              <p>{student ? "Send your course code, task and deadline. We reply with the next step and a price." : "Describe your books, your software and your deadline. We reply with the next step and a quote."}</p>
              <a className="btn btn-dark" href="/#contact">{student ? "Get a free quote" : "Get a quote"}</a>
            </div>
            <div className="stack" style={{ gap: 10 }}>
              <span className="chip-label">Other services</span>
              <div className="tags-light">
                {others.map((o) => (
                  <a key={o.slug} href={`/services/${o.slug}`} className="tag-link">{o.name}</a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
