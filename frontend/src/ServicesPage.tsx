import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Cpu,
  Database,
  Globe2,
  Layers,
  Minus,
  Plus,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./services-page.css";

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

interface ServiceTabDetail {
  id: string;
  kicker: string;
  label: string;
  sublabel: string;
  priceLead: string;
  priceUnit: string;
  headline: string;
  description: string;
  features: string[];
  delivery: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageBadge: string;
  icon: LucideIcon;
}

const SERVICE_TABS: ServiceTabDetail[] = [
  {
    id: "web",
    kicker: "01 · WEB DEVELOPMENT",
    label: "Web development",
    sublabel: "Next.js, React, SaaS & portals",
    priceLead: "From ₹1,999",
    priceUnit: "/ onwards",
    headline: "Sites that load fast and convert clearly.",
    description:
      "Clean business websites, headless commerce storefronts, and multi-tenant SaaS portals built with strict TypeScript and sub-second edge caching.",
    features: [
      "Responsive editorial & conversion design",
      "Technical SEO & structured schema",
      "Core Web Vitals 98–100/100 tuning",
      "WhatsApp, Razorpay & Stripe ready",
      "Custom CMS & PostgreSQL APIs",
      "Full Git repo & 30-day warranty",
    ],
    delivery: "Typical delivery: 24h – 14 days",
    ctaLabel: "Start a web project",
    ctaHref: "/web-development",
    image: "/assets/projects/work-aethercore-web.webp",
    imageAlt: "Custom web platform dashboard engineered by DigentTech",
    imageBadge: "Sub-300ms Edge SSR · 100/100 Vitals",
    icon: Globe2,
  },
  {
    id: "app",
    kicker: "02 · MOBILE & APP DEVELOPMENT",
    label: "App development",
    sublabel: "iOS, Android & offline sync",
    priceLead: "From ₹14,999",
    priceUnit: "/ onwards",
    headline: "Mobile software teams rely on daily.",
    description:
      "Cross-platform Android and iOS applications engineered with smooth 60fps gestures, offline SQLite synchronization, and hardware biometric security.",
    features: [
      "Unified React Native / Flutter core",
      "Offline-first SQLite sync engine",
      "Face ID & hardware keystore vault",
      "Push alerts & real-time telemetry",
      "Razorpay, UPI & Stripe in-app checkout",
      "App Store & Play Store release",
    ],
    delivery: "Typical delivery: 3 – 6 weeks",
    ctaLabel: "Explore app engineering",
    ctaHref: "/app-development",
    image: "/assets/projects/work-velocepay-mobile.webp",
    imageAlt: "Native-feel mobile banking and enterprise apps by DigentTech",
    imageBadge: "60fps Native Feel · Offline SQLite",
    icon: Smartphone,
  },
  {
    id: "marketing",
    kicker: "03 · DIGITAL MARKETING & SEO",
    label: "Digital marketing",
    sublabel: "SEO, paid ads & server CAPI",
    priceLead: "From ₹7,999",
    priceUnit: "/ sprint",
    headline: "Acquisition grounded in real attribution.",
    description:
      "Programmatic technical SEO, high-converting creative landing sprints, and server-side conversion API tracking engineered to compound ROAS.",
    features: [
      "Search intent & technical SEO audit",
      "Server-side GTM & Meta CAPI sync",
      "High-converting ad landing pages",
      "Google & Meta campaign optimization",
      "GA4 revenue & funnel attribution",
      "Weekly ROAS, CAC & LTV reporting",
    ],
    delivery: "Typical cadence: Weekly sprints",
    ctaLabel: "Explore growth systems",
    ctaHref: "/digital-marketing",
    image: "/assets/projects/work-lumina-commerce.webp",
    imageAlt: "Conversion storefront and attribution growth telemetry",
    imageBadge: "Server-Side CAPI · +64% CVR Lift",
    icon: BarChart3,
  },
  {
    id: "ai",
    kicker: "04 · PRIVATE AI & AUTOMATION",
    label: "Private AI & workflows",
    sublabel: "Agents, RAG & internal ops",
    priceLead: "Custom Quote",
    priceUnit: "/ scoped",
    headline: "Eliminate manual ops with grounded AI.",
    description:
      "Multi-agent pipelines, private VPC document search with verifiable citations, and deterministic ERP automations with human review checkpoints.",
    features: [
      "Workflow audit & ROI feasibility",
      "Hybrid vector RAG over private docs",
      "Schema-enforced JSON guardrails",
      "Human-in-the-loop approval gates",
      "Zero public model data training",
      "Private VPC or Cloudflare deployment",
    ],
    delivery: "Typical delivery: 2 – 4 weeks",
    ctaLabel: "Explore AI workflows",
    ctaHref: "/ai-solutions",
    image: "/assets/projects/work-pulsemesh-ai.webp",
    imageAlt: "Private AI workflow and dispatch orchestration UI",
    imageBadge: "Private VPC RAG · Approval Gates",
    icon: Sparkles,
  },
];

