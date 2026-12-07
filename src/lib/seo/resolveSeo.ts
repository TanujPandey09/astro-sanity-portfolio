import { portableTextToPlainText } from "../text";

export type SearchIntent =
  | "commercial_service"
  | "industry_solution"
  | "engineering_capability"
  | "product_acquisition"
  | "transactional_template"
  | "informational_research";

export interface SanitySeoImage {
  alt?: string;
  asset?: {
    url?: string;
  };
}

export interface SanitySeoData {
  seoTitle?: string | null;
  metaDescription?: string | null;
  /** Editorial planning field only — never rendered as HTML meta keywords */
  primaryKeyword?: string | null;
  /** Editorial planning field only — never rendered as HTML meta keywords */
  secondaryKeywords?: string[] | null;
  searchIntent?: SearchIntent | string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: SanitySeoImage | string | null;
  noIndex?: boolean | null;
  canonicalUrl?: string | null;
}

/** Reusable GROQ projection for Sanity documents that include the `seo` object */
export const SEO_GROQ_PROJECTION = `seo{
  seoTitle,
  metaDescription,
  primaryKeyword,
  secondaryKeywords,
  searchIntent,
  ogTitle,
  ogDescription,
  ogImage{
    alt,
    asset->{ url }
  },
  noIndex,
  canonicalUrl
}`;

export const SITE_SEO_DEFAULTS = {
  siteUrl: "https://tanujbuilds.site",
  siteName: "Tanuj Pandey | Full Stack Engineer",
  defaultTitle: "Tanuj Pandey | Full-Stack & AI Engineer",
  defaultDescription:
    "Tanuj Pandey is a Full-Stack & AI Engineer (4+ years experience) building multi-LLM SaaS platforms, real-time Node.js backends, high-performance Next.js & React applications, and commercial website templates.",
  defaultOgImage: "https://tanujbuilds.site/og-image-dark.png",
  twitterHandle: "@TanujPandey",
} as const;

export interface ResolveSeoInput {
  pathname: string;
  seo?: SanitySeoData | null;
  /** Document-level fallbacks (tier 2) */
  documentTitle?: string | null;
  documentExcerpt?: unknown;
  documentImage?: string | null;
  /** Route-level defaults (tier 3) */
  routeTitle?: string | null;
  routeDescription?: string | null;
  routeImage?: string | null;
  /** Explicit social / indexing overrides if passed directly */
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImageAlt?: string | null;
  canonicalOverride?: string | null;
  noindex?: boolean;
}

export interface ResolvedSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  noindex: boolean;
  robotsContent: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageType: string;
  hasKnownImageDimensions: boolean;
}

function cleanText(val: unknown): string {
  if (typeof val !== "string") return "";
  return val.replace(/\s+/g, " ").trim();
}

