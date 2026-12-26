"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StartProjectCtaSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.cta;

  return (
    <section
      className="py-16 md:py-24"
      style={{
        backgroundColor: "#0B0F17",
        color: "#F1F5F9",
      }}
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-5">
              <OrigoLogoMark size={26} inkColor="#F8FAFC" accentColor="#3B82F6" />
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] font-medium text-blue-400">
                {t.label}
              </p>
            </div>
            <h2 className="font-display font-bold text-[2rem] sm:text-[2.75rem] leading-[1.08] tracking-[-0.03em] text-white mb-4 max-w-2xl">
              {t.headline}
            </h2>
            <p className="text-body-lg leading-relaxed text-slate-300 max-w-xl">
              {t.body}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-stretch">
            <Link
              href="/start"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-[3px] font-semibold text-sm text-white transition-colors hover:bg-[#2563EB]"
              style={{ backgroundColor: "#1D4ED8" }}
            >
              {t.primaryCta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-[3px] font-semibold text-sm border border-slate-700 text-slate-100 transition-colors hover:border-blue-400 hover:text-white"
            >
              {t.secondaryCta}
            </Link>
            <a
              href={`mailto:${ORIGOFORM_CONFIG.email}`}
              className="inline-flex items-center justify-center gap-2 py-2 text-xs font-mono text-slate-400 hover:text-blue-400 transition-colors"
            >
              <Mail size={13} aria-hidden="true" />
              {ORIGOFORM_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
