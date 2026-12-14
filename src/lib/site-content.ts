export type Tone = "lavender" | "mint" | "amber" | "rose";

export const site = {
  name: "FlexSprint",
  descriptor: "AI Automation & Web Systems Studio",
  heroLines: ["Build. Automate.", "Scale with"],
  heroAccent: "FlexSprint.",
  heroSub:
    "AI Automations, Live Data Dashboards, Custom Web Apps & Product UI/UX — built cleanly in clear, milestone-driven sprints.",
  founder: "Penumudi Venkata Sai",
  location: "Andhra Pradesh, India • Remote Worldwide",
  email: "penumudivenkatasai3107@gmail.com",
  phone: "+91 7993989966",
  phoneHref: "tel:+917993989966",
  whatsapp:
    "https://wa.me/917993989966?text=Hi%20FlexSprint%2C%20I%27d%20like%20a%20free%2015-minute%20audit.",
  linkedin: "https://www.linkedin.com/in/venkata-sai-penumudi/",
  linkedinLabel: "linkedin.com/in/venkata-sai-penumudi",
  githubOrg: "https://github.com/fastflexdigital",
  githubOrgLabel: "github.com/fastflexdigital",
  githubPersonal: "https://github.com/venkatasai31-07",
  githubPersonalLabel: "github.com/venkatasai31-07",
  footerNote: "AI Automations, Dashboards & Custom Web Apps",
};

export const stats: { to: number | null; text: string; decimals: number; suffix: string; label: string }[] = [
  { to: null, text: "Milestone-Based", decimals: 0, suffix: "", label: "Scoped to project complexity" },
  { to: 210, text: "", decimals: 0, suffix: "", label: "Automated tests passing" },
  { to: 88.46, text: "", decimals: 2, suffix: "%", label: "LeadPulse backend coverage" },
  { to: 100, text: "", decimals: 0, suffix: "%", label: "GitHub source code ownership" },
];

export const showcaseIntro = {
  eyebrow: "In motion",
  title: "Systems Built to Run Every Day",
  body: "Click any track to inspect how FlexSprint replaces manual work.",
};

export const showcase: {
  visual: "leads" | "chart" | "chat";
  action: string;
  system: string;
  title: string;
  subtitle: string;
  lines: string[];
}[] = [
  {
    visual: "leads",
    action: "Automate lead capture & Gemini replies",
    system: "LeadPulse AI",
    title: "LeadPulse AI • Workflow CRM",
    subtitle: "Public lead capture + Gemini AI reply drafting",
    lines: ["Lead captured on /capture", "Follow-up queued", "Gemini reply drafted"],
  },
  {
    visual: "chart",
    action: "Clean Excel/CSV sheets & SQL Q&A",
    system: "MetricLens AI",
    title: "MetricLens AI • Reporting & SQL",
    subtitle: "Pandas CSV cleanup + plain-English queries",
    lines: ["$439,167.02", "164 sales rows cleaned", "Plain-English question → read-only SQL"],
  },
  {
    visual: "chat",
    action: "Answer support PDFs with exact citations",
    system: "KnowBase AI",
    title: "KnowBase AI • Support RAG",
    subtitle: "PDF, DOCX & FAQ answers with exact citations",
    lines: ["Question from your team", "Answer with sources", "PDF", "DOCX", "FAQ"],
  },
];

export const servicesIntro = {
  eyebrow: "Services",
  title: "Four things we build — and build well.",
  body: "Focused sprints built to eliminate repetitive manual operations without bloated agency retainers.",
};

export const services: { icon: "zap" | "chart" | "code" | "sparkles"; tone: Tone; title: string; body: string; preview: string[] }[] = [
  {
    icon: "zap",
    tone: "lavender",
    title: "AI Automations & Assistants",
    preview: ["New lead", "AI assistant", "Reply drafted", "Follow-up queued"],
    body: "Automated lead capture workflows, API/webhook integrations, CRM follow-up queues, Gemini AI reply drafting, and source-cited RAG chatbots trained on your PDFs, DOCX files, and FAQs.",
  },
  {
    icon: "chart",
    tone: "mint",
    title: "Data Analysis & Live Dashboards",
    preview: ["Raw sheet", "Cleaned", "KPI dashboard"],
    body: "Automated Excel/CSV data cleaning with Python & Pandas, SQL pipelines, interactive React or BI KPI dashboards, clean CSV exports, and plain-English AI Q&A (NL-to-SQL).",
  },
  {
    icon: "code",
    tone: "amber",
    title: "Custom Web Development",
    preview: ["Client portal", "Admin", "Database"],
    body: "Full-stack business web applications, client portals, admin dashboards, and SaaS MVPs built cleanly with React.js, Python (FastAPI / Flask), and PostgreSQL or SQLite.",
  },
  {
    icon: "sparkles",
    tone: "rose",
    title: "Web App & Dashboard UI/UX",
    preview: ["Dark", "Light", "Responsive"],
    body: "Clean, high-readability dark and light product interfaces, interactive analytics layouts, and responsive web prototypes built to convert and feel effortless to use.",
  },
];

