import {defineArrayMember, defineField, type ConditionalPropertyCallback} from 'sanity'

/**
 * Extra fields for General Lighting and Wires & Cables products.
 * ADD these to the existing `product` type (from the first package) - do not replace it:
 *
 *   import {rangeFieldGroups, rangeFields} from './product-range-fields'
 *   groups: [...existingGroups, ...rangeFieldGroups],
 *   fields: [...existingFields, ...rangeFields],
 *
 * Architectural products leave all of these empty, so nothing changes for the 403 live products.
 * Most fields are hidden unless `line` is general-lighting or wires-and-cables, to keep the Studio tidy.
 */
const isArch: ConditionalPropertyCallback = ({document}) => !document?.line || document.line === 'architectural'

// Sanity cannot store an array inside an array, so a table row is an object holding its cells.
const tableRow = defineArrayMember({
  type: 'object',
  name: 'tableRow',
  fields: [{name: 'cells', type: 'array', of: [{type: 'string'}]}],
  preview: {select: {c: 'cells'}, prepare: ({c}) => ({title: (c || []).join('  |  ')})},
})
const table = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'range',
    hidden: isArch,
    fields: [
      {name: 'title', type: 'string'},
      {name: 'columns', type: 'array', of: [{type: 'string'}]},
      {name: 'rows', type: 'array', of: [tableRow]},
      {name: 'note', type: 'text', rows: 2},
    ],
  })

export const rangeFieldGroups = [{name: 'range', title: 'General Lighting / Wires & Cables'}]

export const rangeFields = [
  defineField({
    name: 'line',
    title: 'Product line',
    type: 'string',
    group: 'main',
    initialValue: 'architectural',
    options: {
      list: [
        {title: 'Architectural Lighting', value: 'architectural'},
        {title: 'General Lighting', value: 'general-lighting'},
        {title: 'Wires & Cables', value: 'wires-and-cables'},
      ],
      layout: 'radio',
    },
    description: 'Decides which page layout is used. Empty means Architectural.',
  }),
  defineField({name: 'brand', type: 'string', group: 'range', hidden: isArch, description: '"Clair" or "Tortek by Clair".'}),
  defineField({name: 'tagline', type: 'text', rows: 2, group: 'range', hidden: isArch, description: 'One-line summary under the name.'}),
  defineField({name: 'intro', title: 'Overview paragraphs', type: 'array', of: [{type: 'text', rows: 3}], group: 'range', hidden: isArch}),
  defineField({name: 'featuresTitle', type: 'string', group: 'range', hidden: isArch, initialValue: 'Description'}),
  defineField({
    name: 'keyFigures',
    type: 'array',
    group: 'range',
    hidden: isArch,
    validation: (r) => r.max(6),
    of: [defineArrayMember({type: 'object', name: 'keyFigure', fields: [{name: 'value', type: 'string'}, {name: 'label', type: 'string'}], preview: {select: {title: 'value', subtitle: 'label'}}})],
  }),
  defineField({
    name: 'specList',
    title: 'Specifications (label and value)',
    type: 'array',
    group: 'range',
    hidden: isArch,
    of: [defineArrayMember({type: 'object', name: 'specRow', fields: [{name: 'label', type: 'string'}, {name: 'value', type: 'string'}], preview: {select: {title: 'label', subtitle: 'value'}}})],
  }),
  defineField({
    name: 'construction',
    title: 'Cable construction (layers, in order)',
    type: 'array',
    group: 'range',
    hidden: isArch,
    of: [defineArrayMember({type: 'object', name: 'layer', fields: [{name: 'layer', type: 'string'}, {name: 'detail', type: 'text', rows: 2}], preview: {select: {title: 'layer', subtitle: 'detail'}}})],
  }),
  table('itemCodes', 'Item codes table (General Lighting)'),
  defineField({
    name: 'tables',
    title: 'Size and data tables (Wires & Cables)',
    type: 'array',
    group: 'range',
    hidden: isArch,
    of: [
      defineArrayMember({
        type: 'object',
        name: 'dataTable',
        fields: [{name: 'title', type: 'string'}, {name: 'columns', type: 'array', of: [{type: 'string'}]}, {name: 'rows', type: 'array', of: [tableRow]}, {name: 'note', type: 'text', rows: 2}],
        preview: {select: {title: 'title'}},
      }),
    ],
  }),
  defineField({name: 'cataloguePage', title: 'Page in the range catalogue', type: 'number', group: 'range', hidden: isArch, description: 'Printed page number. The PDF page is stored separately.'}),
  defineField({name: 'cataloguePdfPage', title: 'PDF page in the range catalogue', type: 'number', group: 'range', hidden: isArch}),
  defineField({name: 'cataloguePageImage', title: 'Catalogue page image', type: 'image', group: 'range', hidden: isArch}),
  defineField({name: 'datasheetNote', type: 'string', group: 'range', hidden: isArch, description: 'Shown instead of the datasheet button when there is no datasheet.'}),
  defineField({name: 'related', type: 'array', group: 'range', hidden: isArch, of: [{type: 'reference', to: [{type: 'product'}]}]}),
]
