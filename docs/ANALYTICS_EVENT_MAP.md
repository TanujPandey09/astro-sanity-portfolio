# TanujBuilds & Novastaq — GTM-Managed Analytics & Event Map

**GTM Container ID:** `GTM-5W2JT7C6` (`PUBLIC_GTM_ID`)  
**GA4 Measurement ID:** `G-MG1T6B7P94` (managed inside GTM Google Tag) 
**Code Locations:** `src/layouts/Layout.astro`, `src/lib/analytics.ts`, `Contact.astro`, `QuickContactDrawer.astro`, `NovaStackContact.astro`, `CommercialInquirySection.astro`.

---

## 1. Migration Architecture (Zero-Duplicate Guarantee)
- **When `PUBLIC_GTM_ID` is set (GTM Mode):**
  - `Layout.astro` loads **only** `gtm.js?id=GTM-5W2JT7C6` + `<noscript>` iframe and sets `window.__gtmActive = true`.
  - Direct `gtag/js?id=G-MG1T6B7P94` is **automatically skipped** so GA4 never double-counts.
  - Initial page load `page_view` is handled by your GTM **Google Tag (`Initialization – All Pages`)**.
  - Subsequent Astro `ClientRouter` SPA transitions push `{ event: "virtual_page_view", page_location, page_path, page_title }`.
  - All custom events push clean `{ event: "<event_name>", ...params }` objects to `window.dataLayer`.
- **When `PUBLIC_GTM_ID` is unset (Legacy Fallback Mode):**
  - Falls back cleanly to direct `gtag/js?id=${PUBLIC_GA_ID}` so production analytics never drops if GTM is temporarily disabled.
- **Privacy & Consent:**
  - `BLOCKED_PII_KEYS` strips `name`, `email`, `phone`, `message`, etc. defensively.
  - `referrer` and `outbound_click` `link_url` strip query strings & hashes (`origin + pathname` only).
  - Setting `window.__analyticsConsentDenied = true` suppresses all custom pushes.

---

## 2. Exact GTM Configuration Table (`GTM-5W2JT7C6`)

### A. Data Layer Variables (Create in GTM → Variables → User-Defined → Data Layer Variable)
| Variable Name in GTM | Data Layer Variable Name | Purpose |
| :--- | :--- | :--- |
| `DLV - method` | `method` | Form / lead source (`agency_contact_form`, `contact_form`, `quick_contact_drawer`, `service:*`, `industry:*`) |
| `DLV - service` | `service` | Selected service type on lead submission |
| `DLV - budget_tier` | `budget_tier` | Selected budget bracket |
| `DLV - form_id` | `form_id` | Form identifier for start/error events |
| `DLV - error_type` | `error_type` | `validation` or `server` |
| `DLV - location` | `location` | CTA placement (`hero_primary`, `agency_footer`, etc.) |
| `DLV - label` | `label` | Service slug, project name, or template name |
| `DLV - page_path` | `page_path` | Clean pathname (no query string) |
| `DLV - page_location` | `page_location` | Clean `origin + pathname` for SPA views |
| `DLV - page_title` | `page_title` | Document title for SPA views |
| `DLV - utm_source` | `utm_source` | Session-persisted UTM source |
| `DLV - utm_medium` | `utm_medium` | Session-persisted UTM medium |
| `DLV - utm_campaign` | `utm_campaign` | Session-persisted UTM campaign |
| `DLV - landing_page` | `landing_page` | Session entry pathname |
| `DLV - link_domain` | `link_domain` | Outbound destination domain |

