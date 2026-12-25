"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function FounderSpotlightSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.founder;

  return (
    <section
      className="section-padding border-b"
      style={{
        background: "var(--of-bg)",
        borderColor: "var(--of-border)",
      }}
    >
      <div className="container-main">
        <div
          className="border grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border-strong)",
          }}
        >
          {/* Real portrait replacing the blank box */}
          <div
            className="lg:col-span-4 relative min-h-[320px] lg:min-h-[380px] border-b lg:border-b-0 lg:border-r"
            style={{ borderColor: "var(--of-border)" }}
          >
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
            <div
              className="absolute inset-x-0 bottom-0 px-5 py-4 flex items-center justify-between gap-2"
              style={{
                background: "linear-gradient(to top, rgba(9,12,18,0.88), transparent)",
              }}
            >
              <div>
                <p className="font-display font-bold text-base text-white leading-tight">
                  {lang === "th"
                    ? ORIGOFORM_CONFIG.founderNameTh
                    : ORIGOFORM_CONFIG.founderName}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-300">
                  {lang === "th" ? "ผู้ก่อตั้ง · วิศวกรรมคอมพิวเตอร์" : "Founder · Lead Engineer"}
                </p>
              </div>
              <OrigoLogoMark size={22} inkColor="#F8FAFC" accentColor="#3B82F6" />
            </div>
          </div>

          <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="section-label mb-3">{t.label}</p>
            <h2
              className="font-display font-bold text-h2 leading-tight tracking-tight mb-4"
              style={{ color: "var(--of-ink)" }}
            >
              {t.headline}
            </h2>
            <p
              className="text-body-lg leading-relaxed mb-4 max-w-2xl"
              style={{ color: "var(--of-ink-2)" }}
            >
              {t.p1}
            </p>
            <p
              className="text-body leading-relaxed mb-8 max-w-2xl"
              style={{ color: "var(--of-ink-2)" }}
            >
              {t.p2}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/about" className="btn-dark">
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
