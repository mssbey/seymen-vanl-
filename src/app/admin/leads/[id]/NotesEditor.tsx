"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function NotesEditor({
  leadId,
  initialNotes,
}: {
  leadId: number;
  initialNotes: string;
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [saved, setSaved] = useState<"idle" | "ok" | "err">("idle");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function save() {
    setSaved("idle");
    try {
      const res = await fetch(`/api/admin/leads/${leadId}/`, {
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

  return (
    <div className="space-y-2">
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={5}
        placeholder="Not ekle… (yalnızca yöneticiye görünür)"
        className="w-full text-sm rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-300"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={pending}
          className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-sm hover:bg-slate-800 disabled:opacity-50"
        >
          Kaydet
        </button>
        {saved === "ok" && <span className="text-xs text-emerald-600">✓ Kaydedildi</span>}
        {saved === "err" && <span className="text-xs text-rose-600">✗ Hata oluştu</span>}
      </div>
    </div>
  );
}
