# TanujBuilds & Novastaq — Implementation Plan

## Approved Decisions
1. **Public Agency Brand:** **Novastaq** / **Novastaq Studio** (internal filenames, `.ns-*` classes, routes, and Sanity schema types preserved).
2. **Dual-Brand Semantic Design System:** Retain `#5E6AD2` (TanujBuilds Personal Portfolio) and `#2563EB` (Novastaq Agency) under unified semantic CSS variables, shared spacing, typography, cards, forms, and accessibility states.
3. **No Pricing Changes:** Keep existing approved USD starting prices untouched.
4. **No Fake Proof:** Zero fabricated testimonials, fake metrics, or unsupported claims.

---

## Phased Execution Roadmap

### Phase 0 — Documentation & Baseline
- Create `docs/WEBSITE_AUDIT.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/SEO_STRATEGY.md`, `docs/DESIGN_SYSTEM.md`, `docs/IMPLEMENTATION_TRACKER.md`, and `docs/OFF_PAGE_SEO_PLAN.md`.
- Record route inventory, bundle snapshot, dependency audit, and brand spelling classification.

### Phase 1 — Critical Conversion & Security Fixes
- Create `public/_headers` with safe security headers (compatible with Sanity CDN, GA4, Google Fonts, Devicon CDN, YouTube/Loom embeds) and immutable cache rules for `/_astro/*`.
- Upgrade `src/pages/api/contact.ts`:
  - Payload size validation (`Content-Length` / serialized size guard).
  - Unique inquiry reference ID (`NSQ-YYYYMMDD-XXXX` or `TB-YYYYMMDD-XXXX`).
  - Non-blocking client acknowledgment email (if acknowledgment fails, owner-received inquiry still succeeds cleanly).
  - UTM & landing-page attribution fields (`utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, `referrer`).
  - Short-window duplicate submission protection.
  - Novastaq branding in agency emails.
- Wire `generate_lead`, `contact_form_start`, `contact_form_error`, and duplicate-submit lock in `NovaStackContact.astro`, `Contact.astro`, and `QuickContactDrawer.astro`.

### Phase 2 — Homepage & Novastaq Agency Polish
- Update `Hero.astro`: value-proposition `<h1>`, remove public `Active Now / Past Visits` telemetry pill, preserve portrait and dark editorial identity.
- Update `HomeLayout.astro` + `ProjectItem.astro`: 1 flagship full-width case study + responsive 2-column grid for remaining projects with accurate ownership categories (*Employment*, *Founder SaaS*, *Independent*, *Commercial Template*).
- Update `Services.astro`: business-oriented 4-service cards linking directly to `/services/web-development`, `/services/saas-development`, `/services/ai-integration`, `/services/white-label-development`, plus an Industry Solutions strip linking to `/industries/*`.
- Update `TemplateCard.astro` and `templates/[...slug].astro`: add `"Get a Similar Website"` lead CTA alongside `"Buy Template"`.
- Update `Header.astro` / `Footer.astro`: clear navigation (`Work`, `Services`, `Agency`, `About`, `Templates`, `Insights`, `Contact`), primary CTA `Discuss a Project`.
- Apply **Novastaq** public branding across all agency components, emails, metadata, structured data, and `AgencySettings.js` defaults.

### Phase 3 — Commercial SEO Pages (7 Services + 5 Industries)
- Create typed content modules:
  - `src/data/services.ts` (7 distinct, high-intent commercial services)
  - `src/data/industries.ts` (5 distinct industry solutions anchored to real demos: Lumina Dental, Traveli Pro, Apex Luxury, Tablory, Startups/SaaS)
- Create reusable Astro templates & dynamic routes:
  - `src/pages/services/index.astro` + `src/pages/services/[slug].astro`
  - `src/pages/industries/index.astro` + `src/pages/industries/[slug].astro`
  - Shared `src/components/Commercial/CommercialInquirySection.astro` that preselects the relevant service/industry and captures UTM attribution.

### Phase 4 — Technical SEO, AEO & GEO
- Update `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` to include all 7 `/services/*` and 5 `/industries/*` pages and **Novastaq** branding.
- Validate canonicals, breadcrumbs, `Service` / `Organization` / `BreadcrumbList` / `FAQPage` JSON-LD, and internal cross-linking.

### Phase 5 — Analytics & Lead Attribution
- Upgrade `src/lib/analytics.ts` with session UTM/landing-page attribution store (zero PII) and all 13 documented conversion events wired via delegated listeners and form handlers across `/`, `/agency`, `/services/*`, `/industries/*`, `/projects/*`, and `/templates/*`.

### Phase 6 — Dependency Cleanup & Production QA
- Remove confirmed unused dependencies from `package.json` and unused legacy agency components.
- Run `npm run build`, verify routes, forms, responsive layouts, accessibility, and update `docs/IMPLEMENTATION_TRACKER.md`.

---

## Requirement-to-Implementation Verification Matrix

| Requirement | Target Files | Verification Method |
| :--- | :--- | :--- |
| Public brand = Novastaq | `agency.astro`, `NovaStack*.astro`, `api/contact.ts`, `llms*.ts` | Grep check + build + visual review |
| Dual accent system (`#5E6AD2` / `#2563EB`) | `Layout.astro`, `agency-tokens.css`, `tailwind.config.mjs` | CSS token inspection + visual review |
| Security & cache headers | `public/_headers` | File verification + header check |
| Hardened `/api/contact` | `src/pages/api/contact.ts` | Build + validation/ref-ID/error-path test |
| Homepage conversion & ownership | `Hero.astro`, `HomeLayout.astro`, `ProjectItem.astro`, `Services.astro`, `TemplateCard.astro` | Build + desktop/mobile visual check |
| 7 Services + 5 Industries | `src/data/services.ts`, `src/data/industries.ts`, `src/pages/services/*`, `src/pages/industries/*` | Build + route check + sitemap check |
| 13 GA4 events + UTM attribution | `src/lib/analytics.ts`, `Layout.astro`, inquiry components | Code audit + runtime event verification |
| Unused dependency cleanup | `package.json` | Import grep + clean `npm run build` |
