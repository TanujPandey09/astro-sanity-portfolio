# TanujBuilds & Novastaq — Analytics & Conversion Event Map

**Implementation:** `src/lib/analytics.ts` + delegated click listener in `src/layouts/Layout.astro` + form handlers in `Contact.astro`, `QuickContactDrawer.astro`, `NovaStackContact.astro`, and `CommercialInquirySection.astro`.

---

## 1. Privacy & Attribution Rules
- **Zero PII Policy:** Names, email addresses, phone numbers, company names, and message contents are **never** passed to `gtag()`.
- **Session Attribution (`sessionStorage` key `tb_attribution_v1`):**
  - Captures `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, and sanitized external `referrer` (`origin + pathname` only — query strings and hashes stripped).
  - Survives Astro `ClientRouter` SPA transitions within the session.
  - Attached to GA4 events and `/api/contact` FormData for owner email visibility.
- **No Duplicate Scripts:** GA4 loads once conditionally when `PUBLIC_GA_ID` is configured (`window.__gaTrackingBound` prevents duplicate listener registration across SPA swaps).

---

## 2. Documented GA4 Events

| Event Name | Trigger | Parameters Sent (Zero PII) |
| :--- | :--- | :--- |
| `page_view` | `astro:page-load` | `page_location`, `page_path`, `page_title` |
| `view_service` | Click on service cards / links (`[data-track-event="view_service"]`) | `label` (service slug), `page_path` |
| `view_case_study` | Click on case study title/link (`[data-track-event="view_case_study"]`) | `label` (project name), `page_path` |
| `view_template` | Click on template details (`[data-track-event="view_template"]`) | `label` (template name), `page_path` |
| `demo_click` | Click on Live Preview / Demo links (`[data-track-event="demo_click"]`) | `label` (project/template name), `page_path` |
| `project_cta_click` | Click on primary project / custom-build CTAs | `location`, `label`, `page_path` |
| `contact_form_start` | First `input`/`change` inside any inquiry form (fires **once** per form session) | `form_id`, `utm_*`, `landing_page` |
| `generate_lead` | Fired **only** on HTTP `200 OK` non-duplicate response from `/api/contact` | `method`, `service`, `budget_tier`, `utm_*`, `landing_page` |
| `contact_form_error` | Client validation failure or server error | `form_id`, `error_type` (`validation` \| `server`) |
| `whatsapp_click` | Click on any `wa.me` link | `location`, `page_path` |
| `email_click` | Click on `mailto:` link or Copy Email button | `location`, `page_path` |
| `book_call_click` | Click on 15-min call booking CTA | `location`, `page_path` |
| `resume_download` | Click on `/Resume.pdf` link | `location`, `page_path` |
| `template_purchase_click` | Click on Gumroad purchase button | `label` (template name), `page_path` |
| `outbound_click` | Any other external `http(s)` link click | `link_url`, `link_domain` |
