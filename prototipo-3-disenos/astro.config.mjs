import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio provisional: cambiar cuando Paula confirme el dominio definitivo.
  site: 'https://paularomeroalimentacion.es',
  integrations: [sitemap()],
});
