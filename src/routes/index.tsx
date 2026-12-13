import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Menu,
  Plus,
  Sparkles,
  X,
  Workflow,
  Bot,
  Database,
  MousePointer2,
} from "lucide-react";
import {
  site,
  stats,
  showcaseIntro,
  showcase,
  servicesIntro,
  services,
  workIntro,
  systems,
  about,
  pricingIntro,
  pricingTiers,
  stackIntro,
  stack,
  faqIntro,
  faqs,
  contact,
  type System,
  type Tone,
} from "@/lib/site-content";

const title = "FlexSprint — AI Automation & Web Systems Studio";
const description =
  "FlexSprint builds AI automations, live data dashboards, custom web apps and product UI/UX in clear, milestone-driven sprints.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


const icons = { zap: Workflow, chart: BarChart3, code: Code2, sparkles: Sparkles };
const tones: Record<Tone, string> = {
  lavender: "bg-primary/15 text-primary",
  mint: "bg-mint/15 text-mint",
  amber: "bg-amber/15 text-amber",
  rose: "bg-rose/15 text-rose",
};
const cssVar = (d: string) => ({ "--d": d }) as CSSProperties;

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={cssVar(`${delay}ms`)}>
      {children}
    </div>
  );
}

function CountUp({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        setValue(to * (1 - Math.pow(1 - t, 3)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function spot(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <span
      className={`grid place-items-center rounded-[9px] text-primary-foreground ${className}`}
      style={{ background: "var(--gradient-brand)" }}
    >
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden="true">
        <path d="M4.5 18.5c5.5 0 4.5-10 10.5-10" />
        <circle cx="18.2" cy="8.5" r="2.3" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

const Line = ({ w, className = "bg-foreground/15" }: { w: string; className?: string }) => (
  <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />
);
const Tag = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`text-[0.62rem] font-bold uppercase tracking-[0.08em] text-muted-foreground ${className}`}>{children}</span>
);

function ServiceVisual({ kind, labels }: { kind: "zap" | "chart" | "code" | "sparkles"; labels: string[] }) {
  const card = "rounded-xl border border-border bg-card shadow-sm";
  if (kind === "zap") {
    return (
      <div className="flex size-full items-center gap-0 px-5 sm:px-7">
        <div className={`${card} svc-pop w-[30%] space-y-2 p-3`}>
          <Tag>{labels[0]}</Tag>
          <Line w="80%" />
          <Line w="60%" />
          <span className="block h-4 rounded-md bg-primary" />
        </div>
        <span className="svc-link flex-1" />
        <div className="svc-node grid shrink-0 place-items-center gap-1 text-center">
          <span className="grid size-11 place-items-center rounded-full bg-primary text-card">
            <Bot className="size-5" />
          </span>
          <Tag>{labels[1]}</Tag>
        </div>
        <span className="svc-link flex-1" />
        <div className="w-[34%] space-y-2.5">
          <div className={`${card} svc-pop space-y-2 p-3`} style={cssVar("0.5s")}>
            <Tag className="text-primary">{labels[2]}</Tag>
            <Line w="90%" />
            <Line w="65%" />
          </div>
          <div className={`${card} svc-pop flex items-center justify-between gap-2 p-3`} style={cssVar("0.9s")}>
            <Tag>{labels[3]}</Tag>
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-mint text-card">
              <Check className="size-3" strokeWidth={3} />
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "chart") {
    const rows = ["70%", "45%", "88%", "55%", "76%", "38%"];
    const bars = [34, 48, 42, 62, 55, 78, 92];
    return (
      <div className="flex size-full items-center gap-3 px-5 sm:px-7">
        <div className={`${card} svc-pop w-[30%] space-y-2 p-3`}>
          <Tag>{labels[0]}</Tag>
          {rows.map((w, i) => (
            <Line key={i} w={w} className={i % 3 === 1 ? "bg-rose/50" : "bg-foreground/15"} />
          ))}
        </div>
        <div className="grid shrink-0 place-items-center gap-1">
          <ArrowRight className="svc-nudge size-5 text-mint" />
          <Tag className="text-mint">{labels[1]}</Tag>
        </div>
        <div className={`${card} svc-pop flex h-[78%] flex-1 flex-col gap-2 p-3`} style={cssVar("0.4s")}>
          <Tag>{labels[2]}</Tag>
          <div className="grid grid-cols-3 gap-1.5">
            {["bg-primary", "bg-mint", "bg-amber"].map((c) => (
              <span key={c} className="space-y-1.5 rounded-md bg-muted p-1.5">
                <span className={`block size-2 rounded-full ${c}`} />
                <Line w="70%" />
              </span>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5">
            {bars.map((h, i) => (
              <span
                key={i}
                className="svc-bar flex-1 rounded-t-[4px] bg-mint"
                style={{ height: `${h}%`, opacity: 0.45 + i * 0.09, ...cssVar(`${i * 0.08}s`) }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (kind === "code") {
    const code = [
      ["bg-primary", "30%"], ["bg-foreground/20", "62%"], ["bg-amber", "44%"], ["bg-mint", "56%"], ["bg-foreground/20", "36%"],
    ] as const;
    return (
      <div className="relative size-full px-5 py-4 sm:px-7">
        <div className={`${card} svc-pop flex h-full w-[82%] flex-col overflow-hidden`}>
          <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
            <span className="size-2 rounded-full bg-rose" />
            <span className="size-2 rounded-full bg-amber" />
            <span className="size-2 rounded-full bg-mint" />
            <Tag className="ml-2">{labels[0]}</Tag>
          </div>
          <div className="flex flex-1">
            <div className="w-[26%] space-y-2 border-r border-border p-3">
              <Tag>{labels[1]}</Tag>
              <Line w="80%" className="bg-amber" />
              <Line w="65%" />
              <Line w="72%" />
            </div>
            <div className="flex-1 space-y-2 p-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="svc-row flex items-center gap-2 rounded-md bg-muted px-2 py-1.5" style={cssVar(`${i * 0.7}s`)}>
                  <span className="size-2.5 rounded-full bg-foreground/20" />
                  <Line w="42%" />
                  <span className={`ml-auto h-2 w-7 rounded-full ${i % 2 ? "bg-amber" : "bg-mint"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={`${card} svc-float absolute bottom-3 right-4 w-[38%] space-y-1.5 p-3 sm:right-6`}>
          <div className="flex items-center justify-between">
            <Tag>{labels[2]}</Tag>
            <Database className="size-3.5 text-amber" />
          </div>
          {code.map(([c, w], i) => (
            <Line key={i} w={w} className={c} />
          ))}
        </div>
      </div>
    );
  }
  const Screen = ({ dark, label }: { dark: boolean; label: string | undefined }) => (
    <div className={`${dark ? "svc-dark" : ""} flex h-full flex-1 flex-col gap-2 rounded-xl border border-border bg-card p-3 text-foreground shadow-sm`}>
      <div className="flex items-center justify-between">
        <Tag>{label}</Tag>
        <span className="size-2.5 rounded-full bg-rose" />
      </div>
      <Line w="70%" className="bg-foreground/60" />
      <Line w="50%" />
      <div className="mt-auto flex items-end gap-1.5">
        {[45, 70, 55, 90].map((h, i) => (
          <span key={i} className="svc-bar flex-1 rounded-t-[4px] bg-primary" style={{ height: `${h * 0.34}px`, ...cssVar(`${i * 0.1}s`) }} />
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative flex size-full items-center gap-3 px-5 py-5 sm:px-7">
      <Screen dark label={labels[0]} />
      <Screen dark={false} label={labels[1]} />
      <div className="svc-float flex h-[74%] w-[17%] shrink-0 flex-col gap-1.5 rounded-xl border-2 border-foreground/70 bg-card p-2 shadow-sm">
        <span className="mx-auto h-1 w-1/2 rounded-full bg-foreground/30" />
        <span className="block h-5 rounded-md bg-rose" />
        <Line w="80%" />
        <Line w="60%" />
        <span className="mt-auto block h-3 rounded-md bg-primary" />
      </div>
      <MousePointer2 className="svc-cursor absolute bottom-[22%] left-[46%] size-5 fill-foreground text-foreground" />
      <span className="sr-only">{labels[2]}</span>
    </div>
  );
}

function StageVisual({ visual, lines }: { visual: "leads" | "chart" | "chat"; lines: string[] }) {
  if (visual === "leads") {
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6 sm:p-9">
        {lines.map((l, i) => (
          <div
            key={l}
            className="flow-row flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3.5 text-sm font-medium"
            style={cssVar(`${i * 1.2}s`)}
          >
            <span className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-lg bg-primary/15 text-xs font-bold text-primary">
                {i + 1}
              </span>
              {l}
            </span>
            <Check className="flow-check size-4 text-mint" style={cssVar(`${i * 1.2}s`)} />
          </div>
        ))}
      </div>
    );
  }
  if (visual === "chart") {
    const bars = [38, 52, 45, 66, 58, 80, 94];
    return (
      <div className="flex h-full flex-col p-6 sm:p-9">
        <p className="pop-in text-3xl font-bold tracking-tight sm:text-4xl">{lines[0]}</p>
        <p className="pop-in text-sm text-muted-foreground" style={cssVar("0.15s")}>
          {lines[1]}
        </p>
        <div className="mt-5 flex flex-1 items-end gap-2 sm:gap-3">
          {bars.map((h, i) => (
            <span key={i} className="bar flex-1 rounded-t-md" style={{ height: `${h}%`, ...cssVar(`${i * 0.09}s`) }} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-6 sm:p-9">
      <p className="pop-in ml-auto max-w-[75%] rounded-2xl rounded-br-sm bg-surface px-4 py-2.5 text-sm font-semibold text-surface-foreground">
        {lines[0]}
      </p>
      <div
        className="pop-in max-w-[82%] space-y-3 rounded-2xl rounded-bl-sm border border-border bg-background/70 p-4"
        style={cssVar("0.5s")}
      >
        <p className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <span className="typing">
            <i />
            <i />
            <i />
          </span>
          {lines[1]}
        </p>
        <div className="skeleton w-full" />
        <div className="skeleton w-4/5" />
        <div className="skeleton w-3/5" />
        <div className="flex flex-wrap gap-2 pt-1">
          {lines.slice(2).map((c, i) => (
            <span
              key={c}
              className="pop-in rounded-md border border-mint/30 bg-mint/10 px-2 py-0.5 text-[11px] font-bold text-mint"
              style={cssVar(`${1 + i * 0.25}s`)}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Index() {
  const progress = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modal, setModal] = useState<System | null>(null);
  const [currency, setCurrency] = useState<"usd" | "inr">("usd");
  const [selectedService, setSelectedService] = useState(services[0]?.title ?? "AI Automations & Assistants");
  const [goalText, setGoalText] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      if (progress.current) progress.current.style.width = `${max > 0 ? (d.scrollTop / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % showcase.length), 3600);
    return () => clearInterval(t);
  }, [cycle]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = encodeURIComponent(`[FlexSprint Audit] ${get("service")} — ${get("name")}`);
    const body = encodeURIComponent(
      `Hi Venkata Sai,\n\nName: ${get("name")}\nEmail: ${get("email")}\nWhat we need: ${get("service")}\n\nBottleneck:\n${get("goal")}\n`,
    );
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const track = showcase[active];
  const [featured, ...rest] = systems;
  const nav = [
    ["Services", "#services"],
    ["Work", "#work"],
    ["Pricing", "#pricing"],
    ["About", "#about"],
    ["FAQ", "#faq"],
  ] as const;
  const marqueeItems = stack.flatMap((g) => g.items);
  let wordIndex = 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="intro-curtain" aria-hidden="true">
        <div className="intro-mark flex items-center gap-3 text-xl font-bold tracking-tight">
          <Mark className="size-9" /> {site.name}
        </div>
      </div>
      <div ref={progress} className="scroll-progress" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-[100] border-b border-border bg-background/75 backdrop-blur-xl">
        <div className="wrap flex h-[70px] items-center justify-between gap-5">
          <a href="#top" className="flex items-center gap-2.5 text-[1.08rem] font-bold tracking-tight">
            <Mark /> {site.name}
          </a>
          <nav
            aria-label="Main Navigation"
            className={`${menu ? "flex" : "hidden"} absolute inset-x-0 top-[70px] flex-col gap-4 border-b border-border bg-background/95 p-6 text-sm text-soft md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className="transition-colors hover:text-foreground">
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)} className="btn btn-white btn-sm">
              Book Free Audit <ArrowRight className="size-3.5" />
            </a>
          </nav>
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
            className="grid size-10 place-items-center rounded-lg border border-input bg-foreground/5 md:hidden"
          >
            {menu ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative flex min-h-[min(100vh,900px)] flex-col items-center justify-center overflow-hidden pb-24 pt-28">
          <div className="grid-drift" aria-hidden="true" />
          <div className="beam" aria-hidden="true" />
          <div className="orb orb-a" aria-hidden="true" />
          <div className="orb orb-b" aria-hidden="true" />
          <div className="absolute inset-0" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  left: `${(i * 6.3 + 3) % 100}%`,
                  animationDuration: `${7 + (i % 5) * 1.7}s`,
                  animationDelay: `${(i * 0.9) % 7}s`,
                }}
              />
            ))}
          </div>

          <div className="wrap relative z-10 max-w-[780px] text-center">
            <p
              className="fade-up mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-input bg-foreground/5 px-3.5 py-1.5 text-xs font-semibold text-soft"
              style={{ animationDelay: "0.7s" }}
            >
              <i className="pulse-dot" /> {site.descriptor}
            </p>
            <h1 className="text-[clamp(2.75rem,5.8vw,4.75rem)] font-bold leading-[1.07] tracking-[-0.038em]">
              {site.heroLines.map((line, li) => (
                <span key={line} className="block">
                  {line.split(" ").map((w) => (
                    <span key={w} className="word mr-[0.24em]" style={{ animationDelay: `${0.8 + wordIndex++ * 0.11}s` }}>
                      {w}
                    </span>
                  ))}
                  {li === site.heroLines.length - 1 && (
                    <span className="word" style={{ animationDelay: `${0.8 + wordIndex * 0.11}s` }}>
                      <span className="serif-accent">{site.heroAccent}</span>
                    </span>
                  )}
                </span>
              ))}
            </h1>
            <p
              className="fade-up mx-auto mt-5 max-w-[52ch] text-[clamp(1rem,1.45vw,1.14rem)] text-soft"
              style={{ animationDelay: "1.45s" }}
            >
              {site.heroSub}
            </p>
            <div className="fade-up mt-8 flex flex-wrap justify-center gap-3.5" style={{ animationDelay: "1.65s" }}>
              <a href="#work" className="btn btn-white">
                See Our Work <ArrowDown className="size-4" />
              </a>
              <a href="#contact" className="btn btn-soft">
                Book Free 15-Min Audit
              </a>
            </div>
          </div>

          <a
            href="#stats"
            className="scroll-cue absolute bottom-8 left-1/2 z-10 text-[0.78rem] uppercase tracking-[0.08em] text-muted-foreground"
          >
            Scroll down ↓
          </a>
        </section>

        {/* Stats */}
        <section id="stats" className="scroll-mt-20 border-y border-border bg-foreground/[0.02] py-8">
          <div className="wrap grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 90}>
                <strong className="block text-2xl font-bold tabular-nums tracking-tight">
                  {s.to === null ? s.text : <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />}
                </strong>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Stack marquee */}
        <div className="marquee border-b border-border py-5" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span
                key={i}
                className="whitespace-nowrap rounded-full border border-border bg-foreground/[0.04] px-4 py-1.5 text-sm font-medium text-soft"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Showcase */}
        <section id="showcase" className="py-24">
          <div className="wrap grid items-center gap-9 lg:grid-cols-[1.12fr_0.88fr]">
            <Reveal>
              <div className="stage-frame ring-spin relative aspect-[4/3] overflow-hidden rounded-[26px] border border-input">
                {track && (
                  <>
                    <div key={`${active}-${cycle}`} className="slide-in absolute inset-0 bottom-20">
                      <StageVisual visual={track.visual} lines={track.lines} />
                    </div>
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl border border-input bg-background/80 px-4 py-3.5 backdrop-blur-md">
                      <div key={active} className="slide-in min-w-0">
                        <strong className="block truncate text-[0.95rem]">{track.title}</strong>
                        <span className="block truncate text-xs text-soft">{track.subtitle}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-[0.72rem] font-bold text-mint">
                        <i className="pulse-dot" /> Live System
                      </span>
                    </div>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div
                className="flex flex-col gap-5 rounded-[26px] border border-input bg-elevated p-7"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <div>
                  <span className="eyebrow">{showcaseIntro.eyebrow}</span>
                  <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight tracking-tight">
                    {showcaseIntro.title}
                  </h2>
                  <p className="mt-2 text-[0.94rem] text-soft">{showcaseIntro.body}</p>
                </div>
                <div className="flex flex-col gap-2">
                  {showcase.map((c, i) => (
                    <button
                      key={c.system}
                      type="button"
                      onClick={() => {
                        setActive(i);
                        setCycle((n) => n + 1);
                      }}
                      className={`relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-[13px] border px-4 py-3.5 text-left text-[0.89rem] transition-all duration-300 ${
                        i === active
                          ? "translate-x-1 border-surface bg-surface font-bold text-surface-foreground"
                          : "border-border bg-background/60 font-medium text-soft hover:border-input hover:text-foreground"
                      }`}
                    >
                      <span>{c.action}</span>
                      <span className="shrink-0 text-xs opacity-75">{c.system}</span>
                      {i === active && <span key={cycle} className="cap-progress" />}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 border-y border-border bg-foreground/[0.015] py-24">
          <div className="wrap">
            <Reveal className="mb-11 max-w-[60ch]">
              <span className="eyebrow">{servicesIntro.eyebrow}</span>
              <h2 className="h2">{servicesIntro.title}</h2>
              <p className="mt-2.5 text-soft">{servicesIntro.body}</p>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((s, i) => {
                const Icon = icons[s.icon];
                return (
                  <Reveal key={s.title} delay={(i % 2) * 110}>
                    <article
                      onMouseMove={spot}
                      className="glow-card group flex h-full flex-col gap-3.5 rounded-[20px] border border-border bg-card p-7"
                    >
                      <div className="svc-light -mx-3 -mt-3 mb-1.5 aspect-[16/9] overflow-hidden rounded-[14px] border border-border">
                        <ServiceVisual kind={s.icon} labels={s.preview} />
                      </div>
                      <div
                        className={`icon-float grid size-10 place-items-center rounded-[10px] ${tones[s.tone]}`}
                        style={{ animationDelay: `${i * 0.5}s` }}
                      >
                        <Icon className="size-5" />
                      </div>
                      <h3 className="text-[1.22rem] font-bold tracking-tight">{s.title}</h3>
                      <p className="text-[0.94rem] text-soft">{s.body}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-16 py-24">
          <div className="wrap">
            <Reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">{workIntro.eyebrow}</span>
                <h2 className="h2">{workIntro.title}</h2>
              </div>
              <a
                href={site.githubOrg}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                {site.githubOrgLabel} <ArrowUpRight className="size-4" />
              </a>
            </Reveal>

            {featured && (
              <Reveal className="mb-5">
                <article
                  onMouseMove={spot}
                  className="glow-card grid items-center gap-8 rounded-[26px] border border-input bg-card p-7 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]"
                >
                  <SystemCopy s={featured} />
                  <div>
                    <Proof text={featured.proof} tone="mint" />
                    <div className="mt-3.5 flex flex-col gap-2.5">
                      {featured.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between rounded-[11px] border border-border bg-foreground/[0.04] px-4 py-2.5 text-[0.86rem] font-semibold transition-colors hover:border-foreground/30 hover:bg-foreground/[0.08]"
                        >
                          {l.label}
                          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              {rest.map((s, i) => (
                <Reveal key={s.name} delay={i * 110}>
                  <article
                    onMouseMove={spot}
                    className="glow-card flex h-full flex-col gap-4 rounded-[26px] border border-border bg-card p-7"
                  >
                    <SystemCopy s={s} />
                    <Proof text={s.proof} tone="lavender" />
                    <div className="mt-auto flex flex-wrap gap-2.5 pt-1">
                      {s.details && (
                        <button type="button" onClick={() => setModal(s)} className="btn btn-white btn-sm">
                          Inspect Architecture
                        </button>
                      )}
                      {s.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-soft btn-sm">
                          {l.label} <ArrowUpRight className="size-3.5" />
                        </a>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-16 border-t border-border bg-foreground/[0.015] py-24">
          <div className="wrap">
            <Reveal className="mb-11 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[58ch]">
                <span className="eyebrow">{pricingIntro.eyebrow}</span>
                <h2 className="h2">{pricingIntro.title}</h2>
                <p className="mt-2.5 text-soft">{pricingIntro.body}</p>
              </div>
              <div
                role="group"
                aria-label="Currency Toggle"
                className="inline-flex rounded-full border border-input bg-card p-1 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setCurrency("usd")}
                  className={`rounded-full px-3.5 py-1.5 transition-colors ${
                    currency === "usd" ? "bg-surface text-surface-foreground" : "text-soft hover:text-foreground"
                  }`}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("inr")}
                  className={`rounded-full px-3.5 py-1.5 transition-colors ${
                    currency === "inr" ? "bg-surface text-surface-foreground" : "text-soft hover:text-foreground"
                  }`}
                >
                  INR (₹)
                </button>
              </div>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-3">
              {pricingTiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 90}>
                  <article
                    onMouseMove={spot}
                    className={`glow-card flex h-full flex-col gap-5 rounded-[24px] border p-7 ${
                      tier.featured ? "border-primary/45 bg-elevated" : "border-border bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] ${
                          tier.featured
                            ? "border border-primary/35 bg-primary/15 text-primary"
                            : "border border-border bg-foreground/[0.04] text-muted-foreground"
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <span className="text-xs text-muted-foreground">{tier.cadence}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight">{tier.name}</h3>
                      <p className="mt-2 text-3xl font-bold tracking-tight">
                        {currency === "usd" ? tier.priceUsd : tier.priceInr}
                      </p>
                      <p className="mt-2.5 text-[0.92rem] text-soft">{tier.summary}</p>
                    </div>

                    <ul className="space-y-2.5 text-[0.88rem] text-soft">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-1 size-4 shrink-0 text-mint" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      onClick={() => {
                        setSelectedService(tier.serviceValue);
                        setGoalText(`Interested in ${tier.name} (${currency === "usd" ? tier.priceUsd : tier.priceInr}): `);
                      }}
                      className={`btn mt-auto w-full ${tier.featured ? "btn-white" : "btn-soft"}`}
                    >
                      {tier.cta} <ArrowRight className="size-4" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About + stack */}
        <section id="about" className="scroll-mt-16 border-y border-border bg-foreground/[0.015] py-24">
          <div className="wrap">
            <Reveal className="grid gap-10 md:grid-cols-[0.82fr_1.18fr]">
              <div>
                <span className="eyebrow">{about.eyebrow}</span>
                <h2 className="h2">
                  {about.titleLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </h2>
              </div>
              <div>
                {about.paragraphs.map((p) => (
                  <p key={p} className="mb-4 text-[0.98rem] text-soft">
                    {p}
                  </p>
                ))}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {about.chips.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-[10px] border border-border bg-card px-3.5 py-2 text-[0.8rem] font-semibold"
                    >
                      <Check className="size-3.5 text-mint" /> {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-20">
              <span className="eyebrow">{stackIntro.eyebrow}</span>
              <h2 className="h2">{stackIntro.title}</h2>
            </Reveal>
            <div className="mt-8 border-t border-border">
              {stack.map((g, i) => (
                <Reveal key={g.group} delay={i * 70}>
                  <div className="group grid items-baseline gap-2 border-b border-border py-5 transition-colors hover:bg-foreground/[0.03] sm:grid-cols-[220px_1fr] sm:gap-6 sm:px-3">
                    <strong className="text-[0.94rem] transition-colors group-hover:text-primary">{g.group}</strong>
                    <span className="text-[0.93rem] text-soft">{g.items.join(", ")}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 py-24">
          <div className="wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <span className="eyebrow">{faqIntro.eyebrow}</span>
              <h2 className="h2 mb-2.5">{faqIntro.title}</h2>
              <p className="text-soft">{faqIntro.body}</p>
            </Reveal>
            <Reveal delay={120} className="flex flex-col gap-3">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={f.q}
                    className={`rounded-2xl border bg-card transition-colors ${open ? "border-primary/40" : "border-border"}`}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[0.96rem] font-semibold"
                    >
                      {f.q}
                      <Plus
                        className={`size-4 shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                      />
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-out"
                      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-[0.93rem] text-soft">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-border bg-foreground/[0.015] py-24">
          <div className="orb orb-a" aria-hidden="true" />
          <div className="orb orb-b" aria-hidden="true" />
          <div className="wrap relative">
            <Reveal>
              <div
                className="relative grid gap-10 overflow-hidden rounded-[26px] border border-input bg-elevated p-7 sm:p-10 lg:grid-cols-2"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <div>
                  <span className="eyebrow">{contact.eyebrow}</span>
                  <h2 className="h2">{contact.title}</h2>
                  <p className="mt-3 max-w-[42ch] text-soft">{contact.body}</p>
                  <ul className="mt-7 space-y-3 text-[0.92rem] text-soft">
                    {(
                      [
                        [site.email, `mailto:${site.email}`],
                        [`${site.phone} (WhatsApp)`, site.whatsapp],
                        [`${site.phone} (Call)`, site.phoneHref],
                        [site.linkedinLabel, site.linkedin],
                        [site.githubPersonalLabel, site.githubPersonal],
                      ] as const
                    ).map(([label, href]) => (
                      <li key={href}>
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 break-all transition-colors hover:text-foreground"
                        >
                          <ArrowRight className="size-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                          {label}
                        </a>
                      </li>
                    ))}
                    <li className="flex items-center gap-2">
                      <i className="pulse-dot mx-[3px]" /> {site.location}
                    </li>
                  </ul>
                </div>

                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5 text-[0.82rem] font-semibold text-soft">
                    Your name
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      placeholder="Jane Doe"
                      className="field-input"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-[0.82rem] font-semibold text-soft">
                    Your email
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={200}
                      placeholder="jane@company.com"
                      className="field-input"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-[0.82rem] font-semibold text-soft">
                    What do you need?
                    <select
                      name="service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="field-input"
                    >
                      {services.map((s) => (
                        <option key={s.title} value={s.title} className="bg-card">
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5 text-[0.82rem] font-semibold text-soft">
                    Tell us about the bottleneck
                    <textarea
                      name="goal"
                      rows={4}
                      required
                      maxLength={1500}
                      value={goalText}
                      onChange={(e) => setGoalText(e.target.value)}
                      placeholder={contact.goalPlaceholder}
                      className="field-input resize-y"
                    />
                  </label>
                  <button type="submit" className="btn btn-lavender">
                    {contact.submit} <ArrowRight className="size-4" />
                  </button>
                  <p className="min-h-5 text-sm text-mint" aria-live="polite">
                    {sent ? contact.status : ""}
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="wrap flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            {site.name} • {site.founder}
          </span>
          <div className="flex gap-6">
            <a className="hover:text-foreground" href={site.githubOrg} target="_blank" rel="noreferrer">
              Org
            </a>
            <a className="hover:text-foreground" href={site.githubPersonal} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="hover:text-foreground" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <span>{site.footerNote}</span>
        </div>
      </footer>

      {modal?.details && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
          className="fixed inset-0 z-[300] grid place-items-center bg-background/80 p-5 backdrop-blur-md"
        >
          <div className="modal-in relative w-full max-w-xl rounded-[26px] border border-input bg-elevated p-7 sm:p-9">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-input bg-foreground/5 hover:bg-foreground/10"
            >
              <X className="size-4" />
            </button>
            <span className="eyebrow">{modal.kicker}</span>
            <h3 id="modalTitle" className="text-2xl font-bold tracking-tight">
              {modal.details.title}
            </h3>
            <p className="mt-2 text-soft">{modal.details.summary}</p>
            <ul className="my-6 space-y-3">
              {modal.details.bullets.map((b, i) => (
                <li key={b} className="pop-in flex gap-2.5 text-[0.93rem]" style={cssVar(`${0.15 + i * 0.1}s`)}>
                  <Check className="mt-1 size-4 shrink-0 text-mint" /> {b}
                </li>
              ))}
            </ul>
            {modal.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-white btn-sm">
                View {l.label} <ArrowUpRight className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SystemCopy({ s }: { s: System }) {
  return (
    <div className="flex flex-col gap-3.5">
      <span className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{s.kicker}</span>
      <h3 className="text-2xl font-bold tracking-tight">{s.name}</h3>
      <p className="text-[0.93rem] text-soft">
        <strong className="text-foreground">Problem:</strong> {s.problem}
      </p>
      <p className="text-[0.93rem] text-soft">
        <strong className="text-foreground">Solution:</strong> {s.solution}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {s.stack.map((t) => (
          <span
            key={t}
            className="rounded-[7px] border border-border bg-foreground/[0.045] px-2.5 py-0.5 text-xs font-medium text-soft"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Proof({ text, tone }: { text: string; tone: "mint" | "lavender" }) {
  const c = tone === "mint" ? "border-mint/30 bg-mint/10 text-mint" : "border-primary/30 bg-primary/10 text-primary";
  return (
    <div className={`rounded-[14px] border px-4 py-3.5 ${c}`}>
      <span className="mb-1 block text-[0.7rem] font-bold uppercase tracking-[0.08em]">Verified proof</span>
      <p className="text-[0.87rem] font-medium text-foreground">{text}</p>
    </div>
  );
}
