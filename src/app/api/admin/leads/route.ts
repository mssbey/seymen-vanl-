import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// GET /api/admin/leads — list all leads (newest first)
export async function GET(req: Request) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim() || "";
  const where = q
    ? {
        OR: [
          { name: { contains: q } },
          { phone: { contains: q } },
          { email: { contains: q } },
          { city: { contains: q } },
        ],
      }
    : {};

  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      appointments: { orderBy: { createdAt: "desc" }, take: 1 },
      _count: { select: { messages: true, appointments: true } },
    },
    take: 200,
  });

  return NextResponse.json({ ok: true, leads });
}
