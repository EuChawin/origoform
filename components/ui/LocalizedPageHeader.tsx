"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function LocalizedPageHeader({
  pageKey,
}: {
  pageKey: "services" | "start";
}) {
  const { lang } = useLanguage();
  const header = getTranslations(lang).pageHeaders[pageKey];

  return (
    <div className="mb-10 md:mb-12 max-w-3xl">
      <p className="section-label mb-3">{header.label}</p>
      <h1
        className="font-display font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.06] tracking-[-0.03em] mb-4"
        style={{ color: "var(--of-ink)" }}
      >
        {header.title}
      </h1>
      <p
        className="text-body-lg leading-relaxed max-w-2xl"
        style={{ color: "var(--of-ink-2)" }}
      >
        {header.description}
      </p>
    </div>
  );
}
