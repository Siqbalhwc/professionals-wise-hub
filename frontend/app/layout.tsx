import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Remote Bookkeeping, Data Entry & Accounting Fixes for Canada, USA & Europe | Professionals Wise Hub",
    template: "%s | Professionals Wise Hub",
  },
  description:
    "Remote data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for small businesses, online sellers and accounting firms in Canada, the USA and Europe. QuickBooks Online, Xero, Odoo, Sage and Zoho Books.",
  keywords: [
    "remote bookkeeping services",
    "outsourced bookkeeping",
    "accounting data entry services",
    "bookkeeping cleanup",
    "monthly bookkeeping service",
    "QuickBooks Online bookkeeper",
    "Xero bookkeeper",
    "accounting software setup",
    "bookkeeping for small business Canada",
    "outsourced data entry for accountants",
  ],
  openGraph: {
    type: "website",
    siteName: "Professionals Wise Hub",
    title: "Professionals Wise Hub: Remote bookkeeping, data entry and accounting fixes",
    description:
      "Data entry, bookkeeping cleanup, monthly bookkeeping and accounting software setup for businesses in Canada, the USA and Europe.",
    url: siteUrl,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0C2B34",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
