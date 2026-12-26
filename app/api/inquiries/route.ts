import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import {
  isValidEmail,
  sanitizeUrl,
  stripHeaderNewlines,
  verifyTurnstileToken,
} from "@/lib/security/validation";

const ALLOWED_SERVICES = new Set([
  "landing-pages",
  "business-websites",
  "website-refresh",
  "care-retainer",
  "other",
  "web-development",
  "ai-automation",
  "software-mvp",
  "consulting",
]);

const ALLOWED_MARKETS = new Set(["THB", "USD"]);
const MAX_BODY_BYTES = 32_768;

function getAllowedOrigins(request: Request): Set<string> {
  const allowed = new Set<string>();
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://origoform.vercel.app").replace(/\/+$/, "");
  allowed.add(siteUrl);
  try {
    allowed.add(new URL(request.url).origin);
  } catch {
    // ignore malformed URL
  }
  if (process.env.NODE_ENV !== "production") {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
  }
  return allowed;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function normalizeOptionalUrl(raw: string): string | null {
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return sanitizeUrl(candidate);
}

export async function POST(request: Request) {
  // Enforce JSON Content-Type to prevent preflight-free cross-site text/plain floods
  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported content type. Use application/json." },
      { status: 415 }
    );
  }

  // Enforce Origin check when header is present
  const origin = request.headers.get("origin");
  if (origin && !getAllowedOrigins(request).has(origin)) {
    return NextResponse.json({ error: "Origin not allowed." }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`inquiries:${ip}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const rawText = await request.text();
    const byteLength = new TextEncoder().encode(rawText).byteLength;
    if (byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large." }, { status: 413 });
    }
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Silent honeypot drop for bots
  if (cleanString(body._gotcha, 200).length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
  }

  const turnstileOk = await verifyTurnstileToken(body.turnstile_token, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: "Verification failed. Please try again." },
      { status: 400 }
    );
  }

  const name = stripHeaderNewlines(cleanString(body.name, 120));
  const email = stripHeaderNewlines(cleanString(body.email, 160));
  const company = stripHeaderNewlines(cleanString(body.company, 160)) || null;
  const contactHandle = stripHeaderNewlines(cleanString(body.contact_handle, 80)) || null;
  const businessType = stripHeaderNewlines(cleanString(body.business_type, 80)) || null;
  const preferredLanguage = stripHeaderNewlines(cleanString(body.preferred_language, 40)) || null;
  const rawReferenceUrl = stripHeaderNewlines(cleanString(body.reference_url, 400));
  const referenceUrl = normalizeOptionalUrl(rawReferenceUrl);
  const serviceType = stripHeaderNewlines(
    cleanString(body.service_type, 40) || "landing-pages"
  );
  const rawMarket = stripHeaderNewlines(cleanString(body.market, 10)) || "THB";
  const budgetRange = stripHeaderNewlines(cleanString(body.budget_range, 80)) || null;
  const timeline = stripHeaderNewlines(cleanString(body.timeline, 80)) || null;
  const sourceChannel = stripHeaderNewlines(cleanString(body.source_channel, 80)) || null;
  const rawSummary = cleanString(body.project_summary, 4000);

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!email || !isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!ALLOWED_SERVICES.has(serviceType)) {
    fieldErrors.service_type = "Please choose a valid service.";
  }
  if (!ALLOWED_MARKETS.has(rawMarket)) {
    fieldErrors.market = "Invalid market selection.";
  }
  if (rawSummary.length < 10) {
    fieldErrors.project_summary =
      "Please share at least a short sentence (10+ characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const metaLines: string[] = ["Origin Site: origoform"];
  if (contactHandle) metaLines.push(`LINE / Phone: ${contactHandle}`);
  if (businessType) metaLines.push(`Business Type: ${businessType}`);
  if (preferredLanguage) metaLines.push(`Website Language: ${preferredLanguage}`);
  if (referenceUrl) metaLines.push(`Existing / Reference Site: ${referenceUrl}`);
  const projectSummary = `${metaLines.join("\n")}\n\n${rawSummary}`.slice(0, 4000);

  let savedId: string | null = null;
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && serviceRoleKey) {
    try {
      const supabase = createClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data, error } = await supabase
        .from("inquiries")
        .insert({
          name,
          email,
          company,
          service_type: serviceType,
          market: rawMarket,
          budget_range: budgetRange,
          timeline,
          project_summary: projectSummary,
          source_channel: sourceChannel,
        })
        .select("id")
        .single();

      if (error) {
        console.error("[origoform:inquiries:insert]", error.code ?? "error");
      } else {
        savedId = (data as { id?: string } | null)?.id ?? null;
      }
    } catch {
      console.error("[origoform:inquiries:supabase] request failed");
    }
  } else {
    console.warn("[origoform:inquiries:supabase-skipped] missing credentials");
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  let notified = false;

  if (formspreeEndpoint) {
    try {
      const notifyRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[Origoform Inquiry] ${serviceType} — ${name}`,
          name,
          email,
          company: company || "—",
          contact_handle: contactHandle || "—",
          business_type: businessType || "—",
          preferred_language: preferredLanguage || "—",
          reference_url: referenceUrl || "—",
          service_type: serviceType,
          market: rawMarket,
          budget_range: budgetRange || "—",
          timeline: timeline || "—",
          source_channel: sourceChannel || "—",
          message: projectSummary,
        }),
        signal: AbortSignal.timeout(5000),
      });
      notified = notifyRes.ok;
      if (!notifyRes.ok) {
        console.error("[origoform:inquiries:formspree-notify] non-ok", notifyRes.status);
      }
    } catch {
      console.error("[origoform:inquiries:formspree-notify] request failed");
    }
  } else {
    console.warn("[origoform:inquiries:formspree-skipped] missing FORMSPREE_ENDPOINT env var");
  }

  if (!savedId && !notified) {
    return NextResponse.json(
      { error: "Unable to send inquiry right now. Please email directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, id: savedId }, { status: 201 });
}
