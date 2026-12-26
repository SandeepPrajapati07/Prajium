import type { Metadata } from "next";
import PageHeader from "@/components/shared/page-header";
import { AboutVisual } from "@/components/shared/hero-visuals";
import AboutSection from "@/components/sections/about-section";
import StatsSection from "@/components/sections/stats-section";
import SectionHeading from "@/components/shared/section-heading";
import TeamSection from "@/components/sections/team-section";
import MotionRuntime from "@/components/animations/motion-runtime";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta({
  title: "About Our Product, AI & Web Studio",
  description:
    "Prajium Innovations is a remote-first, 10-person studio founded by Sandeep Prajapati. We build our own SaaS products, and websites, apps and AI for clients.",
  path: "/about",
});

const principles = [
  { t: "Builders, not middlemen", d: "The people who scope your project write, deploy and monitor it. No hand-offs." },
  { t: "Production from day one", d: "Typed code, reviews, CI/CD and monitoring from the first week — not at the end." },
  { t: "We run what we build", d: "Operating our own SaaS keeps us honest about reliability, support and cost." },
  { t: "You own everything", d: "Code, infrastructure and IP belong to you from the first commit." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        crumbs={[{ label: "About" }]}
        aside={<AboutVisual />}
        title={
          <>
            A small studio that builds <em>like a product company.</em>
          </>
        }
        lead="We're ten engineers, designers and growth specialists — remote-first, and working with teams across India, the USA, the UK, Europe, the UAE, Canada and Australia. We build our own products — ClinicTurn, Xpenly, a voice AI platform — and bring the same standards to yours."
      />
      <StatsSection />
      <AboutSection withLink={false} />

      <section className="principles" aria-labelledby="pr-title">
        <SectionHeading
          id="pr-title"
          eyebrow="How we work"
          title={
            <>
              Four promises we <em>keep.</em>
            </>
          }
        />
        <ol className="pr-list">
          {principles.map((p, i) => (
            <li key={p.t} className="reveal">
              <span className="psr-n">0{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <TeamSection />
      <MotionRuntime />
    </>
  );
}
