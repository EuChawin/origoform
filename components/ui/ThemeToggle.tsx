"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className={cn("w-11 h-11 rounded-[3px] shrink-0", className)} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-pressed={isDark}
      aria-label={
        lang === "th"
          ? isDark
            ? "เปลี่ยนเป็นโหมดสว่าง"
            : "เปลี่ยนเป็นโหมดมืด"
          : isDark
          ? "Switch to light theme"
          : "Switch to dark theme"
      }
      className={cn(
        "flex items-center justify-center w-11 h-11 rounded-[3px] border border-transparent shrink-0 transition-colors duration-150",
        "hover:bg-[var(--of-surface-2)] hover:border-[var(--of-border)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--of-accent)]",
        className
      )}
    >
      {isDark ? (
        <Sun size={16} aria-hidden="true" style={{ color: "var(--of-ink-2)" }} />
      ) : (
        <Moon size={16} aria-hidden="true" style={{ color: "var(--of-ink-2)" }} />
      )}
    </button>
  );
}
