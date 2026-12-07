import { appendAttributionToFormData, trackEvent } from "../analytics";
import type { InquiryIntent } from "./config";

export interface SubmissionResult {
  ok: boolean;
  status: number;
  message: string;
  referenceId?: string;
  duplicate?: boolean;
  fieldErrors?: Record<string, string>;
}

const REQUEST_TIMEOUT_MS = 20_000;

/**
 * Submits the unified contact form to /api/contact with attribution,
 * timeout protection, and clean GTM/GA4 analytics emission.
 */
export async function submitContactForm(form: HTMLFormElement): Promise<SubmissionResult> {
  const formData = new FormData(form);
  appendAttributionToFormData(formData);

  const intent = String(formData.get("intent") || "general") as InquiryIntent;
  const service = String(formData.get("service") || "");
  const industry = String(formData.get("industry") || "");
  const projectRef = String(formData.get("project_ref") || "");
  const budget = String(formData.get("budget") || "");
  const source = String(formData.get("source") || "direct");

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
      signal: controller.signal,
    });

    window.clearTimeout(timeoutId);

    const data = await response.json().catch(() => ({} as Record<string, unknown>));
    const message =
      typeof data.message === "string"
        ? data.message
        : response.ok
          ? "Your message has been received."
          : "Unable to send your message right now. Please try again or email directly.";

    if (!response.ok) {
      const errorType =
        response.status === 429
          ? "rate_limited"
          : response.status === 400
            ? "validation_error"
            : `http_${response.status}`;

      trackEvent("contact_form_error", {
        form_id: "unified_contact",
        method: "unified_contact_form",
        inquiry_intent: intent,
        source,
        error_type: errorType,
      });

      return {
        ok: false,
        status: response.status,
        message,
        fieldErrors:
          data.errors && typeof data.errors === "object"
            ? (data.errors as Record<string, string>)
            : undefined,
      };
    }

    const isDuplicate = Boolean(data.duplicate);

    // Track conversions cleanly without double-counting duplicates or mixing employment with commercial leads
    if (!isDuplicate) {
      const commonParams: Record<string, unknown> = {
        form_id: "unified_contact",
        method: "unified_contact_form",
        inquiry_intent: intent,
        source,
        ...(service ? { service } : {}),
        ...(industry ? { industry } : {}),
        ...(projectRef ? { project: projectRef } : {}),
        ...(budget ? { budget_tier: budget } : {}),
      };

      if (intent === "employment") {
        // Keep recruitment inquiries separate from commercial generate_lead conversion metrics
        trackEvent("employment_inquiry_submitted", commonParams);
      } else {
        trackEvent("generate_lead", commonParams);
      }
    }

    return {
      ok: true,
      status: response.status,
      message,
      referenceId: typeof data.referenceId === "string" ? data.referenceId : undefined,
      duplicate: isDuplicate,
    };
  } catch (err: unknown) {
    window.clearTimeout(timeoutId);
    const isAbort = err instanceof DOMException && err.name === "AbortError";

    trackEvent("contact_form_error", {
      form_id: "unified_contact",
      method: "unified_contact_form",
      inquiry_intent: intent,
      source,
      error_type: isAbort ? "timeout" : "network_error",
    });

    return {
      ok: false,
      status: 0,
      message: isAbort
        ? "The request timed out. Please try again or email directly."
        : "Network error — please check your connection and try again.",
    };
  }
}
