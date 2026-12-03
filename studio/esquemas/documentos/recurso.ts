import {defineField, defineType} from 'sanity'

import {traduccion} from '../idioma'

export const recurso = defineType({
  name: 'recurso',
  title: 'Recurso digital',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 2,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'formato',
      title: 'Formato',
      description: 'Por ejemplo: «PDF · 24 páginas».',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'acceso',
      title: 'Acceso',
      type: 'string',
      options: {
        list: [
          {title: 'Gratis (descarga directa)', value: 'gratis'},
          {title: 'De pago (se solicita por WhatsApp)', value: 'pago'},
        ],
        layout: 'radio',
      },
      initialValue: 'gratis',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'archivo',
      title: 'Archivo PDF',
      type: 'file',
      options: {accept: 'application/pdf'},
      hidden: ({document}) => document?.acceso !== 'gratis',
      validation: (r) =>
        r.custom((valor, {document}) =>
          document?.acceso === 'gratis' && !(valor as {asset?: unknown} | undefined)?.asset
            ? 'Un recurso gratis necesita su archivo PDF.'
            : true,
        ),
    }),
    defineField({
      name: 'precio',
      title: 'Precio (€)',
      type: 'number',
      hidden: ({document}) => document?.acceso !== 'pago',
      validation: (r) =>
        r.positive().custom((valor, {document}) =>
          document?.acceso === 'pago' && valor === undefined
            ? 'Un recurso de pago necesita precio.'
            : true,
        ),
    }),
    defineField({
      name: 'precioEjemplo',
      title: 'El precio es provisional',
      description: 'Muestra «precio de ejemplo» junto al precio.',
      type: 'boolean',
      initialValue: false,
      hidden: ({document}) => document?.acceso !== 'pago',
    }),
    defineField({
      name: 'orden',
      title: 'Orden',
      description: 'Los números más bajos aparecen antes.',
      type: 'number',
      initialValue: 100,
    }),
    defineField({
      name: 'publicado',
      title: 'Visible en la web',
      type: 'boolean',
      initialValue: true,
    }),
    traduccion([
      defineField({name: 'titulo', title: 'Title', type: 'string'}),
      defineField({name: 'descripcion', title: 'Description', type: 'text', rows: 2}),
      defineField({name: 'formato', title: 'Format', description: 'For example: «PDF · 24 pages».', type: 'string'}),
    ]),
  ],
  orderings: [{title: 'Orden', name: 'orden', by: [{field: 'orden', direction: 'asc'}]}],
  preview: {
    select: {title: 'titulo', acceso: 'acceso', precio: 'precio', publicado: 'publicado'},
    prepare: ({title, acceso, precio, publicado}) => ({
      title,
      subtitle: [
        acceso === 'pago' ? `De pago · ${precio ?? '?'} €` : 'Gratis',
        publicado === false && 'oculto',
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
