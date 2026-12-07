import {
  BUDGET_OPTIONS,
  CONSULTATION_AREAS,
  INQUIRY_TYPES,
  INDUSTRY_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type InquiryIntent,
} from "./config";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_LIMITS = {
  name: 120,
  email: 200,
  company: 140,
  roleTitle: 140,
  projectRef: 140,
  source: 80,
  messageMin: 10,
  messageMax: 6000,
} as const;

export const ALLOWED_INTENTS = new Set<string>(INQUIRY_TYPES.map((i) => i.value));
export const ALLOWED_SERVICES = new Set<string>(SERVICE_OPTIONS.map((s) => s.slug));
export const ALLOWED_INDUSTRIES = new Set<string>(INDUSTRY_OPTIONS.map((i) => i.slug));
export const ALLOWED_BUDGETS = new Set<string>(BUDGET_OPTIONS.map((b) => b.value));
export const ALLOWED_TIMELINES = new Set<string>(TIMELINE_OPTIONS.map((t) => t.value));
export const ALLOWED_CONSULTATION_AREAS = new Set<string>(CONSULTATION_AREAS.map((c) => c.value));

/** Strip CR/LF so user input can never inject email headers */
export function singleLine(value: string): string {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

export function escapeHtml(value: string): string {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Allow only safe slug/identifier characters for URL params */
export function sanitizeSlugToken(value: string | null | undefined, maxLen = 80): string {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_:/]/g, "")
    .slice(0, maxLen);
}

export interface ParsedContactContext {
  intent: InquiryIntent | null;
  service: string | null;
  industry: string | null;
  project: string | null;
  source: string | null;
}

/**
 * Safely parses and allowlist-validates URL query parameters for /contact.
 * Invalid values fall back to null and can never inject HTML or scripts.
 */
export function parseContactQueryParams(search: string): ParsedContactContext {
  const params = new URLSearchParams(search);

  const rawIntent = sanitizeSlugToken(params.get("intent"), 24);
  const rawService = sanitizeSlugToken(params.get("service"), 64);
  const rawIndustry = sanitizeSlugToken(params.get("industry"), 64);
  const rawProject = sanitizeSlugToken(params.get("project"), 100);
  const rawSource = sanitizeSlugToken(params.get("source"), 60);

  let intent: InquiryIntent | null = ALLOWED_INTENTS.has(rawIntent)
    ? (rawIntent as InquiryIntent)
    : null;

  const industryMatch = ALLOWED_INDUSTRIES.has(rawIndustry)
    ? INDUSTRY_OPTIONS.find((i) => i.slug === rawIndustry) || null
    : null;

  let service: string | null = ALLOWED_SERVICES.has(rawService) ? rawService : null;

  // If an industry is provided without an explicit service, preselect its recommended service
  if (!service && industryMatch && ALLOWED_SERVICES.has(industryMatch.recommendedServiceSlug)) {
    service = industryMatch.recommendedServiceSlug;
  }

  // If service, industry, or project is provided without explicit intent, default to "project"
  if (!intent && (service || industryMatch || rawProject)) {
    intent = "project";
  }

  return {
    intent,
    service,
    industry: industryMatch ? industryMatch.slug : null,
    project: rawProject || null,
    source: rawSource || null,
  };
}

export interface ContactPayload {
  from_name: string;
  from_email: string;
  intent: InquiryIntent;
  message: string;
  company_name: string;
  service: string;
  industry: string;
  project_ref: string;
  budget: string;
  timeline: string;
  role_title: string;
  consultation_area: string;
  source: string;
  company_website: string; // honeypot
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  landing_page: string;
  referrer: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: ContactPayload;
}

export function normalizeServiceValue(raw: string): string {
  const cleaned = singleLine(raw);
  if (!cleaned) return "";
  const lower = cleaned.toLowerCase();
  const match = SERVICE_OPTIONS.find(
    (s) => s.slug === lower || s.label.toLowerCase() === lower || s.legacyLabel.toLowerCase() === lower
  );
  return match ? match.slug : cleaned.slice(0, 100);
}

export function validateContactPayload(getField: (key: string) => string): ValidationResult {
  const rawIntent = sanitizeSlugToken(getField("intent"), 24);
  const intent: InquiryIntent = ALLOWED_INTENTS.has(rawIntent)
    ? (rawIntent as InquiryIntent)
    : "general";

  const sanitized: ContactPayload = {
    from_name: singleLine(getField("from_name")),
    from_email: singleLine(getField("from_email")),
    intent,
    message: String(getField("message") || "").trim(),
    company_name: singleLine(getField("company_name")).slice(0, FIELD_LIMITS.company),
    service: normalizeServiceValue(getField("service")),
    industry: ALLOWED_INDUSTRIES.has(sanitizeSlugToken(getField("industry"), 64))
      ? sanitizeSlugToken(getField("industry"), 64)
      : "",
    project_ref: sanitizeSlugToken(getField("project_ref"), FIELD_LIMITS.projectRef),
    budget: ALLOWED_BUDGETS.has(sanitizeSlugToken(getField("budget"), 40))
      ? sanitizeSlugToken(getField("budget"), 40)
      : singleLine(getField("budget")).slice(0, 60),
    timeline: ALLOWED_TIMELINES.has(sanitizeSlugToken(getField("timeline"), 40))
      ? sanitizeSlugToken(getField("timeline"), 40)
      : singleLine(getField("timeline")).slice(0, 60),
    role_title: singleLine(getField("role_title")).slice(0, FIELD_LIMITS.roleTitle),
    consultation_area: ALLOWED_CONSULTATION_AREAS.has(sanitizeSlugToken(getField("consultation_area"), 40))
      ? sanitizeSlugToken(getField("consultation_area"), 40)
      : singleLine(getField("consultation_area")).slice(0, 80),
    source: sanitizeSlugToken(getField("source"), FIELD_LIMITS.source) || "direct",
    company_website: String(getField("company_website") || "").trim(),
    utm_source: singleLine(getField("utm_source")).slice(0, 120),
    utm_medium: singleLine(getField("utm_medium")).slice(0, 120),
    utm_campaign: singleLine(getField("utm_campaign")).slice(0, 120),
    landing_page: singleLine(getField("landing_page")).slice(0, 200),
    referrer: singleLine(getField("referrer")).slice(0, 300),
  };

  const errors: Record<string, string> = {};

  if (!sanitized.from_name) {
    errors.from_name = "Please enter your full name.";
  } else if (sanitized.from_name.length > FIELD_LIMITS.name) {
    errors.from_name = `Name must be under ${FIELD_LIMITS.name} characters.`;
  }

  if (!sanitized.from_email) {
    errors.from_email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(sanitized.from_email) || sanitized.from_email.length > FIELD_LIMITS.email) {
    errors.from_email = "Please enter a valid email address.";
  }

  if (intent === "employment") {
    if (!sanitized.company_name) {
      errors.company_name = "Please enter your company or organization name.";
    }
    if (!sanitized.role_title) {
      errors.role_title = "Please specify the role or opportunity.";
    }
  }

  if (!sanitized.message) {
    errors.message = "Please share a brief overview of your requirements or message.";
  } else if (sanitized.message.length < FIELD_LIMITS.messageMin) {
    errors.message = "Please provide a bit more detail (at least 10 characters).";
  } else if (sanitized.message.length > FIELD_LIMITS.messageMax) {
    errors.message = `Message must be under ${FIELD_LIMITS.messageMax} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
