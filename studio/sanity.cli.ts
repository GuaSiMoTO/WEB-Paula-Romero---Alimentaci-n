import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'pendiente',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Dirección del panel una vez publicado: https://paularomero.sanity.studio
  studioHost: 'paularomero',
  // Panel ya publicado: así `sanity deploy` no vuelve a preguntar por la aplicación.
  deployment: {appId: 'elg37wgqx4bcudwp8t9moupf'},
})
