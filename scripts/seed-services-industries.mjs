/**
 * Idempotent, draft-only Sanity seeding script for ENG-07 (Services & Industries).
 *
 * Safety guarantees:
 * - Default mode is --dry-run (reads nothing, writes nothing).
 * - Passing --write-drafts requires SANITY_WRITE_TOKEN in env and creates DRAFT documents only
 *   (IDs prefixed with `drafts.`) using `createIfNotExists()`, so existing founder edits are never overwritten
 *   and nothing is ever auto-published.
 * - Strips all resume-derived employer proof (Scube.co, Nasya IT, Techmatys) and unverified pricing.
 *
 * Usage:
 *   node scripts/seed-services-industries.mjs --dry-run
 *   SANITY_WRITE_TOKEN=... node scripts/seed-services-industries.mjs --write-drafts
 */

import { createClient } from '@sanity/client';

const isWrite = process.argv.includes('--write-drafts');
const projectId = 'fqd3bez7';
const dataset = 'production';
const apiVersion = '2023-05-03';

const SERVICE_DRAFTS = [
  {
    _id: 'drafts.service-web-development',
    _type: 'service',
    administrativeTitle: '01 — Website Development',
    name: 'Website Development',
    displayTitle: 'Website Development',
    slug: { _type: 'slug', current: 'web-development' },
    shortDescription:
      'Custom Next.js and Astro business websites engineered for fast mobile loading, clean technical SEO, and independent CMS editing.',
    category: 'web_engineering',
    icon: 'globe',
    featured: true,
    displayOrder: 1,
    heroEyebrow: 'Commercial Web Engineering',
    heroHeading: 'Custom Business Website Development Built for Speed & Conversion',
    heroDescription:
      'Replace slow, fragile page-builder sites with a custom-engineered Next.js or Astro website designed to load fast, rank cleanly, and convert inbound buyers.',
    primaryCtaLabel: 'Discuss Website Development',
    secondaryCtaLabel: 'View Case Studies',
    technologyStack: ['Next.js', 'Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity CMS'],
    seo: {
      seoTitle: 'Custom Website Development Services | Novastaq Studio',
      metaDescription:
        'Fast, SEO-ready business websites built with Next.js, Astro, TypeScript, and Sanity CMS. Direct founder execution and 100% code ownership.',
      primaryKeyword: 'custom website development services',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-saas-development',
    _type: 'service',
    administrativeTitle: '02 — SaaS & Web Application Development',
    name: 'SaaS & Web Application Development',
    displayTitle: 'SaaS Development',
    slug: { _type: 'slug', current: 'saas-development' },
    shortDescription:
      'End-to-end SaaS MVPs and multi-tenant web applications engineered with TypeScript, PostgreSQL, Prisma, RBAC, and subscription billing.',
    category: 'product_saas',
    icon: 'layers',
    featured: true,
    displayOrder: 2,
    heroEyebrow: 'Product & SaaS Engineering',
    heroHeading: 'Full-Stack SaaS & Web Application Development From MVP to Scale',
    heroDescription:
      'Ship a production-grade SaaS MVP or multi-role portal with clean database architecture, authentication, billing, and real-time dashboards.',
    primaryCtaLabel: 'Discuss Your SaaS Product',
    secondaryCtaLabel: 'Inspect Case Studies',
    technologyStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Socket.IO'],
    seo: {
      seoTitle: 'SaaS & Custom Web Application Development | Novastaq Studio',
      metaDescription:
        'End-to-end SaaS MVP and multi-tenant web application engineering using Next.js, React, Node.js, PostgreSQL, Prisma, RBAC, and subscription billing.',
      primaryKeyword: 'saas web application development',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-ai-integration',
    _type: 'service',
    administrativeTitle: '03 — AI Integration & Automation',
    name: 'AI Integration & Automation',
    displayTitle: 'AI Integration',
    slug: { _type: 'slug', current: 'ai-integration' },
    shortDescription:
      'Production OpenAI, Gemini, and Claude integrations with structured JSON validation, RAG retrieval, and cost-controlled failover.',
    category: 'applied_ai',
    icon: 'sparkles',
    featured: true,
    displayOrder: 3,
    heroEyebrow: 'Applied AI Engineering',
    heroHeading: 'Production AI Integration, Multi-LLM Pipelines & Workflow Automation',
    heroDescription:
      'Move beyond fragile AI demos. We engineer reliable LLM features, retrieval pipelines, and automated workflows directly inside your web or SaaS product.',
    primaryCtaLabel: 'Discuss AI Integration',
    secondaryCtaLabel: 'Inspect AI Case Study',
    technologyStack: ['OpenAI', 'Google Gemini', 'Anthropic Claude', 'TypeScript', 'Node.js', 'PostgreSQL'],
    seo: {
      seoTitle: 'AI Integration & Multi-LLM Development Services | Novastaq Studio',
      metaDescription:
        'Integrate OpenAI, Google Gemini, Claude, and Perplexity into real business applications with structured validation and RAG retrieval.',
      primaryKeyword: 'ai integration development services',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-white-label-development',
    _type: 'service',
    administrativeTitle: '04 — White-Label Development',
    name: 'White-Label Development',
    displayTitle: 'White-Label Engineering',
    slug: { _type: 'slug', current: 'white-label-development' },
    shortDescription:
      'Senior React, Next.js, Astro, and headless CMS engineering capacity integrated directly into your digital agency workflow under NDA.',
    category: 'agency_partnerships',
    icon: 'handshake',
    featured: true,
    displayOrder: 4,
    heroEyebrow: 'Agency Partnerships',
    heroHeading: 'Reliable White-Label React, Next.js & Full-Stack Partner for Digital Agencies',
    heroDescription:
      'Plug senior React, Next.js, Astro, and full-stack capacity directly into your agency workflow without full-time hiring overhead.',
    primaryCtaLabel: 'Discuss Agency Partnership',
    secondaryCtaLabel: 'View Engineering Work',
    technologyStack: ['React', 'Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Sanity CMS'],
    seo: {
      seoTitle: 'White-Label Next.js & React Development for Agencies | Novastaq',
      metaDescription:
        'Senior white-label frontend and full-stack engineering capacity for design studios and digital agencies under strict NDA.',
      primaryKeyword: 'white label nextjs development',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-website-redesign',
    _type: 'service',
    administrativeTitle: '05 — Website Redesign & Modernization',
    name: 'Website Redesign & Modernization',
    displayTitle: 'Website Redesign',
    slug: { _type: 'slug', current: 'website-redesign' },
    shortDescription:
      'Modernize outdated or slow websites into crisp Next.js or Astro experiences while preserving indexed URLs, redirects, and search equity.',
    category: 'modernization_support',
    icon: 'refresh',
    featured: false,
    displayOrder: 5,
    heroEyebrow: 'Conversion & UX Modernization',
    heroHeading: 'Website Redesign & Performance Modernization Without Losing SEO',
    heroDescription:
      'Upgrade an outdated, slow, or low-converting website into a crisp mobile-first product experience while preserving your existing indexed URLs.',
    primaryCtaLabel: 'Plan Your Redesign',
    secondaryCtaLabel: 'View Selected Work',
    technologyStack: ['Next.js', 'Astro', 'TypeScript', 'Tailwind CSS', 'Sanity CMS'],
    seo: {
      seoTitle: 'Website Redesign & Performance Optimization | Novastaq Studio',
      metaDescription:
        'Modernize outdated websites into fast Next.js or Astro experiences while preserving URLs, redirects, and organic search equity.',
      primaryKeyword: 'website redesign modernization',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-react-nextjs-development',
    _type: 'service',
    administrativeTitle: '06 — React & Next.js Development',
    name: 'React & Next.js Development',
    displayTitle: 'React & Next.js',
    slug: { _type: 'slug', current: 'react-nextjs-development' },
    shortDescription:
      'Dedicated senior React, Next.js App Router, and strict TypeScript engineering for complex dashboards, design systems, and SSR apps.',
    category: 'product_saas',
    icon: 'code',
    featured: false,
    displayOrder: 6,
    heroEyebrow: 'Frontend & Full-Stack Engineering',
    heroHeading: 'Senior React, Next.js & TypeScript Engineering On Demand',
    heroDescription:
      'Work directly with a senior React and Next.js specialist to architect scalable frontends, complex dashboards, design systems, and SSR storefronts.',
    primaryCtaLabel: 'Discuss React / Next.js Work',
    secondaryCtaLabel: 'Inspect Case Studies',
    technologyStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL', 'Socket.IO'],
    seo: {
      seoTitle: 'Senior React & Next.js Development Services | Novastaq Studio',
      metaDescription:
        'Hire a senior React, Next.js (App Router, SSR/SSG), and TypeScript engineer for production SaaS, dashboards, and headless CMS builds.',
      primaryKeyword: 'react nextjs development services',
      searchIntent: 'commercial_service',
    },
  },
  {
    _id: 'drafts.service-website-maintenance',
    _type: 'service',
    administrativeTitle: '07 — Website Maintenance & Technical Support',
    name: 'Website Maintenance & Technical Support',
    displayTitle: 'Website Maintenance',
    slug: { _type: 'slug', current: 'website-maintenance' },
    shortDescription:
      'Ongoing technical partnership for Next.js, React, Astro, and Sanity websites — covering feature iterations, security updates, and SEO hygiene.',
    category: 'modernization_support',
    icon: 'shield',
    featured: false,
    displayOrder: 7,
    heroEyebrow: 'Ongoing Technical Support',
    heroHeading: 'Ongoing Website Maintenance, Performance Audits & Technical Partnership',
    heroDescription:
      'Keep your production website or SaaS fast, secure, and evolving every month with direct access to a senior engineer and zero long-term lock-in.',
    primaryCtaLabel: 'Discuss Ongoing Support',
    secondaryCtaLabel: 'Explore Services',
    technologyStack: ['Next.js', 'Astro', 'React', 'Sanity CMS', 'Netlify', 'Vercel'],
    seo: {
      seoTitle: 'Website Maintenance & Technical Retainer | Novastaq Studio',
      metaDescription:
        'Month-to-month technical partnership for Next.js, React, Astro, and Sanity websites: continuous feature sprints and technical SEO hygiene.',
      primaryKeyword: 'website maintenance technical retainer',
      searchIntent: 'commercial_service',
    },
  },
];

const INDUSTRY_DRAFTS = [
  {
    _id: 'drafts.industry-dental',
    _type: 'industry',
    administrativeTitle: '01 — Dental & Healthcare',
    name: 'Dental & Healthcare',
    slug: { _type: 'slug', current: 'dental' },
    shortDescription:
      'Fast, mobile-first websites for dental clinics and healthcare practices featuring treatment pages, doctor profiles, and direct appointment inquiry flows.',
    featured: true,
    displayOrder: 1,
    heroEyebrow: 'Healthcare & Dental Clinics',
    heroHeading: 'High-Trust Website Development for Dental Clinics & Healthcare Practices',
    heroDescription:
      'Patients choose clinics that feel clean, trustworthy, and effortless to book on mobile. We build fast healthcare websites structured for treatment discovery and direct inquiries.',
  },
  {
    _id: 'drafts.industry-travel',
    _type: 'industry',
    administrativeTitle: '02 — Travel & Tourism',
    name: 'Travel & Tourism',
    slug: { _type: 'slug', current: 'travel' },
    shortDescription:
      'Direct-booking websites for travel agencies and tour operators featuring itinerary pages, tour packages, and WhatsApp lead capture.',
    featured: true,
    displayOrder: 2,
    heroEyebrow: 'Travel & Tour Operators',
    heroHeading: 'Direct-Booking Website Development for Travel Agencies & Tour Operators',
    heroDescription:
      'Stop losing high-margin bookings to third-party marketplaces. We build visual, fast-loading travel websites that showcase itineraries clearly.',
  },
  {
    _id: 'drafts.industry-real-estate',
    _type: 'industry',
    administrativeTitle: '03 — Real Estate & Architecture',
    name: 'Real Estate & Architecture',
    slug: { _type: 'slug', current: 'real-estate' },
    shortDescription:
      'High-performance real estate websites with filterable property listings, editorial project showcases, and qualified buyer lead capture.',
    featured: true,
    displayOrder: 3,
    heroEyebrow: 'Real Estate & Property Developers',
    heroHeading: 'Luxury Real Estate & Property Showcase Website Development',
    heroDescription:
      'High-ticket property buyers judge developer credibility within seconds. We build editorial, fast real estate platforms with filterable listings and qualified inquiry flows.',
  },
  {
    _id: 'drafts.industry-restaurants',
    _type: 'industry',
    administrativeTitle: '04 — Restaurants & Hospitality',
    name: 'Restaurants & Hospitality',
    slug: { _type: 'slug', current: 'restaurants' },
    shortDescription:
      'Modern restaurant websites, multilingual digital QR menus, table ordering workflows, and hospitality SaaS engineering backed by Tablory.',
    featured: true,
    displayOrder: 4,
    heroEyebrow: 'Restaurants, Cafes & Hospitality',
    heroHeading: 'Restaurant Websites, Digital QR Menus & Hospitality Ordering Systems',
    heroDescription:
      'Replace clunky PDF menus with fast restaurant websites, instant QR digital menus, and streamlined kitchen & customer inquiry workflows.',
  },
  {
    _id: 'drafts.industry-startups',
    _type: 'industry',
    administrativeTitle: '05 — Startups & SaaS',
    name: 'Startups & SaaS',
    slug: { _type: 'slug', current: 'startups' },
    shortDescription:
      'MVP and full-stack product engineering for startups & SaaS founders — multi-tenant auth, billing, dashboards, and applied AI workflows.',
    featured: true,
    displayOrder: 5,
    heroEyebrow: 'Startups & B2B SaaS',
    heroHeading: 'MVP & Full-Stack Product Engineering for Startups & SaaS Founders',
    heroDescription:
      'Move from product spec to live paying customers without hiring friction. We engineer scalable multi-tenant SaaS platforms, dashboards, and AI features.',
  },
];

async function run() {
  const allDocs = [...SERVICE_DRAFTS, ...INDUSTRY_DRAFTS];
  if (!isWrite) {
    console.log(`[DRY RUN] Would create ${allDocs.length} draft documents (7 services + 5 industries) if not already present:`);
    for (const d of allDocs) {
      console.log(`  - ${d._id} (${d._type}: /${d._type === 'service' ? 'services' : 'industries'}/${d.slug.current})`);
    }
    console.log('\nTo write drafts to Sanity Studio (never auto-publishes), run:');
    console.log('  SANITY_WRITE_TOKEN=<token> node scripts/seed-services-industries.mjs --write-drafts');
    return;
  }

  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) {
    console.error('Error: SANITY_WRITE_TOKEN is required for --write-drafts.');
    process.exit(1);
  }

  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  for (const doc of allDocs) {
    await client.createIfNotExists(doc);
    console.log(`[DRAFT CREATED OR PRESERVED] ${doc._id}`);
  }
  console.log('\nDone. Open Sanity Studio to review, attach related projects/templates, and publish.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
