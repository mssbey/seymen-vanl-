import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getTRTodayRange } from "@/lib/dates";
import { CONDITIONS } from "@/components/chatbot/chatLogic";
import type { ConditionKey } from "@/components/chatbot/types";

export const dynamic = "force-dynamic";

function fmtDate(d: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function StatCard({
  label,
  value,
  hint,
  tone = "default",
  icon,
}: {
  label: string;
  value: number | string;
  hint?: string;
  tone?: "default" | "warn" | "good";
  icon: React.ReactNode;
}) {
  const styles = {
    warn: {
      bg: "bg-amber-50",
      ring: "ring-amber-200",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      valueColor: "text-amber-700",
    },
    good: {
      bg: "bg-emerald-50",
      ring: "ring-emerald-200",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      valueColor: "text-emerald-700",
    },
    default: {
      bg: "bg-white",
      ring: "ring-slate-200",
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
      valueColor: "text-slate-900",
    },
  }[tone];

  return (
    <div className={`rounded-2xl ring-1 ${styles.ring} ${styles.bg} p-5 flex items-start gap-4 shadow-sm`}>
      <div className={`w-10 h-10 rounded-xl ${styles.iconBg} ${styles.iconColor} flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</div>
        <div className={`mt-0.5 text-3xl font-bold ${styles.valueColor}`}>{value}</div>
        {hint && <div className="mt-0.5 text-xs text-slate-400">{hint}</div>}
      </div>
    </div>
  );
}

const statusStyles: Record<string, { dot: string; badge: string; label: string }> = {
  confirmed: { dot: "bg-emerald-500", badge: "bg-emerald-100 text-emerald-700", label: "Onaylandı" },
  cancelled: { dot: "bg-rose-500", badge: "bg-rose-100 text-rose-700", label: "İptal" },
  pending: { dot: "bg-amber-500", badge: "bg-amber-100 text-amber-700", label: "Bekliyor" },
};

export default async function AdminDashboard() {
  const { start, end } = getTRTodayRange();

  const [
    totalLeads,
    todaysLeads,
    pendingAppointments,
    confirmedAppointments,
    recentLeads,
    todaysAppointments,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: start, lt: end } } }),
    prisma.appointment.count({ where: { status: "pending" } }),
    prisma.appointment.count({ where: { status: "confirmed" } }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.appointment.findMany({
      where: { createdAt: { gte: start, lt: end } },
      orderBy: { createdAt: "desc" },
      include: { lead: { select: { id: true, name: true, phone: true } } },
      take: 20,
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            {new Intl.DateTimeFormat("tr-TR", { dateStyle: "full" }).format(new Date())}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)" }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Yeni Müşteri
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Toplam Müşteri"
          value={totalLeads}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <StatCard
          label="Bugün Yeni"
          value={todaysLeads}
          tone="good"
          hint="Bugün gelen"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <StatCard
          label="Bekleyen Randevu"
          value={pendingAppointments}
          tone={pendingAppointments > 0 ? "warn" : "default"}
          hint="Onay bekliyor"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          label="Onaylı Randevu"
          value={confirmedAppointments}
          tone="good"
          hint="Tüm onaylananlar"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent leads */}
        <section className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
          <header className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-100 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="font-semibold text-slate-900 text-sm">Son Gelen Müşteriler</h2>
            </div>
            <Link
              href="/admin/leads"
              className="text-xs font-medium text-violet-600 hover:text-violet-700 flex items-center gap-1"
            >
              Tümünü gör
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </header>
          {recentLeads.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-sm text-slate-500">Henüz müşteri yok.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-50">
              {recentLeads.map((l) => {
                const cond = l.condition as ConditionKey | null;
                const initials = l.name
                  .split(" ")
                  .map((w) => w.charAt(0))
                  .slice(0, 2)
                  .join("")
                  .toUpperCase();
                return (
                  <li key={l.id}>
                    <Link
                      href={`/admin/leads/${l.id}`}
                      className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors"
                    >
                      <div
                        className="w-9 h-9 rounded-full text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm"
                        style={{ background: "linear-gradient(135deg, #00C2A8, #7B61FF)" }}
                      >
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-slate-900 truncate">{l.name}</div>
                        <div className="text-xs text-slate-400 truncate">
                          {l.phone}
                          {l.city ? ` · ${l.city}` : ""}
                          {cond && CONDITIONS[cond] ? ` · ${CONDITIONS[cond].label}` : ""}
                        </div>
                      </div>
                      <div className="text-xs text-slate-400 shrink-0">{fmtDate(l.createdAt)}</div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Today's appointments */}
        <section className="bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm overflow-hidden">
          <header className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-100 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="font-semibold text-slate-900 text-sm">Bugünkü Randevular</h2>
            </div>
            <Link
              href="/admin/appointments"
              className="text-xs font-medium text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              Tümünü gör
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </header>
          {todaysAppointments.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm text-slate-500">Bugün randevu yok.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-50">
              {todaysAppointments.map((a) => {
                const s = statusStyles[a.status] ?? statusStyles.pending;
                return (
                  <li key={a.id} className="px-5 py-3.5 flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${s.dot}`} />
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/admin/leads/${a.lead.id}`}
                        className="text-sm font-medium text-slate-900 hover:text-violet-600 transition-colors"
                      >
                        {a.lead.name}
                      </Link>
                      <div className="text-xs text-slate-400">
                        {a.date || "Tarih yok"} · {a.time || "—"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.badge}`}>
                        {s.label}
                      </span>
                      <a
                        href={`tel:${a.lead.phone}`}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-emerald-100 hover:text-emerald-700 flex items-center justify-center transition-colors text-slate-500"
                        title={`${a.lead.phone} numaralı kişiyi ara`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
