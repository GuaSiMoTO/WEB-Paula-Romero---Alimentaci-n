/**
 * Contenido editable por idioma.
 * - site, planes y faq: un archivo por idioma (src/data/*.json y src/data/en/*.json).
 * - Recursos, ediciones de Move Space y testimonios: un solo archivo por elemento,
 *   con un bloque opcional «en» que sustituye los textos en inglés.
 */
import siteEs from '../data/site.json';
import siteEn from '../data/en/site.json';
import planesEs from '../data/planes.json';
import planesEn from '../data/en/planes.json';
import faqEs from '../data/faq.json';
import faqEn from '../data/en/faq.json';
import type { Idioma } from './rutas';

export type Site = typeof siteEs;
export type Planes = typeof planesEs;
export type Faq = typeof faqEs;

const SITE: Record<Idioma, Site> = { es: siteEs, en: siteEn };
const PLANES: Record<Idioma, Planes> = { es: planesEs, en: planesEn };
const FAQ: Record<Idioma, Faq> = { es: faqEs, en: faqEn };

export const datosSite = (idioma: Idioma): Site => SITE[idioma];
export const datosPlanes = (idioma: Idioma): Planes => PLANES[idioma];
export const datosFaq = (idioma: Idioma): Faq => FAQ[idioma];

/** Aplica la traducción «en» de un elemento de colección (si existe) sobre sus datos. */
export function traducido<T extends { en?: Partial<T> }>(datos: T, idioma: Idioma): Omit<T, 'en'> {
  const { en, ...base } = datos;
  return idioma === 'en' && en ? { ...base, ...en } : base;
}
