import ContactForm from "@/components/ContactForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { PARTNER } from "@/lib/partner";
import { CLIENTS, SERVICES, SOFTWARE } from "@/lib/services";
import { digitsOnly, getSettings } from "@/lib/settings";

export const revalidate = 30;

const TOPICS = [
  "Financial accounting",
  "Managerial accounting",
  "Excel for finance",
  "Business statistics",
  "Data analysis with Power BI",
  "Databases and SQL",
];

const LIBRARY_PLACEHOLDER = [
  ["Article", "How to read a trial balance"],
  ["PDF notes", "Debits and credits on one page"],
  ["Video", "Pivot tables from scratch"],
  ["Worked example", "Bank reconciliation, step by step"],
];

const STEPS = [
  ["Tell us what you need", "Describe the work, your software and your deadline using the form. No passwords or account numbers."],
  ["Agree the scope and quote", "You receive a clear scope, timeline and price before any work begins."],
  ["We do the work", "Done remotely in your software or in a file you can import, with every unclear item listed for you."],
  ["Handover and follow-up", "You get the result with notes on what was done, and your questions answered afterwards."],
];

function Icon({ path }: { path: string }) {
  return (
    <div className="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B6E75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    </div>
  );
}

function SoftwareList() {
  return (
    <div className="software-list">
      {SOFTWARE.map((sw) =>
        sw.href ? (
          <a key={sw.name} className="sw sw-link" href={sw.href}>{sw.name}</a>
        ) : (
          <span key={sw.name} className="sw">{sw.name}</span>
        ),
      )}
    </div>
  );
}

