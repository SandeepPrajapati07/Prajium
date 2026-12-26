// Blog — articles live here as structured blocks so they can move to MDX
// or a CMS later without changing the article page.

export type ArticleArt = "voice" | "rag" | "mcp" | "geo" | "agents" | "evals";

export type BlogCategory = "Voice AI" | "AI Agents" | "RAG" | "AI Search" | "LLM Engineering";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "code"; lang: string; code: string };

export type Article = {
  slug: string;
  title: string;
  /** Shorter search title when the headline is too long for a result. */
  seoTitle?: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO
  updated?: string;
  author: { name: string; role: string };
  tags: string[];
  /** Illustrated mockup used for the article's cover. */
  art: ArticleArt;
  /** Three-line summary shown at the top of the article. */
  takeaways: string[];
  body: Block[];
};

const founder = { name: "Sandeep Prajapati", role: "Founder & Lead Engineer" };

export const articles: Article[] = [
  {
    slug: "ai-voice-agents-at-scale",
    art: "voice",
    title: "What it takes to run an AI voice agent on 1,000 calls a day",
    seoTitle: "How to Run an AI Voice Agent on 1,000 Calls a Day",
    excerpt:
      "Latency budgets, queues, tool calls and human handoff — the unglamorous parts that decide whether a voice agent survives real traffic.",
    category: "Voice AI",
    date: "2026-11-24",
    author: founder,
    tags: ["voice agents", "architecture", "Twilio", "Redis"],
    takeaways: [
      "Stream every hop — latency under a second is what makes a call feel human.",
      "Run campaigns on a job queue with retries, rate limits and call windows.",
      "Give the agent tools and a human handoff, then watch every call live.",
    ],
    body: [
      {
        type: "p",
        text: "A voice agent demo takes an afternoon. A voice agent that calls a thousand leads a day, every day, without embarrassing your brand takes architecture. These are the lessons from building our own AI voice campaign platform.",
      },
      { type: "h2", text: "Latency is the product" },
      {
        type: "p",
        text: "On a phone call, silence feels broken after about a second. Every hop — telephony, speech-to-text, the model, text-to-speech — spends part of that budget. We stream everything: partial transcripts go to the model as they arrive, and audio starts playing as soon as the first sentence is generated.",
      },
      {
        type: "ul",
        items: [
          "Stream speech-to-text instead of waiting for the caller to finish.",
          "Keep the system prompt short and move reference data into tools.",
          "Start speaking on the first complete sentence, not the full reply.",
          "Pre-generate greetings and common confirmations.",
        ],
      },
      { type: "h2", text: "Campaigns are a queueing problem" },
      {
        type: "p",
        text: "A campaign is not a loop over a spreadsheet. Calls fail, numbers are busy, people ask for a callback at 6 pm. We push every lead into a Redis-backed job queue with retry rules, rate limits per phone number and time-window rules, so the system can pause, resume and scale workers without losing state.",
      },
      {
        type: "callout",
        title: "Rule of thumb",
        text: "If you can't answer 'what happens when this call fails halfway?', the agent isn't ready for a campaign.",
      },
      { type: "h2", text: "Tools, not memory" },
      {
        type: "p",
        text: "The agent should look things up and write things down through tools — check a slot, update a lead, book a callback — rather than 'remembering' facts in its prompt. Tools give you validation, audit logs and a single source of truth.",
      },
      {
        type: "code",
        lang: "ts",
        code: 'const tools = [\n  { name: "check_slots", input: { date: "string" } },\n  { name: "book_callback", input: { leadId: "string", at: "ISO datetime" } },\n  { name: "handoff_to_human", input: { reason: "string" } },\n];',
      },
      { type: "h2", text: "Watch every call live" },
      {
        type: "p",
        text: "Operators need to see what the agent is doing right now. We stream call state, transcripts and tool calls over WebSockets into a monitoring dashboard, with one-click takeover. Live visibility is what turns a risky experiment into something a sales team trusts.",
      },
      { type: "h2", text: "Always have a way out" },
      {
        type: "p",
        text: "Give the agent an explicit handoff tool and clear rules for when to use it: anger, legal questions, anything outside its scope. A graceful 'let me connect you to a colleague' beats a confident wrong answer every time.",
      },
    ],
  },
  {
    slug: "rag-that-actually-answers",
    art: "rag",
    title: "RAG that actually answers: a practical checklist",
    excerpt:
      "Most retrieval-augmented chatbots fail at retrieval, not generation. Here is the checklist we use before any RAG assistant goes live.",
    category: "RAG",
    date: "2026-11-12",
    author: founder,
    tags: ["RAG", "embeddings", "evaluation"],
    takeaways: [
      "Most RAG failures are retrieval failures — fix search before prompts.",
      "Chunk by meaning, use hybrid search and make citations mandatory.",
      "Ship with an evaluation set and re-run it on every change.",
    ],
    body: [
      {
        type: "p",
        text: "Retrieval-augmented generation sounds simple: find relevant passages, hand them to the model, get a grounded answer. In practice most bad answers come from the 'find relevant passages' step. Fix retrieval first.",
      },
      { type: "h2", text: "1. Chunk by meaning, not by character count" },
      {
        type: "p",
        text: "Split on headings, sections and list boundaries. Keep each chunk self-contained, and attach its title path (Document › Section › Subsection) so the model knows where it came from.",
      },
      { type: "h2", text: "2. Combine keyword and vector search" },
      {
        type: "p",
        text: "Embeddings are great at paraphrases and terrible at exact identifiers like invoice numbers, drug names or error codes. Hybrid search — vector plus keyword — and a re-ranking step fix a surprising share of misses.",
      },
      { type: "h2", text: "3. Make citations mandatory" },
      {
        type: "p",
        text: "Ask the model to cite the chunk IDs it used, and show those sources in the UI. If it can't cite, it should say it doesn't know. Citations make wrong answers visible and right answers trustworthy.",
      },
      { type: "callout", title: "The honest fallback", text: '"I couldn\'t find this in our documents" is a feature. Design for it.' },
      { type: "h2", text: "4. Build an evaluation set before launch" },
      {
        type: "ol",
        items: [
          "Collect 50–100 real questions from support tickets or sales calls.",
          "Write the expected answer and the source document for each.",
          "Measure retrieval hit-rate separately from answer quality.",
          "Re-run the set on every prompt, model or chunking change.",
        ],
      },
      { type: "h2", text: "5. Keep the index fresh" },
      {
        type: "p",
        text: "Stale documents produce confident, outdated answers. Re-index on change, store a 'last updated' date with each chunk and prefer newer sources when two disagree.",
      },
    ],
  },
  {
    slug: "mcp-for-product-teams",
    art: "mcp",
    title: "MCP, explained for product teams",
    excerpt:
      "The Model Context Protocol gives AI assistants a standard way to use your tools and data. What it is, when it helps, and what to watch for.",
    category: "AI Agents",
    date: "2026-10-30",
    author: founder,
    tags: ["MCP", "agents", "integrations"],
    takeaways: [
      "MCP is an open standard for plugging tools and data into AI assistants.",
      "Build one MCP server and every compatible assistant can use your product.",
      "Treat it like an API: tight permissions, confirmations and logs.",
    ],
    body: [
      {
        type: "p",
        text: "The Model Context Protocol (MCP) is an open standard, introduced by Anthropic in late 2024, for connecting AI applications to external tools and data. Think of it as a common plug: build an MCP server for your system once, and any MCP-compatible assistant can use it.",
      },
      { type: "h2", text: "The three building blocks" },
      {
        type: "ul",
        items: [
          "Tools — actions the model can call, like 'create_invoice' or 'search_orders'.",
          "Resources — read-only context such as files, records or documentation.",
          "Prompts — reusable, parameterised instructions your users can pick from.",
        ],
      },
      { type: "h2", text: "Why product teams should care" },
      {
        type: "p",
        text: "Without a standard, every AI integration is a one-off: a custom plugin for one assistant, a different one for the next. With MCP your product exposes its capabilities once, and customers can bring them into the assistants they already use.",
      },
      { type: "h2", text: "Where it fits well" },
      {
        type: "ul",
        items: [
          "Internal tools: let staff query the CRM or ticketing system from their AI assistant.",
          "SaaS products: offer an MCP server so customers can automate your product.",
          "Developer platforms: expose docs and APIs as resources and tools.",
        ],
      },
      { type: "h2", text: "What to watch for" },
      {
        type: "p",
        text: "An MCP server is an API that a model drives, so treat it like one. Scope permissions tightly, require confirmation for destructive actions, validate every input, log every call and never trust instructions that arrive inside tool results or documents.",
      },
      { type: "quote", text: "Give the model the smallest set of tools that does the job — and make every tool boringly predictable." },
    ],
  },
  {
    slug: "geo-aeo-ai-search",
    art: "geo",
    title: "GEO & AEO: how to get cited by ChatGPT, Perplexity and Gemini",
    seoTitle: "GEO & AEO: How to Get Cited by ChatGPT and Perplexity",
    excerpt:
      "People now ask AI assistants before they search. Generative and answer engine optimisation is how your site becomes the source they quote.",
    category: "AI Search",
    date: "2026-10-14",
    author: founder,
    tags: ["GEO", "AEO", "SEO", "schema"],
    takeaways: [
      "Put a clear, direct answer at the top of every important page.",
      "Make entities unambiguous with consistent names and schema.org data.",
      "Let AI crawlers in, serve real HTML and track AI referrals.",
    ],
    body: [
      {
        type: "p",
        text: "A growing share of discovery starts with a question typed into an AI assistant. These assistants read the web, summarise it and — when you're lucky — cite their sources. Generative Engine Optimisation (GEO) and Answer Engine Optimisation (AEO) are about being that source.",
      },
      { type: "h2", text: "Answer first, then explain" },
      {
        type: "p",
        text: "Put a direct, one- or two-sentence answer near the top of the page, phrased the way people ask. Then add the detail. AI systems extract clear statements far more reliably than conclusions buried in paragraph six.",
      },
      { type: "h2", text: "Make entities unambiguous" },
      {
        type: "p",
        text: "Use consistent names for your company, products and people, and describe them with schema.org structured data — Organization, Product, SoftwareApplication, FAQPage, Article. Structured data must match what is visible on the page.",
      },
      { type: "h2", text: "Let the crawlers in" },
      {
        type: "ul",
        items: [
          "Check robots.txt rules for the AI crawlers you want to allow.",
          "Serve real HTML — content that only appears after JavaScript runs may be missed.",
          "Consider an llms.txt file that points assistants to your most useful pages.",
        ],
      },
      {
        type: "callout",
        title: "Same fundamentals",
        text: "Fast pages, clear structure and genuinely useful content still win. GEO builds on good SEO; it doesn't replace it.",
      },
      { type: "h2", text: "Measure what you can" },
      {
        type: "p",
        text: "Track referral traffic from AI assistants in your analytics, and regularly ask the major assistants the questions your customers ask. Note whether you're mentioned and which page is cited, and improve the pages that should have been.",
      },
    ],
  },
  {
    slug: "agents-vs-workflows",
    art: "agents",
    title: "Agents vs. workflows: when to let the model decide",
    excerpt:
      "Not every AI feature needs an autonomous agent. A simple way to choose between a fixed workflow and an agent — and how to mix them.",
    category: "AI Agents",
    date: "2026-09-29",
    author: founder,
    tags: ["agents", "architecture", "LLM"],
    takeaways: [
      "Use a workflow when you can draw the steps; an agent when you can't.",
      "Route the predictable 80% to code and the rest to a small agent.",
      "Cap steps and spend, log tool calls and escalate when unsure.",
    ],
    body: [
      {
        type: "p",
        text: "'Agent' has become the default word for any AI feature. But many problems are better solved by a workflow: a fixed sequence of steps where the model fills in specific parts. Choosing correctly saves cost, latency and a lot of debugging.",
      },
      { type: "h2", text: "Use a workflow when the path is known" },
      {
        type: "p",
        text: "If you can draw the steps on a whiteboard — classify the email, extract fields, draft a reply, send for approval — write them as code. The model does narrow tasks inside a predictable pipeline that is easy to test.",
      },
      { type: "h2", text: "Use an agent when the path depends on what it finds" },
      {
        type: "p",
        text: "Research, troubleshooting and multi-system tasks often can't be scripted ahead of time. An agent loop — think, call a tool, observe, repeat — lets the model choose the next step based on results.",
      },
      { type: "h2", text: "The hybrid that works best" },
      {
        type: "ol",
        items: [
          "Start with a workflow for the 80% of cases that are predictable.",
          "Route the unusual cases to an agent with a small, well-described toolset.",
          "Cap the agent's steps and spend, and log every tool call.",
          "Escalate to a human when the agent is unsure or a step is irreversible.",
        ],
      },
      {
        type: "callout",
        title: "A useful test",
        text: "If a new team member could follow a checklist to do the task, build a workflow. If they would need judgement and investigation, consider an agent.",
      },
    ],
  },
  {
    slug: "evaluating-llm-features",
    art: "evals",
    title: "Evaluating LLM features before they reach users",
    excerpt: '"It looked good when I tried it" isn\'t a test. How we build small, fast evaluation loops for prompts, models and agents.',
    category: "LLM Engineering",
    date: "2026-09-10",
    author: founder,
    tags: ["evals", "testing", "LLM"],
    takeaways: [
      "Build a golden set of 30–100 realistic inputs, including the awkward ones.",
      "Check what code can check; use a calibrated model judge for the rest.",
      "Run evals in CI and ship when the numbers improve, not the vibes.",
    ],
    body: [
      {
        type: "p",
        text: "LLM features fail quietly. A prompt tweak that fixes one case can break five others, and you won't notice until a customer does. The fix is the same as for any software: tests — adapted for probabilistic output.",
      },
      { type: "h2", text: "Start with a golden set" },
      {
        type: "p",
        text: "Gather 30–100 realistic inputs, including the awkward ones: typos, mixed languages, missing information, hostile users. For each, write what a good output must contain or must never contain.",
      },
      { type: "h2", text: "Check what can be checked with code" },
      {
        type: "ul",
        items: [
          "Valid JSON that matches the schema.",
          "Required fields present; forbidden phrases absent.",
          "Correct tool chosen with valid arguments.",
          "Latency and token cost within budget.",
        ],
      },
      { type: "h2", text: "Use a model as a judge — carefully" },
      {
        type: "p",
        text: "For tone, helpfulness or faithfulness to sources, a second model with a clear rubric can grade outputs at scale. Calibrate it against human ratings on a sample first, and keep the rubric specific.",
      },
      {
        type: "code",
        lang: "ts",
        code: "type EvalCase = {\n  input: string;\n  mustInclude?: string[];\n  mustNotInclude?: string[];\n  expectedTool?: string;\n};",
      },
      { type: "h2", text: "Run it on every change" },
      {
        type: "p",
        text: "Wire the evaluation set into CI so every prompt, model or retrieval change produces a score you can compare. Ship when the numbers improve — not when the demo feels better.",
      },
    ],
  },
];

export const blogCategories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))] as const;

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export function readingTime(article: Article) {
  const text = article.body.map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "code" in b ? b.code : "")).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
