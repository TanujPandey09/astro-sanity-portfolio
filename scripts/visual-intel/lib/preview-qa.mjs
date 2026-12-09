import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { findChromeExecutable, loadDotEnv } from './env.mjs';
import { runVisualQaPass } from './compose.mjs';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildIsolatedPreviewHtml({ sanityDoc, tokens, patch }) {
  const title = sanityDoc.displayTitle || sanityDoc.displayName || sanityDoc.projectName || sanityDoc.templateName;
  const theme = patch.set.productTheme;
  const modules = patch.set.storyModules || [];
  const desktopImg = tokens.screenshots.desktopViewport;
  const desktopDataUri = fs.existsSync(desktopImg)
    ? `data:image/png;base64,${fs.readFileSync(desktopImg).toString('base64')}`
    : '';

  const modulesHtml = modules
    .map((m) => {
      if (m._type === 'scrollNarrativeModule') {
        const steps = m.steps || [];
        return `<section class="sec">
          <p class="kicker">${escapeHtml(m.kicker)}</p>
          <h2 class="h2">${escapeHtml(m.heading)}</h2>
          ${m.intro ? `<p class="lead">${escapeHtml(m.intro)}</p>` : ''}
          <div class="grid-story">
            <div class="steps">
              ${steps
                .map(
                  (s, i) => `<div class="step ${i === 0 ? 'active' : ''}">
                  <span class="mono">${escapeHtml(s.num)} · ${escapeHtml(s.kicker)}</span>
                  <h3>${escapeHtml(s.title)}</h3>
                  <p>${escapeHtml(s.description)}</p>
                </div>`
                )
                .join('')}
            </div>
            <div class="stage">
              <span class="mono" style="color:var(--accent);">${escapeHtml(steps[0]?.previewTitle || '')}</span>
              <p style="margin-top:10px;color:#E2E8F0;line-height:1.68;">${escapeHtml(steps[0]?.previewBody || '')}</p>
            </div>
          </div>
        </section>`;
      }
      if (m._type === 'problemSolutionModule') {
        return `<section class="sec">
          <div class="ps-grid">
            <div><p class="kicker">${escapeHtml(m.kicker)}</p><h2 class="h2">${escapeHtml(m.heading)}</h2></div>
            <div>
              ${(m.pairs || [])
                .map(
                  (p) => `<div class="ps-row">
                  <div><span class="mono muted">CHALLENGE</span><p>${escapeHtml(p.challenge)}</p></div>
                  <div><span class="mono" style="color:#5E6AD2;">SOLUTION</span><p>${escapeHtml(p.solution)}</p></div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>`;
      }
      if (m._type === 'workflowVisualizationModule') {
        return `<section class="sec">
          <p class="kicker">${escapeHtml(m.kicker)}</p>
          <h2 class="h2">${escapeHtml(m.heading)}</h2>
          <div class="stage" style="margin-top:24px;">
            <div style="display:grid;gap:10px;">
              ${(m.nodes || [])
                .map(
                  (n, i) => `<div style="padding:12px 16px;border-radius:10px;border:1px solid ${
                    i === 0 ? 'var(--accent)' : 'rgba(255,255,255,0.14)'
                  };display:flex;justify-content:space-between;">
                  <strong>${escapeHtml(n.name)}</strong>
                  <span class="mono" style="color:var(--accent);">${escapeHtml(n.tier || (i === 0 ? 'ACTIVE' : 'STANDBY'))}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>`;
      }
      if (m._type === 'editorialMediaModule') {
        return `<section class="sec">
          <div class="ps-grid">
            <div><p class="kicker">${escapeHtml(m.kicker)}</p><h2 class="h2">${escapeHtml(m.heading)}</h2></div>
            <p style="font-size:17px;line-height:1.75;color:#334155;">${escapeHtml(m.body)}</p>
          </div>
        </section>`;
      }
      if (m._type === 'featureComparisonModule') {
        const last = (m.stages || [])[m.stages.length - 1];
        return `<section class="sec">
          <p class="kicker">${escapeHtml(m.kicker)}</p>
          <h2 class="h2">${escapeHtml(m.heading)}</h2>
          <div class="stage" style="margin-top:24px;">
            <span class="mono" style="color:var(--accent);">${escapeHtml(last?.badge || last?.label || '')}</span>
            <pre style="margin-top:10px;font-family:monospace;color:#E2E8F0;white-space:pre-wrap;">${escapeHtml(last?.content || '')}</pre>
          </div>
        </section>`;
      }
      return '';
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Preview — ${escapeHtml(title)}</title>
<style>
  :root {
    --stage-bg: ${theme.stageBg};
    --accent: ${theme.accent};
    --accent-ink: ${theme.accentInk};
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #FFFFFF; color: #0F172A; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
  .top { background: #0A0B0E; color: #94A3B8; padding: 18px 32px; font-family: monospace; font-size: 12px; }
  .wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 40px); }
  .hero { padding: 48px 0 40px; }
  .kicker { font-family: monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #5E6AD2; font-weight: 700; margin-bottom: 10px; }
  h1 { font-size: clamp(2rem, 4.5vw, 3.6rem); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 14px; }
  .h2 { font-size: clamp(1.5rem, 3vw, 2.25rem); line-height: 1.1; letter-spacing: -0.025em; }
  .lead { font-size: 17px; color: #475569; line-height: 1.65; max-width: 720px; }
  .media-stage { margin-top: 28px; border-radius: 20px; background: var(--stage-bg); padding: 16px; }
  .media-stage img { width: 100%; border-radius: 12px; display: block; }
  .sec { padding: 48px 0; border-top: 1px solid #E2E8F0; }
  .grid-story { display: grid; grid-template-columns: 5fr 7fr; gap: 32px; margin-top: 24px; align-items: start; }
  .steps { display: flex; flex-direction: column; gap: 12px; }
  .step { padding: 18px; border-radius: 14px; border: 1px solid #E2E8F0; background: #FFFFFF; }
  .step.active { background: var(--stage-bg); color: #FFFFFF; border-color: var(--stage-bg); }
  .step h3 { font-size: 17px; margin: 6px 0; }
  .step p { font-size: 14px; opacity: 0.85; line-height: 1.55; }
  .stage { border-radius: 18px; background: var(--stage-bg); color: #FFFFFF; padding: 26px; }
  .ps-grid { display: grid; grid-template-columns: 4fr 8fr; gap: 32px; align-items: start; }
  .ps-row { padding: 18px 0; border-top: 1px solid #E2E8F0; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; font-size: 15px; line-height: 1.6; }
  .mono { font-family: monospace; font-size: 11px; display: block; }
  .muted { color: #64748B; }
  @media (max-width: 820px) {
    .grid-story, .ps-grid, .ps-row { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="top">NOVASTAQ LOCAL PREVIEW · ${escapeHtml(sanityDoc.slug)} · THEME: ${theme.stageBg} / ${theme.accent}</div>
  <main class="wrap">
    <header class="hero">
      <p class="kicker">${escapeHtml(sanityDoc._type === 'templates' ? 'Commercial Template' : 'Engineering Case Study')}</p>
      <h1>${escapeHtml(title)}</h1>
      <p class="lead">${escapeHtml(sanityDoc.tagline || sanityDoc.contributionSummary || tokens.metaDescription)}</p>
      ${desktopDataUri ? `<div class="media-stage"><img src="${desktopDataUri}" alt="${escapeHtml(title)}" /></div>` : ''}
    </header>
    ${modulesHtml}
  </main>
</body>
</html>`;
}

export async function renderPreviewAndRunQa({ sanityDoc, tokens, patch, outDir, rootDir = process.cwd() }) {
  const html = buildIsolatedPreviewHtml({ sanityDoc, tokens, patch });
  const htmlPath = path.join(outDir, 'rendered-preview.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--disable-gpu', '--no-sandbox'] });

  const previewDesktopPath = path.join(outDir, 'preview-desktop-1440.png');
  const previewMobilePath = path.join(outDir, 'preview-mobile-390.png');
  let mobileOverflow = false;

  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    await page.screenshot({ path: previewDesktopPath, fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: previewMobilePath, fullPage: true });
    mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
  } finally {
    await browser.close();
  }

  const env = loadDotEnv(rootDir);
  const apiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY;
  const productName = sanityDoc.displayTitle || sanityDoc.displayName || sanityDoc.projectName || sanityDoc.templateName;

  const qa = await runVisualQaPass({
    apiKey,
    productName,
    previewDesktopPath,
    previewMobilePath,
    patch,
  });

  const qaReport = {
    ...qa,
    deterministicChecks: {
      mobileHorizontalOverflow: mobileOverflow,
      wcagStageVsWhite: patch.wcagChecks.stageVsWhite,
      wcagAccentVsInk: patch.wcagChecks.accentVsInk,
    },
    previewArtifacts: {
      html: htmlPath,
      desktopScreenshot: previewDesktopPath,
      mobileScreenshot: previewMobilePath,
    },
  };

  fs.writeFileSync(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2));
  return qaReport;
}
