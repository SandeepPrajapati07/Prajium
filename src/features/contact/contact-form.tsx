"use client";

import { useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { BUDGETS, CONTACT_TOPICS, TIMELINES, contactSchema, fieldErrors, type ContactFieldErrors } from "./schema";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return; // no double submits

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
      topics: fd.getAll("topic").map(String),
      budget: String(fd.get("budget") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      company: String(fd.get("company") ?? ""),
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setFormError("");
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { ok: boolean; message?: string; fields?: ContactFieldErrors } = await res.json().catch(() => ({ ok: false }));
      if (res.ok && data.ok) {
        setStatus("sent");
        formRef.current?.reset();
        return;
      }
      if (data.fields) setErrors(data.fields);
      setFormError(data.message ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFormError("Network error — check your connection and try again.");
      setStatus("error");
    }
  }

  const describedBy = (k: keyof ContactFieldErrors) => (errors[k] ? `err-${k}` : undefined);

  return (
    <form
      ref={formRef}
      className={`form reveal${status === "sent" ? " sent" : ""}`}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="contact-title"
    >
      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`field${errors.name ? " err" : ""}`}>
        <input
          id="f-name"
          name="name"
          required
          placeholder=" "
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
        />
        <label htmlFor="f-name">Your name</label>
        {errors.name && (
          <p className="field-err" id="err-name">
            {errors.name}
          </p>
        )}
      </div>

      <div className={`field${errors.email ? " err" : ""}`}>
        <input
          id="f-email"
          name="email"
          type="email"
          required
          placeholder=" "
          autoComplete="email"
          inputMode="email"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email")}
        />
        <label htmlFor="f-email">Email</label>
        {errors.email && (
          <p className="field-err" id="err-email">
            {errors.email}
          </p>
        )}
      </div>

      <fieldset className="topics">
        <legend>I need help with</legend>
        {CONTACT_TOPICS.map((t) => (
          <label key={t.value}>
            <input type="checkbox" name="topic" value={t.value} />
            <span>{t.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="selects">
        <label className="select">
          <span>Budget (optional)</span>
          <select name="budget" defaultValue="">
            <option value="">Select a range</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="select">
          <span>Timeline (optional)</span>
          <select name="timeline" defaultValue="">
            <option value="">When do you need it?</option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={`field${errors.message ? " err" : ""}`}>
        <textarea
          id="f-msg"
          name="message"
          rows={4}
          required
          placeholder=" "
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
        />
        <label htmlFor="f-msg">Tell us about the project</label>
        {errors.message && (
          <p className="field-err" id="err-message">
            {errors.message}
          </p>
        )}
      </div>

      <p className="form-error" role="alert">
        {formError}
        {formError && (
          <>
            {" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </>
        )}
      </p>

      <button className="btn btn-solid" type="submit" data-magnetic disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
      </button>

      <div className="form-done" aria-hidden={status !== "sent"} role="status">
        <svg viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27 l7 7 l15 -16" />
        </svg>
        <h3>Message received.</h3>
        <p>We&apos;ll reply within 24 hours.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    </form>
  );
}
