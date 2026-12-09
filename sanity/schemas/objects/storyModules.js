const motionPresetField = {
  name: 'motionPreset',
  title: 'Motion Preset',
  type: 'string',
  options: {
    list: [
      { title: 'Default Stagger', value: 'stagger-group' },
      { title: 'Masked Reveal', value: 'mask-reveal' },
      { title: 'Stage Scrub', value: 'stage-scrub' },
      { title: 'None (Static)', value: 'none' },
    ],
  },
  initialValue: 'stagger-group',
}

export default {
  name: 'storyModules',
  title: 'Interactive Storytelling Modules (CMS-Driven)',
  type: 'array',
  description:
    'Compose reusable visual storytelling modules directly from Sanity CMS. Zero frontend code changes needed per project.',
  of: [
    {
      type: 'object',
      name: 'scrollNarrativeModule',
      title: 'Scroll Narrative Sequence',
      fields: [
        { name: 'administrativeTitle', title: 'Administrative Title', type: 'string' },
        { name: 'kicker', title: 'Eyebrow / Kicker', type: 'string' },
        { name: 'heading', title: 'Section Heading', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'intro', title: 'Short Intro (Optional)', type: 'text', rows: 2 },
        { name: 'showSignalBus', title: 'Show Animated Flow Connector', type: 'boolean', initialValue: false },
        { name: 'busStartLabel', title: 'Flow Start Label', type: 'string', description: 'e.g. GUEST PHONE' },
        { name: 'busEndLabel', title: 'Flow End Label', type: 'string', description: 'e.g. KITCHEN KDS' },
        motionPresetField,
        {
          name: 'steps',
          title: 'Narrative Steps',
          type: 'array',
          validation: (Rule) => Rule.required().min(2).max(6),
          of: [
            {
              type: 'object',
              fields: [
                { name: 'num', title: 'Step Number (e.g. 01)', type: 'string' },
                { name: 'kicker', title: 'Step Kicker', type: 'string' },
                { name: 'title', title: 'Step Title', type: 'string', validation: (Rule) => Rule.required() },
                { name: 'description', title: 'Step Description', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
                { name: 'previewTitle', title: 'Stage Preview Title', type: 'string' },
                { name: 'previewBody', title: 'Stage Preview Text', type: 'text', rows: 3 },
                {
                  name: 'media',
                  title: 'Optional Step Image',
                  type: 'image',
                  options: { hotspot: true },
                  fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
                },
              ],
              preview: { select: { title: 'title', subtitle: 'kicker', media: 'media' } },
            },
          ],
        },
      ],
      preview: {
        select: { title: 'heading', subtitle: 'administrativeTitle' },
        prepare({ title, subtitle }) {
          return { title: title || 'Scroll Narrative', subtitle: `Scroll Narrative${subtitle ? ` · ${subtitle}` : ''}` }
        },
      },
    },
    {
      type: 'object',
      name: 'featureComparisonModule',
      title: 'Before / After Transformation Slider',
      fields: [
        { name: 'administrativeTitle', title: 'Administrative Title', type: 'string' },
        { name: 'kicker', title: 'Eyebrow / Kicker', type: 'string' },
        { name: 'heading', title: 'Section Heading', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'intro', title: 'Short Intro (Optional)', type: 'text', rows: 2 },
        motionPresetField,
        {
          name: 'stages',
          title: 'Transformation Stages (2–4)',
          type: 'array',
          validation: (Rule) => Rule.required().min(2).max(4),
          of: [
            {
              type: 'object',
              fields: [
                { name: 'label', title: 'Slider Label', type: 'string', validation: (Rule) => Rule.required() },
                { name: 'badge', title: 'Stage Badge', type: 'string' },
                { name: 'content', title: 'Stage Output / Preview Text', type: 'text', rows: 4, validation: (Rule) => Rule.required() },
                {
                  name: 'media',
                  title: 'Optional Stage Image',
                  type: 'image',
                  options: { hotspot: true },
                  fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
                },
              ],
              preview: { select: { title: 'label', subtitle: 'badge', media: 'media' } },
            },
          ],
        },
      ],
      preview: {
        select: { title: 'heading' },
        prepare({ title }) {
          return { title: title || 'Transformation Slider', subtitle: 'Feature Comparison / Transformation' }
        },
      },
    },
    {
      type: 'object',
      name: 'workflowVisualizationModule',
      title: 'Interactive Workflow / Failover Pipeline',
      fields: [
        { name: 'administrativeTitle', title: 'Administrative Title', type: 'string' },
        { name: 'kicker', title: 'Eyebrow / Kicker', type: 'string' },
        { name: 'heading', title: 'Section Heading', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'description', title: 'Description', type: 'text', rows: 2 },
        { name: 'footnote', title: 'Conceptual / Attribution Footnote', type: 'string' },
        motionPresetField,
        {
          name: 'nodes',
          title: 'Pipeline Nodes (2–5)',
          type: 'array',
          validation: (Rule) => Rule.required().min(2).max(5),
          of: [
            {
              type: 'object',
              fields: [
                { name: 'name', title: 'Node Name', type: 'string', validation: (Rule) => Rule.required() },
                { name: 'tier', title: 'Role / Tier Label', type: 'string' },
                { name: 'detail', title: 'Optional Detail', type: 'string' },
              ],
              preview: { select: { title: 'name', subtitle: 'tier' } },
            },
          ],
        },
      ],
      preview: {
        select: { title: 'heading' },
        prepare({ title }) {
          return { title: title || 'Workflow Pipeline', subtitle: 'Interactive Workflow Visualization' }
        },
      },
    },
    {
      type: 'object',
      name: 'editorialMediaModule',
      title: 'Editorial Text & Media Chapter',
      fields: [
        { name: 'administrativeTitle', title: 'Administrative Title', type: 'string' },
        { name: 'kicker', title: 'Eyebrow / Kicker', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'body', title: 'Editorial Copy', type: 'text', rows: 4, validation: (Rule) => Rule.required() },
        {
          name: 'layoutVariant',
          title: 'Layout Variant',
          type: 'string',
          options: {
            list: [
              { title: 'Media Right', value: 'split-right' },
              { title: 'Media Left', value: 'split-left' },
              { title: 'Full-Width Media Below', value: 'full-width' },
            ],
          },
          initialValue: 'split-right',
        },
        {
          name: 'media',
          title: 'Optional Image',
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt Text', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
        },
        {
          name: 'video',
          title: 'Optional Walkthrough Video (MP4)',
          type: 'file',
          options: { accept: 'video/*' },
        },
        motionPresetField,
      ],
      preview: {
        select: { title: 'heading', subtitle: 'layoutVariant', media: 'media' },
      },
    },
    {
      type: 'object',
      name: 'problemSolutionModule',
      title: 'Problem & Solution Pairs',
      fields: [
        { name: 'administrativeTitle', title: 'Administrative Title', type: 'string' },
        { name: 'kicker', title: 'Eyebrow / Kicker', type: 'string' },
        { name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required() },
        motionPresetField,
        {
          name: 'pairs',
          title: 'Challenge & Solution Pairs',
          type: 'array',
          validation: (Rule) => Rule.required().min(1),
          of: [
            {
              type: 'object',
              fields: [
                { name: 'challenge', title: 'Challenge', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
                { name: 'solution', title: 'Solution', type: 'text', rows: 2, validation: (Rule) => Rule.required() },
              ],
              preview: { select: { title: 'challenge', subtitle: 'solution' } },
            },
          ],
        },
      ],
      preview: {
        select: { title: 'heading' },
        prepare({ title }) {
          return { title: title || 'Problem & Solution', subtitle: 'Problem / Solution Module' }
        },
      },
    },
  ],
}
