import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Assignment Help & Online Tutoring | Professionals Wise Hub",
    template: "%s | Professionals Wise Hub",
  },
  description:
    "Online assignment help, research paper guidance, tutoring and academic consultation for university students in Canada, the USA and Europe.",
  keywords: ["assignment help", "online tutoring", "research paper guidance", "academic consultation", "accounting assignment help", "assignment help Canada", "online tutor USA"],
  openGraph: { type: "website", siteName: "Professionals Wise Hub" },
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
