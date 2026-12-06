export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface CommercialService {
  slug: string;
  shortTitle: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  valueProp: string;
  pricingGuidance: string;
  timelineGuidance: string;
  formServiceOption: string;
  problems: string[];
  deliverables: string[];
  capabilities: string[];
  idealFor: string[];
  proofProjects: Array<{
    name: string;
    role: string;
    summary: string;
    href: string;
  }>;
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const COMMERCIAL_SERVICES: CommercialService[] = [
  {
    slug: "web-development",
    shortTitle: "Website Development",
    h1: "Custom Business Website Development Built for Speed & Conversion",
    metaTitle: "Custom Website Development Services | Novastaq Studio by Tanuj Pandey",
    metaDescription:
      "Fast, SEO-ready business websites built with Next.js, Astro, TypeScript, and Sanity CMS. Direct founder execution, milestone-gated delivery, and 100% code ownership.",
    category: "Commercial Web Engineering",
    valueProp:
      "Replace slow, fragile page-builder sites with a custom-engineered Next.js or Astro website designed to load fast, rank cleanly, and convert inbound buyers.",
    pricingGuidance: "Starting at $1,500 USD / project",
    timelineGuidance: "2–4 Weeks · Fixed-Scope Milestones",
    formServiceOption: "Custom Marketing Website",
    problems: [
      "Slow WordPress or template sites losing mobile visitors before the hero finishes painting.",
      "Marketing teams stuck waiting on developers for basic landing page or CMS copy edits.",
      "Generic designs that look indistinguishable from competitors and fail to build buyer trust.",
      "Broken technical SEO, missing schema, and messy heading hierarchy limiting organic discovery.",
    ],
    deliverables: [
      "Custom responsive UI engineered in Next.js or Astro with TypeScript & Tailwind CSS",
      "Headless CMS setup (Sanity.io) so your team edits pages, case studies, and blogs independently",
      "Technical SEO foundation: semantic HTML, dynamic sitemap, canonical URLs, Open Graph & JSON-LD",
      "Direct lead capture forms with server validation, spam protection, and GA4 conversion tracking",
      "Full Git repository, deployment to your Vercel or Netlify account, and 14-day post-launch warranty",
    ],
    capabilities: [
      "Next.js App Router & Astro SSR/SSG",
      "Sanity CMS Studio & Content Modeling",
      "Core Web Vitals & Image Pipeline Optimization",
      "WCAG 2.2 AA Accessibility & Responsive Grids",
      "GA4 Event Tracking & CRM/Email Lead Routing",
    ],
    idealFor: [
      "B2B startups launching a credible commercial presence before fundraising or enterprise outreach",
      "Service businesses (clinics, travel operators, real estate firms, agencies) needing direct inquiries",
      "Founders graduating from Webflow, Wix, or bloated WordPress themes to maintainable code",
    ],
    proofProjects: [
      {
        name: "Scube.co / Breeze SaaS Web Platform",
        role: "Frontend Developer (Employment)",
        summary: "Engineered Next.js (SSR/SSG) and headless CMS storefronts, improving page load speed by 50% and user engagement by 20%.",
        href: "/about",
      },
      {
        name: "Lumina Dental & Apex Luxury Storefronts",
        role: "Creator (Commercial Templates)",
        summary: "Production-ready Next.js and Tailwind industry web architectures demonstrating sub-second navigation and structured inquiry flows.",
        href: "/templates",
      },
    ],
    faqs: [
      {
        question: "How much does a custom business website cost?",
        answer:
          "Fixed-scope custom marketing websites start at $1,500 USD depending on page count, CMS modeling, and custom integrations. Every project starts with a written scope and milestone schedule before coding begins.",
      },
      {
        question: "Will my team be able to edit text and images without a developer?",
        answer:
          "Yes. We configure Sanity CMS with clean, structured fields tailored to your pages so your team can update copy, publish articles, and swap media in seconds.",
      },
      {
        question: "Do I own the source code and hosting accounts?",
        answer:
          "100%. All repositories, hosting accounts (Netlify/Vercel), and CMS workspaces are set up under your organization with zero proprietary lock-in.",
      },
    ],
    relatedSlugs: ["website-redesign", "react-nextjs-development", "website-maintenance"],
  },
  {
    slug: "saas-development",
    shortTitle: "SaaS & Web Application Development",
    h1: "Full-Stack SaaS & Web Application Development From MVP to Scale",
    metaTitle: "SaaS & Custom Web Application Development | Novastaq Studio",
    metaDescription:
      "End-to-end SaaS MVP and multi-tenant web application engineering using Next.js, React, Node.js, PostgreSQL, Prisma, RBAC, and Stripe/MyFatoorah billing.",
    category: "Product & SaaS Engineering",
    valueProp:
      "Ship a production-grade SaaS MVP or multi-role portal with clean database architecture, authentication, billing, and real-time dashboards — built directly by a senior full-stack engineer.",
    pricingGuidance: "Starting at $3,500 – $6,000+ USD (Fixed Scope) or $2,500/mo",
    timelineGuidance: "4–8 Weeks · Weekly Staging Releases",
    formServiceOption: "SaaS MVP / Full-Stack Application",
    problems: [
      "Founders burning months with fragmented freelancers who ship fragile prototypes that cannot scale.",
      "Complex multi-role permissions (Admin, Staff, Customer) breaking under real production usage.",
      "Subscription billing, webhook edge cases, and tenant data isolation bolted on as an afterthought.",
      "Lack of visibility into weekly progress until a delayed deadline arrives.",
    ],
    deliverables: [
      "Normalized PostgreSQL / MongoDB schema design with Prisma ORM and typed API contracts",
      "Multi-role authentication, RBAC access control, and tenant isolation architecture",
      "Subscription billing & webhook reconciliation (Stripe, MyFatoorah, or Lemon Squeezy)",
      "Responsive React / Next.js application UI with real-time updates (Socket.IO where required)",
      "Weekly private staging deployments, async Loom walkthroughs, and 100% repository handover",
    ],
    capabilities: [
      "Multi-Tenant SaaS Architecture",
      "Node.js, Express.js & Next.js API Routes",
      "PostgreSQL, Prisma ORM, MongoDB & Redis",
      "Real-Time Socket.IO & SLA Workflows",
      "Bilingual English / Arabic RTL Interfaces",
    ],
    idealFor: [
      "Seed and bootstrapped founders turning a validated workflow into a live SaaS MVP",
      "Businesses replacing messy spreadsheets with a custom internal operations or client portal",
      "Product teams needing senior full-stack execution across frontend, API, and database layers",
    ],
    proofProjects: [
      {
        name: "Sawt AI (Bilingual Survey SaaS)",
        role: "Full-Stack Developer (Employment · Cxisuite)",
        summary: "Architected an Arabic/English RTL-first AI survey platform with multi-LLM validation, MyFatoorah subscriptions, and real-time Socket.IO CRM.",
        href: "/projects",
      },
      {
        name: "Multi-Role Healthcare SaaS Portal",
        role: "Solo Frontend Owner (Employment · Nasya IT)",
        summary: "Engineered 3 authentication portals and 10+ CRUD modules across Super Admin, Doctor, Patient, and Clinic workflows.",
        href: "/about",
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a SaaS MVP?",
        answer:
          "Most focused SaaS MVPs ship to private staging in 4 to 6 weeks. We lock core user flows in Discovery first so v1 launches quickly without scope bloat.",
      },
      {
        question: "Which tech stack do you recommend for SaaS?",
        answer:
          "TypeScript end-to-end with Next.js or React on the frontend, Node.js/Express or Next.js APIs on the backend, and PostgreSQL with Prisma ORM — chosen for hiring ease, type safety, and predictable scaling.",
      },
      {
        question: "Can you integrate payments and subscriptions?",
        answer:
          "Yes. We have production experience with Stripe and MyFatoorah subscription billing, webhook verification, plan gating, and invoice workflows.",
      },
    ],
    relatedSlugs: ["ai-integration", "react-nextjs-development", "white-label-development"],
  },
  {
    slug: "white-label-development",
    shortTitle: "White-Label Development",
    h1: "Reliable White-Label React, Next.js & Full-Stack Partner for Digital Agencies",
    metaTitle: "White-Label Next.js & React Development for Agencies | Novastaq",
    metaDescription:
      "Senior white-label frontend and full-stack engineering capacity for design studios and digital agencies. Direct Slack/Linear/GitHub workflow with clean handoffs.",
    category: "Agency Partnerships",
    valueProp:
      "Plug senior React, Next.js, Astro, and full-stack capacity directly into your agency workflow — ship client builds on time without full-time hiring overhead.",
    pricingGuidance: "Starting at $2,500 USD / month or per-project fixed quote",
    timelineGuidance: "Immediate Start · Weekly Sprints",
    formServiceOption: "White-Label Agency Partnership",
    problems: [
      "Turning down high-value client retainers because your internal engineering bench is maxed out.",
      "Managing junior subcontractors who miss Figma spacing, break mobile layouts, and need heavy QA.",
      "Delayed launches hurting agency margins and client retention.",
    ],
    deliverables: [
      "Pixel-accurate Figma-to-Next.js / React / Astro builds with clean Tailwind & TypeScript",
      "Direct collaboration inside your agency's GitHub, Linear/Jira, and Slack (NDA-ready)",
      "Headless CMS builds (Sanity, Contentful, Strapi) structured for effortless client handoff",
      "Daily async progress updates, clean PRs, and client-safe staging links",
    ],
    capabilities: [
      "Figma to Production React / Next.js / Astro",
      "Headless CMS (Sanity, Contentful, Strapi)",
      "Custom API Integrations & Client Portals",
      "Responsive QA & Core Web Vitals Tuning",
      "Strict NDA & White-Label Confidentiality",
    ],
    idealFor: [
      "Brand & UI/UX design studios needing a dependable engineering partner to ship Figma designs",
      "Digital marketing agencies delivering high-converting websites and landing pages at scale",
      "Boutique software consultancies needing immediate senior TypeScript capacity",
    ],
    proofProjects: [
      {
        name: "Breeze SaaS & CMS Storefronts",
        role: "Frontend Developer (Employment · Scube.co)",
        summary: "Delivered production Next.js, GraphQL, and Sanity/Contentful builds with measurable speed gains.",
        href: "/about",
      },
      {
        name: "Novastaq Commercial Work Showcase",
        role: "Founder & Lead Engineer",
        summary: "Explore shipped full-stack platforms, templates, and design systems built for fast production delivery.",
        href: "/agency#work",
      },
    ],
    faqs: [
      {
        question: "Will you communicate directly with our end clients?",
        answer:
          "Only if you want us to. Most agency partners prefer silent white-label execution inside their own Slack, Linear, and GitHub under full NDA.",
      },
      {
        question: "How quickly can we start a white-label sprint?",
        answer:
          "Typically within 48–72 hours once Figma specs or repository access and milestone scope are confirmed.",
      },
      {
        question: "Can we engage on a per-project basis before a monthly retainer?",
        answer:
          "Yes. Many studios start with one fixed-scope client build to validate code quality and communication speed before moving to a dedicated sprint capacity.",
      },
    ],
    relatedSlugs: ["web-development", "react-nextjs-development", "website-maintenance"],
  },
  {
    slug: "ai-integration",
    shortTitle: "AI Integration & Automation",
    h1: "Production AI Integration, Multi-LLM Pipelines & Workflow Automation",
    metaTitle: "AI Integration & Multi-LLM Development Services | Novastaq Studio",
    metaDescription:
      "Integrate OpenAI, Google Gemini, Claude, and Perplexity into real business applications with structured validation, RAG retrieval, and cost-controlled fallbacks.",
    category: "Applied AI Engineering",
    valueProp:
      "Move beyond fragile AI demos. We engineer reliable LLM features, retrieval pipelines, and automated workflows directly inside your existing web or SaaS product.",
    pricingGuidance: "Starting at $2,500 – $3,500 USD / project",
    timelineGuidance: "2–5 Weeks · Production-Tested",
    formServiceOption: "AI Integration & Automation",
    problems: [
      "LLM features that hallucinate invalid JSON, break UI flows, or fail silently when a model deprecates.",
      "Uncontrolled token bills and slow response latencies frustrating paying users.",
      "Manual support, research, or content workflows eating hours of team time every week.",
    ],
    deliverables: [
      "Multi-LLM orchestration across OpenAI, Google Gemini, Anthropic Claude, and Perplexity with automatic failover",
      "Strict structured output validation (JSON schemas, retries, safe fallbacks)",
      "Contextual RAG pipelines connected to your CMS, docs, or PostgreSQL database",
      "Custom internal AI assistants, automated drafting tools, and customer-facing chat widgets",
    ],
    capabilities: [
      "OpenAI, Gemini, Claude & Perplexity APIs",
      "Structured JSON & Guardrail Validation",
      "RAG Pipelines & Document Indexing",
      "CMS & CRM AI Workflow Automation",
      "Streaming UI & Token Cost Optimization",
    ],
    idealFor: [
      "SaaS products adding AI analysis, summarization, or assistant features for paying users",
      "Operations and content teams automating repetitive drafting, triage, or data extraction",
      "Founders building bilingual or domain-specific AI applications",
    ],
    proofProjects: [
      {
        name: "Sawt AI Multi-LLM Validation Pipeline",
        role: "Full-Stack Developer (Employment · Cxisuite)",
        summary: "Engineered multi-provider orchestration (OpenAI, Gemini, Grok, Perplexity) with structured validation for a bilingual Arabic/English SaaS.",
        href: "/projects",
      },
      {
        name: "Sanity CMS AI Drafting & Portfolio Assistant",
        role: "Creator (TanujBuilds)",
        summary: "Built Gemini-powered Sanity Studio drafting workflows and an interactive portfolio AI assistant with automatic model discovery and fallback.",
        href: "/projects",
      },
    ],
    faqs: [
      {
        question: "Can you integrate AI into our existing React, Next.js, or Node.js app?",
        answer:
          "Yes. We build clean server-side API endpoints that plug into your existing codebase, database, and auth system without requiring a rewrite.",
      },
      {
        question: "How do you prevent AI hallucinations or broken responses?",
        answer:
          "We enforce strict system instructions, schema validation on structured outputs, grounded retrieval context, and deterministic fallback handlers when an upstream LLM errors.",
      },
      {
        question: "Who pays for the LLM API usage?",
        answer:
          "API keys live securely in your own cloud environment (OpenAI, Google AI Studio, or Anthropic) so you maintain direct billing control and data privacy.",
      },
    ],
    relatedSlugs: ["saas-development", "web-development", "react-nextjs-development"],
  },
  {
    slug: "website-redesign",
    shortTitle: "Website Redesign & Modernization",
    h1: "Website Redesign & Performance Modernization Without Losing SEO",
    metaTitle: "Website Redesign & Performance Optimization | Novastaq Studio",
    metaDescription:
      "Modernize outdated websites into fast, conversion-focused Next.js or Astro experiences while preserving URLs, redirects, and organic search equity.",
    category: "Conversion & UX Modernization",
    valueProp:
      "Upgrade an outdated, slow, or low-converting website into a crisp, mobile-first product experience — while carefully preserving your existing indexed URLs and SEO equity.",
    pricingGuidance: "Starting at $1,500 USD / project",
    timelineGuidance: "2–4 Weeks · Zero-Downtime Cutover",
    formServiceOption: "Website Redesign & Optimization",
    problems: [
      "Your product or company has matured, but your website still looks like an early-stage template.",
      "High mobile bounce rates caused by cluttered layouts, slow scripts, and poor Core Web Vitals.",
      "Fear of losing existing Google rankings during a redesign or CMS migration.",
    ],
    deliverables: [
      "Full UX, conversion, and technical SEO audit before changing a single line of code",
      "Modernized visual hierarchy, responsive mobile layouts, and clear conversion paths",
      "301 redirect map, canonical verification, and preserved URL structure",
      "Image, font, and bundle optimization targeting sub-2.5s LCP and zero layout shift",
    ],
    capabilities: [
      "UX Hierarchy & Conversion Rate Optimization",
      "WordPress / Legacy to Next.js or Astro Migration",
      "301 Redirect & SEO Equity Preservation",
      "Core Web Vitals & Bundle Cleanup",
      "Accessible WCAG 2.2 AA Refactoring",
    ],
    idealFor: [
      "Growing B2B companies whose current site undermines enterprise sales credibility",
      "Businesses stuck on slow legacy sites with high bounce rates and weak mobile usability",
      "Teams migrating to a modern headless CMS without breaking search rankings",
    ],
    proofProjects: [
      {
        name: "Breeze SaaS Frontend Modernization",
        role: "Frontend Developer (Employment · Scube.co)",
        summary: "Re-engineered Next.js SSR/SSG rendering and asset loading, achieving 50% faster page load speeds and 20% higher engagement.",
        href: "/about",
      },
    ],
    faqs: [
      {
        question: "Will a website redesign hurt my existing Google rankings?",
        answer:
          "Not when done properly. We map every existing indexed URL, preserve high-performing slugs, add permanent 301 redirects for any approved route changes, and improve Core Web Vitals.",
      },
      {
        question: "Can we keep our existing brand colors and domain?",
        answer:
          "Yes. Redesigns preserve your brand equity and domain authority while upgrading typography, spacing, responsiveness, speed, and conversion clarity.",
      },
    ],
    relatedSlugs: ["web-development", "website-maintenance", "react-nextjs-development"],
  },
  {
    slug: "react-nextjs-development",
    shortTitle: "React & Next.js Development",
    h1: "Senior React, Next.js & TypeScript Engineering On Demand",
    metaTitle: "Freelance React & Next.js Developer India | Tanuj Pandey",
    metaDescription:
      "Hire a senior React, Next.js (App Router, SSR/SSG), and TypeScript engineer with 4+ years of production SaaS, dashboard, and headless CMS experience.",
    category: "Frontend & Full-Stack Engineering",
    valueProp:
      "Work directly with a senior React and Next.js specialist to architect scalable frontends, complex dashboards, design systems, and SSR storefronts.",
    pricingGuidance: "Starting at $2,500 USD / month or fixed-scope milestones",
    timelineGuidance: "Immediate Availability · Remote Worldwide",
    formServiceOption: "React / Next.js Engineering",
    problems: [
      "Spaghetti React codebases with slow re-renders, untyped props, and brittle state management.",
      "Next.js apps suffering from hydration errors, oversized client bundles, and poor SEO.",
      "Slow feature delivery caused by missing reusable component primitives.",
    ],
    deliverables: [
      "Strict TypeScript React & Next.js (App Router / SSR / SSG) architecture",
      "Reusable design-system components with Tailwind CSS and accessible keyboard states",
      "Clean API integration (REST, GraphQL, WebSockets) with predictable loading/error handling",
      "Performance profiling, bundle trimming, and Core Web Vitals optimization",
    ],
    capabilities: [
      "Next.js App Router, SSR, SSG & Edge Caching",
      "React 18/19 & Strict TypeScript",
      "Complex Dashboards, Tables & RBAC Portals",
      "GraphQL, REST & Real-Time Socket.IO",
      "Design Systems & Accessibility",
    ],
    idealFor: [
      "Startups needing a senior React/Next.js engineer to accelerate product roadmaps",
      "Engineering teams refactoring legacy JavaScript frontends to clean TypeScript",
      "Companies building data-heavy dashboards, customer portals, or multilingual RTL apps",
    ],
    proofProjects: [
      {
        name: "Sawt AI & Real-Time CRM Dashboards",
        role: "Full-Stack Developer (Employment · Cxisuite)",
        summary: "Built bilingual RTL React/Next.js interfaces and real-time Socket.IO CRM dashboards.",
        href: "/projects",
      },
      {
        name: "Multi-Role Healthcare Portal",
        role: "Solo Frontend Owner (Employment · Nasya IT)",
        summary: "Owned the full React frontend architecture across 4 user roles and 10+ CRUD modules.",
        href: "/about",
      },
    ],
    faqs: [
      {
        question: "Can you join our existing GitHub repo and sprint cadence?",
        answer:
          "Yes. I work comfortably inside existing repositories, PR review workflows, Linear/Jira boards, and Slack channels across IST, EU, UK, GCC, and US overlap hours.",
      },
      {
        question: "Do you handle backend APIs as well as React/Next.js?",
        answer:
          "Yes — full-stack TypeScript including Node.js, Express, Next.js Route Handlers, PostgreSQL/Prisma, MongoDB, and Sanity CMS.",
      },
    ],
    relatedSlugs: ["saas-development", "white-label-development", "web-development"],
  },
  {
    slug: "website-maintenance",
    shortTitle: "Website Maintenance & Technical Support",
    h1: "Ongoing Website Maintenance, Performance Audits & Technical Partnership",
    metaTitle: "Website Maintenance & Technical Retainer | Novastaq Studio",
    metaDescription:
      "Month-to-month technical partnership for Next.js, React, Astro, and Sanity websites: continuous feature sprints, security updates, and Core Web Vitals monitoring.",
    category: "Ongoing Technical Support",
    valueProp:
      "Keep your production website or SaaS fast, secure, and evolving every month — with direct access to a senior engineer and zero long-term lock-in.",
    pricingGuidance: "Starting at $1,200 USD / month (Cancel Anytime)",
    timelineGuidance: "Month-to-Month · Priority Response",
    formServiceOption: "Ongoing Maintenance & Partnership",
    problems: [
      "Websites breaking silently after dependency, CMS, or third-party API changes.",
      "Small landing page or conversion updates taking weeks because you lack a reliable developer on call.",
      "Gradual performance decay hurting SEO and paid-ad conversion rates.",
    ],
    deliverables: [
      "Monthly dependency, security, and hosting health checks across Netlify, Vercel, and Sanity",
      "Continuous landing page iterations, new sections, and CMS schema enhancements",
      "Core Web Vitals audits, broken-link checks, and technical SEO hygiene",
      "Direct communication via Slack, WhatsApp, or email with transparent task tracking",
    ],
    capabilities: [
      "Next.js, Astro, React & Node.js Maintenance",
      "Sanity / Contentful CMS Updates",
      "Performance & Technical SEO Audits",
      "Analytics, Forms & Third-Party API Fixes",
      "Rapid Conversion Experiments & Landing Pages",
    ],
    idealFor: [
      "Post-launch founders who want continuous product polish without hiring a full-time engineer",
      "Businesses running paid traffic or SEO campaigns that need reliable landing page velocity",
      "Teams maintaining mission-critical marketing sites and customer portals",
    ],
    proofProjects: [
      {
        name: "Novastaq Technical Partnership Model",
        role: "Founder & Lead Engineer",
        summary: "Transparent month-to-month engineering retainers with staging previews and zero lock-in.",
        href: "/agency#models",
      },
    ],
    faqs: [
      {
        question: "Is there a long-term contract or lock-in?",
        answer:
          "No. Technical partnerships run month-to-month and you can pause or cancel anytime with full access to your repositories and accounts.",
      },
      {
        question: "Do hosting and third-party SaaS fees come out of the retainer?",
        answer:
          "Hosting (Vercel, Netlify, AWS) and third-party APIs (Sanity, Resend, OpenAI) stay directly on your company accounts so you always control billing and ownership.",
      },
    ],
    relatedSlugs: ["website-redesign", "web-development", "white-label-development"],
  },
];

export function getServiceBySlug(slug: string): CommercialService | undefined {
  return COMMERCIAL_SERVICES.find((s) => s.slug === slug);
}
