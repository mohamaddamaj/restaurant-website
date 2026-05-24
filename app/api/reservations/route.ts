import { NextResponse } from "next/server";
import { RESTAURANT } from "@/data/restaurant";

type ReservationBody = {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
  guests?: string;
  occasion?: string;
  notes?: string;
};

export async function POST(request: Request) {
  let body: ReservationBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { name, phone, email, date, time, guests } = body;
  if (!name?.trim() || !phone?.trim() || !email?.trim() || !date || !time || !guests) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const refCode = "BV" + Math.random().toString(36).substring(2, 8).toUpperCase();
  const payload = {
    refCode,
    restaurant: RESTAURANT.name,
    ...body,
    submittedAt: new Date().toISOString(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.RESTAURANT_NOTIFY_EMAIL ?? RESTAURANT.email;

  if (apiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${RESTAURANT.name} <onboarding@resend.dev>`,
          to: [notifyEmail],
          subject: `New reservation ${refCode} — ${name}`,
          text: JSON.stringify(payload, null, 2),
        }),
      });
    } catch (err) {
      console.error("Resend error:", err);
    }
  } else if (process.env.NODE_ENV === "development") {
    console.info("[reservation]", payload);
  }

  return NextResponse.json({ success: true, refCode });
}
