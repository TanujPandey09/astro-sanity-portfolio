# TanujBuilds & Novastaq — SEO, AEO & GEO Strategy

> Note: All keyword targets below are strategic hypotheses to validate in Google Search Console & Bing Webmaster Tools. No search volume, difficulty, or guaranteed rankings are claimed.

---

## 1. Site Architecture & Search Intent Map

### Core Brand Pages
- `/` — **Freelance Full-Stack Developer India | Tanuj Pandey** (Personal brand, freelance & senior engineering intent)
- `/agency` — **Novastaq Studio | Web, SaaS & AI Development Agency** (Commercial agency & founder-led studio intent)
- `/projects` & `/projects/[slug]` — Engineering case studies with verified architecture and outcomes
- `/templates` & `/templates/[slug]` — Commercial Next.js/React website templates + custom build lead gen
- `/blogs` & `/blogs/[slug]` — Insights & engineering resources

### Commercial Service Pages (`/services/*`)
| Route | Target Intent | Primary Proof |
| :--- | :--- | :--- |
| `/services/web-development` | Custom business websites (Next.js, Astro, Sanity) | Scube.co, Lumina Dental, Apex Luxury |
| `/services/saas-development` | Multi-tenant SaaS MVP & full-stack web apps | Sawt AI, Tablory, Nasya IT |
| `/services/white-label-development` | Dedicated React/Next.js partner for digital agencies | Agency sprints, Scube.co, Techmatys |
| `/services/ai-integration` | Multi-LLM pipelines, RAG, AI workflows | Sawt AI (OpenAI, Gemini, Grok, Perplexity) |
| `/services/website-redesign` | Performance, UX & Core Web Vitals modernization | Scube.co (50% faster loads) |
| `/services/react-nextjs-development` | Senior React, Next.js & TypeScript engineering | 4+ yrs production React/Next.js stack |
| `/services/website-maintenance` | Ongoing retainers, audits, security & CMS support | Monthly technical partnerships |

### Industry Landing Pages (`/industries/*`)
| Route | Demo / Proof Asset | Labeling Rule |
| :--- | :--- | :--- |
| `/industries/dental` | Lumina Dental | Clearly labeled as a **production-ready demonstration & template** |
| `/industries/travel` | Traveli Pro | Clearly labeled as a **production-ready demonstration & template** |
| `/industries/real-estate` | Apex Luxury | Clearly labeled as a **production-ready demonstration & template** |
| `/industries/restaurants` | Tablory | Founder-built SaaS / QR menu & ordering platform |
| `/industries/startups` | Sawt AI, Cxisuite, Nasya IT | Verified multi-tenant SaaS & AI engineering work |

---

## 2. Structured Data (JSON-LD) Graph
- Stable `@id` anchors:
  - `https://tanujbuilds.site/#person` (`Person` — Tanuj Pandey)
  - `https://tanujbuilds.site/#website` (`WebSite`)
  - `https://tanujbuilds.site/agency#organization` (`Organization` — Novastaq Studio)
- Per-page schemas: `Service` (service pages), `WebPage` + `BreadcrumbList` (all subpages), `CreativeWork` (case studies), `Product` + `Offer` (purchasable templates), `BlogPosting` (articles), `FAQPage` (where visible Q&As exist).
- Never emit fake `AggregateRating`, fake reviews, or unverified `LocalBusiness` street addresses.

---

## 3. AEO & GEO Principles
- Direct 40–60 word answers immediately below question-style headings.
- Accurate entity consistency across site, GitHub, LinkedIn, Gumroad, and Sanity.
- Crawlability via SSR HTML, live `/sitemap.xml`, `robots.txt`, and optional `/llms.txt` + `/llms-full.txt` (treated as helpful machine-readable summaries, not guaranteed ranking factors).

---

## 4. Twelve Editorial Content Briefs (For Sanity `/blogs`)

1. **How Much Does a Business Website Cost in India?** — *Intent:* Commercial investigation · *Audience:* Founders/SMBs · *CTA:* `/services/web-development` · *Verify:* Current market ranges before publishing.
2. **How Much Does It Cost to Build a SaaS MVP?** — *Intent:* Commercial · *Audience:* Startup founders · *Links:* `/services/saas-development`, `/industries/startups`, Sawt AI case study.
3. **Next.js vs WordPress for Business Websites** — *Intent:* Comparison · *Audience:* Marketing leads & business owners · *Links:* `/services/web-development`, `/services/website-redesign`.
4. **Essential Features of a Dental Clinic Website** — *Intent:* Informational/Commercial · *Audience:* Clinic owners · *Links:* `/industries/dental`, Lumina Dental template.
5. **How Travel Agencies Can Generate Direct Booking Inquiries** — *Intent:* Commercial · *Audience:* Tour operators · *Links:* `/industries/travel`, Traveli Pro template.
6. **Website Redesign Checklist for Small Businesses** — *Intent:* Informational · *Audience:* SMB owners · *Links:* `/services/website-redesign`, `/services/website-maintenance`.
7. **How to Hire a Freelance Next.js Developer** — *Intent:* Commercial · *Audience:* CTOs/Founders · *Links:* `/services/react-nextjs-development`, `/about`.
8. **White-Label Development for Digital Agencies** — *Intent:* B2B Commercial · *Audience:* Agency founders · *Links:* `/services/white-label-development`, `/agency`.
9. **How Multi-Tenant SaaS Applications Work** — *Intent:* Technical/Architectural · *Audience:* Founders & engineers · *Links:* `/services/saas-development`, `/industries/startups`.
10. **How to Integrate AI Into Existing Business Applications** — *Intent:* Commercial/Technical · *Audience:* Product teams · *Links:* `/services/ai-integration`, Sawt AI case study.
11. **Website Maintenance and Hosting Explained** — *Intent:* Informational · *Audience:* Non-technical founders · *Links:* `/services/website-maintenance`.
12. **How QR Ordering Systems Work for Restaurants** — *Intent:* Commercial · *Audience:* Restaurant/cafe owners · *Links:* `/industries/restaurants`, Tablory.
