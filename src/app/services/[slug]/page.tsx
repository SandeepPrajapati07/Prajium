import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/page-header";
import ProjectCard from "@/components/shared/project-card";
import ProcessSection from "@/components/sections/process-section";
import EngagementSection from "@/components/sections/engagement-section";
import ButtonLink from "@/components/ui/button";
import { getService, services } from "@/data/services";
import { getProject } from "@/data/projects";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";
import SolutionLinks from "@/components/sections/solution-links";
import { solutionsFor } from "@/data/solutions";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";

// Every slug is prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.relatedProjects.map(getProject).filter((p) => p !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(s.faqs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceJsonLd(s) }} />
      <PageHeader
        eyebrow={`${s.numeral} — ${s.tag}`}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        title={s.title}
        lead={s.intro}
        aside={
          <div className="svc-hero-art">
            <span className="svc-hero-num">{s.numeral}</span>
            <ul>
              {s.deliverables.map((d) => (
                <li key={d.title}>{d.title}</li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink href="/contact" arrow cursorLabel="Let's talk">
          Talk to us about {s.title}
        </ButtonLink>
      </PageHeader>

      <section className="deliverables" aria-labelledby="dl-title">
        <h2 id="dl-title" className="eyebrow">
          What we deliver
        </h2>
        <div className="dl-grid">
          {s.deliverables.map((d, i) => (
            <div className="dl-item reveal" key={d.title}>
              <span className="psr-n">0{i + 1}</span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </div>
          ))}
        </div>
        <ul className="tags big reveal">
          {s.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <SolutionLinks solutions={solutionsFor(s.slug)} title="Go deeper" />

      {related.length > 0 && (
        <section className="related" aria-labelledby="rel-title">
          <h2 id="rel-title" className="reveal">
            Related <em>work</em>
          </h2>
          <ul className="project-grid">
            {related.map((p) => (
              <li key={p.slug} className="reveal">
                <ProjectCard p={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ProcessSection />
      <EngagementSection />

      <section className="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="reveal">
          Questions, <em>answered.</em>
        </h2>
        <div className="acc">
          {s.faqs.map((f) => (
            <details className="acc-item reveal" key={f.q}>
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
      <MotionRuntime />
    </>
  );
}
