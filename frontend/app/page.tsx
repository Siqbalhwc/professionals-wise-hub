import ContactForm from "@/components/ContactForm";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { PARTNER } from "@/lib/partner";
import { digitsOnly, getSettings } from "@/lib/settings";

export const revalidate = 30;

const SERVICES = [
  {
    title: "Bookkeeping",
    text: "Transactions categorised, bank and card accounts reconciled, books ready for month-end.",
    typical: "Three months of unreconciled statements.",
    icon: <path d="M8 8h8M8 12h8M8 16h5M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />,
  },
  {
    title: "Excel support and query fixes",
    text: "Formulas, lookups, pivots and Power Query repaired and explained so they keep working.",
    typical: "A lookup returning #N/A, or a pivot that will not refresh.",
    icon: <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M3 15h18M9 4v16M15 4v16" />,
  },
  {
    title: "Power BI queries and reports",
    text: "Data model, DAX and refresh problems traced to the cause and fixed.",
    typical: "A measure that shows blanks, or a scheduled refresh that fails.",
    icon: <path d="M5 20V11M12 20V4M19 20v-6" strokeWidth="2.4" />,
  },
  {
    title: "Short-term financial data entry",
    text: "Invoices, receipts and statements keyed in accurately for a fixed period or a one-off backlog.",
    typical: "A month of invoices to enter before an audit.",
    icon: <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />,
  },
  {
    title: "Database issue fixes",
    text: "SQL queries, duplicate or missing records and broken imports investigated and corrected.",
    typical: "A report query that takes minutes or returns doubled rows.",
    icon: <path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />,
  },
];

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
  ["Send the problem", "Describe it by form or phone. Attach a sample file with sensitive details removed."],
  ["Agree the scope", "You receive a clear scope, timeline and price before any work begins."],
  ["Work and handover", "The fix is delivered with notes on what changed and why."],
  ["Follow-up", "Questions after delivery are answered, so the fix keeps working."],
];

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <div className="icon">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B6E75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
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
      "Remote bookkeeping, Excel, Power BI and database support for businesses, plus tutoring for university students.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com",
    telephone: s.phone || undefined,
    email: s.email || undefined,
    areaServed: ["Canada", "United States", "Europe"],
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
              <span className="eyebrow">Accounting support · Data fixes · University tutoring</span>
              <h1>Clean books. <span>Clear data.</span> Confident students.</h1>
              <p>
                Remote bookkeeping, Excel, Power BI and database support for businesses in Canada, the USA and Europe,
                plus one-to-one tutoring and study material for university students in Canada and the USA.
              </p>
              <div className="actions">
                <a href="#contact" className="btn btn-dark">Book a consultation</a>
                <a href="/study" className="btn btn-line">Explore the Study Hub</a>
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
                <b>Study note</b>
                <span>Assets and expenses increase with a debit. Liabilities, equity and revenue increase with a credit.</span>
              </div>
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

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <h2 className="h2" style={{ maxWidth: 720 }}>Two desks, one hub</h2>
            <div className="row" style={{ gap: 24 }}>
              <div className="desk desk-biz">
                <span className="eyebrow">For businesses</span>
                <h3>Bookkeeping, spreadsheets, reports and databases, fixed remotely</h3>
                <p>For owners, finance teams and freelancers in Canada, the USA and Europe who need a problem solved or a backlog cleared.</p>
                <a href="#services">See business services</a>
              </div>
              <div className="desk desk-stu">
                <span className="eyebrow">For students</span>
                <h3>Tutoring and study material for university students</h3>
                <p>For students living and studying in Canada and the USA who want a teacher to explain the course, and notes to revise from.</p>
                <a href="/study">Open the Study Hub</a>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Business services</span>
              <h2 className="h2">Send the problem as it is</h2>
              <p className="lead">We scope it, fix it and hand it back with notes on what changed.</p>
            </div>
            <div className="row">
              {SERVICES.map((svc) => (
                <article className="card" key={svc.title}>
                  <Icon>{svc.icon}</Icon>
                  <h3>{svc.title}</h3>
                  <p>{svc.text}</p>
                  <p className="typical"><b>Typical request</b><br />{svc.typical}</p>
                </article>
              ))}
              <article className="card card-help">
                <Icon><path d="M4 5h16v11H10l-6 4z" /></Icon>
                <h3>Something else?</h3>
                <p>If it involves financial data and a deadline, describe it and we will tell you whether we can help.</p>
                <a href="#contact">Describe your problem</a>
              </article>
            </div>
          </div>
        </section>

        <section id="study" className="study">
          <div className="wrap">
            <div className="study-copy">
              <span className="eyebrow">Study Hub</span>
              <h2 className="h2">Tutoring and study material for university students in Canada and the USA</h2>
              <p className="lead">One-to-one tutoring in your university courses, plus notes, worked examples and videos to study at your own pace.</p>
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

        <section id="process" className="process">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">How an engagement works</span>
              <h2 className="h2">Four steps from problem to handover</h2>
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

        <section id="contact">
          <div className="wrap section contact-wrap">
            <div className="contact-info">
              <span className="eyebrow">Contact</span>
              <h2 className="h2">Tell us what needs fixing</h2>
              <p className="lead" style={{ maxWidth: 480 }}>Business problem or course question, send the details and we will reply with the next step.</p>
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
