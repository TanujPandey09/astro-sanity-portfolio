# TanujBuilds & Novastaq — Website Audit (Phase 0 Baseline)

**Site:** `https://tanujbuilds.site`  
**Audit Date:** December 2026  
**Framework:** Astro 5 (`output: 'server'`, `@astrojs/netlify` adapter), React 18 islands, Tailwind CSS v3, GSAP + Lenis, Sanity CMS (`fqd3bez7` / `production`).

---

## 1. Existing Route Inventory

| Route | Source File | Rendering | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | SSR | TanujBuilds Personal Portfolio Homepage |
| `/agency` | `src/pages/agency.astro` | SSR | Novastaq Agency Studio Page |
| `/about` | `src/pages/about.astro` | SSR | Founder background & career history |
| `/projects` | `src/pages/projects/index.astro` | SSR | Case studies index |
| `/projects/[...slug]` | `src/pages/projects/[...slug].astro` | SSR | Dynamic engineering case study detail |
| `/templates` | `src/pages/templates/index.astro` | SSR | Commercial website templates index |
| `/templates/[...slug]` | `src/pages/templates/[...slug].astro` | SSR | Dynamic commercial template detail |
| `/blogs` | `src/pages/blogs/index.astro` | SSR + React | Engineering & insights blog index |
| `/blogs/[...slug]` | `src/pages/blogs/[...slug].astro` | SSR | Dynamic article detail |
| `/404` | `src/pages/404.astro` | SSR | Custom 404 page |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | SSR (cached 1h) | Dynamic XML sitemap |
| `/rss.xml` | `src/pages/rss.xml.ts` | SSR (cached 1h) | Dynamic RSS 2.0 blog feed |
| `/llms.txt` | `src/pages/llms.txt.ts` | SSR (cached 1h) | Experimental LLM index |
| `/llms-full.txt` | `src/pages/llms-full.txt.ts` | SSR (cached 1h) | Experimental full LLM reference |
| `/api/contact` | `src/pages/api/contact.ts` | SSR API | SMTP inquiry handler (portfolio + agency) |
| `/api/chatbot` | `src/pages/api/chatbot.ts` | SSR API | Gemini + Sanity fallback AI assistant |
| `/api/sanity-ai` | `src/pages/api/sanity-ai.ts` | SSR API | Sanity Studio AI content draft helper |
| `/api/visitors` | `src/pages/api/visitors.ts` | SSR API | Live visitor counter (Netlify Blobs) |

---

## 2. CMS Schema Dependencies (Sanity `fqd3bez7` / `production`)

- **Important Interop Constraint:** `@sanity/astro` sets `globalThis.sanityClient` while source files import `useSanityClient` & `groq` from `astro-sanity`, with `src/lib/sanityClient.js` as fallback. Preserve both packages.
- **Schemas:** `herobanner`, `about`, `projects`, `blogs`, `templates`, `skillsSection`, `logoSection`, `chatbot`, `sideBar`, `sideMenu`, `agencySettings`.
- **Persisted CMS Compatibility:** `agencySettings` may hold `"NovaStack Studio"` in Sanity. Public-facing fallbacks will default to **Novastaq Studio**, and we normalize `"NovaStack"` → `"Novastaq"` at render time without destructive CMS mutations.

---

## 3. Brand Spelling Classification (`NovaStack` → `Novastaq`)

| Category | Locations | Action |
| :--- | :--- | :--- |
| **Public-Facing Copy, SEO & Emails** | `agency.astro`, `NovaStackHeader/Hero/Services/Work/Process/Founder/Models/FAQ/Contact/Footer.astro`, `TemplateCard.astro`, `templates/index.astro`, `llms.txt.ts`, `llms-full.txt.ts`, `api/contact.ts`, `api/chatbot.ts`, `api/sanity-ai.ts` | Update visible brand name to **Novastaq** / **Novastaq Studio**. |
| **Internal Identifiers & Routes** | Component filenames (`NovaStack*.astro`), CSS prefix `.ns-*`, form source value `novastack` (also accept `novastaq`), Sanity schema `_type: "agencySettings"` | **Preserve** to avoid regressions and broken imports. |
| **Persisted Sanity Content** | `sanity/schemas/components/AgencySettings.js` defaults & studio labels | Update schema defaults/descriptions to **Novastaq**; normalize legacy CMS `"NovaStack"` string safely at runtime. |

