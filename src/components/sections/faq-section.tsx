import SectionHeading from "@/components/shared/section-heading";
import { faqJsonLd } from "@/lib/seo";

/** Answer-first FAQ (AEO): visible Q&A + matching FAQPage structured data. */
export default function FaqSection({ faqs, eyebrow = "FAQ" }: { faqs: { q: string; a: string }[]; eyebrow?: string }) {
  return (
    <section className="faq home-faq" aria-labelledby="hfaq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqs) }} />
      <SectionHeading
        id="hfaq-title"
        eyebrow={eyebrow}
        title={
          <>
            Straight <em>answers.</em>
          </>
        }
      />
      <div className="acc">
        {faqs.map((f, i) => (
          <details className="acc-item reveal" key={f.q} open={i === 0}>
            <summary>
              <span className="faq-q">{f.q}</span>
              <span className="acc-icon" aria-hidden="true" />
            </summary>
            <div className="faq-a">
              <p>{f.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
