import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'forum-naturalis',
  title: 'Forum Naturalis',
  projectId: 'mzfk3k6m',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Inhalte')
          .items([
            S.listItem()
              .title('Hero')
              .child(S.document().schemaType('hero').documentId('hero')),
            S.listItem()
              .title('Über uns')
              .child(S.document().schemaType('about').documentId('about')),
            S.listItem()
              .title('Drei Säulen')
              .child(S.document().schemaType('pillars').documentId('pillars')),
            S.listItem()
              .title('Galerie')
              .child(S.document().schemaType('gallery').documentId('gallery')),
            S.listItem()
              .title('Entdecken')
              .child(S.document().schemaType('discover').documentId('discover')),
            S.listItem()
              .title('Footer')
              .child(S.document().schemaType('footer').documentId('footer')),
            S.listItem()
              .title('Intro / Allgemein')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