---

## 4. Prioritized Audit Findings

### P0 — Critical Functionality, Security & Conversion Issues
- **P0-1: Agency form lacks GA4 `generate_lead` tracking** — `NovaStackContact.astro` submits to `/api/contact` without calling `trackEvent('generate_lead')`, leaving highest-value leads untracked.
- **P0-2: Contact API lacks payload size check, inquiry reference ID, client acknowledgment email, and UTM attribution** — `src/pages/api/contact.ts` sends only an owner email.
- **P0-3: Missing HTTP security & immutable cache headers** — Neither `public/_headers` nor `netlify.toml` exists for `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, or `/_astro/*` long-lived caching.
- **P0-4: Zero commercial SEO service or industry pages** — No `/services/*` or `/industries/*` routes exist to capture commercial buyer search intent.
- **P0-5: In-memory rate limiting limitation on serverless** — `hits` Map in `api/contact.ts` is best-effort per warm Netlify function instance; document limitation and pair with honeypot, payload size limit, and duplicate submission guard.

### P1 — Important Design, Usability & SEO Improvements
- **P1-1: Homepage Hero positioning & visitor telemetry** — `Hero.astro` uses name-only `<h1>` (`Tanuj Pandey`) and shows a live `Active Now / Past Visits` pill; upgrade to value-proposition `<h1>` and remove public telemetry noise.
- **P1-2: Selected Work scroll length & ownership clarity** — `HomeLayout.astro` stacks all projects full-width; move to 1 Flagship + 2-column grid with explicit ownership labels (*Employment*, *Founder SaaS*, *Independent*, *Template*).
- **P1-3: Services & Industry Solutions on Homepage** — Convert technical-only capability cards into business-oriented service cards linking to `/services/*` and add an Industry Solutions strip linking to `/industries/*`.
- **P1-4: Template Dual-CTA** — Add `"Get a Similar Website"` lead CTA alongside `"Buy Template"` on template cards and detail pages.
- **P1-5: Incomplete Analytics Event Suite** — Only `page_view`, `outbound_click`, and 2 `generate_lead` calls exist; implement all 13 documented conversion events with zero PII and UTM attribution.
- **P1-6: Brand Consistency** — Unify public agency brand spelling to **Novastaq** while preserving `#5E6AD2` (TanujBuilds) and `#2563EB` (Novastaq).

### P2 — Optional Enhancements & Cleanup
- **P2-1: Unused Dependencies** — Audit and remove confirmed unused packages from `package.json` (`aos`, `react-slick`, `slick-carousel`, `swiper`, `three`, `openai`, `@astrojs/vercel`).
- **P2-2: Unused Legacy Agency Components** — Verify and clean up `NovaStackCapabilities.astro` and `NovaStackWhyUs.astro` if zero references remain.

---

## 5. Baseline Build & Bundle Snapshot (Pre-Upgrade)
- **Last Verified Build:** `npm run build` exited `0` (29.18s)
- **Client Bundles (gzip):** `client.js` (43.8 kB), `ScrollTrigger.js` (45.3 kB), `proxy.js` (36.6 kB), `Layout.js` (12.9 kB), `Blogs.js` (5.4 kB), `ClientRouter.js` (4.9 kB), `AiChatbot.js` (4.2 kB), `HeroProductShowcase.js` (1.85 kB), `Contact.js` (1.08 kB), `analytics.js` (0.12 kB).
- **Analytics Baseline:** GA4 loaded conditionally via `PUBLIC_GA_ID` in `src/layouts/Layout.astro` (lines 288–317) with manual `page_view` on `astro:page-load` and `outbound_click` listener. No Clarity or GTM script currently installed.
