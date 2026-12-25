"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function AboutContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).about;

  return (
    <div className="section-padding">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16 pb-12 border-b" style={{ borderColor: "var(--of-border)" }}>
          <div className="lg:col-span-8">
            <p className="section-label mb-3">{t.label}</p>
            <h1
              className="font-display font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.06] tracking-[-0.03em] mb-5"
              style={{ color: "var(--of-ink)" }}
            >
              {t.title}
            </h1>
            <p
              className="text-body-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--of-ink-2)" }}
            >
              {t.intro}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div
              className="border p-6 w-full max-w-[260px] flex flex-col items-center text-center gap-3 of-grid-bg"
              style={{ background: "var(--of-surface)", borderColor: "var(--of-border-strong)" }}
            >
              <OrigoLogoMark size={52} inkColor="var(--of-ink)" accentColor="var(--of-accent)" />
              <div>
                <p className="font-display font-bold tracking-[0.16em] text-sm uppercase" style={{ color: "var(--of-ink)" }}>
                  ORIGOFORM
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] mt-1" style={{ color: "var(--of-ink-3)" }}>
                  Origin Axis Mark · Bangkok
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering & Delivery Standards Strip */}
        <section className="mb-16">
          <p className="section-label mb-5">{t.standardsLabel}</p>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l"
            style={{ borderColor: "var(--of-border)" }}
          >
            {t.standards.map((s) => (
              <div
                key={s.title}
                className="p-6 border-r border-b"
                style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}
              >
                <p
                  className="font-display font-bold text-3xl tracking-tight mb-2 tabular-nums"
                  style={{ color: "var(--of-accent)" }}
                >
                  {s.metric}
                </p>
                <p className="text-body-sm font-semibold mb-1.5" style={{ color: "var(--of-ink)" }}>
                  {s.title}
                </p>
                <p className="text-caption leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <p className="section-label mb-5">{t.meaningLabel}</p>
          <div
            className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
            style={{ borderColor: "var(--of-border)" }}
          >
            {t.meaningCards.map((card) => (
              <div
                key={card.word}
                className="border-r border-b p-7 md:p-9"
                style={{
                  background: "var(--of-surface)",
                  borderColor: "var(--of-border)",
                }}
              >
                <p
                  className="font-mono text-caption uppercase tracking-wider mb-2"
                  style={{ color: "var(--of-accent)" }}
                >
                  {card.origin}
                </p>
                <h2
                  className="font-display font-bold text-[2rem] leading-tight mb-3"
                  style={{ color: "var(--of-ink)" }}
                >
                  {card.word}
                </h2>
                <p className="text-body leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
          <p className="section-label mb-3">{t.roadmapLabel}</p>
          <h2
            className="font-display font-bold text-h2 mb-3"
            style={{ color: "var(--of-ink)" }}
          >
            {t.roadmapHeading}
          </h2>
          <p
            className="text-body-lg max-w-2xl leading-relaxed mb-8"
            style={{ color: "var(--of-ink-2)" }}
          >
            {t.roadmapNote}
          </p>

          <div
            className="grid grid-cols-1 md:grid-cols-3 border-t border-l"
            style={{ borderColor: "var(--of-border)" }}
          >
            {t.roadmapPhases.map((phase, idx) => (
              <div
                key={phase.title}
                className="border-r border-b p-7"
                style={{
                  background: "var(--of-surface)",
                  borderColor: "var(--of-border)",
                }}
              >
                <span className={idx === 0 ? "of-badge of-badge-success mb-4" : "of-badge of-badge-neutral mb-4"}>
                  {phase.tag}
                </span>
                <h3
                  className="font-display font-bold text-h3 mb-2"
                  style={{ color: "var(--of-ink)" }}
                >
                  Origoform {phase.title}
                </h3>
                <p className="text-body-sm leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="border grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border-strong)",
          }}
        >
          <div className="lg:col-span-4 relative min-h-[280px] border-b lg:border-b-0 lg:border-r" style={{ borderColor: "var(--of-border)" }}>
            <Image
              src="/images/founder-chawin.webp"
              alt={
                lang === "th"
                  ? `${ORIGOFORM_CONFIG.founderNameTh} — ผู้ก่อตั้ง Origoform`
                  : `${ORIGOFORM_CONFIG.founderName} — Founder of Origoform`
              }
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-top"
            />
          </div>
          <div className="lg:col-span-8 p-7 md:p-10 flex flex-col justify-center">
            <p className="section-label mb-3">{t.founderLabel}</p>
            <p
              className="text-body-lg max-w-2xl leading-relaxed mb-7"
              style={{ color: "var(--of-ink-2)" }}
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
          </div>
        </section>
      </div>
    </div>
  );
}
