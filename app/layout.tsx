import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { escapeJsonLd } from "@/lib/security/validation";

const siteUrl = ORIGOFORM_CONFIG.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Origoform — First-Principles Digital Products & Websites",
    template: "%s | Origoform",
  },
  description:
    "Independent technology firm in Bangkok founded by Chawin Phaikeaw. Custom websites, landing pages, portfolios, and practical AI workflows — fixed starter pricing and 100% code ownership.",
  keywords: [
    "Origoform",
    "Chawin Phaikeaw",
    "Web development Bangkok",
    "Next.js websites Thailand",
    "Independent technology firm",
    "Landing pages Thailand",
    "Small business websites",
  ],
  authors: [{ name: ORIGOFORM_CONFIG.founderName, url: ORIGOFORM_CONFIG.portfolioUrl }],
  creator: ORIGOFORM_CONFIG.name,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: ORIGOFORM_CONFIG.name,
    title: "Origoform — First-Principles Digital Products & Websites",
    description:
      "Custom landing pages, portfolios, and small business websites built directly with the founder. Live concept demos and transparent THB/USD pricing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Origoform — First-Principles Digital Products & Websites",
    description:
      "Custom landing pages, portfolios, and small business websites built directly with the founder.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: ORIGOFORM_CONFIG.name,
  url: siteUrl,
  description: ORIGOFORM_CONFIG.tagline,
  email: `mailto:${ORIGOFORM_CONFIG.email}`,
  areaServed: ["TH", "Worldwide"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangkok",
    addressCountry: "TH",
  },
  founder: {
    "@type": "Person",
    name: ORIGOFORM_CONFIG.founderName,
    url: ORIGOFORM_CONFIG.portfolioUrl,
  },
  sameAs: [ORIGOFORM_CONFIG.socials.github, ORIGOFORM_CONFIG.socials.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: escapeJsonLd(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <SiteShell>{children}</SiteShell>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
