import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidEmail(value: string): boolean {
  if (!value || value.length > 254 || value.includes("..")) return false;
  return EMAIL_PATTERN.test(value);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Enter your email address and try again." },
      { status: 400 },
    );
  }

  const rawEmail = typeof payload === "object" && payload !== null && "email" in payload
    ? (payload as { email?: unknown }).email
    : undefined;

  if (typeof rawEmail !== "string") {
    return NextResponse.json(
      { ok: false, error: "Enter an email address to continue." },
      { status: 400 },
    );
  }

  const email = rawEmail.trim();
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address, such as name@example.com." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: "Mailing list sign-ups are not connected to a backend service yet. Your email was not saved or sent.",
      },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, error: "The mailing list service did not accept this request. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "You’re subscribed to Notes From the Nursery.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to reach the mailing list service. Please check your connection and try again." },
      { status: 502 },
    );
  }
}
