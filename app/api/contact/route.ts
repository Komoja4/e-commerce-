import { NextResponse } from "next/server";

const inbox = "chijiokeheavens@gmail.com";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Please submit a valid message." }, { status: 400 });
  }

  const { name, email, message, company } = body as Record<string, unknown>;
  // Quietly accept bot submissions without sending email.
  if (typeof company === "string" && company.trim()) {
    return NextResponse.json({ ok: true });
  }
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name (up to 120 characters)." }, { status: 400 });
  }
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (typeof message !== "string" || message.trim().length < 5 || message.length > 5000) {
    return NextResponse.json({ error: "Your message must be between 5 and 5,000 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json({ error: "Email delivery is not configured yet. Please email us directly at chijiokeheavens@gmail.com." }, { status: 503 });
  }

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [inbox],
        reply_to: email.trim(),
        subject: `Goodthings website message from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) {
      return NextResponse.json({ error: "We couldn't send your message right now. Please email us directly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "We couldn't reach the email service. Please try again or email us directly." }, { status: 502 });
  }
}
