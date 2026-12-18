// All site copy, links and figures live here; pages only render it.

// The live address, used for link previews.
export const siteUrl = "https://flexsprint.dev";

export const site = {
  name: "FlexSprint",
  descriptor: "AI automation & web development agency",
  heroLead: "We build the systems that run your business.",
  heroSub:
    "AI automations, live dashboards and custom web apps that save your team hours every week, delivered at a fixed price.",
  liveSystemsLabel: "3 live systems you can try today",
  founder: "Penumudi Venkata Sai",
  location: "Andhra Pradesh, India · Remote worldwide",
  email: "flexsprint.studio@gmail.com",
  phone: "+91 7009269279",
  phoneHref: "tel:+917009269279",
  whatsapp:
    "https://wa.me/917009269279?text=Hi%20FlexSprint%2C%20I%27d%20like%20a%20free%2015-minute%20audit.",
  linkedin: "https://www.linkedin.com/in/venkata-sai-penumudi/",
  linkedinLabel: "linkedin.com/in/venkata-sai-penumudi",
  githubOrg: "https://github.com/FlexSprint",
  githubOrgLabel: "github.com/FlexSprint",
  whatsappLabel: "Chat on WhatsApp",
  whatsappNote: "Fastest reply, usually within a few hours (IST).",
  footerNote:
    "AI automations, live dashboards and custom web apps, built in clear, milestone-driven sprints.",
};

// Where the audit form sends leads. Paste one URL here, or set VITE_FORM_ENDPOINT
// in the hosting dashboard (build-time variable). Supported:
//   Formspree:  https://formspree.io/f/xxxxxxxx
//   LeadPulse:  https://<your-api>.onrender.com/api/public/leads  (add the site's
//               domain to the API's CORS_ORIGINS)
//   Any endpoint that accepts a JSON POST and returns 2xx.
// Left empty, the form falls back to WhatsApp / email with the brief pre-filled.
export const formEndpoint: string =
  (import.meta.env["VITE_FORM_ENDPOINT"] as string | undefined)?.trim() ||
  "https://formspree.io/f/xdezlobz";

export const heroFacts = [
  { label: "Free first call", value: "15 min" },
  { label: "Pricing", value: "Fixed quote" },
  { label: "Code ownership", value: "100% yours" },
];

export type IconName =
  "zap" | "chart" | "code" | "spark" | "chat" | "bars" | "bubble" | "globe" | "screen";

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

export const techLabel = "What every client gets";
export const tech = [
  "Fixed price, agreed up front",
  "Free 15-min audit",
  "You own everything",
  "No lock-in",
  "Tested before handover",
  "Works on any device",
  "Clear milestones and dates",
  "Training for your team",
];

export const servicesIntro = {
  eyebrow: "Services",
  title: "What we build",
  accent: "for your business.",
  body: "Pick the problem you want solved. Every project starts with a free 15-minute call and a fixed quote.",
};

export type Service = { icon: IconName; title: string; body: string };

