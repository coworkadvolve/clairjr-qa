import { defineArrayMember, defineField, defineType } from 'sanity';

// One document per product category: indoor and outdoor (architectural), General Lighting, Wires & Cables.
export const productCategory = defineType({
  name: 'productCategory',
  title: 'Product category',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'group',
      type: 'string',
      options: {
        list: [
          { title: 'Indoor Lights (Architectural)', value: 'indoor' },
          { title: 'Outdoor Lights (Architectural)', value: 'outdoor' },
          { title: 'General Lighting', value: 'general-lighting' },
          { title: 'Wires & Cables', value: 'wires-and-cables' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'section',
      type: 'string',
      description: 'General Lighting only: which column of the menu the category sits in.',
      options: { list: ['Lighting', 'Electrical'], layout: 'radio' },
      hidden: ({ document }) => document?.group !== 'general-lighting',
    }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({
      name: 'icon',
      type: 'string',
      description: 'Key of the line icon used in the mega menu.',
    }),
    defineField({ name: 'order', type: 'number', description: 'Sort order inside its group.' }),
    defineField({
      name: 'architecturalAlternatives',
      title: 'Architectural alternatives',
      description:
        'General Lighting only: "Looking for a specification-grade version?" links to live architectural categories.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            { name: 'title', type: 'string' },
            { name: 'url', type: 'string' },
          ],
        }),
      ],
      hidden: ({ document }) => document?.group !== 'general-lighting',
    }),
  ],
  orderings: [
    {
      title: 'Menu order',
      name: 'menuOrder',
      by: [
        { field: 'group', direction: 'asc' },
        { field: 'order', direction: 'asc' },
      ],
    },
  ],
  preview: { select: { title: 'title', subtitle: 'group' } },
});
