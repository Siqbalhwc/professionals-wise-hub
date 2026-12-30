import type { Metadata, Viewport } from "next";
import "./globals.css";
import { splitList } from "@/lib/text/merge";
import { GLOBAL } from "@/lib/text/pages";
import { getText } from "@/lib/text/server";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://professionalswisehub.com";

export async function generateMetadata(): Promise<Metadata> {
  const { search } = await getText("global", GLOBAL);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: search.metaTitle, template: "%s | Professionals Wise Hub" },
    description: search.metaDescription,
    keywords: splitList(search.keywords),
    openGraph: { type: "website", siteName: "Professionals Wise Hub" },
    robots: { index: true, follow: true },
  };
}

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
