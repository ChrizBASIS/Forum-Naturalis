import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Allgemeine Einstellungen',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Seitenname',
      type: 'string',
      initialValue: 'Forum Naturalis',
    }),
    defineField({
      name: 'introTagline',
      title: 'Intro Tagline',
      type: 'string',
      initialValue: 'Natur ist unsere Heimat',
    }),
    defineField({
      name: 'navLinks',
      title: 'Navbar Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'href', title: 'Anker (#section-id)', type: 'string' }),
          ],
          preview: {
            select: { title: 'label' },
          },
        },
      ],
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Navbar CTA Button Text',
      type: 'string',
      initialValue: 'Entdecken',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'Navbar CTA Link',
      type: 'url',
      initialValue: 'https://heilpflanzenschule.it',
    }),
  ],
  preview: {
    select: { title: 'siteName' },
    prepare({ title }) {
      return { title: title || 'Allgemeine Einstellungen' }
    },
  },
})
