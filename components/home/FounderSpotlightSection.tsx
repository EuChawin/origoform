"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function FounderSpotlightSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.founder;

  return (
    <section
      className="section-padding border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-main">
        <div
          className="rounded-2xl border p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div className="md:col-span-4">
            <div
              className="rounded-2xl border p-7 flex flex-col justify-between aspect-[4/3] md:aspect-[4/4] max-w-[300px]"
              style={{
                background: "var(--bg)",
                borderColor: "var(--border)",
              }}
            >
              <span
                className="font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ color: "var(--accent)" }}
              >
                Origo + Form
              </span>
              <div>
                <p
                  className="font-serif text-[2rem] leading-tight mb-1.5"
                  style={{ color: "var(--text-primary)" }}
                >
                  {lang === "th" ? ORIGOFORM_CONFIG.founderNameTh : ORIGOFORM_CONFIG.founderName}
                </p>
                <p className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                  {lang === "th"
                    ? "ผู้ก่อตั้ง · วิศวกรรมคอมพิวเตอร์ สจล. (KMITL)"
                    : "Founder · Computer Engineering, KMITL"}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="section-label mb-3">{t.label}</p>
            <h2
              className="font-serif text-h2 leading-tight mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              {t.headline}
            </h2>
            <p
              className="text-body-lg leading-relaxed mb-4 max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.p1}
            </p>
            <p
              className="text-body leading-relaxed mb-8 max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.p2}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn-primary">
                {t.primaryCta}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <a
                href={ORIGOFORM_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {t.secondaryCta}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
