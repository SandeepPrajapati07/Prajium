import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import SketchArt from "@/components/shared/sketch-art";
import { founder, team, teamFlow, teamSize } from "@/data/home";

export default function TeamSection() {
  const more = teamSize - 1 - team.length;
  return (
    <section className="team-v2" id="team" aria-labelledby="team-title">
      <SectionHeading
        id="team-title"
        eyebrow="Team"
        title={
          <>
            Ten builders. <em>One</em> standard.
          </>
        }
        lead="Small enough that you talk to the people doing the work. Big enough to cover product, AI, data and growth under one roof."
      />

      {/* Founder spotlight */}
      <article className="founder reveal" aria-labelledby="founder-name">
        <div className="founder-portrait">
          <SketchArt kind={founder.sketch} id="founder" className="sketch-lg" />
          <span className="fp-badge">★ Founder</span>
          <span className="fp-live">
            <i /> Building ClinicTurn
          </span>
        </div>
        <div className="founder-copy">
          <p className="eyebrow">Meet the founder</p>
          <h3 id="founder-name">{founder.name}</h3>
          <p className="founder-role">
            {founder.role} · {founder.location}
          </p>
          <blockquote>“{founder.quote}”</blockquote>
          <p className="founder-bio">{founder.bio}</p>
          <dl className="founder-stats">
            {founder.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="founder-built">
            <span>Built</span>
            {founder.built.map((b) => (
              <Link key={b.label} href={b.href}>
                {b.label} ↗
              </Link>
            ))}
          </div>
          <ul className="tags">
            {founder.skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="founder-links">
            {founder.links.map((l) =>
              l.href.startsWith("http") ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid" data-magnetic>
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link key={l.label} href={l.href} className="btn btn-ghost" data-magnetic>
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              ),
            )}
          </div>
        </div>
      </article>

      {/* Core team */}
      <div className="core-head reveal">
        <h3>
          The core <em>team</em>
        </h3>
        <span>
          {team.length + 1} of {teamSize} builders
        </span>
      </div>
      <ul className="tm-stats reveal" aria-label="Core team at a glance">
        <li>
          <b>{team.length}</b> core members
        </li>
        <li>
          <b>{team.length * 3}+</b> yrs combined experience
        </li>
        <li>
          <b>{teamFlow.length}</b> disciplines, one flow
        </li>
        <li>
          <b>
            <span className="pulse" aria-hidden="true" />
          </b>
          Remote-first · clients worldwide
        </li>
      </ul>

      <ul className="tm-grid">
        {team.map((m, i) => (
          <li key={m.name} className="tm-card reveal" data-tilt style={{ "--i": i } as React.CSSProperties}>
            <div className="tm-art">
              <SketchArt kind={m.sketch} id={`tm${i}`} className="sketch-cover" />
              <span className="tm-exp">
                <i aria-hidden="true" /> {m.experience} exp
              </span>
              <span className="tm-n" aria-hidden="true">
                {String(i + 2).padStart(2, "0")}
              </span>
            </div>
            <div className="tm-body">
              <span className="tm-role">{m.role}</span>
              <h4>{m.name}</h4>
              <p>{m.focus}</p>
              <ul className="tm-skills" aria-label={`${m.name}'s skills`}>
                {m.skills.map((sk) => (
                  <li key={sk}>{sk}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        {more > 0 && (
          <li className="tm-card tm-more reveal">
            <div className="tm-more-inner">
              <div className="more-stack" aria-hidden="true">
                {Array.from({ length: Math.min(more, 5) }, (_, i) => (
                  <span key={i} style={{ "--k": i } as React.CSSProperties} />
                ))}
              </div>
              <b>+{more} more builders</b>
              <p>Engineering, design &amp; growth — one team from scoping to support.</p>
              <Link href="/contact" className="btn btn-solid" data-magnetic>
                Work with the team <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        )}
      </ul>

      {/* How a feature moves through the team */}
      <section className="flow reveal" aria-labelledby="flow-title">
        <div className="flow-head">
          <p className="eyebrow">How we work together</p>
          <h3 id="flow-title">
            One feature, <em>four hands.</em>
          </h3>
        </div>
        <ol className="flow-track">
          <li className="flow-line" aria-hidden="true">
            <span className="flow-runner" />
          </li>
          {teamFlow.map((f, i) => (
            <li key={f.stage} className="flow-step" style={{ "--i": i } as React.CSSProperties}>
              <div className="flow-node reveal">
                <SketchArt kind={f.sketch} id={`flow${i}`} className="flow-sketch" />
              </div>
              <span className="flow-n">0{i + 1}</span>
              <b>{f.stage}</b>
              <span className="flow-note">{f.note}</span>
              <ul className="flow-people">
                {f.people.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
