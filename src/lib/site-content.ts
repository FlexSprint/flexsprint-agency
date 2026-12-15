// All site copy, links and figures live here; pages only render it.

export const site = {
  name: "FlexSprint",
  descriptor: "AI automation & web development agency",
  heroLead: "We build the systems that run your business.",
  heroSub:
    "AI automations, live dashboards and custom web apps that save your team hours every week, delivered at a fixed price.",
  liveSystemsLabel: "3 live systems you can try today",
  founder: "Penumudi Venkata Sai",
  location: "Andhra Pradesh, India · Remote worldwide",
  email: "penumudivenkatasai3107@gmail.com",
  phone: "+91 7993989966",
  phoneHref: "tel:+917993989966",
  whatsapp:
    "https://wa.me/917993989966?text=Hi%20FlexSprint%2C%20I%27d%20like%20a%20free%2015-minute%20audit.",
  linkedin: "https://www.linkedin.com/in/venkata-sai-penumudi/",
  linkedinLabel: "linkedin.com/in/venkata-sai-penumudi",
  githubOrg: "https://github.com/FlexSprint",
  githubOrgLabel: "github.com/FlexSprint",
  footerNote:
    "AI automations, live dashboards and custom web apps, built in clear, milestone-driven sprints.",
};

export const heroFacts = [
  { label: "Free first call", value: "15 min" },
  { label: "Pricing", value: "Fixed quote" },
  { label: "Code ownership", value: "100% yours" },
];

export type IconName = "zap" | "chart" | "code" | "spark" | "chat";

export const heroChips: IconName[] = ["zap", "chart", "chat"];

export const strip = {
  leads: {
    title: "LeadPulse AI · Pipeline",
    kpis: [
      { label: "New leads", value: "48" },
      { label: "Replies drafted", value: "41" },
    ],
    rows: [
      { initials: "AR", text: "Roofing quote", status: "Reply drafted", ok: false },
      { initials: "MK", text: "Listing inquiry", status: "Follow-up sent", ok: true },
      { initials: "JS", text: "Kitchen remodel", status: "Queued", ok: false },
    ],
    capTitle: "Never miss a lead.",
    cap: "Every enquiry is captured and gets a drafted reply in minutes.",
  },
  chart: {
    title: "MetricLens AI · Revenue",
    value: "$439,167.02",
    note: "164 cleaned sales rows",
    bars: [38, 52, 46, 64, 58, 76, 70, 88, 82, 96],
    capTitle: "Reports that build themselves.",
    cap: "Messy spreadsheets become a live dashboard.",
  },
  chat: {
    title: "KnowBase AI · Support",
    question: "How long do refunds take?",
    answer: "Within 14 days, prorated to unused months.",
    cite: "Refund-policy.pdf · p.2",
    capTitle: "Instant, accurate answers.",
    cap: "A support assistant that quotes your own documents.",
  },
  footnote: "Screens from our live demo systems, shown with sample records",
};

export const techLabel = "Built on production-grade tools";
export const tech = [
  "FastAPI",
  "React",
  "Gemini AI",
  "Pandas",
  "PostgreSQL",
  "RAG with citations",
  "Pytest",
  "TypeScript",
  "SQLite",
  "Docker",
];

export const servicesIntro = {
  eyebrow: "Services",
  title: "What we build",
  accent: "for your business.",
  body: "Pick the problem you want solved. Every project starts with a free 15-minute call and a fixed quote, so you know the cost before any work begins.",
};

export type Service = {
  icon: IconName;
  tag: string;
  title: string;
  hook: string;
  body: string;
  gets: string[];
  bestFor: string;
};

export const services: Service[] = [
  {
    icon: "zap",
    tag: "Automation",
    title: "AI Automations & Assistants",
    hook: "Stop losing leads to slow replies.",
    body: "We connect your website forms, inbox and CRM so every enquiry is captured, answered and followed up automatically.",
    gets: [
      "Lead capture page and simple CRM",
      "AI-drafted replies you approve",
      "Automatic follow-up reminders",
      "Chat assistant trained on your documents",
    ],
    bestFor: "Agencies, home services, real estate",
  },
  {
    icon: "chart",
    tag: "Data & reporting",
    title: "Data Analysis & Live Dashboards",
    hook: "Stop rebuilding the same report every week.",
    body: "Upload your Excel or CSV exports once. We clean them automatically and turn them into a live dashboard your team can trust.",
    gets: [
      "Automatic spreadsheet cleanup",
      "Live KPI dashboard and charts",
      "Ask questions in plain English",
      "One-click clean exports",
    ],
    bestFor: "Sales, operations and finance teams",
  },
  {
    icon: "code",
    tag: "Development",
    title: "Custom Web Development",
    hook: "Get the tool your team actually needs.",
    body: "Client portals, admin panels and SaaS products, built on modern, secure technology and handed over with full source code.",
    gets: [
      "Client portals and admin panels",
      "SaaS MVPs and internal tools",
      "Secure database and logins",
      "Full code and docs, owned by you",
    ],
    bestFor: "Startups and growing businesses",
  },
  {
    icon: "spark",
    tag: "Design",
    title: "Web App & Dashboard UI/UX",
    hook: "Make your product easy to use.",
    body: "Clean, readable interfaces for dashboards and web apps, designed and built straight into code, so what you approve is what ships.",
    gets: [
      "Dashboard and app screen design",
      "Dark and light themes",
      "Works on every screen size",
      "Design built directly in React",
    ],
    bestFor: "SaaS products and internal tools",
  },
];

