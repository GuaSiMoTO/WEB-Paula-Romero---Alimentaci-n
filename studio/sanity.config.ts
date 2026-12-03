import {esESLocale} from '@sanity/locale-es-es'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {SINGLETONS, tiposDeEsquema} from './esquemas'
import {estructura} from './estructura'

// Id del proyecto en studio/.env (SANITY_STUDIO_PROJECT_ID).
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'pendiente'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'default',
  title: 'Paula Romero Alimentación',
  projectId,
  dataset,

  plugins: [structureTool({structure: estructura}), esESLocale()],

  schema: {types: tiposDeEsquema},

  document: {
    // Ajustes, páginas, planes y FAQ: un documento por idioma, editado en el sitio.
    singletons: SINGLETONS,
  },
})
