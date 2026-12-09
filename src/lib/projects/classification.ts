export type ProjectCategory =
  | "professional_case_study"
  | "independent_product"
  | "client_project"
  | "website_template"
  | "personal_project";

export type OwnershipType =
  | "third_party_employer"
  | "founder_owned"
  | "novastaq_client"
  | "template_product"
  | "personal";

export type AgencyWorkGroup =
  | "engineering_case_studies"
  | "independent_products"
  | "design_development_showcase"
  | "client_projects";

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  pluralLabel: string;
  ctaLabel: string;
  agencyGroup: AgencyWorkGroup;
}

export const PROJECT_CATEGORIES: Record<ProjectCategory, CategoryMeta> = {
  professional_case_study: {
    id: "professional_case_study",
    label: "Professional Case Study",
    pluralLabel: "Professional Case Studies",
    ctaLabel: "View Case Study",
    agencyGroup: "engineering_case_studies",
  },
  independent_product: {
    id: "independent_product",
    label: "Independent Product",
    pluralLabel: "Independent Products",
    ctaLabel: "Explore Product",
    agencyGroup: "independent_products",
  },
  client_project: {
    id: "client_project",
    label: "Client Project",
    pluralLabel: "Client Projects",
    ctaLabel: "View Project",
    agencyGroup: "client_projects",
  },
  website_template: {
    id: "website_template",
    label: "Website Template",
    pluralLabel: "Templates",
    ctaLabel: "View Demo",
    agencyGroup: "design_development_showcase",
  },
  personal_project: {
    id: "personal_project",
    label: "Personal Project",
    pluralLabel: "Personal Projects",
    ctaLabel: "View Project",
    agencyGroup: "design_development_showcase",
  },
};

export const AGENCY_GROUP_META: Record<
  AgencyWorkGroup,
  { id: AgencyWorkGroup; label: string; description: string }
> = {
  engineering_case_studies: {
    id: "engineering_case_studies",
    label: "Engineering Case Studies",
    description:
      "Previous professional engineering contributions that demonstrate production architecture, AI orchestration, and full-stack delivery.",
  },
  independent_products: {
    id: "independent_products",
    label: "Independent Products",
    description:
      "SaaS products and software systems independently designed and engineered by the founder.",
  },
  design_development_showcase: {
    id: "design_development_showcase",
    label: "Design & Development Showcase",
    description:
      "Commercial website templates and interactive engineering builds showcasing UI systems and frontend performance.",
  },
  client_projects: {
    id: "client_projects",
    label: "Client Projects",
    description: "Verified client engagements commissioned directly through Novastaq.",
  },
};

export interface EngineeringHighlight {
  value: string;
  label: string;
  highlightType: "capability" | "scale" | "performance" | "outcome";
}

export interface ChallengeSolutionPair {
  challenge: string;
  solution: string;
}

export interface EngineeringDecision {
  decision: string;
  tradeOff: string;
}

export interface ProjectGalleryItem {
  url: string;
  alt: string;
  caption?: string;
}

export interface SanityProjectDocument {
  _id?: string;
  _type?: string;
  _createdAt?: string;
  _updatedAt?: string;
  projectName?: string;
  displayTitle?: string;
  subtitle?: string;
  projectStatus?: string;
  templateName?: string;
  slug?: { current?: string } | string;
  category?: string;
  role?: string;
  individualRole?: string;
  projectCategory?: string;
  ownershipType?: string;
  engagementType?: string;
  contributionSummary?: string;
  attribution?: string;
  publicProductUrl?: string;
  demoLink?: string | { current?: string; url?: string };
  gitHubLink?: string | { current?: string; url?: string };
  gumroadLink?: string | { current?: string; url?: string };
  tags?: string[];
  techStack?: string[];
  projectTimeline?: string;
  headlineMetrics?: string[];
  engineeringHighlights?: Array<{ value?: string; label?: string; highlightType?: string }>;
  productCapabilities?: string[];
  businessProblem?: string;
  individualContributions?: string[];
  technicalChallenges?: string[];
  challengeSolutionPairs?: Array<{ challenge?: string; solution?: string }>;
  engineeringApproach?: string;
  architectureOverview?: string;
  architectureDiagram?: { alt?: string; caption?: string; asset?: { url?: string } };
  engineeringDecisions?: Array<{ decision?: string; tradeOff?: string }>;
  verifiedOutcomes?: string[];
  recommendedServiceSlug?: string;
  showOnPortfolio?: boolean;
  showOnAgency?: boolean;
  featured?: boolean;
  excerpt?: unknown;
  projectcontent?: unknown;
  BackgroundImage?: { asset?: { url?: string } };
  FeatureImage?: { asset?: { url?: string } };
  thumbnailImage?: { asset?: { url?: string } };
  gallery?: Array<{ alt?: string; caption?: string; asset?: { url?: string } }>;
  relatedProjects?: SanityProjectDocument[];
  demoVideo?: { asset?: { url?: string } };
  demoVideoUrl?: string;
  seo?: Record<string, unknown> | null;
}

