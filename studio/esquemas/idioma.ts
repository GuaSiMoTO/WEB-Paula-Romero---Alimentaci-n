import {defineField, type FieldDefinition, type Rule} from 'sanity'

/**
 * Inglés en el panel:
 * - Colecciones (recetas, recursos, Move Space, testimonios, textos legales): un bloque
 *   «Traducción al inglés» (campo `en`) dentro de cada ficha.
 * - Documentos únicos (ajustes, páginas, planes, FAQ): dos documentos, `<tipo>` (español)
 *   y `<tipo>-en` (inglés). Los datos que no se traducen (contacto, precios…) solo se
 *   editan en el español y la web los toma de ahí.
 */
export const SUFIJO_EN = '-en'

type ConId = {_id?: string} | undefined

/** ¿Es la versión inglesa de un documento único? */
export const esVersionInglesa = (doc: ConId): boolean =>
  !!doc?._id?.replace(/^drafts\./, '').endsWith(SUFIJO_EN)

/** Oculta el campo en la versión inglesa (se toma del documento en español). */
export const soloEnEspanol = ({document}: {document?: ConId}) => esVersionInglesa(document)

/** Obligatorio solo en la versión en español (sirve para cualquier tipo de campo). */
export function obligatorioEnEspanol<R>(r: R): R {
  return (r as unknown as Rule).custom((valor, {document}) =>
    esVersionInglesa(document as ConId) ||
    (valor !== undefined && valor !== null && valor !== '')
      ? true
      : 'Obligatorio.',
  ) as unknown as R
}

/**
 * Bloque «Traducción al inglés» de una colección.
 * `obligatorios`: campos que deben rellenarse si se empieza a traducir.
 */
export const traduccion = (
  fields: FieldDefinition[],
  {descripcion, obligatorios = []}: {descripcion?: string; obligatorios?: string[]} = {},
) =>
  defineField({
    name: 'en',
    title: 'Traducción al inglés',
    description:
      descripcion ?? 'Lo que dejes vacío se muestra en español en la versión inglesa de la web.',
    type: 'object',
    options: {collapsible: true, collapsed: true},
    fields,
    validation: (r) =>
      r.custom((en?: Record<string, unknown>) => {
        if (!en || !Object.keys(en).some((k) => !k.startsWith('_'))) return true
        const faltan = obligatorios.filter((k) => {
          const v = en[k] as unknown
          if (Array.isArray(v)) return v.length === 0
          if (v && typeof v === 'object' && 'current' in v) return !(v as {current?: string}).current
          return v === undefined || v === null || v === ''
        })
        return faltan.length
          ? `Para publicar la versión inglesa faltan: ${faltan.join(', ')}.`
          : true
      }),
  })
