import type { APIRoute } from 'astro';
import { useSanityClient, groq } from 'astro-sanity';
import { client as fallbackSanityClient } from '../lib/sanityClient.js';
import { fetchAllServices } from '../lib/services';
import { fetchAllIndustries } from '../lib/industries';

export const prerender = false;

export const GET: APIRoute = async () => {
  const siteUrl = 'https://tanujbuilds.site';
  const fetchSafe = async (query: string) => {
    try {
      const client = useSanityClient();
      const res = await client.fetch(query);
      if (Array.isArray(res) && res.length > 0) return res;
    } catch {}
    return fallbackSanityClient.fetch(query);
  };

  let projects: Array<{ slug?: { current?: string }, _updatedAt?: string }> = [];
  let blogs: Array<{ slug?: { current?: string }, _updatedAt?: string }> = [];
  let templates: Array<{ slug?: { current?: string }, _updatedAt?: string }> = [];

  try {
    projects = await fetchSafe(
      groq`*[_type == "projects" && !(_id in path("drafts.**")) && seo.noIndex != true && defined(slug.current) && !defined(gumroadLink) && !(slug.current in [
        "lumina-dental-premium-dental-website-template",
        "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template"
      ])]{ slug, _updatedAt }`
    );
  } catch (e) {
    console.error('Sitemap fetch projects error:', e);
  }

  try {
    blogs = await fetchSafe(groq`*[_type == "blogs" && !(_id in path("drafts.**")) && seo.noIndex != true && defined(slug.current)]{ slug, _updatedAt }`);
  } catch (e) {
    console.error('Sitemap fetch blogs error:', e);
  }

  try {
    const newTemplates = await fetchSafe(groq`*[_type == "templates" && !(_id in path("drafts.**")) && seo.noIndex != true && defined(slug.current)]{ slug, _updatedAt }`);
    const legacyTemplates = await fetchSafe(
      groq`*[_type == "projects" && !(_id in path("drafts.**")) && seo.noIndex != true && (defined(gumroadLink) || slug.current in [
        "lumina-dental-premium-dental-website-template",
        "apex-luxury-ultra-luxury-real-estate-and-architectural-web-template"
      ])]{ slug, _updatedAt }`
    );
    const slugSet = new Set((newTemplates || []).map((t: any) => t.slug?.current));
    templates = [...(newTemplates || [])];
    for (const leg of legacyTemplates || []) {
      if (!slugSet.has(leg.slug?.current)) {
        templates.push(leg);
      }
    }
  } catch (e) {
    console.error('Sitemap fetch templates error:', e);
  }

  // Verified content modification date for static commercial service & industry data files (src/data/services.ts, src/data/industries.ts)
  const commercialContentDate = '2026-12-06';

  const staticPages = [
    { url: `${siteUrl}/`, changefreq: 'weekly', priority: '1.0' },
    { url: `${siteUrl}/agency`, changefreq: 'weekly', priority: '0.95' },
    { url: `${siteUrl}/services`, changefreq: 'weekly', priority: '0.9', lastmod: commercialContentDate },
    { url: `${siteUrl}/industries`, changefreq: 'weekly', priority: '0.9', lastmod: commercialContentDate },
    { url: `${siteUrl}/projects`, changefreq: 'weekly', priority: '0.9' },
    { url: `${siteUrl}/templates`, changefreq: 'weekly', priority: '0.9' },
    { url: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.8' },
    { url: `${siteUrl}/contact`, changefreq: 'monthly', priority: '0.85' },
    { url: `${siteUrl}/blogs`, changefreq: 'weekly', priority: '0.8' },
  ];

  const [services, industries] = await Promise.all([
    fetchAllServices().catch(() => []),
    fetchAllIndustries().catch(() => []),
  ]);

  const serviceUrls = services
    .filter((svc) => svc.slug && svc.seo?.noIndex !== true)
    .map((svc) => ({
      url: `${siteUrl}/services/${svc.slug}`,
      changefreq: 'monthly',
      priority: '0.85',
      lastmod: svc._updatedAt ? svc._updatedAt.split('T')[0] : commercialContentDate,
    }));

  const industryUrls = industries
    .filter((ind) => ind.slug && ind.seo?.noIndex !== true)
    .map((ind) => ({
      url: `${siteUrl}/industries/${ind.slug}`,
      changefreq: 'monthly',
      priority: '0.85',
      lastmod: ind._updatedAt ? ind._updatedAt.split('T')[0] : commercialContentDate,
    }));

  const projectUrls = projects
    .filter((p) => p.slug?.current)
    .map((p) => ({
      url: `${siteUrl}/projects/${p.slug!.current}`,
      changefreq: 'monthly',
      priority: '0.7',
      ...(p._updatedAt ? { lastmod: p._updatedAt.split('T')[0] } : {}),
    }));

  const templateUrls = templates
    .filter((t) => t.slug?.current)
    .map((t) => ({
      url: `${siteUrl}/templates/${t.slug!.current}`,
      changefreq: 'weekly',
      priority: '0.8',
      ...(t._updatedAt ? { lastmod: t._updatedAt.split('T')[0] } : {}),
    }));

  const blogUrls = blogs
    .filter((b) => b.slug?.current)
    .map((b) => ({
      url: `${siteUrl}/blogs/${b.slug!.current}`,
      changefreq: 'monthly',
      priority: '0.7',
      ...(b._updatedAt ? { lastmod: b._updatedAt.split('T')[0] } : {}),
    }));

  const allUrls = [...staticPages, ...serviceUrls, ...industryUrls, ...projectUrls, ...templateUrls, ...blogUrls];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (item) => `  <url>
    <loc>${item.url}</loc>
    ${'lastmod' in item ? `<lastmod>${item.lastmod}</lastmod>\n    ` : ''}<changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
