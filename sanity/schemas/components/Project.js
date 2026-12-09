export default {
  name: 'projects',
  type: 'document',
  title: 'Projects',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'classification', title: 'Classification & Case Study' },
    { name: 'seo', title: 'SEO & Social' },
  ],
  fields: [
    {
      name: 'seo',
      title: 'SEO & Social Metadata',
      type: 'seo',
      group: 'seo',
    },
    {
      title: 'AdminstrativeTitle',
      name: 'adminstrativetitle',
      type: 'string',
      group: 'content',
    },

    {
      title: 'Project Name',
      name: 'projectName',
      type: 'string',
      group: 'content',
    },

    {
      title: 'Short Display Title (Optional)',
      name: 'displayTitle',
      type: 'string',
      group: 'content',
      description: 'Concise editorial title (e.g. "Sawt (صوت)", "CXI Suite Insights"). Falls back to short prefix of Project Name.',
    },

    {
      title: 'Descriptive Subtitle (Optional)',
      name: 'subtitle',
      type: 'string',
      group: 'content',
      description: 'Concise 1-line subtitle displayed beneath the display title.',
    },

    {
      title: 'Project Status (Optional)',
      name: 'projectStatus',
      type: 'string',
      group: 'classification',
      description: 'e.g. Live Production, Shipped Contribution, Active Development.',
    },

    {
      title: 'Slug',
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: {
        source: 'projectName'
      }
    },

    {
      title: 'Excerpt',
      name: 'excerpt',
      type: 'array',
      group: 'content',
      description: "Add your content here. You can add text, images or videos.",
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    },


    {
      title: 'Project Content',
      name: 'projectcontent',
      type: 'array',
      group: 'content',
      description: "Add your content here. You can add text, images or videos.",
      of: [{ type: 'block' }, { type: 'image' }],
    },

    {
      title: 'Tags (Domains, Industries & Capabilities)',
      name: 'tags',
      type: 'array',
      group: 'content',
      description: 'Domain, industry, and capability tags (e.g. B2B SaaS, Healthcare, Responsive Web Design).',
      of: [{ type: 'string' }],
    },

    {
      title: 'Verified Technology Stack',
      name: 'techStack',
      type: 'array',
      group: 'classification',
      description: 'Optional explicit list of verified technologies used (e.g. React, TypeScript, Node.js, PostgreSQL, Prisma).',
      of: [{ type: 'string' }],
    },

    {
      title: 'Project Timeline (Actual Dates)',
      name: 'projectTimeline',
      type: 'string',
      group: 'classification',
      description: 'Actual project timeframe (e.g. "2025 – 2026" or "Q4 2025"). Leave blank if unknown — never falls back to CMS creation date.',
    },

    {
      title: 'Role',
      name: 'role',
      type: 'string',
      group: 'classification',
      description: 'Your engineering role (e.g. Full-Stack & AI Systems Engineer).',
    },

    {
      title: 'Project Category (Classification)',
      name: 'projectCategory',
      type: 'string',
      group: 'classification',
      description: 'Canonical classification used across both TanujBuilds portfolio and Novastaq agency pages.',
      options: {
        list: [
          { title: 'Professional Case Study', value: 'professional_case_study' },
          { title: 'Independent Product', value: 'independent_product' },
          { title: 'Client Project (Verified Novastaq Client Only)', value: 'client_project' },
          { title: 'Website Template', value: 'website_template' },
          { title: 'Personal Project', value: 'personal_project' },
        ],
      },
    },

    {
      title: 'Ownership Type',
      name: 'ownershipType',
      type: 'string',
      group: 'classification',
      description: 'Clarifies legal ownership so third-party products are never misattributed to Novastaq.',
      options: {
        list: [
          { title: 'Third-Party / Previous Employer or Contract', value: 'third_party_employer' },
          { title: 'Founder-Owned Independent Product', value: 'founder_owned' },
          { title: 'Verified Novastaq Client Engagement', value: 'novastaq_client' },
          { title: 'Commercial Template Product', value: 'template_product' },
          { title: 'Personal Project', value: 'personal' },
        ],
      },
    },

    {
      title: 'Engagement Type',
      name: 'engagementType',
      type: 'string',
      group: 'classification',
      description: 'e.g. Professional Engineering Engagement (CXI Suite), Independent Product, Novastaq Client Engagement.',
    },

    {
      title: 'Individual Role & Responsibilities',
      name: 'individualRole',
      type: 'string',
      group: 'classification',
      description: 'Optional override for individual role shown on case study detail pages (falls back to Role).',
    },

    {
      title: 'Contribution Summary',
      name: 'contributionSummary',
      type: 'text',
      rows: 3,
      group: 'classification',
      description: 'Concise 1-2 sentence summary of individual engineering contributions.',
    },

    {
      title: 'Ownership Attribution',
      name: 'attribution',
      type: 'string',
      group: 'classification',
      description: 'Explicit ownership notice (e.g. "Founder\'s previous professional engineering contribution.").',
    },

    {
      title: 'Public Product URL',
      name: 'publicProductUrl',
      type: 'url',
      group: 'classification',
      description: 'Optional verified public product URL (falls back to Demo Link).',
    },

    {
      title: 'Show on Personal Portfolio',
      name: 'showOnPortfolio',
      type: 'boolean',
      group: 'classification',
      initialValue: true,
    },

    {
      title: 'Show on Novastaq Agency Page',
      name: 'showOnAgency',
      type: 'boolean',
      group: 'classification',
      initialValue: true,
    },

    {
      title: 'Featured',
      name: 'featured',
      type: 'boolean',
      group: 'classification',
      initialValue: false,
    },

    {
      title: 'Business Problem (Case Study)',
      name: 'businessProblem',
      type: 'text',
      rows: 3,
      group: 'classification',
      description: 'Non-confidential summary of the core problem addressed.',
    },

    {
      title: 'Individual Contributions (Case Study)',
      name: 'individualContributions',
      type: 'array',
      group: 'classification',
      of: [{ type: 'string' }],
      description: 'Specific engineering deliverables you personally implemented.',
    },

    {
      title: 'Technical Challenges (Case Study)',
      name: 'technicalChallenges',
      type: 'array',
      group: 'classification',
      of: [{ type: 'string' }],
      description: 'Non-confidential engineering constraints and challenges solved.',
    },

    {
      title: 'Engineering Approach (Case Study)',
      name: 'engineeringApproach',
      type: 'text',
      rows: 3,
      group: 'classification',
      description: 'High-level architectural approach (avoid proprietary internal details or table names).',
    },

    {
      title: 'Verified Outcomes (Case Study)',
      name: 'verifiedOutcomes',
      type: 'array',
      group: 'classification',
      of: [{ type: 'string' }],
      description: 'Only verified, non-confidential outcomes. Do not invent metrics or revenue figures.',
    },

    {
      title: 'Recommended Service Slug',
      name: 'recommendedServiceSlug',
      type: 'string',
      group: 'classification',
      description: 'Links the case study CTA to /contact with this service preselected (e.g. saas-development, ai-integration, web-development).',
    },

    {
      title: 'Category',
      name: 'category',
      type: 'string',
      group: 'content',
      description: 'Domain tags shown above the case study title (e.g. B2B SaaS · Autonomous AI Agents).',
    },

    {
      title: 'Headline Metrics (Legacy / Quick Highlights)',
      name: 'headlineMetrics',
      type: 'array',
      group: 'classification',
      of: [{ type: 'string' }],
      description: 'Quick highlight items. For richer distinction between capability, scale, and outcome, use Structured Engineering Highlights below.',
    },

    {
      title: 'Structured Engineering Highlights',
      name: 'engineeringHighlights',
      type: 'array',
      group: 'classification',
      description: 'Verified highlights clearly distinguishing capability, engineering scale, performance, or business outcome.',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', title: 'Highlight Value / Headline', type: 'string' },
            { name: 'label', title: 'Context Label', type: 'string' },
            {
              name: 'highlightType',
              title: 'Highlight Category',
              type: 'string',
              options: {
                list: [
                  { title: 'Implemented Capability', value: 'capability' },
                  { title: 'Engineering Scale', value: 'scale' },
                  { title: 'Measured Performance', value: 'performance' },
                  { title: 'Verified Outcome', value: 'outcome' },
                ],
              },
              initialValue: 'capability',
            },
          ],
        },
      ],
    },

    {
      title: 'Product Capabilities (Optional)',
      name: 'productCapabilities',
      type: 'array',
      group: 'classification',
      of: [{ type: 'string' }],
      description: 'Key product-level capabilities (especially helpful for independent SaaS products).',
    },

    {
      title: 'Challenge & Solution Pairs (Optional)',
      name: 'challengeSolutionPairs',
      type: 'array',
      group: 'classification',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'challenge', title: 'Engineering Challenge', type: 'text', rows: 2 },
            { name: 'solution', title: 'Implemented Solution', type: 'text', rows: 2 },
          ],
        },
      ],
    },

    {
      title: 'Architecture Overview (Optional)',
      name: 'architectureOverview',
      type: 'text',
      rows: 4,
      group: 'classification',
      description: 'High-level, non-confidential architecture explanation.',
    },

    {
      title: 'Authorized Architecture Diagram (Optional)',
      name: 'architectureDiagram',
      type: 'image',
      group: 'classification',
      description: 'Only upload diagrams you are authorized to publish.',
      options: { hotspot: true },
      fields: [
        { name: 'alt', title: 'Alt Text', type: 'string' },
        { name: 'caption', title: 'Caption', type: 'string' },
      ],
    },

    {
      title: 'Engineering Decisions & Trade-offs (Optional)',
      name: 'engineeringDecisions',
      type: 'array',
      group: 'classification',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'decision', title: 'Technical Decision', type: 'string' },
            { name: 'tradeOff', title: 'Rationale & Trade-offs', type: 'text', rows: 2 },
          ],
        },
      ],
    },

    {
      title: 'Product Interface Gallery (Optional)',
      name: 'gallery',
      type: 'array',
      group: 'content',
      description: 'Authorized desktop/mobile product screenshots with optional captions.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt Text', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
        },
      ],
    },

    {
      title: 'Related Projects (Optional)',
      name: 'relatedProjects',
      type: 'array',
      group: 'classification',
      of: [{ type: 'reference', to: [{ type: 'projects' }] }],
    },

    {
      name: 'BackgroundImage',
      title: 'Background Image / Video Poster',
      type: 'image',
      group: 'content',
    },

    {
      name: 'demoVideo',
      title: 'Demo Walkthrough Video (MP4 / WebM)',
      type: 'file',
      group: 'content',
      options: {
        accept: 'video/*',
      },
      description: 'Upload a product demo recording (MP4/WebM). Replaces static screenshots inside the interactive MacBook showcase.',
    },

    {
      name: 'demoVideoUrl',
      title: 'Demo Video URL (Loom / YouTube / Vimeo / MP4)',
      type: 'url',
      group: 'content',
      description: 'Optional hosted video link if you prefer Loom, YouTube, Vimeo, or external MP4.',
    },

    {
      name: 'interactiveDemoKey',
      title: 'Interactive Storytelling Demo (Optional)',
      type: 'string',
      group: 'content',
      description:
        'Optional curated interactive product walkthrough mounted on this case study page.',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'Tablory — QR Menu to Kitchen Sync', value: 'tablory-qr-kds' },
          { title: 'QuillSet — Notes to Exam Paper', value: 'quillset-transform' },
          { title: 'Sawt — Multi-LLM Failover Concept', value: 'multi-llm-router' },
        ],
      },
      initialValue: 'none',
    },

    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      group: 'content',
    },

    {
      name: 'textColor',
      title: 'Text Color',
      type: 'string',
      group: 'content',
    },

    {
      name: 'gitHubLink',
      title: 'Git Hub Link',
      type: 'url',
      group: 'content',
    },

    {
      name: 'demoLink',
      title: 'Demo Link',
      type: 'url',
      group: 'content',
    },
    {
      name: 'gumroadLink',
      title: 'Gumroad Product Link',
      description: 'URL of the published Gumroad product page.',
      type: 'url',
      group: 'content',
    },
    {
      name: 'linkTextColor',
      title: 'Link Text Color',
      type: 'string',
      group: 'content',
    },
    {
      name: 'showInAgencyHero',
      title: 'Feature in Agency Hero Fanned Showcase',
      description: 'Check this to show this project in the Agency hero showcase cards when not using a custom list in Agency Settings.',
      type: 'boolean',
      group: 'classification',
      initialValue: false,
    },
    {
      name: 'agencyHeroTag',
      title: 'Agency Hero Badge Tag',
      description: 'Short 2-3 word badge label (e.g. AI Survey Platform, SaaS + AI).',
      type: 'string',
      group: 'classification',
    },
    {
      name: 'agencyHeroBadgeTheme',
      title: 'Agency Hero Badge Theme',
      type: 'string',
      group: 'classification',
      options: {
        list: [
          { title: 'Sage Green (AI & Survey)', value: 'sage' },
          { title: 'Cobalt Blue (SaaS & Core)', value: 'cobalt' },
          { title: 'Ice Blue (Design & Flagship)', value: 'ice' },
          { title: 'Butter Amber (CRM & Tools)', value: 'amber' },
          { title: 'Warm Peach (Healthcare & Consumer)', value: 'peach' },
          { title: 'Lavender (Automation)', value: 'lavender' },
        ],
      },
    },
  ],
}
