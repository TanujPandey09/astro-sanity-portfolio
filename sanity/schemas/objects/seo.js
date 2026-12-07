export default {
  name: 'seo',
  title: 'SEO & Social Metadata',
  type: 'object',
  options: {
    collapsible: true,
    collapsed: false,
  },
  fields: [
    {
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description:
        'Optional custom <title> tag. Aim for 50–60 characters. Leave blank to fall back to the document title.',
      validation: (Rule) =>
        Rule.max(70).warning('SEO titles over 60–70 characters may be truncated in search results.'),
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description:
        'Optional custom meta description. Aim for 120–155 characters. Leave blank to fall back to the document excerpt.',
      validation: (Rule) => [
        Rule.min(70).warning('Descriptions under 70 characters may be too brief for search snippets.'),
        Rule.max(160).warning('Descriptions over 160 characters may be truncated in search results.'),
      ],
    },
    {
      name: 'primaryKeyword',
      title: 'Primary Keyword (Editorial Planning)',
      type: 'string',
      description:
        'Editorial planning field only — never output as an HTML <meta name="keywords"> tag or auto-injected into copy.',
    },
    {
      name: 'secondaryKeywords',
      title: 'Secondary Keywords (Editorial Planning)',
      type: 'array',
      of: [{ type: 'string' }],
      description:
        'Supporting topics and semantic phrases for editorial planning only. Not rendered in HTML meta tags.',
    },
    {
      name: 'searchIntent',
      title: 'Search Intent',
      type: 'string',
      description: 'Guides editorial framing by content type without injecting keywords into HTML.',
      options: {
        list: [
          { title: 'Commercial Development Service (Agency / Services)', value: 'commercial_service' },
          { title: 'Industry-Specific Development (Industries)', value: 'industry_solution' },
          { title: 'Engineering Capability & Solution (Case Studies)', value: 'engineering_capability' },
          { title: 'Product Customer Acquisition (Independent Products)', value: 'product_acquisition' },
          { title: 'Transactional Template (Templates)', value: 'transactional_template' },
          { title: 'Informational & Commercial Research (Blog Posts)', value: 'informational_research' },
        ],
      },
    },
    {
      name: 'ogTitle',
      title: 'Open Graph / Social Title',
      type: 'string',
      description:
        'Optional social sharing title (LinkedIn, X, WhatsApp). Falls back to SEO Title, then document title.',
      validation: (Rule) =>
        Rule.max(70).warning('Social titles under 70 characters display cleanly without clipping.'),
    },
    {
      name: 'ogDescription',
      title: 'Open Graph / Social Description',
      type: 'text',
      rows: 2,
      description:
        'Optional social sharing summary. Falls back to Meta Description, then document excerpt.',
      validation: (Rule) =>
        Rule.max(180).warning('Keep social descriptions concise (under 160–180 characters).'),
    },
    {
      name: 'ogImage',
      title: 'Open Graph / Social Image',
      type: 'image',
      description:
        'Optional 1200×630 social preview image. Falls back to the document cover image or site default.',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Image Alt Text',
          type: 'string',
          description: 'Concise description of the social share image for accessibility.',
        },
      ],
    },
    {
      name: 'noIndex',
      title: 'Exclude from Search Indexing (noindex)',
      type: 'boolean',
      initialValue: false,
      description:
        'Enable ONLY when a page must be hidden from search engines. Automatically excludes the URL from sitemap.xml.',
    },
    {
      name: 'canonicalUrl',
      title: 'Canonical URL Override (Advanced)',
      type: 'url',
      description:
        'Leave empty to use the default self-referencing canonical URL. Only set for legitimate consolidation/syndication (https:// only, no query parameters).',
      validation: (Rule) =>
        Rule.uri({ scheme: ['https'] }).warning(
          'Canonical overrides must use https:// and should not contain query parameters.'
        ),
    },
  ],
}
