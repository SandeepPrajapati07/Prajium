// Projects come from the founder's public portfolio (buildbysandeep.dev/projects).
// Shaped so a CMS can replace this file later without touching the pages.

export type ProjectCategory = "Product" | "Full Stack" | "Mobile" | "Backend" | "AI & Data" | "Frontend";
export type CoverKind =
  | "queue"
  | "voice"
  | "phone"
  | "health"
  | "dashboard"
  | "crm"
  | "agent"
  | "terminal"
  | "calendar"
  | "match"
  | "gateway"
  | "notify"
  | "shop"
  | "course"
  | "org"
  | "chat"
  | "route"
  | "rings"
  | "inventory"
  | "social"
  | "kanban"
  | "browser"
  | "invoice"
  | "weather"
  | "delivery"
  | "ticket"
  | "editor"
  | "files"
  | "survey"
  | "recipe"
  | "gantt"
  | "crypto"
  | "parking";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  badge?: string;
  /** Search title and snippet; default to the title and summary. */
  seoTitle?: string;
  seoDescription?: string;
  summary: string;
  problem?: string;
  solution?: string;
  result?: string;
  highlights?: string[];
  stack: string[];
  link?: { label: string; href: string };
  cover: CoverKind;
};

export const projects: Project[] = [
  {
    slug: "clinicturn",
    title: "ClinicTurn",
    category: "Product",
    featured: true,
    badge: "Our flagship SaaS",
    seoTitle: "ClinicTurn: WhatsApp Clinic Management Software",
    seoDescription:
      "ClinicTurn is clinic management software for OPD practices: WhatsApp booking, live token queues, visit records and digital prescriptions. No patient app.",
    summary:
      "WhatsApp-first clinic management for OPD practices: bookings, live token queues, visit records, digital prescriptions and desk tools in one browser workspace. No patient app.",
    problem: "Clinics juggle phone calls, paper registers and endless “when is my turn?” questions across disconnected tools.",
    solution:
      "One connected workspace: patients book on WhatsApp and get a digital token with a live queue link; reception, doctors and owners work from the same browser app.",
    result: "Live at clinicturn.com, used by independent practices, growing clinics and hospital OPD wings across India.",
    highlights: [
      "WhatsApp booking with digital tokens and turn alerts",
      "Doctor-wise live queue for bookings and walk-ins",
      "Vitals, digital Rx sent on WhatsApp, follow-ups",
      "Calendar, chamber handoff, leave notices and booking QR",
      "Smart TV queue display, staff inbox and reception logins",
      "Public tokens, private records — clinical data stays in the staff workspace",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "WhatsApp API", "MongoDB"],
    link: { label: "Visit clinicturn.com", href: "https://www.clinicturn.com" },
    cover: "queue",
  },
  {
    slug: "calling-agent",
    title: "AI Voice Campaign Platform",
    category: "AI & Data",
    featured: true,
    badge: "1000+ leads / campaign",
    seoTitle: "AI Voice Campaign Platform Case Study",
    seoDescription:
      "How we built an AI voice platform for outbound campaigns: drag-and-drop agent builder, live call monitoring and analytics for 1,000+ leads per campaign.",
    summary:
      "Enterprise SaaS that automates outbound voice campaigns with AI agents — separate admin and client portals, a drag-and-drop agent builder, live call monitoring and analytics.",
    problem: "Businesses needed to run voice call campaigns at scale without a room full of callers.",
    solution:
      "Multi-tenant platform with AI-powered conversations, Twilio telephony, Redis job queues for campaign processing and WebSocket-based real-time call monitoring. Clean architecture with the Repository Pattern.",
    result: "1000+ leads handled per campaign with live call tracking, testing and analytics.",
    highlights: [
      "Drag-and-drop agent builder with real-time testing",
      "Bulk lead management",
      "Live call monitoring over WebSockets",
      "Multi-channel deployment and analytics dashboard",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "Redis", "WebSocket", "Twilio"],
    cover: "voice",
  },
  {
    slug: "xpenly",
    title: "Xpenly",
    category: "Mobile",
    featured: true,
    badge: "React Native app",
    seoTitle: "Xpenly: Expense & Income Tracker App",
    summary:
      "Expense and income management app: budgets, recurring transactions, interactive charts, export reports, multi-currency and secure cloud sync.",
    problem: "People lacked a clean, fast way to track spending and income on mobile.",
    solution: "A React Native app for iOS and Android with category tracking, budgets, recurring entries, charts and cloud sync.",
    result: "A cross-platform app with multi-currency support, recurring transactions and cloud sync.",
    stack: ["React Native", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    cover: "phone",
  },
  {
    slug: "ai-agent-backend",
    title: "AI Agent Automation Backend",
    category: "AI & Data",
    featured: true,
    badge: "Python + LLMs",
    summary:
      "Python backend for automated task execution and LLM orchestration, with async FastAPI services and agent workflows on OpenAI and Anthropic models.",
    problem: "Teams needed multi-step backend workflows that could make decisions, not just follow scripts.",
    solution: "FastAPI services with LangChain agent orchestration and tool calls into existing systems.",
    result: "Automated multi-step workflows, cutting manual effort by roughly 80% for the client.",
    stack: ["Python", "FastAPI", "LangChain", "OpenAI API", "Anthropic API"],
    cover: "agent",
  },
  {
    slug: "scraping-platform",
    title: "Web Scraping & Data Intelligence Platform",
    category: "AI & Data",
    featured: true,
    badge: "Scrapy + Playwright",
    summary:
      "Production scraping system for leads, prices and listings, with a FastAPI dashboard where clients launch spiders, watch jobs live and download structured data.",
    problem: "Teams were collecting leads and competitor data by hand from dozens of websites.",
    solution:
      "Scrapy and Playwright spiders for JS-heavy public sites, rotating proxies, retries and anti-bot recovery, with CSV/JSON/MongoDB exports.",
    result: "Thousands of records collected daily with structured exports and retry-safe jobs.",
    stack: ["Python", "Scrapy", "Playwright", "BeautifulSoup", "FastAPI", "MongoDB"],
    cover: "terminal",
  },
  {
    slug: "healthcare-patient-management",
    title: "Healthcare Patient Management System",
    category: "Full Stack",
    featured: true,
    badge: "AWS deployed",
    summary:
      "Web app for patient management, physician–patient communication and facility coordination, running as containerised microservices on AWS.",
    problem: "Healthcare facilities needed real-time coordination of patient data across teams.",
    solution: "Microservices on AWS ECS with WebSocket updates, DynamoDB storage, S3 for files and SES for email notifications.",
    result: "A scalable system with real-time updates and third-party integrations.",
    stack: ["React.js", "Node.js", "AWS ECS", "DynamoDB", "WebSocket", "S3", "SES"],
    cover: "health",
  },
  {
    slug: "real-estate-crm",
    title: "Real Estate CRM",
    category: "Full Stack",
    featured: true,
    badge: "Lead scoring",
    summary: "CRM for real estate teams with property management, client tracking, lead scoring, automated follow-ups and reporting.",
    problem: "Real estate teams had no central CRM and lost leads between spreadsheets and phones.",
    solution: "Next.js + PostgreSQL + Prisma with automated workflows and lead scoring.",
    result: "Lead scoring, property tracking and automated follow-ups in one system.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    cover: "crm",
  },
  {
    slug: "admin-dashboard",
    title: "Full Stack Admin Dashboard",
    category: "Full Stack",
    featured: true,
    badge: "Role-based auth",
    summary: "Enterprise admin dashboard with role-based authentication, user management, real-time analytics and data visualisation.",
    problem: "An enterprise needed a secure admin panel with analytics.",
    solution: "JWT authentication, RESTful APIs, CRUD and responsive charts on MongoDB.",
    result: "A clean, responsive dashboard with real-time analytics.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    cover: "dashboard",
  },
  // ---- more shipped work (from the portfolio) ----
  {
    slug: "appointment-booking",
    title: "Appointment Booking System",
    category: "Full Stack",
    featured: false,
    summary:
      "Multi-tenant scheduling for clinics, salons and service businesses: calendars, automated reminders, online payments, staff scheduling and a self-service portal.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Twilio"],
    cover: "calendar",
  },
  {
    slug: "job-board",
    title: "Job Board & Recruitment Portal",
    category: "Full Stack",
    featured: false,
    summary:
      "Job posting, applicant tracking, resume parsing, interview scheduling and AI-based job matching with automated screening workflows.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "OpenAI API"],
    cover: "match",
  },
  {
    slug: "api-gateway",
    title: "RESTful API Gateway",
    category: "Backend",
    featured: false,
    badge: "10K+ req/s",
    seoDescription:
      "High-performance API gateway with rate limiting, JWT authentication and Redis caching in a microservices architecture, handling 10K+ requests per second.",
    summary:
      "High-performance gateway with rate limiting, authentication, caching and a microservices architecture, handling 10K+ requests per second with Redis caching and JWT auth.",
    stack: ["Node.js", "Express", "Redis", "JWT", "Docker"],
    cover: "gateway",
  },
  {
    slug: "notification-service",
    title: "Notification Service Microservice",
    category: "Backend",
    featured: false,
    summary:
      "Central microservice for email, SMS, push and in-app alerts with template management, scheduling, retry logic and delivery analytics.",
    stack: ["Node.js", "Express.js", "Redis", "RabbitMQ", "AWS SES"],
    cover: "notify",
  },
  {
    slug: "multi-vendor-marketplace",
    title: "Multi-Vendor Marketplace",
    category: "Full Stack",
    featured: false,
    summary:
      "Vendor onboarding, commission management, product approval workflow, dispute resolution and split payments, with a vendor analytics dashboard.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe Connect"],
    cover: "shop",
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Full Stack",
    featured: false,
    summary:
      "Scalable store with payment integration, inventory management, order tracking, product catalogue, cart, checkout and an admin dashboard.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    cover: "shop",
  },
  {
    slug: "lms",
    title: "Learning Management System",
    category: "Full Stack",
    featured: false,
    summary:
      "Course creation, video hosting, quizzes, progress tracking and certificates, with content management and analytics for instructors.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "AWS S3"],
    cover: "course",
  },
  {
    slug: "hr-portal",
    title: "HR & Employee Management Portal",
    category: "Full Stack",
    featured: false,
    summary:
      "Onboarding, attendance, leave, payroll, performance reviews and org hierarchy, with role-based dashboards for HR, managers and employees.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Redis"],
    cover: "org",
  },
  {
    slug: "chat-video",
    title: "Chat App with Video Calling",
    category: "Full Stack",
    featured: false,
    summary: "One-to-one and group chat, WebRTC video calls, file sharing, message reactions and online status.",
    stack: ["React.js", "Node.js", "Socket.io", "WebRTC", "MongoDB"],
    cover: "chat",
  },
  {
    slug: "ride-sharing-backend",
    title: "Ride Sharing App Backend",
    category: "Backend",
    featured: false,
    summary:
      "Microservices for live driver tracking, route optimisation, fare calculation, surge pricing, driver–rider matching and payment settlement.",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.io"],
    cover: "route",
  },
  {
    slug: "food-delivery-backend",
    title: "Food Delivery App Backend",
    category: "Backend",
    featured: false,
    summary: "Restaurant management, order processing, real-time delivery tracking, a driver assignment algorithm and payment processing.",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.io"],
    cover: "delivery",
  },
  {
    slug: "fitness-tracker",
    title: "Fitness Tracker Mobile App",
    category: "Mobile",
    featured: false,
    summary:
      "Workout logging, calorie tracking, progress visualisation, social challenges, custom plans and achievement badges, with health API integrations.",
    stack: ["React Native", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB"],
    cover: "rings",
  },
  {
    slug: "weather-news",
    title: "Weather & News Aggregator",
    category: "Mobile",
    featured: false,
    summary: "Location-based weather, severe-weather push alerts and AI-curated, personalised news feeds in one cross-platform app.",
    stack: ["React Native", "TypeScript", "OpenWeather API", "News API", "Redux Toolkit"],
    cover: "weather",
  },
  {
    slug: "recipe-app",
    title: "Recipe & Meal Planning App",
    category: "Mobile",
    featured: false,
    summary:
      "Recipe discovery, meal planning, grocery lists and nutrition tracking, with a step-by-step cooking mode and ingredient substitutions.",
    stack: ["React Native", "TypeScript", "Node.js", "MongoDB", "Redux Toolkit"],
    cover: "recipe",
  },
  {
    slug: "inventory-management",
    title: "Inventory Management System",
    category: "Full Stack",
    featured: false,
    summary: "Warehouse tracking with barcode scanning, stock alerts, purchase-order automation, supplier management and reporting.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Redis"],
    cover: "inventory",
  },
  {
    slug: "task-management",
    title: "Task Management System",
    category: "Full Stack",
    featured: false,
    summary: "Kanban boards, sprint planning, team assignments, real-time notifications, drag-and-drop ordering and milestone tracking.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    cover: "kanban",
  },
  {
    slug: "project-management",
    title: "Project Management Dashboard",
    category: "Full Stack",
    featured: false,
    summary: "Gantt charts, resource allocation, time tracking, budgets, file sharing and automated status reports with custom workflows.",
    stack: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Socket.io"],
    cover: "gantt",
  },
  {
    slug: "invoice-billing",
    title: "Invoice & Billing System",
    category: "Full Stack",
    featured: false,
    summary:
      "Automated invoices for freelancers and small businesses: templates, recurring invoices, payment tracking, tax calculation and PDF export.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    cover: "invoice",
  },
  {
    slug: "event-management",
    title: "Event Management Platform",
    category: "Full Stack",
    featured: false,
    summary:
      "Event creation, ticket booking, QR-code check-in, attendee management, payments and a real-time analytics dashboard for organisers.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    cover: "ticket",
  },
  {
    slug: "blog-cms",
    title: "Blog & CMS Platform",
    category: "Full Stack",
    featured: false,
    summary:
      "Headless CMS with a rich-text editor, SEO tools, image management, multi-author support, scheduled publishing, markdown and RSS.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "AWS S3"],
    cover: "editor",
  },
  {
    slug: "document-management",
    title: "Document Management System",
    category: "Full Stack",
    featured: false,
    summary: "Secure document storage with version control, permissions, full-text search, tagging, audit trails and team workspaces.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS S3"],
    cover: "files",
  },
  {
    slug: "survey-platform",
    title: "Survey & Feedback Platform",
    category: "Full Stack",
    featured: false,
    summary: "Survey builder with conditional logic, multiple question types, live response analytics, exports and embeddable forms.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    cover: "survey",
  },
  {
    slug: "parking-management",
    title: "Parking Management System",
    category: "Full Stack",
    featured: false,
    summary:
      "Real-time slot availability, automated booking, QR-based entry and exit, monthly subscriptions and revenue analytics for operators.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "QR Code API"],
    cover: "parking",
  },
  {
    slug: "portfolio-analytics",
    title: "Portfolio Website with Analytics",
    category: "Full Stack",
    featured: false,
    summary:
      "Personal portfolio with built-in visitor analytics, contact management, 3D interactive elements and automated resume generation.",
    stack: ["Next.js 16", "TypeScript", "Three.js", "MongoDB", "Tailwind CSS"],
    link: { label: "Visit site", href: "https://buildbysandeep.dev" },
    cover: "browser",
  },
  {
    slug: "social-dashboard",
    title: "Social Media Dashboard",
    category: "Frontend",
    featured: false,
    summary: "Analytics dashboard for social metrics with interactive charts, real-time visualisation and scheduled posting.",
    stack: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Framer Motion"],
    cover: "social",
  },
  {
    slug: "crypto-tracker",
    title: "Crypto Portfolio Tracker",
    category: "Frontend",
    featured: false,
    summary: "Real-time crypto portfolio dashboard with price alerts, historical charts, profit/loss analysis and rebalancing suggestions.",
    stack: ["React.js", "TypeScript", "WebSocket", "CoinGecko API", "Recharts"],
    cover: "crypto",
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const flagship = projects[0];
