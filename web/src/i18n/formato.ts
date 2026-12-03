/** Formato de textos e importes, sin diccionarios (se puede usar en el navegador). */
import type { Idioma } from './rutas';

/** Sustituye {marcadores} en un texto: rellenar('Pregunta {n}', { n: 1 }). */
export const rellenar = (plantilla: string, valores: Record<string, string | number>): string =>
  plantilla.replace(/\{(\w+)\}/g, (_, k) => String(valores[k] ?? `{${k}}`));

/** Importe en euros con la convención de cada idioma: «45 €» / «€45». */
export const euros = (n: number, idioma: Idioma): string => (idioma === 'en' ? `€${n}` : `${n} €`);
