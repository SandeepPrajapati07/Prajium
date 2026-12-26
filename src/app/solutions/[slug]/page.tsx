import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/page-header";
import ProjectCard from "@/components/shared/project-card";
import SolutionLinks from "@/components/sections/solution-links";
import EngagementSection from "@/components/sections/engagement-section";
import FaqSection from "@/components/sections/faq-section";
import ButtonLink from "@/components/ui/button";
import MotionRuntime from "@/components/animations/motion-runtime";
import { getArticle } from "@/data/blog";
import { getProject } from "@/data/projects";
import { getService } from "@/data/services";
import { getSolution, solutions } from "@/data/solutions";
import { pageMeta } from "@/lib/page-meta";
import { solutionJsonLd } from "@/lib/seo";

// Every slug is prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.description, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const service = getService(s.service);
  const article = s.relatedArticle ? getArticle(s.relatedArticle) : undefined;
  const related = s.relatedProjects.map(getProject).filter((p) => p !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: solutionJsonLd(s) }} />
      <PageHeader
        eyebrow="Solutions"
        crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}
        title={s.title}
        lead={s.answer}
        aside={
          <div className="svc-hero-art">
            <ul>
              {s.includes.map((d) => (
                <li key={d.title}>{d.title}</li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink href="/contact" arrow cursorLabel="Let's talk">
          Get a fixed quote
        </ButtonLink>
      </PageHeader>

      <section className="deliverables" aria-labelledby="inc-title">
        <h2 id="inc-title" className="eyebrow">
          What&apos;s included
        </h2>
        <div className="dl-grid">
          {s.includes.map((d, i) => (
            <div className="dl-item reveal" key={d.title}>
              <span className="psr-n">0{i + 1}</span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </div>
          ))}
        </div>
        <ul className="tags big reveal" aria-label="Tools we use">
          {s.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="deliverables sol-fit" aria-labelledby="fit-title">
        <h2 id="fit-title" className="reveal">
          Is this right <em>for you?</em>
        </h2>
        <div className="sol-fit-grid">
          <div className="dl-item reveal">
            <h3>A good fit if</h3>
            <ul>
              {s.fit.good.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="dl-item reveal">
            <h3>Probably not if</h3>
            <ul>
              {s.fit.not.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        {(service || article) && (
          <p className="sol-more reveal">
            {service && (
              <>
                Part of our <Link href={`/services/${service.slug}`}>{service.title}</Link> division.
              </>
            )}
            {article && (
              <>
                {" "}
                Read next: <Link href={`/blog/${article.slug}`}>{article.title}</Link>.
              </>
            )}
          </p>
        )}
      </section>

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

      <EngagementSection />
      <FaqSection faqs={s.faqs} />
      <SolutionLinks solutions={solutions.filter((x) => x.slug !== s.slug)} title="More ways we can help" />
      <MotionRuntime />
    </>
  );
}
