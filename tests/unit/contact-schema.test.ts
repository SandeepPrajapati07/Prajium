import { describe, expect, it } from "vitest";
import { contactSchema, fieldErrors } from "@/features/contact/schema";

const valid = { name: "Asha Patel", email: "Asha@Example.com ", message: "We need a clinic booking app.", topics: ["product"] };

describe("contactSchema", () => {
  it("accepts a valid enquiry and normalises the email", () => {
    const r = contactSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("asha@example.com");
  });

  it("defaults topics to an empty list", () => {
    const { topics, ...rest } = valid;
    void topics;
    const r = contactSchema.safeParse(rest);
    expect(r.success && r.data.topics).toEqual([]);
  });

  it("reports a friendly message per invalid field", () => {
    const r = contactSchema.safeParse({ name: "", email: "nope", message: "short" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const errs = fieldErrors(r.error);
      expect(Object.keys(errs).sort()).toEqual(["email", "message", "name"]);
      expect(errs.message).toMatch(/10 characters/);
    }
  });

  it("rejects unknown topics", () => {
    expect(contactSchema.safeParse({ ...valid, topics: ["crypto"] }).success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    const r = contactSchema.safeParse({ ...valid, company: "Bot Inc" });
    expect(r.success).toBe(false);
  });

  it("rejects overly long messages", () => {
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(5001) }).success).toBe(false);
  });
});

describe("contactSchema budget & timeline", () => {
  const base = { name: "Asha Patel", email: "asha@example.com", message: "We need a clinic booking app." };
  it("accepts known options and treats empty as not provided", () => {
    const r = contactSchema.safeParse({ ...base, budget: "₹1L – ₹5L", timeline: "" });
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.budget).toBe("₹1L – ₹5L");
      expect(r.data.timeline).toBeUndefined();
    }
  });
  it("rejects unknown options", () => {
    expect(contactSchema.safeParse({ ...base, budget: "a million dollars" }).success).toBe(false);
  });
});