function trimSnippet(raw: string, maxLen = 160): string {
  const cleaned = cleanText(raw);
  if (!cleaned || cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\-–—]+$/, "")}…`;
}

function extractExcerptText(excerpt: unknown): string {
  if (!excerpt) return "";
  if (typeof excerpt === "string") return trimSnippet(excerpt, 160);
  if (Array.isArray(excerpt)) {
    return trimSnippet(portableTextToPlainText(excerpt), 160);
  }
  return "";
}

function extractImageUrl(img: SanitySeoImage | string | null | undefined): string {
  if (!img) return "";
  if (typeof img === "string") return img.trim();
  return cleanText(img?.asset?.url);
}

/**
 * Computes a validated, query-free canonical URL.
 * Rejects arbitrary query parameters, hashes, and non-https schemes.
 */
export function resolveCanonicalUrl(
  pathname: string,
  override?: string | null
): string {
  const normalizedPath =
    !pathname || pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const defaultCanonical = new URL(normalizedPath, SITE_SEO_DEFAULTS.siteUrl).href;

  const candidate = cleanText(override);
  if (!candidate) return defaultCanonical;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return defaultCanonical;
    // Strip query parameters and hashes — query params must never become canonical URLs
    parsed.search = "";
    parsed.hash = "";
    if (parsed.pathname !== "/" && parsed.pathname.endsWith("/")) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, "");
    }
    return parsed.href;
  } catch {
    return defaultCanonical;
  }
}

function resolveAbsoluteSocialImage(rawImg: string): {
  ogImage: string;
  ogImageType: string;
  hasKnownImageDimensions: boolean;
} {
  const candidate = rawImg || SITE_SEO_DEFAULTS.defaultOgImage;
  const absolute = candidate.startsWith("http://") || candidate.startsWith("https://")
    ? candidate
    : `${SITE_SEO_DEFAULTS.siteUrl}${candidate.startsWith("/") ? "" : "/"}${candidate}`;

  const isSanityImage = absolute.includes("cdn.sanity.io");
  const ogImage = isSanityImage
    ? `${absolute}${absolute.includes("?") ? "&" : "?"}fm=jpg&fit=crop&w=1200&h=630&q=80`
    : absolute;

  const pathOnly = absolute.split("?")[0];
  const hasKnownImageDimensions =
    isSanityImage || pathOnly === SITE_SEO_DEFAULTS.defaultOgImage;

  const ogImageType = isSanityImage
    ? "image/jpeg"
    : /\.png$/i.test(pathOnly)
      ? "image/png"
      : /\.webp$/i.test(pathOnly)
        ? "image/webp"
        : "image/jpeg";

  return { ogImage, ogImageType, hasKnownImageDimensions };
}

/**
 * Centralized metadata resolution with strict 4-tier priority:
 * 1. Explicit CMS `seo` overrides
 * 2. Document title / Portable Text excerpt / cover image
 * 3. Route-specific defaults
 * 4. Global site defaults
 */
export function resolvePageSeo(input: ResolveSeoInput): ResolvedSeo {
  const seo = input.seo || null;

  // Tier 1 -> 2 -> 3 -> 4 for Title
  const title =
    cleanText(seo?.seoTitle) ||
    cleanText(input.documentTitle) ||
    cleanText(input.routeTitle) ||
    SITE_SEO_DEFAULTS.defaultTitle;

  // Tier 1 -> 2 -> 3 -> 4 for Meta Description
  const description =
    cleanText(seo?.metaDescription) ||
    extractExcerptText(input.documentExcerpt) ||
    cleanText(input.routeDescription) ||
    SITE_SEO_DEFAULTS.defaultDescription;

  // Canonical (validated & query-stripped)
  const canonicalUrl = resolveCanonicalUrl(
    input.pathname,
    seo?.canonicalUrl || input.canonicalOverride
  );

  // Indexing (safe default: never accidentally noindex existing published pages)
  const noindex = Boolean(seo?.noIndex === true || input.noindex === true);
  const robotsContent = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  // Social sharing metadata (Open Graph & Twitter/X)
  const ogTitle =
    cleanText(seo?.ogTitle) || cleanText(input.ogTitle) || title;

  const ogDescription =
    cleanText(seo?.ogDescription) || cleanText(input.ogDescription) || description;

  const rawImage =
    extractImageUrl(seo?.ogImage) ||
    cleanText(input.documentImage) ||
    cleanText(input.routeImage) ||
    SITE_SEO_DEFAULTS.defaultOgImage;

  const { ogImage, ogImageType, hasKnownImageDimensions } =
    resolveAbsoluteSocialImage(rawImage);

  const cmsImgAlt =
    seo?.ogImage && typeof seo.ogImage === "object" ? cleanText(seo.ogImage.alt) : "";
  const ogImageAlt = cmsImgAlt || cleanText(input.ogImageAlt) || ogTitle;

  return {
    title,
    description,
    canonicalUrl,
    noindex,
    robotsContent,
    ogTitle,
    ogDescription,
    ogImage,
    ogImageAlt,
    ogImageType,
    hasKnownImageDimensions,
  };
}
