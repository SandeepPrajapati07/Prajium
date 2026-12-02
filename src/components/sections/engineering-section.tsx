export default function EngineeringSection() {
  return (
    <section className="kernel" aria-labelledby="eng-title">
      <div className="kernel-copy">
        <p className="eyebrow reveal">Built by engineers</p>
        <h2 className="reveal" id="eng-title">
          Production from <em>day one.</em>
        </h2>
        <p className="lead reveal">
          No hand-offs between agencies and freelancers. The people who scope your project are the people who write, deploy and monitor it.
        </p>
        <ul className="checks reveal">
          <li>Typed, tested, reviewed code</li>
          <li>CI/CD and monitoring included</li>
          <li>You own the repo, always</li>
        </ul>
      </div>
      <div className="code reveal" aria-hidden="true">
        <div className="code-top">
          <i />
          <i />
          <i />
          <span>studio.config.ts</span>
          <b>● SYS_READY</b>
        </div>
        {/* Code is typed out by the motion runtime when scrolled into view. */}
        <pre className="code-body">
          <code data-type="" />
          <span className="caret" />
        </pre>
      </div>
    </section>
  );
}
