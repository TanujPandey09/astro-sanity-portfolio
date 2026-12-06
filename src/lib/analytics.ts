export interface AttributionData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  landing_page: string;
  referrer: string;
}

const ATTRIBUTION_KEY = "tb_attribution_v1";

/**
 * Captures non-PII marketing attribution (UTM params, landing page, referrer)
 * once per browser session so it survives Astro ClientRouter navigation.
 */
const sanitizeToken = (val: string | null | undefined, maxLen = 80): string =>
  String(val || "")
    .replace(/[^a-zA-Z0-9._:/-]/g, "")
    .slice(0, maxLen);

const sanitizeReferrer = (raw: string): string => {
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (typeof window !== "undefined" && parsed.hostname === window.location.hostname) return "";
    // Strip query string and hash so no tokens/PII in referrer URLs are ever stored or sent
    return `${parsed.origin}${parsed.pathname}`.slice(0, 200);
  } catch {
    return "";
  }
};

export function captureAttribution(): AttributionData {
  const empty: AttributionData = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    landing_page: "",
    referrer: "",
  };
  if (typeof window === "undefined") return empty;

  try {
    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: Partial<AttributionData> = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);

    const next: AttributionData = {
      utm_source: sanitizeToken(params.get("utm_source") || existing.utm_source, 80),
      utm_medium: sanitizeToken(params.get("utm_medium") || existing.utm_medium, 80),
      utm_campaign: sanitizeToken(params.get("utm_campaign") || existing.utm_campaign, 100),
      landing_page: existing.landing_page || window.location.pathname.slice(0, 160),
      referrer: existing.referrer || sanitizeReferrer(document.referrer),
    };

    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
    return next;
  } catch {
    return empty;
  }
}

export function getAttribution(): AttributionData {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "", landing_page: "", referrer: "" };
  }
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) return JSON.parse(raw) as AttributionData;
  } catch {}
  return captureAttribution();
}

/**
 * Appends non-PII attribution fields to a FormData payload prior to submission.
 */
export function appendAttributionToFormData(formData: FormData): void {
  const attr = getAttribution();
  if (attr.utm_source) formData.set("utm_source", attr.utm_source);
  if (attr.utm_medium) formData.set("utm_medium", attr.utm_medium);
  if (attr.utm_campaign) formData.set("utm_campaign", attr.utm_campaign);
  if (attr.landing_page) formData.set("landing_page", attr.landing_page);
  if (attr.referrer) formData.set("referrer", attr.referrer);
}

const BLOCKED_PII_KEYS = new Set([
  "name",
  "from_name",
  "email",
  "from_email",
  "phone",
  "tel",
  "message",
  "company_name",
]);

/**
 * Emits a clean analytics event (never includes PII such as names, emails, or phone numbers).
 * - In GTM-managed mode (window.__gtmActive === true): uses dataLayer.push({ event, ... }) ONLY
 *   so GTM triggers control GA4 forwarding with zero duplicate events.
 * - In direct GA4 fallback mode (when PUBLIC_GTM_ID is unset): uses window.gtag("event", ...).
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    __gtmActive?: boolean;
    __analyticsConsentDenied?: boolean;
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };
  if (w.__analyticsConsentDenied === true) return;

  const attr = getAttribution();
  const cleanCustom: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(params)) {
    if (BLOCKED_PII_KEYS.has(key.toLowerCase())) continue;
    if (val !== undefined && val !== null && val !== "") {
      cleanCustom[key] = val;
    }
  }

  const safeParams: Record<string, unknown> = {
    ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
    ...(attr.utm_medium ? { utm_medium: attr.utm_medium } : {}),
    ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
    ...(attr.landing_page ? { landing_page: attr.landing_page } : {}),
    ...(attr.referrer ? { traffic_referrer: attr.referrer } : {}),
    page_path: window.location.pathname,
    ...cleanCustom,
  };

  if (w.__gtmActive) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: name, ...safeParams });
    return;
  }

  if (typeof w.gtag === "function") {
    w.gtag("event", name, safeParams);
  }
}
