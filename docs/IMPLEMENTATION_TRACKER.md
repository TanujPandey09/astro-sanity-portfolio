# TanujBuilds & Novastaq — Implementation Tracker

**Legend:** `Pending` | `In Progress` | `Implemented` | `Verified` | `Blocked`

| Phase | Task | Status | Notes / Evidence |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Complete repository, route, dependency & brand spelling audit | Verified | `docs/WEBSITE_AUDIT.md` |
| **Phase 0** | Create all 6 baseline documentation files in `docs/` | Verified | All 6 docs created |
| **Phase 1** | Add `public/_headers` (security + immutable asset caching) | Verified | Created `public/_headers` |
| **Phase 1** | Harden `src/pages/api/contact.ts` (24KB limit, ref ID, non-blocking client auto-reply, UTMs, 90s dedup, `no-store`/`nosniff`, JSON+FormData parsing) | Verified | 6/6 live API tests passed (`400`, `413`, `200` honeypot + headers) |
| **Phase 1** | Wire agency, portfolio, drawer & commercial forms (`generate_lead`, `contact_form_start`, `contact_form_error`, UTMs, double-submit lock) | Verified | `NovaStackContact.astro`, `Contact.astro`, `QuickContactDrawer.astro`, `CommercialInquirySection.astro` |
| **Phase 2** | Homepage Hero value-prop `<h1>`, remove public visitor telemetry pill, keep portrait | Verified | `Hero.astro` (`h1Count: 1` live verified) |
| **Phase 2** | Homepage Selected Work: 1 flagship + 2-col grid + accurate ownership badges | Verified | `HomeLayout.astro`, `ProjectItem.astro` |
| **Phase 2** | Homepage Services direct links to `/services/*`, Industry Solutions strip & Insights rename | Verified | `Services.astro`, `HomeLayout.astro` |
| **Phase 2** | Templates dual-CTA (`Get a Similar Website` + `Buy Template`) on cards AND detail pages | Verified | `TemplateCard.astro`, `templates/[...slug].astro` |
| **Phase 2** | Public-facing `Novastaq` branding across agency UI, templates, chatbot, metadata & runtime Sanity normalization | Verified | Updated across all public UI & API files |
| **Phase 3** | Build 7 `/services/*` commercial landing pages + `/services` index | Verified | All 8 routes HTTP `200`, unique titles, valid JSON-LD |
| **Phase 3** | Build 5 `/industries/*` landing pages + `/industries` index | Verified | All 6 routes HTTP `200`, unique titles, valid JSON-LD |
| **Phase 4** | Update `sitemap.xml.ts`, `llms.txt.ts`, `llms-full.txt.ts` & JSON-LD for new routes & Novastaq | Verified | All 5 feeds HTTP `200`, sitemap includes all service & industry routes |
| **Phase 5** | Full 13+ event GA4 conversion suite + sanitized session UTM/referrer attribution (zero PII) | Verified | `src/lib/analytics.ts`, `src/layouts/Layout.astro`, `docs/ANALYTICS_EVENT_MAP.md` |
| **Phase 6** | Remove confirmed unused dependencies (`three`, `openai`, `@astrojs/vercel`) | Verified | `package.json` synced via `npm install` |
| **Phase 6** | Final QA deliverables (`FINAL_QA_REPORT.md`, `DEPLOYMENT_CHECKLIST.md`, `ANALYTICS_EVENT_MAP.md`) | Verified | All 3 created in `docs/` |
| **Phase 6** | Final production build (`npm run build`) after QA fixes | Verified | Passed with exit code `0` (18.86s, zero errors) |
| **Post-Deploy** | Live SMTP end-to-end test & Lighthouse lab run on deployed Netlify URL | Pending | Owner post-deploy verification per `docs/DEPLOYMENT_CHECKLIST.md` |
