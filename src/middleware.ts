import { NextRequest, NextResponse } from "next/server";
import { isAuthorized, unauthorizedResponse } from "@/lib/auth";

// Protect /admin and /api/admin. Unauthenticated browser users go to /admin/login;
// API tools (curl, fetch) get a 401 with WWW-Authenticate so Basic still works.
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Always allow the login page + login API (with or without trailing slash)
  if (
    pathname === "/admin/login" ||
    pathname === "/admin/login/" ||
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/login/"
  ) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    if (isAuthorized(req)) return NextResponse.next();

    // Browser navigation → redirect to login
    const accept = req.headers.get("accept") || "";
    if (pathname.startsWith("/admin") && accept.includes("text/html")) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = `?next=${encodeURIComponent(pathname + search)}`;
      return NextResponse.redirect(url);
    }
    // API client → 401 + Basic challenge
    return unauthorizedResponse();
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
