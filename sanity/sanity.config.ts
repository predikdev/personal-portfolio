import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'portfolio',
  title: 'Portfolio Studio',

  projectId: 'eu2ea06w',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(), // GROQ query playground — užitečné při vývoji
  ],

  schema: {
    types: schemaTypes,
  },
})
