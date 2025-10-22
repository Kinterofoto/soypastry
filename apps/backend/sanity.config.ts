import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { visionTool } from '@sanity/vision'

import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

export default defineConfig({
  name: 'default',
  title: 'Lisergia',

  // TODO: Reemplaza esto con tu propio Project ID de Sanity
  projectId: process.env.SANITY_PROJECT || 'lqn1inyo',
  dataset: process.env.SANITY_DATABASE || 'production',

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
