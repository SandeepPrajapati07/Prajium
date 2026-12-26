/**
 * Public address used in canonicals, sitemap, robots, Open Graph and JSON-LD.
 * Production builds fall back to the live domain, so a missing
 * NEXT_PUBLIC_SITE_URL can never publish localhost links.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://www.prajium.com" : "http://localhost:3000")
).replace(/\/+$/, "");

/**
 * Company-wide configuration. Change the brand name here and it updates
 * across the header, footer, metadata, JSON-LD and preloader.
 */
export const siteConfig = {
  name: "prajium",
  sub: "Innovations",
  legalName: "Prajium Innovations",
  url: siteUrl,
  description:
    "A remote-first product, AI and engineering studio working with teams in India, the USA, the UK, Europe, the UAE, Canada and Australia. We build our own SaaS products and create AI agents, web & mobile apps, data pipelines and SEO/GEO growth systems.",
  /** Search result snippet for the home page (keep under 160 characters). */
  metaDescription:
    "Prajium Innovations designs and builds websites, AI agents, mobile apps and SaaS for teams worldwide. Fixed scope and price in 3 days, weekly demos.",
  /** Where we work with clients — used in copy and in JSON-LD `areaServed`. */
  markets: ["India", "USA", "UK", "Europe", "UAE", "Canada", "Australia"],
  areaServed: ["IN", "US", "GB", "EU", "AE", "CA", "AU"],
  /** Topics the company is an authority on (JSON-LD `knowsAbout`, llms.txt). */
  knowsAbout: [
    "SaaS product development",
    "AI agents",
    "AI voice agents",
    "Retrieval-augmented generation (RAG)",
    "Model Context Protocol (MCP)",
    "Website design",
    "Web development",
    "Mobile app development",
    "Custom CRM development",
    "Next.js",
    "React Native",
    "Python",
    "FastAPI",
    "Web scraping",
    "RPA",
    "SEO",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "Meta Ads",
    "Clinic management software",
  ],
  email: "info@buildbysandeep.dev",
  country: "India",
  timezone: "Asia/Kolkata",
  tagline: "Create. Sustain. Transform.",
  // Fill real profile URLs before launch; empty entries are not rendered.
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "Instagram", href: "" },
  ],
} as const;

export const activeSocials = siteConfig.socials.filter((s) => s.href);
