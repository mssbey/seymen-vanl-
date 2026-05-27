import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CONDITIONS } from "@/components/chatbot/chatLogic";
import type { ConditionKey } from "@/components/chatbot/types";
import AppointmentStatus from "../leads/[id]/AppointmentStatus";
import AppointmentNotesEditor from "./AppointmentNotesEditor";

export const dynamic = "force-dynamic";

const STATUS_META: Record<
  string,
  { label: string; cls: string; dot: string }
> = {
  pending: {
    label: "Bekliyor",
    cls: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
  },
  confirmed: {
    label: "Onaylandı",
    cls: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  cancelled: {
    label: "İptal",
    cls: "bg-rose-50 text-rose-800 ring-rose-200",
    dot: "bg-rose-500",
  },
  completed: {
    label: "Tamamlandı",
    cls: "bg-slate-100 text-slate-700 ring-slate-300",
    dot: "bg-slate-400",
  },
};

const STATUS_ORDER = ["pending", "confirmed", "cancelled", "completed"] as const;

function fmtRel(d: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams?: { status?: string; q?: string };
}) {
  const statusFilter = (searchParams?.status ?? "").trim();
  const q = (searchParams?.q ?? "").trim();

  const where: {
    status?: string;
    lead?: {
      OR: Array<{ name?: { contains: string }; phone?: { contains: string }; city?: { contains: string } }>;
    };
  } = {};
  if (STATUS_ORDER.includes(statusFilter as (typeof STATUS_ORDER)[number])) {
    where.status = statusFilter;
  }
  if (q) {
    where.lead = {
      OR: [
        { name: { contains: q } },
        { phone: { contains: q } },
        { city: { contains: q } },
      ],
    };
  }

  const [counts, appointments] = await Promise.all([
    prisma.appointment.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
    prisma.appointment.findMany({
      where,
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: {
        lead: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
            city: true,
            condition: true,
            symptoms: true,
            ageGroup: true,
          },
        },
      },
      take: 300,
    }),
  ]);

  const countByStatus: Record<string, number> = {};
  let total = 0;
  for (const c of counts) {
    countByStatus[c.status] = c._count._all;
    total += c._count._all;
  }

  const buildHref = (status?: string) => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const s = params.toString();
    return `/admin/appointments${s ? `?${s}` : ""}`;
  };

  // Group by status for visual sections
  const grouped: Record<string, typeof appointments> = {
    pending: [],
    confirmed: [],
    cancelled: [],
    completed: [],
  };
  for (const a of appointments) {
    (grouped[a.status] ??= []).push(a);
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Randevular</h1>
          <p className="text-sm text-slate-500 mt-1">
            Toplam <strong>{total}</strong> randevu kaydı
          </p>
        </div>
        <form className="flex gap-2" action="/admin/appointments">
          {statusFilter && <input type="hidden" name="status" value={statusFilter} />}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Müşteri ara: ad, telefon…"
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm w-64 focus:outline-none focus:ring-2 focus:ring-violet-300"
          />
          <button className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-800">
            Ara
          </button>
        </form>
      </header>

      {/* Status filter pills */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={buildHref()}
          className={`px-3 py-1.5 rounded-full text-sm ring-1 transition-all ${
            !statusFilter
              ? "bg-slate-900 text-white ring-slate-900"
              : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
          }`}
        >
          Tümü <span className="opacity-70">· {total}</span>
        </Link>
        {STATUS_ORDER.map((s) => {
          const meta = STATUS_META[s];
          const active = statusFilter === s;
          return (
            <Link
              key={s}
              href={buildHref(s)}
              className={`px-3 py-1.5 rounded-full text-sm ring-1 transition-all flex items-center gap-2 ${
                active
                  ? "bg-slate-900 text-white ring-slate-900"
                  : `${meta.cls} hover:brightness-95`
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
              {meta.label}
              <span className="opacity-70">· {countByStatus[s] ?? 0}</span>
            </Link>
          );
        })}
      </div>

      {/* Sections */}
      {appointments.length === 0 ? (
        <div className="bg-white rounded-2xl ring-1 ring-slate-200 p-12 text-center">
          <p className="text-slate-500">Bu filtreye uygun randevu bulunamadı.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {STATUS_ORDER.map((s) => {
            const items = grouped[s];
            if (!items || items.length === 0) return null;
            // If a status filter is active, hide other sections
            if (statusFilter && statusFilter !== s) return null;
            const meta = STATUS_META[s];
            return (
              <section key={s} className="space-y-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-600">
                  <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                  {meta.label}
                  <span className="text-slate-400 font-normal">· {items.length}</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {items.map((a) => {
                    const cond = a.lead.condition as ConditionKey | null;
                    const conditionLabel =
                      cond && CONDITIONS[cond] ? CONDITIONS[cond].label : null;
                    const phoneDigits = a.lead.phone.replace(/\D/g, "");
                    const waText = encodeURIComponent(
                      `Merhaba ${a.lead.name.split(" ")[0]}, Seymen Vanlı kliniğinden yazıyorum. ${a.date || "Randevunuz"} ${a.time || ""} hakkında bilgi vermek istiyorum.`
                    );
                    let symptoms: string[] = [];
                    try {
                      symptoms = a.lead.symptoms ? JSON.parse(a.lead.symptoms) : [];
                    } catch {
                      symptoms = [];
                    }
                    return (
                      <article
                        key={a.id}
                        className="bg-white rounded-2xl ring-1 ring-slate-200 p-5 hover:shadow-sm transition-shadow"
                      >
                        {/* Top row: lead + date */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-teal-400 to-violet-500 text-white flex items-center justify-center font-bold">
                              {a.lead.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <Link
                                href={`/admin/leads/${a.lead.id}`}
                                className="font-semibold text-slate-900 hover:text-violet-700 truncate block"
                              >
                                {a.lead.name}
                              </Link>
                              <p className="text-xs text-slate-500 mt-0.5">
                                📞 {a.lead.phone}
                                {a.lead.city ? ` · 🌍 ${a.lead.city}` : ""}
                              </p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-lg font-bold text-slate-900 leading-tight">
                              {a.date || "—"}
                            </div>
                            <div className="text-xs text-slate-500">{a.time || "—"}</div>
                          </div>
                        </div>

                        {/* Tags */}
                        {(conditionLabel || a.lead.ageGroup || symptoms.length > 0) && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {conditionLabel && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 ring-1 ring-violet-100">
                                🧩 {conditionLabel}
                              </span>
                            )}
                            {a.lead.ageGroup && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-600 ring-1 ring-slate-200">
                                👤 {a.lead.ageGroup}
                              </span>
                            )}
                            {symptoms.slice(0, 3).map((sym, i) => (
                              <span
                                key={i}
                                className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-600 ring-1 ring-slate-200"
                              >
                                {sym}
                              </span>
                            ))}
                            {symptoms.length > 3 && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-500">
                                +{symptoms.length - 3}
                              </span>
                            )}
                          </div>
                        )}

                        {a.notes && (
                          <p className="mt-3 text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 whitespace-pre-wrap">
                            {a.notes}
                          </p>
                        )}

                        {/* Status controls */}
                        <div className="mt-4 pt-3 border-t border-slate-100">
                          <AppointmentStatus id={a.id} status={a.status} />
                        </div>

                        {/* Notes editor */}
                        <div className="mt-3">
                          <AppointmentNotesEditor
                            appointmentId={a.id}
                            initialNotes={a.notes ?? ""}
                          />
                        </div>

                        {/* Actions */}
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                          <a
                            href={`tel:${phoneDigits}`}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                          >
                            📞 Ara
                          </a>
                          <a
                            href={`https://wa.me/${phoneDigits}?text=${waText}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600"
                          >
                            💬 WhatsApp
                          </a>
                          {a.lead.email && (
                            <a
                              href={`mailto:${a.lead.email}`}
                              className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                            >
                              ✉️ E-posta
                            </a>
                          )}
                          <Link
                            href={`/admin/leads/${a.lead.id}`}
                            className="px-3 py-1.5 rounded-lg bg-violet-100 text-violet-700 hover:bg-violet-200 ml-auto"
                          >
                            Detay →
                          </Link>
                        </div>

                        <div className="mt-3 text-[11px] text-slate-400 text-right">
                          Oluşturuldu: {fmtRel(a.createdAt)}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
