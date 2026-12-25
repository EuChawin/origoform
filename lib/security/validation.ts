// Disallows ?, &, quotes, whitespace, and control chars to prevent mailto: parameter injection
export const SAFE_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 160 && SAFE_EMAIL_REGEX.test(value);
}

/** Strips CR/LF and C0 control chars from single-line metadata fields to prevent line/header spoofing. */
export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeUrl(
  value: string | null | undefined,
  options?: { allowMailto?: boolean }
): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const allowed = options?.allowMailto
      ? ["https:", "http:", "mailto:"]
      : ["https:", "http:"];
    if (!allowed.includes(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (typeof token !== "string" || token.trim().length === 0) return false;

  try {
    const formData = new URLSearchParams({ secret, response: token.trim() });
    if (remoteIp && remoteIp !== "unknown") {
      formData.set("remoteip", remoteIp);
    }
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
