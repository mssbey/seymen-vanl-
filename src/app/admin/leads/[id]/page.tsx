import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CONDITIONS } from "@/components/chatbot/chatLogic";
import type { ConditionKey } from "@/components/chatbot/types";
import NotesEditor from "./NotesEditor";
import AppointmentStatus from "./AppointmentStatus";

export const dynamic = "force-dynamic";

function fmt(d: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}

function parseSymptoms(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

export default async function LeadDetail({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const lead = await prisma.lead.findUnique({
    where: { id },
    include: {
      appointments: { orderBy: { createdAt: "desc" } },
      messages: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!lead) notFound();

  const cond = lead.condition as ConditionKey | null;
  const symptoms = parseSymptoms(lead.symptoms);
  const phoneDigits = lead.phone.replace(/\D/g, "");
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || phoneDigits;
  const waText = encodeURIComponent(
    `Merhaba ${lead.name.split(" ")[0]}, Seymen Vanlı kliniğinden yazıyorum. Randevu talebiniz hakkında bilgi vermek istiyorum.`
  );

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="text-sm text-slate-500">
        <Link href="/admin/leads" className="hover:underline">
          ← Müşteriler
        </Link>
      </div>

      {/* Header card */}
      <header className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 flex items-start gap-5 flex-wrap">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-violet-500 text-white flex items-center justify-center text-2xl font-bold">
          {lead.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-[220px]">
          <h1 className="text-xl font-bold text-slate-900">{lead.name}</h1>
          <div className="mt-1 text-sm text-slate-600 space-x-2">
            <span>📞 {lead.phone}</span>
            {lead.email && <span>· ✉️ {lead.email}</span>}
            {lead.city && <span>· 🌍 {lead.city}</span>}
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Kayıt: {fmt(lead.createdAt)} · Kaynak: <strong>{lead.source}</strong>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`tel:${phoneDigits}`}
            className="px-3 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-800"
          >
            📞 Ara
          </a>
          <a
            href={`https://wa.me/${phoneDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-lg bg-emerald-500 text-white text-sm hover:bg-emerald-600"
          >
            💬 WhatsApp
          </a>
          {lead.email && (
            <a
              href={`mailto:${lead.email}`}
              className="px-3 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm hover:bg-slate-200"
            >
              ✉️ E-posta
            </a>
          )}
          {/* hide WA env var unused warn */}
          <span className="hidden">{wa}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — main details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Detected condition */}
          {cond && CONDITIONS[cond] && (
            <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-5">
              <h2 className="font-semibold text-slate-900 mb-2">🧩 Tespit Edilen Durum</h2>
              <div className="text-sm text-slate-700">
                <strong className="text-violet-700">{CONDITIONS[cond].label}</strong>
              </div>
              <p className="text-sm text-slate-600 mt-2">{CONDITIONS[cond].explanation}</p>
              <p className="text-sm text-slate-600 mt-2">💡 {CONDITIONS[cond].recommendation}</p>
            </section>
          )}

          {/* Symptoms / context */}
          {(symptoms.length > 0 || lead.ageGroup || lead.duration) && (
            <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-5">
              <h2 className="font-semibold text-slate-900 mb-3">📋 Bağlam</h2>
              <dl className="grid grid-cols-2 gap-y-2 text-sm">
                {lead.ageGroup && (
                  <>
                    <dt className="text-slate-500">Yaş Grubu</dt>
                    <dd className="text-slate-900">{lead.ageGroup}</dd>
                  </>
                )}
                {lead.duration && (
                  <>
                    <dt className="text-slate-500">Süre</dt>
                    <dd className="text-slate-900">{lead.duration}</dd>
                  </>
                )}
                {symptoms.length > 0 && (
                  <>
                    <dt className="text-slate-500">Belirtiler</dt>
                    <dd className="text-slate-900 flex flex-wrap gap-1">
                      {symptoms.map((s, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </>
                )}
              </dl>
            </section>
          )}

          {/* Chatbot transcript */}
          <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-5">
            <h2 className="font-semibold text-slate-900 mb-3">💬 Sohbet Geçmişi</h2>
            {lead.messages.length === 0 ? (
              <p className="text-sm text-slate-500">Sohbet kaydı yok.</p>
            ) : (
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {lead.messages.map((m) => {
                  const isUser = m.sender === "user";
                  const isAdmin = m.sender === "admin";
                  return (
                    <div
                      key={m.id}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                          isUser
                            ? "bg-violet-600 text-white rounded-br-md"
                            : isAdmin
                            ? "bg-emerald-500 text-white rounded-bl-md"
                            : "bg-slate-100 text-slate-800 rounded-bl-md"
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{m.text}</div>
                        <div
                          className={`text-[10px] mt-1 ${
                            isUser || isAdmin ? "text-white/70" : "text-slate-500"
                          }`}
                        >
                          {fmt(m.createdAt)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right — sidebar */}
        <aside className="space-y-6">
          {/* Appointments */}
          <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-5">
            <h2 className="font-semibold text-slate-900 mb-3">📅 Randevular</h2>
            {lead.appointments.length === 0 ? (
              <p className="text-sm text-slate-500">Randevu yok.</p>
            ) : (
              <ul className="space-y-3">
                {lead.appointments.map((a) => (
                  <li key={a.id} className="border border-slate-100 rounded-xl p-3">
                    <div className="text-sm font-medium text-slate-900">
                      {a.date || "—"} · {a.time || "—"}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 mb-2">
                      Oluşturuldu: {fmt(a.createdAt)}
                    </div>
                    <AppointmentStatus id={a.id} status={a.status} />
                    {a.notes && (
                      <p className="mt-2 text-xs text-slate-600 whitespace-pre-wrap">{a.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Admin notes */}
          <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-5">
            <h2 className="font-semibold text-slate-900 mb-3">📝 Yönetici Notları</h2>
            <NotesEditor leadId={lead.id} initialNotes={lead.notes ?? ""} />
          </section>
        </aside>
      </div>
    </div>
  );
}
