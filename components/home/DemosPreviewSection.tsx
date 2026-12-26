"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ORIGO_DEMOS, getDemoCopy } from "@/lib/data/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function DemosPreviewSection() {
  const { lang } = useLanguage();
  const { currency } = useCurrency();
  const t = getTranslations(lang).home.demosPreview;

  const formatStartPrice = (thb: string, usd: string) => {
    if (currency === "THB") return `${thb}+`;
    if (currency === "USD") return `${usd}+`;
    return `${thb} · ${usd}`;
  };

  return (
    <section
      className="section-padding border-b"
      style={{
        background: "var(--of-surface)",
        borderColor: "var(--of-border)",
      }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="section-label mb-3">{t.label}</p>
            <h2
              className="font-display font-bold text-h1 tracking-tight mb-3"
              style={{ color: "var(--of-ink)" }}
            >
              {t.headline}
            </h2>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--of-ink-2)" }}
            >
              {t.subtitle}
            </p>
          </div>
          <Link href="/demos" className="btn-text shrink-0 min-h-[44px]">
            {t.viewAll}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Exposed hairline architectural 2x2 matrix (no rounded box soup) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {ORIGO_DEMOS.map((demo) => {
            const copy = getDemoCopy(demo, lang);
            return (
              <article
                key={demo.slug}
                className="group border-r border-b flex flex-col transition-colors duration-200 hover:bg-[var(--of-bg)]"
                style={{ borderColor: "var(--of-border)" }}
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border-b"
                  style={{
                    background: "var(--of-surface-2)",
                    borderColor: "var(--of-border)",
                  }}
                >
                  {demo.coverImage ? (
                    <Image
                      src={demo.coverImage}
                      alt={`${demo.name} — ${copy.categoryLabel}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col justify-between p-6"
                      style={{
                        background: "linear-gradient(145deg, #090C12 0%, #111D38 65%, #172B54 100%)",
                        color: "#F8FAFC",
                      }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                        <span>kestrel.app</span>
                        <span className="text-blue-300">B2B SaaS Launch</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 my-2">
                        {[
                          { l: "Trials", v: "148" },
                          { l: "Retention", v: "96%" },
                          { l: "Reply", v: "11m" },
                        ].map((s) => (
                          <div key={s.l} className="p-2.5 bg-white/[0.06] border border-white/15">
                            <p className="text-[10px] font-mono text-slate-400">{s.l}</p>
                            <p className="font-display text-lg font-bold text-white">{s.v}</p>
                          </div>
                        ))}
                      </div>
                      <div className="h-1.5 bg-white/10">
                        <div className="h-full w-3/4 bg-blue-500" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="of-badge of-badge-accent">
                      {copy.categoryLabel}
                    </span>
                    <span
                      className="font-mono text-[11px] font-medium"
                      style={{ color: "var(--of-ink-3)" }}
                    >
                      {demo.number} · {formatStartPrice(demo.startingThb, demo.startingUsd)}
                    </span>
                  </div>

                  <h3
                    className="font-display font-bold text-h3 leading-snug mb-2 group-hover:text-[var(--of-accent)] transition-colors"
                    style={{ color: "var(--of-ink)" }}
                  >
                    {demo.name}
                  </h3>
                  <p
                    className="text-body-sm leading-relaxed mb-5 flex-1"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {copy.tagline}
                  </p>

                  <div
                    className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t mt-auto"
                    style={{ borderColor: "var(--of-border)" }}
                  >
                    <div className="flex items-center gap-1.5">
                      {demo.palette.map((s) => (
                        <span
                          key={s.hex}
                          className="w-3.5 h-3.5 border"
                          style={{ backgroundColor: s.hex, borderColor: "var(--of-border-strong)" }}
                          title={s.name}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <Link
                        href={demo.startUrl}
                        className="text-[12px] font-medium hover:underline underline-offset-4"
                        style={{ color: "var(--of-ink-2)" }}
                      >
                        {t.similar}
                      </Link>
                      <Link href={demo.route} className="btn-text text-[13px]">
                        {t.openDemo}
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
