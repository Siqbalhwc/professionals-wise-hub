import { Brand } from "./Logo";
import type { SiteSettings } from "@/lib/settings";
import { REGIONS, STUDENT_SERVICES, SUBJECTS } from "@/lib/study";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Online study guidance for students in Canada, the United States and Europe</span>
          {settings.phone && <span className="mono">{settings.phone}</span>}
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            <a href="/services">Services</a>
            <a href="/subjects">Subjects</a>
            <a href="/universities">Universities</a>
            <a href="/study">Study Hub</a>
            <a href="/blog">Blog</a>
            <a href="/business">For business</a>
            <a href="/#contact" className="btn btn-dark">Free quote</a>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Brand variant="dark" />
        </div>
        <div className="footer-cols">
          <nav aria-label="Student services"><b>Student services</b>{STUDENT_SERVICES.map((x) => <a key={x.slug} href={`/services/${x.slug}`}>{x.name}</a>)}</nav>
          <nav aria-label="Subjects"><b>Subjects</b>{SUBJECTS.map((x) => <a key={x.slug} href={`/subjects/${x.slug}`}>{x.name}</a>)}</nav>
          <nav aria-label="Countries"><b>Study help in</b>{REGIONS.map((x) => <a key={x.slug} href={`/study-help/${x.slug}`}>{x.name}</a>)}</nav>
          <nav aria-label="More"><b>More</b><a href="/universities">Universities</a><a href="/study">Study Hub</a><a href="/blog">Blog</a><a href="/business">For business</a><a href="/academic-integrity">Academic integrity</a><a href="/#contact">Contact</a></nav>
        </div>
        <div className="footer-bottom">
          <div className="line">
            <span>© {new Date().getFullYear()} Professionals Wise Hub. Expertise. Solutions. Knowledge.</span>
            {settings.phone && <span className="mono">{settings.phone}</span>}
          </div>
          <span>
            We provide tutoring and study guidance, and bookkeeping support for businesses. We do not write work for submission or take classes or exams for students. We are not affiliated with any university. We do not provide licensed tax, audit or legal services.
          </span>
        </div>
      </div>
    </footer>
  );
}
