import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ──────────────────────────────────────────────────────────────────────
// POST /api/leads
// Public endpoint — chatbot submits a new lead (+ appointment + transcript)
// ──────────────────────────────────────────────────────────────────────

type IncomingMessage = { sender: "bot" | "user" | "admin"; text: string };

type Body = {
  name?: string;
  phone?: string;
  email?: string | null;
  city?: string | null;
  ageGroup?: string | null;
  duration?: string | null;
  symptoms?: string[];
  condition?: string | null;
  message?: string | null;
  source?: "chatbot" | "manual" | "qr";
  appointment?: {
    date?: string | null;
    time?: string | null;
    notes?: string | null;
  } | null;
  transcript?: IncomingMessage[];
};

function bad(msg: string, status = 400) {
  return NextResponse.json({ ok: false, error: msg }, { status });
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return bad("Invalid JSON");
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  if (!name) return bad("name is required");
  if (!phone || phone.replace(/\D/g, "").length < 10) return bad("phone is invalid");

  const lead = await prisma.lead.create({
    data: {
      name,
      phone,
      email: body.email?.trim() || null,
      city: body.city?.trim() || null,
      ageGroup: body.ageGroup ?? null,
      duration: body.duration ?? null,
      symptoms: body.symptoms?.length ? JSON.stringify(body.symptoms) : null,
      condition: body.condition ?? null,
      message: body.message?.trim() || null,
      source: body.source ?? "chatbot",
    },
  });

  if (body.appointment && (body.appointment.date || body.appointment.time)) {
    await prisma.appointment.create({
      data: {
        leadId: lead.id,
        date: body.appointment.date ?? "",
        time: body.appointment.time ?? "",
        status: "pending",
        notes: body.appointment.notes ?? null,
      },
    });
  }

  if (Array.isArray(body.transcript) && body.transcript.length) {
    const rows = body.transcript
      .filter(
        (m): m is IncomingMessage =>
          !!m && typeof m.text === "string" && m.text.trim().length > 0
      )
      .slice(0, 200) // safety cap
      .map((m) => ({
        leadId: lead.id,
        sender: m.sender === "admin" ? "admin" : m.sender === "user" ? "user" : "bot",
        text: m.text.slice(0, 4000),
      }));
    if (rows.length) {
      await prisma.chatMessage.createMany({ data: rows });
    }
  }

  return NextResponse.json({ ok: true, leadId: lead.id });
}
