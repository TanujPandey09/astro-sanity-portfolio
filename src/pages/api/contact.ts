import type { APIRoute } from "astro";
import nodemailer from "nodemailer";
import {
  CONTACT_INFO,
  getBudgetLabel,
  getConsultationLabel,
  getIndustryLabel,
  getIntentLabel,
  getServiceLabel,
  getTimelineLabel,
  type InquiryIntent,
} from "../../lib/contact/config";
import {
  escapeHtml,
  validateContactPayload,
} from "../../lib/contact/validation";

export const prerender = false;

const MAX_BODY_BYTES = 24 * 1024; // 24 KB payload limit

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  });

// Best-effort per-instance rate limit (serverless instances do not share memory)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

// Best-effort per-instance duplicate submission guard (90 seconds)
const DEDUP_WINDOW_MS = 90 * 1000;
const recentSubmissions = new Map<string, { refId: string; ts: number }>();

const isRateLimited = (key: string) => {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
};

const generateReferenceId = (intent: InquiryIntent): string => {
  const prefix = intent === "project" || intent === "consultation" ? "NSQ" : "TB";
  const now = new Date();
  const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return json(
        { message: "Submission payload is too large. Please keep your message concise." },
        413
      );
    }

    const contentType = (request.headers.get("content-type") || "").toLowerCase();
    let getField: (key: string) => string;

    if (contentType.includes("application/json")) {
      let rawText = "";
      try {
        rawText = await request.text();
      } catch {
        return json({ message: "Unable to read request body." }, 400);
      }
      if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
        return json(
          { message: "Submission payload is too large. Please keep your message concise." },
          413
        );
      }
      let parsed: Record<string, unknown>;
      try {
        const val = JSON.parse(rawText);
        if (!val || typeof val !== "object" || Array.isArray(val)) {
          return json({ message: "Invalid JSON object payload." }, 400);
        }
        parsed = val as Record<string, unknown>;
      } catch {
        return json({ message: "Malformed JSON payload." }, 400);
      }
      getField = (key: string) => String(parsed[key] ?? "");
    } else if (
      contentType.includes("multipart/form-data") ||
      contentType.includes("application/x-www-form-urlencoded")
    ) {
      let formData: FormData;
      try {
        formData = await request.formData();
      } catch {
        return json({ message: "Malformed form payload." }, 400);
      }
      let totalBytes = 0;
      for (const [, value] of formData.entries()) {
        totalBytes += typeof value === "string" ? value.length : value.size;
        if (totalBytes > MAX_BODY_BYTES) {
          return json(
            { message: "Submission payload is too large. Please keep your message concise." },
            413
          );
        }
      }
      getField = (key: string) => String(formData.get(key) ?? "");
    } else {
      return json({ message: "Unsupported Content-Type. Use form data or JSON." }, 400);
    }

    const { valid, errors, sanitized } = validateContactPayload(getField);

    // Honeypot: real users never fill this hidden field. Pretend success to bots.
    if (sanitized.company_website !== "") {
      return json({ message: "Inquiry received successfully.", referenceId: "OK" });
    }

    if (!valid) {
      const firstError =
        Object.values(errors)[0] || "Please check the required fields and try again.";
      return json({ message: firstError, errors }, 400);
    }

    // Duplicate submission guard (per-instance, 90s window)
    const now = Date.now();
    const dedupKey = `${sanitized.from_email.toLowerCase()}|${sanitized.intent}|${sanitized.message.slice(0, 140)}`;
    const prev = recentSubmissions.get(dedupKey);
    if (prev && now - prev.ts < DEDUP_WINDOW_MS) {
      return json({
        message: `Your inquiry (${prev.refId}) was already received. ${CONTACT_INFO.responseTime}.`,
        referenceId: prev.refId,
        duplicate: true,
      });
    }

    let ip = "unknown";
    try {
      ip =
        request.headers.get("x-nf-client-connection-ip") ||
        request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
        clientAddress ||
        "unknown";
    } catch {
      /* clientAddress can throw outside a live request context */
    }
    if (isRateLimited(ip)) {
      return json(
        { message: "Too many messages sent recently. Please try again in a few minutes." },
        429
      );
    }

    const smtpUser = import.meta.env.SMTP_USER || process.env.SMTP_USER;
    const smtpPass = import.meta.env.SMTP_PASS || process.env.SMTP_PASS;
    const smtpHost = import.meta.env.SMTP_HOST || process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = import.meta.env.SMTP_PORT || process.env.SMTP_PORT || "465";
    const contactEmail =
      import.meta.env.CONTACT_EMAIL || process.env.CONTACT_EMAIL || CONTACT_INFO.email;

    if (!smtpUser || !smtpPass) {
      console.error("Missing SMTP credentials on server environment");
      return json(
        {
          message: `Mail service is temporarily unavailable. Please email ${CONTACT_INFO.email} directly.`,
        },
        500
      );
    }

    const referenceId = generateReferenceId(sanitized.intent);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465,
      connectionTimeout: 12_000,
      greetingTimeout: 12_000,
      socketTimeout: 15_000,
      auth: {
        user: smtpUser,
        pass: smtpPass.replace(/\s+/g, ""),
      },
    });

    const intentLabel = getIntentLabel(sanitized.intent);
    const serviceLabel = getServiceLabel(sanitized.service);
    const industryLabel = getIndustryLabel(sanitized.industry);
    const budgetLabel = getBudgetLabel(sanitized.budget);
    const timelineLabel = getTimelineLabel(sanitized.timeline);
    const consultationLabel = getConsultationLabel(sanitized.consultation_area);

    const attributionParts = [
      sanitized.source ? `source=${sanitized.source}` : "",
      sanitized.utm_source ? `utm_source=${sanitized.utm_source}` : "",
      sanitized.utm_medium ? `utm_medium=${sanitized.utm_medium}` : "",
      sanitized.utm_campaign ? `utm_campaign=${sanitized.utm_campaign}` : "",
      sanitized.landing_page ? `landing=${sanitized.landing_page}` : "",
      sanitized.referrer ? `ref=${sanitized.referrer}` : "",
    ].filter(Boolean);
    const attributionSummary = attributionParts.length ? attributionParts.join(" · ") : "Direct";

    const subjectContext =
      sanitized.intent === "project"
        ? serviceLabel || "New Project"
        : sanitized.intent === "employment"
          ? sanitized.role_title || "Employment Opportunity"
          : sanitized.intent === "consultation"
            ? consultationLabel || "Technical Consultation"
            : "General Inquiry";

    const emailSubject = `[${intentLabel} · ${referenceId}] ${subjectContext} — ${
      sanitized.company_name || sanitized.from_name
    }`;

    const rows: Array<{ label: string; value: string; isEmail?: boolean }> = [
      { label: "Name", value: sanitized.from_name },
      { label: "Email", value: sanitized.from_email, isEmail: true },
      { label: "Inquiry Type", value: intentLabel },
    ];

    if (sanitized.company_name) rows.push({ label: "Company", value: sanitized.company_name });
    if (sanitized.intent === "project") {
      if (serviceLabel) rows.push({ label: "Service", value: serviceLabel });
      if (industryLabel) rows.push({ label: "Industry", value: industryLabel });
      if (sanitized.project_ref) rows.push({ label: "Reference Project", value: sanitized.project_ref });
      if (budgetLabel) rows.push({ label: "Estimated Budget", value: budgetLabel });
      if (timelineLabel) rows.push({ label: "Timeline", value: timelineLabel });
    } else if (sanitized.intent === "employment") {
      if (sanitized.role_title) rows.push({ label: "Role / Opportunity", value: sanitized.role_title });
    } else if (sanitized.intent === "consultation") {
      if (consultationLabel) rows.push({ label: "Consultation Area", value: consultationLabel });
    }
    rows.push({ label: "Attribution", value: attributionSummary });

    const textContent = [
      `${CONTACT_INFO.brandName} — ${intentLabel} (${referenceId})`,
      "",
      ...rows.map((r) => `${r.label}: ${r.value}`),
      "",
      "Message / Details:",
      sanitized.message,
    ].join("\n");

    const htmlRows = rows
      .map((r) => {
        const safeVal = escapeHtml(r.value);
        const valueCell = r.isEmail
          ? `<a href="mailto:${safeVal}" style="color: #5E6AD2; text-decoration: none; font-weight: 600;">${safeVal}</a>`
          : safeVal;
        return `
          <tr>
            <td style="padding: 8px 12px 8px 0; color: #64748B; width: 155px; font-weight: 500; vertical-align: top;">${escapeHtml(r.label)}</td>
            <td style="padding: 8px 0; color: #0F172A; font-weight: 500;">${valueCell}</td>
          </tr>`;
      })
      .join("");

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; max-width: 620px; background-color: #FFFFFF; color: #0F172A;">
        <div style="border-bottom: 2px solid #5E6AD2; padding-bottom: 14px; margin-bottom: 18px;">
          <p style="color: #5E6AD2; margin: 0 0 4px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Ref: ${escapeHtml(referenceId)} · ${escapeHtml(intentLabel)}</p>
          <h2 style="color: #0F172A; margin: 0; font-size: 20px; font-weight: 700;">${escapeHtml(subjectContext)}</h2>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          ${htmlRows}
        </table>

        <div style="padding: 16px; background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
          <p style="margin: 0 0 8px 0; font-weight: 600; font-size: 12px; color: #475569; text-transform: uppercase; letter-spacing: 0.05em;">Message &amp; Requirements</p>
          <p style="margin: 0; white-space: pre-wrap; color: #1E293B; line-height: 1.6; font-size: 14px;">${escapeHtml(sanitized.message)}</p>
        </div>
        <div style="margin-top: 18px; padding-top: 12px; border-top: 1px solid #F1F5F9; font-size: 12px; color: #64748B;">
          Sent via ${CONTACT_INFO.siteUrl}/contact · Reply directly to respond to ${escapeHtml(sanitized.from_email)}
        </div>
      </div>
    `;

    // 1. Primary owner notification
    await transporter.sendMail({
      from: smtpUser,
      to: contactEmail,
      replyTo: sanitized.from_email,
      subject: emailSubject,
      text: textContent,
      html: htmlContent,
    });

    // Record successful receipt for duplicate guard
    recentSubmissions.set(dedupKey, { refId: referenceId, ts: now });
    if (recentSubmissions.size > 300) {
      for (const [k, v] of recentSubmissions) {
        if (now - v.ts >= DEDUP_WINDOW_MS) recentSubmissions.delete(k);
      }
    }

    // 2. Non-blocking client acknowledgment email
    try {
      await transporter.sendMail({
        from: smtpUser,
        to: sanitized.from_email,
        replyTo: contactEmail,
        subject: `Message Received (${referenceId}) — ${CONTACT_INFO.brandName}`,
        text: `Hi ${sanitized.from_name},\n\nThank you for reaching out. Your ${intentLabel.toLowerCase()} (${referenceId}) has been received.\n\n${CONTACT_INFO.founderName} reviews every message personally and ${CONTACT_INFO.responseTime.toLowerCase()}.\n\nBest regards,\n${CONTACT_INFO.founderName}\n${CONTACT_INFO.siteUrl}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; max-width: 560px; color: #0F172A;">
            <p style="color: #5E6AD2; margin: 0 0 6px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Reference: ${escapeHtml(referenceId)}</p>
            <h2 style="margin: 0 0 12px 0; font-size: 18px;">Thanks for reaching out, ${escapeHtml(sanitized.from_name)}.</h2>
            <p style="margin: 0 0 12px 0; color: #475569; line-height: 1.6; font-size: 14px;">
              Your ${escapeHtml(intentLabel.toLowerCase())} has been received. ${CONTACT_INFO.founderName} reviews every message personally and ${CONTACT_INFO.responseTime.toLowerCase()}.
            </p>
            <p style="margin: 0; color: #64748B; font-size: 12px;">
              Have additional links, docs, or a Figma file to share? Reply directly to this email.
            </p>
          </div>
        `,
      });
    } catch (ackError) {
      console.warn("Client acknowledgment email failed (primary inquiry succeeded):", ackError);
    }

    return json({
      message: `Thank you for reaching out. Your message (${referenceId}) has been received — ${CONTACT_INFO.responseTime.toLowerCase()}.`,
      referenceId,
    });
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("SMTP Error:", errMsg);
    return json(
      {
        message: `Unable to send your message right now. Please email ${CONTACT_INFO.email} directly.`,
      },
      500
    );
  }
};
