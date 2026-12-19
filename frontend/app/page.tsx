import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FaqGrid, JsonLd } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources, getSiteCounts, getStudentResults, getTutors, resourcePath } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { digitsOnly, getSettings } from "@/lib/settings";
import { PARTNER, PARTNER_HIGHLIGHTS } from "@/lib/partner";
import { ResultsSection } from "@/components/ResultsSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BENEFITS, HOME_FAQS, MATCH_STEPS, PAYMENT_STEPS, REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

export const revalidate = 30;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const STEPS = [
  ["Send your course details", "Course code, task instructions, marking guide and deadline. Never your student password."],
  ["Get a free quote", "We explain how we can help and the price before you pay anything."],
  ["Learn with your guide", "One-to-one online sessions with explanations and similar worked examples."],
  ["Improve and submit", "Feedback on your own draft. You finish it and hand it in."],
];

const DO = ["Explain concepts and methods", "Work through similar examples", "Help you plan and structure", "Give feedback on your draft", "Teach referencing and software skills"];
const DONT = ["Write work for you to submit", "Take classes, quizzes or exams for you", "Ask for your student login", "Promise a grade", "Help avoid plagiarism or proctoring checks"];
const ACCENTS = ["teal", "gold", "blue", "coral", "violet", "teal"];

