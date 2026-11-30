import { Brand } from "./Logo";
import type { SiteSettings } from "@/lib/settings";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Serving Canada, the United States and Europe, remotely</span>
          {settings.phone && <span className="mono">{settings.phone}</span>}
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            <a href="/#services">Services</a>
            <a href="/study">Study Hub</a>
            <a href="/blog">Blog</a>
            <a href="/partners/one-accounts">Partner</a>
            <a href="/#contact" className="btn btn-dark">Book a consultation</a>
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
            <a href="/#services">Services</a>
            <a href="/study">Study Hub</a>
            <a href="/blog">Blog</a>
            <a href="/partners/one-accounts">Partner</a>
            <a href="/#process">Process</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <div className="line">
            <span>© {new Date().getFullYear()} Professionals Wise Hub. Expertise. Solutions. Knowledge.</span>
            {settings.phone && <span className="mono">{settings.phone}</span>}
          </div>
          <span>
            We provide bookkeeping, spreadsheet, data and tutoring support. We do not provide licensed tax, audit or legal services.
          </span>
        </div>
      </div>
    </footer>
  );
}
