import "server-only";
import type { ContactData } from "./schema";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}

/** Sends the enquiry through Resend's REST API (no SDK dependency needed). */
export async function sendContactEmail(data: ContactData) {
  const html = `
    <h2>New project enquiry</h2>
    <p><b>Name:</b> ${escapeHtml(data.name)}</p>
    <p><b>Email:</b> ${escapeHtml(data.email)}</p>
    <p><b>Topics:</b> ${escapeHtml(data.topics.join(", ") || "—")}</p>
    <p><b>Budget:</b> ${escapeHtml(data.budget ?? "—")} · <b>Timeline:</b> ${escapeHtml(data.timeline ?? "—")}</p>
    <p><b>Message:</b></p>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: data.email,
      subject: `New enquiry from ${data.name}`,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}
