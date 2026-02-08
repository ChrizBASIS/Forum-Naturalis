import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'pillars',
  title: 'Drei Säulen',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      initialValue: 'Unsere drei Säulen',
    }),
    defineField({
      name: 'heading',
      title: 'Überschrift (Zeilen mit / trennen, *kursiv* markieren)',
      type: 'string',
      initialValue: 'Die Essenz von / *Forum Naturalis*',
    }),
    defineField({
      name: 'description',
      title: 'Beschreibung',
      type: 'text',
      initialValue: 'Drei Pfeiler tragen unsere Vision — verwurzelt in der Erde, genährt von Wissen, gewachsen durch Gemeinschaft.',
    }),
    defineField({
      name: 'items',
      title: 'Säulen',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'icon', title: 'Emoji Icon', type: 'string' }),
            defineField({ name: 'title', title: 'Titel', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Untertitel', type: 'string' }),
            defineField({ name: 'description', title: 'Beschreibung', type: 'text' }),
            defineField({
              name: 'image',
              title: 'Bild',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({
              name: 'accentColor',
              title: 'Akzentfarbe (Tailwind Klasse)',
              type: 'string',
              initialValue: 'bg-sage-500',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'subtitle' },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'label' },
    prepare({ title }) {
      return { title: title || 'Drei Säulen' }
    },
  },
})
