import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24 of-grid-bg">
      <div
        className="max-w-lg w-full border p-10 text-center"
        style={{
          backgroundColor: "var(--of-surface)",
          borderColor: "var(--of-border)",
        }}
      >
        <div className="flex justify-center mb-6">
          <OrigoLogoMark size={40} inkColor="var(--of-ink)" accentColor="var(--of-accent)" />
        </div>
        <p className="section-label justify-center mb-3">404 · Not Found</p>
        <h1
          className="font-display text-h1 font-bold tracking-tight mb-4"
          style={{ color: "var(--of-ink)" }}
        >
          Page not found.
        </h1>
        <p
          className="text-body mb-8 leading-relaxed"
          style={{ color: "var(--of-ink-2)" }}
        >
          The page you are looking for may have moved or does not exist. Explore our live demos or return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Home
          </Link>
          <Link href="/demos" className="btn-ghost">
            Explore Demos
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
