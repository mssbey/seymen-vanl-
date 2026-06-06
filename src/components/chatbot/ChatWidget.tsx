"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MessageList from "./MessageList";
import {
  buildStep,
  classifyFromText,
  CONDITIONS,
  detectIntent,
  LEAD_INPUT_STEPS,
  validators,
} from "./chatLogic";
import type {
  ChatContext,
  ConditionKey,
  LeadPayload,
  Message,
  QuickReply,
  StepId,
} from "./types";

const STORAGE_KEY = "seymen_chat_state_v2";
const AUTO_OPEN_DELAY = 3000;
const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "905522093838";

const TOTAL_STEPS = 8; // greeting → … → confirm_appointment → lead_success

type PersistedState = {
  messages: Message[];
  ctx: ChatContext;
  activeBotId?: string;
  step: StepId;
  open: boolean;
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [unread, setUnread] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [ctx, setCtx] = useState<ChatContext>({ symptoms: [] });
  const [activeBotId, setActiveBotId] = useState<string | undefined>(undefined);
  const [step, setStep] = useState<StepId>("greeting");
  const [input, setInput] = useState("");
  const [stepIndex, setStepIndex] = useState(0);

  const initRef = useRef(false);

  // ── Hydrate from localStorage
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    try {
      const raw = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as PersistedState;
        if (s.messages?.length) {
          setMessages(s.messages);
          setCtx(s.ctx ?? { symptoms: [] });
          setActiveBotId(s.activeBotId);
          setStep(s.step ?? "greeting");
          return;
        }
      }
    } catch {}
    // Fresh session — queue greeting
    queueBotStep("greeting", { symptoms: [] }, true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Persist
  useEffect(() => {
    if (!initRef.current) return;
    try {
      const payload: PersistedState = { messages, ctx, activeBotId, step, open };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [messages, ctx, activeBotId, step, open]);

  // ── Auto-open after 3s on first visit
  useEffect(() => {
    if (hasAutoOpened) return;
    const t = setTimeout(() => {
      setOpen(true);
      setHasAutoOpened(true);
    }, AUTO_OPEN_DELAY);
    return () => clearTimeout(t);
  }, [hasAutoOpened]);

  // ── Unread counter
  useEffect(() => {
    if (!open && messages.length > 0 && messages[messages.length - 1].sender === "bot") {
      setUnread((u) => u + 1);
    }
    if (open) setUnread(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length, open]);

  // ── Notification ping (Web Audio API; no asset dependency)
  const playPing = useCallback(() => {
    try {
      const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const Ctx = w.AudioContext || w.webkitAudioContext;
      if (!Ctx) return;
      const audio = new Ctx();
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(880, audio.currentTime);
      o.frequency.exponentialRampToValueAtTime(660, audio.currentTime + 0.18);
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.22);
      o.connect(g).connect(audio.destination);
      o.start();
      o.stop(audio.currentTime + 0.25);
    } catch {}
  }, []);

  // ── Push messages with typing animation
  const pushBotMessages = useCallback(
    async (msgs: Message[], soundOnFirst = false) => {
      for (let i = 0; i < msgs.length; i++) {
        setTyping(true);
        await new Promise((r) => setTimeout(r, 600 + Math.min(msgs[i].text.length * 12, 900)));
        setTyping(false);
        const msg = msgs[i];
        setMessages((prev) => [...prev, msg]);
        if (i === msgs.length - 1) setActiveBotId(msg.id);
        if (soundOnFirst && i === 0 && !open) playPing();
      }
    },
    [open, playPing]
  );

  // ── Run a step
  const queueBotStep = useCallback(
    (next: StepId, withCtx?: ChatContext, soundOnFirst = false) => {
      const useCtx = withCtx ?? ctx;
      setStep(next);
      // Update progress index
      const order: StepId[] = [
        "greeting",
        "ask_age_group",
        "ask_duration",
        "ask_symptoms",
        "classify",
        "ask_name",
        "ask_phone",
        "ask_email",
        "ask_city",
        "ask_appointment_when",
        "ask_appointment_time",
        "confirm_appointment",
        "lead_success",
      ];
      const idx = order.indexOf(next);
      if (idx >= 0) setStepIndex(Math.min(idx, TOTAL_STEPS));

      const built = buildStep(next, useCtx);
      pushBotMessages(built, soundOnFirst);
    },
    [ctx, pushBotMessages]
  );

  // ── Handle quick reply
  const handleQuickReply = useCallback(
    (reply: QuickReply, _fromMessageId: string) => {
      void _fromMessageId;
      // Lock previous quick replies (clear activeBotId)
      setActiveBotId(undefined);
      // Append user echo
      const userMsg: Message = {
        id: Math.random().toString(36).slice(2),
        sender: "user",
        text: `${reply.icon ? reply.icon + " " : ""}${reply.label}`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);

      // Update context
      const nextCtx: ChatContext = { ...ctx };
      if (reply.set) {
        const k = reply.set.key;
        if (k === "track") nextCtx.track = reply.set.value as ChatContext["track"];
        else if (k === "age_group") nextCtx.age_group = reply.set.value as ChatContext["age_group"];
        else if (k === "duration") nextCtx.duration = reply.set.value as ChatContext["duration"];
        else if (k === "appointment_date") nextCtx.appointment_date = reply.set.value;
        else if (k === "appointment_time") nextCtx.appointment_time = reply.set.value;
      }

      // For symptom selection, store + classify
      if (step === "ask_symptoms") {
        nextCtx.symptoms = [...nextCtx.symptoms, reply.label];
        nextCtx.detected = classifyFromText(reply.label, nextCtx);
      }

      setCtx(nextCtx);

      // Special — WhatsApp redirect on "end" if user came from offer
      if (reply.next === "end" && reply.icon === "💬") {
        window.open(`https://wa.me/${WA_NUMBER}`, "_blank", "noopener,noreferrer");
      }

      // If user confirmed appointment — submit lead
      if (reply.next === "submitting_lead") {
        queueBotStep("submitting_lead", nextCtx);
        void submitLeadFromCtx(nextCtx);
        return;
      }

      // Run next step
      queueBotStep(reply.next, nextCtx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [ctx, step, queueBotStep]
  );

  // ── Free-text input — contextual capture (lead) or classify (symptoms)
  const handleSendText = useCallback(() => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setActiveBotId(undefined);
    const userMsg: Message = {
      id: Math.random().toString(36).slice(2),
      sender: "user",
      text,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Sequential lead-input capture
    if (LEAD_INPUT_STEPS.includes(step)) {
      const nextCtx: ChatContext = { ...ctx };
      let nextStep: StepId | null = null;
      let invalidMsg: string | null = null;

      if (step === "ask_name") {
        if (!validators.name(text)) {
          invalidMsg = "Lütfen ad ve soyadınızı birlikte yazar mısınız? Ör: Ayşe Yılmaz";
        } else {
          nextCtx.name = text;
          nextStep = "ask_phone";
        }
      } else if (step === "ask_phone") {
        if (!validators.phone(text)) {
          invalidMsg = "Telefon numarası geçersiz görünüyor. Lütfen 10 haneli numaranızı yazın. Ör: 05XX XXX XX XX";
        } else {
          nextCtx.phone = text;
          nextStep = "ask_email";
        }
      } else if (step === "ask_email") {
        if (/^(geç|gec|skip|hayır|hayir|yok)$/i.test(text)) {
          nextStep = "ask_city";
        } else if (!validators.email(text)) {
          invalidMsg = "E-posta adresi geçerli görünmüyor. Lütfen kontrol edin veya “geç” yazın.";
        } else {
          nextCtx.email = text;
          nextStep = "ask_city";
        }
      } else if (step === "ask_city") {
        if (!validators.city(text)) {
          invalidMsg = "Lütfen şehir adınızı yazar mısınız?";
        } else {
          nextCtx.city = text;
          nextStep = "ask_appointment_when";
        }
      }

      if (invalidMsg) {
        const reMsg: Message = {
          id: Math.random().toString(36).slice(2),
          sender: "bot",
          text: invalidMsg,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, reMsg]);
        return;
      }

      setCtx(nextCtx);
      if (nextStep) queueBotStep(nextStep, nextCtx);
      return;
    }

    // Intent shortcuts — anywhere else
    const intent = detectIntent(text);
    if (intent === "booking") {
      const nextCtx: ChatContext = { ...ctx, track: "booking" };
      setCtx(nextCtx);
      queueBotStep("ask_name", nextCtx);
      return;
    }
    if (intent === "pricing") {
      queueBotStep("info_pricing", ctx);
      return;
    }

    // Default — add to symptoms + classify
    const nextCtx: ChatContext = {
      ...ctx,
      symptoms: [...ctx.symptoms, text],
    };
    nextCtx.detected = classifyFromText(text, nextCtx);
    setCtx(nextCtx);
    queueBotStep("classify", nextCtx);
  }, [input, ctx, step, queueBotStep]);

  // ── Submit lead — saves to DB via /api/leads, falls back to WhatsApp on failure
  const submitLeadFromCtx = useCallback(
    async (c: ChatContext) => {
      const detected = c.detected;
      const transcript = messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));
      const payload = {
        name: c.name ?? "",
        phone: c.phone ?? "",
        email: c.email ?? null,
        city: c.city ?? null,
        ageGroup: c.age_group ?? null,
        duration: c.duration ?? null,
        symptoms: c.symptoms,
        condition: detected ?? null,
        message: c.symptoms.join(", ") || null,
        source: "chatbot" as const,
        appointment:
          c.appointment_date || c.appointment_time
            ? {
                date: c.appointment_date ?? null,
                time: c.appointment_time ?? null,
              }
            : null,
        transcript,
      };

      let dbOk = false;
      try {
        const res = await fetch("/api/leads/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        dbOk = res.ok;
      } catch {
        dbOk = false;
      }

      // WhatsApp fallback — also fires when DB fails so the lead is never lost
      if (!dbOk) {
        const lines = [
          "Yeni Randevu Talebi",
          "",
          `Ad Soyad: ${c.name ?? "-"}`,
          `Telefon: ${c.phone ?? "-"}`,
          c.email ? `E-posta: ${c.email}` : null,
          c.city ? `Sehir: ${c.city}` : null,
          c.appointment_date ? `Tarih: ${c.appointment_date}` : null,
          c.appointment_time ? `Zaman: ${c.appointment_time}` : null,
          detected ? `Konu: ${CONDITIONS[detected].label}` : null,
          c.symptoms.length ? `Belirtiler: ${c.symptoms.join(", ")}` : null,
        ].filter(Boolean);
        const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
        try {
          window.open(url, "_blank", "noopener,noreferrer");
        } catch {
          /* ignore — still show success */
        }
      }
      queueBotStep("lead_success", c);
    },
    [messages, queueBotStep]
  );

  // ── Lead submission (legacy form path — kept for compatibility)
  const handleLeadSubmit = useCallback(
    async (data: LeadPayload) => {
      const detected = ctx.detected;
      const lines = [
        "Yeni Randevu Talebi",
        "",
        `Ad Soyad: ${data.name}`,
        `Telefon: ${data.phone}`,
        data.email ? `E-posta: ${data.email}` : null,
        data.preferred_date ? `Tarih: ${data.preferred_date}` : null,
        detected ? `Konu: ${CONDITIONS[detected].label}` : null,
        ctx.symptoms.length ? `Belirtiler: ${ctx.symptoms.join(", ")}` : null,
      ].filter(Boolean);
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
      try {
        window.open(url, "_blank", "noopener,noreferrer");
      } catch {
        /* ignore */
      }
      const userMsg: Message = {
        id: Math.random().toString(36).slice(2),
        sender: "user",
        text: `✅ Bilgilerimi gönderdim (${data.name})`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setActiveBotId(undefined);
      queueBotStep("lead_success", ctx);
    },
    [ctx, queueBotStep]
  );

  // ── Reset chat
  const resetChat = useCallback(() => {
    setMessages([]);
    setCtx({ symptoms: [] });
    setActiveBotId(undefined);
    setStep("greeting");
    setStepIndex(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setTimeout(() => queueBotStep("greeting", { symptoms: [] }), 50);
  }, [queueBotStep]);

  // ── Defaults pre-fill from previous symptoms (notes)
  const leadDefaults = useMemo<Partial<LeadPayload>>(
    () => ({
      problem_type: ctx.track,
      detected_condition: ctx.detected ? CONDITIONS[ctx.detected as ConditionKey].label : undefined,
      notes: ctx.symptoms.join(", "),
    }),
    [ctx]
  );

  const progress = Math.round((stepIndex / TOTAL_STEPS) * 100);

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 220 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[60] w-16 h-16 rounded-full flex items-center justify-center text-white shadow-glow-purple"
        style={{ background: "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)" }}
        aria-label={open ? "Sohbeti kapat" : "Sohbeti aç"}
      >
        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-secondary/40 animate-ping" />
        )}
        <AnimatePresence mode="wait">
          {open ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.4}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </motion.svg>
          )}
        </AnimatePresence>

        {unread > 0 && !open && (
          <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1.5 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shadow-medium">
            {unread}
          </span>
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[55] bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[640px] max-h-[80vh] flex flex-col rounded-3xl overflow-hidden shadow-elevated border border-white/60"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(248,250,252,0.95) 100%)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
            }}
            role="dialog"
            aria-label="Sohbet penceresi"
          >
            {/* Header */}
            <div
              className="relative px-5 pt-4 pb-5 text-white"
              style={{
                background: "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-sm shadow-soft">
                    SV
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-[15px] leading-tight">
                    Seymen Asistan
                  </p>
                  <p className="text-[11.5px] text-white/80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                    Çevrimiçi · Genelde dakikalar içinde yanıtlıyor
                  </p>
                </div>
                <button
                  onClick={resetChat}
                  className="p-2 rounded-lg hover:bg-white/15 transition-colors"
                  aria-label="Sohbeti sıfırla"
                  title="Sohbeti sıfırla"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/15 transition-colors"
                  aria-label="Kapat"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Progress */}
              <div className="mt-4 h-1 w-full rounded-full bg-white/20 overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Messages */}
            <MessageList
              messages={messages}
              typing={typing}
              onQuickReply={handleQuickReply}
              onLeadSubmit={handleLeadSubmit}
              defaultsForLead={leadDefaults}
              activeBotId={activeBotId}
            />

            {/* Composer */}
            <div className="border-t border-gray-100 bg-white/70 backdrop-blur-md px-3 py-3">
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-glow-whatsapp shrink-0 transition-transform hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" }}
                  aria-label="WhatsApp'tan yaz"
                  title="WhatsApp'tan yaz"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                </a>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendText();
                    }
                  }}
                  placeholder={inputPlaceholder(step)}
                  className="flex-1 text-[14px] text-ink bg-white border border-gray-200 rounded-full px-4 py-2.5 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button
                  onClick={handleSendText}
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-glow-teal shrink-0 transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)" }}
                  aria-label="Gönder"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <p className="text-[10px] text-muted text-center mt-2">
                Bu asistan tıbbi tanı koymaz · Bilgi amaçlıdır
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function inputPlaceholder(step: StepId): string {
  switch (step) {
    case "ask_name":
      return "Ad ve soyadınız…";
    case "ask_phone":
      return "Telefon numaranız (05XX XXX XX XX)";
    case "ask_email":
      return "E-posta adresiniz veya “geç”";
    case "ask_city":
      return "Şehriniz…";
    default:
      return "Mesajınızı yazın…";
  }
}
