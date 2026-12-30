import { Brand } from "./Logo";
import NavMenu from "./NavMenu";
import { digitsOnly, type SiteSettings } from "@/lib/settings";
import { GLOBAL } from "@/lib/text/pages";
import { getCatalog, getText } from "@/lib/text/server";

function hostLabel(u: string) {
  try { return new URL(u).hostname.replace("www.", "").split(".")[0]; } catch { return "Link"; }
}

export async function SiteHeader({ settings }: { settings: SiteSettings }) {
  const [t, { studentServices: STUDENT_SERVICES, subjects: SUBJECTS, universities: UNIVERSITIES, regions: REGIONS }] = await Promise.all([getText("global", GLOBAL), getCatalog()]);
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="topbar-left">{t.topBar.message}</span>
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
            <a href="/">{t.menu.home}</a>
            <div className="dd">
              <a href="/services" className="dd-top">{t.menu.services}</a>
              <div className="dd-menu">
                {STUDENT_SERVICES.map((x) => <a key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}
                <a href="/services" className="dd-all">{t.menu.allServices}</a>
              </div>
            </div>
            <div className="dd">
              <a href="/subjects" className="dd-top">{t.menu.subjects}</a>
              <div className="dd-menu">
                {SUBJECTS.map((x) => <a key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}
              </div>
            </div>
            <div className="dd">
              <a href="/universities" className="dd-top">{t.menu.universities}</a>
              <div className="dd-menu">
                {UNIVERSITIES.map((x) => <a key={x.slug} href={`/universities/${x.slug}`}>{x.name}</a>)}
                <a href="/universities" className="dd-all">{t.menu.allUniversities}</a>
              </div>
            </div>
            <div className="dd">
              <a href="/blog" className="dd-top">{t.menu.blog}</a>
              <div className="dd-menu"><a href="/blog">{t.menu.allArticles}</a><a href="/study">{t.menu.studyHub}</a></div>
            </div>
            <div className="dd">
              <a href="/academic-integrity" className="dd-top">{t.menu.support}</a>
              <div className="dd-menu">
                <a href="/pricing">{t.menu.pricing}</a><a href="/#faq">{t.menu.faqs}</a><a href="/safe-online-help">{t.menu.safeHelp}</a><a href="/academic-integrity">{t.menu.integrity}</a><a href="/business">{t.menu.business}</a><a href="/#contact">{t.menu.contact}</a>
              </div>
            </div>
            <a href="/partners/one-accounts">{t.menu.partner}</a>
            <a href="/#contact" className="btn btn-dark">{t.menu.quoteButton}</a>
          </NavMenu>
        </div>
      </header>
    </>
  );
}

/** Fixed bar at the bottom of the screen on phones: call, WhatsApp and free quote are always one tap away. */
function MobileBar({ settings, text }: { settings: SiteSettings; text: typeof GLOBAL.mobileBar }) {
  const tel = digitsOnly(settings.phone);
  const wa = digitsOnly(settings.whatsapp);
  return (
    <nav className="mobile-bar" aria-label="Quick contact">
      {tel && <a href={`tel:+${tel}`}>{text.call}</a>}
      {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">{text.whatsapp}</a>}
      <a href="/#contact" className="mb-quote">{text.quote}</a>
    </nav>
  );
}

export async function SiteFooter({ settings }: { settings: SiteSettings }) {
  const [t, { studentServices: STUDENT_SERVICES, subjects: SUBJECTS, universities: UNIVERSITIES, regions: REGIONS }] = await Promise.all([getText("global", GLOBAL), getCatalog()]);
  const socials = [settings.linkedin, settings.instagram, settings.facebook, settings.youtube].filter((u) => u.trim() !== "");
  return (
    <>
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand variant="dark" />
            <p className="footer-about">{t.footer.about}</p>
            {socials.length > 0 && <div className="footer-links">{socials.map((u) => <a key={u} href={u} target="_blank" rel="noopener noreferrer">{hostLabel(u)}</a>)}</div>}
          </div>
          <div className="footer-rows">
            <nav aria-label="Popular subjects"><b>{t.footer.subjects}</b>{SUBJECTS.slice(0, 6).map((x) => <a key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}<a href="/subjects" className="all">{t.footer.allSubjects}</a></nav>
            <nav aria-label="Universities"><b>{t.footer.universities}</b>{UNIVERSITIES.slice(0, 6).map((x) => <a key={x.slug} href={`/universities/${x.slug}`}>{x.short}</a>)}<a href="/universities" className="all">{t.footer.allUniversities}</a></nav>
            <nav aria-label="Student services"><b>{t.footer.services}</b>{STUDENT_SERVICES.map((x) => <a key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</nav>
            <nav aria-label="Study help and company"><b>{t.footer.help}</b>{REGIONS.map((x) => <a key={x.slug} href={`/study-help/${x.slug}`}>{x.name}</a>)}<a href="/pricing">{t.footer.pricing}</a><a href="/study">{t.footer.studyHub}</a><a href="/blog">{t.footer.blog}</a><a href="/business">{t.footer.business}</a><a href="/safe-online-help">{t.footer.safeHelp}</a><a href="/academic-integrity">{t.footer.integrity}</a></nav>
          </div>
        </div>
        <div className="footer-others">
          <b>{t.footer.otherHeading}</b>
          {t.footer.otherBusinesses.map((x) => <a key={x.href} href={x.href} target="_blank" rel="noopener">{x.name}<span>{x.text}</span></a>)}
        </div>
        <div className="footer-bottom">
          <div className="line">
            <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
            <span className="topbar-right">
              {settings.hours && <span>{settings.hours}</span>}
              {settings.phone && <span className="mono">{settings.phone}</span>}
            </span>
          </div>
          <span>
            {t.footer.disclaimer}
          </span>
        </div>
      </div>
    </footer>
    <MobileBar settings={settings} text={t.mobileBar} />
    </>
  );
}
