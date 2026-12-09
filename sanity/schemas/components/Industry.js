export default {
  name: 'industry',
  type: 'document',
  title: 'Industries',
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'hero', title: 'Hero' },
    { name: 'solutions', title: 'Problems & Capabilities' },
    { name: 'relationships', title: 'Related Work & Services' },
    { name: 'conversion', title: 'FAQs & Conversion' },
    { name: 'seo', title: 'SEO & Social' },
  ],
  fields: [
    {
      name: 'administrativeTitle',
      title: 'Administrative Title',
      type: 'string',
      group: 'general',
    },
    {
      name: 'name',
      title: 'Industry Name',
      type: 'string',
      group: 'general',
      validation: (Rule) => Rule.required().max(80),
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'general',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (Rule) => Rule.required().max(260),
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    },
    {
      name: 'featured',
      title: 'Featured Industry',
      type: 'boolean',
      group: 'general',
      initialValue: false,
    },
    {
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      group: 'general',
      initialValue: 10,
      validation: (Rule) => Rule.integer().min(0),
    },

    // HERO
    {
      name: 'heroEyebrow',
      title: 'Hero Eyebrow',
      type: 'string',
      group: 'hero',
    },
    {
      name: 'heroHeading',
      title: 'Hero Heading (H1)',
      type: 'string',
      group: 'hero',
      validation: (Rule) => Rule.required().max(130),
    },
    {
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      rows: 3,
      group: 'hero',
      validation: (Rule) => Rule.required().max(340),
    },
    {
      name: 'heroMedia',
      title: 'Optional Hero Media',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    },

    // SOLUTIONS & CAPABILITIES
    {
      name: 'businessProblems',
      title: 'Industry-Specific Business Problems',
      type: 'array',
      group: 'solutions',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Problem Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    },
    {
      name: 'relevantSolutions',
      title: 'Relevant Solutions',
      type: 'array',
      group: 'solutions',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Solution Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    },
    {
      name: 'capabilities',
      title: 'Industry-Specific Capabilities',
      type: 'array',
      group: 'solutions',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Capability Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    },
    {
      name: 'storyModules',
      title: 'Interactive Storytelling Modules (Optional)',
      type: 'storyModules',
      group: 'solutions',
    },
    {
      name: 'targetAudiences',
      title: 'Best Suited For',
      type: 'array',
      group: 'solutions',
      of: [{ type: 'string' }],
    },

    // RELATIONSHIPS
    {
      name: 'relatedServices',
      title: 'Related Services (First = Recommended)',
      type: 'array',
      group: 'relationships',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
          options: { filter: '!(_id in path("drafts.**"))' },
        },
      ],
    },
    {
      name: 'relatedProjects',
      title: 'Related Projects',
      type: 'array',
      group: 'relationships',
      of: [
        {
          type: 'reference',
          to: [{ type: 'projects' }],
          options: { filter: '!(_id in path("drafts.**"))' },
        },
      ],
    },
    {
      name: 'relatedTemplates',
      title: 'Related Commercial Templates',
      type: 'array',
      group: 'relationships',
      of: [
        {
          type: 'reference',
          to: [{ type: 'templates' }],
          options: { filter: '!(_id in path("drafts.**"))' },
        },
      ],
    },

    // FAQS & CONVERSION
    {
      name: 'faqs',
      title: 'Industry FAQs',
      type: 'array',
      group: 'conversion',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'answer', title: 'Answer', type: 'text', rows: 3, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'question', subtitle: 'answer' } },
        },
      ],
    },
    {
      name: 'conversionCta',
      title: 'Conversion Section (Optional Overrides)',
      type: 'object',
      group: 'conversion',
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: 'heading', title: 'CTA Heading', type: 'string' },
        { name: 'description', title: 'CTA Description', type: 'text', rows: 2 },
        { name: 'ctaLabel', title: 'CTA Label', type: 'string' },
        { name: 'contactServicePreselect', title: 'Contact Service Preselection Slug', type: 'string' },
      ],
    },

    // SEO
    {
      name: 'seo',
      title: 'SEO & Social Metadata',
      type: 'seo',
      group: 'seo',
    },
  ],
  preview: {
    select: {
      title: 'name',
      slug: 'slug.current',
      order: 'displayOrder',
      featured: 'featured',
      media: 'coverImage',
    },
    prepare({ title, slug, order, featured, media }) {
      return {
        title: title || 'Untitled Industry',
        subtitle: `${order ?? '-'} · /industries/${slug || ''}${featured ? ' ★' : ''}`,
        media,
      }
    },
  },
}
