import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FaqList, JsonLd } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources, getSiteCounts, getStudentResults, getTutors, resourcePath } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { digitsOnly, getSettings } from "@/lib/settings";
import { SERVICES } from "@/lib/services";
import { PARTNER } from "@/lib/partner";
import { ResultsSection } from "@/components/ResultsSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BENEFITS, CATCH_UP, HOME_FAQS, MATCH_STEPS, PAYMENT_STEPS, PRICING_ROWS, REGIONS, SAFE_STEPS, STUDENT_SERVICES, SUBJECTS, TOOLS_TABLE, UNIVERSITIES } from "@/lib/study";

export const revalidate = 30;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const STEPS = [
  ["Send your course details", "Course code, task instructions, marking guide and deadline. Never send your student password."],
  ["Get a free quote", "We explain how we can help and the price before you pay anything."],
  ["Learn with your guide", "One-to-one online sessions with explanations and similar worked examples."],
  ["Improve and submit", "Feedback on your own draft. You finish it and hand it in."],
];

const PLANS = [
  ["Single session", "One topic or one question you are stuck on."],
  ["Assignment or paper guidance", "Planning, explanation and draft feedback for one task."],
  ["Exam preparation", "A revision plan and practice sessions before a midterm or final."],
  ["Term support", "Regular weekly tutoring through the semester."],
];

const DO = ["Explain concepts and methods", "Work through similar examples", "Help you plan and structure", "Give feedback on your draft", "Teach referencing and software skills"];
const DONT = ["Write work for you to submit", "Take classes, quizzes or exams for you", "Ask for your student login", "Promise a grade", "Help avoid plagiarism or proctoring checks"];

