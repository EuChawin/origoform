"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedProcess } from "@/lib/i18n/localized";

export function ProcessSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.process;
  const process = getLocalizedProcess(lang);

  return (
    <section
      id="process"
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <div className="max-w-2xl mb-14">
          <p className="section-label mb-3">{t.label}</p>
          <h2
            className="font-serif text-h1 leading-tight mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            {t.headline}
          </h2>
          <p
            className="text-body-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border p-6 md:p-7 h-full flex flex-col"
              style={{
                background: "var(--bg)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <span
                className="font-mono text-caption font-medium mb-4"
                style={{ color: "var(--accent)" }}
              >
                {item.step}
              </span>
              <h3
                className="font-serif text-h3 leading-snug mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {item.title}
              </h3>
              <p
                className="text-body-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
