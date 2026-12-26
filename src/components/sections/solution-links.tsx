import Link from "next/link";
import type { Solution } from "@/data/solutions";

/** Plain list of links to the solution pages. */
export default function SolutionLinks({ solutions, title }: { solutions: Solution[]; title: string }) {
  if (solutions.length === 0) return null;
  return (
    <section className="deliverables" aria-labelledby="sol-title">
      <h2 id="sol-title" className="eyebrow">
        {title}
      </h2>
      <ul className="sol-links">
        {solutions.map((s) => (
          <li key={s.slug} className="reveal">
            <Link href={`/solutions/${s.slug}`}>
              <span>{s.name}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
