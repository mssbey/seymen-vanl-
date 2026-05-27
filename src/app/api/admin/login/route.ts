import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkCredentials, expectedSessionToken } from "@/lib/auth";

// POST /api/admin/login  { user, pass } → sets cookie
export async function POST(req: Request) {
  let body: { user?: string; pass?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const user = (body.user ?? "").trim();
  const pass = body.pass ?? "";
  if (!checkCredentials(user, pass)) {
    return NextResponse.json(
      { ok: false, error: "Kullanıcı adı veya parola hatalı" },
      { status: 401 }
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, expectedSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return res;
}

// DELETE /api/admin/login → logout
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
