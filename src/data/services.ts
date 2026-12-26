import type { CoverKind } from "./projects";

export type Service = {
  slug: string;
  /** Tint used for this division's panel. */
  hue: string;
  /** Mockup shown on the division panel (from a real project). */
  cover: CoverKind;
  numeral: string;
  title: string;
  tag: string;
  seoTitle: string;
  /** Search result snippet (keep under 160 characters). */
  seoDescription: string;
  summary: string;
  intro: string;
  deliverables: { title: string; body: string }[];
  stack: string[];
  relatedProjects: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "products",
    hue: "#2f6b57",
    cover: "queue",
    numeral: "I",
    title: "Products",
    tag: "SaaS we own",
    seoTitle: "SaaS & MVP Development Company",
    seoDescription:
      "SaaS and MVP development by a team that runs its own products: scope, design, multi-tenant build, billing, launch and support for founders worldwide.",
    summary: "We build and run our own software — owning products keeps our engineering honest.",
    intro:
      "ClinicTurn, Xpenly and our voice AI platform are products we designed and built ourselves. The same playbook — multi-tenant architecture, billing, onboarding, live operations — is what we bring to founders who want a product, not a project.",
    deliverables: [
      {
        title: "Product strategy & MVP scope",
        body: "We cut the idea down to the version people will pay for, then plan the next three releases.",
      },
      { title: "Multi-tenant SaaS", body: "Workspaces, roles, billing and onboarding built in from day one, not bolted on later." },
      { title: "Live operations", body: "Monitoring, analytics, support tooling and a release rhythm you can sustain." },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "WhatsApp API"],
    relatedProjects: ["clinicturn", "xpenly", "calling-agent"],
    faqs: [
      {
        q: "Can you build a SaaS product for us from scratch?",
        a: "Yes. We scope, design, build and launch, and can stay on as your product engineering team afterwards.",
      },
      { q: "Who owns the code?", a: "You do. The repository, infrastructure accounts and IP are yours from the first commit." },
    ],
  },
  {
    slug: "ai-labs",
    hue: "#5a5fb0",
    cover: "voice",
    numeral: "II",
    title: "AI Labs",
    tag: "Agents that ship",
    seoTitle: "AI Agent Development Company",
    seoDescription:
      "AI agent development: voice agents, RAG chatbots and tool-calling agents on OpenAI, Claude and Gemini, with guardrails, testing and live monitoring.",
    summary: "Voice agents, RAG chatbots and tool-calling agents on OpenAI, Claude and Gemini — with monitoring.",
    intro:
      "We build AI features that hold up in production: voice agents that handle real call volume, knowledge assistants grounded in your documents, and agents that act inside your existing tools through function calling and MCP.",
    deliverables: [
      {
        title: "AI voice agents",
        body: "Inbound and outbound calling with telephony, streaming speech, tool calls, handoff to humans and live dashboards.",
      },
      {
        title: "RAG & knowledge assistants",
        body: "Chunking, retrieval, citations and evaluation so answers stay grounded in your content.",
      },
      {
        title: "Workflow agents & MCP",
        body: "Agents that read and write to your CRM, database or internal APIs — with guardrails and audit logs.",
      },
    ],
    stack: ["OpenAI", "Claude", "Gemini", "LangChain", "FastAPI", "Twilio", "Redis"],
    relatedProjects: ["calling-agent", "ai-agent-backend", "job-board"],
    faqs: [
      {
        q: "Which model do you use?",
        a: "Whichever fits the task and budget. We design for model portability so you can switch providers later.",
      },
      {
        q: "How do you stop the AI from making things up?",
        a: "Grounding with retrieval, strict tool schemas, evaluation sets and human handoff for anything uncertain.",
      },
    ],
  },
  {
    slug: "engineering",
    hue: "#b4532a",
    cover: "terminal",
    numeral: "III",
    title: "Engineering",
    tag: "Web · Mobile · Data",
    seoTitle: "Web, Mobile & Custom Software Development",
    seoDescription:
      "Custom software development: Next.js web apps, React Native mobile apps, Python and Node backends, web scraping and automation, built for production.",
    summary: "Next.js, React Native, FastAPI and Node — plus production scrapers and RPA built to run overnight.",
    intro:
      "Full-stack web apps, cross-platform mobile apps, backends and data pipelines. We treat everything like production from the first week: typed code, reviews, CI/CD and monitoring.",
    deliverables: [
      { title: "Web apps & dashboards", body: "Next.js and React apps, admin systems and customer portals that feel finished." },
      { title: "Mobile apps", body: "React Native + Expo apps for iOS and Android, from prototype to the stores." },
      {
        title: "Data pipelines & RPA",
        body: "Scrapy and Playwright scrapers with proxies and retries, plus authorised portal automation.",
      },
    ],
    stack: ["Next.js", "React Native", "Python", "FastAPI", "Node.js", "Playwright", "Scrapy", "AWS"],
    relatedProjects: ["healthcare-patient-management", "scraping-platform", "real-estate-crm"],
    faqs: [
      {
        q: "Do you take over existing codebases?",
        a: "Yes. We start with a short audit, fix what is risky, then improve it in small, safe steps.",
      },
      {
        q: "Do you scrape any website?",
        a: "Only public data or portals you are authorised to automate, within the site's terms and the law.",
      },
    ],
  },
  {
    slug: "growth",
    hue: "#b58a2a",
    cover: "social",
    numeral: "IV",
    title: "Growth",
    tag: "Found & chosen",
    seoTitle: "SEO, GEO, AEO & Meta Ads Services",
    seoDescription:
      "Technical SEO, GEO and AEO to be found on Google and cited by ChatGPT, Claude and Perplexity, plus Meta Ads and social tracked to leads, not impressions.",
    summary: "Technical SEO, GEO/AEO for AI search, Meta Ads and social — measured in leads, not impressions.",
    intro:
      "Search is no longer just ten blue links. We optimise for Google and for being cited by ChatGPT, Claude, Perplexity and Gemini, then back it up with ads and social that are tracked to real conversions.",
    deliverables: [
      { title: "Technical SEO", body: "Core Web Vitals, schema, crawlability and site architecture." },
      { title: "GEO & AEO", body: "Answer-first content, entity schema, llms.txt and AI-crawler access so AI engines can quote you." },
      { title: "Meta Ads & social", body: "Campaign setup, creative testing, pixel and conversion tracking, retargeting and scaling." },
    ],
    stack: ["Google Search Console", "Schema.org", "Meta Ads", "GA4", "Next.js"],
    relatedProjects: ["clinicturn", "social-dashboard"],
    faqs: [
      {
        q: "What is GEO / AEO?",
        a: "Generative and Answer Engine Optimisation — structuring your site so AI assistants understand it and cite it in answers.",
      },
      { q: "How do you report results?", a: "Leads, sales and cost per result — not just traffic or impressions." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const engagementModels = [
  {
    name: "Fixed-scope project",
    best: "A clear MVP, website or feature",
    points: ["Written scope and fixed price in 3 days", "Weekly demos on a staging link", "30 days of post-launch fixes"],
  },
  {
    name: "Dedicated product team",
    best: "Ongoing product development",
    points: ["A pod of 2–5 engineers + designer", "Sprint planning with your team", "Monthly retainer, cancel anytime"],
    highlight: true,
  },
  {
    name: "AI & growth partnership",
    best: "Agents, automation and acquisition",
    points: ["AI agents and RAG in production", "SEO/GEO and Meta Ads tied to leads", "Monthly reports on real numbers"],
  },
];

export const stackGroups = [
  { label: "Frontend", items: ["Next.js", "React", "TypeScript", "React Native", "Expo", "Tailwind"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "Python", "WebSocket", "Redis"] },
  { label: "AI", items: ["OpenAI", "Claude", "Gemini", "LangChain", "RAG", "MCP"] },
  { label: "Data & Infra", items: ["MongoDB", "PostgreSQL", "AWS", "Docker", "Scrapy", "Playwright"] },
];
