"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StartProjectCtaSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.cta;

  return (
    <section
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-4">{t.label}</p>
          <h2
            className="font-serif text-[2.25rem] sm:text-h1 leading-tight mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            {t.headline}
          </h2>
          <p
            className="text-body-lg leading-relaxed mb-9 max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.body}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/start" className="btn-primary">
              {t.primaryCta}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn-ghost">
              {t.secondaryCta}
            </Link>
            <a
              href={`mailto:${ORIGOFORM_CONFIG.email}`}
              className="btn-text px-2 py-2"
            >
              <Mail size={14} aria-hidden="true" />
              {t.emailCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
