import { useSanityClient, groq } from "astro-sanity";
import { client as fallbackSanityClient } from "./sanityClient.js";
import { COMMERCIAL_SERVICES, type CommercialService } from "../data/services";
import { SEO_GROQ_PROJECTION, type SanitySeoData } from "./seo/resolveSeo";
import {
  STORY_MODULES_GROQ_PROJECTION,
  type ProductThemeTokens,
  type StoryModuleData,
} from "./storytelling/types";
import { fetchAllTemplates, type TemplateItem } from "./templates";

export interface ServiceStructuredItem {
  title: string;
  description: string;
  icon?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
  duration?: string;
}

export interface ServicePricingConfig {
  engagementModel?: string;
  engagementLabel?: string;
  startingPrice?: number;
  currency?: string;
  billingUnit?: string;
  formattedPrice?: string;
  scopeDescription?: string;
  pricingCtaLabel?: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceRelatedLink {
  slug: string;
  title: string;
  summary: string;
  href: string;
}

export interface ServiceDocument {
  _id?: string;
  _updatedAt?: string;
  slug: string;
  name: string;
  displayTitle: string;
  shortDescription: string;
  category: string;
  categoryLabel: string;
  icon: string;
  coverImageUrl?: string;
  coverImageAlt?: string;
  featured: boolean;
  displayOrder: number;
  heroEyebrow: string;
  heroHeading: string;
  heroDescription: string;
  heroMediaUrl?: string;
  heroMediaAlt?: string;
  heroMediaCaption?: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  businessProblems: ServiceStructuredItem[];
  capabilities: ServiceStructuredItem[];
  deliverables: ServiceStructuredItem[];
  targetAudiences: ServiceStructuredItem[];
  technologyStack: string[];
  deliveryProcess: ServiceProcessStep[];
  pricing: ServicePricingConfig | null;
  relatedProjects: any[];
  relatedTemplates: TemplateItem[];
  relatedServices: ServiceRelatedLink[];
  relatedIndustries: ServiceRelatedLink[];
  relatedBlogs: ServiceRelatedLink[];
  faqs: ServiceFaqItem[];
  conversionCta: {
    heading: string;
    description: string;
    ctaLabel: string;
    contactServicePreselect: string;
  };
  seo?: SanitySeoData | null;
  productTheme?: ProductThemeTokens | null;
  storyModules?: StoryModuleData[];
  source: "sanity" | "transitional";
}

const CATEGORY_LABELS: Record<string, string> = {
  web_engineering: "Web Engineering",
  product_saas: "Product & SaaS Engineering",
  applied_ai: "Applied AI Engineering",
  agency_partnerships: "Agency Partnerships",
  modernization_support: "Modernization & Support",
};

const ENGAGEMENT_LABELS: Record<string, string> = {
  fixed_scope: "Fixed-Scope Project",
  monthly_retainer: "Monthly Retainer",
  sprint_based: "Weekly Sprints",
  custom_scope: "Custom Scope",
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};

// Real published Sanity project/template slugs for transitional mapping (zero resume-derived employer proof)
const TRANSITIONAL_RELATED_PROJECT_SLUGS: Record<string, string[]> = {
  "web-development": [
    "cxisuite-insights-customer-experience-analytics-website",
    "tanujbuilds-astro-sanity-portfolio",
  ],
  "saas-development": [
    "sawt-swt-ai-powered-market-research-and-synthetic-survey-saas",
    "tablory-multi-tenant-qr-menu-saas",
    "quillset",
  ],
  "ai-integration": [
    "sawt-swt-ai-powered-market-research-and-synthetic-survey-saas",
    "omenixa-autonomous-ai-receptionist-and-omnichannel-crm",
  ],
  "white-label-development": [
    "cxisuite-insights-customer-experience-analytics-website",
  ],
  "website-redesign": [
    "cxisuite-insights-customer-experience-analytics-website",
  ],
  "react-nextjs-development": [
    "sawt-swt-ai-powered-market-research-and-synthetic-survey-saas",
    "tablory-multi-tenant-qr-menu-saas",
  ],
  "website-maintenance": [],
};

const TRANSITIONAL_RELATED_TEMPLATE_SLUGS: Record<string, string[]> = {
  "web-development": [
    "traveli-pro",
    "lumina-dental-premium-dental-website-template",
    "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template",
  ],
  "white-label-development": [
    "traveli-pro",
    "lumina-dental-premium-dental-website-template",
  ],
};

const TRANSITIONAL_TECH_STACK: Record<string, string[]> = {
  "web-development": ["Next.js", "Astro", "React", "TypeScript", "Tailwind CSS", "Sanity CMS"],
  "saas-development": ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Socket.IO"],
  "ai-integration": ["OpenAI", "Google Gemini", "Anthropic Claude", "TypeScript", "Node.js", "PostgreSQL"],
  "white-label-development": ["React", "Next.js", "Astro", "TypeScript", "Tailwind CSS", "Sanity CMS"],
  "website-redesign": ["Next.js", "Astro", "TypeScript", "Tailwind CSS", "Sanity CMS"],
  "react-nextjs-development": ["React", "Next.js", "TypeScript", "Tailwind CSS", "GraphQL", "Socket.IO"],
  "website-maintenance": ["Next.js", "Astro", "React", "Sanity CMS", "TypeScript", "Netlify"],
};

const TRANSITIONAL_CATEGORY_MAP: Record<string, string> = {
  "web-development": "web_engineering",
  "saas-development": "product_saas",
  "ai-integration": "applied_ai",
  "white-label-development": "agency_partnerships",
  "website-redesign": "modernization_support",
  "react-nextjs-development": "product_saas",
  "website-maintenance": "modernization_support",
};

const TRANSITIONAL_ICON_MAP: Record<string, string> = {
  "web-development": "globe",
  "saas-development": "layers",
  "ai-integration": "sparkles",
  "white-label-development": "handshake",
  "website-redesign": "refresh",
  "react-nextjs-development": "code",
  "website-maintenance": "shield",
};

const SERVICE_DETAIL_PROJECTION = `{
  _id,
  _updatedAt,
  name,
  displayTitle,
  "slug": slug.current,
  shortDescription,
  category,
  icon,
  coverImage{ alt, asset->{ url } },
  featured,
  displayOrder,
  heroEyebrow,
  heroHeading,
  heroDescription,
  heroMedia{ alt, caption, asset->{ url } },
  primaryCtaLabel,
  secondaryCtaLabel,
  businessProblems[]{ title, description },
  capabilities[]{ title, description, icon, image{ alt, asset->{ url } } },
  deliverables[]{ title, description },
  targetAudiences[]{ title, description },
  technologyStack,
  deliveryProcess[]{ title, description, duration },
  pricing,
  relatedProjects[]->{
    _id, _type, projectName, displayTitle, subtitle, "slug": slug.current,
    excerpt, category, tags, techStack, role, projectCategory, ownershipType,
    engagementType, individualRole, contributionSummary, attribution, publicProductUrl,
    projectStatus, BackgroundImage{ asset->{ url } }, FeatureImage{ asset->{ url } },
    demoVideo{ asset->{ url } }
  },
  relatedTemplates[]->{
    _id, _type, templateName, displayName, "slug": slug.current, tagline,
    category, price, currency, demoLink, gumroadLink, tags,
    thumbnailImage{ asset->{ url } }, BackgroundImage{ asset->{ url } },
    demoVideo{ asset->{ url } }, demoVideoUrl
  },
  relatedServices[]->{ name, displayTitle, "slug": slug.current, shortDescription },
  relatedIndustries[]->{ name, "slug": slug.current, shortDescription },
  relatedBlogs[]->{ projectName, "slug": slug.current, excerpt },
  faqs[]{ question, answer },
  conversionCta,
  ${SEO_GROQ_PROJECTION},
  ${STORY_MODULES_GROQ_PROJECTION}
}`;

async function fetchSafe<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  try {
    const client = useSanityClient();
    const res = await client.fetch(query, params);
    if (res !== null && res !== undefined) return res as T;
  } catch {}
  try {
    return (await fallbackSanityClient.fetch(query, params)) as T;
  } catch {
    return null;
  }
}

