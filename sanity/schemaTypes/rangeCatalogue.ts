import {defineField, defineType} from 'sanity'

// One document per range catalogue PDF (General Lighting, Wires & Cables). Products point at the page;
// the PDF itself is stored once here instead of once per product.
export const rangeCatalogue = defineType({
  name: 'rangeCatalogue',
  title: 'Range catalogue',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'group', type: 'string', options: {list: ['general-lighting', 'wires-and-cables']}, validation: (r) => r.required()}),
    defineField({name: 'file', type: 'file', options: {accept: 'application/pdf'}}),
    defineField({name: 'pageOffset', type: 'number', description: 'PDF page = printed page + this number (General Lighting: 8, Wires & Cables: 0).'}),
    defineField({name: 'pages', title: 'Page images (in PDF order)', type: 'array', of: [{type: 'image'}]}),
  ],
})
