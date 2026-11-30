import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bookkeeping, Excel and Power BI Support for Canada and the USA | Professionals Wise Hub",
    template: "%s | Professionals Wise Hub",
  },
  description:
    "Remote bookkeeping, Excel support, Power BI fixes, financial data entry and database help for businesses in Canada, the USA and Europe, plus tutoring and study material for university students.",
  keywords: [
    "remote bookkeeping services Canada",
    "bookkeeping services USA",
    "Excel support",
    "Excel formula fix",
    "Power BI support",
    "Power BI DAX help",
    "financial data entry",
    "database issue fix",
    "accounting tutor for university students",
    "online accounting tutoring Canada",
  ],
  openGraph: {
    type: "website",
    siteName: "Professionals Wise Hub",
    title: "Professionals Wise Hub: Expertise. Solutions. Knowledge.",
    description:
      "Bookkeeping, Excel, Power BI and database support for businesses, and tutoring for university students in Canada and the USA.",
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
