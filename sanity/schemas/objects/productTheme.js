export default {
  name: 'productTheme',
  title: 'Product Showcase Theme (Optional)',
  type: 'object',
  options: {
    collapsible: true,
    collapsed: true,
  },
  description:
    'Optional product-specific showcase tokens preserving this product’s own brand identity inside Novastaq frames.',
  fields: [
    {
      name: 'stageBg',
      title: 'Showcase Stage Background Hex',
      type: 'string',
      description: 'Optional hex background (e.g. #0F1B18). Leave blank to use default studio stage.',
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { name: 'hex color', invert: false }).warning(
          'Use a valid hex color such as #0F1B18.'
        ),
    },
    {
      name: 'accent',
      title: 'Product Accent Hex',
      type: 'string',
      description: 'Optional product highlight accent hex (e.g. #34D399).',
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { name: 'hex color', invert: false }).warning(
          'Use a valid hex color such as #34D399.'
        ),
    },
    {
      name: 'accentInk',
      title: 'Text Color on Accent Hex',
      type: 'string',
      description: 'High-contrast text color placed over the product accent (e.g. #062019).',
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { name: 'hex color', invert: false }).warning(
          'Use a valid hex color such as #062019.'
        ),
    },
  ],
}
