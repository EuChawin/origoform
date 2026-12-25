"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function LiveBuildsSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.liveBuilds;

  return (
    <section
      className="py-16 md:py-20 border-b of-grid-bg"
      style={{ borderColor: "var(--of-border)" }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="section-label mb-3">{t.label}</p>
            <h2
              className="font-display font-bold text-h2 tracking-tight mb-3"
              style={{ color: "var(--of-ink)" }}
            >
              {t.headline}
            </h2>
            <p className="text-body leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
              {t.subtitle}
            </p>
          </div>
          <a
            href={`${ORIGOFORM_CONFIG.portfolioUrl}/projects`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-text shrink-0 min-h-[44px]"
          >
            {t.viewPortfolio}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {t.items.map((item) => (
            <div
              key={item.name}
              className="p-6 md:p-7 border-r border-b flex flex-col justify-between gap-5"
              style={{
                backgroundColor: "var(--of-surface)",
                borderColor: "var(--of-border)",
              }}
            >
              <div>
                <span className="of-badge of-badge-neutral mb-4">{item.tag}</span>
                <h3
                  className="font-display font-bold text-h3 mb-2"
                  style={{ color: "var(--of-ink)" }}
                >
                  {item.name}
                </h3>
                <p className="text-body-sm leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                  {item.desc}
                </p>
              </div>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text text-[13px]"
                >
                  {item.cta}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : (
                <Link href={item.href} className="btn-text text-[13px]">
                  {item.cta}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