### B. Triggers & GA4 Event Tags (Create in GTM → Triggers & Tags)
| GTM Tag Name | Tag Type | GA4 Event Name | Trigger Type & Event Name | Event Parameters to Pass |
| :--- | :--- | :--- | :--- | :--- |
| **GA4 - Config (Existing)** | Google Tag (`G-MG1T6B7P94`) | *(auto initial `page_view`)* | `Initialization – All Pages` | Default |
| **GA4 - SPA Virtual Page View** | GA4 Event | `page_view` | Custom Event: `virtual_page_view` | `page_location`: `{{DLV - page_location}}`, `page_path`: `{{DLV - page_path}}`, `page_title`: `{{DLV - page_title}}` |
| **GA4 - Lead Generated (Key Event)** | GA4 Event | `generate_lead` | Custom Event: `generate_lead` | `method`: `{{DLV - method}}`, `service`: `{{DLV - service}}`, `budget_tier`: `{{DLV - budget_tier}}`, `utm_source`: `{{DLV - utm_source}}`, `utm_medium`: `{{DLV - utm_medium}}`, `utm_campaign`: `{{DLV - utm_campaign}}`, `landing_page`: `{{DLV - landing_page}}` |
| **GA4 - Form Start** | GA4 Event | `contact_form_start` | Custom Event: `contact_form_start` | `form_id`: `{{DLV - form_id}}`, `page_path`: `{{DLV - page_path}}` |
| **GA4 - Form Error** | GA4 Event | `contact_form_error` | Custom Event: `contact_form_error` | `form_id`: `{{DLV - form_id}}`, `error_type`: `{{DLV - error_type}}` |
| **GA4 - Commercial & CTA Clicks** | GA4 Event | `{{Event}}` *(Built-in)* | Custom Event (RegEx matching): `^(view_service\|view_case_study\|view_template\|demo_click\|project_cta_click\|whatsapp_click\|email_click\|book_call_click\|resume_download\|template_purchase_click\|outbound_click)$` | `location`: `{{DLV - location}}`, `label`: `{{DLV - label}}`, `page_path`: `{{DLV - page_path}}`, `link_domain`: `{{DLV - link_domain}}` |

*(Using a single RegEx Custom Event tag with `{{Event}}` covers all 11 click/view events cleanly with zero maintenance sprawl, while keeping `generate_lead` as its own dedicated high-priority GA4 Key Event tag.)*

---

## 3. Coordinated Zero-Downtime Rollout Sequence

1. **In GTM (`GTM-5W2JT7C6`) — Prepare First (Still Unpublished):**
   - Create the Data Layer Variables and 4 GA4 Event Tags above alongside your existing Google Tag (`G-MG1T6B7P94`, `Initialization – All Pages`).
   - Do **not** publish yet if your current live Netlify site does not yet have this updated `Layout.astro` deployed.
2. **In Netlify Dashboard:**
   - Ensure `PUBLIC_GTM_ID=GTM-5W2JT7C6` is set (keeping `PUBLIC_GA_ID` is harmless because updated `Layout.astro` automatically skips direct `gtag.js` whenever `PUBLIC_GTM_ID` is present).
3. **Deploy Updated Code to Netlify:**
   - Push & deploy the updated repo (`Layout.astro` + `analytics.ts`).
4. **Immediately Publish GTM Container (`GTM-5W2JT7C6`):**
   - As soon as Netlify deploy goes live, click **Submit → Publish** in GTM.
5. **Verify in GTM Preview (Tag Assistant) + GA4 DebugView:**
   - Hard-load `/` → verify **exactly 1** `page_view` (from Google Tag).
   - Navigate `/` → `/agency` → `/services/web-development` → verify **1** `virtual_page_view` → GA4 `page_view` per route.
   - Click WhatsApp / Email / Resume / Template CTA → verify clean `dataLayer` event with zero PII.
   - Submit 1 test inquiry → verify **exactly 1** `generate_lead` fires only on `200 OK`, and **0** `generate_lead` on validation error.
6. **Optional Final Cleanup:**
   - Once verified in GA4 Realtime/DebugView for 24–48 hours, you can remove `PUBLIC_GA_ID` from Netlify (or keep it as an automatic fallback if GTM is ever removed).
