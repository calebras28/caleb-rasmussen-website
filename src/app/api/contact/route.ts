import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { sendContactNotification } from "@/lib/email";

export async function POST(request: Request) {
  // Rate limit by IP: 5 messages per 10 minutes.
  const ip = getClientIp(request.headers);
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, company } = parsed.data;

  // Honeypot: silently accept but do nothing if the hidden field is filled.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const result = await sendContactNotification({ name, email, subject, message });
  if (!result.sent) {
    console.error("[contact] Email delivery failed:", result.error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
