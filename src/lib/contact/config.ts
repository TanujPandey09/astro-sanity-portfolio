export type InquiryIntent = "project" | "employment" | "consultation" | "general";

export interface SelectOption {
  value: string;
  label: string;
}

export const CONTACT_INFO = {
  brandName: "Tanuj Pandey & Novastaq",
  founderName: "Tanuj Pandey",
  studioName: "Novastaq",
  email: "tanujp09@gmail.com",
  whatsappNumber: "+91 95573 21978",
  whatsappDigits: "919557321978",
  whatsappUrl: "https://wa.me/919557321978",
  location: "India · Remote Worldwide",
  timezone: "IST (UTC+5:30)",
  availability: "Open for select projects & engineering roles",
  responseTime: "Typically replies within 1 business day",
  siteUrl: "https://tanujbuilds.site",
} as const;

export const INQUIRY_TYPES: ReadonlyArray<{
  value: InquiryIntent;
  label: string;
  description: string;
}> = [
  {
    value: "project",
    label: "New Project",
    description: "Website, SaaS product, AI integration, or white-label build",
  },
  {
    value: "employment",
    label: "Full-Time Opportunity",
    description: "Senior / full-stack engineering roles and leadership positions",
  },
  {
    value: "consultation",
    label: "Technical Consultation",
    description: "Architecture review, performance optimization, or AI strategy",
  },
  {
    value: "general",
    label: "General Inquiry",
    description: "Questions, collaborations, or speaking invitations",
  },
] as const;

export const SERVICE_OPTIONS: ReadonlyArray<{
  slug: string;
  label: string;
  legacyLabel: string;
}> = [
  { slug: "web-development", label: "Website Development", legacyLabel: "Custom Marketing Website" },
  { slug: "saas-development", label: "SaaS & Web Application Development", legacyLabel: "SaaS MVP / Full-Stack Application" },
  { slug: "white-label-development", label: "White-Label Development", legacyLabel: "White-Label Agency Partnership" },
  { slug: "ai-integration", label: "AI Integration & Automation", legacyLabel: "AI Integration & Automation" },
  { slug: "website-redesign", label: "Website Redesign & Modernization", legacyLabel: "Website Redesign & Optimization" },
  { slug: "react-nextjs-development", label: "React & Next.js Development", legacyLabel: "React / Next.js Engineering" },
  { slug: "website-maintenance", label: "Website Maintenance & Technical Support", legacyLabel: "Ongoing Maintenance & Partnership" },
  { slug: "other", label: "Other / Not Sure Yet", legacyLabel: "Other / Not Sure Yet" },
];

export const INDUSTRY_OPTIONS: ReadonlyArray<{
  slug: string;
  label: string;
  recommendedServiceSlug: string;
}> = [
  { slug: "dental", label: "Dental & Healthcare", recommendedServiceSlug: "web-development" },
  { slug: "travel", label: "Travel & Tourism", recommendedServiceSlug: "web-development" },
  { slug: "real-estate", label: "Real Estate & Architecture", recommendedServiceSlug: "web-development" },
  { slug: "restaurants", label: "Restaurants & Hospitality", recommendedServiceSlug: "saas-development" },
  { slug: "startups", label: "Startups & SaaS", recommendedServiceSlug: "saas-development" },
];

export const CONSULTATION_AREAS: ReadonlyArray<SelectOption> = [
  { value: "architecture", label: "System Architecture & Scalability" },
  { value: "frontend-performance", label: "Next.js / Astro Performance & Core Web Vitals" },
  { value: "ai-integration", label: "AI / LLM Integration & Workflow Automation" },
  { value: "technical-seo", label: "Technical SEO & Web Quality Audit" },
  { value: "code-modernization", label: "Codebase Audit & Modernization" },
  { value: "other", label: "Other Technical Topic" },
];

export const BUDGET_OPTIONS: ReadonlyArray<SelectOption> = [
  { value: "under-1500", label: "Under $1,500" },
  { value: "1500-3500", label: "$1,500 – $3,500" },
  { value: "3500-6000", label: "$3,500 – $6,000" },
  { value: "6000-plus", label: "$6,000+" },
  { value: "monthly-retainer", label: "Monthly Retainer ($2,500/mo)" },
  { value: "unsure", label: "Not sure yet" },
];

export const TIMELINE_OPTIONS: ReadonlyArray<SelectOption> = [
  { value: "asap", label: "ASAP (1–2 weeks)" },
  { value: "2-4-weeks", label: "2–4 weeks" },
  { value: "1-2-months", label: "1–2 months" },
  { value: "flexible", label: "Flexible / Exploring" },
];

export function buildWhatsAppHref(prefillMessage?: string): string {
  const text =
    prefillMessage ||
    "Hi Tanuj, I'd like to discuss a project or opportunity.";
  return `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export interface ContactLinkParams {
  intent?: InquiryIntent;
  service?: string;
  industry?: string;
  project?: string;
  source?: string;
}

export function buildContactHref(params: ContactLinkParams = {}): string {
  const search = new URLSearchParams();
  if (params.intent) search.set("intent", params.intent);
  if (params.service) search.set("service", params.service);
  if (params.industry) search.set("industry", params.industry);
  if (params.project) search.set("project", params.project);
  if (params.source) search.set("source", params.source);
  const qs = search.toString();
  return qs ? `/contact?${qs}` : "/contact";
}

export function getServiceLabel(slugOrLabel: string): string {
  if (!slugOrLabel) return "";
  const lower = slugOrLabel.toLowerCase().trim();
  const match = SERVICE_OPTIONS.find(
    (s) => s.slug === lower || s.label.toLowerCase() === lower || s.legacyLabel.toLowerCase() === lower
  );
  return match ? match.label : slugOrLabel;
}

export function getIndustryLabel(slug: string): string {
  if (!slug) return "";
  const lower = slug.toLowerCase().trim();
  const match = INDUSTRY_OPTIONS.find((i) => i.slug === lower);
  return match ? match.label : "";
}

export function getBudgetLabel(val: string): string {
  if (!val) return "";
  const match = BUDGET_OPTIONS.find((b) => b.value === val || b.label === val);
  return match ? match.label : val;
}

export function getTimelineLabel(val: string): string {
  if (!val) return "";
  const match = TIMELINE_OPTIONS.find((t) => t.value === val || t.label === val);
  return match ? match.label : val;
}

export function getConsultationLabel(val: string): string {
  if (!val) return "";
  const match = CONSULTATION_AREAS.find((c) => c.value === val || c.label === val);
  return match ? match.label : val;
}

export function getIntentLabel(intent: InquiryIntent): string {
  const match = INQUIRY_TYPES.find((t) => t.value === intent);
  return match ? match.label : "General Inquiry";
}
