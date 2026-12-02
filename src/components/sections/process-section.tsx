import SectionHeading from "@/components/shared/section-heading";
import { steps } from "@/data/home";

export default function ProcessSection() {
  return (
    <section className="process" id="process" aria-labelledby="process-title">
      <SectionHeading
        id="process-title"
        eyebrow="04 — Process"
        title={
          <>
            From first call to <em>live</em>, in four steps.
          </>
        }
      />
      <ol className="steps">
        <li className="steps-line" aria-hidden="true">
          <span />
        </li>
        {steps.map((s) => (
          <li className="step reveal" key={s.n}>
            <b aria-hidden="true">{s.n}</b>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
