import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/ibm-plex-sans-thai/400.css";
import "@fontsource/ibm-plex-sans-thai/500.css";
import "@fontsource/ibm-plex-sans-thai/600.css";
import "@fontsource/ibm-plex-sans-thai/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { CurrencyProvider } from "@/lib/i18n/CurrencyProvider";
import { SiteShell } from "@/components/layout/SiteShell";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { escapeJsonLd } from "@/lib/security/validation";

const siteUrl = ORIGOFORM_CONFIG.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Origoform — Web & Product Engineering Studio",
    template: "%s | Origoform",
  },
  description:
    "Founder-led web & product studio in Bangkok. Custom landing pages, portfolios, and small business websites built with Next.js — fixed scope, 1–3 week delivery, and 100% code ownership.",
  keywords: [
    "Origoform",
    "Web engineering studio Bangkok",
    "Next.js websites Thailand",
    "Small business websites",
    "Landing page design Thailand",
    "Chawin Phaikeaw",
  ],
  authors: [{ name: ORIGOFORM_CONFIG.founderName, url: ORIGOFORM_CONFIG.portfolioUrl }],
  creator: ORIGOFORM_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: ORIGOFORM_CONFIG.name,
    title: "Origoform — Web & Product Engineering Studio",
    description:
      "Custom websites and product launches engineered cleanly in 1–3 weeks. Fixed scope, live demos, and 100% code ownership.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Origoform — Web & Product Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Origoform — Web & Product Engineering Studio",
    description:
      "Custom websites and product launches engineered cleanly in 1–3 weeks. Fixed scope, live demos, and 100% code ownership.",
    images: ["/opengraph-image.png"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: escapeJsonLd(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <CurrencyProvider>
              <SiteShell>{children}</SiteShell>
            </CurrencyProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
