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
      className="section-padding border-b"
      style={{
        background: "var(--of-surface)",
        borderColor: "var(--of-border)",
      }}
    >
      <div className="container-main">
        <div className="max-w-2xl mb-10">
          <p className="section-label mb-3">{t.label}</p>
          <h2
            className="font-display font-bold text-h1 tracking-tight mb-3"
            style={{ color: "var(--of-ink)" }}
          >
            {t.headline}
          </h2>
          <p className="text-body-lg leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
            {t.subtitle}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {process.map((item) => (
            <div
              key={item.step}
              className="p-6 md:p-7 border-r border-b flex flex-col justify-between"
              style={{
                background: "var(--of-bg)",
                borderColor: "var(--of-border)",
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-mono text-2xl font-bold tabular-nums"
                    style={{ color: "var(--of-accent)" }}
                  >
                    {item.step}
                  </span>
                  <span
                    className="w-8 h-[1px]"
                    style={{ backgroundColor: "var(--of-border-strong)" }}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className="font-display font-bold text-h3 leading-snug mb-2.5"
                  style={{ color: "var(--of-ink)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-body-sm leading-relaxed"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
