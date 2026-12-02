import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import { services } from "@/data/services";

/** Home preview: one row per division, linking to its detail page. */
export default function ServicesSection() {
  return (
    <section className="divisions" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="02 — Services"
        title={
          <>
            Four divisions. <em>One</em> team.
          </>
        }
      />
      <ul className="svc-list">
        {services.map((s) => (
          <li key={s.slug} className="reveal">
            <Link href={`/services/${s.slug}`} className="svc-row" data-cursor="Explore">
              <span className="acc-num" aria-hidden="true">
                {s.numeral}
              </span>
              <span className="acc-title">{s.title}</span>
              <span className="svc-sum">{s.summary}</span>
              <span className="svc-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
