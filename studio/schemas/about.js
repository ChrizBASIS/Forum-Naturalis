import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'about',
  title: 'Über uns',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      initialValue: 'Unsere Vision',
    }),
    defineField({
      name: 'heading',
      title: 'Überschrift (Zeilen mit / trennen, *kursiv* markieren)',
      type: 'string',
      description: 'z.B. "Wo Mensch und / *Natur* sich / begegnen"',
      initialValue: 'Wo Mensch und / *Natur* sich / begegnen',
    }),
    defineField({
      name: 'paragraph1',
      title: 'Absatz 1',
      type: 'text',
      initialValue: 'Forum Naturalis ist ein Ort der Begegnung — ein lebendiger Raum, in dem uraltes Pflanzenwissen auf moderne Lebenskunst trifft. Wir glauben daran, dass die Natur die kraftvollste Lehrmeisterin ist, die es gibt.',
    }),
    defineField({
      name: 'paragraph2',
      title: 'Absatz 2',
      type: 'text',
      initialValue: 'In einer Welt, die immer schneller wird, schaffen wir Räume der Entschleunigung. Hier lernst du, die Sprache der Pflanzen zu verstehen, deinen Körper mit der Weisheit der Natur zu nähren und ein Leben in Einklang mit den Jahreszeiten zu führen.',
    }),
    defineField({
      name: 'image',
      title: 'Bild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'accentTitle',
      title: 'Akzent-Karte Titel',
      type: 'string',
      initialValue: 'Seit Anbeginn',
    }),
    defineField({
      name: 'accentSubtitle',
      title: 'Akzent-Karte Untertitel',
      type: 'string',
      initialValue: 'verbunden mit der Erde',
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'icon', title: 'Emoji Icon', type: 'string' }),
            defineField({ name: 'title', title: 'Titel', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Untertitel', type: 'string' }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'label' },
    prepare({ title }) {
      return { title: title || 'Über uns' }
    },
  },
})
