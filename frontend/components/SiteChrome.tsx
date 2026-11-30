import { Brand } from "./Logo";
import type { SiteSettings } from "@/lib/settings";
import { SERVICES } from "@/lib/services";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Remote accounting support for Canada, the United States and Europe</span>
          {settings.phone && <span className="mono">{settings.phone}</span>}
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            <a href="/services">Services</a>
            <a href="/blog">Blog</a>
            <a href="/study">Study Hub</a>
            <a href="/partners/one-accounts">Partner</a>
            <a href="/#contact" className="btn btn-dark">Get a quote</a>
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
          <nav className="footer-links" aria-label="Footer">
            {SERVICES.map((s) => (
              <a key={s.slug} href={`/services/${s.slug}`}>{s.name}</a>
            ))}
            <a href="/blog">Blog</a>
            <a href="/study">Study Hub</a>
            <a href="/partners/one-accounts">Partner</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <div className="line">
            <span>© {new Date().getFullYear()} Professionals Wise Hub. Expertise. Solutions. Knowledge.</span>
            {settings.phone && <span className="mono">{settings.phone}</span>}
          </div>
          <span>
            We provide bookkeeping, data entry, accounting software and tutoring support. We do not provide licensed tax, audit or legal services.
          </span>
        </div>
      </div>
    </footer>
  );
}
