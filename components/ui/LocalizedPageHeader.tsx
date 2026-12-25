"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function LocalizedPageHeader({
  pageKey,
}: {
  pageKey: "services" | "start";
}) {
  const { lang } = useLanguage();
  const content = getTranslations(lang).pageHeaders[pageKey];

  return (
    <div className="mb-12">
      <p className="section-label mb-3">{content.label}</p>
      <h1
        className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-display leading-[1.08] mb-5"
        style={{ color: "var(--text-primary)" }}
      >
        {content.title}
      </h1>
      <p
        className="text-body-lg max-w-2xl leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {content.description}
      </p>
    </div>
  );
}
