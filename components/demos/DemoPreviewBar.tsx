"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const DEMO_START_PRICE: Record<string, { thb: string; usd: string }> = {
  "morrow-cafe": { thb: "฿12,000", usd: "$600" },
  "maison-aura": { thb: "฿12,000", usd: "$600" },
  "forma-studio": { thb: "฿12,000", usd: "$600" },
  kestrel: { thb: "฿4,500", usd: "$250" },
};

export function DemoPreviewBar({
  slug,
  brandName,
}: {
  slug: string;
  brandName: string;
}) {
  const { lang } = useLanguage();
  const isTh = lang === "th";
  const price = DEMO_START_PRICE[slug] || { thb: "฿4,500", usd: "$250" };

  return (
    <aside
      aria-label="Demo preview bar"
      className="sticky top-0 z-50 w-full border-b"
      style={{
        backgroundColor: "#0B0F17",
        color: "#F1F5F9",
        borderColor: "#242E42",
        fontFamily: "var(--font-plus-jakarta), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[3px] focus:bg-[#1D4ED8] focus:text-white focus:text-xs focus:font-semibold"
      >
        {isTh ? "ข้ามไปยังเนื้อหาหลัก" : "Skip to main content"}
      </a>

      <div className="h-11 flex items-center justify-between gap-3 px-3 sm:px-6 text-[12px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/demos"
            className="inline-flex items-center gap-1.5 py-1.5 min-h-[36px] whitespace-nowrap font-medium text-[#F1F5F9] hover:text-[#60A5FA] transition-colors"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>{isTh ? "ทั้งหมด" : "Demos"}</span>
          </Link>
          <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>
          <span className="hidden sm:inline-flex items-center gap-2 text-slate-300 truncate">
            <OrigoLogoMark size={15} inkColor="#F8FAFC" accentColor="#3B82F6" title="Origoform" />
            <span className="font-semibold tracking-wider text-[11px] uppercase text-white">Origoform</span>
            <span className="text-slate-500">·</span>
            <span className="truncate">{brandName}</span>
          </span>
        </div>

        {/* Always-visible concept demo disclaimer on desktop & compact badge on mobile */}
        <span className="hidden lg:inline text-[11px] font-mono tracking-wide text-slate-300 whitespace-nowrap">
          {isTh
            ? `เว็บตัวอย่างแบรนด์สมมติ (ไม่ใช่งานลูกค้าจริง) · เริ่มต้น ${price.thb}`
            : `Concept Demo · Fictional Brand · Similar build from ${price.thb} / ${price.usd}`}
        </span>
        <span className="lg:hidden text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-slate-700 text-slate-300 whitespace-nowrap">
          {isTh ? "ตัวอย่างจำลอง" : "Concept Demo"}
        </span>

        <Link
          href={`/start?service=${slug === "kestrel" ? "landing-pages" : "business-websites"}&demo=${slug}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-[3px] text-[11px] font-semibold whitespace-nowrap transition-colors hover:bg-[#2563EB] shrink-0"
          style={{
            backgroundColor: "#1D4ED8",
            color: "#FFFFFF",
          }}
        >
          <span className="hidden sm:inline">
            {isTh ? "ขอทำเว็บสไตล์นี้" : "Request Similar Site"}
          </span>
          <span className="sm:hidden">{isTh ? "อยากได้แบบนี้" : "Build Similar"}</span>
          <ArrowRight size={11} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
