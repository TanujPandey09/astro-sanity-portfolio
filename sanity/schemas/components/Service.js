export default {
  name: 'service',
  type: 'document',
  title: 'Services',
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'hero', title: 'Hero' },
    { name: 'details', title: 'Problems & Capabilities' },
    { name: 'delivery', title: 'Process & Engagement' },
    { name: 'relationships', title: 'Related Work & Content' },
    { name: 'conversion', title: 'FAQs & Conversion' },
    { name: 'seo', title: 'SEO & Social' },
  ],
  fields: [
    {
      name: 'administrativeTitle',
      title: 'Administrative Title',
      type: 'string',
      group: 'general',
      description: 'Optional internal label for Studio organization (e.g., 01 — Website Development).',
    },
    {
      name: 'name',
      title: 'Service Name',
      type: 'string',
      group: 'general',
      validation: (Rule) => Rule.required().max(100),
    },
    {
      name: 'displayTitle',
      title: 'Short Display Title (Optional)',
      type: 'string',
      group: 'general',
      description: 'Concise name for cards and navigation if shorter than Service Name.',
      validation: (Rule) => Rule.max(50).warning('Keep display titles concise (under 50 characters).'),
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
      description: 'Summary used on service cards and as SEO meta description fallback.',
      validation: (Rule) => Rule.required().max(260),
    },
    {
      name: 'category',
      title: 'Service Category',
      type: 'string',
      group: 'general',
      options: {
        list: [
          { title: 'Web Engineering', value: 'web_engineering' },
          { title: 'Product & SaaS Engineering', value: 'product_saas' },
          { title: 'Applied AI Engineering', value: 'applied_ai' },
          { title: 'Agency Partnerships', value: 'agency_partnerships' },
          { title: 'Modernization & Support', value: 'modernization_support' },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'icon',
      title: 'Service Icon',
      type: 'string',
      group: 'general',
      options: {
        list: [
          { title: 'Globe (Websites)', value: 'globe' },
          { title: 'Layers (SaaS / Full-Stack)', value: 'layers' },
          { title: 'Sparkles (AI Integration)', value: 'sparkles' },
          { title: 'Handshake (White-Label)', value: 'handshake' },
          { title: 'Refresh (Redesign)', value: 'refresh' },
          { title: 'Code (React / Next.js)', value: 'code' },
          { title: 'Shield (Maintenance)', value: 'shield' },
        ],
      },
      initialValue: 'layers',
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'general',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Accessible description of the cover image.',
        },
      ],
    },
    {
      name: 'featured',
      title: 'Featured Service',
      type: 'boolean',
      group: 'general',
      initialValue: false,
      description: 'Highlights this service on the homepage and top of /services.',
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
      description: 'Short category kicker shown above the H1 heading.',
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
      fields: [
        { name: 'alt', title: 'Alt Text', type: 'string' },
        { name: 'caption', title: 'Caption (Optional)', type: 'string' },
      ],
    },
    {
      name: 'primaryCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
      group: 'hero',
      description: 'Leave blank to use default ("Discuss Your Project").',
    },
    {
      name: 'secondaryCtaLabel',
      title: 'Secondary CTA Label',
      type: 'string',
      group: 'hero',
      description: 'Leave blank to use default ("View Case Studies").',
    },

    // PROBLEMS & CAPABILITIES
    {
      name: 'businessProblems',
      title: 'Business Problems Addressed',
      type: 'array',
      group: 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Problem Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Problem Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    },
    {
      name: 'capabilities',
      title: 'Service Capabilities',
      type: 'array',
      group: 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Capability Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
            { name: 'icon', title: 'Optional Icon Key', type: 'string' },
            {
              name: 'image',
              title: 'Optional Image',
              type: 'image',
              options: { hotspot: true },
              fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
            },
          ],
          preview: { select: { title: 'title', subtitle: 'description', media: 'image' } },
        },
      ],
    },
    {
      name: 'deliverables',
      title: 'Expected Deliverables',
      type: 'array',
      group: 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Deliverable Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    },
    {
      name: 'targetAudiences',
      title: 'Target Audience',
      type: 'array',
      group: 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Audience Title', type: 'string', validation: (Rule) => Rule.required() },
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
      group: 'details',
    },
    {
      name: 'technologyStack',
      title: 'Technology Stack',
      type: 'array',
      group: 'details',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'Core technologies used for this service (matches Project techStack taxonomy).',
    },

    // PROCESS & ENGAGEMENT
    {
      name: 'deliveryProcess',
      title: 'Delivery Process Steps',
      type: 'array',
      group: 'delivery',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Step Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'description', title: 'Step Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
            { name: 'duration', title: 'Optional Duration', type: 'string', description: 'e.g., Week 1, Days 1–3' },
          ],
          preview: { select: { title: 'title', subtitle: 'duration' } },
        },
      ],
    },
    {
      name: 'pricing',
      title: 'Pricing & Engagement (Optional)',
      type: 'object',
      group: 'delivery',
      options: { collapsible: true, collapsed: true },
      description: 'Leave blank to hide pricing completely. Never fabricate default prices.',
      fields: [
        {
          name: 'engagementModel',
          title: 'Engagement Model',
          type: 'string',
          options: {
            list: [
              { title: 'Fixed-Scope Project', value: 'fixed_scope' },
              { title: 'Monthly Retainer', value: 'monthly_retainer' },
              { title: 'Weekly Sprints', value: 'sprint_based' },
              { title: 'Custom Scope', value: 'custom_scope' },
            ],
          },
        },
        {
          name: 'startingPrice',
          title: 'Starting Price (Numeric)',
          type: 'number',
          validation: (Rule) => Rule.min(0),
        },
        {
          name: 'currency',
          title: 'Currency',
          type: 'string',
          options: { list: ['USD', 'INR', 'EUR', 'GBP'] },
          initialValue: 'USD',
        },
        {
          name: 'billingUnit',
          title: 'Billing Unit',
          type: 'string',
          options: { list: ['project', 'month', 'sprint'] },
          initialValue: 'project',
        },
        { name: 'scopeDescription', title: 'Scope Description', type: 'text', rows: 2 },
        { name: 'pricingCtaLabel', title: 'Pricing CTA Label', type: 'string' },
      ],
    },

    // RELATED WORK & CONTENT
    {
      name: 'relatedProjects',
      title: 'Related Engineering Projects',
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
    {
      name: 'relatedServices',
      title: 'Related Services',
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
      name: 'relatedIndustries',
      title: 'Related Industries',
      type: 'array',
      group: 'relationships',
      of: [
        {
          type: 'reference',
          to: [{ type: 'industry' }],
          options: { filter: '!(_id in path("drafts.**"))' },
        },
      ],
    },
    {
      name: 'relatedBlogs',
      title: 'Related Blog Posts',
      type: 'array',
      group: 'relationships',
      of: [
        {
          type: 'reference',
          to: [{ type: 'blogs' }],
          options: { filter: '!(_id in path("drafts.**"))' },
        },
      ],
    },

    // FAQS & CONVERSION
    {
      name: 'faqs',
      title: 'Service FAQs',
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
        { name: 'ctaLabel', title: 'CTA Button Label', type: 'string' },
        {
          name: 'contactServicePreselect',
          title: 'Contact Service Preselection Slug',
          type: 'string',
          description: 'Defaults to this service slug if left empty.',
        },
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
      title: 'displayTitle',
      name: 'name',
      slug: 'slug.current',
      order: 'displayOrder',
      featured: 'featured',
      media: 'coverImage',
    },
    prepare({ title, name, slug, order, featured, media }) {
      return {
        title: title || name || 'Untitled Service',
        subtitle: `${order ?? '-'} · /services/${slug || ''}${featured ? ' ★' : ''}`,
        media,
      }
    },
  },
}
