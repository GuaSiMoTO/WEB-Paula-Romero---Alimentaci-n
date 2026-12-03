/**
 * Ayudas para el contenido de las colecciones según el idioma (solo en el servidor).
 */
import { getCollection, getEntry } from 'astro:content';
import { claveComun, rutaLegal, rutaReceta, type Idioma } from './rutas';

type ConUrl = { id: string; data: { url?: string } };

/** Parte final de la URL de una receta o texto legal en su idioma. */
export const urlDe = (entrada: ConUrl): string => entrada.data.url ?? claveComun(entrada.id);

/** Enlace a un texto legal por su clave común (el nombre del archivo en español). */
export async function enlaceLegal(clave: string, idioma: Idioma): Promise<string> {
  const entrada = await getEntry('legal', idioma === 'en' ? `en/${clave}` : clave);
  return rutaLegal(entrada ? urlDe(entrada) : clave, entrada ? idioma : 'es');
}

/** Direcciones de una receta o texto legal en los dos idiomas (solo las que existen). */
export async function alternativasDe(
  coleccion: 'recetas' | 'legal',
  id: string,
): Promise<Partial<Record<Idioma, string>>> {
  const clave = claveComun(id);
  const todas = await getCollection(coleccion);
  const es = todas.find((e) => e.id === clave);
  const en = todas.find((e) => e.id === `en/${clave}`);
  const rutaDe = coleccion === 'recetas' ? rutaReceta : rutaLegal;
  return {
    ...(es && { es: rutaDe(urlDe(es), 'es') }),
    ...(en && { en: rutaDe(urlDe(en), 'en') }),
  };
}
