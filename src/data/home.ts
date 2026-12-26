import { siteConfig } from "@/config/site";
import type { SketchKind } from "@/components/shared/sketch-art";

// Home page content. Shaped so a CMS or API can replace these arrays later
// without touching the section components.
// All figures come from the founder's public portfolio — update them as they change.

export type Stat = { value: number; suffix?: string; label: string };
export type Division = { numeral: string; title: string; tag: string; body: string; points: string[] };
export type Step = { n: string; title: string; body: string };
export type TeamMember = {
  name: string;
  role: string;
  experience: string;
  /** One line on what they own in the team. */
  focus: string;
  skills: string[];
  /** Sketch illustrating what they do. */
  sketch: SketchKind;
};

export const techStack = [
  "Next.js",
  "React Native",
  "Python",
  "FastAPI",
  "AI Agents",
  "Voice AI",
  "Playwright",
  "Scrapy",
  "Node.js",
  "MongoDB",
  "Redis",
  "SEO · GEO · AEO",
  "Meta Ads",
];

export const stats: Stat[] = [
  { value: 4, label: "Years shipping" },
  { value: 34, suffix: "+", label: "Projects delivered" },
  { value: 10, label: "Builders in-house" },
  { value: 3, label: "Own products built" },
  { value: 1000, suffix: "+", label: "Leads / day handled by our voice AI" },
];

export const pillars = [
  {
    title: "Create",
    body: "Products and platforms designed from zero — SaaS, AI agents, mobile apps. Finished, not “MVP-forever”.",
    icon: "create",
  },
  {
    title: "Sustain",
    body: "Monitoring, scaling and support. If it has to stay up, we treat it like production from day one.",
    icon: "sustain",
  },
  {
    title: "Transform",
    body: "Automation, data and growth — RPA, scraping pipelines, SEO/GEO/AEO and ads that move real numbers.",
    icon: "transform",
  },
] as const;

export const divisions: Division[] = [
  {
    numeral: "I",
    title: "Products",
    tag: "SaaS we own",
    body: "We build and run our own software — ClinicTurn for clinics, Xpenly for personal finance, and a voice AI platform for sales teams. Owning products keeps our engineering honest.",
    points: ["Multi-tenant SaaS", "Billing & onboarding", "Live ops & analytics"],
  },
  {
    numeral: "II",
    title: "AI Labs",
    tag: "Agents that ship",
    body: "LLM integrations on OpenAI, Claude and Gemini. Voice calling agents, RAG chatbots, tool-calling and MCP agents with live monitoring.",
    points: ["AI voice agents", "RAG & knowledge bots", "Workflow agents & MCP"],
  },
  {
    numeral: "III",
    title: "Engineering",
    tag: "Web · Mobile · Data",
    body: "Next.js and React apps, React Native mobile, FastAPI and Node backends, plus production Python scrapers and RPA built to run overnight — not just in a demo.",
    points: ["Next.js / React / React Native", "Python, FastAPI, Node.js", "Scrapy, Playwright, RPA"],
  },
  {
    numeral: "IV",
    title: "Growth",
    tag: "Found & chosen",
    body: "Rank on Google and get cited by ChatGPT, Perplexity and Gemini. Technical SEO, schema, GEO/AEO, Meta Ads and social — focused on leads and sales, not impressions.",
    points: ["SEO · GEO · AEO", "Meta Ads", "Social media"],
  },
];

export const steps: Step[] = [
  { n: "01", title: "Discover", body: "A 30-minute call, then a written scope with timeline and fixed price within 3 days." },
  { n: "02", title: "Design", body: "Clickable prototype first. You see and test it before a single API is written." },
  { n: "03", title: "Build", body: "Weekly demos on a live staging link. No black box, no surprise invoices." },
  { n: "04", title: "Launch & sustain", body: "Deploy, monitor, iterate. We stay on as your engineering team if you want us to." },
];

/** Founder — details from buildbysandeep.dev. Shown with a monogram (no photos on the site). */
export const founder = {
  name: "Sandeep Prajapati",
  initials: "SP",
  sketch: "founder" as SketchKind,
  role: "Founder & Lead Engineer",
  location: "Working worldwide",
  bio: "A builder who ships for the world. Sandeep designs the product, writes the backend and scrapes the data when the source is messy — that's how ClinicTurn, the AI voice campaign platform, Xpenly and production Python scrapers got out the door.",
  quote: "If it has to stay up, we treat it like production from day one.",
  built: [
    { label: "ClinicTurn", href: "/work/clinicturn" },
    { label: "Calling Agent", href: "/work/calling-agent" },
    { label: "Xpenly", href: "/work/xpenly" },
  ],
  skills: ["Full Stack", "AI Agents", "Python & Scraping", "SEO · GEO · AEO", "Meta Ads"],
  links: [
    { label: "Portfolio", href: "https://buildbysandeep.dev" },
    { label: "Articles", href: "/blog" },
  ],
  stats: [
    { value: "4 yrs", label: "shipping production" },
    { value: "34+", label: "projects" },
    { value: "3", label: "own products" },
  ],
};

