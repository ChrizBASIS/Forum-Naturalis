import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'discover',
  title: 'Entdecken',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      initialValue: 'Dein Weg zur Natur',
    }),
    defineField({
      name: 'heading',
      title: 'Überschrift (Zeilen mit / trennen, *kursiv* markieren)',
      type: 'string',
      initialValue: 'Die Kraft der Natur / *entdecken*',
    }),
    defineField({
      name: 'description',
      title: 'Beschreibung',
      type: 'text',
      initialValue: 'In unserer Heilpflanzenschule erwarten dich transformative Erfahrungen — vom Anfänger bis zum Experten, von der Theorie in die Praxis.',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Hintergrundbild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'offerings',
      title: 'Angebote',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'icon', title: 'Emoji Icon', type: 'string' }),
            defineField({ name: 'title', title: 'Titel', type: 'string' }),
            defineField({ name: 'description', title: 'Beschreibung', type: 'text' }),
            defineField({ name: 'duration', title: 'Dauer / Label', type: 'string' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'duration' },
          },
        },
      ],
    }),
    defineField({
      name: 'ctaText',
      title: 'CTA Frage',
      type: 'string',
      initialValue: 'Bereit, deine Reise zu den Wurzeln der Natur zu beginnen?',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'CTA Button Text',
      type: 'string',
      initialValue: 'Zur Heilpflanzenschule',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'CTA Link',
      type: 'url',
      initialValue: 'https://heilpflanzenschule.it',
    }),
  ],
  preview: {
    select: { title: 'label' },
    prepare({ title }) {
      return { title: title || 'Entdecken' }
    },
  },
})
