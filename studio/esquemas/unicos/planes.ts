import {defineArrayMember, defineField, defineType} from 'sanity'

import {obligatorioEnEspanol, soloEnEspanol} from '../idioma'

/**
 * Los dos planes son fijos (el asistente «Encuentra tu plan» y la comparativa
 * dependen de ellos), así que se editan como dos campos y no como una lista.
 */
const plan = (name: 'basico' | 'premium', title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({name: 'nombre', title: 'Nombre', type: 'string', validation: (r) => r.required()}),
      defineField({
        name: 'precio',
        title: 'Precio mensual (€)',
        type: 'number',
        hidden: soloEnEspanol,
        validation: (r) => [obligatorioEnEspanol(r), r.positive()],
      }),
      defineField({name: 'lema', title: 'Lema', type: 'string'}),
      defineField({
        name: 'revisiones',
        title: 'Revisiones al mes',
        type: 'number',
        hidden: soloEnEspanol,
        validation: (r) => [obligatorioEnEspanol(r), r.integer().min(0)],
      }),
      defineField({
        name: 'grupo',
        title: 'Incluye el grupo de WhatsApp',
        type: 'boolean',
        hidden: soloEnEspanol,
        initialValue: false,
      }),
      defineField({
        name: 'destacado',
        title: 'Destacar en la comparativa',
        type: 'boolean',
        hidden: soloEnEspanol,
        initialValue: false,
      }),
    ],
  })

export const planes = defineType({
  name: 'planes',
  title: 'Planes y precios',
  type: 'document',
  fields: [
    plan('basico', 'Plan Básico'),
    plan('premium', 'Plan Premium'),
    defineField({
      name: 'prestaciones',
      title: 'Tabla comparativa',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'prestacion',
          title: 'Prestación',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Prestación',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'basico',
              title: 'Básico',
              description: '«Sí», «No» o un número.',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'premium',
              title: 'Premium',
              description: '«Sí», «No» o un número.',
              type: 'string',
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: {title: 'label', basico: 'basico', premium: 'premium'},
            prepare: ({title, basico, premium}) => ({
              title,
              subtitle: `Básico: ${basico} · Premium: ${premium}`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'condiciones',
      title: 'Condiciones de contratación',
      type: 'object',
      fields: [
        defineField({
          name: 'compromisoMeses',
          title: 'Compromiso inicial (meses)',
          type: 'number',
          hidden: soloEnEspanol,
          validation: (r) => [obligatorioEnEspanol(r), r.integer().positive()],
        }),
        defineField({
          name: 'deposito',
          title: 'Depósito de reserva (€)',
          type: 'number',
          hidden: soloEnEspanol,
          validation: (r) => [obligatorioEnEspanol(r), r.min(0)],
        }),
        defineField({
          name: 'texto',
          title: 'Condiciones (una por línea)',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
        defineField({
          name: 'pendiente',
          title: 'Aviso de condiciones pendientes',
          description: 'Déjalo vacío cuando las condiciones sean definitivas.',
          type: 'text',
          rows: 2,
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Planes y precios'})},
})