export default async function Home() {
  const [s, resources, posts, results, tutors, counts] = await Promise.all([getSettings(), getResources(4), getPosts(3), getStudentResults(12), getTutors(), getSiteCounts()]);
  const waHref = digitsOnly(s.whatsapp) ? `https://wa.me/${digitsOnly(s.whatsapp)}` : undefined;
  const socials = [s.linkedin, s.instagram, s.facebook, s.youtube].filter((u) => u.trim() !== "");

  // Every number below is real: counts of what exists on this site. Items from the database appear only when there is at least one.
  const stats: [number, string][] = [
    [STUDENT_SERVICES.length, "Student services"],
    [SUBJECTS.length, "Subject areas"],
    [UNIVERSITIES.length, "Universities with course pages"],
  ];
  if (counts.resources > 0) stats.push([counts.resources, "Free study resources"]);
  if (counts.guides > 0) stats.push([counts.guides, "Study guides to read"]);
  if (counts.results > 0) stats.push([counts.results, "Student results shared"]);
  if (stats.length === 3) stats.push([REGIONS.length, "Regions: Canada, USA, Europe"]);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL, description: "Online assignment guidance, research paper coaching, tutoring and academic consultation for students in Canada, the USA and Europe.", telephone: s.phone || undefined, email: s.email || undefined, areaServed: ["Canada", "United States", "Europe"], knowsAbout: SUBJECTS.map((x) => x.name), sameAs: socials }} />
      <SiteHeader settings={s} />
      <main>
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
            <div className="ledger-wrap">
              <img className="illus hero-illus" src="/illustrations/hero-tutoring.svg" width={560} height={320} alt="A tutor and a student in an online session beside a rising bar chart and an open book" />
              <div className="library light">
                <div className="library-head">Popular course help</div>
                {UNIVERSITIES.filter((u) => ["mcgill-university", "university-of-toronto", "uc-berkeley", "new-york-university"].includes(u.slug)).map((u) => (
                  <a className="lib-item lib-link" href={`/universities/${u.slug}`} key={u.slug}>
                    <div><small>{u.short} · {u.courses[0].code}</small><span style={{ fontWeight: 600 }}>{u.courses[0].title}</span></div>
                    <span className="soon">View</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="stats-band" aria-label="Our student support at a glance">
          <div className="wrap">
            <div className="stats">
              {stats.map(([n, label]) => (
                <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <ResultsSection results={results} />

        <section id="services" className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 760 }}>
              <h2 className="h2">Student services: assignment, paper and exam guidance</h2>
              <p className="lead">Six ways we help you learn and finish your own work.</p>
            </div>
            <div className="grid-cards">
              {STUDENT_SERVICES.map((x) => (
                <a className="card service-card" href={`/services/${x.slug}`} key={x.slug}><h3>{x.name}</h3><p>{x.summary}</p><span className="more">Learn more</span></a>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <h2 className="h2">What you get with our online assignment help</h2>
            <div className="grid-cards">
              {BENEFITS.map((x) => (
                <article className="card" key={x.title}><h3>{x.title}</h3><p>{x.text}</p><a href={x.href} className="btn btn-line" style={{ alignSelf: "flex-start" }}>{x.cta}</a></article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="wrap section stack" style={{ gap: 28 }}>
            <div className="stack" style={{ maxWidth: 760 }}>
              <h2 className="h2">How much does online assignment help and tutoring cost?</h2>
              <p className="lead">There is no fixed price list. The price depends on your level, subject, amount of material and deadline. You get a free written quote before you pay.</p>
              <h3 className="card-h">Tutoring and guidance by academic level</h3>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Level and course type</th><th>Example courses</th><th>Typical help</th><th>Price basis</th><th>Quote</th></tr></thead>
                <tbody>
                  {PRICING_ROWS.map((r) => (
                    <tr key={r.level}><td><b>{r.level}</b></td><td>{r.example}</td><td>{r.help}</td><td>{r.basis}</td><td><a href="#contact" style={{ fontWeight: 600 }}>Free quote</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="payment" className="payment">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="split">
              <div className="stack" style={{ gap: 16, maxWidth: 620 }}>
                <span className="eyebrow">Payment</span>
                <h2 className="h2">How payment works</h2>
                <p className="lead">You always know what you are paying for before you pay. No hidden steps.</p>
                <div className="actions"><a href="#contact" className="btn btn-dark">Get my free quote</a></div>
              </div>
              <img className="illus" src="/illustrations/payment.svg" width={420} height={300} alt="A written quote, a payment card and a receipt with a check mark" loading="lazy" />
            </div>
            <div className="grid-cards grid-4">
              {PAYMENT_STEPS.map((x, i) => (
                <article className="step" key={x.title}><b>STEP {i + 1}</b><h3>{x.title}</h3><p>{x.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section split">
            <div className="stack" style={{ gap: 24, maxWidth: 620 }}>
              <h2 className="h2">Can I get online help with my assignment?</h2>
              <p className="lead">Yes. Online help means a tutor explains the task and the method, and you complete your own work. This is how students learn the material and still hand in work that is theirs.</p>
              <h3 className="card-h">What is included in our assignment help</h3>
              <ul className="check-list">
                <li>Breaking down the question and marking guide</li>
                <li>A plan to your deadline</li>
                <li>Worked examples similar to your task</li>
                <li>Feedback on your own draft</li>
              </ul>
            </div>
            <img className="illus" src="/illustrations/guidance.svg" width={420} height={300} alt="A checklist that breaks an assignment into clear steps" loading="lazy" />
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 760 }}>
              <h2 className="h2">Online tutoring and assignment help: subjects we cover</h2>
            </div>
            <div className="grid-cards">
              {SUBJECTS.map((x) => (
                <a className="card service-card" href={`/subjects/${x.slug}`} key={x.slug}><h3>{x.name}</h3><p>{x.topics.join(", ")}</p><span className="more">{x.name} help</span></a>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 760 }}>
              <h2 className="h2">Course help for leading Canadian and US universities</h2>
              <p className="lead">Independent service. Not affiliated with or endorsed by any university.</p>
            </div>
            <div className="grid-cards">
              {UNIVERSITIES.map((u) => (
                <a className="card service-card" href={`/universities/${u.slug}`} key={u.slug}>
                  <span className="kind">{u.country}</span><h3>{u.name}</h3><p>{u.courses.map((k) => k.code).join(" · ")}</p><span className="more">See courses</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="process">
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack"><h2 className="h2">How it works: get assignment help in 4 steps</h2></div>
            <div className="row" style={{ gap: 24 }}>
              {[["Share course details", "Course code, task instructions, marking guide and deadline. Never your student password."], ["Get matched and quoted", "We explain how we can help and the price before you pay."], ["Learn with your guide", "One-to-one online sessions with explanations and similar worked examples."], ["Improve and submit", "Feedback on your own draft. You finish it and hand it in."]].map(([title, text], i) => (
                <div className="step" key={title}><b>STEP {i + 1}</b><h3>{title}</h3><p>{text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="tutors">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="split">
              <div className="stack" style={{ gap: 16, maxWidth: 620 }}>
                <span className="eyebrow">Your guide</span>
                <h2 className="h2">Who teaches you</h2>
                <p className="lead">Sessions are one-to-one and online. Here is how we match you with the right guide.</p>
                <ol className="numbered">
                  {MATCH_STEPS.map((x) => <li key={x.title}><b>{x.title}.</b> {x.text}</li>)}
                </ol>
              </div>
              <img className="illus" src="/illustrations/matching.svg" width={420} height={300} alt="A student and a guide connected through a course outline" loading="lazy" />
            </div>
            {tutors.length > 0 && (
              <div className="grid-cards">
                {tutors.map((t) => (
                  <article className="card tutor-card" key={t.id}>
                    <div className="tutor-head">
                      {t.photo_url ? <img src={t.photo_url} alt={t.name} width={72} height={72} loading="lazy" /> : <span className="avatar" aria-hidden="true">{t.name.trim().charAt(0).toUpperCase()}</span>}
                      <div><h3>{t.name}</h3>{t.role && <span className="kind">{t.role}</span>}</div>
                    </div>
                    {t.subjects && <p><b>Teaches:</b> {t.subjects}</p>}
                    {t.bio && <p>{t.bio}</p>}
                    {t.credentials && <ul className="check-list">{t.credentials.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => <li key={l}>{l}</li>)}</ul>}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 36, maxWidth: 960 }}>
            <div className="split split-tight">
              <h2 className="h2">Getting online academic help safely</h2>
              <img className="illus illus-sm" src="/illustrations/integrity.svg" width={420} height={300} alt="A shield with a check mark between a notebook and a draft" loading="lazy" />
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <h3 className="card-h">Is it safe to get help with my coursework?</h3>
              <p className="lead">It is safe when the help is teaching and feedback and the submitted work is yours. Using someone else to write work or sit tests breaks the rules of almost every university and can lead to a failed course or expulsion. <a href="/academic-integrity">Read our academic integrity policy.</a></p>
            </div>
            <div className="row" style={{ gap: 24 }}>
              <article className="card"><h3>What we do</h3><ul className="check-list">{["Explain concepts and methods", "Work through similar examples", "Help you plan and structure", "Give feedback on your draft", "Teach referencing and software skills"].map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="card"><h3>What we do not do</h3><ul className="check-list">{["Write work for you to submit", "Take classes, quizzes or exams for you", "Ask for your student login", "Promise a grade", "Help avoid plagiarism or proctoring checks"].map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <h3 className="card-h">Tools and skills we help you learn</h3>
              <div className="table-wrap"><table><thead><tr><th>Tool or skill</th><th>What we help you learn</th></tr></thead><tbody>{TOOLS_TABLE.map((t) => <tr key={t.tool}><td><b>{t.tool}</b></td><td>{t.help}</td></tr>)}</tbody></table></div>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <h3 className="card-h">How to choose a tutoring service safely</h3>
              <ol className="numbered">{SAFE_STEPS.map((x) => <li key={x}>{x}</li>)}</ol>
            </div>
            <div className="stack" style={{ gap: 16 }}>
              <h3 className="card-h">Behind this term? Our 72-hour catch-up plan</h3>
              <div className="row" style={{ gap: 24 }}>{CATCH_UP.map((x) => <div className="step" key={x.when}><b>{x.when.toUpperCase()}</b><p>{x.what}</p></div>)}</div>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <h3 className="card-h">Universities we support</h3>
              <div className="tags-light">{UNIVERSITIES.map((u) => <a className="tag-link" key={u.slug} href={`/universities/${u.slug}`}>{u.name}</a>)}</div>
              <a href="/universities" className="btn btn-dark" style={{ alignSelf: "flex-start" }}>Find your university</a>
            </div>
            <p className="last-reviewed">Last reviewed: December 2026</p>
          </div>
        </section>

        <section id="study" className="study">
          <div className="wrap">
            <div className="study-copy">
              <span className="eyebrow">Study Hub</span>
              <h2 className="h2">Free study material</h2>
              <p className="lead">Notes, worked examples and videos to read and learn online.</p>
              <div className="actions">
                <a href="/study" className="btn btn-gold">Browse the study library</a>
                <a href="/blog" className="btn btn-ghost">Read study guides</a>
              </div>
            </div>
            <div className="study-side">
              <div className="library">
                <div className="library-head">Study library</div>
                {resources.length > 0 ? resources.map((r) => (
                  <a className="lib-item lib-link" href={resourcePath(r)} key={r.id}>
                    <div><small>{kindLabel(r.kind)}</small><span style={{ fontWeight: 600 }}>{r.title}</span></div>
                    <span className="soon">Open</span>
                  </a>
                )) : <div className="lib-item"><div><span style={{ fontWeight: 600 }}>New material is being added.</span></div></div>}
              </div>
              <img className="illus" src="/illustrations/study-hub.svg" width={420} height={300} alt="Stacked books, a video lesson and a PDF note from the free study library" loading="lazy" />
            </div>
          </div>
        </section>

        {posts.length > 0 && (
          <section>
            <div className="wrap section stack" style={{ gap: 32 }}>
              <h2 className="h2">Latest study guides</h2>
              <div className="grid-cards">
                {posts.map((p) => (
                  <a className="post-card" href={`/blog/${p.slug}`} key={p.id}>
                    {p.cover_url && <img src={p.cover_url} alt="" loading="lazy" />}
                    <div className="post-body"><span className="kind">{p.category || "Article"}</span><h3>{p.title}</h3>{p.excerpt && <p>{p.excerpt}</p>}<span className="date">{formatDate(p.published_at)}</span></div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="software-mini" aria-label="Accounting software for businesses">
          <div className="wrap">
            <div className="mini-card">
              <img src={PARTNER.logo} width={208} height={51} alt="OneAccounts by Siqbal logo" loading="lazy" />
              <p>{PARTNER.blurb}</p>
              <div className="actions" style={{ paddingTop: 0 }}>
                <a className="btn btn-line btn-sm" href={PARTNER.pagePath}>Learn more</a>
                <a className="btn btn-dark btn-sm" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">Free trial</a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap section stack" style={{ gap: 28, maxWidth: 860 }}>
            <h2 className="h2">Frequently asked questions about our assignment help and tutoring</h2>
            <div className="quick"><b>Quick answer</b><p>We tutor and give feedback so you can finish your own work. We do not write submitted work or take classes or exams. Every request gets a free quote first.</p></div>
            <FaqList faqs={HOME_FAQS} />
          </div>
        </section>

        <section id="contact" className="desks">
          <div className="wrap section contact-wrap">
            <div className="contact-info">
              <h2 className="h2">Get a free quote for your course</h2>
              <p className="lead" style={{ maxWidth: 480 }}>Send your course, task and deadline. We reply with the next step and a price.</p>
              <div className="info-list">
                {s.phone && <div className="info-row"><span>Call us</span><a className="val mono" href={`tel:+${digitsOnly(s.phone)}`}>{s.phone}</a></div>}
                {waHref && <div className="info-row"><span>Text us</span><a className="val mono" href={waHref} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a></div>}
                {s.email && <div className="info-row"><span>Email us</span><a className="val" href={`mailto:${s.email}`}>{s.email}</a></div>}
                {s.hours && <div className="info-row"><span>Open hours</span><span style={{ fontWeight: 600 }}>{s.hours}</span></div>}
              </div>
              <div className="chips">{[["Study Hub", "/study"], ["Blog", "/blog"], ["Subjects", "/subjects"], ["Universities", "/universities"], ["For business", "/business"]].map(([n, h]) => <a className="tag-link" key={h} href={h}>{n}</a>)}</div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter settings={s} />
    </>
  );
}
