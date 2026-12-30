import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FaqGrid, JsonLd } from "@/components/Seo";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { formatDate, getPosts, getResources, getSiteCounts, getStudentResults, getTutors, resourcePath } from "@/lib/content";
import { kindLabel } from "@/components/ResourceCard";
import { digitsOnly, getSettings } from "@/lib/settings";
import { PARTNER } from "@/lib/partner";
import { ResultsSection } from "@/components/ResultsSection";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { fill } from "@/lib/text/merge";
import { CONTACT_FORM, HOME, SHARED } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

export const revalidate = 30;
export const metadata: Metadata = { alternates: { canonical: "/" } };


const ACCENTS = ["teal", "gold", "blue", "coral", "violet", "teal"];

function Svg({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}

export default async function Home() {
  const [s, resources, posts, results, tutors, counts] = await Promise.all([getSettings(), getResources(4), getPosts(3), getStudentResults(12), getTutors(), getSiteCounts()]);
  const [t, shared, form, catalog] = await Promise.all([getText("home", HOME), getText("shared", SHARED), getText("contact-form", CONTACT_FORM), getCatalog()]);
  const { studentServices: STUDENT_SERVICES, subjects: SUBJECTS, universities: UNIVERSITIES, regions: REGIONS } = catalog;
  const n = { subjects: SUBJECTS.length, universities: UNIVERSITIES.length };
  const waHref = digitsOnly(s.whatsapp) ? `https://wa.me/${digitsOnly(s.whatsapp)}` : undefined;
  const socials = [s.linkedin, s.instagram, s.facebook, s.youtube].filter((u) => u.trim() !== "");

  // Every number is real. Counts that come from the database are shown only when there are at least 3, so the strip never looks empty.
  const stats: [string, string][] = [
    [String(STUDENT_SERVICES.length), t.numbers.services],
    [String(SUBJECTS.length), t.numbers.subjects],
    [String(UNIVERSITIES.length), t.numbers.universities],
    [String(REGIONS.length), t.numbers.regions],
  ];
  if (counts.guides >= 3) stats.push([String(counts.guides), t.numbers.guides]);
  if (counts.resources >= 3) stats.push([String(counts.resources), t.numbers.resources]);
  if (counts.results >= 3) stats.push([String(counts.results), t.numbers.results]);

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
              <span className="eyebrow">{t.hero.eyebrow}</span>
              <h1>{t.hero.headline} <span>{t.hero.headlineHighlight}</span></h1>
              <p>{t.hero.text}</p>
              <ul className="ticks">
                <li>{fill(t.hero.tick1, n)}</li>
                <li>{fill(t.hero.tick2, n)}</li>
                <li>{t.hero.tick3}</li>
                <li>{t.hero.tick4}</li>
              </ul>
              <div className="actions">
                <a href="#contact" className="btn btn-dark">{t.hero.mainButton}</a>
                {waHref ? <a href={waHref} className="btn btn-line" target="_blank" rel="noopener noreferrer">{t.hero.whatsappButton}</a> : <a href="#services" className="btn btn-line">{t.hero.secondButton}</a>}
              </div>
            </div>
            <div className="hero-side">
              <img className="illus hero-illus" src={t.hero.picture} width={560} height={320} alt={t.hero.pictureDescription} />
              <div className="pop">
                <div className="pop-head"><span>{t.hero.popularHeading}</span><a href="/universities">{fill(t.hero.popularLink, n)}</a></div>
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
        <ResultsSection results={results} text={t.results} />

        <section id="services" className="sec sec-white">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.servicesSection.eyebrow}</span><h2 className="h2">{t.servicesSection.heading}</h2></div>
              <a className="sec-link" href="/services">{t.servicesSection.link}</a>
            </div>
            <div className="svc-grid">
              {STUDENT_SERVICES.map((x, i) => (
                <a className={`svc ac-${ACCENTS[i % ACCENTS.length]}`} href={`/services/${x.slug}`} key={x.slug}>
                  <span className="svc-icon"><Svg d={x.icon} /></span>
                  <div><h3>{x.name}</h3><p>{x.summary}</p></div>
                  <span className="more">{t.servicesSection.cardLink}</span>
                </a>
              ))}
            </div>
            <div className="benefit-row" aria-label={t.servicesSection.includedLabel}>
              <b>{t.servicesSection.includedLabel}</b>
              {t.servicesSection.included.map((x, i) => <a key={i} href={x.href}>{x.title}</a>)}
            </div>
          </div>
        </section>

        <section id="find" className="sec sec-mist">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.findCourse.eyebrow}</span><h2 className="h2">{t.findCourse.heading}</h2></div>
              <p className="sec-note">{t.findCourse.note}</p>
            </div>
            <div className="find-grid">
              <div className="panel-card">
                <h3>{t.findCourse.subjectsHeading}</h3>
                <div className="chip-cloud">
                  {SUBJECTS.map((x, i) => <a className={`chip-link ac-${ACCENTS[i % ACCENTS.length]}`} key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}
                </div>
                <a className="more" href="/subjects">{t.findCourse.subjectsLink}</a>
              </div>
              <div className="panel-card">
                <h3>{t.findCourse.universitiesHeading}</h3>
                <div className="uni-group"><span className="kind">{t.findCourse.canada} · {canada.length}</span><div className="chip-cloud sm">{canada.map((u) => <a className="chip-link ac-teal" key={u.slug} href={`/universities/${u.slug}`} title={u.name}>{u.short}</a>)}</div></div>
                <div className="uni-group"><span className="kind">{t.findCourse.usa} · {usa.length}</span><div className="chip-cloud sm">{usa.map((u) => <a className="chip-link ac-blue" key={u.slug} href={`/universities/${u.slug}`} title={u.name}>{u.short}</a>)}</div></div>
                <a className="more" href="/universities">{t.findCourse.universitiesLink}</a>
              </div>
            </div>
          </div>
        </section>

        <section id="payment" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.howItWorks.eyebrow}</span><h2 className="h2">{t.howItWorks.heading}</h2></div>
              <a className="sec-link" href="/pricing">{t.howItWorks.link}</a>
            </div>
            <div className="how-grid">
              <ol className="stepper">
                {t.howItWorks.steps.map(({ title, text }, i) => (
                  <li key={i}><span className="num">{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ol>
              <div className="pay-card">
                <div className="pay-top">
                  <img className="illus" src={t.howItWorks.paymentPicture} width={420} height={300} alt={t.howItWorks.paymentPictureDescription} loading="lazy" />
                  <div><span className="eyebrow">{t.howItWorks.paymentEyebrow}</span><h3>{t.howItWorks.paymentHeading}</h3><p>{t.howItWorks.paymentText}</p></div>
                </div>
                <ul className="pay-list">
                  {shared.paymentSteps.map((x, i) => <li key={i}><b>{x.title}.</b> {x.text}</li>)}
                </ul>
                <div className="actions" style={{ paddingTop: 0 }}>
                  <a href="#contact" className="btn btn-dark btn-sm">{t.howItWorks.quoteButton}</a>
                  <a href="/pricing" className="btn btn-line btn-sm">{t.howItWorks.pricingButton}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tutors" className="sec sec-white">
          <div className="wrap guide-grid">
            <div className="stack" style={{ gap: 14 }}>
              <span className="eyebrow">{t.tutors.eyebrow}</span>
              <h2 className="h2">{t.tutors.heading}</h2>
              <p className="lead">{t.tutors.text}</p>
              <ol className="match">
                {t.tutors.matchSteps.map((x, i) => <li key={i}><span className="num">{i + 1}</span><div><b>{x.title}.</b> {x.text}</div></li>)}
              </ol>
            </div>
            {tutors.length > 0 ? (
              <div className="tutor-list">
                {tutors.slice(0, 3).map((tutor) => (
                  <article className="tutor-card" key={tutor.id}>
                    <div className="tutor-head">
                      {tutor.photo_url ? <img src={tutor.photo_url} alt={tutor.name} width={64} height={64} loading="lazy" /> : <span className="avatar" aria-hidden="true">{tutor.name.trim().charAt(0).toUpperCase()}</span>}
                      <div><h3>{tutor.name}</h3>{tutor.role && <span className="kind">{tutor.role}</span>}</div>
                    </div>
                    {tutor.subjects && <p><b>{t.tutors.teachesLabel}</b> {tutor.subjects}</p>}
                    {tutor.bio && <p>{tutor.bio}</p>}
                  </article>
                ))}
              </div>
            ) : (
              <img className="illus" src={t.tutors.picture} width={420} height={300} alt={t.tutors.pictureDescription} loading="lazy" />
            )}
          </div>
        </section>

        <section id="safety" className="sec sec-mint">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.safety.eyebrow}</span><h2 className="h2">{t.safety.heading}</h2></div>
              <a className="sec-link" href="/safe-online-help">{t.safety.link}</a>
            </div>
            <div className="safe-grid">
              <img className="illus safe-illus" src={t.safety.picture} width={420} height={300} alt={t.safety.pictureDescription} loading="lazy" />
              <div className="stack" style={{ gap: 14 }}>
                <p className="lead">{t.safety.text} <a href="/academic-integrity">{t.safety.policyLink}</a></p>
                <div className="do-dont">
                  <article className="do"><h3>{shared.weDoHeading}</h3><ul>{shared.weDo.map((x, i) => <li key={i}>{x}</li>)}</ul></article>
                  <article className="dont"><h3>{shared.weDoNotHeading}</h3><ul>{shared.weDoNot.map((x, i) => <li key={i}>{x}</li>)}</ul></article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="study" className="sec sec-cream">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.study.eyebrow}</span><h2 className="h2">{t.study.heading}</h2></div>
              <div className="actions" style={{ padding: 0 }}>
                <a href="/study" className="btn btn-gold btn-sm">{t.study.libraryButton}</a>
                <a href="/blog" className="btn btn-line btn-sm">{t.study.guidesButton}</a>
              </div>
            </div>
            <div className="study-grid">
              <div className="panel-card">
                <h3>{t.study.libraryHeading}</h3>
                {resources.length > 0 ? resources.map((r) => (
                  <a className="row-link" href={resourcePath(r)} key={r.id}>
                    <div><small>{kindLabel(r.kind)}</small><span>{r.title}</span></div><i aria-hidden="true">{t.study.openLabel}</i>
                  </a>
                )) : <p className="muted">{t.study.libraryEmpty}</p>}
              </div>
              <div className="panel-card">
                <h3>{t.study.guidesHeading}</h3>
                {posts.length > 0 ? posts.map((p) => (
                  <a className="row-link" href={`/blog/${p.slug}`} key={p.id}>
                    <div><small>{p.category || t.study.articleLabel} · {formatDate(p.published_at)}</small><span>{p.title}</span></div><i aria-hidden="true">{t.study.readLabel}</i>
                  </a>
                )) : <p className="muted">{t.study.guidesEmpty}</p>}
              </div>
              <img className="illus study-illus" src={t.study.picture} width={420} height={300} alt={t.study.pictureDescription} loading="lazy" />
            </div>
          </div>
        </section>

        <section className="sec sec-white software-sec" aria-label={t.software.heading}>
          <div className="wrap">
            <div className="oa-card">
              <div className="oa-copy">
                <div className="oa-top">
                  <span className="oa-logo"><img src={t.software.logo} width={176} height={43} alt={t.software.logoDescription} loading="lazy" /></span>
                  <span className="oa-tag">{t.software.tag}</span>
                </div>
                <h2>{t.software.heading}</h2>
                <ul className="oa-points">{t.software.points.map((x, i) => <li key={i}>{x}</li>)}</ul>
                <div className="actions" style={{ paddingTop: 4 }}>
                  <a className="btn btn-gold btn-sm" href={PARTNER.trial} target="_blank" rel="noopener noreferrer">{t.software.trialButton}</a>
                  <a className="btn btn-ghost btn-sm" href={PARTNER.pagePath}>{t.software.learnButton}</a>
                </div>
                <p className="oa-note">{t.software.note}</p>
              </div>
              <img className="oa-shot" src={t.software.picture} width={560} height={340} alt={t.software.pictureDescription} loading="lazy" />
            </div>
          </div>
        </section>

        <section id="faq" className="sec sec-mist">
          <div className="wrap">
            <div className="sec-head">
              <div><span className="eyebrow">{t.faq.eyebrow}</span><h2 className="h2">{t.faq.heading}</h2></div>
              <a className="btn btn-dark btn-sm" href="#contact">{t.faq.button}</a>
            </div>
            <div className="quick"><b>{t.faq.quickLabel}</b><p>{t.faq.quickAnswer}</p></div>
            <FaqGrid faqs={t.faq.questions} />
          </div>
        </section>

        <section id="contact" className="sec sec-contact">
          <div className="wrap contact-wrap">
            <div className="contact-info">
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <h2 className="h2">{t.contact.heading}</h2>
              <p className="lead">{t.contact.text}</p>
              <div className="info-list">
                {s.phone && <div className="info-row"><span>{t.contact.callLabel}</span><a className="val mono" href={`tel:+${digitsOnly(s.phone)}`}>{s.phone}</a></div>}
                {waHref && <div className="info-row"><span>{t.contact.textLabel}</span><a className="val mono" href={waHref} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a></div>}
                {s.email && <div className="info-row"><span>{t.contact.emailLabel}</span><a className="val" href={`mailto:${s.email}`}>{s.email}</a></div>}
                {s.hours && <div className="info-row"><span>{t.contact.hoursLabel}</span><span style={{ fontWeight: 600 }}>{s.hours}</span></div>}
              </div>
              <div className="chips">{t.contact.links.map((l) => <a className="tag-link" key={l.href} href={l.href}>{l.label}</a>)}</div>
            </div>
            <ContactForm text={form} />
          </div>
        </section>
      </main>
      <SiteFooter settings={s} />
    </>
  );
}
