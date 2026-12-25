"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function AboutContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).about;

  return (
    <div className="section-padding">
      <div className="container-main">
        <div className="max-w-3xl mb-16">
          <p className="section-label mb-3">{t.label}</p>
          <h1
            className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-display leading-[1.08] mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            {t.title}
          </h1>
          <p
            className="text-body-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.intro}
          </p>
        </div>

        <section className="mb-20">
          <p className="section-label mb-6">{t.meaningLabel}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.meaningCards.map((card) => (
              <div
                key={card.word}
                className="rounded-2xl border p-7 md:p-9"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <p
                  className="font-mono text-caption uppercase tracking-wider mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  {card.origin}
                </p>
                <h2
                  className="font-serif text-[2.2rem] leading-tight mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {card.word}
                </h2>
                <p
                  className="text-body leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="section-label mb-3">{t.roadmapLabel}</p>
          <h2
            className="font-serif text-h2 mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            {t.roadmapHeading}
          </h2>
          <p
            className="text-body-lg max-w-2xl leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.roadmapNote}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.roadmapPhases.map((phase, idx) => (
              <div
                key={phase.title}
                className="rounded-2xl border p-7"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                }}
              >
                <span
                  className={idx === 0 ? "badge badge-success mb-4" : "badge badge-default mb-4"}
                >
                  {phase.tag}
                </span>
                <h3
                  className="font-serif text-h3 mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  Origoform {phase.title}
                </h3>
                <p
                  className="text-body-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="rounded-2xl border p-8 md:p-12"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="section-label mb-3">{t.founderLabel}</p>
          <p
            className="text-body-lg max-w-3xl leading-relaxed mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.founderBody}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/start" className="btn-primary">
              {t.startCta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              href={ORIGOFORM_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {t.founderCta}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
