import Link from "next/link";
import ProjectCover from "@/components/shared/project-cover";
import type { Project } from "@/data/projects";

/** Card used on /work, service pages and anywhere projects are listed. */
export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/work/${p.slug}`} className="project-card" data-cursor="View">
      <div className="pc-media">
        <ProjectCover kind={p.cover} seed={p.slug} />
        {p.badge && (
          <span className="pc-badge">
            {p.featured ? "★ " : ""}
            {p.badge}
          </span>
        )}
      </div>
      <div className="pc-body">
        <span className="pc-cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <ul className="pc-stack" aria-label="Tech stack">
          {p.stack.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
          {p.stack.length > 3 && <li>+{p.stack.length - 3}</li>}
        </ul>
        <span className="pc-more" aria-hidden="true">
          View project <i>→</i>
        </span>
      </div>
    </Link>
  );
}
