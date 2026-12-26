import { cn } from "@/lib/utils";

/**
 * Origoform — "Origin Axis" custom geometric brand mark.
 * Two interlocking architectural L-brackets enclosing a central Origin square.
 */
export function OrigoLogoMark({
  size = 24,
  className,
  inkColor = "currentColor",
  accentColor = "var(--of-accent)",
  title = "Origoform",
}: {
  size?: number;
  className?: string;
  inkColor?: string;
  accentColor?: string;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      role="img"
      aria-label={title}
    >
      <path d="M8 8 H42 V18 H18 V42 H8 Z" fill={inkColor} />
      <path d="M56 56 H22 V46 H46 V22 H56 Z" fill={inkColor} />
      <rect x="26" y="26" width="12" height="12" fill={accentColor} />
    </svg>
  );
}

export function OrigoHorizontalLogo({
  markSize = 24,
  textClassName,
  className,
  inkColor = "var(--of-ink)",
  accentColor = "var(--of-accent)",
}: {
  markSize?: number;
  textClassName?: string;
  className?: string;
  inkColor?: string;
  accentColor?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <OrigoLogoMark
        size={markSize}
        inkColor={inkColor}
        accentColor={accentColor}
        title="Origoform logo mark"
      />
      <span
        className={cn(
          "font-display font-bold uppercase tracking-[0.14em] leading-none",
          textClassName ?? "text-[0.95rem]"
        )}
        style={{ color: inkColor }}
      >
        ORIGOFORM
      </span>
    </span>
  );
}