function Svg({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

export default async function Home() {
  const [s, resources, posts, results, tutors, counts] = await Promise.all([getSettings(), getResources(4), getPosts(3), getStudentResults(12), getTutors(), getSiteCounts()]);
  const waHref = digitsOnly(s.whatsapp) ? `https://wa.me/${digitsOnly(s.whatsapp)}` : undefined;
  const socials = [s.linkedin, s.instagram, s.facebook, s.youtube].filter((u) => u.trim() !== "");

  // Every number is real. Counts that come from the database are shown only when there are at least 3, so the strip never looks empty.
  const stats: [string, string][] = [
    [String(STUDENT_SERVICES.length), "Student services"],
    [String(SUBJECTS.length), "Subject areas"],
    [String(UNIVERSITIES.length), "Universities with course pages"],
    [String(REGIONS.length), "Regions: Canada, USA, Europe"],
  ];
  if (counts.guides >= 3) stats.push([String(counts.guides), "Study guides to read"]);
  if (counts.resources >= 3) stats.push([String(counts.resources), "Free study resources"]);
  if (counts.results >= 3) stats.push([String(counts.results), "Student results shared"]);

  const canada = UNIVERSITIES.filter((u) => u.country === "Canada");
  const usa = UNIVERSITIES.filter((u) => u.country === "United States");
  const popular = ["university-of-toronto", "mcgill-university", "new-york-university"].map((slug) => UNIVERSITIES.find((u) => u.slug === slug)).filter((u): u is (typeof UNIVERSITIES)[number] => !!u);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL, description: "Online assignment guidance, research paper coaching, tutoring and academic consultation for students in Canada, the USA and Europe.", telephone: s.phone || undefined, email: s.email || undefined, areaServed: ["Canada", "United States", "Europe"], knowsAbout: SUBJECTS.map((x) => x.name), sameAs: socials }} />

      {/* First screen: top bar, menu, hero and numbers always fill exactly one screen. */}
      <div className="first-screen">
        <SiteHeader settings={s} />
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <span className="eyebrow">Students in Canada · USA · Europe</span>
              <h1>Online assignment help that <span>teaches you.</span></h1>
              <p>Assignment guidance, research paper coaching, one-to-one tutoring and academic consultation in accounting, finance, statistics, economics, business, Excel, Power BI and SQL.</p>
              <ul className="ticks">
                <li>{SUBJECTS.length} subject areas</li>
                <li>{UNIVERSITIES.length} universities covered</li>
                <li>Price agreed before you pay</li>
                <li>Your work stays your own</li>
              </ul>
              <div className="actions">
                <a href="#contact" className="btn btn-dark">Get my free quote</a>
                {waHref ? <a href={waHref} className="btn btn-line" target="_blank" rel="noopener noreferrer">WhatsApp us</a> : <a href="#services" className="btn btn-line">See how we help</a>}
              </div>
            </div>
            <div className="hero-side">
              <img className="illus hero-illus" src="/illustrations/hero-tutoring.svg" width={560} height={320} alt="A tutor and a student in an online session beside a rising bar chart and an open book" />
              <div className="pop">
                <div className="pop-head"><span>Popular course help</span><a href="/universities">All {UNIVERSITIES.length} universities</a></div>
                {popular.map((u) => (
                  <a className="pop-item" href={`/universities/${u.slug}`} key={u.slug}>
                    <div><small>{u.short} · {u.courses[0].code}</small><span>{u.courses[0].title}</span></div>
                    <i aria-hidden="true">View</i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="stats-band" aria-label="Our student support at a glance">
          <div className="wrap stats">
            {stats.map(([n, label]) => (
              <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
            ))}
          </div>
        </section>
      </div>

      <main>
        <ResultsSection results={results} />

        <section id="services" className="sec sec-white">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">What we do</span><h2 className="h2">Student services: assignment, paper and exam guidance</h2></div>
              <a className="sec-link" href="/services">All services</a>
            </div>
            <div className="svc-grid">
              {STUDENT_SERVICES.map((x, i) => (
                <a className={`svc ac-${ACCENTS[i % ACCENTS.length]}`} href={`/services/${x.slug}`} key={x.slug}>
                  <span className="svc-icon"><Svg d={x.icon} /></span>
                  <div><h3>{x.name}</h3><p>{x.summary}</p></div>
                  <span className="more">Learn more</span>
                </a>
              ))}
            </div>
            <div className="benefit-row" aria-label="Included with every request">
              <b>Included with every request</b>
              {BENEFITS.slice(0, 4).map((x) => <a key={x.title} href={x.href}>{x.title}</a>)}
            </div>
          </div>
        </section>

        <section id="find" className="sec sec-mist">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">Find your course</span><h2 className="h2">Pick your subject or your university</h2></div>
              <p className="sec-note">Independent service. Not affiliated with or endorsed by any university.</p>
            </div>
            <div className="find-grid">
              <div className="panel-card">
                <h3>Subjects we teach</h3>
                <div className="chip-cloud">
                  {SUBJECTS.map((x, i) => <a className={`chip-link ac-${ACCENTS[i % ACCENTS.length]}`} key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}
                </div>
                <a className="more" href="/subjects">Browse all subjects</a>
              </div>
              <div className="panel-card">
                <h3>Universities we support</h3>
                <div className="uni-group"><span className="kind">Canada · {canada.length}</span><div className="chip-cloud sm">{canada.map((u) => <a className="chip-link ac-teal" key={u.slug} href={`/universities/${u.slug}`} title={u.name}>{u.short}</a>)}</div></div>
                <div className="uni-group"><span className="kind">United States · {usa.length}</span><div className="chip-cloud sm">{usa.map((u) => <a className="chip-link ac-blue" key={u.slug} href={`/universities/${u.slug}`} title={u.name}>{u.short}</a>)}</div></div>
                <a className="more" href="/universities">See every course and university</a>
              </div>
            </div>
          </div>
        </section>

        <section id="payment" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">How it works</span><h2 className="h2">From first message to finished work, in 4 steps</h2></div>
              <a className="sec-link" href="/pricing">See pricing</a>
            </div>
            <div className="how-grid">
              <ol className="stepper">
                {STEPS.map(([title, text], i) => (
                  <li key={title}><span className="num">{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ol>
              <div className="pay-card">
                <div className="pay-top">
                  <img className="illus" src="/illustrations/payment.svg" width={420} height={300} alt="A written quote, a payment card and a receipt with a check mark" loading="lazy" />
                  <div><span className="eyebrow">Payment</span><h3>How payment works</h3><p>You always know what you are paying for before you pay.</p></div>
                </div>
                <ul className="pay-list">
                  {PAYMENT_STEPS.map((x) => <li key={x.title}><b>{x.title}.</b> {x.text}</li>)}
                </ul>
                <div className="actions" style={{ paddingTop: 0 }}>
                  <a href="#contact" className="btn btn-dark btn-sm">Get my free quote</a>
                  <a href="/pricing" className="btn btn-line btn-sm">See pricing</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tutors" className="sec sec-white">
          <div className="wrap guide-grid">
            <div className="stack" style={{ gap: 14 }}>
              <span className="eyebrow">Your guide</span>
              <h2 className="h2">Who teaches you</h2>
              <p className="lead">Sessions are one-to-one and online. Here is how we match you with the right guide.</p>
              <ol className="match">
                {MATCH_STEPS.map((x, i) => <li key={x.title}><span className="num">{i + 1}</span><div><b>{x.title}.</b> {x.text}</div></li>)}
              </ol>
            </div>
            {tutors.length > 0 ? (
              <div className="tutor-list">
                {tutors.slice(0, 3).map((t) => (
                  <article className="tutor-card" key={t.id}>
                    <div className="tutor-head">
                      {t.photo_url ? <img src={t.photo_url} alt={t.name} width={64} height={64} loading="lazy" /> : <span className="avatar" aria-hidden="true">{t.name.trim().charAt(0).toUpperCase()}</span>}
                      <div><h3>{t.name}</h3>{t.role && <span className="kind">{t.role}</span>}</div>
                    </div>
                    {t.subjects && <p><b>Teaches:</b> {t.subjects}</p>}
                    {t.bio && <p>{t.bio}</p>}
                  </article>
                ))}
              </div>
            ) : (
              <img className="illus" src="/illustrations/matching.svg" width={420} height={300} alt="A student and a guide connected through a course outline" loading="lazy" />
            )}
          </div>
        </section>

        <section id="safety" className="sec sec-mint">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">Honest help</span><h2 className="h2">Getting online academic help safely</h2></div>
              <a className="sec-link" href="/safe-online-help">Safe-help checklist</a>
            </div>
            <div className="safe-grid">
              <img className="illus safe-illus" src="/illustrations/integrity.svg" width={420} height={300} alt="A shield with a check mark between a notebook and a draft" loading="lazy" />
              <div className="stack" style={{ gap: 14 }}>
                <p className="lead">It is safe when the help is teaching and feedback and the submitted work is yours. Using someone else to write work or sit tests breaks the rules of almost every university and can lead to a failed course or expulsion. <a href="/academic-integrity">Read our academic integrity policy.</a></p>
                <div className="do-dont">
                  <article className="do"><h3>What we do</h3><ul>{DO.map((x) => <li key={x}>{x}</li>)}</ul></article>
                  <article className="dont"><h3>What we do not do</h3><ul>{DONT.map((x) => <li key={x}>{x}</li>)}</ul></article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="study" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">Study Hub</span><h2 className="h2">Free study material and guides</h2></div>
              <div className="actions" style={{ padding: 0 }}>
                <a href="/study" className="btn btn-gold btn-sm">Browse the study library</a>
                <a href="/blog" className="btn btn-line btn-sm">Read study guides</a>
              </div>
            </div>
            <div className="study-grid">
              <div className="panel-card">
                <h3>Study library</h3>
                {resources.length > 0 ? resources.map((r) => (
                  <a className="row-link" href={resourcePath(r)} key={r.id}>
                    <div><small>{kindLabel(r.kind)}</small><span>{r.title}</span></div><i aria-hidden="true">Open</i>
                  </a>
                )) : <p className="muted">New material is being added.</p>}
              </div>
              <div className="panel-card">
                <h3>Latest study guides</h3>
                {posts.length > 0 ? posts.map((p) => (
                  <a className="row-link" href={`/blog/${p.slug}`} key={p.id}>
                    <div><small>{p.category || "Article"} · {formatDate(p.published_at)}</small><span>{p.title}</span></div><i aria-hidden="true">Read</i>
                  </a>
                )) : <p className="muted">New guides are on the way.</p>}
              </div>
              <img className="illus study-illus" src="/illustrations/study-hub.svg" width={420} height={300} alt="Stacked books, a video lesson and a PDF note from the free study library" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="sec sec-white software-sec" aria-label="Accounting software for businesses">
          <div className="wrap">
            <div className="oa-card">
              <div className="oa-copy">
                <div className="oa-top">
                  <span className="oa-logo"><img src={PARTNER.logo} width={176} height={43} alt="OneAccounts by Siqbal logo" loading="lazy" /></span>
                  <span className="oa-tag">Software by our team · for businesses</span>
                </div>
                <h2>Cloud accounting software for NGOs, property managers and trading businesses</h2>
                <ul className="oa-points">{PARTNER_HIGHLIGHTS.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="actions" style={{ paddingTop: 4 }}>
                  <a className="btn btn-gold btn-sm" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">Start free trial</a>
                  <a className="btn btn-ghost btn-sm" href={PARTNER.pagePath}>Learn more</a>
                </div>
                <p className="oa-note">A separate product from our student tutoring.</p>
              </div>
              <img className="oa-shot" src={PARTNER.preview} width={560} height={340} alt="Illustration of a cloud ledger where a figure opens to the document behind it" loading="lazy" />
            </div>
          </div>
        </section>

        <section id="faq" className="sec sec-mist">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">Questions</span><h2 className="h2">Frequently asked questions</h2></div>
              <a className="btn btn-dark btn-sm" href="#contact">Ask us your own</a>
            </div>
            <div className="quick"><b>Quick answer</b><p>We tutor and give feedback so you can finish your own work. We do not write submitted work or take classes or exams. Every request gets a free quote first.</p></div>
            <FaqGrid faqs={HOME_FAQS} />
          </div>
        </section>

        <section id="contact" className="sec sec-contact">
          <div className="wrap contact-wrap">
            <div className="contact-info">
              <span className="eyebrow">Free quote</span>
              <h2 className="h2">Get a free quote for your course</h2>
              <p className="lead">Send your course, task and deadline. We reply with the next step and a price.</p>
              <div className="info-list">
                {s.phone && <div className="info-row"><span>Call us</span><a className="val mono" href={`tel:+${digitsOnly(s.phone)}`}>{s.phone}</a></div>}
                {waHref && <div className="info-row"><span>Text us</span><a className="val mono" href={waHref} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a></div>}
                {s.email && <div className="info-row"><span>Email us</span><a className="val" href={`mailto:${s.email}`}>{s.email}</a></div>}
                {s.hours && <div className="info-row"><span>Open hours</span><span style={{ fontWeight: 600 }}>{s.hours}</span></div>}
              </div>
              <div className="chips">{[["Pricing", "/pricing"], ["Study Hub", "/study"], ["Blog", "/blog"], ["Subjects", "/subjects"], ["Universities", "/universities"], ["For business", "/business"]].map(([n, h]) => <a className="tag-link" key={h} href={h}>{n}</a>)}</div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter settings={s} />
    </>
  );
}
