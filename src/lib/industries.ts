import { useSanityClient, groq } from "astro-sanity";
import { client as fallbackSanityClient } from "./sanityClient.js";
import { INDUSTRY_SOLUTIONS, type IndustrySolution } from "../data/industries";
import { SEO_GROQ_PROJECTION, type SanitySeoData } from "./seo/resolveSeo";
import {
  STORY_MODULES_GROQ_PROJECTION,
  type ProductThemeTokens,
  type StoryModuleData,
} from "./storytelling/types";
import { fetchAllTemplates, type TemplateItem } from "./templates";

export interface IndustryStructuredItem {
  title: string;
  description: string;
}

export interface IndustryDocument {
  _id?: string;
  _updatedAt?: string;
  slug: string;
  name: string;
  shortDescription: string;
  coverImageUrl?: string;
  coverImageAlt?: string;
  featured: boolean;
  displayOrder: number;
  heroEyebrow: string;
  heroHeading: string;
  heroDescription: string;
  heroMediaUrl?: string;
  heroMediaAlt?: string;
  businessProblems: IndustryStructuredItem[];
  relevantSolutions: IndustryStructuredItem[];
  capabilities: IndustryStructuredItem[];
  targetAudiences: string[];
  recommendedServiceSlug: string;
  relatedServices: Array<{ slug: string; title: string; summary: string; href: string }>;
  relatedProjects: any[];
  relatedTemplates: TemplateItem[];
  faqs: Array<{ question: string; answer: string }>;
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

// Real published Sanity projects & templates mapped per industry during transition (zero resume employer mentions)
const TRANSITIONAL_INDUSTRY_PROJECTS: Record<string, string[]> = {
  restaurants: ["tablory-multi-tenant-qr-menu-saas"],
  startups: [
    "sawt-swt-ai-powered-market-research-and-synthetic-survey-saas",
    "tablory-multi-tenant-qr-menu-saas",
    "quillset",
  ],
};

const TRANSITIONAL_INDUSTRY_TEMPLATES: Record<string, string[]> = {
  dental: ["lumina-dental-premium-dental-website-template"],
  travel: ["traveli-pro"],
  "real-estate": ["apex-luxury-ultra-luxury-real-estate-and-architectural-web-template"],
};

const INDUSTRY_PROJECTION = `{
  _id,
  _updatedAt,
  name,
  "slug": slug.current,
  shortDescription,
  coverImage{ alt, asset->{ url } },
  featured,
  displayOrder,
  heroEyebrow,
  heroHeading,
  heroDescription,
  heroMedia{ alt, asset->{ url } },
  businessProblems[]{ title, description },
  relevantSolutions[]{ title, description },
  capabilities[]{ title, description },
  targetAudiences,
  relatedServices[]->{ name, displayTitle, "slug": slug.current, shortDescription },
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

function normalizeSanityIndustry(doc: any): IndustryDocument {
  const slug = String(doc?.slug || doc?.slug?.current || "").trim();
  const name = String(doc?.name || "Industry Solution").trim();
  const relatedServices = Array.isArray(doc?.relatedServices)
    ? doc.relatedServices
        .filter((s: any) => s?.slug)
        .map((s: any) => ({
          slug: s.slug,
          title: s.displayTitle || s.name,
          summary: s.shortDescription || "",
          href: `/services/${s.slug}`,
        }))
    : [];

  const recommendedServiceSlug =
    doc?.conversionCta?.contactServicePreselect ||
    relatedServices[0]?.slug ||
    "web-development";

  return {
    _id: doc._id,
    _updatedAt: doc._updatedAt,
    slug,
    name,
    shortDescription: String(doc?.shortDescription || doc?.heroDescription || "").trim(),
    coverImageUrl: doc?.coverImage?.asset?.url || undefined,
    coverImageAlt: doc?.coverImage?.alt || `${name} solution`,
    featured: Boolean(doc?.featured),
    displayOrder: typeof doc?.displayOrder === "number" ? doc.displayOrder : 10,
    heroEyebrow: String(doc?.heroEyebrow || name),
    heroHeading: String(doc?.heroHeading || name),
    heroDescription: String(doc?.heroDescription || doc?.shortDescription || ""),
    heroMediaUrl: doc?.heroMedia?.asset?.url || undefined,
    heroMediaAlt: doc?.heroMedia?.alt || `${name} preview`,
    businessProblems: Array.isArray(doc?.businessProblems)
      ? doc.businessProblems.filter((p: any) => p?.title && p?.description)
      : [],
    relevantSolutions: Array.isArray(doc?.relevantSolutions)
      ? doc.relevantSolutions.filter((s: any) => s?.title && s?.description)
      : [],
    capabilities: Array.isArray(doc?.capabilities)
      ? doc.capabilities.filter((c: any) => c?.title && c?.description)
      : [],
    targetAudiences: Array.isArray(doc?.targetAudiences)
      ? doc.targetAudiences.map((a: any) => String(a).trim()).filter(Boolean)
      : [],
    recommendedServiceSlug,
    relatedServices,
    relatedProjects: Array.isArray(doc?.relatedProjects)
      ? doc.relatedProjects.filter((p: any) => p && p.slug)
      : [],
    relatedTemplates: Array.isArray(doc?.relatedTemplates)
      ? doc.relatedTemplates.filter((t: any) => t && t.slug)
      : [],
    faqs: Array.isArray(doc?.faqs)
      ? doc.faqs.filter((f: any) => f?.question && f?.answer)
      : [],
    conversionCta: {
      heading: doc?.conversionCta?.heading || `Building for ${name.toLowerCase()}?`,
      description:
        doc?.conversionCta?.description ||
        `Share your workflow and business goals to plan a tailored ${name.toLowerCase()} website or application.`,
      ctaLabel: doc?.conversionCta?.ctaLabel || "Discuss Your Project",
      contactServicePreselect: recommendedServiceSlug,
    },
    seo: doc?.seo || null,
    productTheme: doc?.productTheme || null,
    storyModules: Array.isArray(doc?.storyModules) ? doc.storyModules : [],
    source: "sanity",
  };
}

function adaptTransitionalIndustry(ind: IndustrySolution, idx: number): IndustryDocument {
  return {
    slug: ind.slug,
    name: ind.shortTitle,
    shortDescription: ind.summary,
    featured: true,
    displayOrder: idx + 1,
    heroEyebrow: ind.eyebrow,
    heroHeading: ind.h1,
    heroDescription: ind.summary,
    businessProblems: [],
    relevantSolutions: [],
    capabilities: ind.keyCapabilities.map((c) => ({ title: c.title, description: c.detail })),
    targetAudiences: ind.idealFor,
    recommendedServiceSlug: ind.recommendedServiceSlug,
    relatedServices: [],
    relatedProjects: [],
    relatedTemplates: [],
    faqs: ind.faqs,
    conversionCta: {
      heading: `Building for ${ind.shortTitle.toLowerCase()}?`,
      description: `Share your business goals and workflow to discuss a tailored ${ind.shortTitle.toLowerCase()} build.`,
      ctaLabel: "Discuss Your Project",
      contactServicePreselect: ind.recommendedServiceSlug,
    },
    seo: {
      seoTitle: ind.metaTitle,
      metaDescription: ind.metaDescription,
      searchIntent: "industry_solution",
    },
    source: "transitional",
  };
}

export async function fetchAllIndustries(): Promise<IndustryDocument[]> {
  const cmsDocs = await fetchSafe<any[]>(
    groq`*[_type == "industry" && !(_id in path("drafts.**")) && defined(slug.current)] | order(displayOrder asc, _createdAt asc) ${INDUSTRY_PROJECTION}`
  );

  if (Array.isArray(cmsDocs) && cmsDocs.length > 0) {
    return cmsDocs.map(normalizeSanityIndustry);
  }

  return INDUSTRY_SOLUTIONS.map((ind, idx) => adaptTransitionalIndustry(ind, idx));
}

export async function fetchIndustryBySlug(
  slug: string,
  previewClient?: { fetch: (q: string, p?: Record<string, any>) => Promise<any> } | null
): Promise<IndustryDocument | null> {
  const cleanSlug = String(slug || "").replace(/^\/+|\/+$/g, "").trim();
  if (!cleanSlug) return null;

  if (previewClient) {
    try {
      const draftDoc = await previewClient.fetch(
        groq`*[_type == "industry" && slug.current == $slug][0] ${INDUSTRY_PROJECTION}`,
        { slug: cleanSlug }
      );
      if (draftDoc) return normalizeSanityIndustry(draftDoc);
    } catch (err) {
      console.error("[Industry Preview] Draft fetch failed:", err);
    }
  }

  const cmsCount = await fetchSafe<number>(
    groq`count(*[_type == "industry" && !(_id in path("drafts.**")) && defined(slug.current)])`
  );

  if (typeof cmsCount === "number" && cmsCount > 0) {
    const doc = await fetchSafe<any>(
      groq`*[_type == "industry" && !(_id in path("drafts.**")) && slug.current == $slug][0] ${INDUSTRY_PROJECTION}`,
      { slug: cleanSlug }
    );
    return doc ? normalizeSanityIndustry(doc) : null;
  }

  const staticIdx = INDUSTRY_SOLUTIONS.findIndex((i) => i.slug === cleanSlug);
  if (staticIdx === -1) return null;

  const adapted = adaptTransitionalIndustry(INDUSTRY_SOLUTIONS[staticIdx], staticIdx);

  // Dynamically hydrate real Sanity projects & templates (eliminating Nasya IT / Scube.co static text)
  const projSlugs = TRANSITIONAL_INDUSTRY_PROJECTS[cleanSlug] || [];
  if (projSlugs.length > 0) {
    const realProjects = await fetchSafe<any[]>(
      groq`*[_type == "projects" && !(_id in path("drafts.**")) && slug.current in $slugs]{
        _id, _type, projectName, displayTitle, subtitle, "slug": slug.current,
        excerpt, category, tags, techStack, role, projectCategory, ownershipType,
        engagementType, individualRole, contributionSummary, attribution, publicProductUrl,
        projectStatus, BackgroundImage{ asset->{ url } }, FeatureImage{ asset->{ url } },
        demoVideo{ asset->{ url } }
      }`,
      { slugs: projSlugs }
    );
    if (Array.isArray(realProjects)) {
      adapted.relatedProjects = realProjects;
    }
  }

  const tplSlugs = TRANSITIONAL_INDUSTRY_TEMPLATES[cleanSlug] || [];
  if (tplSlugs.length > 0) {
    try {
      const allTemplates = await fetchAllTemplates();
      adapted.relatedTemplates = allTemplates.filter((t) => tplSlugs.includes(t.slug.current));
    } catch {}
  }

  return adapted;
}
