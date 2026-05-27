"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { LeadPayload } from "./types";

type Props = {
  defaults?: Partial<LeadPayload>;
  onSubmit: (data: LeadPayload) => Promise<void> | void;
};

export default function LeadForm({ defaults, onSubmit }: Props) {
  const [data, setData] = useState<LeadPayload>({
    name: defaults?.name ?? "",
    phone: defaults?.phone ?? "",
    email: defaults?.email ?? "",
    age: defaults?.age ?? "",
    preferred_date: defaults?.preferred_date ?? "",
    problem_type: defaults?.problem_type,
    detected_condition: defaults?.detected_condition,
    notes: defaults?.notes,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid =
    data.name.trim().length > 1 &&
    /^[+0-9\s()-]{7,}$/.test(data.phone.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu");
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    "w-full text-[13.5px] text-ink placeholder:text-muted bg-white/90 border border-gray-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all";

  return (
    <motion.form
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onSubmit={submit}
      className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4 space-y-2.5"
    >
      <div className="grid grid-cols-1 gap-2.5">
        <input
          className={inputCls}
          placeholder="Ad Soyad"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          required
          autoComplete="name"
        />
        <div className="grid grid-cols-2 gap-2.5">
          <input
            className={inputCls}
            placeholder="Telefon"
            type="tel"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            required
            autoComplete="tel"
          />
          <input
            className={inputCls}
            placeholder="Yaş"
            value={data.age}
            onChange={(e) => setData({ ...data, age: e.target.value })}
            inputMode="numeric"
          />
        </div>
        <input
          className={inputCls}
          placeholder="E-posta"
          type="email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          required
          autoComplete="email"
        />
        <input
          className={inputCls}
          type="date"
          value={data.preferred_date}
          onChange={(e) => setData({ ...data, preferred_date: e.target.value })}
          min={new Date().toISOString().slice(0, 10)}
        />
      </div>

      {error && (
        <p className="text-xs text-rose-500 bg-rose-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <button
        type="submit"
        disabled={!valid || busy}
        className="btn-gradient w-full !py-3 !text-[13.5px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {busy ? "Gönderiliyor…" : "Randevu Talebi Gönder"}
      </button>
      <p className="text-[10.5px] text-muted text-center leading-relaxed">
        Bilgileriniz yalnızca randevu süreci için kullanılır.
      </p>
    </motion.form>
  );
}
