import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Database,
  HelpCircle,
  Inbox,
  Lock,
  MessageCircle,
  Minus,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import "./pricing-page.css";

interface PricingPageProps {
  theme?: "dark" | "light";
}

interface PricingTier {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  timeline: string;
  featured?: boolean;
  desc: string;
  features: string[];
  waText: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter-portfolio",
    name: "Starter Portfolio & Small Business",
    badge: "SUPER AFFORDABLE · 24-48H LAUNCH",
    price: "₹1,999",
    period: "One-Time · No Monthly Lock-in",
    timeline: "24 – 48 Hours Delivery",
    desc: "An ultra-fast, modern 1-page website designed for freelancers, local shops, doctors, tutors, and small businesses to build instant Google credibility.",
    features: [
      "Custom 1-Page High-Converting Responsive Layout",
      "Direct Click-to-WhatsApp Chat Button",
      "One-Click Direct Calling Phone Integration",
      "About, Services, Photo Showcase & Social Links",
      "Google Maps Location Embedding & Directions",
      "Sub-300ms Global Edge Loading Speed",
      "1 Year Free Cloudflare Edge Hosting Setup",
      "100% Mobile & Desktop Tested",
    ],
    waText: "Namaste DigentTech! I want to build a ₹1,999 Starter Portfolio / Business Website. Please share the details.",
  },
  {
    id: "dynamic-backend",
    name: "Dynamic Website with Custom Backend",
    badge: "MOST POPULAR · BACKEND & MESSAGES",
    price: "₹4,999",
    period: "Starting · Transparent Quote",
    timeline: "5 – 7 Days Turnaround",
    featured: true,
    desc: "Full custom web development with dedicated backend database, contact form message vault, client admin dashboard to view incoming customer leads, and instant alerts.",
    features: [
      "Multi-Page Dynamic Web Architecture (React 19 / Vite)",
      "Custom Backend API & Database Storage (Node/PostgreSQL)",
      "Contact Form with Message Vault (Never lose a query)",
      "Client Admin Dashboard to View & Export Inquiries",
      "Instant WhatsApp & Email Alerts on Every Submission",
      "Dynamic Product / Services Catalog with Custom CMS",
      "Full Technical SEO & Google Search Console Setup",
      "Automated Form Spam Protection & Rate Limiting",
      "Complete Source Code Handover & 30-Day Support",
    ],
    waText: "Namaste DigentTech! I need a Dynamic Website with Custom Backend & Messages Vault (₹4,999 plan). Can we discuss?",
  },
  {
    id: "fullstack-app",
    name: "Full-Stack Web & Mobile App Platform",
    badge: "FULL ECOSYSTEM · WEB + MOBILE",
    price: "₹14,999+",
    period: "Custom Scope · Fixed Milestone",
    timeline: "3 – 5 Weeks Sprint",
    desc: "Enterprise web application plus cross-platform Android & iOS mobile applications with online payments, user authentication, live admin dashboard, and cloud deployment.",
    features: [
      "Web Platform + Native Android & iOS Applications",
      "Secure User Authentication (JWT, OTP / Google Auth)",
      "Online Payment Gateway Integration (Razorpay, Stripe & UPI)",
      "Real-Time Telemetry, WebSockets & Push Notifications",
      "Multi-Tenant Admin Analytics & User Management Suite",
      "Automated Playwright Regression Test Suite",
      "Complete GitHub Repo Handover & 6 Months Maintenance",
      "Custom Microservices & Scalable Cloud Architecture",
    ],
    waText: "Namaste DigentTech! I am planning a Full-Stack Web & Mobile App project (₹14,999+). Let's schedule an architecture call.",
  },
];