export interface ClassifiedProject {
  id: string;
  slug: string;
  title: string;
  displayTitle: string;
  subtitle: string;
  projectStatus: string;
  category: ProjectCategory;
  categoryLabel: string;
  agencyGroup: AgencyWorkGroup;
  ownershipType: OwnershipType;
  engagementType: string;
  role: string;
  contributionSummary: string;
  agencyAttribution: string;
  shortCardAttribution: string;
  detailedAttribution: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string | null;
  detailUrl: string;
  publicProductUrl: string;
  gumroadUrl: string;
  gitHubUrl: string;
  domainLabel: string;
  tags: string[];
  techStack: string[];
  topicTags: string[];
  projectTimeline: string;
  headlineMetrics: string[];
  engineeringHighlights: EngineeringHighlight[];
  productCapabilities: string[];
  galleryImages: ProjectGalleryItem[];
  actionKind: "corporate_website" | "saas_product" | "template" | "personal";
  commercialCtaLabel: string;
  showOnPortfolio: boolean;
  showOnAgency: boolean;
  featured: boolean;
  recommendedServiceSlug: string;
  isThirdPartyProduct: boolean;
  // Structured case study fields (optional from Sanity CMS)
  businessProblem: string;
  individualContributions: string[];
  technicalChallenges: string[];
  challengeSolutionPairs: ChallengeSolutionPair[];
  engineeringApproach: string;
  architectureOverview: string;
  architectureDiagram: { url: string; alt: string; caption?: string } | null;
  engineeringDecisions: EngineeringDecision[];
  verifiedOutcomes: string[];
}

interface KnownProjectRule {
  match: (haystack: string) => boolean;
  category: ProjectCategory;
  ownershipType: OwnershipType;
  engagementType: string;
  defaultRole: string;
  contributionSummary: string;
  agencyAttribution: string;
  detailedAttribution: string;
  recommendedServiceSlug: string;
  showOnPortfolio: boolean;
  showOnAgency: boolean;
  featured?: boolean;
}

const FOUNDER_CONTRIBUTION_ATTRIBUTION =
  "Founder's previous professional engineering contribution.";

/**
 * Verified classification fallback registry for existing Sanity documents
 * prior to CMS field migration. Never classifies previous contractual work
 * as a Novastaq client engagement.
 */
