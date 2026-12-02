import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

const post = (body: unknown, ip = "1.1.1.1") =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const valid = { name: "Asha", email: "asha@example.com", message: "Need an AI voice agent please." };

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns 422 with field errors for invalid input", async () => {
    const { POST } = await import("@/app/api/contact/route");
    const res = await POST(post({ name: "", email: "x", message: "" }));
    expect(res.status).toBe(422);
    expect((await res.json()).fields.email).toBeDefined();
  });

  it("returns 400 for malformed JSON", async () => {
    const { POST } = await import("@/app/api/contact/route");
    expect((await POST(post("{oops"))).status).toBe(400);
  });

  it("does not fake success when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const { POST } = await import("@/app/api/contact/route");
    const res = await POST(post(valid));
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it("sends through the email provider when configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CONTACT_TO_EMAIL", "to@example.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Site <from@example.com>");
    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const { POST } = await import("@/app/api/contact/route");
    const res = await POST(post(valid));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("rate limits repeated submissions from one IP", async () => {
    const { POST } = await import("@/app/api/contact/route");
    let last = 0;
    for (let i = 0; i < 6; i++) last = (await POST(post({}, "9.9.9.9"))).status;
    expect(last).toBe(429);
  });
});
