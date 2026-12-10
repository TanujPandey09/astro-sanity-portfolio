import { useSanityClient, groq } from "astro-sanity";
import { client as fallbackSanityClient } from "./sanityClient.js";
import { SEO_GROQ_PROJECTION, type SanitySeoData } from "./seo/resolveSeo";
import {
  STORY_MODULES_GROQ_PROJECTION,
  type ProductThemeTokens,
  type StoryModuleData,
} from "./storytelling/types";

export interface TemplateFaqItem {
  question: string;
  answer: string;
}

export interface TemplateGalleryImage {
  url: string;
  alt: string;
}

export interface TemplateItem {
  _id: string;
  templateName: string;
  displayName: string;
  slug: { current: string };
  tagline?: string;
  price?: string;
  priceNumeric: string;
  originalPrice?: string;
  currency: string;
  gumroadLink?: string;
  demoLink?: string;
  gitHubLink?: string;
  badge?: string;
  featured: boolean;
  category: string;
  categoryLabel: string;
  categoryFilterKey: string;
  tags: string[];
  imageUrl?: string;
  galleryImages: TemplateGalleryImage[];
  demoVideoUrl?: string;
  highlights: string[];
  targetAudience: string[];
  includedPages: string[];
  included: string[];
  licenseSummary: string;
  supportPolicy: string;
  updatePolicy: string;
  faqs: TemplateFaqItem[];
  recommendedServiceSlug: string;
  excerpt?: unknown;
  content?: unknown;
  setupGuide?: unknown;
  productTheme?: ProductThemeTokens | null;
  storyModules?: StoryModuleData[];
  seo?: SanitySeoData | null;
  _createdAt?: string;
  _updatedAt?: string;
}

const TEMPLATE_SLUGS = [
  "lumina-dental-premium-dental-website-template",
  "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template",
];

/** Short, human-readable storefront category labels */
export const CATEGORY_LABELS: Record<string, string> = {
  travel: "Travel",
  "real-estate": "Real Estate",
  healthcare: "Healthcare",
  saas: "SaaS",
  "ai-automation": "AI & Automation",
  portfolio: "Agency & Portfolio",
  ecommerce: "E-Commerce",
  dashboard: "Web App",
  fintech: "Fintech",
  other: "General",
};

/**
 * Normalizes messy or legacy CMS category strings (e.g. "RealEstate . Nextjs Template . Starte Kit")
 * into short, clean storefront filter keys & labels ("real-estate" -> "Real Estate").
 */
export function resolveCleanCategory(
  rawCat?: string,
  slug = "",
  name = ""
): { key: string; label: string } {
  const hay = `${rawCat || ""} ${slug} ${name}`.toLowerCase();
  const cleanRaw = String(rawCat || "").trim().toLowerCase();

  if (cleanRaw === "travel" || hay.includes("travel") || hay.includes("tour")) {
    return { key: "travel", label: "Travel" };
  }
  if (
    cleanRaw === "healthcare" ||
    hay.includes("dental") ||
    hay.includes("healthcare") ||
    hay.includes("clinic")
  ) {
    return { key: "healthcare", label: "Healthcare" };
  }
  if (
    cleanRaw === "real-estate" ||
    hay.includes("real estate") ||
    hay.includes("realestate") ||
    hay.includes("architectural") ||
    hay.includes("property")
  ) {
    return { key: "real-estate", label: "Real Estate" };
  }
  if (CATEGORY_LABELS[cleanRaw]) {
    return { key: cleanRaw, label: CATEGORY_LABELS[cleanRaw] };
  }
  if (hay.includes("saas")) return { key: "saas", label: "SaaS" };
  if (hay.includes("ai")) return { key: "ai-automation", label: "AI & Automation" };
  if (hay.includes("ecommerce") || hay.includes("e-commerce")) {
    return { key: "ecommerce", label: "E-Commerce" };
  }
  return { key: "other", label: "General" };
}

export const formatCategoryLabel = (cat?: string): string => {
  if (!cat) return "General";
  const resolved = resolveCleanCategory(cat);
  return resolved.label;
};

export const isTemplateSlug = (slug: string): boolean => {
  if (!slug) return false;
  return TEMPLATE_SLUGS.includes(slug) || slug.includes("template");
};

export function sanitizePurchaseUrl(raw?: string): string {
  if (!raw || typeof raw !== "string") return "";
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    for (const key of [...parsed.searchParams.keys()]) {
      if (key === "_gl" || key.startsWith("_ga") || key.startsWith("utm_")) {
        parsed.searchParams.delete(key);
      }
    }
    return parsed.toString();
  } catch {
    return "";
  }
}

