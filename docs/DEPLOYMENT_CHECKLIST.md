# TanujBuilds & Novastaq — Production Deployment & Rollback Checklist

## 1. Required Environment Variables (Netlify Dashboard)

| Variable | Scope | Required | Purpose |
| :--- | :--- | :--- | :--- |
| `SMTP_HOST` | Server | Yes | SMTP server hostname (default `smtp.gmail.com`) |
| `SMTP_PORT` | Server | Yes | SMTP port (default `465`) |
| `SMTP_USER` | Server | Yes | Authenticated sender email |
| `SMTP_PASS` | Server | Yes | App password / SMTP password |
| `CONTACT_EMAIL` | Server | Yes | Owner inbox (`tanujp09@gmail.com`) |
| `PUBLIC_GA_ID` | Client | Recommended | Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) |
| `PUBLIC_GTM_ID` | Client | Recommended | Google Tag Manager Container ID (`GTM-5W2JT7C6`) |
| `GEMINI_API_KEY` | Server | Optional | Powers `/api/chatbot` & `/api/sanity-ai` (falls back to Sanity intents when unset) |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Client | Optional | Google Search Console verification meta tag |
| `PUBLIC_BING_SITE_VERIFICATION` | Client | Optional | Bing Webmaster verification meta tag |

---

## 2. Pre-Deploy Verification
- [x] `npm run build` passes cleanly (exit code `0`)
- [x] All 20 core & commercial HTML routes return HTTP `200` with unique `<title>`, `<meta description>`, canonical URL, single `<h1>`, and valid JSON-LD
- [x] `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, and `/rss.xml` return HTTP `200`
- [x] `public/_headers` present with security & `/_astro/*` immutable cache headers
- [ ] Review `git status` and `git diff` locally before committing/pushing

---

## 3. Deployment Steps (Manual — Never Auto-Deployed)
1. Commit changes to your target branch and push to GitHub (triggers Netlify build).
2. Verify Netlify deploy log completes with zero errors.
3. Smoke-test live production URLs:
   - `https://tanujbuilds.site/`
   - `https://tanujbuilds.site/agency`
   - `https://tanujbuilds.site/services` & `/services/web-development`
   - `https://tanujbuilds.site/industries` & `/industries/dental`
   - `https://tanujbuilds.site/sitemap.xml`
4. Submit **1 real test inquiry** on `/agency` or `/services/web-development` to confirm:
   - Owner email arrives with `NSQ-YYYYMMDD-XXXX` reference ID & attribution
   - Client acknowledgment email arrives
   - GA4 DebugView records exactly one `generate_lead` event (zero PII)
5. Re-submit `https://tanujbuilds.site/sitemap.xml` in Google Search Console & Bing Webmaster Tools.
6. Run Lighthouse (Mobile & Desktop) on `/`, `/agency`, `/services/web-development`, and `/industries/dental`.

---

## 4. Rollback Instructions
- **Instant Netlify Rollback:** Open Netlify Dashboard → **Deploys** → click the previous known-good deploy → **Publish deploy** (takes < 10 seconds, zero code changes needed).
- **Git Rollback:** `git revert <commit-sha>` and push to redeploy cleanly without rewriting history.
