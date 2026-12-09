import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import {
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PROJECT_ID,
  contrastRatio,
  findChromeExecutable,
  isSafePublicHttpsUrl,
  parseCssColorToHex,
  pickAccessibleInk,
} from './env.mjs';

export async function fetchSanityDocumentBySlug(slug) {
  const query = `*[_type in ["projects","templates"] && !(_id in path("drafts.**")) && slug.current == $slug][0]{
    _id,
    _type,
    projectName,
    templateName,
    displayTitle,
    displayName,
    subtitle,
    tagline,
    "slug": slug.current,
    category,
    projectCategory,
    ownershipType,
    contributionSummary,
    businessProblem,
    engineeringApproach,
    tags,
    techStack,
    highlights,
    demoLink,
    publicProductUrl,
    gumroadLink,
    "coverImageUrl": coalesce(thumbnailImage.asset->url, BackgroundImage.asset->url, FeatureImage.asset->url)
  }`;

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(
    query
  )}&%24slug=${encodeURIComponent(JSON.stringify(slug))}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity query failed: HTTP ${res.status}`);
  const json = await res.json();
  return json.result || null;
}

export function resolveAuthorizedDemoUrl(doc) {
  const candidates = [
    typeof doc?.publicProductUrl === 'string' ? doc.publicProductUrl : doc?.publicProductUrl?.current,
    typeof doc?.demoLink === 'string' ? doc.demoLink : doc?.demoLink?.current,
  ];
  for (const c of candidates) {
    if (isSafePublicHttpsUrl(c)) return c.trim();
  }
  return null;
}

export async function inspectLiveWebsite({ url, outDir }) {
  if (!isSafePublicHttpsUrl(url)) {
    throw new Error(`Blocked unsafe or non-HTTPS URL: ${url}`);
  }

  const executablePath = findChromeExecutable();
  if (!executablePath) {
    throw new Error('Local Chrome/Edge binary not found. Set CHROME_PATH env variable.');
  }

  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--disable-gpu', '--no-sandbox'],
  });

  const consoleErrors = [];
  const pageErrors = [];

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text().slice(0, 200));
    });
    page.on('pageerror', (err) => pageErrors.push(String(err).slice(0, 200)));

    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    });
    await page.waitForTimeout(1500);

    // 1. Capture Desktop Viewport + Full Page
    const desktopViewportPath = path.join(outDir, 'live-desktop-1440.png');
    const desktopFullPath = path.join(outDir, 'live-desktop-full.png');
    await page.screenshot({ path: desktopViewportPath, fullPage: false });
    await page.screenshot({ path: desktopFullPath, fullPage: true });

    // 2. Deterministic Computed Style & DOM Intelligence Extraction
    const extracted = await page.evaluate(() => {
      const cssVars = {};
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          for (const rule of Array.from(sheet.cssRules || [])) {
            if (rule.selectorText === ':root' || rule.selectorText === 'html') {
              for (const prop of Array.from(rule.style)) {
                if (prop.startsWith('--')) {
                  cssVars[prop] = rule.style.getPropertyValue(prop).trim();
                }
              }
            }
          }
        } catch {}
      }

      const bodyStyle = getComputedStyle(document.body);
      const htmlStyle = getComputedStyle(document.documentElement);
      const h1 = document.querySelector('h1');
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const h2 = document.querySelector('h2');
      const h2Style = h2 ? getComputedStyle(h2) : null;

      // Sample CTA / interactive button colors (accent candidates)
      const accentCandidates = [];
      const radii = new Set();
      const shadows = new Set();

      document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width < 40 || rect.height < 24 || rect.top > 1800) return;
        const st = getComputedStyle(el);
        if (st.backgroundColor && st.backgroundColor !== 'rgba(0, 0, 0, 0)' && st.backgroundColor !== 'transparent') {
          accentCandidates.push({
            text: (el.textContent || '').trim().slice(0, 40),
            bg: st.backgroundColor,
            color: st.color,
            radius: st.borderRadius,
          });
        }
        if (st.borderRadius && st.borderRadius !== '0px') radii.add(st.borderRadius);
        if (st.boxShadow && st.boxShadow !== 'none') shadows.add(st.boxShadow.slice(0, 80));
      });

      const navLinks = Array.from(document.querySelectorAll('header a, nav a'))
        .map((a) => ({ text: (a.textContent || '').trim(), href: a.getAttribute('href') || '' }))
        .filter((l) => l.text && l.text.length < 40)
        .slice(0, 12);

      const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
        .map((h) => ({ tag: h.tagName, text: (h.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 110) }))
        .filter((h) => h.text)
        .slice(0, 16);

      const svgFills = Array.from(document.querySelectorAll('svg path, svg circle, svg rect'))
        .map((n) => getComputedStyle(n).fill)
        .filter((f) => f && f !== 'none' && !f.startsWith('url('))
        .slice(0, 20);

      const horizontalOverflowDesktop = document.documentElement.scrollWidth > window.innerWidth + 2;

      return {
        pageTitle: document.title,
        metaDescription: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
        bodyBg: bodyStyle.backgroundColor,
        htmlBg: htmlStyle.backgroundColor,
        bodyText: bodyStyle.color,
        bodyFont: bodyStyle.fontFamily,
        bodyFontSize: bodyStyle.fontSize,
        h1Text: h1 ? h1.textContent.replace(/\s+/g, ' ').trim().slice(0, 140) : '',
        h1Font: h1Style?.fontFamily || '',
        h1Size: h1Style?.fontSize || '',
        h1Weight: h1Style?.fontWeight || '',
        h2Size: h2Style?.fontSize || '',
        cssVariablesSample: Object.fromEntries(Object.entries(cssVars).slice(0, 35)),
        accentCandidates: accentCandidates.slice(0, 15),
        radii: Array.from(radii).slice(0, 8),
        shadows: Array.from(shadows).slice(0, 5),
        navLinks,
        headings,
        svgFills,
        horizontalOverflowDesktop,
      };
    });

    // 3. Capture Tablet (768x1024)
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    const tabletPath = path.join(outDir, 'live-tablet-768.png');
    await page.screenshot({ path: tabletPath, fullPage: false });

    // 4. Capture Mobile (390x844) + Overflow check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    const mobilePath = path.join(outDir, 'live-mobile-390.png');
    await page.screenshot({ path: mobilePath, fullPage: false });
    const horizontalOverflowMobile = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );

    // 5. Normalize Extracted Brand Tokens + WCAG Contrast Validation
    const bgHex = parseCssColorToHex(extracted.bodyBg) || parseCssColorToHex(extracted.htmlBg) || '#0A0B0E';
    const textHex = parseCssColorToHex(extracted.bodyText) || '#0F172A';

    const distinctAccents = [];
    for (const c of extracted.accentCandidates) {
      const hex = parseCssColorToHex(c.bg);
      if (!hex || hex === '#FFFFFF' || hex === '#000000' || hex === bgHex) continue;
      if (!distinctAccents.includes(hex)) distinctAccents.push(hex);
    }

    const primaryAccent = distinctAccents[0] || '#5E6AD2';
    const accentInk = pickAccessibleInk(primaryAccent);

    const tokens = {
      url,
      pageTitle: extracted.pageTitle,
      metaDescription: extracted.metaDescription,
      colors: {
        background: bgHex,
        foreground: textHex,
        bodyContrastRatio: contrastRatio(bgHex, textHex),
        accentCandidates: distinctAccents.slice(0, 6),
        recommendedAccent: primaryAccent,
        recommendedAccentInk: accentInk,
        accentContrastRatio: contrastRatio(primaryAccent, accentInk),
      },
      typography: {
        bodyFont: extracted.bodyFont,
        bodySize: extracted.bodyFontSize,
        h1Font: extracted.h1Font,
        h1Size: extracted.h1Size,
        h1Weight: extracted.h1Weight,
        h2Size: extracted.h2Size,
      },
      radii: extracted.radii,
      shadows: extracted.shadows,
      cssVariablesSample: extracted.cssVariablesSample,
      navLinks: extracted.navLinks,
      headings: extracted.headings,
      responsive: {
        horizontalOverflowDesktop: extracted.horizontalOverflowDesktop,
        horizontalOverflowMobile,
      },
      errors: { consoleErrors, pageErrors },
      screenshots: {
        desktopViewport: desktopViewportPath,
        desktopFull: desktopFullPath,
        tablet: tabletPath,
        mobile: mobilePath,
      },
    };

    fs.writeFileSync(path.join(outDir, 'tokens.json'), JSON.stringify(tokens, null, 2));
    return tokens;
  } finally {
    await browser.close();
  }
}
