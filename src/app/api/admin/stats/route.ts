import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { getTRTodayRange } from "@/lib/dates";

// GET /api/admin/stats — dashboard summary
export async function GET(req: Request) {
  const authError = requireAdmin(req);
  if (authError) return authError;

  const { start, end } = getTRTodayRange();

  const [totalLeads, todaysLeads, pendingAppointments, recentLeads, todaysAppointments] =
    await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: start, lt: end } } }),
      prisma.appointment.count({ where: { status: "pending" } }),
      prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
        take: 8,
        select: {
          id: true,
          name: true,
          phone: true,
          city: true,
          source: true,
          condition: true,
          createdAt: true,
        },
      }),
      prisma.appointment.findMany({
        where: { createdAt: { gte: start, lt: end } },
        orderBy: { createdAt: "desc" },
        include: { lead: { select: { id: true, name: true, phone: true } } },
        take: 20,
      }),
    ]);

  return NextResponse.json({
    ok: true,
    stats: {
      totalLeads,
      todaysLeads,
      pendingAppointments,
      todaysAppointmentsCount: todaysAppointments.length,
    },
    recentLeads,
    todaysAppointments,
  });
}