function formatPricing(raw: any): ServicePricingConfig | null {
  if (!raw || typeof raw !== "object") return null;
  const hasPrice = typeof raw.startingPrice === "number" && raw.startingPrice > 0;
  const hasModel = Boolean(raw.engagementModel || raw.scopeDescription);
  if (!hasPrice && !hasModel) return null;

  const currency = String(raw.currency || "USD").toUpperCase();
  const sym = CURRENCY_SYMBOLS[currency] || `${currency} `;
  const unit = raw.billingUnit ? ` / ${raw.billingUnit}` : "";
  const formattedPrice = hasPrice
    ? `Starting at ${sym}${Number(raw.startingPrice).toLocaleString("en-US")} ${currency}${unit}`
    : undefined;

  return {
    engagementModel: raw.engagementModel || undefined,
    engagementLabel: raw.engagementModel ? ENGAGEMENT_LABELS[raw.engagementModel] || raw.engagementModel : undefined,
    startingPrice: hasPrice ? Number(raw.startingPrice) : undefined,
    currency,
    billingUnit: raw.billingUnit || undefined,
    formattedPrice,
    scopeDescription: raw.scopeDescription || undefined,
    pricingCtaLabel: raw.pricingCtaLabel || undefined,
  };
}

function normalizeSanityService(doc: any): ServiceDocument {
  const slug = String(doc?.slug || doc?.slug?.current || "").trim();
  const name = String(doc?.name || "Engineering Service").trim();
  const displayTitle = String(doc?.displayTitle || name).trim();
  const category = String(doc?.category || "web_engineering");

  return {
    _id: doc._id,
    _updatedAt: doc._updatedAt,
    slug,
    name,
    displayTitle,
    shortDescription: String(doc?.shortDescription || doc?.heroDescription || "").trim(),
    category,
    categoryLabel: CATEGORY_LABELS[category] || category,
    icon: String(doc?.icon || "layers"),
    coverImageUrl: doc?.coverImage?.asset?.url || undefined,
    coverImageAlt: doc?.coverImage?.alt || `${displayTitle} overview`,
    featured: Boolean(doc?.featured),
    displayOrder: typeof doc?.displayOrder === "number" ? doc.displayOrder : 10,
    heroEyebrow: String(doc?.heroEyebrow || CATEGORY_LABELS[category] || "Novastaq Services"),
    heroHeading: String(doc?.heroHeading || name),
    heroDescription: String(doc?.heroDescription || doc?.shortDescription || ""),
    heroMediaUrl: doc?.heroMedia?.asset?.url || undefined,
    heroMediaAlt: doc?.heroMedia?.alt || `${displayTitle} showcase`,
    heroMediaCaption: doc?.heroMedia?.caption || undefined,
    primaryCtaLabel: String(doc?.primaryCtaLabel || "Discuss Your Project"),
    secondaryCtaLabel: String(doc?.secondaryCtaLabel || "View Case Studies"),
    businessProblems: Array.isArray(doc?.businessProblems)
      ? doc.businessProblems.filter((p: any) => p?.title && p?.description)
      : [],
    capabilities: Array.isArray(doc?.capabilities)
      ? doc.capabilities
          .filter((c: any) => c?.title && c?.description)
          .map((c: any) => ({
            title: c.title,
            description: c.description,
            icon: c.icon,
            imageUrl: c?.image?.asset?.url,
            imageAlt: c?.image?.alt || c.title,
          }))
      : [],
    deliverables: Array.isArray(doc?.deliverables)
      ? doc.deliverables.filter((d: any) => d?.title && d?.description)
      : [],
    targetAudiences: Array.isArray(doc?.targetAudiences)
      ? doc.targetAudiences.filter((t: any) => t?.title && t?.description)
      : [],
    technologyStack: Array.isArray(doc?.technologyStack)
      ? doc.technologyStack.map((s: any) => String(s).trim()).filter(Boolean)
      : [],
    deliveryProcess: Array.isArray(doc?.deliveryProcess)
      ? doc.deliveryProcess.filter((st: any) => st?.title && st?.description)
      : [],
    pricing: formatPricing(doc?.pricing),
    relatedProjects: Array.isArray(doc?.relatedProjects)
      ? doc.relatedProjects.filter((p: any) => p && p.slug)
      : [],
    relatedTemplates: Array.isArray(doc?.relatedTemplates)
      ? doc.relatedTemplates.filter((t: any) => t && t.slug)
      : [],
    relatedServices: Array.isArray(doc?.relatedServices)
      ? doc.relatedServices
          .filter((s: any) => s?.slug)
          .map((s: any) => ({
            slug: s.slug,
            title: s.displayTitle || s.name,
            summary: s.shortDescription || "",
            href: `/services/${s.slug}`,
          }))
      : [],
    relatedIndustries: Array.isArray(doc?.relatedIndustries)
      ? doc.relatedIndustries
          .filter((i: any) => i?.slug)
          .map((i: any) => ({
            slug: i.slug,
            title: i.name,
            summary: i.shortDescription || "",
            href: `/industries/${i.slug}`,
          }))
      : [],
    relatedBlogs: Array.isArray(doc?.relatedBlogs)
      ? doc.relatedBlogs
          .filter((b: any) => b?.slug)
          .map((b: any) => ({
            slug: b.slug,
            title: b.projectName || "Engineering Article",
            summary: "",
            href: `/blogs/${b.slug}`,
          }))
      : [],
    faqs: Array.isArray(doc?.faqs)
      ? doc.faqs.filter((f: any) => f?.question && f?.answer)
      : [],
    conversionCta: {
      heading: doc?.conversionCta?.heading || `Planning a ${displayTitle.toLowerCase()} project?`,
      description:
        doc?.conversionCta?.description ||
        `Share your requirements, timeline, and existing setup to plan a practical scope for ${displayTitle.toLowerCase()}.`,
      ctaLabel: doc?.conversionCta?.ctaLabel || "Discuss Your Project",
      contactServicePreselect: doc?.conversionCta?.contactServicePreselect || slug,
    },
    seo: doc?.seo || null,
    productTheme: doc?.productTheme || null,
    storyModules: Array.isArray(doc?.storyModules) ? doc.storyModules : [],
    source: "sanity",
  };
}

