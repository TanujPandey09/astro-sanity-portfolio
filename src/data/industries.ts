export interface IndustrySolution {
  slug: string;
  shortTitle: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  demoAsset: {
    name: string;
    classification: string;
    description: string;
    href: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
  keyCapabilities: Array<{
    title: string;
    detail: string;
  }>;
  idealFor: string[];
  recommendedServiceSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    slug: "dental",
    shortTitle: "Dental & Healthcare",
    h1: "High-Trust Website Development for Dental Clinics & Healthcare Practices",
    metaTitle: "Dental Clinic & Healthcare Website Development | Novastaq Studio",
    metaDescription:
      "Fast, mobile-first websites for dental clinics and healthcare practices featuring treatment pages, doctor profiles, appointment inquiry flows, and local SEO structure.",
    eyebrow: "Healthcare & Dental Clinics",
    summary:
      "Patients choose clinics that feel clean, trustworthy, and effortless to book on mobile. We build fast healthcare websites structured for treatment discovery and direct appointment inquiries.",
    demoAsset: {
      name: "Lumina Dental",
      classification: "Production-Ready Template & Live Demonstration",
      description:
        "Our commercial dental clinic architecture demonstrating clear treatment hierarchy, doctor trust signals, and mobile-first appointment inquiry flows. (Demonstration template — customizable to your clinic brand.)",
      href: "/templates/lumina-dental-premium-dental-website-template",
      secondaryHref: "/templates",
      secondaryLabel: "Explore All Templates",
    },
    keyCapabilities: [
      {
        title: "Frictionless Appointment Inquiries",
        detail: "Mobile-friendly booking request forms and instant WhatsApp/phone call triggers above the fold.",
      },
      {
        title: "Structured Treatment Pages",
        detail: "Dedicated service pages for implants, orthodontics, cosmetic dentistry, and preventive care to capture local search intent.",
      },
      {
        title: "Doctor Profiles & Clinic Credibility",
        detail: "Clean layouts for qualifications, specializations, clinic photos, hours, and verified patient guidance.",
      },
      {
        title: "Local SEO & Fast Mobile Performance",
        detail: "Semantic HTML, fast image loading, and structured metadata designed for local clinic discoverability.",
      },
    ],
    idealFor: [
      "Independent dental clinics upgrading from outdated brochure websites",
      "Multi-specialty practices launching dedicated treatment landing pages",
      "Healthcare startups building patient portals or clinic directories",
    ],
    recommendedServiceSlug: "web-development",
    faqs: [
      {
        question: "Is Lumina Dental a past paid client or a template?",
        answer:
          "Lumina Dental is a production-ready demonstration and commercial template built by Tanuj Pandey. Clinics can purchase the template directly or commission a fully customized build tailored to their brand and booking workflow.",
      },
      {
        question: "Can you integrate WhatsApp or our existing clinic booking tool?",
        answer:
          "Yes. We integrate direct inquiry forms, WhatsApp click-to-chat, or links/embeds for your existing practice management software.",
      },
    ],
  },
  {
    slug: "travel",
    shortTitle: "Travel & Tourism",
    h1: "Direct-Booking Website Development for Travel Agencies & Tour Operators",
    metaTitle: "Travel Agency & Tour Operator Website Development | Novastaq Studio",
    metaDescription:
      "Custom websites for travel agencies and tour operators featuring itinerary pages, tour packages, WhatsApp lead capture, and destination SEO architecture.",
    eyebrow: "Travel & Tour Operators",
    summary:
      "Stop losing high-margin bookings to third-party marketplaces. We build visual, fast-loading travel websites that showcase itineraries clearly and turn browsers into direct booking inquiries.",
    demoAsset: {
      name: "Traveli Pro",
      classification: "Production-Ready Template & Live Demonstration",
      description:
        "Our commercial travel agency architecture built to showcase curated tour packages, day-by-day itineraries, destination guides, and instant WhatsApp/form booking inquiries.",
      href: "/templates",
      secondaryHref: "/services/web-development",
      secondaryLabel: "Custom Website Service",
    },
    keyCapabilities: [
      {
        title: "Structured Tour Packages & Pricing",
        detail: "Clean package cards highlighting duration, highlights, inclusions, and transparent starting rates.",
      },
      {
        title: "Day-by-Day Itinerary Pages",
        detail: "Scannable multi-day breakdowns built in Sanity CMS so your team adds new seasonal trips in minutes.",
      },
      {
        title: "WhatsApp & Custom Inquiry Capture",
        detail: "Pre-filled WhatsApp inquiry links and package-aware forms that tell your sales team exactly which tour the traveler wants.",
      },
      {
        title: "Destination Content & Organic Discovery",
        detail: "SEO-structured destination hubs and travel guides designed to attract high-intent trip planners.",
      },
    ],
    idealFor: [
      "Boutique tour operators and trekking/adventure agencies seeking direct bookings",
      "Destination management companies (DMCs) showcasing curated multi-day packages",
      "Travel agencies modernizing slow legacy brochure sites",
    ],
    recommendedServiceSlug: "web-development",
    faqs: [
      {
        question: "Can our team add or update tour packages without a developer?",
        answer:
          "Yes. With Sanity CMS, your operations team can publish new itineraries, update seasonal pricing, and swap destination photos in a clean dashboard.",
      },
      {
        question: "Can inquiries capture the exact package name automatically?",
        answer:
          "Yes. Both our inquiry forms and WhatsApp buttons pre-fill the selected tour name so your sales team can respond faster.",
      },
    ],
  },
  {
    slug: "real-estate",
    shortTitle: "Real Estate & Architecture",
    h1: "Luxury Real Estate & Property Showcase Website Development",
    metaTitle: "Real Estate & Property Website Development | Novastaq Studio",
    metaDescription:
      "High-performance real estate websites with property listings, filterable search, project detail pages, lead capture, and CRM integration capabilities.",
    eyebrow: "Real Estate & Property Developers",
    summary:
      "High-ticket property buyers judge developer credibility within seconds. We build editorial, lightning-fast real estate platforms with filterable listings, rich galleries, and qualified buyer lead capture.",
    demoAsset: {
      name: "Apex Luxury",
      classification: "Production-Ready Template & Live Demonstration",
      description:
        "Our commercial ultra-luxury real estate & architectural web template demonstrating full-bleed property showcases, specification sheets, and private viewing inquiry flows.",
      href: "/templates/apex-luxury-ultra-luxury-real-estate-and-architectural-web-template",
      secondaryHref: "/templates",
      secondaryLabel: "Explore All Templates",
    },
    keyCapabilities: [
      {
        title: "Structured Property Listings & Filters",
        detail: "Fast filtering by location, property type, price tier, and availability without sluggish page reloads.",
      },
      {
        title: "Editorial Property Detail Pages",
        detail: "High-resolution galleries, floor plans, amenities, neighborhood context, and downloadable brochures.",
      },
      {
        title: "Qualified Viewing & Investor Lead Capture",
        detail: "Direct inquiry forms and WhatsApp links routed to your sales desk with property-specific context.",
      },
      {
        title: "CRM & Webhook Integration Ready",
        detail: "Clean API architecture ready to forward captured property leads to HubSpot, Zoho, or custom CRMs.",
      },
    ],
    idealFor: [
      "Real estate developers launching flagship residential or commercial projects",
      "Luxury brokerages and boutique architectural firms showcasing portfolios",
      "Property agencies needing CMS-managed listings with strong mobile performance",
    ],
    recommendedServiceSlug: "web-development",
    faqs: [
      {
        question: "Can we manage property listings and sold statuses ourselves?",
        answer:
          "Yes. Listings, galleries, floor plans, and availability tags are managed directly in Sanity CMS with instant updates.",
      },
      {
        question: "Is Apex Luxury a live client site or a template?",
        answer:
          "Apex Luxury is a production-ready commercial template and demonstration built by Tanuj Pandey — available both as a standalone template purchase or as the starting foundation for a bespoke brokerage build.",
      },
    ],
  },
  {
    slug: "restaurants",
    shortTitle: "Restaurants & Hospitality",
    h1: "Restaurant Websites, Digital QR Menus & Hospitality Ordering Systems",
    metaTitle: "Restaurant Website & Digital QR Menu Development | Novastaq Studio",
    metaDescription:
      "Modern restaurant websites, multilingual digital QR menus, table ordering workflows, and hospitality SaaS engineering backed by Tablory.",
    eyebrow: "Restaurants, Cafes & Hospitality",
    summary:
      "Replace clunky PDF menus and commission-heavy platforms with fast restaurant websites, instant QR digital menus, and streamlined kitchen & customer inquiry workflows.",
    demoAsset: {
      name: "Tablory",
      classification: "Founder-Built Hospitality SaaS Platform",
      description:
        "A multi-tenant digital QR menu and restaurant ordering platform engineered for fast mobile menu browsing, multilingual support, and live item updates.",
      href: "/projects",
      secondaryHref: "/services/saas-development",
      secondaryLabel: "SaaS Engineering Service",
    },
    keyCapabilities: [
      {
        title: "Instant Mobile QR Digital Menus",
        detail: "Zero-app-download menus that load immediately on guest phones with dietary tags, modifiers, and photos.",
      },
      {
        title: "Multilingual & RTL Menu Support",
        detail: "Seamless switching across English, Arabic (RTL), and regional languages for international dining venues.",
      },
      {
        title: "Live Menu & Kitchen Workflow Sync",
        detail: "Update pricing, mark items out of stock in real time, and route table orders cleanly.",
      },
      {
        title: "High-Converting Venue Websites",
        detail: "Direct reservation inquiries, private dining/catering forms, and local search structure.",
      },
    ],
    idealFor: [
      "Restaurants, cafes, and cloud kitchens modernizing guest ordering and menu management",
      "Hospitality groups managing multiple outlets under one brand system",
      "Food-tech founders building custom ordering or loyalty platforms",
    ],
    recommendedServiceSlug: "saas-development",
    faqs: [
      {
        question: "Can we update menu prices and sold-out items instantly?",
        answer:
          "Yes. Digital menu items, prices, categories, and availability update in real time without reprinting QR codes.",
      },
      {
        question: "Do you support Arabic RTL menus for Middle East venues?",
        answer:
          "Yes. We have hands-on production experience shipping bilingual Arabic/English RTL-first web applications.",
      },
    ],
  },
  {
    slug: "startups",
    shortTitle: "Startups & SaaS",
    h1: "MVP & Full-Stack Product Engineering for Startups & SaaS Founders",
    metaTitle: "Startup MVP & SaaS Product Development | Novastaq Studio",
    metaDescription:
      "Partner directly with a senior full-stack and AI engineer to ship multi-tenant SaaS MVPs, authentication, subscription billing, dashboards, and LLM workflows.",
    eyebrow: "Startups & B2B SaaS",
    summary:
      "Move from product spec to live paying customers without hiring friction. We engineer scalable multi-tenant SaaS platforms, dashboards, billing, and applied AI features with clean TypeScript ownership.",
    demoAsset: {
      name: "Sawt AI & Multi-Role SaaS Platforms",
      classification: "Verified Production Engineering Work",
      description:
        "Production experience across bilingual AI survey SaaS (Cxisuite), multi-role healthcare portals (Nasya IT), and Next.js SaaS platforms (Scube.co).",
      href: "/projects",
      secondaryHref: "/services/saas-development",
      secondaryLabel: "Explore SaaS Development",
    },
    keyCapabilities: [
      {
        title: "Focused MVP Architecture",
        detail: "Scope-locked 4–6 week builds engineered cleanly so v1 evolves into v2 without a rewrite.",
      },
      {
        title: "Multi-Tenant Auth, RBAC & Billing",
        detail: "Role-based portals, organization isolation, and Stripe or MyFatoorah subscription webhooks.",
      },
      {
        title: "Real-Time Dashboards & APIs",
        detail: "Type-safe PostgreSQL/Prisma backends, REST/GraphQL endpoints, and Socket.IO live sync.",
      },
      {
        title: "Applied Multi-LLM AI Integration",
        detail: "Production OpenAI, Gemini, and Claude workflows with validation guardrails and RAG retrieval.",
      },
    ],
    idealFor: [
      "Pre-seed and seed founders building an investor-ready or revenue-generating v1 SaaS",
      "Non-technical founders seeking an accountable, founder-led engineering partner",
      "Product teams adding AI capabilities or rebuilding slow legacy dashboards",
    ],
    recommendedServiceSlug: "saas-development",
    faqs: [
      {
        question: "Will our future in-house engineers be able to maintain the codebase?",
        answer:
          "Yes. We build with standard, widely adopted TypeScript, React/Next.js, Node.js, and PostgreSQL/Prisma patterns with clean documentation and zero proprietary lock-in.",
      },
      {
        question: "How do we track progress during a startup build?",
        answer:
          "You receive weekly staging deployments, GitHub commit visibility, and short Loom walkthroughs so you inspect working software every week.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustrySolution | undefined {
  return INDUSTRY_SOLUTIONS.find((i) => i.slug === slug);
}
