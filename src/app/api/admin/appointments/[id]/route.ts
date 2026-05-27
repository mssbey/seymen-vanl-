import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// PATCH /api/admin/appointments/[id]
// Body: { status?: "pending"|"confirmed"|"cancelled"|"completed", notes?: string }
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const id = Number(params.id);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  }
  let body: { status?: string; notes?: string | null } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const allowed = ["pending", "confirmed", "cancelled", "completed"];
  const status =
    typeof body.status === "string" && allowed.includes(body.status)
      ? body.status
      : undefined;

  const updated = await prisma.appointment.update({
    where: { id },
    data: {
      status,
      notes: typeof body.notes === "string" ? body.notes : undefined,
    },
  });
  return NextResponse.json({ ok: true, appointment: updated });
}
