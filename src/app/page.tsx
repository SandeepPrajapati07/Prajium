import HeroSection from "@/components/sections/hero-section";
import MarqueeSection from "@/components/sections/marquee-section";
import StatsSection from "@/components/sections/stats-section";
import ClinicTurnSpotlight from "@/components/sections/clinicturn-spotlight";
import AboutSection from "@/components/sections/about-section";
import ServicesSection from "@/components/sections/services-section";
import ProductsSection from "@/components/sections/products-section";
import EngineeringSection from "@/components/sections/engineering-section";
import ProcessSection from "@/components/sections/process-section";
import JournalPreview from "@/components/sections/journal-preview";
import TeamTeaser from "@/components/sections/team-teaser";
import FaqSection from "@/components/sections/faq-section";
import { homeFaqs } from "@/data/home";
import MotionRuntime from "@/components/animations/motion-runtime";

// Static: rendered at build time; header, form and motion hydrate as small islands.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="content" />
      <MarqueeSection />
      <ClinicTurnSpotlight />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <EngineeringSection />
      <ProcessSection />
      <TeamTeaser />
      <JournalPreview />
      <FaqSection faqs={homeFaqs} eyebrow="06 — FAQ" />
      <MotionRuntime />
    </>
  );
}