export const workIntro = { eyebrow: "Proof wall", title: "Shipped, tested, verified." };

export type System = {
  kicker: string;
  name: string;
  problem: string;
  solution: string;
  stack: string[];
  proof: string;
  links: { label: string; href: string }[];
  details: { title: string; summary: string; bullets: string[] } | null;
};

export const systems: System[] = [
  {
    kicker: "01 • Workflow & Lead Automation CRM",
    name: "LeadPulse AI",
    problem: "Small agencies lose leads due to slow manual follow-ups and messy spreadsheets.",
    solution:
      "Full-stack CRM with a public /capture intake page, automated follow-up queues, pipeline dashboard, and Gemini AI reply drafting with deterministic fallback.",
    stack: ["FastAPI", "React", "Gemini API", "PostgreSQL / SQLite", "Pytest", "Vitest"],
    proof: "149 backend tests passed (88.46% coverage) + 49 frontend tests passed.",
    links: [
      { label: "Live Website", href: "https://fastflex-leadflow-web-xzxq.onrender.com" },
      { label: "Live API Docs", href: "https://fastflex-leadflow-api-xzxq.onrender.com/docs" },
      { label: "GitHub Repo", href: "https://github.com/fastflexdigital/agency-lead-automation" },
    ],
    details: null,
  },
  {
    kicker: "02 • AI Reporting & Analytics",
    name: "MetricLens AI",
    problem: "Teams spend hours weekly manually cleaning raw Excel/CSV exports to track KPIs.",
    solution:
      "Upload CSV/XLSX files for automated Pandas cleaning, SQLite ingestion, interactive KPI & trend charts, clean CSV export, and read-only NL-to-SQL AI Q&A.",
    stack: ["Python", "Pandas", "FastAPI", "React", "SQLite / SQL", "Gemini API"],
    proof: "Verified on 164 cleaned sales rows ($439,167.02 total revenue); backend & frontend tests passing.",
    links: [
      { label: "Live Website", href: "https://metriclens-ai.onrender.com" },
      { label: "Live API Docs", href: "https://metriclens-ai.onrender.com/docs" },
      { label: "GitHub Repo", href: "https://github.com/fastflexdigital/metriclens-ai" },
    ],
    details: {
      title: "MetricLens AI — Business Analytics System",
      summary:
        "Uploads raw CSV or XLSX spreadsheets, cleans messy rows with Pandas, and answers plain-English questions.",
      bullets: [
        "Automated Pandas cleaning, deduplication, SQLite ingestion, and clean CSV export.",
        "Tested on a 164-row sales dataset ($439,167.02 total revenue) with interactive trend charts.",
        "Read-only Natural-Language-to-SQL AI Analyst backed by automated backend & frontend tests.",
      ],
    },
  },
  {
    kicker: "03 • AI Knowledge & Support",
    name: "KnowBase AI",
    problem: "Support teams answer repetitive questions across scattered SOPs and PDFs.",
    solution:
      "Document & FAQ admin workspace that extracts PDF, DOCX, TXT, and Markdown files into a hybrid RAG chatbot with source citations and persistent chat history.",
    stack: ["Python", "FastAPI", "React", "Hybrid RAG", "Gemini API", "SQLite"],
    proof: "Multi-thread chat persistence + source-cited retrieval with automated tests passing.",
    links: [
      { label: "Live Website", href: "https://knowbase-ai-rvjn.onrender.com" },
      { label: "Live API Docs", href: "https://knowbase-ai-rvjn.onrender.com/docs" },
      { label: "GitHub Repo", href: "https://github.com/fastflexdigital/knowbase-ai" },
    ],
    details: {
      title: "KnowBase AI — RAG Support Workspace",
      summary:
        "Turns PDFs, DOCX files, Markdown docs, and FAQs into a citation-backed support assistant with persistent chat history.",
      bullets: [
        "Document upload & FAQ admin panel with automated text extraction and chunk indexing.",
        "Hybrid TF-IDF / cosine retrieval paired with Gemini synthesis and deterministic fallback.",
        "Multi-thread conversation persistence and cited source references verified end-to-end.",
      ],
    },
  },
];

export const about = {
  eyebrow: "About FlexSprint",
  titleLines: ["Engineering-led.", "No bloated retainers."],
  paragraphs: [
    "FlexSprint is a boutique AI Automation & Web Systems studio founded by Penumudi Venkata Sai — combining software engineering, data analytics, and AI evaluation experience from Handshake AI, Scaler AI Labs, upGrad, and Outlier AI.",
    "Instead of generic templates or slow agency handoffs, FlexSprint ships milestone-based builds using Python (FastAPI, Pandas), React, SQL (PostgreSQL, SQLite), and Gemini AI — backed by automated test suites, offline fallbacks, and 100% client source-code ownership.",
  ],
  chips: ["Milestone-based sprints", "Fallback reliability", "100% GitHub ownership"],
};

