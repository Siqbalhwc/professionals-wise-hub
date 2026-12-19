import { Brand } from "./Logo";
import NavMenu from "./NavMenu";
import { OTHER_SITES } from "@/lib/partner";
import { digitsOnly, type SiteSettings } from "@/lib/settings";
import { REGIONS, STUDENT_SERVICES, SUBJECTS, UNIVERSITIES } from "@/lib/study";

function hostLabel(u: string) {
  try { return new URL(u).hostname.replace("www.", "").split(".")[0]; } catch { return "Link"; }
}

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="topbar-left">Online study guidance for students in Canada, the United States and Europe</span>
          <span className="topbar-right">
            {settings.hours && <span>{settings.hours}</span>}
            {settings.phone && <span className="mono">{settings.phone}</span>}
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Brand />
          <NavMenu>
            <a href="/">Home</a>
            <div className="dd">
              <a href="/services" className="dd-top">Services</a>
              <div className="dd-menu">
                {STUDENT_SERVICES.map((x) => <a key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}
                <a href="/services" className="dd-all">View all services</a>
              </div>
            </div>
            <div className="dd">
              <a href="/subjects" className="dd-top">Subjects</a>
              <div className="dd-menu">
                {SUBJECTS.map((x) => <a key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}
              </div>
            </div>
            <div className="dd">
              <a href="/universities" className="dd-top">Universities</a>
              <div className="dd-menu">
                {UNIVERSITIES.map((x) => <a key={x.slug} href={`/universities/${x.slug}`}>{x.name}</a>)}
                <a href="/universities" className="dd-all">View all universities</a>
              </div>
            </div>
            <div className="dd">
              <a href="/blog" className="dd-top">Blog</a>
              <div className="dd-menu"><a href="/blog">All articles</a><a href="/study">Study Hub</a></div>
            </div>
            <div className="dd">
              <a href="/academic-integrity" className="dd-top">Support</a>
              <div className="dd-menu">
                <a href="/pricing">Pricing</a><a href="/#faq">FAQs</a><a href="/safe-online-help">Safe online help</a><a href="/academic-integrity">Academic integrity</a><a href="/business">For business</a><a href="/#contact">Contact us</a>
              </div>
            </div>
            <a href="/partners/one-accounts">OneAccounts</a>
            <a href="/#contact" className="btn btn-dark">Free quote</a>
          </NavMenu>
        </div>
      </header>
    </>
  );
}

/** Fixed bar at the bottom of the screen on phones: call, WhatsApp and free quote are always one tap away. */
function MobileBar({ settings }: { settings: SiteSettings }) {
  const tel = digitsOnly(settings.phone);
  const wa = digitsOnly(settings.whatsapp);
  return (
    <nav className="mobile-bar" aria-label="Quick contact">
      {tel && <a href={`tel:+${tel}`}>Call</a>}
      {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
      <a href="/#contact" className="mb-quote">Free quote</a>
    </nav>
  );
}

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const socials = [settings.linkedin, settings.instagram, settings.facebook, settings.youtube].filter((u) => u.trim() !== "");
  return (
    <>
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand variant="dark" />
            <p className="footer-about">Independent tutoring, assignment guidance and consultation for students in Canada, the USA and Europe.</p>
            {socials.length > 0 && <div className="footer-links">{socials.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{hostLabel(u)}</a>)}</div>}
          </div>
          <div className="footer-rows">
            <nav aria-label="Popular subjects"><b>Subjects</b>{SUBJECTS.slice(0, 6).map((x) => <a key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}<a href="/subjects" className="all">All subjects</a></nav>
            <nav aria-label="Universities"><b>Universities</b>{UNIVERSITIES.slice(0, 6).map((x) => <a key={x.slug} href={`/universities/${x.slug}`}>{x.short}</a>)}<a href="/universities" className="all">All universities</a></nav>
            <nav aria-label="Student services"><b>Services</b>{STUDENT_SERVICES.map((x) => <a key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</nav>
            <nav aria-label="Study help and company"><b>Help</b>{REGIONS.map((x) => <a key={x.slug} href={`/study-help/${x.slug}`}>{x.name}</a>)}<a href="/pricing">Pricing</a><a href="/study">Study Hub</a><a href="/blog">Blog</a><a href="/business">For business</a><a href="/safe-online-help">Safe online help</a><a href="/academic-integrity">Academic integrity</a></nav>
          </div>
        </div>
        <div className="footer-others">
          <b>Our other businesses</b>
          {OTHER_SITES.map((x) => <a key={x.href} href={x.href} target="_blank" rel="noopener">{x.name}<span>{x.text}</span></a>)}
        </div>
        <div className="footer-bottom">
          <div className="line">
            <span>© {new Date().getFullYear()} Professionals Wise Hub. Expertise. Solutions. Knowledge.</span>
            <span className="topbar-right">
              {settings.hours && <span>{settings.hours}</span>}
              {settings.phone && <span className="mono">{settings.phone}</span>}
            </span>
          </div>
          <span>
            We provide tutoring and study guidance, and bookkeeping support for businesses. We do not write work for submission or take classes or exams for students. We are not affiliated with any university. We do not provide licensed tax, audit or legal services.
          </span>
        </div>
      </div>
    </footer>
    <MobileBar settings={settings} />
    </>
  );
}
