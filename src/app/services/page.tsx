import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/shared/page-header";
import { ServicesVisual } from "@/components/shared/hero-visuals";
import ProjectCover from "@/components/shared/project-cover";
import ProcessSection from "@/components/sections/process-section";
import SectionHeading from "@/components/shared/section-heading";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";
import { services, stackGroups } from "@/data/services";
import SolutionLinks from "@/components/sections/solution-links";
import { solutions } from "@/data/solutions";
import EngagementSection from "@/components/sections/engagement-section";

export const metadata: Metadata = pageMeta({
  title: "Web, AI, App Development & SEO Services",
  description:
    "Website design, AI agents, mobile apps, custom software, web scraping and SEO, GEO and AEO, delivered by one 10-person team for clients worldwide.",
  path: "/services",
});

export default function ServicesPage() {
  const allFaqs = services.flatMap((s) => s.faqs.slice(0, 1).map((f) => ({ ...f, area: s.title })));
  return (
    <>
      <PageHeader
        eyebrow="Services"
        crumbs={[{ label: "Services" }]}
        aside={<ServicesVisual services={services} />}
        title={
          <>
            Four divisions. <em>One team.</em>
          </>
        }
        lead="From the first prototype to the campaign that brings customers in — product, AI, engineering and growth under one roof, with the same people from scoping to support."
      >
        <nav className="svc-jump" aria-label="Jump to a division">
          {services.map((s) => (
            <a key={s.slug} href={`#svc-${s.slug}`}>
              <em>{s.numeral}</em> {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      {/* Sticky stacking panels — each division slides over the previous one. */}
      <section className="svc-stack" aria-label="Our divisions">
        {services.map((s, i) => (
          <article key={s.slug} id={`svc-${s.slug}`} className="svc-panel" style={{ "--hue": s.hue, "--i": i } as React.CSSProperties}>
            <div className="svp-copy">
              <div className="svp-top">
                <span className="svp-num">{s.numeral}</span>
                <span className="svp-tag">{s.tag}</span>
              </div>
              <h2>{s.title}</h2>
              <p className="svp-intro">{s.intro}</p>
              <ul className="svp-deliver">
                {s.deliverables.map((d) => (
                  <li key={d.title}>
                    <b>{d.title}</b>
                    <span>{d.body}</span>
                  </li>
                ))}
              </ul>
              <div className="svp-foot">
                <ul className="tags">
                  {s.stack.slice(0, 6).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="svp-link" data-cursor="Explore">
                  Explore {s.title} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="svp-visual" aria-hidden="true">
              <ProjectCover kind={s.cover} seed={s.slug} large />
            </div>
          </article>
        ))}
      </section>

      <SolutionLinks solutions={solutions} title="Looking for something specific?" />

      <EngagementSection />

      <ProcessSection />

      <section className="stack-groups" aria-labelledby="stack-title">
        <SectionHeading
          id="stack-title"
          eyebrow="Toolbox"
          title={
            <>
              Tools we know <em>deeply.</em>
            </>
          }
        />
        <div className="sg-grid">
          {stackGroups.map((g) => (
            <div key={g.label} className="sg-col reveal">
              <h3>{g.label}</h3>
              <ul>
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="reveal">
          Questions, <em>answered.</em>
        </h2>
        <div className="acc">
          {allFaqs.map((f) => (
            <details className="acc-item reveal" key={f.q}>
              <summary>
                <span className="faq-q">
                  <small>{f.area}</small>
                  {f.q}
                </span>
                <span className="acc-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
      <MotionRuntime />
    </>
  );
}