export const processIntro = {
  eyebrow: "How it works",
  title: "Four simple steps,",
  accent: "no surprises.",
};
export const process = [
  {
    title: "Free 15-min call",
    body: "Tell us what slows your team down. We find the one thing worth fixing first.",
  },
  {
    title: "Fixed quote",
    body: "You get a clear scope, milestones and one fixed price before any work starts.",
  },
  {
    title: "Build & demos",
    body: "We build in short sprints and show you working progress at every milestone.",
  },
  {
    title: "Launch & handover",
    body: "We launch it, train your team and hand over all the code and documentation.",
  },
];

export const workIntro = {
  eyebrow: "Our work",
  title: "Real systems,",
  accent: "live today.",
  body: "Try the live demos or read the code. Every project ships with automated tests and documentation.",
};

export type System = {
  kicker: string;
  name: string;
  viz: "leads" | "chart" | "chat";
  problem: string;
  solution: string;
  stack: string[];
  big: string;
  bigLabel: string;
  checks: string[];
  links: { label: string; href: string }[];
};

export const systems: System[] = [
  {
    kicker: "Workflow & Lead Automation CRM",
    name: "LeadPulse AI",
    viz: "leads",
    problem: "Small agencies lose leads to slow manual follow-ups and messy spreadsheets.",
    solution:
      "Full-stack CRM with a public /capture page, automated follow-up queues, a pipeline dashboard and Gemini reply drafting with deterministic fallback.",
    stack: ["FastAPI", "React", "Gemini API", "PostgreSQL / SQLite", "Pytest", "Vitest"],
    big: "149 + 49",
    bigLabel: "backend + frontend tests passing",
    checks: ["88.46% backend coverage", "Deterministic AI fallback"],
    links: [
      { label: "Live website", href: "https://fastflex-leadflow-web-xzxq.onrender.com" },
      { label: "Live API docs", href: "https://fastflex-leadflow-api-xzxq.onrender.com/docs" },
      { label: "GitHub repo", href: "https://github.com/FlexSprint/agency-lead-automation" },
    ],
  },
  {
    kicker: "AI Reporting & Analytics",
    name: "MetricLens AI",
    viz: "chart",
    problem: "Teams spend hours every week cleaning raw Excel/CSV exports to track KPIs.",
    solution:
      "Upload CSV/XLSX for Pandas cleaning, SQLite ingestion, KPI and trend charts, clean CSV export and read-only NL-to-SQL Q&A.",
    stack: ["Python", "Pandas", "FastAPI", "React", "SQLite / SQL", "Gemini API"],
    big: "$439,167.02",
    bigLabel: "revenue verified across 164 cleaned rows",
    checks: ["Read-only NL-to-SQL analyst", "Backend & frontend tests passing"],
    links: [
      { label: "Live website", href: "https://metriclens-ai.onrender.com" },
      { label: "Live API docs", href: "https://metriclens-ai.onrender.com/docs" },
      { label: "GitHub repo", href: "https://github.com/FlexSprint/metriclens-ai" },
    ],
  },
  {
    kicker: "AI Knowledge & Support",
    name: "KnowBase AI",
    viz: "chat",
    problem: "Support teams answer the same questions across scattered SOPs and PDFs.",
    solution:
      "Document and FAQ workspace that turns PDF, DOCX, TXT and Markdown into a hybrid RAG chatbot with source citations and saved chat history.",
    stack: ["Python", "FastAPI", "React", "Hybrid RAG", "Gemini API", "SQLite"],
    big: "Cited",
    bigLabel: "every answer links to its source",
    checks: ["Multi-thread chat history", "Automated tests passing"],
    links: [
      { label: "Live website", href: "https://knowbase-ai-rvjn.onrender.com" },
      { label: "Live API docs", href: "https://knowbase-ai-rvjn.onrender.com/docs" },
      { label: "GitHub repo", href: "https://github.com/FlexSprint/knowbase-ai" },
    ],
  },
];

export const whyIntro = {
  eyebrow: "Why clients choose us",
  title: "Fixed prices, full ownership,",
  accent: "no surprises.",
  body: "Here is how working with FlexSprint compares with a typical agency.",
};
export const why = [
  {
    topic: "Pricing",
    them: "Open-ended monthly retainers",
    us: "Fixed milestones, agreed up front",
  },
  {
    topic: "Code ownership",
    them: "Licensed or locked to the agency",
    us: "100% of the GitHub source is yours",
  },
  { topic: "Quality", them: "Manual spot checks", us: "Automated tests check every feature" },
  {
    topic: "AI reliability",
    them: "Breaks when the AI service has an outage",
    us: "Keeps working even when the AI service is down",
  },
  { topic: "Who you talk to", them: "Account managers", us: "The engineer who builds it" },
];

