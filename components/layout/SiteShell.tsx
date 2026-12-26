"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang).nav;
  const isStandaloneDemo =
    pathname.startsWith("/demos/") && pathname !== "/demos";

  if (isStandaloneDemo) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[3px] focus:bg-[var(--of-btn-bg)] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        {t.skipToMain}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
