import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'pendiente',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Dirección del panel una vez publicado: https://paularomero.sanity.studio
  studioHost: 'paularomero',
})
