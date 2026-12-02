import SectionHeading from "@/components/shared/section-heading";
import ButtonLink from "@/components/ui/button";
import { engagementModels } from "@/data/services";

export default function EngagementSection() {
  return (
    <section className="engage" aria-labelledby="engage-title">
      <SectionHeading
        id="engage-title"
        eyebrow="How we engage"
        title={
          <>
            Pick the shape that <em>fits.</em>
          </>
        }
        lead="Three ways to work with us — switch between them as your product grows."
      />
      <div className="engage-grid">
        {engagementModels.map((m) => (
          <article key={m.name} className={`engage-card reveal${m.highlight ? " hot" : ""}`}>
            {m.highlight && <span className="engage-badge">Most chosen</span>}
            <h3>{m.name}</h3>
            <p className="engage-best">Best for: {m.best}</p>
            <ul>
              {m.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ButtonLink href="/contact" variant={m.highlight ? "solid" : "ghost"} arrow>
              Discuss this
            </ButtonLink>
          </article>
        ))}
      </div>
    </section>
  );
}
