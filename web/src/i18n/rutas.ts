/**
 * Idiomas de la web y correspondencia de rutas entre ellos.
 * El español vive en la raíz; el inglés, bajo /en/ con rutas traducidas.
 */

export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const IDIOMA_POR_DEFECTO: Idioma = 'es';

/** Idioma de la página actual, a partir de Astro.currentLocale. */
export function idiomaDe(locale: string | undefined): Idioma {
  return locale === 'en' ? 'en' : 'es';
}

/** Páginas fijas, con su dirección en cada idioma. */
export const RUTAS = {
  inicio: { es: '/', en: '/en/' },
  sobreMi: { es: '/sobre-mi/', en: '/en/about/' },
  asesoramiento: { es: '/asesoramiento/', en: '/en/coaching/' },
  plan: { es: '/encuentra-tu-plan/', en: '/en/find-your-plan/' },
  recursos: { es: '/recursos/', en: '/en/resources/' },
  recetas: { es: '/recetas/', en: '/en/recipes/' },
  moveSpace: { es: '/move-space/', en: '/en/move-space/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type ClaveRuta = keyof typeof RUTAS;

export const ruta = (clave: ClaveRuta, idioma: Idioma): string => RUTAS[clave][idioma];

/** Rutas de los textos legales: /legal/<id>/ y /en/legal/<url>/. */
export const rutaLegal = (url: string, idioma: Idioma): string =>
  idioma === 'en' ? `/en/legal/${url}/` : `/legal/${url}/`;

/** Rutas de las recetas: /recetas/<id>/ y /en/recipes/<url>/. */
export const rutaReceta = (url: string, idioma: Idioma): string =>
  idioma === 'en' ? `/en/recipes/${url}/` : `/recetas/${url}/`;

/**
 * Dirección equivalente de una página fija en el otro idioma.
 * Las páginas con contenido propio (recetas, legales) pasan sus alternativas a BaseLayout.
 */
export function alternativasFijas(pathname: string): Partial<Record<Idioma, string>> | undefined {
  const limpia = pathname.endsWith('/') ? pathname : `${pathname}/`;
  for (const r of Object.values(RUTAS)) {
    if (r.es === limpia || r.en === limpia) return { ...r };
  }
  return undefined;
}

/**
 * Recetas y textos legales: el archivo en español está en la raíz de su carpeta
 * y su traducción, con el mismo nombre, en la subcarpeta en/. El id de Astro
 * refleja esa ruta («en/salmon-papillote…»).
 */
export const esDeIdioma = (id: string, idioma: Idioma): boolean =>
  idioma === 'en' ? id.startsWith('en/') : !id.includes('/');

/** Clave común a las dos versiones de una receta o texto legal (el nombre del archivo). */
export const claveComun = (id: string): string => id.replace(/^en\//, '');
