import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero',
  type: 'document',
  fields: [
    defineField({
      name: 'welcomeText',
      title: 'Willkommenstext',
      type: 'string',
      initialValue: 'Willkommen bei',
    }),
    defineField({
      name: 'titleLine1',
      title: 'Titel Zeile 1',
      type: 'string',
      initialValue: 'Forum',
    }),
    defineField({
      name: 'titleLine2',
      title: 'Titel Zeile 2 (kursiv)',
      type: 'string',
      initialValue: 'Naturalis',
    }),
    defineField({
      name: 'subtitle',
      title: 'Untertitel',
      type: 'string',
      initialValue: 'Natur ist unsere Heimat',
    }),
    defineField({
      name: 'keywords',
      title: 'Schlagwörter',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: ['Natur', 'Gesundheit', 'Selbstversorgung'],
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Hintergrundbild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'scrollText',
      title: 'Scroll-Indikator Text',
      type: 'string',
      initialValue: 'Entdecken',
    }),
  ],
  preview: {
    select: { title: 'titleLine1' },
    prepare({ title }) {
      return { title: title || 'Hero Bereich' }
    },
  },
})
