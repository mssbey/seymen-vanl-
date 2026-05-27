"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function AppointmentNotesEditor({
  appointmentId,
  initialNotes,
}: {
  appointmentId: number;
  initialNotes: string;
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<"idle" | "ok" | "err">("idle");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const dirty = notes !== initialNotes;

  async function save() {
    setSaved("idle");
    try {
      const res = await fetch(`/api/admin/appointments/${appointmentId}/`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      if (!res.ok) throw new Error("save failed");
      setSaved("ok");
      startTransition(() => router.refresh());
      setTimeout(() => setSaved("idle"), 2000);
    } catch {
      setSaved("err");
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-[11px] text-violet-700 hover:underline"
      >
        {initialNotes ? "📝 Notu düzenle" : "📝 Not ekle"}
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={3}
        placeholder="Randevu notu…"
        className="w-full text-xs rounded-lg border border-slate-200 px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-violet-300"
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={save}
          disabled={pending || !dirty}
          className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs hover:bg-slate-800 disabled:opacity-50"
        >
          Kaydet
        </button>
        <button
          type="button"
          onClick={() => {
            setNotes(initialNotes);
            setOpen(false);
            setSaved("idle");
          }}
          disabled={pending}
          className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs hover:bg-slate-200"
        >
          Vazgeç
        </button>
        {saved === "ok" && <span className="text-[11px] text-emerald-600">✓ Kaydedildi</span>}
        {saved === "err" && <span className="text-[11px] text-rose-600">✗ Hata</span>}
      </div>
    </div>
  );
}
