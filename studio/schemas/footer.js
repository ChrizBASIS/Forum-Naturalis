import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Markenname',
      type: 'string',
      initialValue: 'Forum Naturalis',
    }),
    defineField({
      name: 'brandDescription',
      title: 'Markenbeschreibung',
      type: 'text',
      initialValue: 'Ein Ort, an dem die Weisheit der Natur lebendig wird. Wir verbinden Menschen mit der heilenden Kraft der Pflanzenwelt.',
    }),
    defineField({
      name: 'navigationLinks',
      title: 'Navigation Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'href', title: 'Link', type: 'string' }),
            defineField({ name: 'external', title: 'Externer Link?', type: 'boolean', initialValue: false }),
          ],
          preview: {
            select: { title: 'label' },
          },
        },
      ],
    }),
    defineField({
      name: 'contactText',
      title: 'Kontakt Text',
      type: 'string',
      initialValue: 'Natur ✿ Gesundheit ✿ Selbstversorgung',
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Website URL',
      type: 'url',
      initialValue: 'https://heilpflanzenschule.it',
    }),
    defineField({
      name: 'websiteLabel',
      title: 'Website Label',
      type: 'string',
      initialValue: 'heilpflanzenschule.it',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      initialValue: 'Forum Naturalis. Alle Rechte vorbehalten.',
    }),
  ],
  preview: {
    select: { title: 'brandName' },
    prepare({ title }) {
      return { title: title || 'Footer' }
    },
  },
})