export default async function Home() {
  const [s, resources, posts] = await Promise.all([getSettings(), getResources(4), getPosts(3)]);
  const phoneHref = digitsOnly(s.phone) ? `tel:+${digitsOnly(s.phone)}` : undefined;
  const waHref = digitsOnly(s.whatsapp) ? `https://wa.me/${digitsOnly(s.whatsapp)}` : undefined;
  const socials = [
    ["LinkedIn", s.linkedin],
    ["Instagram", s.instagram],
    ["Facebook", s.facebook],
    ["YouTube", s.youtube],
  ].filter(([, url]) => url.trim() !== "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Professionals Wise Hub",
    description:
      "Remote data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for businesses in Canada, the USA and Europe.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com",
    telephone: s.phone || undefined,
    email: s.email || undefined,
    areaServed: ["Canada", "United States", "Europe"],
    knowsAbout: SERVICES.map((x) => x.name).concat(SOFTWARE.map((x) => x.name)),
    sameAs: socials.map(([, url]) => url),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader settings={s} />

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <span className="eyebrow">Remote accounting support · Canada · USA · Europe</span>
              <h1>Clean books, <span>done for you.</span></h1>
              <p>
                Data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for small businesses,
                online sellers and accounting firms. Take the full service or only the part you need.
              </p>
              <div className="actions">
                <a href="#contact" className="btn btn-dark">Get a quote</a>
                <a href="/services" className="btn btn-line">See our services</a>
              </div>
              <div className="chips">
                <span className="chip-label">Remote support for</span>
                <span className="chip">Canada</span>
                <span className="chip">United States</span>
                <span className="chip">Europe</span>
              </div>
            </div>

            <div className="ledger-wrap">
              <div className="ledger" role="img" aria-label="Sample ledger where debits and credits both total 5,120.00">
                <div className="ledger-head"><span>Sample ledger</span><span className="badge">Balanced</span></div>
                <div className="lrow cols"><span>Account</span><span style={{ textAlign: "right" }}>Debit</span><span style={{ textAlign: "right" }}>Credit</span></div>
                <div className="lrow"><span>Cash at bank</span><span className="n">4,800.00</span><span /></div>
                <div className="lrow"><span className="indent">Sales revenue</span><span /><span className="n">4,800.00</span></div>
                <div className="lrow"><span>Office supplies</span><span className="n">320.00</span><span /></div>
                <div className="lrow"><span className="indent">Accounts payable</span><span /><span className="n">320.00</span></div>
                <div className="lrow total"><span>Totals</span><span className="n">5,120.00</span><span className="n">5,120.00</span></div>
              </div>
              <div className="note">
                <b>Every entry balances</b>
                <span>Each transaction we record has a debit and a credit of equal value, and every correction is listed for you.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="software">
          <div className="wrap software-inner">
            <span className="chip-label">Software we work in</span>
            <SoftwareList />
          </div>
        </section>

        <section id="services">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Services</span>
              <h2 className="h2">Four ways we help with your books</h2>
              <p className="lead">Choose one, combine them, or buy only a part. Every job starts with a clear scope and quote.</p>
            </div>
            <div className="grid-cards grid-4">
              {SERVICES.map((svc) => (
                <a className="card service-card" href={`/services/${svc.slug}`} key={svc.slug}>
                  <Icon path={svc.icon} />
                  <h3>{svc.name}</h3>
                  <p>{svc.summary}</p>
                  <span className="more">Learn more</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Who we help</span>
              <h2 className="h2">Built for businesses that need reliable hands</h2>
            </div>
            <div className="grid-cards grid-4">
              {CLIENTS.map((c) => (
                <article className="card" key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <a href={`/services/${c.service}`} style={{ fontWeight: 600 }}>See the service</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="partner" aria-labelledby="partner-title">
          <div className="wrap">
            <div className="partner-card">
              <div className="partner-copy">
                <span className="eyebrow">Our partner</span>
                <h2 id="partner-title">{PARTNER.name}</h2>
                <p>
                  Cloud accounting software for NGOs, property managers and trading companies, from our partner.
                  Look at the core features and choose the module that fits your organisation.
                </p>
                <div className="chips">
                  <span className="chip">NGO accounting</span>
                  <span className="chip">Property management</span>
                  <span className="chip">Trading ERP</span>
                </div>
              </div>
              <div className="partner-actions">
                <a href={PARTNER.pagePath} className="btn btn-dark">See core features</a>
                <a href={PARTNER.site} className="btn btn-line" target="_blank" rel="noopener noreferrer">
                  Visit oneaccountsbysiqbal.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="process">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">How it works</span>
              <h2 className="h2">Four steps from request to handover</h2>
            </div>
            <div className="row" style={{ gap: 24 }}>
              {STEPS.map(([title, text], i) => (
                <div className="step" key={title}>
                  <b>STEP {i + 1}</b>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="study" className="study">
          <div className="wrap">
            <div className="study-copy">
              <span className="eyebrow">Study Hub</span>
              <h2 className="h2">Also: tutoring for university students in Canada and the USA</h2>
              <p className="lead">One-to-one tutoring in accounting, Excel and data courses, plus free notes, worked examples and videos.</p>
              <div className="tags">{TOPICS.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="actions">
                <a href="#contact" className="btn btn-gold">Ask about tutoring</a>
                <a href="/study" className="btn btn-ghost">Browse the study library</a>
              </div>
            </div>
            <div className="library">
              <div className="library-head">Study library</div>
              {resources.length > 0
                ? resources.map((r) => (
                    <a className="lib-item lib-link" href="/study" key={r.id}>
                      <div><small>{kindLabel(r.kind)}</small><span style={{ fontWeight: 600 }}>{r.title}</span></div>
                      <span className="soon">Open</span>
                    </a>
                  ))
                : LIBRARY_PLACEHOLDER.map(([kind, title]) => (
                    <div className="lib-item" key={title}>
                      <div><small>{kind}</small><span style={{ fontWeight: 600 }}>{title}</span></div>
                      <span className="soon">Coming soon</span>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {posts.length > 0 && (
          <section>
            <div className="wrap section stack" style={{ gap: 32 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 12 }}>
                <div className="stack" style={{ maxWidth: 640 }}>
                  <span className="eyebrow">From the blog</span>
                  <h2 className="h2">Latest guides</h2>
                </div>
                <a href="/blog" className="btn btn-line">All articles</a>
              </div>
              <div className="grid-cards">
                {posts.map((p) => (
                  <a className="post-card" href={`/blog/${p.slug}`} key={p.id}>
                    {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" />}
                    <div className="post-body">
                      <span className="kind">{p.category || "Article"}</span>
                      <h3>{p.title}</h3>
                      {p.excerpt && <p>{p.excerpt}</p>}
                      <span className="date">{formatDate(p.published_at)}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="contact">
          <div className="wrap section contact-wrap">
            <div className="contact-info">
              <span className="eyebrow">Get a quote</span>
              <h2 className="h2">Tell us what needs doing</h2>
              <p className="lead" style={{ maxWidth: 480 }}>
                Describe the work, your software and your deadline. We reply with the next step and a quote.
              </p>
              <div className="info-list">
                {s.phone && (
                  <div className="info-row"><span>Phone</span>{phoneHref ? <a className="val mono" href={phoneHref}>{s.phone}</a> : <span className="mono">{s.phone}</span>}</div>
                )}
                {s.whatsapp && (
                  <div className="info-row"><span>WhatsApp</span>{waHref ? <a className="val mono" href={waHref} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a> : <span className="mono">{s.whatsapp}</span>}</div>
                )}
                {s.email && (
                  <div className="info-row"><span>Email</span><a className="val" href={`mailto:${s.email}`}>{s.email}</a></div>
                )}
                {s.hours && (
                  <div className="info-row"><span>Hours</span><span style={{ fontWeight: 600 }}>{s.hours}</span></div>
                )}
                <div className="info-row"><span>Serving</span><span style={{ fontWeight: 600 }}>Canada · United States · Europe</span></div>
                {socials.length > 0 && (
                  <div className="info-row">
                    <span>Follow</span>
                    <span className="socials">
                      {socials.map(([label, url]) => (
                        <a key={label} className="pill" href={url} target="_blank" rel="noopener noreferrer">{label}</a>
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter settings={s} />
    </>
  );
}
