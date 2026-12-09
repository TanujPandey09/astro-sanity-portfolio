/**
 * ENG-10-R2 Local Visual Intelligence & Creative Presentation Pipeline
 *
 * Strictly read-only against Sanity CMS (never auto-publishes or writes production docs).
 * Uses local Chrome via playwright-core + Gemini Vision (GEMINI_API_KEY from .env).
 *
 * Usage:
 *   node scripts/visual-intel/run.mjs --slug traveli-pro --out <output-dir>
 */

import fs from 'node:fs';
import path from 'node:path';
import { fetchSanityDocumentBySlug, inspectLiveWebsite, resolveAuthorizedDemoUrl } from './lib/capture.mjs';
import { composeStoryPatch } from './lib/compose.mjs';
import { renderPreviewAndRunQa } from './lib/preview-qa.mjs';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[k] = v;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv);
  const slug = args.slug;
  if (!slug) {
    console.error('Usage: node scripts/visual-intel/run.mjs --slug <sanity-slug> [--out <dir>]');
    process.exit(1);
  }

  const outDir = path.resolve(args.out || path.join(process.cwd(), '.visual-intel-out', slug));
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`\n[1/4] Fetching Sanity document for slug: ${slug}`);
  const sanityDoc = await fetchSanityDocumentBySlug(slug);
  if (!sanityDoc) {
    console.error(`No published Sanity document found for slug "${slug}".`);
    process.exit(1);
  }

  const demoUrl = resolveAuthorizedDemoUrl(sanityDoc);
  if (!demoUrl) {
    console.error(`Document "${slug}" has no authorized public https:// demoLink or publicProductUrl.`);
    process.exit(1);
  }

  console.log(`[2/4] Inspecting live site in local Chrome: ${demoUrl}`);
  const tokens = await inspectLiveWebsite({ url: demoUrl, outDir });
  console.log(`      Extracted BG=${tokens.colors.background}, Accent=${tokens.colors.recommendedAccent}, Font=${tokens.typography.h1Font.slice(0, 40)}`);

  console.log('[3/4] Running Gemini Vision creative analysis & storyModules composition...');
  const composed = await composeStoryPatch({ sanityDoc, tokens });
  fs.writeFileSync(path.join(outDir, 'proposed-patch.json'), JSON.stringify(composed, null, 2));
  console.log(`      Model=${composed.modelUsed} | Modules=${composed.draftPatch.set.storyModules.map((m) => m._type).join(', ')}`);

  console.log('[4/4] Rendering isolated local preview & running Visual QA pass...');
  const qa = await renderPreviewAndRunQa({
    sanityDoc,
    tokens,
    patch: composed.draftPatch,
    outDir,
  });

  console.log(`\n[DONE] ${slug}`);
  console.log(`  Verdict: ${qa.verdict} (${qa.scoreOutOf10}/10)`);
  console.log(`  Theme: stageBg=${composed.draftPatch.set.productTheme.stageBg}, accent=${composed.draftPatch.set.productTheme.accent}`);
  console.log(`  Output folder: ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