function formatUsdPrice(raw?: string): { display?: string; numeric: string } {
  if (!raw || typeof raw !== "string") return { display: undefined, numeric: "" };
  const cleaned = raw.trim();
  const numMatch = cleaned.match(/[0-9]+(?:\.[0-9]{1,2})?/);
  if (!numMatch) return { display: undefined, numeric: "" };
  const num = Number(numMatch[0]);
  if (!Number.isFinite(num) || num <= 0) return { display: undefined, numeric: "" };
  const formatted = Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2).replace(/\.00$/, "")}`;
  return { display: formatted, numeric: String(num) };
}

function extractShortDisplayName(fullName: string, explicit?: string): string {
  if (explicit && explicit.trim()) return explicit.trim();
  const trimmed = fullName.trim();
  // Split at editorial separators (" • ", " — ", " - ", " – ") for crisp card & H1 titles
  const parts = trimmed.split(/\s+[•—–-]\s+/);
  if (parts.length > 1 && parts[0].length >= 4 && parts[0].length <= 36) {
    return parts[0].trim();
  }
  return trimmed;
}

function cleanStringList(arr: unknown): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

export const normalizeTemplate = (item: any): TemplateItem => {
  const templateName = String(item.templateName || item.projectName || "Website Template").trim();
  const slugCurrent = String(item.slug?.current || item.slug || "").trim();
  const displayName = extractShortDisplayName(templateName, item.displayName);

  const isApex = slugCurrent.includes("apex-luxury");
  const isLumina = slugCurrent.includes("lumina-dental");

  const { key: categoryFilterKey, label: categoryLabel } = resolveCleanCategory(
    item.category,
    slugCurrent,
    templateName
  );

  // Use genuine CMS prices only; do NOT fabricate struck-through promotional discounts
  const parsedPrice = formatUsdPrice(item.price || (isApex ? "49" : isLumina ? "39" : undefined));
  const parsedOriginal = formatUsdPrice(item.originalPrice);
  const validOriginal =
    parsedOriginal.display &&
    parsedPrice.numeric &&
    Number(parsedOriginal.numeric) > Number(parsedPrice.numeric)
      ? parsedOriginal.display
      : undefined;

  const defaultTagline = isApex
    ? "Architectural real estate website template with property discovery, map views, and responsive editorial layouts."
    : isLumina
      ? "Modern dental clinic website template with treatment pages, doctor profiles, and responsive appointment inquiry UI."
      : "Production-ready React and Next.js website template with clean TypeScript architecture.";

  const defaultHighlights = isApex
    ? [
        "Interactive property showcase with map-based listing views",
        "Architectural typography and refined neutral surface system",
        "Modular React & Tailwind CSS component architecture",
        "Responsive layouts tested across desktop, tablet, and mobile",
      ]
    : isLumina
      ? [
          "Structured treatment pages and specialist doctor profile layouts",
          "Mobile-friendly appointment inquiry interface ready to connect to your backend",
          "Smooth CSS, GSAP, and Framer Motion transitions",
          "Clean Next.js, TypeScript, and Tailwind CSS codebase",
        ]
      : [
          "Clean, modular React and TypeScript component architecture",
          "Responsive layouts across desktop, tablet, and mobile viewports",
          "Structured styling tokens with Tailwind CSS",
        ];

  const defaultIncluded = [
    "Complete React / Next.js source code",
    "Tailwind CSS styling and design tokens",
    "Setup and customization documentation (README)",
    "Standard commercial license (per Gumroad product terms)",
  ];

  // Assemble deduplicated product gallery from thumbnailImage, BackgroundImage, and gallery[]
  const seenUrls = new Set<string>();
  const galleryImages: TemplateGalleryImage[] = [];
  const pushImg = (url?: string, altSuffix = "preview") => {
    if (!url || typeof url !== "string" || seenUrls.has(url)) return;
    seenUrls.add(url);
    galleryImages.push({ url, alt: `${displayName} — ${altSuffix}` });
  };
  pushImg(item.thumbnailImage?.asset?.url, "Primary storefront preview");
  pushImg(item.BackgroundImage?.asset?.url, "Full-page layout preview");
  if (Array.isArray(item.gallery)) {
    item.gallery.forEach((g: any, idx: number) => {
      pushImg(g?.asset?.url, `Screen preview ${idx + 1}`);
    });
  }

  const imageUrl = galleryImages[0]?.url || "";
  const cleanedTags = cleanStringList(item.tags);
  const cleanedHighlights = cleanStringList(item.highlights);
  const cleanedIncluded = cleanStringList(item.included);
  const cleanedAudience = cleanStringList(item.targetAudience);
  const cleanedPages = cleanStringList(item.includedPages);

  const faqs: TemplateFaqItem[] = Array.isArray(item.faqs)
    ? item.faqs
        .filter((f: any) => f?.question && f?.answer)
        .map((f: any) => ({
          question: String(f.question).trim(),
          answer: String(f.answer).trim(),
        }))
    : [];

  return {
    _id: item._id,
    templateName,
    displayName,
    slug: { current: slugCurrent },
    tagline: String(item.tagline || "").trim() || defaultTagline,
    price: parsedPrice.display,
    priceNumeric: parsedPrice.numeric,
    originalPrice: validOriginal,
    currency: String(item.currency || "USD").trim().toUpperCase(),
    gumroadLink: sanitizePurchaseUrl(item.gumroadLink),
    demoLink: sanitizePurchaseUrl(item.demoLink),
    gitHubLink: sanitizePurchaseUrl(item.gitHubLink),
    badge: String(item.badge || "").trim() || undefined,
    featured: Boolean(item.featured),
    category: categoryFilterKey,
    categoryLabel,
    categoryFilterKey,
    tags: cleanedTags.length > 0 ? cleanedTags : ["Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl,
    galleryImages,
    demoVideoUrl: item.demoVideo?.asset?.url || item.demoVideoUrl || undefined,
    highlights: cleanedHighlights.length > 0 ? cleanedHighlights : defaultHighlights,
    targetAudience: cleanedAudience,
    includedPages: cleanedPages,
    included: cleanedIncluded.length > 0 ? cleanedIncluded : defaultIncluded,
    licenseSummary:
      String(item.licenseSummary || "").trim() ||
      "Commercial license included (see Gumroad listing for exact terms)",
    supportPolicy:
      String(item.supportPolicy || "").trim() ||
      "Setup guidance and questions answered directly via email",
    updatePolicy:
      String(item.updatePolicy || "").trim() ||
      "Package updates delivered through your Gumroad library",
    faqs,
    recommendedServiceSlug:
      String(item.recommendedServiceSlug || "").trim() || "web-development",
    excerpt: item.excerpt,
    content: item.templateContent || item.projectcontent,
    setupGuide: item.setupGuide || undefined,
    productTheme: item.productTheme || null,
    storyModules: Array.isArray(item.storyModules) ? item.storyModules : [],
    seo: item.seo || null,
    _createdAt: item._createdAt,
    _updatedAt: item._updatedAt,
  };
};

export async function fetchAllTemplates(): Promise<TemplateItem[]> {
  try {
    const client = useSanityClient() || fallbackSanityClient;

    const newTemplatesQuery = groq`*[_type == "templates" && !(_id in path("drafts.**"))] | order(_createdAt desc){
      ...,
      ${SEO_GROQ_PROJECTION},
      thumbnailImage{ asset->{ url } },
      BackgroundImage{ asset->{ url } },
      demoVideo{ asset->{ url } },
      gallery[]{ asset->{ url } }
    }`;

    const templates = await client.fetch(newTemplatesQuery);

    const legacyTemplatesQuery = groq`*[_type == "projects" && !(_id in path("drafts.**")) && (defined(gumroadLink) || slug.current in [
      "lumina-dental-premium-dental-website-template",
      "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template"
    ])]{
      ...,
      ${SEO_GROQ_PROJECTION},
      BackgroundImage{ asset->{ url } },
      demoVideo{ asset->{ url } }
    }`;

    const legacyTemplates = await client.fetch(legacyTemplatesQuery);

    const existingSlugs = new Set((templates || []).map((t: any) => t.slug?.current));
    const combined = [...(templates || [])];

    for (const legacy of legacyTemplates || []) {
      if (!existingSlugs.has(legacy.slug?.current)) {
        combined.push(legacy);
      }
    }

    return combined.map(normalizeTemplate);
  } catch (error) {
    console.error("Failed to fetch templates:", error);
    return [];
  }
}

export async function fetchTemplateBySlug(
  slug: string,
  previewClient?: { fetch: (q: string, p?: Record<string, any>) => Promise<any> } | null
): Promise<TemplateItem | null> {
  const draftFilter = previewClient ? "" : `&& !(_id in path("drafts.**"))`;
  const templateQuery = groq`*[_type == "templates" ${draftFilter} && slug.current == $slug][0]{
    ...,
    ${SEO_GROQ_PROJECTION},
    ${STORY_MODULES_GROQ_PROJECTION},
    thumbnailImage{ asset->{ url } },
    BackgroundImage{ asset->{ url } },
    demoVideo{ asset->{ url } },
    gallery[]{ asset->{ url } }
  }`;

  const projectQuery = groq`*[_type == "projects" ${draftFilter} && slug.current == $slug][0]{
    ...,
    ${SEO_GROQ_PROJECTION},
    ${STORY_MODULES_GROQ_PROJECTION},
    BackgroundImage{ asset->{ url } },
    demoVideo{ asset->{ url } }
  }`;

  const clients = previewClient
    ? [previewClient]
    : [useSanityClient(), fallbackSanityClient].filter(Boolean);
  for (const client of clients) {
    try {
      const item = await client.fetch(templateQuery, { slug });
      if (item) return normalizeTemplate(item);

      const legacyItem = await client.fetch(projectQuery, { slug });
      if (legacyItem) return normalizeTemplate(legacyItem);
    } catch (error) {
      console.error(`Failed to fetch template for slug ${slug}:`, error);
    }
  }
  return null;
}