// Core team.
export const team: TeamMember[] = [
  {
    name: "Pritam Mishra",
    role: "Senior Developer",
    experience: "3+ yrs",
    focus: "Leads feature delivery across our web products, from API to UI.",
    skills: ["Next.js", "Node.js", "TypeScript"],
    sketch: "frontend",
  },
  {
    name: "Sharans Chauhan",
    role: "Senior SDE",
    experience: "3+ yrs",
    focus: "Designs scalable backends and keeps systems fast and reliable.",
    skills: ["System design", "APIs", "Databases"],
    sketch: "backend",
  },
  {
    name: "Susmita Roy",
    role: "UI/UX & Graphic Designer",
    experience: "3+ yrs",
    focus: "Shapes product flows, interfaces and brand visuals people enjoy.",
    skills: ["Figma", "UI/UX", "Branding"],
    sketch: "design",
  },
  {
    name: "Mayank Vaishnav",
    role: "QA Engineer",
    experience: "3+ yrs",
    focus: "Makes sure every release is tested, stable and ready to ship.",
    skills: ["Manual & automation", "Regression", "Bug tracking"],
    sketch: "qa",
  },
  {
    name: "Neeraj Chauhan",
    role: "Python Developer",
    experience: "3+ yrs",
    focus: "Builds Python services, automations and data pipelines.",
    skills: ["Python", "FastAPI", "Scraping"],
    sketch: "python",
  },
];

/** Total team size including the founder (shown in copy). */
export const teamSize = 10;

/** How a feature moves through the team — names must match `team` / `founder`. */
export const teamFlow: { stage: string; note: string; sketch: SketchKind; people: string[] }[] = [
  { stage: "Design", note: "Flows, interfaces and visuals", sketch: "design", people: ["Susmita Roy"] },
  {
    stage: "Build",
    note: "Web, backend and Python services",
    sketch: "frontend",
    people: ["Pritam Mishra", "Sharans Chauhan", "Neeraj Chauhan"],
  },
  { stage: "Test", note: "Every release checked before it ships", sketch: "qa", people: ["Mayank Vaishnav"] },
  { stage: "Ship & run", note: "Launch, monitor and iterate", sketch: "founder", people: ["Sandeep Prajapati"] },
];

/** Answer-first FAQ for the home page (rendered + FAQPage JSON-LD). Keep answers factual and short. */
export const homeFaqs: { q: string; a: string }[] = [
  {
    q: `What does ${siteConfig.legalName} do?`,
    a: `${siteConfig.legalName} is a remote-first product, AI and engineering studio founded by Sandeep Prajapati. We build our own SaaS products such as ClinicTurn, and we design and build websites, AI agents, web and mobile apps, data pipelines and SEO/GEO growth systems for other companies.`,
  },
  {
    q: "Which countries do you work with?",
    a: "We work with teams in India, the USA, the UK, Europe, the UAE, Canada and Australia. Our team works remotely and overlaps with US, UK, EU and Gulf working hours.",
  },
  {
    q: "What is ClinicTurn?",
    a: "ClinicTurn is our WhatsApp-first clinic management software for OPD practices. Patients book on WhatsApp and get a digital token and live queue link, while reception and doctors manage visits, vitals and digital prescriptions in one browser workspace — no patient app needed.",
  },
  {
    q: "Can you build AI agents and voice agents?",
    a: "Yes. We build AI voice calling agents, RAG knowledge assistants and tool-calling agents on OpenAI, Claude and Gemini. Our own voice campaign platform handles 1,000+ leads per campaign with live monitoring.",
  },
  {
    q: "Do you do SEO, GEO and AEO?",
    a: "Yes. We handle technical SEO, schema markup and Core Web Vitals, plus Generative and Answer Engine Optimisation so that ChatGPT, Claude, Perplexity and Gemini can understand and cite your site.",
  },
  {
    q: "How do projects start and how are they priced?",
    a: "Start with a 30-minute call. Within three days you receive a written scope with timeline and a fixed price for well-defined projects, or a monthly retainer for ongoing product work.",
  },
];
