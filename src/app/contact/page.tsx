import type { Metadata } from "next";
import PageHeader from "@/components/shared/page-header";
import { ContactVisual } from "@/components/shared/hero-visuals";
import ContactForm from "@/features/contact/contact-form";
import { siteConfig } from "@/config/site";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta({
  title: "Contact Us for a Fixed-Price Quote",
  description:
    "Tell us about your website, app, AI or SEO project. An engineer replies within 24 hours, and you get a written scope and fixed price within three days.",
  path: "/contact",
});

const faqs = [
  { q: "How fast can you start?", a: "Usually within one to two weeks of a signed scope." },
  { q: "Do you work with international clients?", a: "Yes — teams in India, the USA, the UK, Europe and the UAE, remote-first." },
  { q: "Fixed price or hourly?", a: "Fixed price for well-defined scopes; a monthly retainer for ongoing product work." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        crumbs={[{ label: "Contact" }]}
        aside={<ContactVisual />}
        title={
          <>
            Let&apos;s build something <em>that lasts.</em>
          </>
        }
        lead="Tell us what you're working on. You'll get a reply from an engineer — not a sales bot — within 24 hours."
      />
      <section className="contact" aria-label="Contact form and details">
        <div className="contact-copy">
          <div className="contact-lines reveal">
            <h2 className="eyebrow" id="contact-title">
              Write to us
            </h2>
            <a className="copy-email big" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <p>Remote-first, working worldwide · We overlap with US, UK, EU &amp; Gulf working hours</p>
          </div>
          <ol className="next-steps reveal" aria-label="What happens next">
            {[
              ["You write to us", "A few lines about the idea or problem is enough."],
              ["Call within 24h", "A 30-minute call with an engineer, not a salesperson."],
              ["Scope in 3 days", "Written plan, timeline and fixed price — no surprises."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{t}</b>
                <small>{d}</small>
              </li>
            ))}
          </ol>
          <dl className="contact-faq reveal">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </section>
      <MotionRuntime />
    </>
  );
}