const KNOWN_PROJECT_RULES: KnownProjectRule[] = [
  {
    match: (h) => h.includes("cxisuite") || h.includes("cxi-suite") || h.includes("cxi suite"),
    category: "professional_case_study",
    ownershipType: "third_party_employer",
    engagementType: "Professional Engineering Engagement (CXI Suite)",
    defaultRole: "Full-Stack Developer",
    contributionSummary:
      "Contributed frontend and backend web application engineering for CXI Suite's customer experience analytics platform.",
    agencyAttribution: FOUNDER_CONTRIBUTION_ATTRIBUTION,
    detailedAttribution:
      "Founder's previous professional engineering contribution while working with CXI Suite. Product, brand, and intellectual property belong to CXI Suite.",
    recommendedServiceSlug: "react-nextjs-development",
    showOnPortfolio: true,
    showOnAgency: true,
  },
  {
    match: (h) => h.includes("sawt"),
    category: "professional_case_study",
    ownershipType: "third_party_employer",
    engagementType: "Professional Engineering Engagement (CXI Suite)",
    defaultRole: "Full-Stack & AI Systems Engineer",
    contributionSummary:
      "Contributed full-stack React/Node.js engineering, bilingual Arabic/English RTL interfaces, multi-LLM workflow integration, and payment gateway implementation.",
    agencyAttribution: FOUNDER_CONTRIBUTION_ATTRIBUTION,
    detailedAttribution:
      "Founder's previous professional engineering contribution while working with CXI Suite. Sawt is a third-party product owned by CXI Suite, not a Novastaq client engagement.",
    recommendedServiceSlug: "ai-integration",
    showOnPortfolio: true,
    showOnAgency: true,
    featured: true,
  },
  {
    match: (h) => h.includes("thaddi"),
    category: "professional_case_study",
    ownershipType: "third_party_employer",
    engagementType: "Professional Engineering Engagement (CXI Suite)",
    defaultRole: "React Native & Web Developer",
    contributionSummary:
      "Contributed React Native mobile and web release engineering for an Arabic-first football prediction platform.",
    agencyAttribution: FOUNDER_CONTRIBUTION_ATTRIBUTION,
    detailedAttribution:
      "Founder's previous professional engineering contribution while working with CXI Suite. Thaddi is a third-party product and not a Novastaq client engagement.",
    recommendedServiceSlug: "saas-development",
    showOnPortfolio: true,
    showOnAgency: true,
  },
  {
    match: (h) => h.includes("omenixa") || h.includes("omnexia"),
    category: "professional_case_study",
    ownershipType: "third_party_employer",
    engagementType: "Professional Engineering Engagement",
    defaultRole: "Full-Stack Engineer",
    contributionSummary:
      "Engineered multi-channel inbox workflows, AI receptionist routing, and CRM pipeline modules across React, Node.js, and real-time messaging APIs.",
    agencyAttribution: FOUNDER_CONTRIBUTION_ATTRIBUTION,
    detailedAttribution:
      "Founder's previous professional engineering contribution. Showcased strictly to demonstrate full-stack and AI engineering capabilities.",
    recommendedServiceSlug: "ai-integration",
    showOnPortfolio: true,
    showOnAgency: true,
  },
  {
    match: (h) => h.includes("tablory") || h.includes("tablely"),
    category: "independent_product",
    ownershipType: "founder_owned",
    engagementType: "Independent Product",
    defaultRole: "Founder & Full-Stack Architect",
    contributionSummary:
      "Independently architected and built a multi-tenant QR digital menu and table ordering SaaS using Next.js, TypeScript, Prisma, and PostgreSQL.",
    agencyAttribution: "Independently developed by the founder.",
    detailedAttribution:
      "Independently designed, engineered, and operated by Tanuj Pandey.",
    recommendedServiceSlug: "saas-development",
    showOnPortfolio: true,
    showOnAgency: true,
    featured: true,
  },
  {
    match: (h) => h.includes("quillset"),
    category: "independent_product",
    ownershipType: "founder_owned",
    engagementType: "Independent Product",
    defaultRole: "Full-Stack Developer",
    contributionSummary:
      "Built an AI-assisted study and assessment workflow platform with modern React/TypeScript frontend architecture.",
    agencyAttribution: "Independently developed software product.",
    detailedAttribution:
      "Independent software product built by Tanuj Pandey (ownership status subject to final verification).",
    recommendedServiceSlug: "ai-integration",
    showOnPortfolio: true,
    showOnAgency: true,
  },
  {
    match: (h) =>
      h.includes("lumina-dental") ||
      h.includes("lumina dental") ||
      h.includes("apex-luxury") ||
      h.includes("apex luxury") ||
      h.includes("traveli"),
    category: "website_template",
    ownershipType: "template_product",
    engagementType: "Commercial Website Template",
    defaultRole: "Creator & Frontend Architect",
    contributionSummary:
      "Designed and engineered as a production-ready responsive website template with clean TypeScript architecture and conversion-focused layouts.",
    agencyAttribution: "Commercial template built by Tanuj Pandey.",
    detailedAttribution:
      "Commercial website template designed and engineered by Tanuj Pandey.",
    recommendedServiceSlug: "web-development",
    showOnPortfolio: true,
    showOnAgency: true,
  },
  {
    match: (h) => h.includes("tanujbuilds") || h.includes("portfolio"),
    category: "personal_project",
    ownershipType: "personal",
    engagementType: "Personal Engineering Project",
    defaultRole: "Creator & Full-Stack Architect",
    contributionSummary:
      "Designed and engineered personal portfolio and studio platform using Astro 5 SSR, Sanity CMS, Tailwind CSS, and Netlify Edge caching.",
    agencyAttribution: "Personal engineering project by the founder.",
    detailedAttribution:
      "Personal engineering project built and maintained by Tanuj Pandey.",
    recommendedServiceSlug: "web-development",
    showOnPortfolio: true,
    showOnAgency: false,
  },
  {
    match: (h) => h.includes("photo-sharing") || h.includes("photosphere"),
    category: "personal_project",
    ownershipType: "personal",
    engagementType: "Personal Engineering Project",
    defaultRole: "Full-Stack Developer",
    contributionSummary:
      "Built a full-stack media sharing web application with React, Sanity CMS, Tailwind CSS, and Google OAuth authentication.",
    agencyAttribution: "Personal engineering project by the founder.",
    detailedAttribution:
      "Personal engineering project built by Tanuj Pandey.",
    recommendedServiceSlug: "react-nextjs-development",
    showOnPortfolio: true,
    showOnAgency: false,
  },
];