interface BuildCapabilityCard {
  num: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  href: string;
  icon: LucideIcon;
}

const BUILD_CAPABILITIES: BuildCapabilityCard[] = [
  {
    num: "01",
    title: "Websites & web apps",
    description:
      "Marketing sites, custom storefronts, and SaaS portals engineered around sub-second load speeds and clear conversion.",
    tags: ["Custom UI", "SEO ready", "Fast"],
    image: "/assets/projects/quantos-web-terminal.png",
    imageAlt: "QuantOS web platform terminal interface",
    href: "/web-development",
    icon: Globe2,
  },
  {
    num: "02",
    title: "Mobile apps",
    description:
      "Android and iOS apps that stay smooth under field conditions with offline sync, push alerts, and clean UX.",
    tags: ["iOS", "Android", "Offline"],
    image: "/assets/projects/work-medisync-mobile.webp",
    imageAlt: "MediSync mobile telemetry application UI",
    href: "/app-development",
    icon: Smartphone,
  },
  {
    num: "03",
    title: "Backend & APIs",
    description:
      "Custom Node & PostgreSQL backends, contact message vaults, role permissions, and payment webhooks built reliably.",
    tags: ["PostgreSQL", "Payments", "Auth"],
    image: "/assets/projects/work-orbit-crm.webp",
    imageAlt: "Orbit CRM backend architecture dashboard",
    href: "/backend-systems",
    icon: Database,
  },
  {
    num: "04",
    title: "Analytics & dashboards",
    description:
      "Real-time operational consoles, executive KPI views, and automated WhatsApp & email lead routing alerts.",
    tags: ["Tracking", "Alerts", "Live KPIs"],
    image: "/assets/projects/hrmitra-hrm-portal.png",
    imageAlt: "HrMitra workforce analytics portal",
    href: "/work",
    icon: Layers,
  },
  {
    num: "05",
    title: "Digital marketing",
    description:
      "Search engine optimization, conversion landing sprints, and server-side tracking built for measurable revenue lift.",
    tags: ["Meta", "SEO", "Ads"],
    image: "/assets/projects/novacommerce-web-portal.png",
    imageAlt: "NovaCommerce storefront and growth suite",
    href: "/digital-marketing",
    icon: BarChart3,
  },
  {
    num: "06",
    title: "Private AI workflows",
    description:
      "Document assistants, automated customer support triage, and internal workflow agents kept inside your private stack.",
    tags: ["Agents", "Automation", "Private RAG"],
    image: "/assets/projects/work-pulsemesh-ai.webp",
    imageAlt: "PulseMesh AI workflow automation console",
    href: "/ai-solutions",
    icon: Cpu,
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Brief",
    description:
      "We clarify your business goals, user flows, and exact scope upfront with a fixed milestone plan.",
    meta: "1–2 DAYS",
  },
  {
    num: "02",
    title: "Architecture",
    description:
      "We design the interface system, database schema, and API contracts so nothing gets guessed mid-build.",
    meta: "WEEK 1",
  },
  {
    num: "03",
    title: "Build",
    description:
      "Senior engineers ship live staging previews every few days with strict TypeScript and cross-device QA.",
    meta: "WEEKS 2–4",
  },
  {
    num: "04",
    title: "Launch & handover",
    description:
      "Zero-downtime deployment to your cloud edge with complete GitHub source transfer and runbooks.",
    meta: "100% YOURS",
  },
];

