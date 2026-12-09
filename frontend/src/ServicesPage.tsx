import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CapabilityExplorer } from "./VisualExperience";
import "./services-page.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ServiceDivisionItem {
  path: string;
  title: string;
  headline: string;
  text: string;
  icon: LucideIcon;
  tags: string[];
  items: string[];
}

interface ServicesPageProps {
  services: ServiceDivisionItem[];
}

interface PracticeMeta {
  kicker: string;
  artwork: string;
  startingAt: string;
  turnaround: string;
  outcome: string;
}

const PRACTICE_META: PracticeMeta[] = [
  {
    kicker: "01 / WEB & SAAS PLATFORMS",
    artwork: "/assets/projects/quantos-web-terminal.png",
    startingAt: "From ₹1,999",
    turnaround: "24h – 14 days",
    outcome: "Sub-300ms Edge SSR · 100/100 Vitals",
  },
  {
    kicker: "02 / NATIVE & CROSS-PLATFORM",
    artwork: "/assets/projects/aurapay-mobile-app.png",
    startingAt: "From ₹14,999",
    turnaround: "3 – 6 weeks",
    outcome: "Offline SQLite Sync · 60fps iOS/Android",
  },
  {
    kicker: "03 / GROWTH & ATTRIBUTION",
    artwork: "/assets/projects/novacommerce-web-portal.png",
    startingAt: "From ₹7,999",
    turnaround: "Weekly Sprints",
    outcome: "Technical SEO · Server-Side CAPI",
  },
  {
    kicker: "04 / AI AGENTS & AUTOMATION",
    artwork: "/assets/projects/work-pulsemesh-ai.webp",
    startingAt: "Custom Scope",
    turnaround: "2 – 4 weeks",
    outcome: "Private VPC RAG · Approval Gates",
  },
];

const ENGAGEMENT_MODELS = [
  {
    id: "starter",
    stage: "starter",
    code: "01 / FAST LAUNCH",
    title: "Starter Website & Backend Vault",
    priceLabel: "₹1,999 – ₹4,999",
    desc: "Clean 1-page business launches at ₹1,999 or complete custom web applications with saved PostgreSQL contact inbox & WhatsApp message backend at ₹4,999.",
    facts: [
      "Responsive mobile-first build in 24h – 7 days",
      "Real contact database & WhatsApp routing",
      "100% source code handover, zero monthly fees",
    ],
    ctaLabel: "Configure starter scope",
    ctaHref: "/pricing",
  },
  {
    id: "production",
    stage: "production",
    code: "02 / PRODUCTION SYSTEM",
    title: "Custom SaaS, Commerce & Mobile",
    priceLabel: "₹14,999+",
    desc: "End-to-end engineering spanning design systems, TypeScript APIs, cross-platform mobile builds, automated Playwright checks, and Cloudflare edge deployment.",
    facts: [
      "Weekly staging builds with principal review",
      "Unified Figma-to-React token architecture",
      "Auth, payments, analytics & observability",
    ],
    ctaLabel: "Discuss production build",
    ctaHref: "/contact?plan=Production+Platform",
  },
  {
    id: "retainer",
    stage: "retainer",
    code: "03 / EMBEDDED POD",
    title: "Dedicated Squad & Tech Mentorship",
    priceLabel: "Flexible Monthly",
    desc: "Senior frontend, backend, and AI engineers embedded alongside your founders—paired seamlessly with DigentTech Academy coaching and zero-fee project mentorship.",
    facts: [
      "Direct communication with builders—zero middlemen",
      "Architecture audits, CI/CD & security hardening",
      "Includes production handover & team runbooks",
    ],
    ctaLabel: "Meet the principals",
    ctaHref: "/about",
  },
];

const STAGE_FILTERS = [
  { id: "all", label: "All models" },
  { id: "starter", label: "Fast Launch (₹1,999+)" },
  { id: "production", label: "Production Product" },
  { id: "retainer", label: "Embedded Squad" },
];

const DELIVERY_PIPELINE = [
  {
    step: "01",
    timing: "Day 1 – 2",
    title: "Discovery & Blueprint",
    copy: "Clear route architecture, database schema, milestone table, and honest fixed quote before a line ships.",
  },
  {
    step: "02",
    timing: "Week 1",
    title: "Visual & System Tokens",
    copy: "Bespoke interface craft in our studio aesthetic with real copy, WCAG contrast, and live clickable review.",
  },
  {
    step: "03",
    timing: "Week 2 – 4",
    title: "Hardened Engineering",
    copy: "Typed React/Next.js frontends, PostgreSQL APIs, WhatsApp automation, and headless viewport verification.",
  },
  {
    step: "04",
    timing: "Launch",
    title: "Edge Deploy & Handover",
    copy: "Zero-downtime rollout to Cloudflare or AWS with full GitHub repository transfer and documentation.",
  },
];

