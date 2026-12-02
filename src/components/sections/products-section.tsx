import Link from "next/link";
import ProjectCover from "@/components/shared/project-cover";
import { featuredProjects } from "@/data/projects";

/** Sticky horizontal rail of featured work (vertical scroll drives it on desktop). */
export default function ProductsSection() {
  const items = featuredProjects.slice(1, 7);
  return (
    <section className="work" aria-labelledby="work-title">
      <div className="work-sticky">
        <div className="work-head">
          <p className="eyebrow">03 — Selected work</p>
          <h2 id="work-title">
            Things we <em>ship</em> and <em>own</em>.
          </h2>
          <div className="work-bar" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="work-track">
          {items.map((p) => (
            <Link href={`/work/${p.slug}`} className="card" key={p.slug} data-cursor="View">
              <ProjectCover kind={p.cover} seed={p.slug} />
              <div className="card-meta">
                <span>
                  {p.category}
                  {p.badge ? ` · ${p.badge}` : ""}
                </span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </div>
            </Link>
          ))}
          <Link href="/work" className="card card-cta" data-cursor="All work">
            <div className="card-art art-next" aria-hidden="true">
              <span>20+</span>
            </div>
            <div className="card-meta">
              <span>Full archive</span>
              <h3>See all our work</h3>
              <p>SaaS, mobile apps, AI platforms, backends and data pipelines.</p>
              <span className="btn btn-solid">
                View all <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
