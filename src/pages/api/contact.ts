import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false;

const MAX_BODY_BYTES = 24 * 1024; // 24 KB payload limit

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
    },
  });

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Strip CR/LF so user input can never inject extra mail headers
const singleLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-instance rate limit (note: serverless instances do not share memory)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

// Short-window duplicate submission guard (90 seconds)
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

const generateReferenceId = (isAgency: boolean): string => {
  const prefix = isAgency ? 'NSQ' : 'TB';
  const now = new Date();
  const ymd = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(now.getUTCDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return json({ message: 'Submission payload is too large. Please keep your message concise.' }, 413);
    }

    const contentType = (request.headers.get('content-type') || '').toLowerCase();
    let getField: (key: string) => string;

    if (contentType.includes('application/json')) {
      let rawText = '';
      try {
        rawText = await request.text();
      } catch {
        return json({ message: 'Unable to read request body.' }, 400);
      }
      if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
        return json({ message: 'Submission payload is too large. Please keep your message concise.' }, 413);
      }
      let parsed: Record<string, unknown>;
      try {
        const val = JSON.parse(rawText);
        if (!val || typeof val !== 'object' || Array.isArray(val)) {
          return json({ message: 'Invalid JSON object payload.' }, 400);
        }
        parsed = val as Record<string, unknown>;
      } catch {
        return json({ message: 'Malformed JSON payload.' }, 400);
      }
      getField = (key: string) => String(parsed[key] ?? '');
    } else if (
      contentType.includes('multipart/form-data') ||
      contentType.includes('application/x-www-form-urlencoded')
    ) {
      let formData: FormData;
      try {
        formData = await request.formData();
      } catch {
        return json({ message: 'Malformed form payload.' }, 400);
      }
      let totalBytes = 0;
      for (const [, value] of formData.entries()) {
        totalBytes += typeof value === 'string' ? value.length : value.size;
        if (totalBytes > MAX_BODY_BYTES) {
          return json({ message: 'Submission payload is too large. Please keep your message concise.' }, 413);
        }
      }
      getField = (key: string) => String(formData.get(key) ?? '');
    } else {
      return json({ message: 'Unsupported Content-Type. Use form data or JSON.' }, 400);
    }

    // Honeypot: real users never fill this hidden field. Pretend success to bots.
    if (getField('company_website').trim() !== '') {
      return json({ message: 'Inquiry received successfully.', referenceId: 'OK' });
    }

    const name = singleLine(getField('from_name'));
    const email = singleLine(getField('from_email'));
    const rawSubject = singleLine(getField('subject'));
    const message = getField('message').trim();
    const company = singleLine(getField('company_name'));
    const service = singleLine(getField('service'));
    const budget = singleLine(getField('budget'));
    const timeline = singleLine(getField('timeline'));
    const source = singleLine(getField('source') || 'portfolio');

    // Non-PII attribution fields
    const utmSource = singleLine(getField('utm_source')).slice(0, 120);
    const utmMedium = singleLine(getField('utm_medium')).slice(0, 120);
    const utmCampaign = singleLine(getField('utm_campaign')).slice(0, 120);
    const landingPage = singleLine(getField('landing_page')).slice(0, 200);
    const referrer = singleLine(getField('referrer')).slice(0, 300);

    const isAgency =
      source === 'novastaq' ||
      source === 'novastack' ||
      source.startsWith('service:') ||
      source.startsWith('industry:') ||
      Boolean(service || budget || company || timeline);

    const subject =
      rawSubject || (isAgency ? `Novastaq Project Inquiry: ${service || 'General'}` : 'New Portfolio Contact');

    if (!name || !email || !message) {
      return json({ message: 'Missing required fields: name, email, and message are mandatory.' }, 400);
    }
    if (!EMAIL_RE.test(email)) {
      return json({ message: 'Please enter a valid email address.' }, 400);
    }
    if (name.length > 120 || email.length > 200 || subject.length > 180 || message.length > 6000) {
      return json({ message: 'One or more fields exceed maximum character limits.' }, 400);
    }

    // Duplicate submission guard
    const now = Date.now();
    const dedupKey = `${email.toLowerCase()}|${message.slice(0, 140)}`;
    const prev = recentSubmissions.get(dedupKey);
    if (prev && now - prev.ts < DEDUP_WINDOW_MS) {
      return json({
        message: `Your inquiry (${prev.refId}) was already received. Tanuj will reply within 24 hours.`,
        referenceId: prev.refId,
        duplicate: true,
      });
    }

    let ip = 'unknown';
    try {
      ip =
        request.headers.get('x-nf-client-connection-ip') ||
        request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
        clientAddress ||
        'unknown';
    } catch {
      /* clientAddress can throw outside a real request context */
    }
    if (isRateLimited(ip)) {
      return json({ message: 'Too many messages. Please try again in a few minutes.' }, 429);
    }

    const smtpUser = import.meta.env.SMTP_USER || process.env.SMTP_USER;
    const smtpPass = import.meta.env.SMTP_PASS || process.env.SMTP_PASS;
    const smtpHost = import.meta.env.SMTP_HOST || process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = import.meta.env.SMTP_PORT || process.env.SMTP_PORT || '465';
    const contactEmail = import.meta.env.CONTACT_EMAIL || process.env.CONTACT_EMAIL || 'tanujp09@gmail.com';

    if (!smtpUser || !smtpPass) {
      console.error('Missing SMTP credentials on server environment');
      return json(
        {
          message: 'Mail service is temporarily offline. Please email tanujp09@gmail.com directly.',
        },
        500
      );
    }

    const referenceId = generateReferenceId(isAgency);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass.replace(/\s+/g, ''),
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = company ? escapeHtml(company) : 'Not specified';
    const safeService = service ? escapeHtml(service) : 'General Inquiry';
    const safeBudget = budget ? escapeHtml(budget) : 'Not specified';
    const safeTimeline = timeline ? escapeHtml(timeline) : 'Not specified';
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);
    const safeSource = escapeHtml(source);

    const attributionParts = [
      utmSource ? `utm_source=${utmSource}` : '',
      utmMedium ? `utm_medium=${utmMedium}` : '',
      utmCampaign ? `utm_campaign=${utmCampaign}` : '',
      landingPage ? `landing=${landingPage}` : '',
      referrer ? `ref=${referrer}` : '',
    ].filter(Boolean);
    const attributionSummary = attributionParts.length ? attributionParts.join(' · ') : 'Direct';

    const emailSubject = isAgency
      ? `[Novastaq Studio · ${referenceId}] ${safeService} — ${safeCompany !== 'Not specified' ? safeCompany : safeName}`
      : `[TanujBuilds · ${referenceId}] ${safeSubject}`;

    const textContent = isAgency
      ? `Novastaq Studio Project Inquiry (${referenceId})\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nService: ${service || 'General'}\nBudget: ${budget || 'N/A'}\nTimeline: ${timeline || 'N/A'}\nSource: ${source}\nAttribution: ${attributionSummary}\n\nProject Scope:\n${message}`
      : `TanujBuilds Portfolio Inquiry (${referenceId})\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nAttribution: ${attributionSummary}\n\nMessage:\n${message}`;

    const htmlContent = isAgency
      ? `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; max-width: 620px; background-color: #FFFFFF; color: #0F172A;">
          <div style="border-bottom: 2px solid #2563EB; padding-bottom: 16px; margin-bottom: 20px;">
            <p style="color: #2563EB; margin: 0 0 4px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Ref: ${referenceId} · ${safeSource}</p>
            <h2 style="color: #0F172A; margin: 0; font-size: 20px; font-weight: 700;">Novastaq Studio Project Inquiry</h2>
            <p style="color: #64748B; margin: 4px 0 0 0; font-size: 13px;">Founder-Led Digital Development Studio · Client Inquiry</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 140px; font-weight: 500;">Client Name:</td>
              <td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Work Email:</td>
              <td style="padding: 8px 0; color: #2563EB; font-weight: 600;"><a href="mailto:${safeEmail}" style="color: #2563EB; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Company:</td>
              <td style="padding: 8px 0; color: #0F172A;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Service Required:</td>
              <td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Project Budget:</td>
              <td style="padding: 8px 0; color: #059669; font-weight: 600;">${safeBudget}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Preferred Timeline:</td>
              <td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${safeTimeline}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B; font-weight: 500;">Attribution:</td>
              <td style="padding: 8px 0; color: #475569; font-size: 12px;">${escapeHtml(attributionSummary)}</td>
            </tr>
          </table>

          <div style="padding: 16px; background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; margin-top: 10px;">
            <p style="margin: 0 0 8px 0; font-weight: 600; font-size: 13px; color: #475569; text-transform: uppercase; letter-spacing: 0.05em;">Project Description &amp; Requirements:</p>
            <p style="margin: 0; white-space: pre-wrap; color: #1E293B; line-height: 1.6; font-size: 14px;">${safeMessage}</p>
          </div>
          <div style="margin-top: 20px; padding-top: 12px; border-top: 1px solid #F1F5F9; font-size: 12px; color: #94A3B8;">
            Sent from Novastaq Studio (tanujbuilds.site) · Replying to this email replies directly to ${safeEmail}
          </div>
        </div>
      `
      : `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; border: 1px solid #E2E8F0; border-radius: 10px; max-width: 600px;">
          <p style="color: #5E6AD2; margin: 0 0 4px 0; font-size: 11px; font-weight: 700; text-transform: uppercase;">Ref: ${referenceId}</p>
          <h2 style="color: #0F172A; border-bottom: 1px solid #E2E8F0; padding-bottom: 10px; margin-top: 0;">New Portfolio Inquiry</h2>
          <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p style="font-size: 12px; color: #64748B;"><strong>Attribution:</strong> ${escapeHtml(attributionSummary)}</p>
          <div style="margin-top: 16px; padding: 15px; background: #F8FAFC; border-radius: 8px; border-left: 3px solid #5E6AD2;">
            <p style="margin-top: 0; font-weight: 600;">Message:</p>
            <p style="white-space: pre-wrap; color: #1E293B; line-height: 1.6;">${safeMessage}</p>
          </div>
        </div>
      `;

    // 1. Deliver primary owner notification
    await transporter.sendMail({
      from: smtpUser,
      to: contactEmail,
      replyTo: email,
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

    // 2. Non-blocking client acknowledgment email (failure here MUST NOT fail the inquiry)
    try {
      const brandTitle = isAgency ? 'Novastaq Studio' : 'Tanuj Pandey (TanujBuilds)';
      const accentColor = isAgency ? '#2563EB' : '#5E6AD2';
      await transporter.sendMail({
        from: smtpUser,
        to: email,
        replyTo: contactEmail,
        subject: `Inquiry Received (${referenceId}) — ${brandTitle}`,
        text: `Hi ${name},\n\nThank you for reaching out to ${brandTitle}. Your inquiry (${referenceId}) has been received.\n\nTanuj Pandey reviews every brief personally and will reply within 24 hours.\n\nBest regards,\nTanuj Pandey\nhttps://tanujbuilds.site`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; border: 1px solid #E2E8F0; border-radius: 12px; max-width: 560px; color: #0F172A;">
            <p style="color: ${accentColor}; margin: 0 0 6px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Reference: ${referenceId}</p>
            <h2 style="margin: 0 0 12px 0; font-size: 18px;">We received your inquiry, ${safeName}.</h2>
            <p style="margin: 0 0 12px 0; color: #475569; line-height: 1.6; font-size: 14px;">
              Thank you for contacting <strong>${brandTitle}</strong>. Founder Tanuj Pandey reviews every brief personally and will respond within 24 hours with next steps.
            </p>
            <p style="margin: 0; color: #64748B; font-size: 12px;">
              Need to add links or a Figma file? Simply reply directly to this email.
            </p>
          </div>
        `,
      });
    } catch (ackError) {
      console.warn('Client acknowledgment email failed (primary inquiry succeeded):', ackError);
    }

    return json({
      message: isAgency
        ? `Thank you for contacting Novastaq Studio. Your inquiry (${referenceId}) has been received — Tanuj will reply within 24 hours.`
        : `Thank you! Your message (${referenceId}) has been received — Tanuj will reply shortly.`,
      referenceId,
    });
  } catch (error: any) {
    console.error('SMTP Error:', error?.message || error);
    return json(
      { message: 'Failed to send inquiry. Please email tanujp09@gmail.com directly.' },
      500
    );
  }
};
