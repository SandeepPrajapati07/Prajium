import Scene from "@/components/shared/scene";
import ButtonLink from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-scene">
        <Scene id="hero" rich />
      </div>
      <div className="hero-content">
        <p className="chip">
          <span className="pulse" aria-hidden="true" />
          <span>
            <span data-greeting>Hello</span>
            <span className="hide-sm"> · Building for teams in India, USA, UK, Europe &amp; UAE</span>
            <span className="show-sm"> · Working worldwide</span>
          </span>
        </p>
        <h1 className="hero-title" id="hero-title">
          <span className="sr-only">We build software that keeps working.</span>
          <span className="line" aria-hidden="true">
            <span className="w">We</span>{" "}
            <span className="w rotator">
              <span className="rot-word">build</span>
            </span>
          </span>
          <span className="line" aria-hidden="true">
            <span className="w">software</span> <span className="w">that</span>
          </span>
          <span className="line" aria-hidden="true">
            <span className="w">
              <em>keeps working.</em>
            </span>
          </span>
        </h1>
        <p className="hero-sub reveal">
          A 10-person product &amp; engineering studio. We ship our own SaaS products and build AI agents, web &amp; mobile apps, data
          pipelines and growth systems for teams worldwide.
        </p>
        <div className="hero-actions reveal">
          <ButtonLink href="/contact" cursorLabel="Let's talk" arrow>
            Start a project
          </ButtonLink>
          <ButtonLink href="/work/clinicturn" variant="ghost" cursorLabel="View">
            Meet ClinicTurn
          </ButtonLink>
        </div>
      </div>
      <a href="#content" className="scroll-cue">
        <span aria-hidden="true" />
        Scroll
      </a>
    </section>
  );
}