function adaptTransitionalService(svc: CommercialService, idx: number): ServiceDocument {
  const catKey = TRANSITIONAL_CATEGORY_MAP[svc.slug] || "web_engineering";
  const cleanedFaqs = svc.faqs.filter((f) => !/how much does.*cost/i.test(f.question));

  return {
    slug: svc.slug,
    name: svc.shortTitle,
    displayTitle: svc.shortTitle,
    shortDescription: svc.valueProp,
    category: catKey,
    categoryLabel: CATEGORY_LABELS[catKey] || svc.category,
    icon: TRANSITIONAL_ICON_MAP[svc.slug] || "layers",
    featured: idx < 4,
    displayOrder: idx + 1,
    heroEyebrow: CATEGORY_LABELS[catKey] || svc.category,
    heroHeading: svc.h1,
    heroDescription: svc.valueProp,
    primaryCtaLabel: "Discuss Your Project",
    secondaryCtaLabel: "View Case Studies",
    businessProblems: svc.problems.map((p, i) => ({
      title: `Challenge ${String(i + 1).padStart(2, "0")}`,
      description: p,
    })),
    capabilities: svc.capabilities.map((cap) => ({
      title: cap,
      description: `Production-grade ${cap.toLowerCase()} engineered with strict TypeScript and maintainable architecture.`,
    })),
    deliverables: svc.deliverables.map((d, i) => ({
      title: `Deliverable ${String(i + 1).padStart(2, "0")}`,
      description: d,
    })),
    targetAudiences: svc.idealFor.map((item, i) => ({
      title: `Profile ${String(i + 1).padStart(2, "0")}`,
      description: item,
    })),
    technologyStack: TRANSITIONAL_TECH_STACK[svc.slug] || ["TypeScript", "React", "Next.js"],
    deliveryProcess: [
      { title: "Discovery & Scope", description: "Lock requirements, architecture, and milestone schedule in writing." },
      { title: "Design & Architecture", description: "Responsive layouts, database/CMS schema, and API contracts." },
      { title: "Iterative Engineering", description: "Clean TypeScript implementation deployed regularly to private staging." },
      { title: "QA & Launch Handover", description: "Accessibility, technical SEO, and production deployment on your accounts." },
    ],
    // Never render unverified hardcoded pricing by default
    pricing: null,
    relatedProjects: [],
    relatedTemplates: [],
    relatedServices: svc.relatedSlugs
      .map((rs) => COMMERCIAL_SERVICES.find((c) => c.slug === rs))
      .filter((c): c is CommercialService => Boolean(c))
      .map((c) => ({
        slug: c.slug,
        title: c.shortTitle,
        summary: c.valueProp,
        href: `/services/${c.slug}`,
      })),
    relatedIndustries: [],
    relatedBlogs: [],
    faqs: cleanedFaqs,
    conversionCta: {
      heading: `Planning a ${svc.shortTitle.toLowerCase()} project?`,
      description: `Share your goals, timeline, and technical stack to scope your ${svc.shortTitle.toLowerCase()} build.`,
      ctaLabel: "Discuss Your Project",
      contactServicePreselect: svc.slug,
    },
    seo: {
      seoTitle: svc.metaTitle,
      metaDescription: svc.metaDescription,
      searchIntent: "commercial_service",
    },
    source: "transitional",
  };
}