const MARQUEE_ITEMS = [
  "Websites",
  "Mobile Apps",
  "Backend & APIs",
  "Digital marketing",
  "Private AI",
  "Dashboards",
  "UI Systems",
];

const PRICING_TIERS = [
  {
    id: "starter",
    name: "Web starter",
    tagline: "A clean, fast website for getting online cleanly.",
    price: "₹1,999",
    unit: "/ onwards",
    featured: false,
    items: [
      "Custom 1-page responsive layout",
      "Direct WhatsApp & call integration",
      "Edge hosting, maps & SEO ready",
      "24–48 hour rapid turnaround",
    ],
    cta: "Choose starter",
    href: "/contact?plan=Starter+Website",
  },
  {
    id: "backend",
    name: "Dynamic + Backend",
    tagline: "Multi-page site with custom DB & lead message vault.",
    price: "₹4,999",
    unit: "/ onwards",
    featured: true,
    badge: "MOST POPULAR",
    items: [
      "Multi-page React & Node/PostgreSQL",
      "Admin lead inbox & message vault",
      "Instant WhatsApp & email lead alerts",
      "Full Git repo & zero monthly lock-in",
    ],
    cta: "Choose backend plan",
    href: "/contact?plan=Dynamic+Backend",
  },
  {
    id: "custom",
    name: "Custom build",
    tagline: "Tailored SaaS, mobile apps & private AI systems.",
    price: "Quoted",
    unit: "",
    isQuoted: true,
    featured: false,
    items: [
      "Web, iOS & Android engineering",
      "Payments, auth & custom workflows",
      "Dedicated senior sprint squad",
      "Bi-weekly live staging builds",
    ],
    cta: "Request a quote",
    href: "/contact?plan=Custom+Architecture",
  },
];

const SERVICE_FAQS = [
  {
    q: "How soon can you start on a new project?",
    a: "Usually within two to three days once scope is clear. Starter websites launch in 24–48 hours, backend platforms in 5–7 days, and full custom mobile or SaaS builds follow weekly staging drops.",
  },
  {
    q: "Are the starting prices really fixed with zero hidden charges?",
    a: "Yes. Every project begins with a written milestone scope and fixed pricing upfront. You receive full source code ownership with zero mandatory monthly maintenance lock-in.",
  },
  {
    q: "Can you work with an existing design or codebase?",
    a: "Yes. We routinely take over partial Figma systems, modernize legacy frontends, or extend existing Node/PostgreSQL and React/Next.js repositories without breaking active users.",
  },
  {
    q: "Where is my data, database, and code hosted?",
    a: "Everything runs inside your own GitHub, Cloudflare, Vercel, or AWS accounts so you retain 100% control over domains, environment secrets, customer inquiries, and analytics.",
  },
  {
    q: "Do you handle post-launch updates, coaching, or support?",
    a: "Every build includes a 30-day post-launch warranty, direct founder/lead engineer access, and optional sprint retainers. Students and founders can also access our free IT support desk.",
  },
];

