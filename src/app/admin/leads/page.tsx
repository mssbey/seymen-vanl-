import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CONDITIONS } from "@/components/chatbot/chatLogic";
import type { ConditionKey } from "@/components/chatbot/types";

export const dynamic = "force-dynamic";

const SOURCE_LABELS: Record<string, { label: string; cls: string }> = {
  chatbot: { label: "Chatbot", cls: "bg-violet-100 text-violet-700" },
  qr: { label: "QR", cls: "bg-amber-100 text-amber-700" },
  manual: { label: "Manuel", cls: "bg-slate-100 text-slate-700" },
};

function fmtDate(d: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default async function LeadsPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const q = (searchParams?.q ?? "").trim();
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

  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || "905000000000";

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Müşteriler</h1>
          <p className="text-sm text-slate-500 mt-1">
            Toplam <strong>{leads.length}</strong> kayıt
          </p>
        </div>
        <form className="flex gap-2" action="/admin/leads">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Ara: ad, telefon, şehir…"
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm w-72 focus:outline-none focus:ring-2 focus:ring-violet-300"
          />
          <button className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-800">
            Ara
          </button>
        </form>
      </header>

      <div className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Ad Soyad</th>
                <th className="text-left px-4 py-3">Telefon</th>
                <th className="text-left px-4 py-3">Şehir</th>
                <th className="text-left px-4 py-3">Konu</th>
                <th className="text-left px-4 py-3">Kaynak</th>
                <th className="text-left px-4 py-3">Tarih</th>
                <th className="text-right px-4 py-3">Aksiyonlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    Kayıt bulunamadı.
                  </td>
                </tr>
              )}
              {leads.map((l) => {
                const cond = l.condition as ConditionKey | null;
                const src = SOURCE_LABELS[l.source] ?? SOURCE_LABELS.manual;
                const phoneDigits = l.phone.replace(/\D/g, "");
                return (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/leads/${l.id}`}
                        className="font-medium text-slate-900 hover:text-violet-700"
                      >
                        {l.name}
                      </Link>
                      {l._count.appointments > 0 && (
                        <span className="ml-2 inline-block text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                          {l._count.appointments} randevu
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{l.phone}</td>
                    <td className="px-4 py-3 text-slate-700">{l.city ?? "—"}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {cond && CONDITIONS[cond] ? CONDITIONS[cond].label : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${src.cls}`}>
                        {src.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{fmtDate(l.createdAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <a
                          href={`tel:${phoneDigits}`}
                          title="Ara"
                          className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 inline-flex items-center justify-center"
                        >
                          📞
                        </a>
                        <a
                          href={`https://wa.me/${phoneDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp"
                          className="w-8 h-8 rounded-md bg-emerald-100 hover:bg-emerald-200 inline-flex items-center justify-center"
                        >
                          💬
                        </a>
                        <Link
                          href={`/admin/leads/${l.id}`}
                          title="Detay"
                          className="w-8 h-8 rounded-md bg-violet-100 hover:bg-violet-200 inline-flex items-center justify-center"
                        >
                          👁
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* hide unused var warn */}
      <span className="hidden">{wa}</span>
    </div>
  );
}
