// Cookie-based admin auth — works reliably across browsers/extensions.
// Credentials still come from .env (ADMIN_USER / ADMIN_PASSWORD).
import { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE = "sv_admin_session";
const REALM = "Seymen Admin";

function getCredsFromEnv() {
  return {
    user: process.env.ADMIN_USER || "admin",
    pass: process.env.ADMIN_PASSWORD || "",
  };
}

/** Token stored in the cookie. Rotates automatically when the password changes. */
export function expectedSessionToken(): string {
  const { user, pass } = getCredsFromEnv();
  return Buffer.from(`v1:${user}:${pass}`).toString("base64");
}

export function checkBasicHeader(header: string | null): boolean {
  if (!header || !header.toLowerCase().startsWith("basic ")) return false;
  try {
    const decoded =
      typeof atob === "function"
        ? atob(header.slice(6).trim())
        : Buffer.from(header.slice(6).trim(), "base64").toString("utf8");
    const idx = decoded.indexOf(":");
    if (idx < 0) return false;
    const u = decoded.slice(0, idx);
    const p = decoded.slice(idx + 1);
    const { user, pass } = getCredsFromEnv();
    return !!pass && u === user && p === pass;
  } catch {
    return false;
  }
}

export function checkCredentials(user: string, pass: string): boolean {
  const env = getCredsFromEnv();
  return !!env.pass && user === env.user && pass === env.pass;
}

/** Accepts either a valid session cookie or a Basic Auth header. */
export function isAuthorized(req: NextRequest | Request): boolean {
  const expected = expectedSessionToken();

  // Cookie check (NextRequest in middleware)
  const nextCookies = (req as NextRequest).cookies;
  if (nextCookies && typeof nextCookies.get === "function") {
    const cookie = nextCookies.get(ADMIN_COOKIE)?.value;
    if (cookie && cookie === expected) return true;
  } else {
    const cookieHeader = (req as Request).headers.get("cookie") || "";
    const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`));
    if (match && decodeURIComponent(match[1]) === expected) return true;
  }

  // Fallback: Basic Auth header (for API tools / curl)
  const authHeader = (req as Request).headers.get("authorization");
  return checkBasicHeader(authHeader);
}

export function unauthorizedResponse(): NextResponse {
  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${REALM}", charset="UTF-8"`,
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export function requireAdmin(req: Request): NextResponse | null {
  if (isAuthorized(req)) return null;
  return unauthorizedResponse();
}
