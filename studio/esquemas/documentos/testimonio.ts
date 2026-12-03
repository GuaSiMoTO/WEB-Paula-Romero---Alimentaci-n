import {defineField, defineType} from 'sanity'

import {traduccion} from '../idioma'

export const testimonio = defineType({
  name: 'testimonio',
  title: 'Testimonio',
  type: 'document',
  fields: [
    defineField({
      name: 'texto',
      title: 'Testimonio',
      type: 'text',
      rows: 4,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'autor',
      title: 'Autor',
      description: 'Como quiera aparecer la persona (por ejemplo, «Laura, 32 años»).',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({name: 'objetivo', title: 'Objetivo trabajado', type: 'string'}),
    defineField({
      name: 'meses',
      title: 'Meses de asesoramiento',
      type: 'number',
      validation: (r) => r.integer().positive(),
    }),
    defineField({
      name: 'autorizado',
      title: 'Tengo su autorización por escrito',
      description: 'Solo los testimonios autorizados se publican en la web.',
      type: 'boolean',
      initialValue: false,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'orden',
      title: 'Orden',
      description: 'Los números más bajos aparecen antes.',
      type: 'number',
      initialValue: 100,
    }),
    traduccion([
      defineField({name: 'texto', title: 'Testimonial', type: 'text', rows: 4}),
      defineField({name: 'autor', title: 'Author', type: 'string'}),
      defineField({name: 'objetivo', title: 'Goal', type: 'string'}),
    ]),
  ],
  orderings: [{title: 'Orden', name: 'orden', by: [{field: 'orden', direction: 'asc'}]}],
  preview: {
    select: {title: 'autor', subtitle: 'texto', autorizado: 'autorizado'},
    prepare: ({title, subtitle, autorizado}) => ({
      title: `${title}${autorizado ? '' : ' (sin autorizar)'}`,
      subtitle,
    }),
  },
})
