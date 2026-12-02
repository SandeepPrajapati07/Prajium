import { z } from "zod";

export const CONTACT_TOPICS = [
  { value: "product", label: "New product" },
  { value: "ai", label: "AI agent" },
  { value: "web", label: "Web / mobile" },
  { value: "data", label: "Scraping / RPA" },
  { value: "growth", label: "SEO / Ads" },
] as const;

export const BUDGETS = ["Under ₹1L", "₹1L – ₹5L", "₹5L – ₹15L", "₹15L+", "Not sure yet"] as const;
export const TIMELINES = ["ASAP", "1–3 months", "3–6 months", "Just exploring"] as const;

const topicValues = CONTACT_TOPICS.map((t) => t.value) as [string, ...string[]];

/** Shared by the browser (instant feedback) and the API route (source of truth). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")).pipe(z.string().max(200)),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters about the project.")
    .max(5000, "Please keep the message under 5000 characters."),
  topics: z.array(z.enum(topicValues)).max(CONTACT_TOPICS.length).default([]),
  budget: z
    .enum(BUDGETS)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  timeline: z
    .enum(TIMELINES)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  /** Honeypot — real people never fill this hidden field. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<"name" | "email" | "message", string>>;

export function fieldErrors(error: z.ZodError): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "email" || key === "message") && !out[key]) out[key] = issue.message;
  }
  return out;
}
