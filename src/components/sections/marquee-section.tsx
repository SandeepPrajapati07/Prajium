import { techStack } from "@/data/home";

export default function MarqueeSection() {
  return (
    <div className="marquee">
      <p className="sr-only">Technologies we use: {techStack.join(", ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        {[...techStack, ...techStack].map((t, i) => (
          <span key={i} style={{ display: "contents" }}>
            <span>{t}</span>
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