export function ServicesPage({ services }: ServicesPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reelVideoRef = useRef<HTMLVideoElement>(null);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleReelFullscreen = () => {
    const video = reelVideoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void video.requestFullscreen?.();
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion && reelVideoRef.current) {
      reelVideoRef.current.pause();
    }

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".svx-hero-anim", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".svx-reveal", root).forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      const buildCards = gsap.utils.toArray<HTMLElement>(".svx-build-card", root);
      if (buildCards.length) {
        gsap.from(buildCards, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".svx-build-grid",
            start: "top 90%",
            once: true,
          },
        });
      }
    }, root);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => ctx.revert();
  }, []);

  const activeTab = SERVICE_TABS[activeTabIdx] ?? SERVICE_TABS[0];
  const matchedDivision = services[activeTabIdx];
  const ActiveIcon = activeTab.icon;

  return (
    <div ref={rootRef} className="svx-page">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="svx-hero" id="top">
        <div className="svx-hero-glow" aria-hidden="true" />
        <div className="wrap svx-hero-grid">
          <div className="svx-hero-left">
            <div className="svx-status-pill svx-hero-anim">
              <span className="svx-live-dot" aria-hidden="true" />
              <span>DIGENTTECH · SERVICES · EST. 2022</span>
            </div>

            <h1 className="svx-hero-h1 svx-hero-anim">
              Full-stack engineering, from <em>architecture</em> to scale.
            </h1>

            <p className="svx-hero-lead svx-hero-anim">
              We design, build, and launch clean websites starting at{" "}
              <strong>₹1,999</strong>, dynamic platforms with custom backend
              message vaults at <strong>₹4,999</strong>, mobile software, and
              private AI workflows—led directly by our engineering principals.
            </p>

            <div className="svx-hero-actions svx-hero-anim">
              <a className="svx-btn-dark" href="/contact">
                <span>Start your project</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="svx-btn-light" href="/pricing">
                <span>See pricing</span>
              </a>
            </div>
          </div>

          <div className="svx-hero-right svx-hero-anim">
            <div className="svx-hero-stack">
              <div className="svx-stats-card" aria-label="Studio key metrics">
                <div className="svx-stat-cell">
                  <strong>₹1,999+</strong>
                  <span>Websites live in 24–48h</span>
                </div>
                <div className="svx-stat-cell">
                  <strong>₹4,999</strong>
                  <span>Custom backend + vault</span>
                </div>
                <div className="svx-stat-cell">
                  <strong>100%</strong>
                  <span>Source code ownership</span>
                </div>
              </div>

              <div className="svx-consult-card">
                <div className="svx-consult-copy">
                  <h3>Not sure what you need?</h3>
                  <p>
                    Send us your rough idea or workflow bottleneck—we&apos;ll map
                    the right architecture and fixed scope within 24 hours.
                  </p>
                </div>
                <a
                  href="/contact"
                  className="svx-ring-badge"
                  aria-label="Talk to DigentTech engineering desk"
                >
                  <svg viewBox="0 0 64 64" className="svx-ring-svg" aria-hidden="true">
                    <circle cx="32" cy="32" r="26" className="svx-ring-track" />
                    <circle cx="32" cy="32" r="26" className="svx-ring-fill" />
                  </svg>
                  <span>24h</span>
                </a>
              </div>
            </div>

            <div className="svx-hero-visual-card svx-hero-video-card">
              <video
                ref={reelVideoRef}
                className="svx-hero-video"
                src="/assets/visuals/services-studio-reel.mp4"
                poster="/assets/visuals/services-studio-poster.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                tabIndex={0}
                onClick={toggleReelFullscreen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleReelFullscreen();
                  }
                }}
                aria-label="DigentTech engineering showcase reel — click to expand fullscreen"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SERVICE SELECTOR ("Choose a service, see what it includes.") */}
      <section className="svx-section" id="divisions">
        <div className="wrap">
          <div className="svx-section-head svx-reveal">
            <h2 className="svx-h2">
              Choose a service, <em>see what it includes.</em>
            </h2>
            <p className="svx-head-copy">
              Click any discipline below to inspect real product visuals, typical
              delivery timelines, and concrete engineering deliverables.
            </p>
          </div>

          <div className="svx-chooser-grid svx-reveal">
            <div
              className="svx-chooser-rail"
              role="tablist"
              aria-label="Service divisions"
            >
              {SERVICE_TABS.map((tab, idx) => {
                const isActive = activeTabIdx === idx;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`svx-chooser-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveTabIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        setActiveTabIdx((idx + 1) % SERVICE_TABS.length);
                      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        setActiveTabIdx(
                          (idx - 1 + SERVICE_TABS.length) % SERVICE_TABS.length
                        );
                      }
                    }}
                  >
                    <span className="svx-tab-icon-box" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className="svx-tab-meta">
                      <strong>{tab.label}</strong>
                      <small>{tab.sublabel}</small>
                    </span>
                    <span className="svx-tab-action">
                      {isActive ? "Selected" : "Inspect"}
                    </span>
                  </button>
                );
              })}

              <div className="svx-chooser-studio-card">
                <img
                  src="/assets/visuals/sculpture-light.webp"
                  alt="DigentTech architectural glass brand study"
                />
                <div>
                  <span className="svx-studio-tag">CUSTOM BACKEND VAULT</span>
                  <strong>PostgreSQL Inbox + WhatsApp Routing · ₹4,999</strong>
                  <a href="/backend-systems">
                    Inspect backend specs <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            <div className="svx-detail-panel" role="tabpanel">
              <div className="svx-detail-media">
                <img
                  src={activeTab.image}
                  alt={activeTab.imageAlt}
                  className="svx-detail-img"
                />
                <div className="svx-detail-media-bar">
                  <span className="svx-detail-media-badge">
                    <ActiveIcon size={13} aria-hidden="true" />
                    {activeTab.imageBadge}
                  </span>
                  <div className="svx-detail-media-tags">
                    {(matchedDivision?.tags ?? []).slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="svx-detail-body">
                <span className="svx-detail-kicker">{activeTab.kicker}</span>

                <div className="svx-detail-price-row">
                  <span className="svx-detail-price-serif">
                    {activeTab.priceLead}
                  </span>
                  <span className="svx-detail-price-unit">
                    {activeTab.priceUnit}
                  </span>
                </div>

                <h3>{activeTab.headline}</h3>
                <p className="svx-detail-desc">{activeTab.description}</p>

                <ul className="svx-detail-checklist">
                  {activeTab.features.map((feat) => (
                    <li key={feat}>
                      <span className="svx-check-badge" aria-hidden="true">
                        <Check size={12} strokeWidth={2.6} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="svx-detail-footer">
                  <span className="svx-delivery-note">{activeTab.delivery}</span>
                  <a className="svx-btn-dark" href={activeTab.ctaHref}>
                    <span>{activeTab.ctaLabel}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EVERYTHING WE BUILD (6-CARD GRID WITH PRODUCT VISUALS) */}
      <section className="svx-section svx-section-build" id="capabilities">
        <div className="wrap">
          <div className="svx-section-head svx-reveal">
            <h2 className="svx-h2">
              Everything we <em>build.</em>
            </h2>
            <p className="svx-head-copy">
              From the first wireframe to edge monitoring, every software module
              and growth channel is engineered cleanly under one roof.
            </p>
          </div>

          <div className="svx-build-grid">
            {BUILD_CAPABILITIES.map((card) => {
              const Icon = card.icon;
              return (
                <a key={card.num} href={card.href} className="svx-build-card">
                  <div className="svx-build-top-row">
                    <span className="svx-build-num">{card.num}</span>
                    <span className="svx-build-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <div className="svx-build-thumb">
                    <img src={card.image} alt={card.imageAlt} loading="lazy" />
                    <span className="svx-build-icon-badge" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                  </div>

                  <h3>{card.title}</h3>
                  <p>{card.description}</p>

                  <div className="svx-build-tags">
                    {card.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DARK MIDNIGHT NAVY PROCESS BAND ("How a project moves.") */}
      <section className="svx-process-band" id="process">
        <div className="wrap">
          <div className="svx-section-head svx-section-head-dark svx-reveal">
            <h2 className="svx-h2 svx-h2-dark">
              How a project <em>moves.</em>
            </h2>
            <p className="svx-head-copy svx-head-copy-dark">
              Every engagement follows a clear, predictable rhythm—visible
              milestones, crisp code reviews, and zero handoff friction.
            </p>
          </div>

          <div className="svx-process-grid svx-reveal">
            {PROCESS_STEPS.map((step) => (
              <article key={step.num} className="svx-process-step">
                <div className="svx-process-circle">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="svx-process-meta">{step.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL MARQUEE STRIP */}
      <div className="svx-marquee-band" aria-hidden="true">
        <div className="svx-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="svx-marquee-item">
                <span className="svx-marquee-text">{item}</span>
                <span className="svx-marquee-dot" />
              </span>
            )
          )}
        </div>
      </div>

      {/* 6. CLEAR STARTING PRICES ("Clear starting prices, no hidden fees.") */}
      <section className="svx-section" id="starting-prices">
        <div className="wrap">
          <div className="svx-section-head svx-reveal">
            <h2 className="svx-h2">
              Clear starting prices, <em>no hidden fees.</em>
            </h2>
            <p className="svx-head-copy">
              Every project is quoted in writing before work begins. Pick a
              focused entry tier or request a tailored architecture estimate.
            </p>
          </div>

          <div className="svx-pricing-grid svx-reveal">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`svx-price-card ${tier.featured ? "is-featured" : ""}`}
              >
                {tier.badge && (
                  <span className="svx-popular-pill">{tier.badge}</span>
                )}

                <div className="svx-price-head">
                  <h3>{tier.name}</h3>
                  <p>{tier.tagline}</p>
                </div>

                <div className="svx-price-amount">
                  <span
                    className={`svx-price-value ${tier.isQuoted ? "is-quoted" : ""}`}
                  >
                    {tier.price}
                  </span>
                  {tier.unit && (
                    <span className="svx-price-unit">{tier.unit}</span>
                  )}
                </div>

                <ul className="svx-price-list">
                  {tier.items.map((item) => (
                    <li key={item}>
                      <span className="svx-price-check" aria-hidden="true">
                        <Check size={12} strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.href}
                  className={
                    tier.featured ? "svx-price-btn-light" : "svx-price-btn-outline"
                  }
                >
                  <span>{tier.cta}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION ("Questions, answered.") + STUDIO TEAM PORTRAIT */}
      <section className="svx-section svx-section-faq" id="faq">
        <div className="wrap svx-faq-grid">
          <div className="svx-faq-left svx-reveal">
            <h2 className="svx-h2">
              Questions,
              <br />
              <em>answered.</em>
            </h2>
            <p className="svx-faq-intro">
              Still weighing options or planning a custom integration? Send us a
              quick brief and an architect will reply directly.
            </p>

            <div className="svx-faq-studio-card">
              <img
                src="/assets/visuals/canva-careers-team.jpg"
                alt="DigentTech principal engineers collaborating at the studio"
                loading="lazy"
              />
              <div className="svx-faq-studio-caption">
                <div>
                  <strong>Direct Principal Access</strong>
                  <span>No agency layers · Reply inside 24h</span>
                </div>
                <a href="/contact" aria-label="Start a project conversation">
                  <Code2 size={15} aria-hidden="true" />
                  <span>Ask us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="svx-faq-list svx-reveal">
            {SERVICE_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`svx-faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="svx-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="svx-faq-toggle" aria-hidden="true">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="svx-faq-panel">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. PRE-FOOTER DARK ROUNDED CTA CARD */}
      <section className="svx-closing-cta-wrap">
        <div className="wrap">
          <div className="svx-closing-cta svx-reveal">
            <span className="svx-ring-decor svx-ring-tl" aria-hidden="true" />
            <span className="svx-ring-decor svx-ring-br" aria-hidden="true" />

            <div className="svx-closing-pill">
              <span className="svx-live-dot" aria-hidden="true" />
              <span>FREE ARCHITECTURAL CONSULTATION</span>
            </div>

            <h2>
              Let&apos;s design the <em>right</em> thing,
              <br />
              then build it well.
            </h2>

            <p>
              Tell us what you are building and we&apos;ll send back a clear
              architecture plan, timeline, and honest milestone quote within 24
              hours.
            </p>

            <div className="svx-closing-actions">
              <a className="svx-closing-btn-white" href="/contact">
                <span>Discuss your project with us</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="svx-closing-btn-ghost" href="/pricing">
                <span>Compare plans</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
