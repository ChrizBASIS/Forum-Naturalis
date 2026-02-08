import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'gallery',
  title: 'Galerie',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      initialValue: 'Impressionen',
    }),
    defineField({
      name: 'heading',
      title: 'Überschrift (Zeilen mit / trennen, *kursiv* markieren)',
      type: 'string',
      initialValue: 'Die Natur als / *Lehrmeisterin*',
    }),
    defineField({
      name: 'description',
      title: 'Beschreibung',
      type: 'text',
      initialValue: 'Von der Bergwiese bis zum Kräutergarten — entdecke die Vielfalt unserer Programme und lass dich von der Schönheit der Natur inspirieren.',
    }),
    defineField({
      name: 'images',
      title: 'Galerie-Bilder',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: 'Bild',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({ name: 'alt', title: 'Alt-Text', type: 'string' }),
            defineField({ name: 'caption', title: 'Bildunterschrift', type: 'string' }),
            defineField({
              name: 'span',
              title: 'Grid-Span (Tailwind Klasse)',
              type: 'string',
              description: 'z.B. "md:col-span-2 md:row-span-2" für großes Bild',
            }),
            defineField({
              name: 'height',
              title: 'Höhe (Tailwind Klasse)',
              type: 'string',
              description: 'z.B. "h-[300px] md:h-full"',
            }),
          ],
          preview: {
            select: { title: 'caption', media: 'image' },
          },
        },
      ],
    }),
    defineField({
      name: 'dividerImage',
      title: 'Parallax-Trenner Bild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'quote',
      title: 'Zitat',
      type: 'text',
      initialValue: '„In jedem Garten wächst mehr, als der Gärtner gesät hat."',
    }),
    defineField({
      name: 'quoteAuthor',
      title: 'Zitat-Quelle',
      type: 'string',
      initialValue: '— Altes Sprichwort',
    }),
  ],
  preview: {
    select: { title: 'label' },
    prepare({ title }) {
      return { title: title || 'Galerie' }
    },
  },
})
