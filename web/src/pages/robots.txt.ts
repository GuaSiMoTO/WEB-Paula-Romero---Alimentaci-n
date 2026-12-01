import type { APIRoute } from 'astro';

// Mientras la web no se publique oficialmente (PUBLIC_INDEXAR distinto de "true"),
// se bloquea a los buscadores.
export const GET: APIRoute = ({ site }) => {
  const indexar = import.meta.env.PUBLIC_INDEXAR === 'true';
  const cuerpo = indexar
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
