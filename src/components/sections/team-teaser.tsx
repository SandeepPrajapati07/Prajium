import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import SketchArt from "@/components/shared/sketch-art";
import { founder, team, teamSize } from "@/data/home";

/** Home-page teaser for the team: founder + core members as sketch tiles. */
export default function TeamTeaser() {
  const people = [{ name: founder.name, role: "Founder", sketch: founder.sketch }, ...team];
  return (
    <section className="team-teaser" aria-labelledby="tt-title">
      <div className="tt-head">
        <SectionHeading
          id="tt-title"
          eyebrow="The people"
          title={
            <>
              {teamSize} builders, <em>one</em> standard.
            </>
          }
        />
        <Link href="/about#team" className="btn btn-ghost reveal" data-magnetic>
          Meet the team <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="tt-row">
        {people.map((p, i) => (
          <li key={p.name} className="tt-tile reveal" style={{ "--i": i } as React.CSSProperties}>
            <Link href="/about#team" data-cursor="Meet">
              <SketchArt kind={p.sketch} id={`tt${i}`} className="tt-sketch" />
              <span className="tt-meta">
                <b>{p.name}</b>
                <small>{p.role}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
