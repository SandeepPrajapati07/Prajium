import ProjectCover from "@/components/shared/project-cover";
import Scene from "@/components/shared/scene";
import { PillarIcon } from "@/components/shared/pillar-icon";
import type { Service } from "@/data/services";

/** Work: a fanned stack of three real project mockups. */
export function WorkVisual() {
  return (
    <div className="hv-stack">
      <div className="hv-card c1">
        <ProjectCover kind="phone" seed="xpenly" />
      </div>
      <div className="hv-card c2">
        <ProjectCover kind="voice" seed="calling-agent" />
      </div>
      <div className="hv-card c3">
        <ProjectCover kind="queue" seed="clinicturn" />
      </div>
    </div>
  );
}

/** Services: a live "division board" — four tiles with real mini mockups around the brand mark. */
export function ServicesVisual({ services }: { services: Pick<Service, "slug" | "numeral" | "title" | "tag" | "cover">[] }) {
  return (
    <div className="sv-board">
      {services.map((s, i) => (
        <a key={s.slug} href={`#svc-${s.slug}`} className={`sv-tile t${i}`} style={{ "--i": i } as React.CSSProperties}>
          <div className="sv-head">
            <em>{s.numeral}</em>
            <span>
              <b>{s.title}</b>
              <small>{s.tag}</small>
            </span>
          </div>
          <div className="sv-mock">
            <ProjectCover kind={s.cover} seed={s.slug} />
          </div>
        </a>
      ))}
      <div className="sv-core" aria-hidden="true">
        <svg viewBox="0 0 48 32">
          <path d="M2 30 L14 12 L20 20 L28 4 L36 18 L40 13 L46 30" />
        </svg>
      </div>
      <svg className="sv-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 50 L25 25 M50 50 L75 25 M50 50 L25 75 M50 50 L75 75" />
      </svg>
    </div>
  );
}

/** About: a framed day-time landscape with the three pillars. */
export function AboutVisual() {
  return (
    <div className="hv-frame" data-time="day">
      <Scene id="about-hero" sunX={1100} sunY={260} decorative />
      <div className="hv-pillars">
        {(["create", "sustain", "transform"] as const).map((n) => (
          <span key={n}>
            <PillarIcon name={n} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Contact: a dusk landscape with a "we reply within 24h" note. */
export function ContactVisual() {
  return (
    <div className="hv-frame" data-time="dusk">
      <Scene id="contact-hero" sunX={820} sunY={470} decorative />
      <div className="hv-note">
        <span className="pulse" aria-hidden="true" /> Usually replies within 24 hours
      </div>
    </div>
  );
}