const VALID_CATEGORIES = new Set<string>(Object.keys(PROJECT_CATEGORIES));
const VALID_OWNERSHIP = new Set<string>([
  "third_party_employer",
  "founder_owned",
  "novastaq_client",
  "template_product",
  "personal",
]);

function normalizeUrl(val: unknown): string {
  if (!val) return "";
  let raw = "";
  if (typeof val === "string") raw = val.trim();
  else if (typeof val === "object") {
    const obj = val as Record<string, unknown>;
    const candidate = obj.url || obj.href || obj.current || "";
    raw = typeof candidate === "string" ? candidate.trim() : "";
  }
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
    return "";
  } catch {
    return "";
  }
}

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

const TECH_STACK_PATTERNS = [
  /react/i,
  /next\.?js/i,
  /astro/i,
  /typescript/i,
  /javascript/i,
  /node\.?js/i,
  /postgres/i,
  /prisma/i,
  /drizzle/i,
  /supabase/i,
  /tailwind/i,
  /sanity/i,
  /groq/i,
  /graphql/i,
  /openai|gpt|gemini|claude|llm/i,
  /moyasar|stripe|myfatoorah/i,
  /auth\.?js|oauth|google auth/i,
  /shadcn/i,
  /leaflet/i,
  /gsap|framer/i,
  /google analytics|ga4|gtm/i,
  /socket\.?io|websocket|redis|docker|aws|netlify|vercel|edge cdn|vite|\bsql\b|mongodb|express|python|tailwind/i,
];

function isTechToken(label: string): boolean {
  return TECH_STACK_PATTERNS.some((re) => re.test(label));
}

function splitTechAndTopicTags(
  explicitTech: string[],
  rawTags: string[]
): { techStack: string[]; topicTags: string[] } {
  if (explicitTech.length > 0) {
    const techSet = new Set(explicitTech.map((t) => t.toLowerCase()));
    return {
      techStack: explicitTech,
      topicTags: rawTags.filter((t) => !techSet.has(t.toLowerCase())),
    };
  }
  const techStack: string[] = [];
  const topicTags: string[] = [];
  for (const item of rawTags) {
    if (isTechToken(item)) techStack.push(item);
    else topicTags.push(item);
  }
  return { techStack, topicTags };
}

function resolveActionKind(
  category: ProjectCategory,
  recommendedServiceSlug: string,
  haystack: string
): "corporate_website" | "saas_product" | "template" | "personal" {
  if (category === "website_template") return "template";
  if (category === "personal_project") return "personal";
  if (category === "independent_product") return "saas_product";
  if (
    recommendedServiceSlug === "web-development" ||
    haystack.includes("website") ||
    haystack.includes("corporate")
  ) {
    return "corporate_website";
  }
  return "saas_product";
}