const COMPARISON_ROWS = [
  { feature: "Responsive 1-Page Layout", tier1: "Yes", tier2: "Yes", tier3: "Yes" },
  { feature: "Multi-Page Site Architecture", tier1: "No", tier2: "Yes (Up to 7)", tier3: "Unlimited" },
  { feature: "Click-to-WhatsApp & Calling Buttons", tier1: "Yes", tier2: "Yes", tier3: "Yes" },
  { feature: "Custom Backend API & Database", tier1: "No", tier2: "Yes (PostgreSQL/Node)", tier3: "Yes (Microservices)" },
  { feature: "Contact Message Storage Vault", tier1: "No", tier2: "Yes (Permanent DB)", tier3: "Yes (Advanced CRM)" },
  { feature: "Client Admin Dashboard Login", tier1: "No", tier2: "Yes (Manage Leads)", tier3: "Yes (Multi-Role RBAC)" },
  { feature: "Instant WhatsApp & Email Lead Alerts", tier1: "No", tier2: "Yes", tier3: "Yes (Real-time)" },
  { feature: "Google Search Console & SEO Setup", tier1: "Basic", tier2: "Advanced Technical", tier3: "Programmatic SEO" },
  { feature: "Android & iOS Mobile Applications", tier1: "No", tier2: "Optional Addon", tier3: "Included (Cross-Platform)" },
  { feature: "Online Payment Gateway (UPI/Cards)", tier1: "UPI QR only", tier2: "Payment Gateway", tier3: "Stripe / Razorpay Full" },
  { feature: "Delivery Timeline", tier1: "24 – 48 Hours", tier2: "5 – 7 Days", tier3: "3 – 5 Weeks" },
  { feature: "100% Full Code Ownership", tier1: "Yes", tier2: "Yes", tier3: "Yes" },
  { feature: "Monthly Subscription Fees", tier1: "₹0 Free", tier2: "₹0 Free", tier3: "₹0 Free" },
];

const PRICING_FAQS = [
  {
    q: "Why is the starter plan only ₹1,999?",
    a: "We believe every local doctor, salon, tutor, or small business deserves an honest digital presence without paying ₹20,000 to bloated agencies. Our optimized modern stack lets us ship a high-speed 1-page website in 24–48 hours at minimal cost.",
  },
  {
    q: "What is the difference between the ₹1,999 plan and ₹4,999 Backend plan?",
    a: "The ₹1,999 plan is a static, ultra-fast 1-page portfolio where contact buttons open WhatsApp or phone directly. The ₹4,999 plan builds a complete backend server and database: when a customer fills your contact form, their message is permanently stored in your database, an admin dashboard lets you see all leads, and an alert is instantly sent to your email & WhatsApp.",
  },
  {
    q: "Why is a custom backend so important for business messages?",
    a: "Static forms rely on email third-parties that frequently go to spam or get lost. A custom backend guarantees zero lost customer inquiries by storing every submission in a private database that you can access and export anytime.",
  },
  {
    q: "Are there any hidden monthly or annual charges?",
    a: "Zero hidden charges. Unlike platforms like Wix or Shopify that charge ₹2,000 every single month, DigentTech gives you 100% full ownership of your code and deploys to free, ultra-fast Cloudflare edge hosting.",
  },
  {
    q: "Can I upgrade my ₹1,999 portfolio to a dynamic backend website later?",
    a: "Yes, absolutely! Because our codebase uses clean, modular React components, we can easily plug in a backend API, database, and admin dashboard whenever your business expands.",
  },
  {
    q: "How do I make the payment and start?",
    a: "You can click 'Order via WhatsApp' on any plan or submit the contact form. We discuss your requirements, confirm the scope, and begin work immediately. Standard payment terms are 50% advance and 50% upon live launch approval.",
  },
];