/**
 * Fetches all published Sanity `service` documents.
 * Falls back to cleaned transitional data ONLY when Sanity has 0 published `service` documents.
 */
export async function fetchAllServices(): Promise<ServiceDocument[]> {
  const cmsDocs = await fetchSafe<any[]>(
    groq`*[_type == "service" && !(_id in path("drafts.**")) && defined(slug.current)] | order(displayOrder asc, _createdAt asc) ${SERVICE_DETAIL_PROJECTION}`
  );

  if (Array.isArray(cmsDocs) && cmsDocs.length > 0) {
    return cmsDocs.map(normalizeSanityService);
  }

  return COMMERCIAL_SERVICES.map((svc, idx) => adaptTransitionalService(svc, idx));
}

/**
 * Fetches a single published service by slug.
 * Unknown/unpublished slugs ALWAYS return null (for genuine HTTP 404 handling).
 * In transitional mode, dynamically hydrates real published Sanity projects & templates (zero resume-derived cards).
 */
export async function fetchServiceBySlug(
  slug: string,
  previewClient?: { fetch: (q: string, p?: Record<string, any>) => Promise<any> } | null
): Promise<ServiceDocument | null> {
  const cleanSlug = String(slug || "").replace(/^\/+|\/+$/g, "").trim();
  if (!cleanSlug) return null;

  if (previewClient) {
    try {
      const draftDoc = await previewClient.fetch(
        groq`*[_type == "service" && slug.current == $slug][0] ${SERVICE_DETAIL_PROJECTION}`,
        { slug: cleanSlug }
      );
      if (draftDoc) return normalizeSanityService(draftDoc);
    } catch (err) {
      console.error("[Service Preview] Draft fetch failed:", err);
    }
  }

  const cmsCount = await fetchSafe<number>(
    groq`count(*[_type == "service" && !(_id in path("drafts.**")) && defined(slug.current)])`
  );

  if (typeof cmsCount === "number" && cmsCount > 0) {
    const doc = await fetchSafe<any>(
      groq`*[_type == "service" && !(_id in path("drafts.**")) && slug.current == $slug][0] ${SERVICE_DETAIL_PROJECTION}`,
      { slug: cleanSlug }
    );
    return doc ? normalizeSanityService(doc) : null;
  }

  const staticMatchIdx = COMMERCIAL_SERVICES.findIndex((s) => s.slug === cleanSlug);
  if (staticMatchIdx === -1) return null;

  const adapted = adaptTransitionalService(COMMERCIAL_SERVICES[staticMatchIdx], staticMatchIdx);

  // Dynamically hydrate real Sanity projects & templates so zero resume-derived proof ever renders
  const projectSlugs = TRANSITIONAL_RELATED_PROJECT_SLUGS[cleanSlug] || [];
  if (projectSlugs.length > 0) {
    const realProjects = await fetchSafe<any[]>(
      groq`*[_type == "projects" && !(_id in path("drafts.**")) && slug.current in $slugs]{
        _id, _type, projectName, displayTitle, subtitle, "slug": slug.current,
        excerpt, category, tags, techStack, role, projectCategory, ownershipType,
        engagementType, individualRole, contributionSummary, attribution, publicProductUrl,
        projectStatus, BackgroundImage{ asset->{ url } }, FeatureImage{ asset->{ url } },
        demoVideo{ asset->{ url } }
      }`,
      { slugs: projectSlugs }
    );
    if (Array.isArray(realProjects)) {
      adapted.relatedProjects = realProjects;
    }
  }

  const templateSlugs = TRANSITIONAL_RELATED_TEMPLATE_SLUGS[cleanSlug] || [];
  if (templateSlugs.length > 0) {
    try {
      const allTemplates = await fetchAllTemplates();
      adapted.relatedTemplates = allTemplates.filter((t) => templateSlugs.includes(t.slug.current));
    } catch {}
  }

  return adapted;
}

/**
 * Resolves service dropdown options for /contact dynamically from CMS (preserving existing slugs).
 */
export async function fetchServiceOptionsForContact(): Promise<Array<{ slug: string; label: string }>> {
  const services = await fetchAllServices();
  return [
    ...services.map((s) => ({ slug: s.slug, label: s.displayTitle || s.name })),
    { slug: "other", label: "Other / Not Sure Yet" },
  ];
}
