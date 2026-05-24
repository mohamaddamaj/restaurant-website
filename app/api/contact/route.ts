import { NextResponse } from "next/server";
import { RESTAURANT } from "@/data/restaurant";

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { name, email, message } = body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const payload = {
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
          subject: `Contact: ${body.subject ?? "Inquiry"} — ${name}`,
          text: JSON.stringify(payload, null, 2),
        }),
      });
    } catch (err) {
      console.error("Resend error:", err);
    }
  } else if (process.env.NODE_ENV === "development") {
    console.info("[contact]", payload);
  }

  return NextResponse.json({ success: true });
}