export function PricingPage({ theme = "dark" }: PricingPageProps) {
  const [selectedTier, setSelectedTier] = useState<string>("dynamic-backend");

  return (
    <div className={`dt-pricing-page theme-${theme}`}>
      {/* 1. Header / Hero */}
      <section className="dt-pricing-hero">
        <div className="wrap dt-pricing-hero-inner">
          <div className="dt-pricing-hero-badge">
            <Sparkles size={13} />
            <span>TRANSPARENT ENGINEERING · 2026 PRICING</span>
          </div>

          <h1>
            Honest Architecture. <em>Affordable Pricing.</em>
          </h1>
          <p>
            Whether you need a sleek <strong>₹1,999 starter portfolio</strong> to get verified on Google or a complete <strong>dynamic web application with backend message vaults</strong> and mobile apps, our pricing is upfront with zero hidden fees.
          </p>

          <div className="dt-pricing-stats-ribbon">
            <div className="dt-pricing-stat-box">
              <span className="dt-pricing-stat-val">₹1,999</span>
              <span className="dt-pricing-stat-lbl">Lowest Entry Tier</span>
            </div>
            <div className="dt-pricing-stat-box">
              <span className="dt-pricing-stat-val">24–48h</span>
              <span className="dt-pricing-stat-lbl">Rapid Turnaround</span>
            </div>
            <div className="dt-pricing-stat-box">
              <span className="dt-pricing-stat-val">100%</span>
              <span className="dt-pricing-stat-lbl">Codebase Ownership</span>
            </div>
            <div className="dt-pricing-stat-box">
              <span className="dt-pricing-stat-val">₹0</span>
              <span className="dt-pricing-stat-lbl">Monthly Software Fees</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three-Column Pricing Cards Grid */}
      <section className="wrap dt-pricing-cards-section">
        <div className="dt-pricing-grid-3col">
          {PRICING_TIERS.map((tier) => {
            const isFeatured = tier.featured;
            return (
              <article
                key={tier.id}
                className={`dt-pricing-card ${isFeatured ? "is-featured" : ""}`}
              >
                {isFeatured && (
                  <div className="dt-pricing-popular-tag">MOST POPULAR · BACKEND VAULT</div>
                )}

                <span className="dt-card-badge">{tier.badge}</span>
                <h3 className="dt-card-title">{tier.name}</h3>

                <div className="dt-card-price-wrap">
                  <span className="dt-card-price">{tier.price}</span>
                  <span className="dt-card-period">/ {tier.period}</span>
                </div>

                <div className="dt-card-timeline">
                  <Clock size={14} />
                  <span>{tier.timeline}</span>
                </div>

                <p className="dt-card-desc">{tier.desc}</p>

                <div className="dt-card-divider" />

                <div className="dt-card-features-title">What is Included:</div>
                <ul className="dt-card-features-list">
                  {tier.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="dt-card-actions">
                  <a
                    href={`https://wa.me/917839113911?text=${encodeURIComponent(tier.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dt-btn-whatsapp"
                  >
                    <MessageCircle size={15} />
                    <span>Order via WhatsApp</span>
                  </a>

                  <a
                    href={`/contact?service=${encodeURIComponent(tier.name + " (" + tier.price + ")")}`}
                    className="dt-btn-estimate"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3. Deep Dive Banner: Why Backend for Messages is Crucial */}
        <div className="dt-backend-deepdive">
          <div className="dt-backend-head">
            <span className="dt-card-badge">THE ENGINEERING ADVANTAGE</span>
            <h2>Why Our Custom Backend &amp; Message Vault Matters</h2>
            <p>
              Most basic web builders use third-party email forms that fail silently, lose customer inquiries in spam folders, or lock you into expensive monthly fees. Our dedicated backend is engineered differently:
            </p>
          </div>

          <div className="dt-backend-points-grid">
            <div className="dt-backend-point-card">
              <div className="icon-box">
                <Database size={20} />
              </div>
              <h4>Permanent Message Vault</h4>
              <p>Every lead submitted on your website is instantly saved into a secure database so you never lose a client phone number.</p>
            </div>

            <div className="dt-backend-point-card">
              <div className="icon-box">
                <Zap size={20} />
              </div>
              <h4>Instant WhatsApp Alerts</h4>
              <p>Our server webhooks dispatch instant alerts directly to your WhatsApp and personal email within 1 second of submission.</p>
            </div>

            <div className="dt-backend-point-card">
              <div className="icon-box">
                <Inbox size={20} />
              </div>
              <h4>Private Admin Dashboard</h4>
              <p>Login anytime from mobile or desktop to view, search, call back, and export all customer inquiries in 1 click.</p>
            </div>

            <div className="dt-backend-point-card">
              <div className="icon-box">
                <ShieldCheck size={20} />
              </div>
              <h4>Zero Recurring Subscriptions</h4>
              <p>You own the full Node.js &amp; PostgreSQL backend codebase with zero monthly SaaS taxes or platform lock-in.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Feature Comparison Matrix */}
      <section className="wrap dt-pricing-comparison-section">
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <span className="dt-card-badge">TRANSPARENT BREAKDOWN</span>
          <h2 style={{ fontFamily: "Marcellus, Georgia, serif", fontSize: "32px", margin: "8px 0", color: "#fff" }}>
            Feature-by-Feature Comparison
          </h2>
          <p style={{ color: "var(--lb-muted, #9e9ea6)", fontSize: "15px" }}>
            Compare technical capabilities across all three tiers to choose the exact fit for your operational needs.
          </p>
        </div>

        <div className="dt-comparison-table-wrap">
          <table className="dt-comparison-table">
            <thead>
              <tr>
                <th className="col-feature">Core Capability</th>
                <th className="col-tier">Starter (₹1,999)</th>
                <th className="col-tier">Dynamic Backend (₹4,999)</th>
                <th className="col-tier">Full-Stack Suite (₹14,999+)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => (
                <tr key={i}>
                  <td>
                    <strong>{row.feature}</strong>
                  </td>
                  <td className="cell-tier">
                    {row.tier1 === "Yes" ? (
                      <span className="cell-check"><Check size={16} /></span>
                    ) : row.tier1 === "No" ? (
                      <span className="cell-minus"><Minus size={16} /></span>
                    ) : (
                      <span>{row.tier1}</span>
                    )}
                  </td>
                  <td className="cell-tier" style={{ background: "rgba(214, 182, 118, 0.04)" }}>
                    {row.tier2 === "Yes" ? (
                      <span className="cell-check"><Check size={16} /></span>
                    ) : row.tier2 === "No" ? (
                      <span className="cell-minus"><Minus size={16} /></span>
                    ) : (
                      <strong style={{ color: "#d6b676" }}>{row.tier2}</strong>
                    )}
                  </td>
                  <td className="cell-tier">
                    {row.tier3 === "Yes" ? (
                      <span className="cell-check"><Check size={16} /></span>
                    ) : row.tier3 === "No" ? (
                      <span className="cell-minus"><Minus size={16} /></span>
                    ) : (
                      <span>{row.tier3}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Pricing FAQs */}
      <section className="wrap dt-pricing-faq-section">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="dt-card-badge">CLARITY FIRST</span>
          <h2 style={{ fontFamily: "Marcellus, Georgia, serif", fontSize: "32px", margin: "8px 0", color: "#fff" }}>
            Frequently Asked Pricing Questions
          </h2>
          <p style={{ color: "var(--lb-muted, #9e9ea6)", fontSize: "15px" }}>
            Clear answers on turnaround times, backend databases, hosting, and source code ownership.
          </p>
        </div>

        <div className="dt-pricing-faq-grid">
          {PRICING_FAQS.map((faq, idx) => (
            <div key={idx} className="dt-pricing-faq-item">
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Bottom Direct CTA */}
      <section className="wrap" style={{ textAlign: "center", paddingTop: "20px" }}>
        <div style={{ padding: "48px 24px", background: "#111215", borderRadius: "8px", border: "1px solid rgba(214, 182, 118, 0.3)" }}>
          <span className="dt-card-badge">START YOUR DIGITAL GROWTH</span>
          <h2 style={{ fontFamily: "Marcellus, Georgia, serif", fontSize: "32px", color: "#fff", margin: "12px 0 16px" }}>
            Ready to Launch Your Website or Custom App?
          </h2>
          <p style={{ maxWidth: "600px", margin: "0 auto 28px", color: "#9e9ea6", fontSize: "15px" }}>
            Connect with our engineering team directly on WhatsApp or submit your project details. We respond within 2 hours.
          </p>
          <div style={{ display: "inline-flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="https://wa.me/917839113911?text=Namaste%20DigentTech!%20I%20want%20to%20discuss%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="dt-btn-whatsapp"
              style={{ width: "auto", padding: "14px 28px" }}
            >
              <MessageCircle size={16} />
              <span>Direct WhatsApp Discussion</span>
            </a>
            <a
              href="/contact"
              className="dt-btn-estimate"
              style={{ width: "auto", padding: "14px 28px" }}
            >
              <span>Submit Project Brief</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default PricingPage;