export const pricingIntro = {
  eyebrow: "Pricing",
  title: "Clear scopes. No surprise retainers.",
  body: "Every engagement starts with a free 15-minute workflow audit so you know exact milestones and investment before building.",
};

export type PricingTier = {
  badge: string;
  name: string;
  priceUsd: string;
  priceInr: string;
  cadence: string;
  summary: string;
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
    cadence: "Single focused bottleneck",
    summary: "Ideal for automating messy weekly Excel/CSV reports, building a live KPI dashboard, or launching a lead capture + AI reply flow.",
    features: [
      "1 automated workflow or analytics dashboard",
      "Python / Pandas cleaning or FastAPI webhook",
      "Clean CSV export or CRM intake setup",
      "Automated verification checks & handoff docs",
    ],
    cta: "Scope Starter Build",
    serviceValue: "Data Analysis & Live Dashboards",
  },
  {
    badge: "Most Popular",
    name: "Custom AI Web System",
    priceUsd: "From $699",
    priceInr: "From ₹54,999",
    cadence: "End-to-end product build",
    summary: "Full-stack React + FastAPI web portal with custom UI/UX, relational SQL database, and Gemini AI or source-cited RAG support assistant.",
    features: [
      "Custom React + FastAPI web app & UI/UX",
      "PostgreSQL / SQLite schema + admin controls",
      "Gemini AI / RAG assistant with offline fallback",
      "Pytest & frontend tests + full GitHub ownership",
    ],
    cta: "Scope Custom System",
    serviceValue: "Custom Web Development",
    featured: true,
  },
  {
    badge: "Multi-System",
    name: "Full Operations Suite",
    priceUsd: "Custom Quote",
    priceInr: "Custom Quote",
    cadence: "Scoped to complexity",
    summary: "Multi-module client portals combining lead CRM, automated BI reporting, internal knowledge RAG, and custom third-party API bridges.",
    features: [
      "Combined CRM, BI reporting & AI assistants",
      "Custom API integrations & role-based portals",
      "Architecture blueprint & phased milestones",
      "Deployment guide + team walkthrough session",
    ],
    cta: "Request Custom Quote",
    serviceValue: "AI Automations & Assistants",
  },
];

export const stackIntro = { eyebrow: "Technical stack", title: "Production tools, not experiments." };

export const stack = [
  { group: "Languages", items: ["Python", "Core Java (OOP)", "JavaScript (ES6+)", "TypeScript", "SQL"] },
  { group: "Backend & APIs", items: ["FastAPI", "Flask", "RESTful APIs", "Microservices", "Auth Flows"] },
  { group: "Frontend & BI", items: ["React.js", "HTML5", "CSS3", "Power BI", "Tableau", "Pandas", "NumPy"] },
  { group: "Databases & Cloud", items: ["PostgreSQL", "MySQL", "SQLite", "SQLAlchemy", "Docker", "AWS (EC2, S3)"] },
  { group: "AI & QA", items: ["Gemini API", "LangChain", "RAG", "ChromaDB", "Pytest", "Vitest", "Git", "GitHub", "Linux"] },
];

export const faqIntro = {
  eyebrow: "FAQ",
  title: "Common Questions",
  body: "Everything about the services we provide, sprint timelines, and code ownership.",
};

export const faqs = [
  {
    q: "What services does FlexSprint provide?",
    a: "We provide four core services: (1) AI Automations & Assistants, (2) Data Analysis & Live Dashboards, (3) Custom Web Development (React + FastAPI portals & SaaS MVPs), and (4) Web App & Dashboard UI/UX Design.",
  },
  {
    q: "Can you automate our messy Excel or CSV spreadsheets?",
    a: "Yes. Using Python, Pandas, and SQL, we turn raw exports into automated cleaning pipelines, clean CSV downloads, interactive KPI dashboards, and plain-English AI Q&A.",
  },
  {
    q: "How do your AI customer support assistants stay accurate?",
    a: "Our RAG assistants answer strictly from your uploaded PDFs, DOCX files, Markdown docs, and FAQs, showing exact source citations alongside saved conversation history.",
  },
  {
    q: "Do you design interfaces as well as write backend code?",
    a: "Yes — every web portal and analytics dashboard includes clean, readable dark or light UI/UX design engineered directly in React, HTML5, and CSS3.",
  },
  {
    q: "How does FlexSprint price projects, and how do timelines work?",
    a: "Projects follow clear fixed milestones after a free 15-minute audit — starting from $299 (₹24,999) for focused automation or dashboard builds, and from $699 (₹54,999) for full-stack AI web systems. Timelines scale realistically to your scope, and you own 100% of the GitHub code and docs.",
  },
];

export const contact = {
  eyebrow: "Free 15-min audit",
  title: "Let’s look at your workflow.",
  body: "Happy to send a quick 2-minute audit of your current workflow, dashboard, or CSV process — zero commitment required.",
  goalPlaceholder: "What workflow, reporting pipeline, or web portal is slowing your team down?",
  submit: "Send Audit Request",
  status: "Opening your email app with a pre-filled audit brief...",
};
