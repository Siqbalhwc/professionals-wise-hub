import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { getSettings } from "@/lib/settings";
import { SERVICES } from "@/lib/services";
import { STUDENT_SERVICES } from "@/lib/study";
import { GLOBAL, SERVICE_LABELS, SHARED } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

const ALL = [...STUDENT_SERVICES, ...SERVICES];
const getService = async (slug: string) => {
  const c = await getCatalog();
  return [...c.studentServices, ...c.businessServices].find((s) => s.slug === slug);
};
const isStudent = (slug: string) => STUDENT_SERVICES.some((s) => s.slug === slug);

export const revalidate = 60;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALL.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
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
  const s = await getService(slug);
  if (!s) notFound();
  const [settings, t, catalog] = await Promise.all([getSettings(), getText("service-labels", SERVICE_LABELS), getCatalog()]);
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
  const { stepWord } = await getText("shared", SHARED);
  const home = (await getText("global", GLOBAL)).breadcrumbHome;
  const others = (student ? catalog.studentServices : catalog.businessServices).filter((x) => x.slug !== s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader settings={settings} />
      <main>
        <section className="page-hero">
          <div className="wrap stack" style={{ gap: 14 }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href="/">{home}</a> / <a href="/services">{t.breadcrumb}</a>
            </nav>
            <span className="eyebrow">{s.name}</span>
            <h1 className="h2" style={{ maxWidth: 820 }}>{s.h1}</h1>
            <p className="lead" style={{ maxWidth: 700 }}>{s.intro}</p>
            <div className="actions">
              <a className="btn btn-dark" href="/#contact">{student ? t.quoteStudent : t.quoteBusiness}</a>
              <a className="btn btn-line" href="/services">{t.allServices}</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 40, paddingTop: 24 }}>
            <div className="row" style={{ gap: 24 }}>
              <article className="card">
                <h2 className="card-h">{t.includedHeading}</h2>
                <ul className="check-list">
                  {s.includes.map((i, n) => <li key={n}>{i}</li>)}
                </ul>
              </article>
              <article className="card">
                <h2 className="card-h">{t.forWhoHeading}</h2>
                <ul className="check-list">
                  {s.forWho.map((i, n) => <li key={n}>{i}</li>)}
                </ul>
                <h2 className="card-h" style={{ marginTop: 12 }}>{t.receiveHeading}</h2>
                <ul className="check-list">
                  {s.receive.map((i, n) => <li key={n}>{i}</li>)}
                </ul>
              </article>
            </div>

            <div className="stack" style={{ gap: 24 }}>
              <h2 className="h2">{t.howHeading}</h2>
              <div className="row" style={{ gap: 24 }}>
                {s.steps.map((st, i) => (
                  <div className="step" key={i}>
                    <b>{stepWord.toUpperCase()} {i + 1}</b>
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
            <span className="chip-label">{t.softwareLabel}</span>
            <div className="software-list">
              {t.software.map((sw) =>
                "href" in sw && sw.href ? (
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
            <h2 className="h2">{t.faqHeading}</h2>
            <div className="faq">
              {s.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="cta-box">
              <h2>{t.ctaHeading}</h2>
              <p>{student ? t.ctaStudent : t.ctaBusiness}</p>
              <a className="btn btn-dark" href="/#contact">{student ? t.quoteStudent : t.quoteBusiness}</a>
            </div>
            <div className="stack" style={{ gap: 10 }}>
              <span className="chip-label">{t.otherServices}</span>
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