const LEADERSHIP_TRUST = [
  { name: "Vishu Awasthi", role: "Director", focus: "Principal Architecture & Product Vision" },
  { name: "Japnam Singh", role: "Sub Director", focus: "Full-Stack Delivery & Client Systems" },
  { name: "Saurabh Shukla", role: "Sub Director", focus: "Engineering Quality & Academy Mentorship" },
];

export function ServicesPage({ services }: ServicesPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeSlice, setActiveSlice] = useState(0);
  const [activeStage, setActiveStage] = useState<string>("all");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".svx-hero-anim", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".svx-inspector-shell", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.16,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".svx-reveal", root).forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });

      const bentoCards = gsap.utils.toArray<HTMLElement>(".svx-bento-card", root);
      if (bentoCards.length) {
        gsap.from(bentoCards, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".svx-bento-grid",
            start: "top 88%",
            once: true,
          },
        });
      }

      const pipeWrap = root.querySelector<HTMLElement>(".svx-pipeline-wrap");
      const pipeFill = root.querySelector<HTMLElement>(".svx-pipeline-fill");
      if (pipeWrap && pipeFill) {
        gsap.fromTo(
          pipeFill,
          { scaleX: 0.15 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pipeWrap,
              start: "top 82%",
              end: "bottom 60%",
              scrub: 0.4,
            },
          },
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const currentService = services[activeSlice] ?? services[0];
  const currentMeta = PRACTICE_META[activeSlice] ?? PRACTICE_META[0];
  const CurrentIcon = currentService.icon;

  return (
    <div ref={rootRef} className="svx-page">
      {/* 1. EDITORIAL AGENCY HERO + LIVE PRACTICE INSPECTOR */}
      <section className="svx-hero" id="top">
        <div className="wrap svx-hero-top">
          <div className="svx-kicker svx-hero-anim">
            <span className="svx-kicker-dot" aria-hidden="true" />
            <span>DIGENTTECH PRACTICE DIVISIONS · EST. 2022</span>
            <span className="svx-kicker-badge">₹1,999+ ENTRY</span>
          </div>

          <h1 className="svx-hero-h1 svx-hero-anim">
            Full-stack engineering,
            <br />
            from <em>architecture</em> to scale.
          </h1>

          <div className="svx-hero-subbar svx-hero-anim">
            <div className="svx-hero-copy-col">
              <p className="svx-hero-lead">
                We build clean websites starting at <strong>₹1,999</strong>,
                dynamic apps with custom <strong>backend message vaults</strong>{" "}
                at <strong>₹4,999</strong>, cross-platform mobile software, and
                private AI workflows—led directly by our principals.
              </p>

              <div className="svx-hero-actions">
                <a className="svx-btn-primary" href="/contact">
                  <span>Start Architectural Brief</span>
                  <ArrowUpRight size={17} />
                </a>
                <a className="svx-btn-secondary" href="/pricing">
                  <span>Pricing Matrix</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  className="svx-btn-ghost"
                  href="https://wa.me/919194134646?text=Hi%20DigentTech%2C%20I%20would%20like%20to%20discuss%20a%20service%20project."
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="svx-specs-card" aria-label="Engineering standards">
              <div className="svx-spec-cell">
                <small>CORE STACK</small>
                <strong>Web · Mobile · AI · DB</strong>
              </div>
              <div className="svx-spec-cell">
                <small>SPRINT CADENCE</small>
                <strong>24h Starter · Weekly QA</strong>
              </div>
              <div className="svx-spec-cell">
                <small>IP &amp; OWNERSHIP</small>
                <strong>100% Git Transfer</strong>
              </div>
            </div>
          </div>

          {/* Interactive 12-Col Split Practice Inspector */}
          <div className="svx-inspector-shell">
            <div className="svx-inspector-grid">
              <div
                className="svx-tab-rail"
                role="tablist"
                aria-label="Engineering divisions"
              >
                <div className="svx-rail-header">
                  <span>SELECT DIVISION</span>
                  <span>0{activeSlice + 1} / 0{services.length}</span>
                </div>

                {services.map((svc, index) => {
                  const isActive = activeSlice === index;
                  const Icon = svc.icon;
                  const meta = PRACTICE_META[index] ?? PRACTICE_META[0];
                  return (
                    <button
                      key={svc.path}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={"svx-tab-item " + (isActive ? "is-active" : "")}
                      onClick={() => setActiveSlice(index)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                          e.preventDefault();
                          setActiveSlice((index + 1) % services.length);
                        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          setActiveSlice((index - 1 + services.length) % services.length);
                        }
                      }}
                    >
                      <span className="svx-tab-num">0{index + 1}</span>
                      <span className="svx-tab-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="svx-tab-text">
                        <strong>{svc.title}</strong>
                        <small>{meta.startingAt} · {meta.turnaround}</small>
                      </span>
                      <ArrowRight size={16} className="svx-tab-arrow" />
                    </button>
                  );
                })}

                <a className="svx-backend-shortcut" href="/backend-systems">
                  <div className="svx-backend-shortcut-icon">
                    <Database size={16} />
                  </div>
                  <div>
                    <strong>Backend &amp; Message Vault · ₹4,999</strong>
                    <span>PostgreSQL API + Admin Inbox + WhatsApp Routing</span>
                  </div>
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="svx-inspector-stage" role="tabpanel">
                <div className="svx-stage-media-wrap">
                  <img
                    src={currentMeta.artwork}
                    alt={`${currentService.title} interface showcase`}
                    className="svx-stage-img"
                  />
                  <div className="svx-stage-float-bar">
                    <span>{currentMeta.outcome}</span>
                    <span className="svx-stage-price-pill">
                      {currentMeta.startingAt}
                    </span>
                  </div>
                </div>

                <div className="svx-stage-body">
                  <div className="svx-stage-kicker-row">
                    <span className="svx-stage-kicker">
                      <CurrentIcon size={14} />
                      <span>{currentMeta.kicker}</span>
                    </span>
                    <div className="svx-stage-tags">
                      {currentService.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <h2>{currentService.headline}</h2>
                  <p>{currentService.text}</p>

                  <ul className="svx-stage-checklist">
                    {currentService.items.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="svx-stage-actions">
                    <a className="svx-btn-primary" href={currentService.path}>
                      <span>Explore {currentService.title}</span>
                      <ArrowUpRight size={16} />
                    </a>
                    <a className="svx-btn-secondary" href="/contact">
                      <span>Request Architecture Plan</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIALIZED DIVISIONS BENTO MATRIX */}
      <section className="svx-band" id="divisions">
        <div className="wrap">
          <div className="svx-band-head svx-reveal">
            <div>
              <span className="svx-eyebrow">02 / CORE SERVICE MATRIX</span>
              <h2 className="svx-h2">
                Modular practices designed to ship{" "}
                <em>fast.</em>
              </h2>
            </div>
            <p className="svx-band-lead">
              Every build pairs clean visual systems with strict type-safety,
              measurable web performance, and transparent milestone pricing.
            </p>
          </div>

          <div className="svx-bento-grid">
            {/* Web & SaaS Card (7 cols) */}
            <article className="svx-bento-card svx-span-7 svx-bento-wide">
              <div className="svx-bento-copy">
                <div className="svx-bento-meta-row">
                  <span className="svx-bento-tag">WEB &amp; SAAS SYSTEMS</span>
                  <span className="svx-bento-price">From ₹1,999</span>
                </div>
                <h3>Webstores, SaaS &amp; Enterprise Portals</h3>
                <p>
                  High-converting business websites ready in 24–48 hours or
                  custom multi-tenant React/Next.js architectures engineered for
                  sub-300ms edge delivery.
                </p>
                <ul className="svx-bento-list">
                  <li>
                    <Check size={14} /> Responsive editorial &amp; conversion design
                  </li>
                  <li>
                    <Check size={14} /> Core Web Vitals 100/100 + structured SEO
                  </li>
                  <li>
                    <Check size={14} /> Razorpay / Stripe / CMS integrations
                  </li>
                </ul>
                <a className="svx-card-link" href="/web-development">
                  <span>Explore web engineering</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="svx-bento-visual">
                <img
                  src="/assets/projects/infrapilot-crm-portal.png"
                  alt="InfraPilot web enterprise dashboard built by DigentTech"
                />
              </div>
            </article>

            {/* Featured Cobalt Card: Backend & Message Vault (5 cols) */}
            <article className="svx-bento-card svx-span-5 svx-bento-cobalt">
              <div className="svx-bento-meta-row">
                <span className="svx-cobalt-badge">POPULAR UPGRADE</span>
                <span className="svx-cobalt-price">₹4,999 Complete</span>
              </div>
              <h3>Custom Backend &amp; Message Systems</h3>
              <p>
                Never miss a client enquiry. We deploy a full Node/Express +
                PostgreSQL database, live admin message inbox, and automatic
                WhatsApp + email lead routing—with zero monthly lock-in.
              </p>
              <div className="svx-cobalt-specs">
                <div>
                  <Terminal size={15} />
                  <span>REST / GraphQL API + RBAC Auth</span>
                </div>
                <div>
                  <Database size={15} />
                  <span>PostgreSQL Message Vault &amp; CSV Export</span>
                </div>
                <div>
                  <Zap size={15} />
                  <span>Instant WhatsApp &amp; SMTP Alert Hooks</span>
                </div>
              </div>
              <a className="svx-cobalt-cta" href="/backend-systems">
                <span>View Backend Specs</span>
                <ArrowUpRight size={16} />
              </a>
            </article>

            {/* Mobile Apps Card (4 cols) */}
            <article className="svx-bento-card svx-span-4">
              <div className="svx-bento-mini-media">
                <img
                  src="/assets/projects/aurapay-mobile-app.png"
                  alt="AuraPay mobile experience UI"
                />
              </div>
              <div className="svx-bento-meta-row">
                <span className="svx-bento-tag">MOBILE APPS</span>
                <span className="svx-bento-price">iOS &amp; Android</span>
              </div>
              <h3>Native-Feel Mobile Products</h3>
              <p>
                Smooth 60fps Android &amp; iOS apps with offline SQLite sync,
                biometric vaults, and guided App Store rollout.
              </p>
              <a className="svx-card-link" href="/app-development">
                <span>Explore mobile apps</span>
                <ArrowUpRight size={16} />
              </a>
            </article>

            {/* AI & Growth Card (4 cols) */}
            <article className="svx-bento-card svx-span-4">
              <div className="svx-bento-mini-media">
                <img
                  src="/assets/projects/hrmitra-hrm-portal.png"
                  alt="HrMitra platform & automation interface"
                />
              </div>
              <div className="svx-bento-meta-row">
                <span className="svx-bento-tag">AI &amp; GROWTH</span>
                <span className="svx-bento-price">Agents + CAPI</span>
              </div>
              <h3>AI Workflows &amp; Search Scale</h3>
              <p>
                Private VPC document RAG pipelines paired with technical SEO and
                server-side attribution that compounds real revenue.
              </p>
              <div className="svx-dual-links">
                <a className="svx-card-link" href="/ai-solutions">
                  <span>AI &amp; RAG</span>
                  <ArrowUpRight size={15} />
                </a>
                <a className="svx-card-link" href="/digital-marketing">
                  <span>Marketing</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>

            {/* Code & IP Ownership Guarantee Card (4 cols) */}
            <article className="svx-bento-card svx-span-4 svx-bento-ledger">
              <div className="svx-bento-meta-row">
                <span className="svx-bento-tag">DELIVERY GUARANTEE</span>
                <ShieldCheck size={18} className="svx-shield-icon" />
              </div>
              <h3>Complete Code &amp; IP Ownership</h3>
              <p>
                You own every repository, environment variable, database
                migration, and UI token created in your sprint.
              </p>
              <div className="svx-ownership-rows">
                <div>
                  <span>Git Repository</span>
                  <strong>100% Client Owned</strong>
                </div>
                <div>
                  <span>Vendor Lock-In</span>
                  <strong>Zero proprietary runtime</strong>
                </div>
                <div>
                  <span>Coaching &amp; Support</span>
                  <strong>Free Online Helpdesk</strong>
                </div>
                <div>
                  <span>Post-Launch</span>
                  <strong>Direct Principal Access</strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. ENGAGEMENT MODELS & SCRUBBED DELIVERY PIPELINE */}
      <section className="svx-band svx-band-sand" id="engagement-models">
        <div className="wrap">
          <div className="svx-band-head svx-reveal">
            <div>
              <span className="svx-eyebrow">03 / ENGAGEMENT MODELS</span>
              <h2 className="svx-h2">
                Right-sized teams for every <em>stage.</em>
              </h2>
            </div>

            <div
              className="svx-stage-bar"
              role="group"
              aria-label="Filter engagement models"
            >
              {STAGE_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={
                    "svx-stage-pill " + (activeStage === f.id ? "is-active" : "")
                  }
                  onClick={() => setActiveStage(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="svx-ledger-list">
            {ENGAGEMENT_MODELS.map((model) => {
              const highlighted =
                activeStage === "all" || activeStage === model.stage;
              return (
                <article
                  key={model.id}
                  className={
                    "svx-ledger-card " + (highlighted ? "is-highlighted" : "is-dim")
                  }
                >
                  <div className="svx-ledger-head-col">
                    <div className="svx-ledger-code-row">
                      <span className="svx-ledger-code">{model.code}</span>
                      <span className="svx-ledger-price">{model.priceLabel}</span>
                    </div>
                    <h3>{model.title}</h3>
                  </div>

                  <p className="svx-ledger-desc">{model.desc}</p>

                  <ul className="svx-ledger-facts">
                    {model.facts.map((fact) => (
                      <li key={fact}>
                        <Check size={14} />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>

                  <a className="svx-ledger-btn" href={model.ctaHref}>
                    <span>{model.ctaLabel}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>

          {/* 4-Step Delivery Pipeline */}
          <div className="svx-pipeline-wrap svx-reveal">
            <div className="svx-pipeline-top">
              <span className="svx-eyebrow">HOW WE DELIVER</span>
              <span className="svx-pipe-note">
                Zero handoff delays · Weekly staging URLs
              </span>
            </div>
            <div className="svx-pipeline-track" aria-hidden="true">
              <div className="svx-pipeline-fill" />
            </div>
            <div className="svx-pipeline-grid">
              {DELIVERY_PIPELINE.map((item) => (
                <div key={item.step} className="svx-pipe-step">
                  <div className="svx-pipe-step-head">
                    <span className="svx-pipe-num">{item.step}</span>
                    <span className="svx-pipe-timing">{item.timing}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE CAPABILITY EXPLORER (HARMONIZED LIGHT SURFACE) */}
      <CapabilityExplorer />

      {/* 5. STUDIO LEADERSHIP GUARANTEE + CLOSING BRIEF CTA */}
      <section className="svx-closing-band">
        <div className="wrap">
          <div className="svx-closing-card svx-reveal">
            <div className="svx-closing-grid">
              <div className="svx-closing-left">
                <span className="svx-eyebrow">04 / DIRECT PRINCIPAL OVERSIGHT</span>
                <h2>
                  Ready to scope your next build{" "}
                  <em>together?</em>
                </h2>
                <p>
                  Share your goals, timeline, or design notes. Every architectural
                  call goes straight to our leadership engineering team—no account
                  brokers, no vague estimates.
                </p>

                <div className="svx-leadership-strip">
                  {LEADERSHIP_TRUST.map((leader) => (
                    <div key={leader.name} className="svx-leader-pill">
                      <strong>{leader.name}</strong>
                      <span>
                        {leader.role} · {leader.focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="svx-closing-actions-panel">
                <div className="svx-closing-stat">
                  <Layers size={18} />
                  <div>
                    <strong>Free Architecture Review</strong>
                    <span>Fixed-scope response inside 24 hours</span>
                  </div>
                </div>
                <div className="svx-closing-stat">
                  <Code2 size={18} />
                  <div>
                    <strong>Transparent Tier Entry</strong>
                    <span>Websites ₹1,999 · Backend Vault ₹4,999</span>
                  </div>
                </div>
                <div className="svx-closing-stat">
                  <Sparkles size={18} />
                  <div>
                    <strong>Free Student Mentorship &amp; IT Support</strong>
                    <span>Zero-fee coaching &amp; emergency tech care</span>
                  </div>
                </div>

                <div className="svx-closing-btns">
                  <a className="svx-btn-primary svx-btn-block" href="/contact">
                    <span>Start Architectural Brief</span>
                    <ArrowUpRight size={17} />
                  </a>
                  <div className="svx-closing-sub-btns">
                    <a className="svx-btn-secondary" href="/pricing">
                      <span>View All Plans</span>
                    </a>
                    <a
                      className="svx-btn-secondary"
                      href="https://wa.me/919194134646?text=Hi%20DigentTech%2C%20I%20want%20to%20start%20a%20project."
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>WhatsApp +91-9194134646</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
