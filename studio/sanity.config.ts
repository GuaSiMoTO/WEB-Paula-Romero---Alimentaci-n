import {esESLocale} from '@sanity/locale-es-es'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {UNICOS, tiposDeEsquema} from './esquemas'
import {estructura} from './estructura'

// El id del proyecto se crea en la cuenta de Paula; mientras tanto, «pendiente».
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
    // Ajustes y páginas: un único documento por tipo, editado en el sitio.
    singletons: [...UNICOS],
  },
})
