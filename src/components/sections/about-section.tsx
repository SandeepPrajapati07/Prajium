import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import { pillars } from "@/data/home";
import { PillarIcon } from "@/components/shared/pillar-icon";

export default function AboutSection({ withLink = true }: { withLink?: boolean }) {
  return (
    <section className="pillars" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="01 — About"
        title={
          <>
            Three forces behind <em>everything</em> we make.
          </>
        }
        lead="We started as builders, not an agency. We design the product, write the backend, wire the AI and scrape the data when the source is messy — then we stay to keep it running."
      />
      <div className="pillar-grid">
        {pillars.map((p) => (
          <article className="pillar reveal" key={p.title}>
            <PillarIcon name={p.icon} />
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
      {withLink && (
        <p className="section-more reveal">
          <Link href="/about">More about the studio →</Link>
        </p>
      )}
    </section>
  );
}
