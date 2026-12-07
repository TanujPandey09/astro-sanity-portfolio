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
    },

    {
      title: 'Project Name',
      name: 'projectName',
      type: 'string',
    },

    {
      title: 'Slug',
      name: 'slug',
      type: 'slug',
      options: {
        source: 'projectName'
      }
    },

    {
      title: 'Excerpt',
      name: 'excerpt',
      type: 'array',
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
      description: "Add your content here. You can add text, images or videos.",
      of: [{ type: 'block' }, { type: 'image' }],
    },

    {
      title: 'Tags',
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }],
    },

    {
      title: 'Role',
      name: 'role',
      type: 'string',
      description: 'Your engineering role (e.g. Full-Stack & AI Systems Engineer).',
    },

    {
      title: 'Project Category (Classification)',
      name: 'projectCategory',
      type: 'string',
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
      description: 'e.g. Professional Engineering Engagement (CXI Suite), Independent Product, Novastaq Client Engagement.',
    },

    {
      title: 'Individual Role & Responsibilities',
      name: 'individualRole',
      type: 'string',
      description: 'Optional override for individual role shown on case study detail pages (falls back to Role).',
    },

    {
      title: 'Contribution Summary',
      name: 'contributionSummary',
      type: 'text',
      rows: 3,
      description: 'Concise 1-2 sentence summary of individual engineering contributions.',
    },

    {
      title: 'Ownership Attribution',
      name: 'attribution',
      type: 'string',
      description: 'Explicit ownership notice (e.g. "Founder\'s previous professional engineering contribution.").',
    },

    {
      title: 'Public Product URL',
      name: 'publicProductUrl',
      type: 'url',
      description: 'Optional verified public product URL (falls back to Demo Link).',
    },

    {
      title: 'Show on Personal Portfolio',
      name: 'showOnPortfolio',
      type: 'boolean',
      initialValue: true,
    },

    {
      title: 'Show on Novastaq Agency Page',
      name: 'showOnAgency',
      type: 'boolean',
      initialValue: true,
    },

    {
      title: 'Featured',
      name: 'featured',
      type: 'boolean',
      initialValue: false,
    },

    {
      title: 'Business Problem (Case Study)',
      name: 'businessProblem',
      type: 'text',
      rows: 3,
      description: 'Non-confidential summary of the core problem addressed.',
    },

    {
      title: 'Individual Contributions (Case Study)',
      name: 'individualContributions',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Specific engineering deliverables you personally implemented.',
    },

    {
      title: 'Technical Challenges (Case Study)',
      name: 'technicalChallenges',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Non-confidential engineering constraints and challenges solved.',
    },

    {
      title: 'Engineering Approach (Case Study)',
      name: 'engineeringApproach',
      type: 'text',
      rows: 3,
      description: 'High-level architectural approach (avoid proprietary internal details or table names).',
    },

    {
      title: 'Verified Outcomes (Case Study)',
      name: 'verifiedOutcomes',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Only verified, non-confidential outcomes. Do not invent metrics or revenue figures.',
    },

    {
      title: 'Recommended Service Slug',
      name: 'recommendedServiceSlug',
      type: 'string',
      description: 'Links the case study CTA to /contact with this service preselected (e.g. saas-development, ai-integration, web-development).',
    },

    {
      title: 'Category',
      name: 'category',
      type: 'string',
      description: 'Domain tags shown above the case study title (e.g. B2B SaaS · Autonomous AI Agents).',
    },

    {
      title: 'Headline Metrics',
      name: 'headlineMetrics',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Key quantitative outcomes displayed as Bento highlight cards above the breakdown.',
    },

    {
      name: 'BackgroundImage',
      title: 'Background Image / Video Poster',
      type: 'image',
    },

    {
      name: 'demoVideo',
      title: 'Demo Walkthrough Video (MP4 / WebM)',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      description: 'Upload a product demo recording (MP4/WebM). Replaces static screenshots inside the interactive MacBook showcase.',
    },

    {
      name: 'demoVideoUrl',
      title: 'Demo Video URL (Loom / YouTube / Vimeo / MP4)',
      type: 'url',
      description: 'Optional hosted video link if you prefer Loom, YouTube, Vimeo, or external MP4.',
    },

    {
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
    },

    {
      name: 'textColor',
      title: 'Text Color',
      type: 'string',
    },

    {
      name: 'gitHubLink',
      title: 'Git Hub Link',
      type: 'url',
    },

    {
      name: 'demoLink',
      title: 'Demo Link',
      type: 'url',
    },
    {
      name: 'gumroadLink',
      title: 'Gumroad Product Link',
      description: 'URL of the published Gumroad product page.',
      type: 'url',
    },
    {
      name: 'linkTextColor',
      title: 'Link Text Color',
      type: 'string',
    },
    {
      name: 'showInAgencyHero',
      title: 'Feature in Agency Hero Fanned Showcase',
      description: 'Check this to show this project in the Agency hero showcase cards when not using a custom list in Agency Settings.',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'agencyHeroTag',
      title: 'Agency Hero Badge Tag',
      description: 'Short 2-3 word badge label (e.g. AI Survey Platform, SaaS + AI).',
      type: 'string',
    },
    {
      name: 'agencyHeroBadgeTheme',
      title: 'Agency Hero Badge Theme',
      type: 'string',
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
