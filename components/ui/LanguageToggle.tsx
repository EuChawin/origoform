"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={lang === "th" ? "สลับภาษา" : "Language"}
      className={cn(
        "inline-flex items-center p-0.5 rounded-[3px] border text-[11px] font-mono font-semibold shrink-0",
        className
      )}
      style={{
        background: "var(--of-surface)",
        borderColor: "var(--of-border)",
      }}
    >
      {(["en", "th"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            aria-label={code === "en" ? "Switch language to English" : "เปลี่ยนภาษาเป็นภาษาไทย"}
            onClick={() => setLang(code)}
            className={cn(
              "min-w-[38px] min-h-[40px] px-2.5 rounded-[2px] leading-none transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--of-accent)]",
              !active && "text-[var(--of-ink-2)] hover:text-[var(--of-ink)]"
            )}
            style={
              active
                ? { backgroundColor: "var(--of-ink)", color: "var(--of-bg)" }
                : undefined
            }
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
