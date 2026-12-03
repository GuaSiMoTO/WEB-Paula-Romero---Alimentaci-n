import {defineField, defineType} from 'sanity'

/** Par título + texto corto, usado en pilares, objetivos, filosofía, pasos… */
export const tituloTexto = defineType({
  name: 'tituloTexto',
  title: 'Título y texto',
  type: 'object',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'texto', title: 'Texto', type: 'text', rows: 2}),
  ],
  preview: {select: {title: 'titulo', subtitle: 'texto'}},
})
