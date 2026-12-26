import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shared/page-header";
import ProjectCover from "@/components/shared/project-cover";
import ProjectCard from "@/components/shared/project-card";
import ButtonLink from "@/components/ui/button";
import { getProject, projects } from "@/data/projects";
import { projectJsonLd } from "@/lib/seo";
import SolutionLinks from "@/components/sections/solution-links";
import { solutions } from "@/data/solutions";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";

// Every slug is prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({ title: p.seoTitle ?? p.title, description: p.seoDescription ?? p.summary, path: `/work/${p.slug}` });
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const isFlagship = p.category === "Product";
  const relevant = solutions.filter((s) => s.relatedProjects.includes(p.slug));
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);

  return (
    <article className={isFlagship ? "case flagship" : "case"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: projectJsonLd(p) }} />
      <PageHeader
        eyebrow={`${p.category}${p.badge ? ` · ${p.badge}` : ""}`}
        crumbs={[{ label: "Work", href: "/work" }, { label: p.title }]}
        title={p.title}
        lead={p.summary}
        aside={
          <div className="case-hero-art">
            <ProjectCover kind={p.cover} seed={p.slug} large />
          </div>
        }
      >
        <div className="case-actions">
          {p.link && (
            <ButtonLink href={p.link.href} cursorLabel="Visit">
              {p.link.label} ↗
            </ButtonLink>
          )}
          <ButtonLink href="/contact" variant={p.link ? "ghost" : "solid"} arrow>
            Build something similar
          </ButtonLink>
        </div>
      </PageHeader>

      {(p.problem || p.solution || p.result) && (
        <section className="psr" aria-label="Problem, solution and result">
          {[
            ["The problem", p.problem],
            ["What we built", p.solution],
            ["The result", p.result],
          ]
            .filter(([, v]) => v)
            .map(([k, v], idx) => (
              <div className="psr-item reveal" key={k}>
                <span className="psr-n">0{idx + 1}</span>
                <h2>{k}</h2>
                <p>{v}</p>
              </div>
            ))}
        </section>
      )}

      {p.highlights && (
        <section className="case-highlights" aria-labelledby="hl-title">
          <h2 id="hl-title" className="reveal">
            {isFlagship ? (
              <>
                Everything a clinic day needs, <em>in one place.</em>
              </>
            ) : (
              "Highlights"
            )}
          </h2>
          <ul>
            {p.highlights.map((h) => (
              <li key={h} className="reveal">
                {h}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="case-stack" aria-labelledby="stack-title">
        <h2 id="stack-title" className="eyebrow">
          Stack
        </h2>
        <ul className="tags big">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="related" aria-labelledby="rel-title">
          <h2 id="rel-title" className="reveal">
            More <em>{p.category.toLowerCase()}</em> work
          </h2>
          <ul className="project-grid">
            {related.map((r) => (
              <li key={r.slug} className="reveal">
                <ProjectCard p={r} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <SolutionLinks solutions={relevant} title="Need something like this?" />

      <nav className="case-next" aria-label="Next project">
        <Link href={`/work/${next.slug}`} data-cursor="Next">
          <small>Next project</small>
          <span>{next.title} →</span>
        </Link>
      </nav>
      <MotionRuntime />
    </article>
  );
}
