import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FaqList, JsonLd } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { digitsOnly, getSettings } from "@/lib/settings";
import { SERVICES } from "@/lib/services";
import { PARTNER, PARTNER_FACTS, PARTNER_MODULES, PARTNER_NOTE, PARTNER_PLANS } from "@/lib/partner";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BENEFITS, CATCH_UP, HOME_FAQS, PRICING_ROWS, REGIONS, SAFE_STEPS, STUDENT_SERVICES, SUBJECTS, TOOLS_TABLE, UNIVERSITIES } from "@/lib/study";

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
  const [s, resources, posts] = await Promise.all([getSettings(), getResources(4), getPosts(3)]);
  const waHref = digitsOnly(s.whatsapp) ? `https://wa.me/${digitsOnly(s.whatsapp)}` : undefined;
  const socials = [s.linkedin, s.instagram, s.facebook, s.youtube].filter((u) => u.trim() !== "");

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

        <section id="software" className="software-band">
          <div className="wrap section stack" style={{ gap: 28 }}>
            <div className="stack" style={{ maxWidth: 780 }}>
              <span className="eyebrow">Accounting software for your business</span>
              <h2 className="h2">OneAccounts: cloud accounting software for NGOs, property managers and traders</h2>
              <p className="lead">{PARTNER.tagline} One cloud ledger where every figure opens to the document behind it. Built and run by the owner of Professionals Wise Hub.</p>
            </div>
            <div className="grid-cards">
              {PARTNER_MODULES.slice(0, 3).map((m) => (
                <article className="card" key={m.title}><h3>{m.title}</h3><ul className="check-list">{m.points.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul></article>
              ))}
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Plan</th><th>Price per month</th><th>Billed</th></tr></thead>
                <tbody>{PARTNER_PLANS.map((x) => <tr key={x.name}><td><b>{x.name}</b></td><td>Rs {x.price.toLocaleString("en-US")}</td><td>{x.unit}</td></tr>)}</tbody>
              </table>
            </div>
            <ul className="ticks">{PARTNER_FACTS.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="hint">{PARTNER_NOTE}</p>
            <div className="actions">
              <a className="btn btn-dark" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">Start a free trial</a>
              <a className="btn btn-line" href={PARTNER.pagePath}>See all features</a>
              <a className="btn btn-line" href={PARTNER.site} target="_blank" rel="noopener noreferrer">Visit oneaccountsbysiqbal.com</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 28 }}>
            <h2 className="h2">Our student support at a glance</h2>
            <div className="stats">
              <div className="stat"><b>{STUDENT_SERVICES.length}</b><span>Student services</span></div>
              <div className="stat"><b>{SUBJECTS.length}</b><span>Subject areas</span></div>
              <div className="stat"><b>{UNIVERSITIES.length}</b><span>Universities with course pages</span></div>
              <div className="stat"><b>{REGIONS.length}</b><span>Regions: Canada, USA, Europe</span></div>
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

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 24, maxWidth: 900 }}>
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

        <section>
          <div className="wrap section stack" style={{ gap: 36, maxWidth: 960 }}>
            <h2 className="h2">Getting online academic help safely</h2>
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
            <div className="library">
              <div className="library-head">Study library</div>
              {resources.length > 0 ? resources.map((r) => (
                <a className="lib-item lib-link" href="/study" key={r.id}>
                  <div><small>{kindLabel(r.kind)}</small><span style={{ fontWeight: 600 }}>{r.title}</span></div>
                  <span className="soon">Open</span>
                </a>
              )) : <div className="lib-item"><div><span style={{ fontWeight: 600 }}>New material is being added.</span></div></div>}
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
