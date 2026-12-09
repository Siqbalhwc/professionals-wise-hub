import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FaqList, JsonLd } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { digitsOnly, getSettings } from "@/lib/settings";
import { SERVICES } from "@/lib/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { HOME_FAQS, REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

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
              <div className="actions">
                <a href="#contact" className="btn btn-dark">Get a free quote</a>
                {waHref ? <a href={waHref} className="btn btn-line" target="_blank" rel="noopener noreferrer">WhatsApp us</a> : <a href="#services" className="btn btn-line">See how we help</a>}
              </div>
              <ul className="ticks">
                <li>One-to-one and online</li>
                <li>Price agreed before you pay</li>
                <li>Your work stays your own</li>
              </ul>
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
          <div className="wrap section stack" style={{ gap: 40 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Student services</span>
              <h2 className="h2">Assignment, paper and exam guidance</h2>
            </div>
            <div className="grid-cards">
              {STUDENT_SERVICES.map((x) => (
                <a className="card service-card" href={`/services/${x.slug}`} key={x.slug}>
                  <h3>{x.name}</h3><p>{x.summary}</p><span className="more">Learn more</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Subjects</span>
              <h2 className="h2">Subjects we tutor</h2>
            </div>
            <div className="grid-cards">
              {SUBJECTS.map((x) => (
                <a className="card service-card" href={`/subjects/${x.slug}`} key={x.slug}>
                  <h3>{x.name}</h3><p>{x.topics.slice(0, 3).join(", ")}</p><span className="more">{x.name} help</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Universities and courses</span>
              <h2 className="h2">Course support for leading Canadian and US universities</h2>
              <p className="lead">We are an independent service, not affiliated with or endorsed by these universities.</p>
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
            <div className="stack"><span className="eyebrow">How it works</span><h2 className="h2">Four steps to getting unstuck</h2></div>
            <div className="row" style={{ gap: 24 }}>
              {STEPS.map(([title, text], i) => (
                <div className="step" key={title}><b>STEP {i + 1}</b><h3>{title}</h3><p>{text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Pricing</span>
              <h2 className="h2">A clear price before you start</h2>
              <p className="lead">The price depends on your level, subject, amount of material and deadline.</p>
            </div>
            <div className="grid-cards grid-4">
              {PLANS.map(([title, text]) => (
                <article className="card" key={title}><h3>{title}</h3><p>{text}</p><a href="#contact" style={{ fontWeight: 600 }}>Free quote</a></article>
              ))}
            </div>
          </div>
        </section>

        <section className="desks">
          <div className="wrap section stack" style={{ gap: 32 }}>
            <div className="stack" style={{ maxWidth: 720 }}>
              <span className="eyebrow">Academic integrity</span>
              <h2 className="h2">Help that is safe for your degree</h2>
              <p className="lead"><a href="/academic-integrity">Read our academic integrity policy.</a></p>
            </div>
            <div className="row" style={{ gap: 24 }}>
              <article className="card"><h3>What we do</h3><ul className="check-list">{DO.map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="card"><h3>What we do not do</h3><ul className="check-list">{DONT.map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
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
              <h2 className="h2">Latest guides</h2>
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

        <section>
          <div className="wrap section stack" style={{ gap: 28, maxWidth: 860 }}>
            <h2 className="h2">Questions students ask</h2>
            <FaqList faqs={HOME_FAQS} />
          </div>
        </section>

        <section id="contact" className="desks">
          <div className="wrap section contact-wrap">
            <div className="contact-info">
              <span className="eyebrow">Free quote</span>
              <h2 className="h2">Tell us what you are working on</h2>
              <p className="lead" style={{ maxWidth: 480 }}>Send your course, task and deadline. We reply with the next step and a price.</p>
              <div className="info-list">
                {s.phone && <div className="info-row"><span>Phone</span><a className="val mono" href={`tel:+${digitsOnly(s.phone)}`}>{s.phone}</a></div>}
                {waHref && <div className="info-row"><span>WhatsApp</span><a className="val mono" href={waHref} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a></div>}
                {s.email && <div className="info-row"><span>Email</span><a className="val" href={`mailto:${s.email}`}>{s.email}</a></div>}
                {s.hours && <div className="info-row"><span>Hours</span><span style={{ fontWeight: 600 }}>{s.hours}</span></div>}
                <div className="info-row"><span>Study help in</span><span className="socials">{REGIONS.map((r) => <a key={r.slug} href={`/study-help/${r.slug}`}>{r.name}</a>)}</span></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section>
          <div className="wrap section stack" style={{ gap: 16 }}>
            <h2 className="h2">Also for businesses</h2>
            <p className="lead">Remote bookkeeping, data entry and accounting software setup.</p>
            <div className="tags-light">{SERVICES.map((x) => <a className="tag-link" key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</div>
          </div>
        </section>
      </main>
      <SiteFooter settings={s} />
    </>
  );
}
