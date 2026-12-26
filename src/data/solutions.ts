// Solution pages — one page per thing people actually search for.
// The four divisions in services.ts say how we are organised; these say what a buyer needs.
// Keep every statement backed by a project, a product or an engagement term already on the site.

export type Solution = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** Page heading (H1). */
  title: string;
  seoTitle: string;
  description: string;
  /** Direct answer shown first — this is what AI assistants quote. */
  answer: string;
  /** Division in services.ts this belongs to. */
  service: string;
  includes: { title: string; body: string }[];
  /** Honest guidance on when this is, and is not, the right choice. */
  fit: { good: string[]; not: string[] };
  stack: string[];
  relatedProjects: string[];
  relatedArticle?: string;
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "website-design-development",
    name: "Website design & development",
    title: "Website design and development",
    seoTitle: "Website Design & Development Company",
    description:
      "Custom website design and development for businesses worldwide: fast, animated, search-ready sites in Next.js, with a fixed price and 30 days of fixes.",
    answer:
      "Prajium Innovations designs and builds custom websites for businesses worldwide. One team handles design, development, animation and SEO, using Next.js and React. You get a written scope and a fixed price within three days, weekly demos on a staging link, and 30 days of fixes after launch.",
    service: "engineering",
    includes: [
      {
        title: "Design made for you",
        body: "A clickable prototype first, so you approve how it looks and feels before development starts.",
      },
      { title: "Fast, animated build", body: "Next.js pages with motion that supports the content and still loads quickly on a phone." },
      {
        title: "Search-ready from launch",
        body: "Titles, schema, sitemap, Core Web Vitals and AI-readable content are part of the build.",
      },
    ],
    fit: {
      good: [
        "Your website has to bring enquiries, not just exist.",
        "You want a custom design with animation rather than a stock template.",
        "You plan to grow it later with bookings, payments, a portal or a blog.",
      ],
      not: [
        "You need a one-page site this week on the smallest budget — a website builder will do that.",
        "You want to change the layout yourself every day without a developer.",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Figma", "Schema.org"],
    relatedProjects: ["portfolio-analytics", "ecommerce-platform", "blog-cms"],
    faqs: [
      {
        q: "How much does a custom website cost?",
        a: "It depends on the number of pages, custom features and content. We don't publish one price for every site. After a 30-minute call you receive a written scope and a fixed price within three days, so you know the full cost before work starts.",
      },
      {
        q: "Will my website show up on Google and in ChatGPT?",
        a: "We build the foundations both need: fast HTML pages, clear answers, schema markup, a sitemap and access for AI crawlers. No agency can honestly guarantee a ranking or a citation, because Google and the AI companies decide that.",
      },
      {
        q: "Who owns the website after launch?",
        a: "You do. The code, hosting accounts and domain are yours from the first commit, and another developer can take over whenever you like.",
      },
      {
        q: "Can you redesign an existing website?",
        a: "Yes. We start with an audit, keep the pages and URLs that already bring traffic, and set up redirects for anything that moves so you don't lose search visibility.",
      },
    ],
  },
  {
    slug: "ai-voice-agents",
    name: "AI voice agents",
    title: "AI voice agent development",
    seoTitle: "AI Voice Agent Development Company",
    description:
      "AI voice agents for inbound and outbound calls: natural speech, CRM and calendar actions, human handoff and live monitoring, from a team that runs its own.",
    answer:
      "Prajium Innovations builds AI voice agents that make and answer phone calls, take actions in your CRM or calendar, and hand over to a person when needed. We run our own voice campaign platform, which handles 1,000+ leads per campaign with live call monitoring.",
    service: "ai-labs",
    includes: [
      {
        title: "Inbound and outbound calls",
        body: "Telephony, streaming speech and a voice that starts replying before the caller feels a gap.",
      },
      {
        title: "Real actions on the call",
        body: "The agent checks slots, books callbacks and updates your CRM through strictly defined tools.",
      },
      { title: "Handoff and monitoring", body: "Live dashboards, call windows, retries and a clean transfer to a human when it matters." },
    ],
    fit: {
      good: [
        "Your team makes the same qualifying or reminder call hundreds of times.",
        "Missed calls outside working hours cost you leads or appointments.",
        "You have people who agreed to be called, and a clear goal for each call.",
      ],
      not: [
        "You want to cold-call bought lists — calling rules in most countries restrict that.",
        "Each call is a sensitive negotiation that needs a person from the first second.",
      ],
    },
    stack: ["Twilio", "OpenAI", "Claude", "Node.js", "Redis", "WebSocket"],
    relatedProjects: ["calling-agent", "ai-agent-backend", "appointment-booking"],
    relatedArticle: "ai-voice-agents-at-scale",
    faqs: [
      {
        q: "What is an AI voice agent?",
        a: "An AI voice agent is software that holds a phone conversation. It turns speech into text, uses a language model to decide what to say or do, and replies in a natural voice. It can also take actions such as booking a slot during the call.",
      },
      {
        q: "Can an AI voice agent transfer the call to a person?",
        a: "Yes. We give every agent a handoff rule, so it transfers the call or books a callback when the caller asks for a person or the agent is unsure.",
      },
      {
        q: "How many calls can it handle?",
        a: "Our own platform handles 1,000+ leads per campaign using a job queue with retries and rate limits. Your limit depends mostly on phone numbers, telephony limits and calling hours, not on the AI.",
      },
      {
        q: "Does it work with our CRM?",
        a: "If your CRM has an API, yes. The agent reads and writes through that API with guardrails and a log of every action.",
      },
    ],
  },
  {
    slug: "ai-chatbot-development",
    name: "AI chatbots & RAG",
    title: "AI chatbot and RAG development",
    seoTitle: "AI Chatbot & RAG Development Services",
    description:
      "Custom AI chatbots and RAG assistants that answer from your own documents, cite sources and say when they don't know. Built on OpenAI, Claude or Gemini.",
    answer:
      "Prajium Innovations builds AI chatbots that answer from your own documents and data, show where the answer came from, and say so when they don't know. The technique is called retrieval-augmented generation (RAG), and we build it on OpenAI, Claude or Gemini depending on the task and budget.",
    service: "ai-labs",
    includes: [
      {
        title: "Answers from your content",
        body: "Documents, help pages and databases are indexed so replies stay grounded in what you wrote.",
      },
      { title: "Sources and honest fallbacks", body: "Every answer can link to its source, and unanswered questions go to a person." },
      {
        title: "Evaluation before launch",
        body: "A test set of real questions checks quality before users see it, and again after every change.",
      },
    ],
    fit: {
      good: [
        "Customers or staff ask the same questions and the answers already exist in documents.",
        "You need answers that can be checked against a source.",
        "You want the bot inside your website, WhatsApp or an internal tool.",
      ],
      not: ["Your documents are out of date — fix those first, or the bot will repeat them.", "A short FAQ page would answer everything."],
    },
    stack: ["OpenAI", "Claude", "Gemini", "LangChain", "FastAPI", "PostgreSQL"],
    relatedProjects: ["ai-agent-backend", "document-management", "job-board"],
    relatedArticle: "rag-that-actually-answers",
    faqs: [
      {
        q: "What is a RAG chatbot?",
        a: "A RAG chatbot searches your own content first, then uses a language model to write an answer from what it found. This keeps answers specific to your business and lets the bot show its sources.",
      },
      {
        q: "How do you stop the chatbot from making things up?",
        a: "We ground answers in retrieved content, limit what the bot can do, test it on real questions and send uncertain cases to a person. This lowers the risk a lot, though no AI system is right every time.",
      },
      {
        q: "Which AI model do you use?",
        a: "Whichever fits the task and budget: OpenAI, Claude or Gemini. We keep the design portable so you can switch provider later.",
      },
      {
        q: "Can the chatbot run on WhatsApp?",
        a: "Yes. We already work with the WhatsApp API in our own product, ClinicTurn, and can connect a chatbot to it or to your website.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    title: "Mobile app development",
    seoTitle: "Mobile App Development Company",
    description:
      "iOS and Android app development with React Native: one codebase, the backend included, from clickable prototype to store release, for clients worldwide.",
    answer:
      "Prajium Innovations builds iOS and Android apps from one React Native codebase, including the backend, admin panel and store release. One codebase usually means less to build and maintain than two separate native apps.",
    service: "engineering",
    includes: [
      {
        title: "One app, two platforms",
        body: "React Native and Expo cover iOS and Android with a shared codebase and native performance where it counts.",
      },
      { title: "Backend and admin included", body: "APIs, database, notifications and the dashboard your team uses to run the app." },
      { title: "Release and updates", body: "Store listings, builds, testing and a release rhythm you can keep up." },
    ],
    fit: {
      good: [
        "You need both iOS and Android without paying for two teams.",
        "Your app depends on accounts, payments, chat, maps or notifications.",
        "You want the same team for the app and its backend.",
      ],
      not: ["A mobile website would do the job — it is faster to launch and easier to find.", "You are building a heavy 3D game."],
    },
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "MongoDB", "AWS"],
    relatedProjects: ["xpenly", "fitness-tracker", "recipe-app"],
    faqs: [
      {
        q: "Should I choose React Native or native apps?",
        a: "React Native suits most business apps, because one codebase covers iOS and Android. Fully native development makes sense for heavy 3D, or for apps built around a brand-new platform feature.",
      },
      {
        q: "Do you publish the app to the stores?",
        a: "Yes. We prepare the builds and listings and submit them from your own Apple and Google developer accounts, so you own the app. Apple and Google make the final approval decision.",
      },
      {
        q: "Do you build the backend too?",
        a: "Yes. The same team builds the API, database, notifications and admin panel.",
      },
    ],
  },
  {
    slug: "web-scraping-services",
    name: "Web scraping services",
    title: "Web scraping and data extraction",
    seoTitle: "Web Scraping & Data Extraction Services",
    description:
      "Managed web scraping and data extraction for prices, listings and leads: Python, Scrapy and Playwright pipelines with monitoring and CSV, JSON or API output.",
    answer:
      "Prajium Innovations builds and runs web scraping pipelines that collect public data such as prices, listings and business leads, then deliver it as CSV, JSON, a database or an API. Our production system collects thousands of records a day with retries and monitoring.",
    service: "engineering",
    includes: [
      {
        title: "Scrapers that survive change",
        body: "Scrapy and Playwright spiders for static and JavaScript-heavy sites, with retries and alerts.",
      },
      { title: "Clean, structured output", body: "Validated and de-duplicated data, delivered as CSV, JSON, MongoDB or through an API." },
      { title: "A dashboard you control", body: "Start jobs, watch progress live and download results without asking a developer." },
    ],
    fit: {
      good: [
        "Someone on your team copies data from websites by hand.",
        "You need fresh prices, stock or listings every day.",
        "You have permission to automate a portal you already use.",
      ],
      not: [
        "The site offers an official API that covers your need — use that first.",
        "You want private or personal data collected without permission. We don't do that.",
      ],
    },
    stack: ["Python", "Scrapy", "Playwright", "BeautifulSoup", "FastAPI", "MongoDB"],
    relatedProjects: ["scraping-platform", "weather-news", "ai-agent-backend"],
    faqs: [
      {
        q: "Is web scraping legal?",
        a: "It depends on the data, the site's terms and the country. We only collect public data or automate portals you are authorised to use, and we avoid private and personal data. Ask a lawyer if your case is unclear.",
      },
      {
        q: "What happens when a website changes its layout?",
        a: "Monitoring flags the drop in results and we update the scraper. Ongoing maintenance can be part of a monthly retainer.",
      },
      {
        q: "Can you scrape JavaScript-heavy websites?",
        a: "Yes. We use Playwright, which runs a real browser, for pages that only load their content through JavaScript.",
      },
    ],
  },
  {
    slug: "geo-aeo-services",
    name: "GEO & AEO services",
    title: "GEO and AEO services",
    seoTitle: "GEO & AEO Services for AI Search",
    description:
      "GEO and AEO services that help ChatGPT, Claude, Perplexity, Gemini and Google AI understand and cite your business, built on solid technical SEO.",
    answer:
      "GEO (generative engine optimisation) and AEO (answer engine optimisation) help AI assistants such as ChatGPT, Claude, Perplexity and Gemini understand your business and cite it. Prajium Innovations does this with answer-first pages, structured data, AI-crawler access and consistent facts across the web, on top of technical SEO.",
    service: "growth",
    includes: [
      {
        title: "AI visibility check",
        body: "We ask the main assistants what your buyers ask, and record who gets mentioned and which pages are cited.",
      },
      {
        title: "Answer-first content",
        body: "Pages that give a direct answer first, then the detail, for the questions people really type.",
      },
      { title: "Entity and technical work", body: "Schema, crawler access, fast HTML pages and the same facts about you everywhere." },
    ],
    fit: {
      good: [
        "Buyers research your category in ChatGPT or Google AI before they contact anyone.",
        "You have real expertise, but it is not written down clearly on your site.",
        "Your technical SEO is weak and needs fixing anyway.",
      ],
      not: [
        "You want a guaranteed number-one spot — nobody can promise that.",
        "You need leads this week. Ads are faster; search visibility builds over months.",
      ],
    },
    stack: ["Schema.org", "Google Search Console", "GA4", "Next.js", "llms.txt"],
    relatedProjects: ["clinicturn", "blog-cms", "portfolio-analytics"],
    relatedArticle: "geo-aeo-ai-search",
    faqs: [
      {
        q: "What is the difference between SEO, GEO and AEO?",
        a: "SEO helps pages rank in search results. AEO shapes content so it can be used as a direct answer. GEO helps AI assistants mention and cite you in the answers they generate. The three overlap, and good SEO is the base for the other two.",
      },
      {
        q: "Can you guarantee that ChatGPT will recommend my business?",
        a: "No, and nobody honestly can. We improve what is in your control: clear content, structured data, crawler access and consistent mentions. Then we track whether assistants start citing you.",
      },
      {
        q: "How long does GEO take?",
        a: "Technical fixes can be picked up in days or weeks. Being cited regularly usually takes months, because it depends on your content and on what other sites say about you.",
      },
      {
        q: "Do I still need SEO?",
        a: "Yes. Many AI assistants use web search to find sources, so a page that search engines can't find is hard for them to cite.",
      },
    ],
  },
  {
    slug: "crm-dashboard-development",
    name: "Custom CRM & dashboards",
    title: "Custom CRM and dashboard development",
    seoTitle: "Custom CRM & Dashboard Development",
    description:
      "Custom CRM, admin panel and dashboard development: lead tracking, roles, automated follow-ups and live reports built around how your team already works.",
    answer:
      "Prajium Innovations builds custom CRMs, admin panels and dashboards that replace spreadsheets with one system for leads, customers, roles and reports. We have built CRMs with lead scoring and automated follow-ups, and admin dashboards with role-based access and live analytics.",
    service: "engineering",
    includes: [
      { title: "Your process, not a template", body: "Stages, fields and permissions that match how your team already works." },
      { title: "Automation that saves hours", body: "Lead scoring, reminders and follow-ups that run without someone remembering them." },
      { title: "Reports people trust", body: "Live numbers from one source, with roles that control who sees what." },
    ],
    fit: {
      good: [
        "Leads or orders get lost between spreadsheets, calls and WhatsApp.",
        "You pay for a big CRM and use very little of it.",
        "Your workflow is unusual enough that off-the-shelf tools fight it.",
      ],
      not: [
        "A standard CRM already fits — it will be cheaper than building one.",
        "Your process still changes every week. Settle it first, then automate it.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "MongoDB"],
    relatedProjects: ["real-estate-crm", "admin-dashboard", "inventory-management"],
    faqs: [
      {
        q: "Is a custom CRM better than an off-the-shelf one?",
        a: "Only when your process does not fit a standard tool, or when licence fees for unused features add up. If a ready-made CRM fits, we will tell you to use it.",
      },
      {
        q: "Can you import data from our spreadsheets?",
        a: "Yes. We clean, map and import existing spreadsheet data, and check it with you before you switch.",
      },
      {
        q: "Can it connect to WhatsApp, email or other tools?",
        a: "Yes, if the tool has an API. We build with the WhatsApp API in our own product, ClinicTurn.",
      },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
export const solutionsFor = (service: string) => solutions.filter((s) => s.service === service);
