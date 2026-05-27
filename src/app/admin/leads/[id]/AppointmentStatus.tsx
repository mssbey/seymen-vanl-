"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const STATUSES = [
  { value: "pending", label: "Bekliyor", cls: "bg-amber-100 text-amber-700" },
  { value: "confirmed", label: "Onaylandı", cls: "bg-emerald-100 text-emerald-700" },
  { value: "cancelled", label: "İptal", cls: "bg-rose-100 text-rose-700" },
  { value: "completed", label: "Tamamlandı", cls: "bg-slate-200 text-slate-700" },
];

export default function AppointmentStatus({
  id,
  status,
}: {
  id: number;
  status: string;
}) {
  const [current, setCurrent] = useState(status);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function update(next: string) {
    if (next === current) return;
    const previous = current;
    setError(null);
    setCurrent(next);
    try {
      const res = await fetch(`/api/admin/appointments/${id}/`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error("update failed");
      startTransition(() => router.refresh());
    } catch {
      setCurrent(previous);
      setError("Güncellenemedi, tekrar deneyin.");
    }
  }

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap gap-1.5">
        {STATUSES.map((s) => (
          <button
            key={s.value}
            onClick={() => update(s.value)}
            disabled={pending}
            className={`text-xs px-2.5 py-1 rounded-full transition-all ${
              current === s.value
                ? `${s.cls} ring-2 ring-offset-1 ring-slate-400`
                : "bg-slate-50 text-slate-500 hover:bg-slate-100"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      {error && <p className="text-[11px] text-rose-600">{error}</p>}
    </div>
  );
}