function splitDisplayTitleAndSubtitle(
  fullName: string,
  explicitDisplay?: string,
  explicitSubtitle?: string
): { displayTitle: string; subtitle: string } {
  const cleanFull = fullName.trim();
  const cleanExpDisplay = String(explicitDisplay || "").trim();
  const cleanExpSub = String(explicitSubtitle || "").trim();
  if (cleanExpDisplay) {
    return { displayTitle: cleanExpDisplay, subtitle: cleanExpSub };
  }
  const parts = cleanFull.split(/\s+[—–•-]\s+/);
  if (parts.length > 1 && parts[0].length >= 3 && parts[0].length <= 38) {
    return {
      displayTitle: parts[0].trim(),
      subtitle: cleanExpSub || parts.slice(1).join(" — ").trim(),
    };
  }
  return { displayTitle: cleanFull, subtitle: cleanExpSub };
}

function resolveCommercialCtaLabel(
  category: ProjectCategory,
  recommendedServiceSlug: string
): string {
  if (category === "website_template") return "View Template";
  if (category === "personal_project") return "Get in Touch";
  if (recommendedServiceSlug === "ai-integration") return "Discuss AI Integration";
  if (recommendedServiceSlug === "saas-development" || category === "independent_product") {
    return "Discuss Your SaaS Product";
  }
  if (recommendedServiceSlug === "web-development") return "Discuss Website Development";
  return "Discuss Your Project";
}

function buildTypedHighlights(
  structured: SanityProjectDocument["engineeringHighlights"],
  legacyMetrics: string[],
  isThirdParty: boolean
): EngineeringHighlight[] {
  if (Array.isArray(structured) && structured.length > 0) {
    return structured
      .filter((h) => h?.value && String(h.value).trim())
      .map((h) => {
        const t = String(h.highlightType || "capability");
        const validType: EngineeringHighlight["highlightType"] =
          t === "scale" || t === "performance" || t === "outcome" ? t : "capability";
        return {
          value: String(h.value).trim(),
          label: String(h.label || "").trim(),
          highlightType: validType,
        };
      });
  }

  // Safely classify legacy string metrics; filter out raw internal LOC/endpoint counts on third-party work
  return legacyMetrics
    .filter((m) => {
      if (!m) return false;
      if (isThirdParty && /(lines of|rest api endpoints|postgresql tables|typescript files)/i.test(m)) {
        return false;
      }
      return true;
    })
    .map((m) => ({
      value: m,
      label: "",
      highlightType: /(faster|ms|speed|latency|uptime|99)/i.test(m)
        ? "performance"
        : /(endpoints|lines|tables|pages|regions|dialects|multi-tenant)/i.test(m)
          ? "scale"
          : "capability",
    }));
}

/**
 * Classifies any Sanity `projects` or `templates` document into a standardized,
 * ownership-accurate model without mutating slugs or canonical URLs.
 */
