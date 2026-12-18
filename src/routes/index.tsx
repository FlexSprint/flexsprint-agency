import { createFileRoute } from "@tanstack/react-router";
import {
  Children,
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { SceneBackdrop } from "@/components/SceneBackdrop";
import { sceneState } from "@/lib/scene-state";
import {
  site,
  siteUrl,
  heroFacts,
  heroChips,
  strip,
  techLabel,
  tech,
  servicesIntro,
  services,
  processIntro,
  process,
  workIntro,
  systems,
  demoNote,
  whyIntro,
  why,
  pricingIntro,
  pricingTiers,
  about,
  stack,
  faqIntro,
  faqs,
  contact,
  carePlan,
  included,
  formEndpoint,
  privacy,
  type IconName,
  type System,
} from "@/lib/site-content";

const title = "FlexSprint — AI Automation & Web Development Agency";
const description =
  "FlexSprint builds AI automations, live dashboards and custom web apps that save your team hours every week, delivered at a fixed price.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { property: "og:image", content: `${siteUrl}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "FlexSprint, AI automation and web development agency" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${siteUrl}/og-image.png` },
    ],
  }),
  component: Index,
});

/* ---------- small building blocks ---------- */

const iconPaths: Record<IconName, ReactNode> = {
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 5-6" />
    </>
  ),
  code: <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />,
  chat: <path d="M4 5h16v11H8l-4 4z" />,
};
const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    {iconPaths[name]}
  </svg>
);
const Check = ({ w = 2.2 }: { w?: number }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const ArrowRight = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
const ArrowUpRight = () => (
  <svg
    viewBox="0 0 16 16"
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M4 12 12 4M6 4h6v6" />
  </svg>
);
const Logo = ({ id }: { id: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7b6bff" />
        <stop offset="1" stopColor="#4d4dff" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill={`url(#${id})`} />
    <path d="M10 23V9h12M10 16h9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

/** Heading whose words rise out of a mask when scrolled into view; `accent` words are muted. */
function Split({ text, accent }: { text: string; accent?: string }) {
  const words = (s: string, offset: number) =>
    s.split(" ").map((w, i) => (
      <Fragment key={`${offset}-${i}`}>
        <span className="m">
          <span className="w2" style={{ transitionDelay: `${(offset + i) * 0.06}s` }}>
            {w}
          </span>
        </span>{" "}
      </Fragment>
    ));
  const first = text.split(" ").length;
  return (
    <h2 className="split">
      {words(text, 0)}
      {accent && <em>{words(accent, first)}</em>}
    </h2>
  );
}

function SectionHead({
  eyebrow,
  title,
  accent,
  body,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body?: string;
}) {
  return (
    <div className="sh">
      <div>
        <span className="kick">{eyebrow}</span>
        <Split text={title} accent={accent} />
      </div>
      {body && <p className="lede rv">{body}</p>}
    </div>
  );
}

function Viz({ kind }: { kind: System["viz"] }) {
  if (kind === "leads")
    return (
      <div className="lv">
        {strip.leads.rows.map((r, j) => (
          <div className="lr" key={r.initials} style={{ animationDelay: `${j * 1.2}s` }}>
            <span className="av">{r.initials}</span>
            {r.text}
            <em>{r.status}</em>
          </div>
        ))}
      </div>
    );
  if (kind === "chart")
    return (
      <div className="bv">
        {[42, 58, 50, 70, 64, 82, 76, 96].map((h, j) => (
          <i key={j} style={{ height: `${h}%`, animationDelay: `${j * 0.12}s` }} />
        ))}
      </div>
    );
  return (
    <div className="cvv">
      <div className="cq">{strip.chat.question}</div>
      <div className="ct">
        <i />
        <i />
        <i />
      </div>
      <div className="ca">
        {strip.chat.answer} <span>{strip.chat.cite}</span>
      </div>
    </div>
  );
}

/** A normal grid on larger screens; on phones a swipeable row with tappable dots. */
function Rail({
  className,
  id,
  label,
  children,
}: {
  className: string;
  id?: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = () => Array.from(ref.current?.children ?? []) as HTMLElement[];
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
    const dist = items().map((c) => {
      const b = c.getBoundingClientRect();
      return Math.abs(b.left + b.width / 2 - mid);
    });
    setActive(dist.indexOf(Math.min(...dist)));
  };
  const go = (i: number) => {
    const el = ref.current;
    const c = items()[i];
    if (!el || !c) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const by =
      c.getBoundingClientRect().left -
      el.getBoundingClientRect().left -
      (el.clientWidth - c.offsetWidth) / 2;
    el.scrollBy({ left: by, behavior: still ? "auto" : "smooth" });
  };
  return (
    <>
      <div className={`rail ${className}`} id={id} ref={ref} onScroll={onScroll}>
        {children}
      </div>
      <div className="dots" role="group" aria-label={label}>
        {Array.from({ length: Children.count(children) }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${i + 1} of ${Children.count(children)}`}
            aria-current={active === i}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </>
  );
}

const navLinks = [
  ["#services", "Services"],
  ["#process", "How it works"],
  ["#work", "Work"],
  ["#why", "Why us"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
] as const;

/* ---------- page ---------- */

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [inr, setInr] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "fallback" | "error">(
    "idle",
  );
  const [brief, setBrief] = useState({ wa: site.whatsapp, mail: `mailto:${site.email}` });
  const [activeNav, setActiveNav] = useState("");
  const [navHidden, setNavHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [barOn, setBarOn] = useState(false);

  // Phone menu: close on Escape or a tap outside it.
  useEffect(() => {
    if (!menuOpen) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const tap = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest?.("nav.top")) setMenuOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", tap);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", tap);
    };
  }, [menuOpen]);

  // Intro loader.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      setPct(100);
      setReady(true);
      return;
    }
    // Timed by the clock, not by step count, so a busy phone does not stretch it.
    const t0 = performance.now();
    let t = 0;
    const step = () => {
      const p = Math.min(100, ((performance.now() - t0) / 350) * 100);
      setPct(p);
      if (p < 100) t = window.setTimeout(step, 26);
      else setReady(true);
    };
    step();
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.body.classList.add("ready");
    sceneState.ready = true;
    return () => {
      document.body.classList.remove("ready");
      sceneState.ready = false;
    };
  }, [ready]);

  // Scroll reveals, counters, cursor, magnetic buttons and the scroll engine.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const $$ = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches && !still;
    const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
    const offs: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(
      k: K,
      f: (e: WindowEventMap[K]) => void,
      o?: AddEventListenerOptions,
    ) => {
      window.addEventListener(k, f, o);
      offs.push(() => window.removeEventListener(k, f));
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rv,.split").forEach((n) => io.observe(n));

    // Work cards: reveal, count the headline figure up, glow under the pointer.
    const wio = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (!en.isIntersecting) return;
          const c = en.target as HTMLElement;
          wio.unobserve(c);
          c.classList.add("in");
          const vb = c.querySelector<HTMLElement>(".vb");
          const src = vb?.dataset["big"] ?? "";
          if (!vb || still || !/\d/.test(src)) return;
          const t0 = performance.now();
          const tick = (t: number) => {
            const k = Math.min((t - t0) / 1600, 1),
              e = 1 - (1 - k) ** 4;
            vb.textContent = src.replace(/[\d,.]+/g, (m) => {
              const v = parseFloat(m.replace(/,/g, "")),
                d = (m.split(".")[1] ?? "").length;
              return (v * e).toLocaleString("en-US", {
                minimumFractionDigits: d,
                maximumFractionDigits: d,
              });
            });
            if (k < 1) requestAnimationFrame(tick);
            else vb.textContent = src;
          };
          requestAnimationFrame(tick);
        }),
      { threshold: 0.25 },
    );
    $$(".case.wk").forEach((c) => {
      wio.observe(c);
      const f = (e: PointerEvent) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--gx", `${e.clientX - r.left}px`);
        c.style.setProperty("--gy", `${e.clientY - r.top}px`);
      };
      c.addEventListener("pointermove", f);
      offs.push(() => c.removeEventListener("pointermove", f));
    });

    if (fine) {
      const ring = el.querySelector<HTMLElement>("#ring")!,
        dot = el.querySelector<HTMLElement>("#dotc")!;
      let cx = window.innerWidth / 2,
        cy = window.innerHeight / 2,
        rx = cx,
        ry = cy,
        raf = 0;
      on(
        "pointermove",
        (e) => {
          cx = e.clientX;
          cy = e.clientY;
          ring.style.opacity = dot.style.opacity = "1";
          dot.style.transform = `translate(${cx}px,${cy}px)`;
          const t = e.target as Element | null;
          ring.classList.toggle("big", !!t?.closest?.("a,button"));
          const svc = t?.closest?.<HTMLElement>(".svc");
          if (svc) {
            const r = svc.getBoundingClientRect();
            svc.style.setProperty("--x", `${e.clientX - r.left}px`);
            svc.style.setProperty("--y", `${e.clientY - r.top}px`);
          }
        },
        { passive: true },
      );
      const follow = () => {
        rx += (cx - rx) * 0.16;
        ry += (cy - ry) * 0.16;
        ring.style.transform = `translate(${rx}px,${ry}px)`;
        raf = requestAnimationFrame(follow);
      };
      follow();
      offs.push(() => cancelAnimationFrame(raf));
      $$(".mag").forEach((b) => {
        const mv = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        };
        const lv = () => (b.style.transform = "");
        b.addEventListener("pointermove", mv);
        b.addEventListener("pointerleave", lv);
        offs.push(() => {
          b.removeEventListener("pointermove", mv);
          b.removeEventListener("pointerleave", lv);
        });
      });
    }

    const prog = el.querySelector<HTMLElement>("#prog")!;
    const procEl = el.querySelector<HTMLElement>("#proc")!;
    const strip = el.querySelector<HTMLElement>("#strip");
    const steps = $$(".ps");
    const shots = $$(".shot");
    const secs = $$("[data-s]");
    const contactEl = el.querySelector<HTMLElement>("#contact")!;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY,
        h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      if (y > lastY + 2 && y > 400) setNavHidden(true);
      else if (y < lastY - 2) setNavHidden(false);
      lastY = y;
      setBarOn(
        y > window.innerHeight * 0.8 &&
          contactEl.getBoundingClientRect().top > window.innerHeight * 0.75,
      );
      const pr = procEl.getBoundingClientRect(),
        pp = clamp((window.innerHeight * 0.8 - pr.top) / (window.innerHeight * 0.5));
      procEl.style.setProperty("--p", String(pp));
      steps.forEach((s, i) => s.classList.toggle("lit", pp >= i / 3 - 0.02));
      if (strip) {
        const k = clamp(
          (window.innerHeight - strip.getBoundingClientRect().top) / (window.innerHeight * 0.8),
        );
        shots.forEach((s, i) => {
          s.style.setProperty("--rx", `${24 * (1 - k)}deg`);
          s.style.setProperty("--ty", `${i === 1 ? 0 : 40 * (1 - k)}px`);
        });
      }
      const mid = window.innerHeight / 2;
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          sceneState.name = s.dataset["s"] ?? "hero";
          setActiveNav(`#${s.id}`);
          break;
        }
      }
    };
    on("scroll", onScroll, { passive: true });
    on("resize", onScroll);
    onScroll();

    return () => {
      io.disconnect();
      wio.disconnect();
      offs.forEach((f) => f());
    };
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("company_website")) return; // honeypot: bots fill hidden fields

    const lead = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      service: get("service"),
      goal: get("goal"),
    };
    const text = `Hi FlexSprint, I'd like a free 15-minute audit.\n\nName: ${lead.name}\nEmail: ${lead.email}${lead.phone ? `\nPhone/WhatsApp: ${lead.phone}` : ""}\nService: ${lead.service}\n\nWhat slows us down:\n${lead.goal || "-"}`;
    const waBase = site.whatsapp.split("?")[0];
    setBrief({
      wa: `${waBase}?text=${encodeURIComponent(text)}`,
      mail: `mailto:${site.email}?subject=${encodeURIComponent(`[FlexSprint Audit] ${lead.service} - ${lead.name}`)}&body=${encodeURIComponent(text)}`,
    });

    if (!formEndpoint) {
      setFormState("fallback");
      return;
    }

    setFormState("sending");
    const isLeadPulse = formEndpoint.includes("/api/public/leads");
    const payload = isLeadPulse
      ? {
          name: lead.name,
          email: lead.email,
          phone: lead.phone || "not given",
          message: `[${lead.service}] ${lead.goal}`.slice(0, 5000),
          source: "flexsprint-site",
        }
      : { ...lead, _subject: `FlexSprint audit request: ${lead.service} - ${lead.name}` };
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      // 409 from LeadPulse means this person already has an open request: still a success.
      if (res.ok || (isLeadPulse && res.status === 409)) {
        setFormState("sent");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const letters = "FLEXSPRINT".split("");

  return (
    <div className="fs" ref={root}>
      <div className="load" aria-hidden="true">
        <span>{Math.round(pct)}%</span>
        <b>FLEXSPRINT.</b>
        <i style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <div className="beams" aria-hidden="true" />
      <div className="beam2" aria-hidden="true" />
      <SceneBackdrop />
      <div className="vign" aria-hidden="true" />
      <div className="prog" id="prog" aria-hidden="true" />
      <div className="ring" id="ring" aria-hidden="true" />
      <div className="dotc" id="dotc" aria-hidden="true" />

      <nav
        className={`top glass${navHidden && !menuOpen ? " hide" : ""}${menuOpen ? " open" : ""}`}
        aria-label="Main"
      >
        <a className="logo" href="#top">
          <Logo id="lg1" />
          {site.name}
        </a>
        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i />
          <i />
        </button>
        <ul id="menu">
          {navLinks.map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                className={activeNav === href ? "on" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn pri mag" href="#contact">
          Free audit
        </a>
      </nav>

      <main>
        <header className="hero" id="top" data-s="hero">
          <div className="gridbg" aria-hidden="true" />
          <span className="pill glass hup" style={{ transitionDelay: "0.25s" }}>
            <i className="ping" />
            {site.descriptor}
          </span>
          <h1 className="word" aria-label={site.name}>
            {letters.map((c, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`ch${ready ? " in" : ""}`}
                style={{ transitionDelay: `${0.1 + i * 0.03}s` }}
              >
                {c}
              </span>
            ))}
            <span
              aria-hidden="true"
              className={`ch dotp${ready ? " in" : ""}`}
              style={{ transitionDelay: "0.4s" }}
            >
              .
            </span>
          </h1>
          <div className="orb" id="orb" aria-hidden="true" />
          <div className="hrow">
            <div className="hl hup" style={{ transitionDelay: "0.2s" }}>
              <div className="sys">
                {heroChips.map((n) => (
                  <span className="ic" key={n}>
                    <Icon name={n} />
                  </span>
                ))}
                <b>{site.liveSystemsLabel}</b>
              </div>
              <p className="tag">
                <strong>{site.heroLead}</strong> {site.heroSub}
              </p>
              <div className="cta">
                <a className="btn pri mag" href="#contact">
                  Book a free 15-min audit <ArrowRight />
                </a>
                <a className="btn gh mag glass" href="#services">
                  View services
                </a>
              </div>
            </div>
            <div className="hr hup" style={{ transitionDelay: "0.3s" }}>
              <ul className="mini">
                {heroFacts.map((f) => (
                  <li key={f.label}>
                    {f.label}
                    <b>{f.value}</b>
                  </li>
                ))}
              </ul>
              <a className="round mag" href="#process" aria-label="See how it works">
                <svg className="rt" viewBox="0 0 120 120" aria-hidden="true">
                  <defs>
                    <path id="cp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
                  </defs>
                  <text>
                    <textPath href="#cp">SEE HOW IT WORKS · SEE HOW IT WORKS ·</textPath>
                  </text>
                </svg>
                <span className="play">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </header>

        <section id="stats" data-s="stats" className="stripsec">
          <div className="wrap">
            <Rail className="strip" id="strip" label="Product screens">
              <div className="shot glass">
                <div className="sb">
                  <i />
                  <i />
                  <i />
                  <span>{strip.leads.title}</span>
                </div>
                <div className="kp">
                  {strip.leads.kpis.map((k) => (
                    <div key={k.label}>
                      <small>{k.label}</small>
                      <b>{k.value}</b>
                    </div>
                  ))}
                </div>
                {strip.leads.rows.map((r) => (
                  <div className="rowx" key={r.initials}>
                    <span className="av">{r.initials}</span>
                    {r.text}
                    <em className={r.ok ? "ok" : undefined}>{r.status}</em>
                  </div>
                ))}
                <p className="cap">
                  <b>{strip.leads.capTitle}</b> {strip.leads.cap}
                </p>
              </div>
              <div className="shot glass mid">
                <div className="sb">
                  <i />
                  <i />
                  <i />
                  <span>{strip.chart.title}</span>
                </div>
                <div className="bigv">{strip.chart.value}</div>
                <small className="mut">{strip.chart.note}</small>
                <div className="bars sm">
                  {strip.chart.bars.map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <p className="cap">
                  <b>{strip.chart.capTitle}</b> {strip.chart.cap}
                </p>
              </div>
              <div className="shot glass">
                <div className="sb">
                  <i />
                  <i />
                  <i />
                  <span>{strip.chat.title}</span>
                </div>
                <div className="msg q in2">{strip.chat.question}</div>
                <div className="msg a in2">
                  {strip.chat.answer}
                  <div className="cites">
                    <span>{strip.chat.cite}</span>
                  </div>
                </div>
                <p className="cap">
                  <b>{strip.chat.capTitle}</b> {strip.chat.cap}
                </p>
              </div>
            </Rail>
            <p className="mut foot-note">{strip.footnote}</p>
            <p className="techl">{techLabel}</p>
            <div className="marq" aria-hidden="true">
              <div className="mt">
                {[...tech, ...tech].map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="services" data-s="services">
          <div className="wrap">
            <SectionHead {...servicesIntro} />
            <Rail className="svcg" label="Services">
              {services.map((s) => (
                <article className="svc glass rv" key={s.title}>
                  <div className="sv-top">
                    <span className="ic">
                      <Icon name={s.icon} />
                    </span>
                    <span className="sv-k">{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="hook">{s.hook}</p>
                  <p>{s.body}</p>
                  <h4>What you get</h4>
                  <ul>
                    {s.gets.map((g) => (
                      <li key={g}>
                        <Check />
                        {g}
                      </li>
                    ))}
                  </ul>
                  <div className="sv-f">
                    <span>Best for: {s.bestFor}</span>
                    <a className="sv-l" href="#contact">
                      Get a quote <ArrowUpRight />
                    </a>
                  </div>
                </article>
              ))}
            </Rail>
          </div>
        </section>

        <section className="band" id="process" data-s="process">
          <div className="wrap">
            <div className="center">
              <span className="kick">{processIntro.eyebrow}</span>
              <Split text={processIntro.title} accent={processIntro.accent} />
            </div>
            <div className="proc" id="proc">
              {process.map((p, i) => (
                <div className="ps rv" key={p.title} style={{ transitionDelay: `${i * 0.12}s` }}>
                  <div className="o glass">{i + 1}</div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="work" data-s="work">
          <div className="wrap">
            <SectionHead {...workIntro} />
            <Rail className="stack" label="Projects">
              {systems.map((s, i) => (
                <article className={`case glass wk ${i % 2 ? "fr" : "fl"}`} key={s.name}>
                  <div>
                    <span className="k">{s.kicker}</span>
                    <h3>{s.name}</h3>
                    <p>
                      <b>Problem.</b> {s.problem}
                    </p>
                    <p>
                      <b>Solution.</b> {s.solution}
                    </p>
                    {s.stack.length > 0 && (
                      <div className="tags">
                        {s.stack.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="side">
                    <div className="cv">
                      <Viz kind={s.viz} />
                    </div>
                    <div>
                      <div className="vb" data-big={s.big}>
                        {s.big}
                      </div>
                      <div className="mut">{s.bigLabel}</div>
                    </div>
                    {s.checks.map((c) => (
                      <div className="v" key={c}>
                        <Check />
                        {c}
                      </div>
                    ))}
                    <div className="links">
                      {s.links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                          <ArrowUpRight />
                        </a>
                      ))}
                    </div>
                    <p className="mut dnote">{demoNote}</p>
                  </div>
                </article>
              ))}
            </Rail>
          </div>
        </section>

        <section className="band" id="why" data-s="process">
          <div className="wrap">
            <SectionHead {...whyIntro} />
            <div className="cmp rv">
              <div className="cmp-h">
                <span />
                <span>Typical agency</span>
                <span className="us">FlexSprint</span>
              </div>
              {why.map((r) => (
                <div className="cmp-r" key={r.topic}>
                  <b>{r.topic}</b>
                  <span className="them">
                    <Cross />
                    {r.them}
                  </span>
                  <span className="us">
                    <Check w={2.4} />
                    {r.us}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="pricing" data-s="pricing">
          <div className="wrap">
            <div className="ph">
              <div>
                <span className="kick">{pricingIntro.eyebrow}</span>
                <Split text={pricingIntro.title} accent={pricingIntro.accent} />
                <p className="lede rv">{pricingIntro.body}</p>
              </div>
              {/* State lives in data-cur: changing className would drop the "in" class the reveal adds. */}
              <div className="ccy glass rv" data-cur={inr ? "inr" : "usd"}>
                <span className="k" />
                <button type="button" aria-pressed={!inr} onClick={() => setInr(false)}>
                  USD
                </button>
                <button type="button" aria-pressed={inr} onClick={() => setInr(true)}>
                  INR
                </button>
              </div>
            </div>
            <div className="pgrid">
              <aside className="pside">
                <div className="inc glass rv">
                  <h4>Every plan includes</h4>
                  <ul>
                    {included.map((x) => (
                      <li key={x}>
                        <Check />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="care glass rv">
                  <span className="badge">{carePlan.badge}</span>
                  <h3>{carePlan.name}</h3>
                  <div className="cp">
                    <b>{inr ? carePlan.priceInr : carePlan.priceUsd}</b>
                    <span>/ month</span>
                  </div>
                  <p>{carePlan.body}</p>
                  <a className="btn gh" href="#contact">
                    {carePlan.cta}
                  </a>
                </div>
              </aside>
              <div className="pmain">
                <Rail className="tiers" label="Pricing plans">
                  {pricingTiers.map((t, i) => (
                    <article
                      className={`tier glass rv${t.featured ? " feat" : ""}`}
                      key={t.name}
                      style={{ transitionDelay: `${i * 0.1}s` }}
                    >
                      <div className="t-head">
                        <span className="badge">{t.badge}</span>
                        <h3>{t.name}</h3>
                        <div className="mut">{t.cadence}</div>
                      </div>
                      <div className={`t-price${t.priceUsd.startsWith("From") ? "" : " q"}`}>
                        <div className="price" key={inr ? "inr" : "usd"}>
                          {inr ? t.priceInr : t.priceUsd}
                        </div>
                        <span className="once">
                          {t.priceUsd.startsWith("From")
                            ? "one-time, fixed price"
                            : "scoped after your audit"}
                        </span>
                      </div>
                      <ul>
                        {t.features.map((f) => (
                          <li key={f}>
                            <Check />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <a className={`btn${t.featured ? "" : " gh"}`} href="#contact">
                        {t.cta}
                      </a>
                    </article>
                  ))}
                </Rail>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="about" data-s="about">
          <div className="wrap about">
            <div>
              <span className="kick">{about.eyebrow}</span>
              <Split text={about.title} accent={about.accent} />
              <p className="quote rv">{about.quote}</p>
            </div>
            <div className="glass rv">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              {stack.map((s) => (
                <div className="sg" key={s.group}>
                  <b>{s.group}</b>
                  <span>{s.items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="faq" data-s="faq">
          <div className="wrap">
            <div className="center">
              <span className="kick">{faqIntro.eyebrow}</span>
              <Split text={faqIntro.title} accent={faqIntro.accent} />
            </div>
            <div className="faq glass rv">
              {faqs.map((f, i) => (
                <div className={`qa${open === i ? " open" : ""}`} key={f.q}>
                  <button
                    type="button"
                    id={`q${i}`}
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="pl" />
                  </button>
                  <div className="ans">
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="contact" data-s="contact">
          <div className="wrap">
            <div className="cbox glass rv">
              <div>
                <span className="kick">{contact.eyebrow}</span>
                <Split text={contact.title} accent={contact.accent} />
                <p className="lede">{contact.body}</p>
                <a className="btn wa-cta" href={site.whatsapp} target="_blank" rel="noreferrer">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
                  </svg>
                  {site.whatsappLabel}
                </a>
                <p className="wa-note">{site.whatsappNote}</p>
                <div className="direct">
                  <a href={`mailto:${site.email}`}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    {site.email}
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noreferrer">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
                    </svg>
                    WhatsApp · {site.phone}
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noreferrer">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                    </svg>
                    {site.linkedinLabel}
                  </a>
                </div>
              </div>
              <form onSubmit={onSubmit}>
                <div className="two">
                  <label>
                    Name
                    <input id="fn" name="name" required autoComplete="name" maxLength={100} />
                  </label>
                  <label>
                    Work email
                    <input
                      id="fe"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={200}
                    />
                  </label>
                </div>
                <label>
                  WhatsApp or phone (optional)
                  <input
                    id="fp"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={32}
                    placeholder="+1 555 010 0000"
                  />
                </label>
                <input
                  className="hp"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <label>
                  Service
                  <select id="fs" name="service">
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                  </select>
                </label>
                <label>
                  What is slowing your team down?
                  <textarea
                    id="fg"
                    name="goal"
                    placeholder={contact.goalPlaceholder}
                    maxLength={2000}
                  />
                </label>
                <button className="btn pri" type="submit" disabled={formState === "sending"}>
                  {formState === "sending" ? contact.sending : contact.submit} <ArrowRight />
                </button>
                <p className="pnote">
                  {privacy.formNote} <a href="/privacy">{privacy.title}</a>
                </p>
                <p className={`note${formState === "error" ? " err" : ""}`} role="status">
                  {formState === "sent"
                    ? contact.sent
                    : formState === "fallback"
                      ? contact.fallback
                      : formState === "error"
                        ? contact.error
                        : ""}
                </p>
                {(formState === "fallback" || formState === "error") && (
                  <div className="alt">
                    <a className="btn wa-cta" href={brief.wa} target="_blank" rel="noreferrer">
                      Send on WhatsApp
                    </a>
                    <a className="btn gh" href={brief.mail}>
                      Send by email
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <div className={`mbar${barOn && !menuOpen ? " on" : ""}`}>
        <a className="btn pri" href="#contact">
          Book a free audit <ArrowRight />
        </a>
        <a
          className="btn wa"
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
          </svg>
        </a>
      </div>

      <footer data-s="foot">
        <div className="wrap">
          <div className="fcols">
            <div className="fbrand">
              <a className="logo" href="#top">
                <Logo id="lg2" />
                {site.name}
              </a>
              <p>{site.footerNote}</p>
              <a className="btn pri" href="#contact">
                Book a free audit
              </a>
            </div>
            <div>
              <h4>Services</h4>
              {services.map((s) => (
                <a key={s.title} href="#services">
                  {s.title}
                </a>
              ))}
            </div>
            <div>
              <h4>Work</h4>
              {systems.map((s) => (
                <a key={s.name} href={s.links[0]?.href} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              ))}
              <a href={site.githubOrg} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <span>{site.location}</span>
            </div>
          </div>
          <div className="fbig" aria-hidden="true">
            FLEXSPRINT.
          </div>
          <div className="frow">
            <span>© {new Date().getFullYear()} FlexSprint. All rights reserved.</span>
            <a href="/privacy">Privacy</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
