import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio provisional: cambiar cuando Paula confirme el dominio definitivo.
  site: 'https://paularomeroalimentacion.es',
  // Español en la raíz (/) e inglés bajo /en/. Las rutas en inglés están traducidas
  // (src/i18n/rutas.ts), así que los enlaces alternos (hreflang) los pone BaseLayout.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // La 404 en inglés es una página normal (/en/404/) y no debe ir al sitemap.
  integrations: [sitemap({ filter: (url) => !url.endsWith('/404/') })],
});