export const services: Service[] = [
  {
    icon: "zap",
    title: "AI Automations & Assistants",
    body: "Every enquiry captured, answered and followed up automatically.",
  },
  {
    icon: "bars",
    title: "Live Dashboards",
    body: "Stop rebuilding the same report every week. Upload once and see it live.",
  },
  {
    icon: "bubble",
    title: "WhatsApp Assistant",
    body: "Answers questions, collects details and books appointments, day or night.",
  },
  {
    icon: "globe",
    title: "Website Rebuild",
    body: "Turn an outdated site into one that loads fast and brings enquiries.",
  },
  {
    icon: "code",
    title: "Custom Web Tools",
    body: "Client portals and admin panels, built for you and handed over fully.",
  },
  {
    icon: "screen",
    title: "App & Dashboard Design",
    body: "Clean, easy screens, so what you approve is exactly what gets built.",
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
  body: "Try the live demos yourself. Each one solves a problem that costs small businesses time and money every week.",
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

export const demoNote = "The demo may take up to 30 seconds to start.";

export const systems: System[] = [
  {
    kicker: "Lead follow-up system",
    name: "LeadPulse AI",
    viz: "leads",
    problem: "Enquiries sit in inboxes for hours, and slow replies mean lost deals.",
    solution:
      "Every new enquiry lands in one place, a reply is drafted for you to approve in minutes, and follow-ups go out on time without anyone chasing them.",
    stack: [],
    big: "Every lead",
    bigLabel: "captured, tracked and followed up",
    checks: ["Replies drafted in minutes, not hours", "Whole sales pipeline on one screen"],
    links: [
      { label: "Try the live demo", href: "https://fastflex-leadflow-web-xzxq.onrender.com" },
      { label: "See the code", href: "https://github.com/FlexSprint/agency-lead-automation" },
    ],
  },
  {
    kicker: "Reporting dashboard",
    name: "MetricLens AI",
    viz: "chart",
    problem: "Teams lose hours every week cleaning spreadsheets just to see their own numbers.",
    solution:
      "Upload the usual Excel or CSV export and get clean data, live charts, and answers to questions asked in plain English.",
    stack: [],
    big: "1 upload",
    bigLabel: "from messy spreadsheet to live dashboard",
    checks: [
      "Ask questions in plain English, get exact numbers",
      "Clean report ready to download any time",
    ],
    links: [
      { label: "Try the live demo", href: "https://metriclens-ai.onrender.com" },
      { label: "See the code", href: "https://github.com/FlexSprint/metriclens-ai" },
    ],
  },
  {
    kicker: "Customer support assistant",
    name: "KnowBase AI",
    viz: "chat",
    problem:
      "Staff answer the same customer questions again and again, digging through scattered PDFs and policies.",
    solution:
      "An assistant that answers from your own documents and shows the exact page each answer came from, so customers and staff can trust it.",
    stack: [],
    big: "24/7",
    bigLabel: "answers from your own documents",
    checks: ["Every answer shows its source", "Answers only from your documents"],
    links: [
      { label: "Try the live demo", href: "https://knowbase-ai-rvjn.onrender.com" },
      { label: "See the code", href: "https://github.com/FlexSprint/knowbase-ai" },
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
    us: "Everything we build is 100% yours",
  },
  { topic: "Quality", them: "Manual spot checks", us: "Every feature is tested before you get it" },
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
  body: "Every project starts with a free 15-minute audit, so you know the cost before we build.",
};

export type PricingTier = {
  name: string;
  priceUsd: string;
  priceInr: string;
  note: string;
  features: string[];
  cta: string;
  serviceValue: string;
  badge?: string;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter Sprint",
    priceUsd: "From $399",
    priceInr: "From ₹24,999",
    note: "one-time, fixed price",
    features: [
      "One slow task automated, or one live dashboard",
      "Your existing spreadsheets and tools connected",
      "A walkthrough and simple guide for your team",
    ],
    cta: "Scope starter build",
    serviceValue: "Live Dashboards",
  },
  {
    name: "Custom AI Web System",
    priceUsd: "From $899",
    priceInr: "From ₹74,999",
    note: "one-time, fixed price",
    features: [
      "A portal or app built around your workflow",
      "An assistant that answers and drafts replies",
      "You own everything: the code, the data, no lock‑in",
    ],
    cta: "Scope custom system",
    serviceValue: "Custom Web Tools",
    badge: "Most popular",
  },
  {
    name: "Full Operations Suite",
    priceUsd: "Custom quote",
    priceInr: "Custom quote",
    note: "scoped after your audit",
    features: [
      "Leads, reports and support in one place",
      "Connects to the tools you already pay for",
      "Delivered in clear phases, with a date for each",
    ],
    cta: "Request custom quote",
    serviceValue: "AI Automations & Assistants",
  },
];

export const included = [
  "Fixed price before work starts",
  "Free 15-min audit",
  "You own the code and data",
  "Tested before handover",
  "Training and a simple guide",
];

export const carePlan = {
  name: "Optional Care Plan",
  priceUsd: "$79 / month",
  priceInr: "₹4,999 / month",
  body: "Fixes, small updates and monitoring after launch. Cancel any time.",
  cta: "Ask about the Care Plan",
};

export const about = {
  eyebrow: "About FlexSprint",
  title: "Built around your business.",
  accent: "No bloated retainers.",
  quote:
    "No generic templates and no slow agency handoffs: you get a working system, a fixed price and full ownership.",
  paragraphs: [
    "FlexSprint is a small AI automation and web studio founded by Penumudi Venkata Sai, with hands-on experience from Handshake AI, Scaler AI Labs, upGrad and Outlier AI.",
    "You work directly with the person building your system. Every project runs in short milestones at a fixed price, is tested before handover, and is fully yours when it is done.",
  ],
};

export const stack = [
  { group: "You talk to", items: "The person building it, not an account manager" },
  { group: "You pay", items: "A fixed price per milestone, agreed up front" },
  { group: "You get", items: "A working system, a simple guide and team training" },
  { group: "You own", items: "All of it, with no lock-in or monthly licence" },
];

export const faqIntro = { eyebrow: "FAQ", title: "Common", accent: "questions." };
export const faqs = [
  {
    q: "How long does a project take?",
    a: "It depends on the scope. A focused automation or dashboard is usually the quickest; a full web system takes longer. Your quote includes a date for every milestone.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. Everything we build is yours, with a simple guide and a handover session. There is no lock-in and no monthly licence.",
  },
  {
    q: "What services does FlexSprint provide?",
    a: "Six services: AI automations and assistants, data analysis and live dashboards, custom web apps and client portals, easy-to-use dashboard and app design, WhatsApp assistants, and website rebuilds.",
  },
  {
    q: "Can you automate our messy Excel or CSV spreadsheets?",
    a: "Yes. Your raw exports are cleaned automatically and turned into a live dashboard, clean downloads, and answers to questions you ask in plain English.",
  },
  {
    q: "How do your AI support assistants stay accurate?",
    a: "They only answer from your own documents and FAQs, and every answer shows exactly where it came from, so nothing is made up.",
  },
  {
    q: "How are projects priced?",
    a: "Fixed milestones after a free 15-minute audit, from $399 (₹24,999) for a focused automation or dashboard build and from $899 (₹74,999) for a complete custom AI web system. After launch, an optional Care Plan at $79/mo (₹4,999/mo) covers fixes, small updates and monitoring.",
  },
  {
    q: "How do payments work?",
    a: "A 50% deposit starts the project and the remaining 50% is due when you approve the finished work, before final handover. You can pay by international bank transfer or PayPal.",
  },
  {
    q: "Do you work white-label for agencies?",
    a: "Yes. Agencies can resell our builds under their own brand, at the same fixed prices, with no FlexSprint branding on anything their clients see.",
  },
];

export const contact = {
  eyebrow: "Free 15-min audit",
  title: "Let’s look at your",
  accent: "workflow.",
  body: "A quick audit of your current workflow, dashboard or CSV process, with zero commitment.",
  goalPlaceholder: "A workflow, reporting pipeline or web portal",
  submit: "Send audit request",
  sending: "Sending...",
  sent: "Thanks! Your request is in. You will hear back within one business day.",
  fallback:
    "Your brief is ready. Send it on WhatsApp (fastest) or by email and we will reply within one business day.",
  error: "Sorry, that did not go through. Please send your brief on WhatsApp or by email instead.",
};

export const privacy = {
  title: "Privacy policy",
  updated: "18 December 2026",
  intro:
    "This page explains what personal details FlexSprint collects, why, and what you can ask us to do with them. FlexSprint is run by Penumudi Venkata Sai from Andhra Pradesh, India.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you send the audit form: your name, email, the service you picked, and your phone number and message if you add them.",
        "When you email or WhatsApp us: your contact details and what you write.",
        "If we contacted you first: your business name, phone number and public details such as ratings, taken from public listings like Google Maps.",
      ],
    },
    {
      heading: "Why we use it",
      body: [
        "To reply to you, prepare a quote, and do the work you ask for.",
        "To offer our services to businesses that may find them useful. If you say no, we stop contacting you.",
        "We do not sell your details.",
      ],
    },
    {
      heading: "Our legal reasons",
      body: [
        "Where UK or EU data law applies, we use your details to take steps you asked for before a contract, to carry out a contract, or for our legitimate interest in running and promoting a small business.",
      ],
    },
    {
      heading: "Who else handles it",
      body: [
        "Formspree receives the form and sends it to our Gmail inbox, which is run by Google.",
        "WhatsApp handles messages you send us there.",
        "Render hosts this website, and Google Fonts supplies its fonts. Like most web services, they receive technical details such as your IP address.",
        "These companies may store data outside your country, including in the United States. We read and reply to messages from India.",
      ],
    },
    {
      heading: "Cookies",
      body: ["We do not use advertising or analytics cookies on this website."],
    },
    {
      heading: "How long we keep it",
      body: [
        "Only as long as we need it to reply, work with you, or meet legal and tax duties. You can ask us to delete it sooner.",
      ],
    },
    {
      heading: "Your choices",
      body: [
        "You can ask to see, correct or delete your details, or tell us to stop contacting you. Email us and we will reply within one month.",
        "If you are unhappy with our answer, you can complain to your local privacy regulator, such as the ICO in the UK or the OAIC in Australia.",
      ],
    },
  ],
  contactLabel: "Questions or requests",
  formNote: "We only use your details to reply to you.",
};
