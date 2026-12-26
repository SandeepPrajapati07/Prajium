import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/shared/page-header";
import { WorkVisual } from "@/components/shared/hero-visuals";
import ProjectCover from "@/components/shared/project-cover";
import ProjectCard from "@/components/shared/project-card";
import CategoryFilter from "@/components/shared/category-filter";
import { flagship, projectCategories, projects } from "@/data/projects";
import { slugify } from "@/data/blog";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta({
  title: "Our Work: SaaS, AI, Web & Mobile Projects",
  description:
    "See 34 projects from Prajium Innovations: ClinicTurn, an AI voice campaign platform, healthcare systems, CRMs, mobile apps, scrapers and more.",
  path: "/work",
});

export default function WorkPage() {
  const rest = projects.slice(1);
  const categories = projectCategories.filter((c) => c !== "Product");
  const counts: Record<string, number> = { All: rest.length };
  for (const p of rest) counts[p.category] = (counts[p.category] ?? 0) + 1;
  return (
    <>
      <PageHeader
        eyebrow="Work"
        crumbs={[{ label: "Work" }]}
        aside={<WorkVisual />}
        title={
          <>
            Products we own. <em>Software we ship.</em>
          </>
        }
        lead="ClinicTurn is the SaaS we built and run. Everything else here is shipped client and production work — SaaS, mobile, AI platforms, backends and data pipelines."
      />

      <section className="work-flagship" aria-labelledby="flag-title">
        <Link href={`/work/${flagship.slug}`} className="flag-card reveal" data-cursor="Case study">
          <ProjectCover kind={flagship.cover} seed={flagship.slug} large />
          <div className="flag-meta">
            <span className="spot-badge">★ {flagship.badge}</span>
            <h2 id="flag-title">{flagship.title}</h2>
            <p>{flagship.summary}</p>
            <ul className="tags">
              {flagship.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <span className="link-arrow">Read the case study →</span>
          </div>
        </Link>
      </section>

      <section className="work-archive" aria-labelledby="archive-title">
        <div className="archive-head">
          <h2 id="archive-title" className="reveal">
            All projects <em>({rest.length})</em>
          </h2>
          <p className="reveal">SaaS, mobile, AI platforms, backends and data — filter by what you need.</p>
        </div>
        <CategoryFilter id="wf" label="Filter projects by category" categories={categories} counts={counts}>
          <ul className="project-grid">
            {rest.map((p) => (
              <li key={p.slug} data-cat={slugify(p.category)}>
                <ProjectCard p={p} />
              </li>
            ))}
          </ul>
        </CategoryFilter>
      </section>
      <MotionRuntime />
    </>
  );
}
