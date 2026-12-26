import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        of: {
          bg: "var(--of-bg)",
          surface: "var(--of-surface)",
          surface2: "var(--of-surface-2)",
          border: "var(--of-border)",
          "border-strong": "var(--of-border-strong)",
          ink: "var(--of-ink)",
          "ink-2": "var(--of-ink-2)",
          "ink-3": "var(--of-ink-3)",
          accent: "var(--of-accent)",
          "accent-hover": "var(--of-accent-hover)",
          "accent-muted": "var(--of-accent-muted)",
          btn: "var(--of-btn-bg)",
          success: "var(--of-success)",
          warning: "var(--of-warning)",
        },
        accent: "var(--of-accent)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "var(--font-ibm-plex-sans-thai)", "system-ui", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "var(--font-ibm-plex-sans-thai)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: ["4rem", { lineHeight: "1.04", letterSpacing: "-0.035em" }],
        h1: ["2.75rem", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        h2: ["2rem", { lineHeight: "1.16", letterSpacing: "-0.025em" }],
        h3: ["1.375rem", { lineHeight: "1.28", letterSpacing: "-0.015em" }],
        "body-lg": ["1.0625rem", { lineHeight: "1.65" }],
        body: ["0.96875rem", { lineHeight: "1.62" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        caption: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        label: ["0.6875rem", { lineHeight: "1.2", letterSpacing: "0.1em" }],
      },
      /* Keep base Tailwind radius & shadow keys unchanged so standalone demos preserve their exact visual identities */
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
        xl: "32px",
        "of-none": "0px",
        "of-xs": "2px",
        "of-sm": "4px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        md: "0 4px 16px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)",
        lg: "0 16px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)",
        "of-panel": "0 1px 0 rgba(11,15,23,0.04), 0 12px 32px -12px rgba(11,15,23,0.08)",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