export const pricingIntro = {
  eyebrow: "Pricing",
  title: "Clear scopes.",
  accent: "No surprise retainers.",
  body: "Every engagement starts with a free 15-minute workflow audit, so you know the milestones and investment before we build.",
};

export type PricingTier = {
  badge: string;
  name: string;
  priceUsd: string;
  priceInr: string;
  cadence: string;
  features: string[];
  cta: string;
  serviceValue: string;
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    badge: "Starter Sprint",
    name: "Automation or Dashboard",
    priceUsd: "From $299",
    priceInr: "From ₹24,999",
    cadence: "Fix one slow, manual task",
    features: [
      "One time-wasting task automated, or one live dashboard",
      "Hours back every week on reports or follow-ups",
      "Your existing spreadsheets and tools connected, no rework",
      "A walkthrough and simple guide for your team",
    ],
    cta: "Scope starter build",
    serviceValue: "Data Analysis & Live Dashboards",
  },
  {
    badge: "Most popular",
    name: "Custom AI Web System",
    priceUsd: "From $699",
    priceInr: "From ₹54,999",
    cadence: "Your own custom tool, built end to end",
    features: [
      "A portal or app designed around how your team works",
      "AI assistant that answers and drafts replies for you",
      "Admin controls so you manage users and data yourself",
      "You own everything: the code, the data, no lock-in",
    ],
    cta: "Scope custom system",
    serviceValue: "Custom Web Development",
    featured: true,
  },
  {
    badge: "Multi-system",
    name: "Full Operations Suite",
    priceUsd: "Custom quote",
    priceInr: "Custom quote",
    cadence: "For teams running several processes",
    features: [
      "Leads, reports and support handled in one place",
      "Connects to the tools you already pay for",
      "Delivered in clear phases with a date for each",
      "Team training and a full handover session",
    ],
    cta: "Request custom quote",
    serviceValue: "AI Automations & Assistants",
  },
];

export const about = {
  eyebrow: "About FlexSprint",
  title: "Engineering-led.",
  accent: "No bloated retainers.",
  quote:
    "Instead of generic templates or slow agency handoffs, every build ships with tests, fallbacks and full code ownership.",
  paragraphs: [
    "FlexSprint is a boutique AI Automation & Web Systems studio founded by Penumudi Venkata Sai, combining software engineering, data analytics and AI evaluation experience from Handshake AI, Scaler AI Labs, upGrad and Outlier AI.",
    "Builds are milestone-based, using Python (FastAPI, Pandas), React, SQL (PostgreSQL, SQLite) and Gemini AI, backed by automated test suites, offline fallbacks and 100% client source-code ownership.",
  ],
};

export const stack = [
  { group: "Languages", items: "Python, Core Java, JavaScript, TypeScript, SQL" },
  { group: "Backend & APIs", items: "FastAPI, Flask, REST APIs, auth flows" },
  { group: "Frontend & BI", items: "React, HTML5, CSS3, Pandas, NumPy" },
  { group: "Data & cloud", items: "PostgreSQL, MySQL, SQLite, SQLAlchemy, Docker" },
  { group: "AI & QA", items: "Gemini API, RAG, Pytest, Vitest, Git, Linux" },
];

export const faqIntro = { eyebrow: "FAQ", title: "Common", accent: "questions." };
export const faqs = [
  {
    q: "How long does a project take?",
    a: "It depends on the scope. A focused automation or dashboard is usually the quickest; a full web system takes longer. Your quote includes a date for every milestone.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. You get 100% of the source code on GitHub, plus documentation and a handover session. There is no lock-in.",
  },
  {
    q: "What services does FlexSprint provide?",
    a: "Four core services: AI automations and assistants, data analysis and live dashboards, custom web development (React + FastAPI portals and SaaS MVPs), and web app and dashboard UI/UX design.",
  },
  {
    q: "Can you automate our messy Excel or CSV spreadsheets?",
    a: "Yes. With Python, Pandas and SQL we turn raw exports into automated cleaning pipelines, clean CSV downloads, KPI dashboards and plain-English AI Q&A.",
  },
  {
    q: "How do your AI support assistants stay accurate?",
    a: "They answer strictly from your uploaded PDFs, DOCX files, Markdown docs and FAQs, showing exact source citations alongside saved conversation history.",
  },
  {
    q: "How are projects priced?",
    a: "Fixed milestones after a free 15-minute audit, from $299 (₹24,999) for focused automation or dashboard builds and from $699 (₹54,999) for full-stack AI web systems.",
  },
];

export const contact = {
  eyebrow: "Free 15-min audit",
  title: "Let’s look at your",
  accent: "workflow.",
  body: "A quick audit of your current workflow, dashboard or CSV process, with zero commitment.",
  goalPlaceholder: "A workflow, reporting pipeline or web portal",
  submit: "Send audit request",
  status: "Opening your email app with a pre-filled audit brief...",
};