export function classifyProject(doc: SanityProjectDocument | null | undefined): ClassifiedProject {
  const title = String(doc?.projectName || doc?.templateName || "Untitled Project").trim();
  const { displayTitle, subtitle } = splitDisplayTitleAndSubtitle(
    title,
    doc?.displayTitle,
    doc?.subtitle
  );
  const projectStatus = String(doc?.projectStatus || "").trim();
  const slug =
    typeof doc?.slug === "string"
      ? doc.slug.trim()
      : String(doc?.slug?.current || "").trim();
  const haystack = `${title} ${slug}`.toLowerCase();

  const gumroadUrl = normalizeUrl(doc?.gumroadLink);
  const gitHubUrl = normalizeUrl(doc?.gitHubLink);
  const publicProductUrl =
    normalizeUrl(doc?.publicProductUrl) || normalizeUrl(doc?.demoLink);

  const isTemplateDoc =
    doc?._type === "templates" ||
    Boolean(gumroadUrl) ||
    slug === "lumina-dental-premium-dental-website-template" ||
    slug === "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template";

  const matchedRule = KNOWN_PROJECT_RULES.find((rule) => rule.match(haystack));

  // Prefer explicit Sanity schema fields when populated; fall back to verified rules
  const rawCmsCategory = String(doc?.projectCategory || "").trim();
  const category: ProjectCategory = VALID_CATEGORIES.has(rawCmsCategory)
    ? (rawCmsCategory as ProjectCategory)
    : isTemplateDoc
      ? "website_template"
      : matchedRule?.category || "personal_project";

  const categoryMeta = PROJECT_CATEGORIES[category];

  const rawCmsOwnership = String(doc?.ownershipType || "").trim();
  const ownershipType: OwnershipType = VALID_OWNERSHIP.has(rawCmsOwnership)
    ? (rawCmsOwnership as OwnershipType)
    : isTemplateDoc
      ? "template_product"
      : matchedRule?.ownershipType ||
        (category === "professional_case_study"
          ? "third_party_employer"
          : category === "independent_product"
            ? "founder_owned"
            : category === "client_project"
              ? "novastaq_client"
              : "personal");

  const isThirdPartyProduct = ownershipType === "third_party_employer";

  const engagementType =
    String(doc?.engagementType || "").trim() ||
    matchedRule?.engagementType ||
    (category === "professional_case_study"
      ? "Professional Engineering Engagement"
      : category === "independent_product"
        ? "Independent Product"
        : category === "client_project"
          ? "Novastaq Client Engagement"
          : category === "website_template"
            ? "Commercial Website Template"
            : "Personal Project");

  const role =
    String(doc?.individualRole || doc?.role || "").trim() ||
    matchedRule?.defaultRole ||
    "Full-Stack Engineer";

  const contributionSummary =
    String(doc?.contributionSummary || "").trim() ||
    matchedRule?.contributionSummary ||
    "";

  const cmsAttribution = String(doc?.attribution || "").trim();
  const agencyAttribution =
    cmsAttribution ||
    matchedRule?.agencyAttribution ||
    (isThirdPartyProduct
      ? FOUNDER_CONTRIBUTION_ATTRIBUTION
      : category === "independent_product"
        ? "Independently developed by the founder."
        : category === "client_project"
          ? "Novastaq client engagement."
          : category === "website_template"
            ? "Commercial template built by Tanuj Pandey."
            : "Personal engineering project by Tanuj Pandey.");

  const detailedAttribution =
    cmsAttribution ||
    matchedRule?.detailedAttribution ||
    agencyAttribution;

  const detailUrl = slug
    ? `${isTemplateDoc ? "/templates/" : "/projects/"}${slug}`
    : isTemplateDoc
      ? "/templates"
      : "/projects";

  const primaryCtaLabel =
    category === "website_template" && gumroadUrl
      ? "Get Template"
      : categoryMeta.ctaLabel;

  const secondaryCtaLabel =
    category === "website_template" && publicProductUrl ? "View Demo" : null;

  const explicitTech = normalizeStringArray(doc?.techStack);
  const rawTags = normalizeStringArray(doc?.tags);
  const { techStack, topicTags } = splitTechAndTopicTags(explicitTech, rawTags);
  const tags = rawTags.length > 0 ? rawTags : explicitTech;
  const headlineMetrics = normalizeStringArray(doc?.headlineMetrics);
  const projectTimeline = String(doc?.projectTimeline || "").trim();
  const domainLabel = String(doc?.category || "").trim() || topicTags[0] || techStack[0] || "Full-Stack Engineering";

  const showOnPortfolio =
    typeof doc?.showOnPortfolio === "boolean"
      ? doc.showOnPortfolio
      : matchedRule?.showOnPortfolio ?? true;

  const showOnAgency =
    typeof doc?.showOnAgency === "boolean"
      ? doc.showOnAgency
      : matchedRule?.showOnAgency ?? (category !== "personal_project");

  const featured =
    typeof doc?.featured === "boolean"
      ? doc.featured
      : Boolean(matchedRule?.featured);

  const recommendedServiceSlug =
    String(doc?.recommendedServiceSlug || "").trim() ||
    matchedRule?.recommendedServiceSlug ||
    "web-development";

  const actionKind = resolveActionKind(category, recommendedServiceSlug, `${haystack} ${domainLabel.toLowerCase()}`);
  const commercialCtaLabel = resolveCommercialCtaLabel(category, recommendedServiceSlug);

  const shortCardAttribution = isThirdPartyProduct
    ? FOUNDER_CONTRIBUTION_ATTRIBUTION
    : category === "independent_product"
      ? "Independently developed product."
      : category === "client_project"
        ? "Verified Novastaq client engagement."
        : category === "website_template"
          ? "Commercial template."
          : "Personal engineering project.";

  const engineeringHighlights = buildTypedHighlights(
    doc?.engineeringHighlights,
    headlineMetrics,
    isThirdPartyProduct
  );

  // Deduplicated gallery images from BackgroundImage, FeatureImage, thumbnailImage, and gallery[]
  const seenImgUrls = new Set<string>();
  const galleryImages: ProjectGalleryItem[] = [];
  const addGalleryImg = (url?: string, alt?: string, caption?: string) => {
    const cleanUrl = String(url || "").trim();
    if (!cleanUrl || seenImgUrls.has(cleanUrl)) return;
    seenImgUrls.add(cleanUrl);
    galleryImages.push({
      url: cleanUrl,
      alt: String(alt || "").trim() || `${displayTitle} interface showcase`,
      ...(caption && caption.trim() ? { caption: caption.trim() } : {}),
    });
  };
  addGalleryImg(doc?.BackgroundImage?.asset?.url, `${displayTitle} primary interface`);
  addGalleryImg(doc?.FeatureImage?.asset?.url, `${displayTitle} feature view`);
  addGalleryImg(doc?.thumbnailImage?.asset?.url, `${displayTitle} overview`);
  if (Array.isArray(doc?.gallery)) {
    doc.gallery.forEach((g, idx) => {
      addGalleryImg(g?.asset?.url, g?.alt || `${displayTitle} screen ${idx + 1}`, g?.caption);
    });
  }

  const challengeSolutionPairs: ChallengeSolutionPair[] = Array.isArray(doc?.challengeSolutionPairs)
    ? doc.challengeSolutionPairs
        .filter((p) => p?.challenge && p?.solution)
        .map((p) => ({
          challenge: String(p.challenge).trim(),
          solution: String(p.solution).trim(),
        }))
    : [];

  const engineeringDecisions: EngineeringDecision[] = Array.isArray(doc?.engineeringDecisions)
    ? doc.engineeringDecisions
        .filter((d) => d?.decision && d?.tradeOff)
        .map((d) => ({
          decision: String(d.decision).trim(),
          tradeOff: String(d.tradeOff).trim(),
        }))
    : [];

  const architectureDiagram = doc?.architectureDiagram?.asset?.url
    ? {
        url: doc.architectureDiagram.asset.url,
        alt: String(doc.architectureDiagram.alt || `${displayTitle} architecture diagram`).trim(),
        ...(doc.architectureDiagram.caption
          ? { caption: String(doc.architectureDiagram.caption).trim() }
          : {}),
      }
    : null;

  return {
    id: String(doc?._id || slug || title),
    slug,
    title,
    displayTitle,
    subtitle,
    projectStatus,
    category,
    categoryLabel: categoryMeta.label,
    agencyGroup: categoryMeta.agencyGroup,
    ownershipType,
    engagementType,
    role,
    contributionSummary,
    agencyAttribution,
    shortCardAttribution,
    detailedAttribution,
    primaryCtaLabel,
    secondaryCtaLabel,
    detailUrl,
    publicProductUrl,
    gumroadUrl,
    gitHubUrl,
    domainLabel,
    tags: tags.length > 0 ? tags : ["Full-Stack", "TypeScript"],
    techStack,
    topicTags,
    projectTimeline,
    headlineMetrics,
    engineeringHighlights,
    productCapabilities: normalizeStringArray(doc?.productCapabilities),
    galleryImages,
    actionKind,
    commercialCtaLabel,
    showOnPortfolio,
    showOnAgency,
    featured,
    recommendedServiceSlug,
    isThirdPartyProduct,
    businessProblem: String(doc?.businessProblem || "").trim(),
    individualContributions: normalizeStringArray(doc?.individualContributions),
    technicalChallenges: normalizeStringArray(doc?.technicalChallenges),
    challengeSolutionPairs,
    engineeringApproach: String(doc?.engineeringApproach || "").trim(),
    architectureOverview: String(doc?.architectureOverview || "").trim(),
    architectureDiagram,
    engineeringDecisions,
    verifiedOutcomes: normalizeStringArray(doc?.verifiedOutcomes),
  };
}

