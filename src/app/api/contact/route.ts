import { contactSchema, fieldErrors } from "@/features/contact/schema";
import { createRateLimiter } from "@/features/contact/rate-limit";
import { isEmailConfigured, sendContactEmail } from "@/features/contact/send-email";

// 5 submissions per IP every 10 minutes.
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const rl = limiter(ip);
  if (!rl.ok) {
    return Response.json(
      { ok: false, error: "rate_limited", message: "Too many messages. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot means a bot: pretend success so it doesn't retry.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return Response.json({ ok: true });
    return Response.json({ ok: false, error: "invalid", fields: fieldErrors(parsed.error) }, { status: 422 });
  }

  if (!isEmailConfigured()) {
    // Never fake a success: the visitor is told to email directly instead.
    return Response.json(
      { ok: false, error: "not_configured", message: "Our contact form isn't connected yet. Please email us directly." },
      { status: 503 },
    );
  }

  try {
    await sendContactEmail(parsed.data);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] email send failed:", err instanceof Error ? err.message : err);
    return Response.json(
      { ok: false, error: "send_failed", message: "We couldn't send your message. Please email us directly." },
      { status: 502 },
    );
  }
}
